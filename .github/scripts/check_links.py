"""Checks that every link, image and video on the site points at a file that exists.

Runs automatically on GitHub (see .github/workflows/check-links.yml) every time
changes are pushed. It only checks the site's own files, not other websites.

Pages are linked without ".html" (e.g. "about" or "../blog/meet-tink"), the
way GitHub Pages serves them, so a link counts as OK if either the exact file
or the same name plus ".html" exists. A link ending in "/" needs an index.html.
"""
import glob
import os
import re
import sys


def exists(path):
    if path in ('', '.'):
        path = 'index.html'
    if path.endswith('/'):
        return os.path.exists(os.path.join(path, 'index.html'))
    if os.path.isfile(path):
        return True
    return os.path.isfile(path + '.html')


broken = []
for page in sorted(glob.glob('*.html') + glob.glob('blog/*.html') + glob.glob('rabbit-care/*.html') + glob.glob('rainbow-bridge/*.html')):
    if page.startswith('google'):
        continue
    text = open(page, encoding='utf-8').read()
    folder = os.path.dirname(page)
    for url in re.findall(r'(?:href|src|poster)="([^"#?]*)', text):
        if url == '' or url.startswith(('http:', 'https:', 'mailto:', 'tel:', 'data:', '$', '//')):
            continue
        if url.startswith('/'):
            path = url.lstrip('/')
            if url.endswith('/') and path:
                path += '/'
        else:
            path = os.path.normpath(os.path.join(folder, url))
            if url.endswith('/') or url in ('.', './', '..', '../'):
                path = '' if path == '.' else path + '/'
        if not exists(path):
            broken.append(f'{page}: {url}')

if broken:
    print('Broken links found:')
    print('\n'.join('  ' + b for b in broken))
    sys.exit(1)
print('All links OK')
