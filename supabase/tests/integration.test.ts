// End-to-end tests of the Rainbow Bridge back end against a local Supabase
// (real Postgres, RLS and Storage) and a fake Stripe API.
//
// Needs: `supabase start`, the functions served at FUNCTIONS_URL with
// STRIPE_SECRET_KEY=sk_test_..., STRIPE_WEBHOOK_SECRET=whsec_local_test_secret and
// STRIPE_API_BASE_FOR_TESTS=http://127.0.0.1:12111. See supabase/tests/README.md.

const FN = Deno.env.get("FUNCTIONS_URL")!;
const API = Deno.env.get("API_URL")!;
const ANON = Deno.env.get("ANON_KEY")!;
const SERVICE = Deno.env.get("SERVICE_ROLE_KEY")!;
const WHSEC = "whsec_local_test_secret";
const ORIGIN = "https://theluckylop.co.uk";
const FIX = new URL("./fixtures/", import.meta.url);

/** Signs a payload the way Stripe does (HMAC-SHA256 of "timestamp.payload"). */
async function sign(payload: string, secret: string, timestamp = Math.floor(Date.now() / 1000)) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${timestamp}.${payload}`)));
  return `t=${timestamp},v1=${Array.from(mac, (b) => b.toString(16).padStart(2, "0")).join("")}`;
}

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}
let ipCounter = 0;
const RUN = Math.floor(Math.random() * 250); // a new set of fake visitor addresses for each run
const freshIp = () => `10.${RUN}.${Math.floor(++ipCounter / 250)}.${ipCounter % 250}`;

// ------------------------------------------------------------ fake Stripe API
import { created, pay, type Sess, sessions, startFakeStripe } from "./fake-stripe.ts";
const fakeStripe = startFakeStripe();

// ------------------------------------------------------------ helpers
async function call(name: string, init: RequestInit & { ip?: string; origin?: string | null } = {}) {
  const headers = new Headers(init.headers);
  headers.set("x-forwarded-for", init.ip ?? freshIp());
  if (init.origin !== null) headers.set("origin", init.origin ?? ORIGIN);
  const res = await fetch(`${FN}/${name}`, { ...init, headers });
  const text = await res.text();
  let body: any = text;
  try { body = JSON.parse(text); } catch { /* plain text */ }
  return { status: res.status, body, headers: res.headers };
}
const postJson = (name: string, data: unknown, extra: { ip?: string; origin?: string | null } = {}) =>
  call(name, { method: "POST", body: JSON.stringify(data), headers: { "content-type": "application/json" }, ...extra });

async function newCheckout(): Promise<Sess> {
  const r = await postJson("create-checkout", {});
  assert(r.status === 200 && r.body.url, "checkout failed: " + JSON.stringify(r.body));
  const id = r.body.url.split("/").pop();
  return sessions.get(id)!;
}
let evCounter = 0;
async function webhook(type: string, obj: Sess, opts: { id?: string; secret?: string; signature?: string | null } = {}) {
  const payload = JSON.stringify({ id: opts.id ?? `evt_test_${Date.now()}_${++evCounter}`, object: "event", type, data: { object: obj }, api_version: "2025-02-24.acacia", created: Math.floor(Date.now() / 1000) });
  const sig = opts.signature === undefined ? await sign(payload, opts.secret ?? WHSEC) : opts.signature;
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (sig !== null) headers["stripe-signature"] = sig;
  return call("stripe-webhook", { method: "POST", body: payload, headers, origin: null });
}
async function db(path: string, key = SERVICE) {
  const r = await fetch(`${API}/rest/v1/${path}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
  return { status: r.status, body: await r.json() };
}
const rowFor = async (sessionId: string) => (await db(`memorials?stripe_session_id=eq.${sessionId}&select=*`)).body as any[];
async function submit(token: string, over: Record<string, string | null> = {}, photo: Uint8Array | null = Deno.readFileSync(new URL("jpeg-exif-gps.jpg", FIX)), photoName = "photo.jpg", ip?: string) {
  const f = new FormData();
  const fields: Record<string, string | null> = {
    token, rabbit_name: "Bramble", date_of_birth: "2015-04-01", date_of_passing: "2026-11-30",
    tribute: "Our gentle girl, who loved dandelions.", consent_permission: "yes", consent_public: "yes", website: "", ...over,
  };
  for (const [k, v] of Object.entries(fields)) if (v !== null) f.set(k, v);
  if (photo) f.set("photo", new File([photo], photoName, { type: "image/jpeg" }));
  return call("memorial-form", { method: "POST", body: f, ip });
}
async function paidMemorial(): Promise<{ s: Sess; token: string }> {
  const s = await newCheckout();
  pay(s);
  const w = await webhook("checkout.session.completed", s);
  assert(w.status === 200, "webhook " + w.status);
  const g = await call(`memorial-form?session_id=${s.id}`);
  assert(g.body.state === "awaiting_details", JSON.stringify(g.body));
  return { s, token: g.body.token };
}

