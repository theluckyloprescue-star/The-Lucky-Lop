// POST /functions/v1/create-checkout
// Starts a £5 Stripe Checkout for one Rainbow Bridge memorial and returns its URL.
// The price is fixed here on the server: nothing the visitor sends can change it.
import { CURRENCY, PRICE_PENCE, PURPOSE } from "../_shared/memorial.ts";
import { BROKEN, BUSY, corsHeaders, fail, json, originAllowed, SITE_URL, stripe, visitorHash, withinLimits } from "../_shared/server.ts";

export default {
  async fetch(req: Request): Promise<Response> {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(req) });
    if (req.method !== "POST") return fail(req, 405, "Method not allowed");
    if (!originAllowed(req)) return fail(req, 403, "Not allowed");

    let body: Record<string, unknown> = {};
    try {
      body = await req.json();
    } catch { /* empty body is fine */ }
    // Honeypot: a hidden field people never see. Bots that fill it in get a polite no.
    if (typeof body.website === "string" && body.website.trim() !== "") return fail(req, 400, "Sorry, that didn't work.");

    const who = await visitorHash(req);
    const ok = await withinLimits([
      { bucket: `checkout:ip:${who}`, max: 8, seconds: 3600 },
      { bucket: "checkout:all", max: 300, seconds: 3600 },
    ]);
    if (!ok) return fail(req, 429, BUSY);

    try {
      const site = SITE_URL();
      const session = await stripe().checkout.sessions.create({
        mode: "payment",
        line_items: [{
          quantity: 1,
          price_data: {
            currency: CURRENCY,
            unit_amount: PRICE_PENCE,
            product_data: {
              name: "Rainbow Bridge memorial",
              description: "One memorial on The Lucky Lop's Rainbow Bridge wall. Your £5 helps with rescue and vet costs.",
            },
          },
        }],
        submit_type: "pay",
        // Always charge exactly £5.00 GBP. (Stripe would otherwise offer visitors abroad
        // their own currency, and the webhook only accepts £5.00 GBP.)
        adaptive_pricing: { enabled: false },
        metadata: { purpose: PURPOSE },
        payment_intent_data: { description: "Rainbow Bridge memorial", metadata: { purpose: PURPOSE } },
        success_url: `${site}/rainbow-bridge/create?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${site}/rainbow-bridge?checkout=cancelled`,
        expires_at: Math.floor(Date.now() / 1000) + 60 * 60, // 1 hour
      });
      if (!session.url) throw new Error("no checkout url");
      return json(req, 200, { ok: true, url: session.url });
    } catch (e) {
      console.error("create-checkout failed", (e as Error)?.message ?? e);
      return fail(req, 502, BROKEN);
    }
  },
};
