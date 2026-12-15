# Rainbow Bridge tests

Everything here runs on a developer's computer. Nothing touches the real Stripe or Supabase.

## 1. Photo and text checks (no services needed)

```
python3 supabase/tests/make_fixtures.py      # makes the test images in fixtures/ (needs Pillow)
deno test --allow-read --allow-write --allow-run supabase/functions/_shared/memorial.test.ts
```

These tests check that:

- good JPEG, PNG and WebP photos pass, with GPS, EXIF, comments and anything hidden after the image data removed, and the photos still open;
- fake, animated, too small, too large, truncated, GIF, SVG and empty files are refused;
- names, dates, tributes and the £5 GBP payment check behave correctly.

## 2. End-to-end back end (local Supabase + fake Stripe)

```
supabase start                                      # local Postgres, Storage and API (needs Docker)
supabase db reset                                   # applies supabase/migrations
# Serve the four functions with these settings (e.g. `supabase functions serve --env-file <file>`):
#   STRIPE_SECRET_KEY=sk_test_anything
#   STRIPE_WEBHOOK_SECRET=whsec_local_test_secret
#   STRIPE_API_BASE_FOR_TESTS=http://127.0.0.1:12111   (Docker: http://host.docker.internal:12111)
#   ALLOWED_ORIGINS=https://theluckylop.co.uk
FUNCTIONS_URL=http://127.0.0.1:54321/functions/v1 API_URL=http://127.0.0.1:54321 \
ANON_KEY=... SERVICE_ROLE_KEY=... \
deno test -A supabase/tests/integration.test.ts
```

`fake-stripe.ts` stands in for Stripe's API on port 12111. The tests sign webhooks the same way Stripe does.

The tests cover:

- the £5 price fixed on the server;
- cancelled, failed, still-processing and delayed payments;
- forged, missing and replayed webhook signatures;
- wrong amount, currency or product;
- duplicate and simultaneous webhooks;
- a return from Stripe before the webhook arrives;
- invalid photos and text;
- publishing, metadata removal and public visibility;
- double submissions;
- reports and auto-hiding, removal and rate limits.

`STRIPE_API_BASE_FOR_TESTS` only works with a `sk_test_` key and must **never** be set on the real project.
