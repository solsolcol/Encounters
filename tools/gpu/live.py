#!/usr/bin/env python3
"""live.py <folder> [site] · A FOLDER MADE THE BUILD THAT IS LIVE, from whatever build it holds (up.sh, 24 Dec 2026): the live page and its engine are fetched and read for what they name (every asset by its own hash), what the folder has
under that name stays, what it lacks is fetched, sixty-four at a time, what the live build no longer names goes. An empty folder is filled whole. Files whose names carry no hash (the fonts' own among them) are the ones in tools/gpu/list.txt.
Each file fetched is held against the hash in its own name where it has one. A deploy that takes the site's place meanwhile (a file named a second ago is gone) is met by beginning again. Exits 1, saying which, unless the folder is whole."""
import sys, os, re, base64, hashlib, concurrent.futures as cf, urllib.request
D = sys.argv[1]; SITE = (sys.argv[2] if len(sys.argv) > 2 else 'https://masterz-encounters-game.netlify.app').rstrip('/'); HASHED = re.compile(r'\.[0-9a-f]{10}(?=\.\w+$)')
def get(n):
    for go in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(SITE + '/' + n, headers={'User-Agent': 'Mozilla/5.0'}), timeout=90) as r: return r.read()
        except Exception as e: err = e
    raise err
def fill():
    os.makedirs(D, exist_ok=True); html = get('index.html'); t = html.decode('utf-8', 'replace')
    read = lambda t: t + ' '.join(base64.b64decode(b[:len(b) // 4 * 4]).decode('utf-8', 'replace') for b in re.findall(r'[A-Za-z0-9+/]{160,}', t)); blob = read(t)
    for n in sorted(set(re.findall(r'assets/game\.[0-9a-f]{10}\.js', blob))): blob += read(get(n).decode('utf-8', 'replace'))      # (the engine's own file holds the table of every asset)
    named = {m if m.startswith('assets/') else 'assets/' + m for m in re.findall(r'(?:assets/)?(?:[\w-]+/)*[\w-]+\.[0-9a-f]{10}\.\w+', blob)}
    here = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'list.txt'); listed = {l.strip() for l in open(here) if l.strip()} - {'_headers'}; bare = lambda n: HASHED.sub('', n); by = {bare(n) for n in named}
    want = named | {n for n in listed if bare(n) not in by}; have = {os.path.relpath(os.path.join(p, f), D) for p, _, F in os.walk(D) for f in F}
    gone = [n for n in have if n not in want and HASHED.search(n)]; miss = sorted(n for n in want if n not in have or not HASHED.search(n) and not n.startswith('assets/')); bad = []
    def lay(n):
        try: b = get(n)
        except Exception as e: bad.append(f'{n}: {e}'); return 0
        m = HASHED.search(n)
        if m and m.group()[1:] not in (hashlib.sha1(b).hexdigest()[:10], hashlib.sha256(b).hexdigest()[:10], hashlib.md5(b).hexdigest()[:10]): odd.append(n)
        p = os.path.join(D, n); os.makedirs(os.path.dirname(p) or D, exist_ok=True)
        with open(p + '.part', 'wb') as f: f.write(b)
        os.replace(p + '.part', p); return len(b)
    odd = []
    with cf.ThreadPoolExecutor(64) as ex: size = sum(ex.map(lay, miss))
    for n in gone: os.remove(os.path.join(D, n))
    print(f'the live build in {D}: {len(want)} files, {len(miss)} fetched ({size / 1048576:.0f} MB), {len(gone)} gone' + (f', {len(odd)} not by their name\'s hash: {odd[:3]}' if odd else ''))
    return bad
for go in range(3):
    bad = fill()
    if not bad: break
[print('NOT LAID', x) for x in bad[:9]]; sys.exit(1 if bad else 0)
