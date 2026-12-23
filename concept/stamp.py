"""Run before every publish: python concept/stamp.py
Writes a fingerprint of each script and stylesheet into index.html (site.css?v=1a2b3c4d).
Browsers keep files for ten minutes; without this a visitor could get the new page with the old styles."""
import hashlib, pathlib, re

site = pathlib.Path(__file__).parent / 'site'
page = site / 'index.html'
html = page.read_bytes().decode('utf8')


def stamp(m):
    data = (site / m[2]).read_bytes().replace(b'\r\n', b'\n')
    return f'{m[1]}="{m[2]}?v={hashlib.sha256(data).hexdigest()[:8]}"'


new, n = re.subn(r'(src|href)="([\w-]+\.(?:js|css))(?:\?v=\w+)?"', stamp, html)
page.write_bytes(new.encode('utf8'))
print(n, 'files stamped,', 'changed' if new != html else 'nothing new')
