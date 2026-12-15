"""Builds a share page for every published Rainbow Bridge memorial.

Facebook, WhatsApp and similar apps don't run a page's JavaScript, so to show
the rabbit's photo and name when a link is shared, each memorial needs its own
plain HTML page. This script makes them:

  rainbow-bridge/m/<memorial id>.html   the share page (address: /rainbow-bridge/m/<id>)
  images/memorials/<photo id>.jpg       a 1200x630 picture made for link previews

It reads the published memorials from Supabase (with the public, read-only key
in js/rainbow-bridge-config.js), adds pages for new memorials, updates changed
ones and deletes pages for memorials that have been hidden or removed.

Run by .github/workflows/memorial-pages.yml. Needs Pillow (pip install pillow).
Local run: python .github/scripts/build_memorial_pages.py
"""
import datetime
import hashlib
import html
import io
import json
import os
import re
import sys
import urllib.request

from PIL import Image, ImageEnhance, ImageFilter, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# For testing only: RB_OUT_ROOT writes the pages somewhere else, and RB_SUPABASE_URL /
# RB_PUBLISHABLE_KEY read from a different (e.g. local) Supabase.
OUT_ROOT = os.environ.get('RB_OUT_ROOT') or ROOT
PAGES = os.path.join(OUT_ROOT, 'rainbow-bridge', 'm')
IMAGES = os.path.join(OUT_ROOT, 'images', 'memorials')
SITE = 'https://theluckylop.co.uk'
UUID = re.compile(r'^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$')
PHOTO = re.compile(r'^[0-9a-f-]{36}\.(jpg|png|webp)$')


def config():
    js = open(os.path.join(ROOT, 'js', 'rainbow-bridge-config.js'), encoding='utf-8').read()
    url = re.search(r"supabaseUrl:\s*'([^']*)'", js).group(1).rstrip('/')
    key = re.search(r"publishableKey:\s*'([^']*)'", js).group(1)
    return os.environ.get('RB_SUPABASE_URL') or url, os.environ.get('RB_PUBLISHABLE_KEY') or key


def get(url, key=None):
    req = urllib.request.Request(url, headers={'apikey': key} if key else {})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def published(url, key):
    rows, offset = [], 0
    while True:
        # The public key only ever sees published memorials (the database enforces this).
        q = ('select=id,rabbit_name,date_of_birth,date_of_passing,tribute,photo_path,published_at'
             f'&order=published_at.asc&limit=1000&offset={offset}')
        batch = json.loads(get(f'{url}/rest/v1/memorials?{q}', key))
        rows += batch
        if len(batch) < 1000:
            return rows
        offset += 1000


# ------------------------------------------------------------------ text

MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
          'August', 'September', 'October', 'November', 'December']


def nice_date(s):
    if not s:
        return ''
    d = datetime.date.fromisoformat(s)
    return f'{d.day} {MONTHS[d.month - 1]} {d.year}'


def dates_text(m):
    b, p = nice_date(m.get('date_of_birth')), nice_date(m.get('date_of_passing'))
    if b and p:
        return f'{b} – {p}'
    if b:
        return f'Born {b}'
    if p:
        return f'Passed away {p}'
    return ''


def short(text, n):
    text = ' '.join((text or '').split())
    return text if len(text) <= n else text[:n - 1].rsplit(' ', 1)[0] + '…'


e = lambda s: html.escape(s or '', quote=True)


# ------------------------------------------------------------------ share picture

