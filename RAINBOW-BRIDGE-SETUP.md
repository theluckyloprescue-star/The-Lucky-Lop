# Rainbow Bridge memorial wall: setup guide

**Status (15 December 2026):** set up on Supabase project `tqcdwdxnnarcmewscwum` (EU, Ireland) with Stripe in **live** mode. Tested end to end with Stripe test payments (successful, declined and cancelled) before switching to live. Still to do once the pages are live: one real £5 memorial to confirm the live webhook, which can be refunded afterwards.

The Rainbow Bridge uses two outside services, which you create and control:

- **Supabase** stores the memorials and photos, and runs the small server programs (the "Edge Functions") that talk to Stripe.
- **Stripe** takes the £5 payments.

Until the steps below are done, the Rainbow Bridge page just says *"Our Rainbow Bridge is being set up and will open soon."* It shows no payment button, so nothing can go wrong in the meantime.

> **Keep secret keys secret.** Stripe secret keys (`sk_...`), the Stripe webhook signing secret (`whsec_...`) and Supabase's `service_role` / secret key only ever go into **Supabase → Edge Functions → Secrets**. Never put them in GitHub, in the website files or in a chat message. The only two values that go in the website are the Project URL and the **publishable** key, and both are designed to be public.

---

## How it works (in plain English)

1. A visitor clicks **Create a memorial**, then **Continue to payment (£5)**.
2. Our `create-checkout` function asks Stripe for a £5 payment page. The price is set on the server, so visitors can't change it.
3. The visitor pays on Stripe's own page, then Stripe sends them back to `theluckylop.co.uk/rainbow-bridge/create`.
4. At the same time, Stripe sends a signed message (a "webhook") to our `stripe-webhook` function. The function checks the signature, then checks that the payment is complete, fully paid, exactly £5.00 and in GBP. Only then does it create a memorial waiting for details. If Stripe sends the same message twice, nothing is duplicated.
5. The visitor fills in the name, photo, optional dates and tribute. The `memorial-form` function checks everything, cleans the photo (stripping hidden data such as GPS location), stores it and **publishes the memorial straight away**.
6. The Rainbow Bridge page reads published memorials directly from the database, newest first, 12 at a time. New memorials appear without changing the website.

**If someone pays and then closes the page:** the address bar on the form page holds a private link they can bookmark. If email is set up (step 7), they are also emailed that link. If not, you can find their memorial in Supabase and send them the link yourself (see *Looking after memorials*).

**Reports:** each memorial has a **Report this memorial** link. Once 3 different visitors have reported a memorial, it is hidden automatically until you check it.

---

## The quick route: let Claude do the technical steps

You do the account and dashboard steps (1, 4, 5 and 6 below), which need your login anyway. Claude can do steps 2 and 3 (database and functions) and then run a full test payment in Stripe **test mode**. To allow that, Claude asks for a Supabase access token through a secure form, which stores it in this session's environment settings and never in GitHub or the chat:

- Supabase → click your profile picture (top right) → **Account preferences** → **Access Tokens** → **Generate new token** → name it "Claude setup" → copy it into the secure form when asked.
- You can delete the token on the same page once setup is finished.

If you'd rather do everything yourself, follow every step below.

---

## Step 1: Create the Supabase project

1. Go to <https://supabase.com> and sign up (or sign in).
2. Click **New project**.
3. **Name:** `the-lucky-lop`.
4. **Database password:** click **Generate a password** and save it in your password manager. Nobody else needs it.
5. **Region:** choose **West EU (London)**, or the nearest UK/EU option offered.
6. Click **Create new project** and wait a minute or two.

Good to know about the free plan:

- It includes 1 GB of file storage. Photos are resized to at most 1600 pixels, usually 200–500 KB each, so that's room for a few thousand memorials.
- Free projects are **paused after a week with no activity**. Normal visits to the Rainbow Bridge page count as activity. If the project ever pauses, open the Supabase dashboard and click **Restore**. The paid plan never pauses.

## Step 2: Create the database tables

1. In your project, open **SQL Editor** (left-hand menu) → **New query**.
2. Open the file `supabase/migrations/20261215120000_rainbow_bridge.sql` from this repository, copy all of it and paste it into the editor.
3. Click **Run**. You should see "Success. No rows returned".
4. Check: **Table Editor** shows `memorials`, `memorial_reports`, `rate_limits` and `stripe_events`. **Storage** shows a bucket called `memorial-photos`.

## Step 3: Deploy the Edge Functions

