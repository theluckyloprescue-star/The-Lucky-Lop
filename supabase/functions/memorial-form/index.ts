// The memorial form's back end.
//
// GET  ?session_id=cs_...   after returning from Stripe Checkout
// GET  ?token=...           from the "finish your memorial" email link
//      -> { ok, state: "awaiting_details" | "published" | "processing" | "unpaid" | "unavailable", token?, id? }
//
// POST multipart/form-data: token, rabbit_name, date_of_birth, date_of_passing,
//      tribute, consent_permission=yes, consent_public=yes, photo (file)
//      -> publishes the memorial straight away if everything checks out.
import Stripe from "npm:stripe@17.7.0";
import { checkImage, IMAGE_EXT, IMAGE_MIME, isPaidMemorialCheckout, isSessionId, isToken, LIMITS, PURPOSE, validateFields } from "../_shared/memorial.ts";
import { admin, BROKEN, BUSY, corsHeaders, ensureMemorialForSession, env, refreshSharePages, fail, json, originAllowed, stripe, visitorHash, withinLimits } from "../_shared/server.ts";

const BUCKET = "memorial-photos";
const MAX_BODY = LIMITS.photoMaxBytes + 256 * 1024; // photo plus the text fields

type Row = { id: string; status: string; continue_token: string; customer_email?: string | null };
const COLS = "id, status, continue_token, customer_email";

function describe(req: Request, row: Row) {
  if (row.status === "awaiting_details") {
    // emailed: whether a "finish your memorial" email was sent (only if email is set up).
    const emailed = Boolean(env("RESEND_API_KEY") && env("EMAIL_FROM") && row.customer_email);
    return json(req, 200, { ok: true, state: "awaiting_details", token: row.continue_token, emailed });
  }
  if (row.status === "published") return json(req, 200, { ok: true, state: "published", id: row.id });
  return json(req, 200, { ok: true, state: "unavailable" });
}

async function handleGet(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const sessionId = url.searchParams.get("session_id");
  const token = url.searchParams.get("token");

  const who = await visitorHash(req);
  if (!(await withinLimits([{ bucket: `form-get:ip:${who}`, max: 60, seconds: 3600 }]))) return fail(req, 429, BUSY);

  if (token !== null) {
    if (!isToken(token)) return fail(req, 404, "This link isn't valid. Please check you copied the whole link from your email.");
    const { data, error } = await admin().from("memorials").select(COLS).eq("continue_token", token).maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return fail(req, 404, "This link isn't valid. Please check you copied the whole link from your email.");
    return describe(req, data as Row);
  }

  if (sessionId !== null) {
    if (!isSessionId(sessionId)) return fail(req, 404, "We couldn't find that payment.");
    const found = await admin().from("memorials").select(COLS).eq("stripe_session_id", sessionId).maybeSingle();
    if (found.error) throw new Error(found.error.message);
    if (found.data) return describe(req, found.data as Row);

    // The webhook hasn't arrived yet. Ask Stripe directly (server to server).
    let session: Stripe.Checkout.Session;
    try {
      session = await stripe().checkout.sessions.retrieve(sessionId);
    } catch {
      return fail(req, 404, "We couldn't find that payment.");
    }
    if (session.metadata?.purpose !== PURPOSE) return fail(req, 404, "We couldn't find that payment.");
    const result = await ensureMemorialForSession(session);
    if (result.ok) return describe(req, result.row);
    if (session.status === "complete" && session.payment_status === "unpaid") return json(req, 200, { ok: true, state: "processing" });
    console.log(`session ${sessionId} not usable: ${isPaidMemorialCheckout(session).ok || result.reason}`);
    return json(req, 200, { ok: true, state: "unpaid" });
  }

  return fail(req, 400, "Missing payment details.");
}

