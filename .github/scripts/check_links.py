"""Checks that every link, image and video on the site points at a file that exists.

Runs automatically on GitHub (see .github/workflows/check-links.yml) every time
changes are pushed. It only checks the site's own files, not other websites.
"""
import glob
import os
import re
import sys

broken = []
for page in sorted(glob.glob('*.html') + glob.glob('blog/*.html')):
    if page.startswith('google'):
        continue
    text = open(page, encoding='utf-8').read()
    folder = os.path.dirname(page)
    for url in re.findall(r'(?:href|src|poster)="([^"#?]+)', text):
        if url.startswith(('http:', 'https:', 'mailto:', 'tel:', 'data:', '$', '//')):
            continue
        path = url.lstrip('/') if url.startswith('/') else os.path.normpath(os.path.join(folder, url))
        if not os.path.exists(path):
            broken.append(f'{page}: {url}')

if broken:
    print('Broken links found:')
    print('\n'.join('  ' + b for b in broken))
    sys.exit(1)
print('All links OK')
