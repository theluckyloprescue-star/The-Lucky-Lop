// POST /functions/v1/report-memorial  { id, reason, website }
// Lets a visitor flag a memorial. Each visitor counts once per memorial.
// Once enough different visitors report it, it is hidden until you check it.
import { cleanText, isUuid, LIMITS } from "../_shared/memorial.ts";
import { admin, BROKEN, BUSY, corsHeaders, env, fail, json, notifyAdminOfReport, refreshSharePages, originAllowed, visitorHash, withinLimits } from "../_shared/server.ts";

export default {
  async fetch(req: Request): Promise<Response> {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(req) });
    if (req.method !== "POST") return fail(req, 405, "Method not allowed");
    if (!originAllowed(req)) return fail(req, 403, "Not allowed");

    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return fail(req, 400, "We couldn't read your report.");
    }
    if (typeof body.website === "string" && body.website.trim() !== "") return fail(req, 400, "Sorry, that didn't work.");
    if (!isUuid(body.id)) return fail(req, 404, "We couldn't find that memorial.");
    const reason = cleanText(body.reason, true).slice(0, LIMITS.reasonMax);

    const who = await visitorHash(req);
    if (!(await withinLimits([
      { bucket: `report:ip:${who}`, max: 10, seconds: 3600 },
      { bucket: "report:all", max: 200, seconds: 3600 },
    ]))) return fail(req, 429, BUSY);

    try {
      const threshold = Math.max(1, Number(env("REPORT_HIDE_THRESHOLD", "3")) || 3);
      const { data: status, error } = await admin().rpc("report_memorial", {
        p_memorial: body.id, p_reporter_hash: who, p_reason: reason, p_threshold: threshold,
      });
      if (error) throw new Error(error.message);
      if (status === "not_found") return fail(req, 404, "We couldn't find that memorial.");
      if (status === "published" || status === "hidden") {
        const { data } = await admin().from("memorials").select("rabbit_name").eq("id", body.id).single();
        await notifyAdminOfReport(body.id as string, data?.rabbit_name ?? null, reason, status)
          .catch((e) => console.error("report email failed", e?.message ?? e));
      }
      if (status === "hidden") await refreshSharePages(); // take its share page down too
      return json(req, 200, { ok: true });
    } catch (e) {
      console.error("report failed", (e as Error)?.message ?? e);
      return fail(req, 500, BROKEN);
    }
  },
};
