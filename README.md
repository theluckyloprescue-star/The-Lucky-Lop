# The Lucky Lop — Website

This is the full source for The Lucky Lop Rabbit Rescue website. It's plain HTML, CSS and a little JavaScript — no build tools, no backend, so it works straight away on GitHub Pages.

## Folder structure

```
theluckylop/
├── index.html          Home / Help Us page
├── about.html           About Us
├── rabbits.html          Rabbits currently looking for homes
├── gallery.html          Photo gallery with lightbox
├── blog.html             Blog listing page
├── support.html          Sponsor a rabbit (theluckylop.co.uk/support)
├── donate.html           One-off and monthly donations, wishlist, collection box, donated items
├── contact.html          Phone, email, Facebook, enquiries
├── rabbit-care.html      Rabbit care guide: the hub page linking to each guide
├── rabbit-care/          One page per care topic (diet, can-rabbits-eat, housing,
│                         companionship, behaviour, health, vaccinations, neutering)
├── rabbit-welfare-reform-act.html  Our campaign page (blog/rabbit-welfare-reform-act.html only forwards old links to it)
├── rehome.html           "Need to rehome a rabbit?" page
├── game.html             "Play Our Game" page, with how to put the game on a phone or tablet
├── game/                 The game itself (see "Our game")
│   ├── play/              The version that runs in the browser (theluckylop.co.uk/game/play/)
│   ├── the-lucky-lop.apk  The Android app file people can download
│   └── version.json      The newest version number. The Android app reads it
├── game-privacy.html    The game's privacy page. Google Play links to it, so don't move it
├── game-terms.html      The game's terms
├── app-ads.txt          Says which adverts belong to the game. Google reads it, so it has to stay here
├── privacy.html          Privacy notice
├── thank-you.html        Thank-you page to send donors to after donating (hidden from Google)
├── 404.html              "Page not found" page (GitHub Pages uses it automatically)
├── sitemap.xml           List of pages for Google — add new pages/blog posts here
├── robots.txt            Tells search engines they may index the site
├── css/
│   └── style.css         One shared stylesheet for the whole site
├── js/
│   └── main.js            Mobile menu, gallery, sponsor picker, enquiry emails, statistics
├── images/
│   ├── logo.png            Your logo (already in place)
│   ├── share.jpg           Picture shown when the site is shared on Facebook etc.
│   ├── icons/              Browser tab and phone home-screen icons
│   ├── placeholder.svg      Default "add photo" placeholder
│   ├── rabbits/              Photos of individual rabbits
│   ├── gallery/               Gallery photos
│   ├── sponsor/               Square photos for the "Choose a rabbit to sponsor" grid
│   ├── stories/               Photos used in rescue stories
│   ├── game/                  Pictures from the game, for the game page and home page
│   └── blog/                   Blog post photos
├── videos/                Short videos (keep them small, see "Photo sizes")
└── blog/
    ├── welcome-to-the-lucky-lop.html
    ├── fundraising-day-cross-scythes.html
    └── ...                  One file per post — copy an existing post to start a new one
```

## How to publish it on GitHub Pages

1. Create a new repository on GitHub (e.g. `theluckylop`).
2. Upload every file and folder from this `theluckylop/` folder into the root of that repository, keeping the folder structure exactly as it is.
3. In the repository, go to **Settings → Pages**.
4. Under "Source", choose the `main` branch and `/ (root)` folder, then save.
5. GitHub will give you a live web address (usually `https://yourusername.github.io/theluckylop/`) within a minute or two.

You don't need any special software to upload — you can drag and drop all the files and folders straight into GitHub's web interface if you don't want to use Git directly.

## How to update things

Every place you're likely to want to change is marked in the HTML with:

```
<!-- EDIT THIS SECTION -->
   ... content ...
<!-- END EDIT THIS SECTION -->
```

**Add a rabbit** → open `rabbits.html`, copy one whole rabbit `<div class="card">` block, paste it, and change the details. Add a photo to `images/rabbits/` and update the `src`.

**Add a gallery photo** → open `gallery.html`, copy one `<div class="gallery-item">` block, paste it, add your photo to `images/gallery/`, and update the `src` and `data-category`.

**Edit a rabbit care guide** → open the page in `rabbit-care/` (e.g. `rabbit-care/diet.html`) and change the text inside the white boxes. Each guide ends with its sources and a "Last reviewed" date; update the date when you check it. Each guide's share picture is in `images/care/`. Old links such as `rabbit-care#diet` are automatically sent on to the new guide page.

**Add a blog post** → copy an existing post in `blog/` (e.g. `blog/regular-car-boot-sales.html`), rename it, fill in your title/date/content, and update the `og:` and `canonical` lines near the top to match the new file name and picture. Then add a matching card to the top of `blog.html` linking to your new file, and add the new address to `sitemap.xml`.

**Our game** → everything inside `game/` is made by the game's own project, so please don't edit those files by hand. To put a new version on the site, replace the whole `game/play/` folder and `game/the-lucky-lop.apk` with the new ones, then change the size and version number in `game.html` and the version in `game/version.json`. While the game is being made, `game.html` and `index.html` both say it is still in development, so take that wording out when it is finished. To take the game off the site, delete `game.html`, `game/` and `images/game/`, its line in `sitemap.xml`, and the "OUR GAME" section in `index.html`.