// ------------------------------------------------------------ checkout
Deno.test("checkout: fixed £5 GBP, ignores anything the browser sends about price", async () => {
  const before = created.length;
  const r = await postJson("create-checkout", { amount: 1, unit_amount: 1, currency: "usd", price: "price_free", quantity: 100 });
  assert(r.status === 200 && r.body.url.startsWith("https://checkout.stripe.com/"), JSON.stringify(r.body));
  const p = created[before];
  assert(p.get("mode") === "payment", "mode");
  assert(p.get("line_items[0][price_data][unit_amount]") === "500", "amount");
  assert(p.get("line_items[0][price_data][currency]") === "gbp", "currency");
  assert(p.get("line_items[0][quantity]") === "1", "quantity");
  assert(p.get("metadata[purpose]") === "rainbow_bridge_memorial", "purpose");
  assert(p.get("adaptive_pricing[enabled]") === "false", "currency conversion must be off");
  assert(p.get("success_url") === "https://theluckylop.co.uk/rainbow-bridge/create?session_id={CHECKOUT_SESSION_ID}", p.get("success_url")!);
  assert(p.get("cancel_url") === "https://theluckylop.co.uk/rainbow-bridge?checkout=cancelled", "cancel url");
  assert(!p.has("subscription_data") && !p.has("line_items[0][price_data][recurring][interval]"), "no subscription");
});

Deno.test("checkout: other websites, bots and wrong methods are refused; CORS only for our site", async () => {
  assert((await postJson("create-checkout", {}, { origin: "https://evil.example" })).status === 403, "foreign origin");
  assert((await postJson("create-checkout", { website: "http://spam" })).status === 400, "honeypot");
  assert((await call("create-checkout", { method: "GET" })).status === 405, "GET");
  const o = await call("create-checkout", { method: "OPTIONS" });
  assert(o.headers.get("access-control-allow-origin") === ORIGIN, "CORS for our site");
  const e = await call("create-checkout", { method: "OPTIONS", origin: "https://evil.example" });
  assert(!e.headers.get("access-control-allow-origin"), "no CORS for others");
});

Deno.test("checkout: rate limited per visitor", async () => {
  const ip = freshIp();
  const codes: number[] = [];
  for (let i = 0; i < 10; i++) codes.push((await postJson("create-checkout", {}, { ip })).status);
  assert(codes.slice(0, 8).every((c) => c === 200), codes.join());
  assert(codes[8] === 429 && codes[9] === 429, codes.join());
});

// ------------------------------------------------------------ cancelled / failed payments
Deno.test("cancelled checkout: nothing is created and the form stays locked", async () => {
  const s = await newCheckout(); // never paid
  const g = await call(`memorial-form?session_id=${s.id}`);
  assert(g.status === 200 && g.body.state === "unpaid" && !g.body.token, JSON.stringify(g.body));
  assert((await rowFor(s.id)).length === 0, "row created for unpaid session");
  s.status = "expired";
  assert((await webhook("checkout.session.expired", s)).status === 200, "expired event");
  assert((await rowFor(s.id)).length === 0, "row after expiry");
});

