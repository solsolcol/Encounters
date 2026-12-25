#!/usr/bin/env python3
"""tools/exam/livecopy.py <a build here> <new folder> · THE LIVE SITE AS IT IS, on this machine: every file the live site's page names, taken from the build that is here where the name (its own hash is in it) is the same, fetched only where it is not. The exam then plays what a player gets."""
import sys, re, os, base64, json, urllib.request, concurrent.futures as cf, pathlib
SITE = 'https://masterz-encounters-game.netlify.app/'; old, new = map(pathlib.Path, sys.argv[1:3])
def get(p):
    for i in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(SITE + p, headers={'User-Agent': 'site-check', 'Cache-Control': 'no-cache'}), timeout=90).read()
        except Exception as e: err = e
    raise SystemExit(f'{p}: {err}')
idx = get(''); txt = idx.decode('utf-8', 'replace'); names = set()
HASHED = re.compile(r'\.[0-9a-f]{8,}\.[a-z0-9]{2,5}$|^assets/fonts/')
def take(t):
    names.update(n for n in re.findall(r'assets/[A-Za-z0-9_./-]+', t) if HASHED.search(n))
    for b in re.findall(r'[A-Za-z0-9+/=]{400,}', t):      # (the page's own table of files is written in base64)
        try: names.update(n for n in re.findall(r'assets/[A-Za-z0-9_./-]+', base64.b64decode(b + '=' * (-len(b) % 4)).decode('utf-8', 'replace')) if HASHED.search(n))
        except Exception: pass
take(txt)
(new / 'assets').mkdir(parents=True, exist_ok=True); (new / 'index.html').write_bytes(idx); done = [0, 0, 0]
def lay(n):
    o, t = old / n, new / n; t.parent.mkdir(parents=True, exist_ok=True)
    if t.exists(): return
    if o.exists(): os.link(o, t); done[0] += 1
    else:
        try: t.write_bytes(get(n)); done[1] += 1
        except SystemExit as e: print('not there:', e); done[2] += 1; return
    if n.endswith(('.css', '.js')): take(t.read_text(errors='replace'))
    if n.endswith('.css'): names.update(str(pathlib.PurePosixPath(n).parent / u) for u in re.findall(r'url\(["\']?([A-Za-z0-9_-][^)"\':]*)', t.read_text(errors='replace')))      # (a sheet names its fonts beside itself)
for _ in range(4):
    todo = [n for n in list(names) if not (new / n).exists() and re.search(r'\.[a-z0-9]{2,5}$', n)]
    if not todo: break
    with cf.ThreadPoolExecutor(12) as ex: list(ex.map(lay, todo))
for f in ('hud.html',):
    try: (new / f).write_bytes(get(f))
    except SystemExit: pass
m = re.search(r'game\.[0-9a-f]+\.js', txt); g = (new / 'assets' / m.group(0)).read_text(errors='replace') if m else ''
print(f'{len(names)} files: {done[0]} from here, {done[1]} fetched, {done[2]} not there;', re.findall(r'v3\d\.\d[^"\']{0,20}build[^"\']{0,8}', txt + g)[:3], m and m.group(0))