async function handlePost(req: Request): Promise<Response> {
  const length = Number(req.headers.get("content-length") ?? "0");
  if (length > MAX_BODY) return fail(req, 413, "That photo is too large. Please choose one under 5 MB.");
  if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("multipart/form-data")) return fail(req, 400, "Please use the form to send your memorial.");

  const who = await visitorHash(req);
  if (!(await withinLimits([
    { bucket: `form-post:ip:${who}`, max: 15, seconds: 3600 },
    { bucket: "form-post:all", max: 500, seconds: 3600 },
  ]))) return fail(req, 429, BUSY);

  let form: FormData;
  try {
    const buf = new Uint8Array(await req.arrayBuffer());
    if (buf.length > MAX_BODY) return fail(req, 413, "That photo is too large. Please choose one under 5 MB.");
    form = await new Response(buf, { headers: { "content-type": req.headers.get("content-type")! } }).formData();
  } catch {
    return fail(req, 400, "We couldn't read the form. Please try again.");
  }
  const field = (k: string) => {
    const v = form.get(k);
    return typeof v === "string" ? v : null;
  };

  if ((field("website") ?? "").trim() !== "") return fail(req, 400, "Sorry, that didn't work.");

  const token = field("token");
  if (!isToken(token)) return fail(req, 403, "This memorial link isn't valid.");
  const found = await admin().from("memorials").select(COLS).eq("continue_token", token).maybeSingle();
  if (found.error) throw new Error(found.error.message);
  if (!found.data) return fail(req, 403, "This memorial link isn't valid.");
  const row = found.data as Row;
  if (row.status !== "awaiting_details") return fail(req, 409, row.status === "published" ? "This memorial has already been published." : "This memorial can no longer be changed.");

  const errors: string[] = [];
  if (field("consent_permission") !== "yes") errors.push("Please confirm you have permission to share this photo and tribute.");
  if (field("consent_public") !== "yes") errors.push("Please confirm you're happy for this memorial to be shown publicly.");
  const fields = validateFields({
    rabbit_name: field("rabbit_name"),
    date_of_birth: field("date_of_birth"),
    date_of_passing: field("date_of_passing"),
    tribute: field("tribute"),
  }, new Date());
  if (!fields.ok) errors.push(...fields.errors);

  const photo = form.get("photo");
  let image: ReturnType<typeof checkImage> | null = null;
  if (!(photo instanceof File) || photo.size === 0) errors.push("Please choose a photo of your rabbit.");
  else image = checkImage(new Uint8Array(await photo.arrayBuffer()));
  if (image && !image.ok) errors.push(image.error);

  if (errors.length || !fields.ok || !image || !image.ok) return json(req, 422, { ok: false, error: errors[0], errors });

  // Store the cleaned photo under a fresh random name.
  const path = `${crypto.randomUUID()}.${IMAGE_EXT[image.image.type]}`;
  const up = await admin().storage.from(BUCKET).upload(path, image.image.bytes, {
    contentType: IMAGE_MIME[image.image.type],
    cacheControl: "31536000",
    upsert: false,
  });
  if (up.error) {
    console.error("photo upload failed", up.error.message);
    return fail(req, 502, BROKEN);
  }

  // Publish. The status check makes this happen once only, even if the form is sent twice at the same time.
  const pub = await admin().from("memorials")
    .update({ ...fields.value, photo_path: path, status: "published", published_at: new Date().toISOString() })
    .eq("id", row.id).eq("status", "awaiting_details")
    .select("id");
  if (pub.error || !pub.data || pub.data.length !== 1) {
    await admin().storage.from(BUCKET).remove([path]);
    if (pub.error) {
      console.error("publish failed", pub.error.message);
      return fail(req, 502, BROKEN);
    }
    return fail(req, 409, "This memorial has already been published.");
  }
  await refreshSharePages();
  return json(req, 200, { ok: true, state: "published", id: row.id });
}

export default {
  async fetch(req: Request): Promise<Response> {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(req) });
    if (!originAllowed(req)) return fail(req, 403, "Not allowed");
    try {
      if (req.method === "GET") return await handleGet(req);
      if (req.method === "POST") return await handlePost(req);
      return fail(req, 405, "Method not allowed");
    } catch (e) {
      console.error("memorial-form failed", (e as Error)?.message ?? e);
      return fail(req, 500, BROKEN);
    }
  },
};