Deno.test("failed / still-processing payment: nothing until money arrives", async () => {
  const s = await newCheckout();
  pay(s, { payment_status: "unpaid" }); // e.g. a bank debit that's still processing
  assert((await webhook("checkout.session.completed", s)).status === 200, "completed-unpaid");
  assert((await rowFor(s.id)).length === 0, "row created while unpaid");
  const g = await call(`memorial-form?session_id=${s.id}`);
  assert(g.body.state === "processing" && !g.body.token, JSON.stringify(g.body));
  assert((await webhook("checkout.session.async_payment_failed", s)).status === 200, "failed event");
  assert((await rowFor(s.id)).length === 0, "row after failure");
});

Deno.test("delayed payment that later succeeds creates the memorial", async () => {
  const s = await newCheckout();
  pay(s);
  assert((await webhook("checkout.session.async_payment_succeeded", s)).status === 200, "async ok");
  const rows = await rowFor(s.id);
  assert(rows.length === 1 && rows[0].status === "awaiting_details", JSON.stringify(rows));
});

// ------------------------------------------------------------ webhook security
Deno.test("webhook: bad, missing or wrong-secret signatures are rejected", async () => {
  const s = await newCheckout();
  pay(s);
  assert((await webhook("checkout.session.completed", s, { signature: null })).status === 400, "missing");
  assert((await webhook("checkout.session.completed", s, { signature: "t=1,v1=deadbeef" })).status === 400, "garbage");
  assert((await webhook("checkout.session.completed", s, { secret: "whsec_someone_else" })).status === 400, "wrong secret");
  // A correctly signed but old (replayed) event: built by hand so the payload matches the signature.
  const payload = JSON.stringify({ id: "evt_old_" + s.id, object: "event", type: "checkout.session.completed", data: { object: s } });
  const old = await sign(payload, WHSEC, Math.floor(Date.now() / 1000) - 3600);
  const r = await call("stripe-webhook", { method: "POST", body: payload, headers: { "content-type": "application/json", "stripe-signature": old }, origin: null });
  assert(r.status === 400, "replayed old signature accepted");
  assert((await rowFor(s.id)).length === 0, "row created from forged webhook");
});

Deno.test("webhook: wrong amount, currency, mode or product never creates a memorial", async () => {
  for (const over of [{ amount_total: 100 }, { amount_total: 50000 }, { currency: "usd" }, { mode: "subscription" }, { metadata: { purpose: "something_else" } }, { metadata: {} }]) {
    const s = await newCheckout();
    pay(s, over);
    assert((await webhook("checkout.session.completed", s)).status === 200, "should ack");
    assert((await rowFor(s.id)).length === 0, "created for " + JSON.stringify(over));
  }
});

Deno.test("webhook: duplicates create one memorial with one token", async () => {
  const s = await newCheckout();
  pay(s);
  const r1 = await webhook("checkout.session.completed", s, { id: "evt_dup_" + s.id });
  const r2 = await webhook("checkout.session.completed", s, { id: "evt_dup_" + s.id });
  assert(r1.status === 200 && r2.status === 200 && r2.body === "duplicate", `${r1.body} / ${r2.body}`);
  const token1 = (await rowFor(s.id))[0].continue_token;
  // A different event about the same checkout, and several at once:
  const many = await Promise.all([1, 2, 3, 4, 5].map(() => webhook("checkout.session.async_payment_succeeded", s)));
  assert(many.every((r) => r.status === 200), many.map((r) => r.status).join());
  const rows = await rowFor(s.id);
  assert(rows.length === 1 && rows[0].continue_token === token1, `rows=${rows.length}`);
  assert(rows[0].customer_email === "tester@example.com" && rows[0].amount_total === 500, "stored payment details");
});

Deno.test("paid but webhook not arrived yet: the return page still works", async () => {
  const s = await newCheckout();
  pay(s);
  const g = await call(`memorial-form?session_id=${s.id}`);
  assert(g.body.state === "awaiting_details" && g.body.token, JSON.stringify(g.body));
  // Webhook arriving afterwards changes nothing.
  await webhook("checkout.session.completed", s);
  const rows = await rowFor(s.id);
  assert(rows.length === 1 && rows[0].continue_token === g.body.token, "token changed");
  // Email-link recovery: the token alone finds it again.
  const t = await call(`memorial-form?token=${g.body.token}`);
  assert(t.body.state === "awaiting_details" && t.body.token === g.body.token, JSON.stringify(t.body));
});

