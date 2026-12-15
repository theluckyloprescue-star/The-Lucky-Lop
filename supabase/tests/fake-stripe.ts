// A tiny stand-in for the Stripe API, for local tests only.
// Run on its own:  deno run -A supabase/tests/fake-stripe.ts
// Test-only extras: POST /_test/pay/<session id>  (JSON body = fields to change, e.g. {"amount_total":100})
//                   GET  /_test/last              (the most recently created session)
// deno-lint-ignore-file no-explicit-any
export type Sess = Record<string, any>;
export const sessions = new Map<string, Sess>();
export const created: URLSearchParams[] = [];

export function pay(s: Sess, over: Partial<Sess> = {}) {
  Object.assign(s, {
    status: "complete", payment_status: "paid", payment_intent: "pi_test_" + s.id.slice(8, 20),
    customer_details: { email: "tester@example.com", name: "Test Person" }, ...over,
  });
}

export function startFakeStripe(port = 12111) {
  return Deno.serve({ port, hostname: "127.0.0.1", onListen() {} }, async (req) => {
    const url = new URL(req.url);
    if (req.method === "POST" && url.pathname === "/v1/checkout/sessions") {
      const p = new URLSearchParams(await req.text());
      created.push(p);
      const id = "cs_test_" + crypto.randomUUID().replace(/-/g, "");
      const s: Sess = {
        id, object: "checkout.session", url: "https://checkout.stripe.com/c/pay/" + id,
        mode: p.get("mode"), status: "open", payment_status: "unpaid",
        amount_total: Number(p.get("line_items[0][price_data][unit_amount]")) * Number(p.get("line_items[0][quantity]")),
        currency: p.get("line_items[0][price_data][currency]"),
        metadata: { purpose: p.get("metadata[purpose]") }, customer_details: null, payment_intent: null,
        success_url: p.get("success_url"), cancel_url: p.get("cancel_url"),
      };
      sessions.set(id, s);
      return Response.json(s);
    }
    const m = url.pathname.match(/^\/v1\/checkout\/sessions\/([^/]+)$/);
    if (req.method === "GET" && m) {
      const s = sessions.get(m[1]);
      return s ? Response.json(s) : Response.json({ error: { type: "invalid_request_error", message: "No such checkout.session" } }, { status: 404 });
    }
    const t = url.pathname.match(/^\/_test\/pay\/([^/]+)$/);
    if (req.method === "POST" && t && sessions.has(t[1])) {
      const s = sessions.get(t[1])!;
      pay(s, await req.json().catch(() => ({})));
      return Response.json(s);
    }
    if (url.pathname === "/_test/last") return Response.json([...sessions.values()].at(-1) ?? null);
    return Response.json({ error: { type: "invalid_request_error", message: "unknown" } }, { status: 404 });
  });
}

if (import.meta.main) startFakeStripe();
