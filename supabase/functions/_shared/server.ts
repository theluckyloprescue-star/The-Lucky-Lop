// Shared helpers for the Rainbow Bridge Edge Functions.
// All secrets come from Supabase "Edge Function secrets" (Deno.env), never from code.
import Stripe from "npm:stripe@17.7.0";
import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2.49.4";
import { CURRENCY, isPaidMemorialCheckout, newToken, PRICE_PENCE } from "./memorial.ts";

export const env = (name: string, fallback = ""): string => (Deno.env.get(name) ?? fallback).trim();

export const SITE_URL = () => env("SITE_URL", "https://theluckylop.co.uk").replace(/\/+$/, "");

// ---------------------------------------------------------------- HTTP

function allowedOrigins(): string[] {
  const list = env("ALLOWED_ORIGINS", "https://theluckylop.co.uk,https://www.theluckylop.co.uk");
  return list.split(",").map((s) => s.trim().replace(/\/+$/, "")).filter(Boolean);
}

export function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") ?? "";
  const h: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-client-info",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
  if (allowedOrigins().includes(origin)) h["Access-Control-Allow-Origin"] = origin;
  return h;
}

/** Refuses browser requests from other websites. (Requests with no Origin, e.g. Stripe, are allowed.) */
export function originAllowed(req: Request): boolean {
  const origin = req.headers.get("origin");
  return !origin || allowedOrigins().includes(origin);
}