Deno.test("form lookups: unknown sessions and tokens reveal nothing", async () => {
  assert((await call("memorial-form?session_id=cs_test_doesnotexist123")).status === 404, "unknown session");
  assert((await call("memorial-form?session_id=../../etc/passwd")).status === 404, "bad session id");
  assert((await call("memorial-form?token=" + "A".repeat(43))).status === 404, "unknown token");
  assert((await call("memorial-form?token=short")).status === 404, "bad token");
  assert((await call("memorial-form")).status === 400, "nothing");
});

// ------------------------------------------------------------ submitting the memorial
Deno.test("form: invalid photos are refused and nothing is published", async () => {
  const { s, token } = await paidMemorial();
  const ip = freshIp();
  for (const f of ["fake.jpg", "image.svg", "real.gif", "animated.png", "animated.webp", "too-small.jpg", "too-wide.png", "truncated.jpg", "empty.jpg"]) {
    const r = await submit(token, {}, Deno.readFileSync(new URL(f, FIX)), f, ip);
    assert(r.status === 422 && r.body.error, `${f}: ${r.status} ${JSON.stringify(r.body)}`);
  }
  const html = new TextEncoder().encode("<html><script>alert(1)</script></html>");
  assert((await submit(token, {}, html, "x.jpg", freshIp())).status === 422, "html renamed .jpg");
  const big = new Uint8Array(6 * 1024 * 1024);
  big.set(Deno.readFileSync(new URL("jpeg-exif-gps.jpg", FIX)));
  assert((await submit(token, {}, big, "big.jpg", freshIp())).status === 413, "over 5 MB");
  assert((await submit(token, {}, null, "", freshIp())).status === 422, "no photo");
  const row = (await rowFor(s.id))[0];
  assert(row.status === "awaiting_details" && row.photo_path === null, "changed after invalid uploads");
  const list = await fetch(`${API}/storage/v1/object/list/memorial-photos`, { method: "POST", headers: { apikey: SERVICE, Authorization: `Bearer ${SERVICE}`, "content-type": "application/json" }, body: JSON.stringify({ prefix: "", limit: 1000 }) });
  const files = (await list.json()) as any[];
  assert(!files.some((f) => f.name.includes(row.id)), "stray upload");
});

Deno.test("form: text and consent problems are refused", async () => {
  const { token } = await paidMemorial();
  const cases: Record<string, string | null>[] = [
    { rabbit_name: "" }, { rabbit_name: "x".repeat(61) }, { tribute: "x".repeat(501) },
    { date_of_birth: "2027-01-01" }, { date_of_birth: "2020-01-01", date_of_passing: "2019-01-01" }, { date_of_birth: "not a date" },
    { consent_permission: null }, { consent_public: "no" }, { website: "http://spam.example" },
  ];
  for (const c of cases) {
    const r = await submit(token, c, undefined, undefined, freshIp());
    assert(r.status === 422 || r.status === 400, `${JSON.stringify(c)} -> ${r.status}`);
  }
  assert((await submit("A".repeat(43), {}, undefined, undefined, freshIp())).status === 403, "wrong token");
});

Deno.test("form: a valid memorial is published, cleaned and shown publicly", async () => {
  const { s, token } = await paidMemorial();
  const r = await submit(token, { rabbit_name: "  <b>Bramble</b> ", tribute: "Line one\r\n\r\n\r\nLine two" });
  assert(r.status === 200 && r.body.state === "published", JSON.stringify(r.body));
  const row = (await rowFor(s.id))[0];
  assert(row.status === "published" && row.published_at && row.photo_path?.endsWith(".jpg"), JSON.stringify(row));
  assert(row.rabbit_name === "<b>Bramble</b>" && row.tribute === "Line one\n\nLine two", "stored as plain text");

  // Public page view (anon key): sees it, but not private columns.
  const pub = await db(`memorials?select=id,rabbit_name,photo_path,tribute&id=eq.${row.id}`, ANON);
  assert(pub.body.length === 1, "not public");
  assert((await db(`memorials?select=customer_email,continue_token&id=eq.${row.id}`, ANON)).status >= 400, "private columns readable");

  // The stored photo is the cleaned one.
  const img = await fetch(`${API}/storage/v1/object/public/memorial-photos/${row.photo_path}`);
  assert(img.status === 200 && img.headers.get("content-type") === "image/jpeg", "photo not served " + img.status);
  const bytes = new Uint8Array(await img.arrayBuffer());
  const txt = new TextDecoder("latin1").decode(bytes);
  assert(!txt.includes("SECRET") && !txt.includes("Exif") && !txt.includes("<?php"), "metadata left in stored photo");

  // Can't be submitted again, and the token now just says "published".
  assert((await submit(token, { rabbit_name: "Changed" })).status === 409, "resubmit");
  const again = await call(`memorial-form?token=${token}`);
  assert(again.body.state === "published" && again.body.id === row.id && !again.body.token, JSON.stringify(again.body));
});

