// POST /functions/v1/stripe-webhook   (called by Stripe only)
// Checks Stripe's signature, then, for a completed and fully paid £5.00 GBP
// memorial checkout, creates the memorial row that the form can then fill in.
// Stripe may send the same event more than once; that is handled safely.
import Stripe from "npm:stripe@17.7.0";
import { admin, ensureMemorialForSession, env, stripe } from "../_shared/server.ts";

const cryptoProvider = Stripe.createSubtleCryptoProvider();
const text = (status: number, body: string) => new Response(body, { status, headers: { "Content-Type": "text/plain" } });

export default {
  async fetch(req: Request): Promise<Response> {
    if (req.method !== "POST") return text(405, "Method not allowed");
    const secret = env("STRIPE_WEBHOOK_SECRET");
    const signature = req.headers.get("stripe-signature");
    if (!secret) {
      console.error("STRIPE_WEBHOOK_SECRET is not set");
      return text(500, "Not configured");
    }
    if (!signature) return text(400, "Missing signature");

    const raw = await req.text();
    let event: Stripe.Event;
    try {
      event = await stripe().webhooks.constructEventAsync(raw, signature, secret, undefined, cryptoProvider);
    } catch (e) {
      console.warn("bad webhook signature", (e as Error)?.message);
      return text(400, "Invalid signature");
    }

    // Already handled this exact event? Then there's nothing to do.
    const seen = await admin().from("stripe_events").select("id").eq("id", event.id).maybeSingle();
    if (seen.data) return text(200, "duplicate");

    try {
      switch (event.type) {
        case "checkout.session.completed":
        case "checkout.session.async_payment_succeeded": {
          const session = event.data.object as Stripe.Checkout.Session;
          const result = await ensureMemorialForSession(session);
          if (!result.ok) {
            // Not ours (e.g. another product), or not paid yet (e.g. a bank payment still processing).
            console.log(`ignored ${event.type} ${session.id}: ${result.reason}`);
          } else {
            console.log(`memorial ${result.row.id} ${result.created ? "created" : "already existed"} for ${session.id}`);
          }
          break;
        }
        default:
          // checkout.session.async_payment_failed, checkout.session.expired, etc: nothing is created.
          console.log(`ignored event type ${event.type}`);
      }
    } catch (e) {
      console.error("webhook processing failed", (e as Error)?.message ?? e);
      return text(500, "Processing failed"); // Stripe will retry later
    }

    // Remember the event only after it was handled, so a failure is retried.
    await admin().from("stripe_events").upsert({ id: event.id, type: event.type }, { onConflict: "id", ignoreDuplicates: true });
    return text(200, "ok");
  },
};