export function json(req: Request, status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(req), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export const fail = (req: Request, status: number, error: string) => json(req, status, { ok: false, error });

export const BUSY = "Too many attempts. Please wait a little while and try again.";
export const BROKEN = "Sorry, something went wrong on our side. Please try again in a few minutes.";

// ---------------------------------------------------------------- clients

let _admin: SupabaseClient | null = null;
/** Service-role client. Bypasses RLS, so it is only ever used inside these functions. */
export function admin(): SupabaseClient {
  if (!_admin) {
    _admin = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return _admin;
}

let _stripe: Stripe | null = null;
export function stripe(): Stripe {
  if (!_stripe) {
    const key = env("STRIPE_SECRET_KEY");
    if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
    const opts: Stripe.StripeConfig = { httpClient: Stripe.createFetchHttpClient(), maxNetworkRetries: 2, timeout: 20000 };
    // Only for automated tests against a fake Stripe server. Never set this in production.
    const testBase = env("STRIPE_API_BASE_FOR_TESTS");
    if (testBase) {
      if (!key.startsWith("sk_test_")) throw new Error("STRIPE_API_BASE_FOR_TESTS needs a test key");
      const u = new URL(testBase);
      Object.assign(opts, { host: u.hostname, port: Number(u.port || 80), protocol: u.protocol.replace(":", "") });
    }
    _stripe = new Stripe(key, opts);
  }
  return _stripe;
}

// ---------------------------------------------------------------- abuse limits

/** A salted hash of the visitor's IP address. The address itself is never stored. */
export async function visitorHash(req: Request): Promise<string> {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const data = new TextEncoder().encode(env("HASH_SALT", "lucky-lop") + "|" + ip);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", data));
  return Array.from(digest.slice(0, 16), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** True if this request is allowed. Counts it against every listed limit. */
export async function withinLimits(limits: { bucket: string; max: number; seconds: number }[]): Promise<boolean> {
  for (const l of limits) {
    const { data, error } = await admin().rpc("rate_limit_hit", { p_bucket: l.bucket, p_limit: l.max, p_window_seconds: l.seconds });
    if (error) {
      console.error("rate limit check failed", error.message);
      return false; // fail closed
    }
    if (data !== true) return false;
  }
  return true;
}

// ---------------------------------------------------------------- memorial rows

export type MemorialRow = {
  id: string;
  status: string;
  continue_token: string;
  customer_email: string | null;
};

/**
 * Creates the "paid, waiting for details" memorial for a Stripe Checkout
 * Session, after checking it really is a completed £5.00 GBP memorial payment.
 * Safe to call any number of times for the same session: only one row is
 * ever created (stripe_session_id is unique). Sends the continuation email
 * the first time only.
 */
export async function ensureMemorialForSession(session: Stripe.Checkout.Session):
  Promise<{ ok: true; row: MemorialRow; created: boolean } | { ok: false; reason: string }> {
  const paid = isPaidMemorialCheckout(session);
  if (!paid.ok) return paid;

  const email = session.customer_details?.email ?? session.customer_email ?? null;
  const pi = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;

  const inserted = await admin()
    .from("memorials")
    .upsert({
      stripe_session_id: session.id,
      stripe_payment_intent: pi,
      amount_total: PRICE_PENCE,
      currency: CURRENCY,
      payment_status: "paid",
      customer_email: email,
      continue_token: newToken(),
    }, { onConflict: "stripe_session_id", ignoreDuplicates: true })
    .select("id, status, continue_token, customer_email");
  if (inserted.error) throw new Error("insert memorial: " + inserted.error.message);

  if (inserted.data && inserted.data.length === 1) {
    const row = inserted.data[0] as MemorialRow;
    await sendContinueEmail(row).catch((e) => console.error("continue email failed", e?.message ?? e));
    return { ok: true, row, created: true };
  }

  const existing = await admin().from("memorials")
    .select("id, status, continue_token, customer_email").eq("stripe_session_id", session.id).single();
  if (existing.error) throw new Error("load memorial: " + existing.error.message);
  return { ok: true, row: existing.data as MemorialRow, created: false };
}

export const continueLink = (token: string) => `${SITE_URL()}/rainbow-bridge/create?token=${encodeURIComponent(token)}`;

// ---------------------------------------------------------------- email (optional, via Resend)

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

/** Sends an email if RESEND_API_KEY and EMAIL_FROM are set. Returns false when email isn't set up. */
export async function sendEmail(to: string, subject: string, text: string, html: string): Promise<boolean> {
  const key = env("RESEND_API_KEY"), from = env("EMAIL_FROM");
  if (!key || !from || !to) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, text, html, reply_to: env("ADMIN_EMAIL") || undefined }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return true;
}

async function sendContinueEmail(row: MemorialRow) {
  if (!row.customer_email) return;
  const link = continueLink(row.continue_token);
  const text = `Thank you for supporting The Lucky Lop.\n\n` +
    `Your £5 Rainbow Bridge memorial payment has been received. If you haven't finished your memorial yet, ` +
    `you can add your rabbit's name, photo and tribute here:\n\n${link}\n\n` +
    `Please keep this link private: anyone with it can complete the memorial.\n\n` +
    `With love,\nJamie and Emma\nThe Lucky Lop Rabbit Rescue`;
  const html = `<p>Thank you for supporting The Lucky Lop.</p>` +
    `<p>Your £5 Rainbow Bridge memorial payment has been received. If you haven't finished your memorial yet, ` +
    `you can add your rabbit's name, photo and tribute here:</p>` +
    `<p><a href="${esc(link)}">Finish your memorial</a></p>` +
    `<p>Please keep this link private: anyone with it can complete the memorial.</p>` +
    `<p>With love,<br>Jamie and Emma<br>The Lucky Lop Rabbit Rescue</p>`;
  await sendEmail(row.customer_email, "Your Rainbow Bridge memorial", text, html);
}

export async function notifyAdminOfReport(memorialId: string, name: string | null, reason: string, status: string) {
  const to = env("ADMIN_EMAIL");
  if (!to) return;
  const link = `${SITE_URL()}/rainbow-bridge#memorial-${memorialId}`;
  const hidden = status === "hidden";
  const subject = hidden ? `Rainbow Bridge: memorial hidden after reports (${name ?? memorialId})` : `Rainbow Bridge: memorial reported (${name ?? memorialId})`;
  const text = `A visitor reported the memorial "${name ?? ""}" (id ${memorialId}).\n\nReason given:\n${reason || "(none)"}\n\n` +
    (hidden ? `It has now been hidden automatically. To put it back, set its status to "published" in Supabase (Table Editor > memorials). To take it down for good, set it to "removed".\n` :
      `It is still visible: ${link}\nTo remove it, set its status to "removed" in Supabase (Table Editor > memorials).\n`);
  await sendEmail(to, subject, text, `<pre style="font:14px/1.5 sans-serif;white-space:pre-wrap">${esc(text)}</pre>`);
}

// ---------------------------------------------------------------- share pages (optional)

/**
 * Asks GitHub to rebuild the Rainbow Bridge share pages straight away
 * (.github/workflows/memorial-pages.yml). Needs GITHUB_DISPATCH_TOKEN: a fine-grained
 * token for this repository only, with "Contents: read and write". Without it, the
 * pages are still rebuilt every 15 minutes.
 */
export async function refreshSharePages(): Promise<void> {
  const token = env("GITHUB_DISPATCH_TOKEN");
  if (!token) return;
  const repo = env("GITHUB_REPO", "theluckyloprescue-star/The-Lucky-Lop");
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/dispatches`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "lucky-lop-rainbow-bridge",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ event_type: "memorial-changed" }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("share page refresh failed", res.status, (await res.text()).slice(0, 200));
  } catch (e) {
    console.error("share page refresh failed", (e as Error)?.message ?? e);
  }
}