def share_image(photo_bytes):
    """1200x630: the whole photo, centred over a soft, blurred copy of itself, with a thin rainbow."""
    W, H = 1200, 630
    im = ImageOps.exif_transpose(Image.open(io.BytesIO(photo_bytes))).convert('RGB')
    bg = ImageOps.fit(im, (W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(28))
    bg = Image.blend(bg, Image.new('RGB', (W, H), (255, 253, 248)), 0.45)
    stripe_h, pad, border = 12, 34, 6
    box_h = H - stripe_h - 2 * pad
    fg = ImageOps.contain(im, (W - 2 * pad - 2 * border, box_h - 2 * border), Image.LANCZOS)  # enlarges small photos too
    framed = ImageOps.expand(fg, border=border, fill=(17, 17, 17))
    x = (W - framed.width) // 2
    y = pad + (box_h - framed.height) // 2
    bg.paste(framed, (x, y))
    colours = [(244, 167, 167), (248, 201, 154), (247, 227, 154), (184, 223, 174), (167, 208, 239), (201, 182, 234)]
    for i, c in enumerate(colours):
        bg.paste(c, (i * W // len(colours), H - stripe_h, (i + 1) * W // len(colours), H))
    out = io.BytesIO()
    bg.save(out, 'JPEG', quality=84, optimize=True, progressive=True)
    return out.getvalue()


# ------------------------------------------------------------------ page

def chrome():
    """Header, footer and scripts from 404.html, which already uses /absolute links."""
    src = open(os.path.join(ROOT, '404.html'), encoding='utf-8').read()
    body_start = src.index('<body>')
    before_main = src[body_start:src.index('<main')]
    after_main = src[src.index('</main>') + len('</main>'):]
    css = re.search(r'href="(/css/style\.css[^"]*)"', src).group(1)
    ver = re.search(r'\?v=([0-9a-z-]+)', css).group(1)
    # Mark "Rainbow Bridge" as the current menu item.
    before_main = before_main.replace('<a href="/rainbow-bridge">Rainbow Bridge</a>',
                                      '<a href="/rainbow-bridge" class="current" aria-current="page">Rainbow Bridge</a>', 1)
    scripts = (f'<script src="/js/rainbow-bridge-config.js?v={ver}"></script>\n'
               f'<script src="/js/rainbow-bridge.js?v={ver}"></script>\n')
    after_main = after_main.replace('<script src="/js/main.js', scripts + '<script src="/js/main.js', 1)
    return css, before_main, after_main


def page(m, photo_url, image_name, chrome_parts):
    css, before_main, after_main = chrome_parts
    name = m['rabbit_name']
    page_url = f'{SITE}/rainbow-bridge/m/{m["id"]}'
    image_url = f'{SITE}/images/memorials/{image_name}'
    dates = dates_text(m)
    desc = short(m.get('tribute'), 180) or "Forever in our hearts. A memorial on The Lucky Lop's Rainbow Bridge."
    title = f'In memory of {name} | Rainbow Bridge | The Lucky Lop'
    tribute = f'\n    <p class="rb-dialog-tribute">{e(m["tribute"])}</p>' if m.get('tribute') else ''
    dates_html = f'\n    <p class="rb-dates">{e(dates)}</p>' if dates else ''
    return f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<!-- Made automatically by .github/scripts/build_memorial_pages.py. Don't edit: changes are overwritten. -->
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{page_url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Lucky Lop Rabbit Rescue">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="{e('In memory of ' + name)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{page_url}">
<meta property="og:image" content="{image_url}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e('Photo of ' + name)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/images/icons/favicon-48.png">
<link rel="apple-touch-icon" href="/images/icons/apple-touch-icon.png">
<meta name="theme-color" content="#3aa8e0">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Luckiest+Guy&family=Baloo+2:wght@500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{css}">
</head>
{before_main}<main id="main" class="page-wrap">
<div class="rb-wrap">
  <article class="rb-panel rb-rainbow rb-memorial-page" aria-labelledby="rb-m-name">
    <p class="rb-subtitle rb-center">Rainbow Bridge &middot; Forever in our hearts</p>
    <img class="rb-memorial-photo" src="{e(photo_url)}" alt="{e('Photo of ' + name)}">
    <h1 class="comic-heading" id="rb-m-name">{e(name)}</h1>{dates_html}{tribute}
    <div class="rb-share" data-rb-share data-id="{m['id']}" data-name="{e(name)}" data-ready="1"></div>
    <p class="rb-center rb-memorial-links">
      <a class="sp-btn" href="/rainbow-bridge#memorials">See all memorials</a>
      <a class="sp-btn alt" href="/rainbow-bridge#create">Create a memorial</a>
    </p>
    <p class="rb-small rb-center"><a class="text-link" href="/rainbow-bridge#memorial-{m['id']}">Report this memorial</a></p>
  </article>
</div>
</main>{after_main}'''


def main():
    url, key = config()
    if not url or not key:
        print('Rainbow Bridge is not set up (js/rainbow-bridge-config.js is empty). Nothing to do.')
        return
    os.makedirs(PAGES, exist_ok=True)
    os.makedirs(IMAGES, exist_ok=True)
    parts = chrome()
    rows = [m for m in published(url, key) if UUID.match(m['id']) and PHOTO.match(m['photo_path'] or '')]
    keep_pages, keep_images = set(), set()
    added = updated = 0
    for m in rows:
        photo_url = f'{url}/storage/v1/object/public/memorial-photos/{m["photo_path"]}'
        image_name = m['photo_path'].rsplit('.', 1)[0] + '.jpg'
        image_file = os.path.join(IMAGES, image_name)
        if not os.path.exists(image_file):
            try:
                open(image_file, 'wb').write(share_image(get(photo_url)))
            except Exception as ex:  # one bad photo shouldn't stop the rest
                print(f'  could not make share picture for {m["id"]}: {ex}', file=sys.stderr)
                continue
        keep_images.add(image_name)
        page_file = os.path.join(PAGES, m['id'] + '.html')
        new = page(m, photo_url, image_name, parts)
        old = open(page_file, encoding='utf-8').read() if os.path.exists(page_file) else None
        if old != new:
            open(page_file, 'w', encoding='utf-8').write(new)
            added += old is None
            updated += old is not None
        keep_pages.add(m['id'] + '.html')
    removed = 0
    for f in os.listdir(PAGES):
        if f.endswith('.html') and f not in keep_pages:
            os.remove(os.path.join(PAGES, f)); removed += 1
    for f in os.listdir(IMAGES):
        if f.endswith('.jpg') and f not in keep_images:
            os.remove(os.path.join(IMAGES, f))
    print(f'{len(rows)} published memorials: {added} new pages, {updated} updated, {removed} removed.')


if __name__ == '__main__':
    main()
