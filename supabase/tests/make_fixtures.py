"""Makes the test images used by supabase/functions/_shared/memorial.test.ts.
Run: python3 supabase/tests/make_fixtures.py   (needs Pillow)"""
import io, os
from PIL import Image, PngImagePlugin
D = os.path.join(os.path.dirname(__file__), 'fixtures')
os.makedirs(D, exist_ok=True)

def photo(w, h):
    im = Image.new('RGB', (w, h))
    px = im.load()
    for y in range(h):
        for x in range(w):
            px[x, y] = ((x * 7) % 256, (y * 5) % 256, ((x + y) * 3) % 256)
    return im

def exif_with_gps():
    ex = Image.Exif()
    ex[0x010F] = 'TestCam'          # Make
    ex[0x0131] = 'SECRET-SOFTWARE'  # Software
    gps = ex.get_ifd(0x8825)
    gps[1] = 'N'; gps[2] = (53.0, 22.0, 51.0); gps[3] = 'W'; gps[4] = (1.0, 28.0, 12.0)
    return ex

def save(name, data):
    open(os.path.join(D, name), 'wb').write(data)

def to_bytes(im, fmt, **kw):
    b = io.BytesIO(); im.save(b, fmt, **kw); return b.getvalue()

base = photo(400, 300)
# JPEG with EXIF + GPS + a comment, plus a hidden script after the end of the image
save('jpeg-exif-gps.jpg', to_bytes(base, 'JPEG', quality=80, exif=exif_with_gps(), comment=b'SECRET-COMMENT')
     + b'<?php echo "hidden"; ?>')
save('jpeg-progressive.jpg', to_bytes(base, 'JPEG', quality=80, progressive=True, exif=exif_with_gps()))
# PNG with text chunks and junk after IEND
meta = PngImagePlugin.PngInfo(); meta.add_text('Comment', 'SECRET-TEXT'); meta.add_text('Author', 'SECRET-AUTHOR')
save('png-text.png', to_bytes(photo(300, 260), 'PNG', pnginfo=meta) + b'<script>alert(1)</script>')
save('png-rgba.png', to_bytes(photo(250, 250).convert('RGBA'), 'PNG'))
# WebP: lossy with EXIF (VP8X container), lossless (VP8L), plain lossy (VP8)
save('webp-exif.webp', to_bytes(photo(320, 240), 'WEBP', quality=80, exif=exif_with_gps()))
save('webp-lossless.webp', to_bytes(photo(260, 210), 'WEBP', lossless=True))
save('webp-plain.webp', to_bytes(photo(300, 300), 'WEBP', quality=70))
# things that must be refused
save('too-small.jpg', to_bytes(photo(120, 120), 'JPEG'))
save('too-wide.png', to_bytes(Image.new('RGB', (6500, 300), (200, 180, 160)), 'PNG'))
frames = [photo(220, 220), Image.new('RGB', (220, 220), (255, 0, 0))]
save('animated.png', to_bytes(frames[0], 'PNG', save_all=True, append_images=frames[1:]))
save('animated.webp', to_bytes(frames[0], 'WEBP', save_all=True, append_images=frames[1:]))
save('real.gif', to_bytes(photo(220, 220), 'GIF'))
save('fake.jpg', b'<html><script>alert("not a photo")</script></html>')
save('image.svg', b'<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><rect width="300" height="300"/></svg>')
good = to_bytes(base, 'JPEG')
save('truncated.jpg', good[: len(good) // 2])
save('empty.jpg', b'')
print('fixtures written to', D)