**Photo sizes** → photos straight from a phone are usually 3–5 MB each, which makes pages very slow on mobile data. Before uploading, resize photos to about **1600 pixels** on the longest side (most phones' "share → resize" or a free site like squoosh.app does this). Aim for under 500 KB per photo.

**Change the logo** → replace `images/logo.png` with a new file of the same name (or update the `src` on every page if you rename it).

## Notes

- All pages share `css/style.css` and `js/main.js` — edit those once and the change applies everywhere.
- Every page loads them as `css/style.css?v=20261214a` and `js/main.js?v=20261212d`. The `?v=` number makes visitors' browsers fetch the new version instead of an old saved copy. If you change either file, change that number on every page (GitHub's search, or any editor's find-and-replace, makes this quick). Otherwise some visitors may see the old look for a while.
- The navigation menu turns into a hamburger button automatically on small screens.
- The gallery lightbox and filter buttons, and the mobile menu, are all handled by `js/main.js` — no extra setup needed.
- Our public email address is **info@theluckylop.co.uk** — use this everywhere (not a personal address).
- We are an independent non-profit rescue awaiting the outcome of our charity application. Don't describe us as a registered charity, and don't mention charity status on the site, until registration is confirmed.
- This site has no contact form, since a working form needs a backend or a third-party service. The Contact page instead points people to phone, email and Facebook, which all work with zero setup.

## Page addresses (no ".html")

Pages are linked as `theluckylop.co.uk/about`, `/rabbits`, `/blog/meet-tink` and so on, but the files are still called `about.html`, `rabbits.html`, etc. GitHub Pages serves `about.html` at both `/about` and `/about.html`, so old links ending in `.html` keep working.

- **Linking to a page:** leave off `.html`, e.g. `href="rabbits"`, `href="support#sponsor"`, or `href="../contact"` from inside `blog/`. Link to the home page as `href="./"` (or `href="../"` from inside `blog/`).
- **New page or blog post:** in its `canonical` and `og:url` lines, and in `sitemap.xml`, use the address without `.html`, e.g. `https://theluckylop.co.uk/blog/my-new-post`.
- **Images, CSS and JavaScript** keep their full file names (`images/...jpg`, `css/style.css`).
- Each page's canonical tag tells Google the clean address is the real one, so `/about` and `/about.html` aren't treated as two different pages. If someone arrives on an old `.html` link, the address bar quietly switches to the clean address.
- The thank-you page to use in Donorbox and Stripe is `https://theluckylop.co.uk/thank-you`.

## Rainbow Bridge memorial wall

`rainbow-bridge.html` (the wall) and `rainbow-bridge/create.html` (the form after paying) use Supabase and Stripe. The server code is in `supabase/`, and the website settings are in `js/rainbow-bridge-config.js`. While that file is empty, the pages show a "being set up" message. **See [RAINBOW-BRIDGE-SETUP.md](RAINBOW-BRIDGE-SETUP.md)** for setup, going live and removing memorials.

## Visitor statistics (GoatCounter)

The site uses [GoatCounter](https://www.goatcounter.com), a free statistics service for non-profits. It doesn't use cookies or collect personal information, so **no cookie banner is needed**. See the numbers at https://theluckylop.goatcounter.com.

1. The code is set in `js/main.js`: `var GOATCOUNTER_CODE = 'theluckylop';`
2. To switch statistics off, empty the quotes: `var GOATCOUNTER_CODE = '';`
3. The privacy page automatically gains a short paragraph about statistics when they're switched on.

Besides page visits, GoatCounter's "Events" list shows clicks on the important buttons: donate (Stripe and Donorbox), choosing a rabbit and tier to sponsor, adoption enquiry emails (with the rabbit's name), the Amazon wishlist, phone, email and Facebook links.

## Google Search Console

The site is already verified with Google (that's what the `google32b8d08d1dad8297.html` file is for, so don't delete it).

1. Go to [search.google.com/search-console](https://search.google.com/search-console) and open the theluckylop.co.uk property.
2. Click **Sitemaps**, type `sitemap.xml` and press **Submit**. Google will then find new pages and blog posts by itself.
3. Once a month, look at **Performance** (what people search to find you) and **Pages** (any pages Google can't show).

When you publish an important new page, you can speed things up by pasting its address into the search bar at the top of Search Console and choosing **Request indexing**.

## Automatic link check

Every time changes are pushed to GitHub, a check runs that makes sure no link, photo or video on the site is broken (see `.github/workflows/check-links.yml`). If something is missing, GitHub shows a red ❌ next to the change. Click it to see which page and link is broken.

## Keeping the site fresh

**Whenever a rabbit's situation changes**
- **New rabbit:** add a card to `rabbits.html` (remember the name in `data-enquire="..."`), a square photo in `images/sponsor/`, and a button in the sponsor grid on `support.html`. Add them to the rabbit menu in the Donorbox sponsorship form too.
- **Reserved or adopted:** change their status tag in `rabbits.html`. Adopted rabbits are left out of the Home page automatically. Remove them from the sponsor grid and the Donorbox rabbit menu, and consider a short "adopted" post on the blog.

**Every month**
- Post at least one blog update (a new arrival, a vet visit, an adoption, an event). Fresh posts help with Google and show supporters the rescue is active. Add each post to `blog.html` and `sitemap.xml`.
- Check the costs on the Home page ("What things cost"), on `donate.html`, in the sponsorship FAQ on `support.html`, and the adoption fee on `rabbits.html` are still right.
- Have a look at GoatCounter and Search Console.

**Seasonal notices**
- Notices like the Christmas adoption pause use `data-show-until="YYYY-MM-DD"` and disappear by themselves after that date. Copy one to make a new notice.

**Events**
- After an event has happened, add a "Past event" tag on `blog.html` and a short note at the top of the post, as with the Cross Scythes fundraiser.