Deno.test("form: the same memorial sent twice at once is published once", async () => {
  const { s, token } = await paidMemorial();
  const before = new Set(await photoNames());
  const rs = await Promise.all([1, 2, 3].map((i) => submit(token, { rabbit_name: "Twin " + i }, undefined, undefined, freshIp())));
  const ok = rs.filter((r) => r.status === 200);
  assert(ok.length === 1 && rs.filter((r) => r.status === 409).length === 2, rs.map((r) => r.status).join());
  const row = (await rowFor(s.id))[0];
  const added = (await photoNames()).filter((n) => !before.has(n));
  assert(added.length === 1 && added[0] === row.photo_path, `expected only the published photo to remain, got ${added.join(", ")}`);
});

async function photoNames(): Promise<string[]> {
  const list = await fetch(`${API}/storage/v1/object/list/memorial-photos`, { method: "POST", headers: { apikey: SERVICE, Authorization: `Bearer ${SERVICE}`, "content-type": "application/json" }, body: JSON.stringify({ prefix: "", limit: 10000 }) });
  return ((await list.json()) as any[]).map((f) => f.name);
}

// ------------------------------------------------------------ reports
Deno.test("reports: counted once per visitor, hidden after 3 visitors", async () => {
  const { s, token } = await paidMemorial();
  await submit(token);
  const id = (await rowFor(s.id))[0].id;
  const ip1 = freshIp();
  assert((await postJson("report-memorial", { id, reason: "spam" }, { ip: ip1 })).status === 200, "report 1");
  assert((await postJson("report-memorial", { id, reason: "spam again" }, { ip: ip1 })).status === 200, "report 1 again");
  assert((await rowFor(s.id))[0].report_count === 1, "same visitor counted twice");
  await postJson("report-memorial", { id, reason: "" }, { ip: freshIp() });
  let pub = await db(`memorials?select=id&id=eq.${id}`, ANON);
  assert(pub.body.length === 1, "hidden too early");
  await postJson("report-memorial", { id, reason: "not a rabbit" }, { ip: freshIp() });
  const row = (await rowFor(s.id))[0];
  assert(row.status === "hidden" && row.report_count === 3, JSON.stringify(row));
  pub = await db(`memorials?select=id&id=eq.${id}`, ANON);
  assert(pub.body.length === 0, "still public after hiding");
  assert((await postJson("report-memorial", { id: crypto.randomUUID() })).status === 404, "unknown id");
  assert((await postJson("report-memorial", { id: "x' or 1=1" })).status === 404, "bad id");
  assert((await postJson("report-memorial", { id, website: "spam" })).status === 400, "honeypot");
});

Deno.test("removed memorials disappear from the public wall", async () => {
  const { s, token } = await paidMemorial();
  await submit(token);
  const id = (await rowFor(s.id))[0].id;
  const r = await fetch(`${API}/rest/v1/memorials?id=eq.${id}`, { method: "PATCH", headers: { apikey: SERVICE, Authorization: `Bearer ${SERVICE}`, "content-type": "application/json" }, body: JSON.stringify({ status: "removed", removed_reason: "test" }) });
  assert(r.ok, "admin update");
  assert((await db(`memorials?select=id&id=eq.${id}`, ANON)).body.length === 0, "removed memorial still public");
});

Deno.test({ name: "(stop fake Stripe)", fn: () => fakeStripe.shutdown(), sanitizeResources: false, sanitizeOps: false });