*(Claude can do this for you; see the quick route above.)* On a computer with [Node.js](https://nodejs.org) installed, open a terminal in this repository's folder and run:

```
npx supabase login
npx supabase link --project-ref YOUR-PROJECT-REF
npx supabase functions deploy
```

Your project ref is the part of your Project URL before `.supabase.co` (Supabase → **Project Settings** → **General** → **Project ID**). The deploy uploads all four functions: `create-checkout`, `stripe-webhook`, `memorial-form` and `report-memorial`. They are set up so they don't require a Supabase login, because each one does its own checks.

## Step 4: Stripe, in test mode first

Test mode uses pretend money, so you can try everything safely.

1. Sign in at <https://dashboard.stripe.com> and switch on **Test mode** (the toggle near the top right; on newer layouts it's a "Sandbox" or "Test mode" option in the account menu).
2. **Secret key:** **Developers** → **API keys** → **Secret key** → **Reveal test key** → copy it. It starts with `sk_test_`. You'll paste it in step 5.
3. **Webhook:** **Developers** → **Webhooks** → **Add endpoint** (newer layouts: **Add destination** → **Your account** → **Webhook endpoint**).
   - **Endpoint URL:** `https://YOUR-PROJECT-REF.supabase.co/functions/v1/stripe-webhook`
   - **Events to send:** `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`
   - Save, then on the endpoint's page click **Reveal** under **Signing secret** and copy it. It starts with `whsec_`.

## Step 5: Put the secrets into Supabase

Supabase → **Edge Functions** (left-hand menu) → **Secrets** (on some layouts: **Project Settings** → **Edge Functions**). Add each of these, using **Add another** between them, then click **Save**:

| Name | Value |
|---|---|
| `STRIPE_SECRET_KEY` | the `sk_test_...` key from step 4 |
| `STRIPE_WEBHOOK_SECRET` | the `whsec_...` signing secret from step 4 |
| `HASH_SALT` | any long random text, e.g. 40 characters from your password manager's generator |
| `SITE_URL` | `https://theluckylop.co.uk` |
| `ALLOWED_ORIGINS` | `https://theluckylop.co.uk,https://www.theluckylop.co.uk` |

Optional:

| Name | Value |
|---|---|
| `REPORT_HIDE_THRESHOLD` | how many reports hide a memorial (default `3`) |
| `ADMIN_EMAIL` | `info@theluckylop.co.uk`, to be emailed when a memorial is reported (needs step 7) |

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided to the functions automatically, so you don't add them. **Never add `STRIPE_API_BASE_FOR_TESTS`**: it exists only for automated tests on a developer's computer.

## Step 6: Connect the website

Two public values go into `js/rainbow-bridge-config.js`:

- **Project URL:** Supabase → **Project Settings** → **Data API** (or **API**) → **Project URL**, e.g. `https://abcdefghijklm.supabase.co`
- **Publishable key:** Supabase → **Project Settings** → **API Keys** → **Publishable key** (starts with `sb_publishable_`). If your project only shows "legacy" keys, use the **anon public** key instead.

Send these two values to Claude and they'll be added on the review branch. They are safe to share: the database only lets them read published memorials. **Never** use the `secret` / `service_role` key here.

## Step 7 (optional): Emails

Without this, everything still works, but people who pay and leave before finishing won't be emailed their link, and you won't be emailed about reports.

1. Create a free account at <https://resend.com>.
2. **Domains** → **Add domain** → `theluckylop.co.uk`, then add the DNS records it shows wherever your domain's DNS is managed. Wait for it to say **Verified**.
3. **API Keys** → **Create API key** (permission: *Sending access*) → copy it.
4. Add these Supabase secrets (as in step 5): `RESEND_API_KEY` = that key, `EMAIL_FROM` = `The Lucky Lop <memorials@theluckylop.co.uk>`, and `ADMIN_EMAIL` = `info@theluckylop.co.uk`.

## Step 8: Test it (still in test mode)

Claude can run the full journey against your real project before anything goes live. Once the pages are live, try it yourself too:

1. Go to `/rainbow-bridge` → **Create a memorial** → **Continue to payment (£5)**.
2. **Cancelled payment:** click the back arrow on Stripe's page. You should return to the Rainbow Bridge with "Your payment was cancelled and you haven't been charged."
3. **Failed payment:** pay with card `4000 0000 0000 0002` (any future date, any CVC). Stripe should decline it, and no memorial is created.
4. **Successful payment:** pay with `4242 4242 4242 4242`. You should land on the form with "£5 memorial payment received". Add a name and photo, tick both boxes and publish. The memorial should appear at the top of the Rainbow Bridge.
5. In Stripe → **Developers** → **Webhooks** → your endpoint, the deliveries should show **200 OK**.
6. Delete the test memorials afterwards (see below).

## Step 9: Go live

1. In Stripe, finish **Activate account** (business details and bank account) if you haven't already.
2. Switch Stripe **out** of test mode (or out of the Sandbox) and repeat step 4 in live mode, with one change. Instead of the full secret key, create a **restricted key**: **Developers** → **API keys** → **Create secret key** → **Building your own integration** → **Custom permissions** → set **Checkout Sessions** to **Write** and leave everything else as **None**. It starts with `rk_live_` and can only create payment pages. You also need a **new** live webhook with its own signing secret, because test and live webhooks are separate.
3. In Supabase secrets, replace `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` with the live values.
4. Make one real £5 memorial yourself to confirm, then refund it from Stripe if you like.

Stripe's fee for a standard UK card is a small fixed amount plus a percentage (check <https://stripe.com/gb/pricing>), so you'll receive a little under £5 per memorial.

---

## Sharing memorials

Every memorial has **Share** buttons (Facebook, WhatsApp, Copy link, and the phone's own share menu where available). The link goes to the memorial's own page, `theluckylop.co.uk/rainbow-bridge/m/<memorial id>`, so the rabbit's photo and name show in the preview.

Those pages are plain files on the website, made by a GitHub Action (`.github/workflows/memorial-pages.yml`, using `.github/scripts/build_memorial_pages.py`). It:

- makes a page and a 1200×630 preview picture (in `images/memorials/`) for each published memorial;
- deletes the page and picture when a memorial is hidden or removed;
- saves those files to the website itself, as commits by "github-actions[bot]" that only touch `rainbow-bridge/m/` and `images/memorials/`.

It runs every 15 minutes. With the token below, it also runs within a minute or two of each new memorial. Until a new memorial's page is ready, its link still works, opening the memorial on the Rainbow Bridge page, and the Share buttons say "Getting the share link ready…" until then.

**Recommended: make new share links ready in a minute or two**

1. On GitHub, click your profile picture → **Settings** → **Developer settings** (bottom of the left menu) → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. **Token name:** `Rainbow Bridge share pages`. **Expiration:** the longest offered (put a reminder in your calendar to renew it).
3. **Repository access:** **Only select repositories** → `The-Lucky-Lop`.
4. **Permissions** → **Repository permissions** → **Contents** → **Read and write**. Leave everything else as it is.
5. **Generate token** and copy it (it starts with `github_pat_`).
6. In Supabase → **Edge Functions** → **Secrets**, add `GITHUB_DISPATCH_TOKEN` with that value. Don't put it anywhere else.

To rebuild the share pages by hand: GitHub → **Actions** → **Rainbow Bridge share pages** → **Run workflow**.

---

## Looking after memorials

All of this is done in the Supabase dashboard → **Table Editor** → **memorials**.

- **Remove a memorial:** find the row (use **Filter** → `rabbit_name`), double-click its `status` cell, change it to `removed`, then click **Save**. It disappears from the Rainbow Bridge page immediately, and its share page within about 15 minutes. You can note why in `removed_reason`.
- **Also delete the photo:** copy the row's `photo_path`, then go to **Storage** → **memorial-photos**, find that file and **Delete** it.
- **Reported memorials:** filter `status` = `hidden` (hidden automatically after 3 reports) or sort by `report_count`. To put a memorial back, set `status` to `published`. The reasons people gave are in the `memorial_reports` table.
- **Fix a typo:** edit `rabbit_name` or `tribute` in the row and save.
- **Someone paid but lost their link:** filter by `customer_email`, copy the row's `continue_token`, and send them `https://theluckylop.co.uk/rainbow-bridge/create?token=` followed by that token. This only works while `status` is `awaiting_details`.
- **Refunds:** Stripe → **Payments** → the payment → **Refund**. Then set the memorial to `removed` if needed.

The statuses mean:

- `awaiting_details`: paid, but the form hasn't been filled in yet
- `published`: on the website
- `hidden`: hidden by reports, waiting for you
- `removed`: taken down by you

---

## Security summary

- Visitors can only **read published memorials** (name, dates, tribute, photo and date published). They can't read emails or payment details, and they can't add, change or delete anything. The database enforces this with Row Level Security, so it doesn't rely on the website code.
- Every change goes through the Edge Functions, which hold the secret keys in Supabase secrets.
- Stripe's automatic currency conversion is switched off for memorials, so everyone pays exactly £5.00 in pounds.
- Webhooks are accepted only with a valid Stripe signature. A memorial is created only for a completed, fully paid £5.00 GBP payment, once per payment.
- Photos must really be JPEG, PNG or WebP. The files' contents are checked, not just their names. Photos must be under 5 MB, at least 200 pixels and not animated. Hidden data such as GPS location, camera details and comments is removed before storing.
- Text is length-limited, invisible control characters are stripped, and everything is displayed as plain text, so typed HTML or scripts never run.
- Checkout, form and report requests are rate-limited per visitor (using a scrambled code, not the IP address itself). Hidden "honeypot" fields catch simple bots, and requests from other websites are refused.

## For developers: running the tests

See `supabase/tests/README.md`.
