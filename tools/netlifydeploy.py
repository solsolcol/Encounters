#!/usr/bin/env python3
"""tools/netlifydeploy.py — deploy dist/ to Netlify through the MCP's proxy WITHOUT uploading the whole site (v24.20).

Why (30 Oct 2026). The Netlify MCP's deploy zips the directory and POSTs it to Netlify's build system, and that upload
has a ceiling: v24.19's site (621,084,338 bytes unpacked, a 559.6 MB zip) went through and v24.20's (629,336,641 bytes,
567.5 MB) was refused with a bare 500 five times running — the line sits between them, next to 600 MiB (629,145,600).
Chad: "You need to find a way since obviously the size will one day go way past this". The proxy will only take that one
call (POST .../builds) and read a deploy (GET .../deploys/:id) — a digest deploy, the CLI's way, is refused (403) — but
what it uploads is a SOURCE tree that Netlify then BUILDS. So the upload carries only what changed, and the build puts the
rest back:

  - every file of dist/ goes in a manifest with its sha1;
  - a file whose path the LIVE site already serves with the same bytes is CARRIED (the asset names are content hashes, and
    the build re-checks every byte anyway); anything else — a new or changed file, index.html, _headers — is SENT inside
    the zip;
  - the zip's netlify.toml runs _deploy/rebuild.py in Netlify's build, which lays out the site: sent files from the zip,
    carried files from the build cache (by sha1) or else downloaded from the deploy being replaced, EVERY file checked
    against its sha1, the count checked against the manifest. One mismatch and the build fails — nothing is published and
    the site stays exactly as it was;
  - and Netlify publishes the result.

The upload is the size of the change, whatever the size of the game. The proxy URL is a 30-minute credential handed out
by the MCP's deploy-site tool: it is an argument, never written to a file.

  python3 tools/netlifydeploy.py <dist> <proxyUrl> <siteId> [--live https://masterz-encounters-game.netlify.app] [--dry]
"""
import hashlib, http.client, io, json, os, sys, time, urllib.error, urllib.parse, urllib.request, uuid, zipfile

args = [a for a in sys.argv[1:] if not a.startswith('--')]
DIST, PROXY, SITE = args[0], args[1].rstrip('/'), args[2]
LIVE = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--live=')), 'https://masterz-encounters-game.netlify.app').rstrip('/')
DRY = '--dry' in sys.argv

def sha1(p):
    h = hashlib.sha1()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''): h.update(b)
    return h.hexdigest()

# (R112 of docs/V33.0-E5C5-PLAN.md, 22 Dec 2026: "why cant you fucking make it a sop to check for these sort of jerking problems?") THE STANDING MOTION CHECK COMES FIRST: a build
# whose films have not been stepped frame by frame and passed (tools/filmcheck/filmcheck.mjs: its pass.json carries the built chapter's own sha1) is not sent. `--no-filmcheck`
# sends it anyway and says so: for his own "deploy now", never for my hurry.
def _filmcheck():
    import glob
    here = os.path.dirname(os.path.abspath(__file__)); pj = os.path.join(here, 'filmcheck', 'pass.json')
    try: P = json.load(open(pj))
    except Exception: P = None
    ch = (P or {}).get('chapter', 'e5c5'); got = glob.glob(os.path.join(DIST, 'assets', ch + '.*.js'))
    got = [g for g in got if len(os.path.basename(g).split('.')) == 3]
    if not got: return 'no ' + ch + ' chapter in ' + DIST
    h = hashlib.sha1(open(got[0], 'rb').read()).hexdigest()
    names = hashlib.sha1('\n'.join(sorted(os.listdir(os.path.join(DIST, 'assets')))).encode()).hexdigest()      # (every name carries its file's own hash: one engine, one body, one word changed is another build; H-REVIEW's catch, 24 Dec 2026: two builds with one chapter and two engines shared a pass)
    if P and P.get('build') != names: return 'the pass is for another build of this chapter (the engine or a file of it differs): step the films of this one'
    if not P or P.get('sha1') != h: return 'the films of this build (%s, %s) have not passed the motion check: run  ENC_DIST=%s sh tools/bslot.sh node tools/filmcheck/filmcheck.mjs' % (os.path.basename(got[0]), h[:12], DIST)
    print('motion check: passed for %s at %s (%s films, %s known, %s meant)' % (h[:12], P.get('at'), P.get('films'), P.get('known'), P.get('meant')), flush=True); return None
_fc = _filmcheck()
if _fc and '--no-filmcheck' in sys.argv: print('MOTION CHECK SKIPPED BY --no-filmcheck: ' + _fc, flush=True)
elif _fc: print('NOT SENT: ' + _fc, flush=True); sys.exit(3)
# (R218 to R220, 24 Dec 2026: "it becomes even more important to check for clashes, regression, bugs, code review, merge problems"; "You only put it in place after i asked for it?") THE MERGE GATE COMES SECOND: what the game had
# at the last build that went live (tools/live.json: its commit) against what it has; anything gone stops the build here, unless it is named: --gone=name,name (meant, and read by a person). After a deploy that verifies, live.json is this build.
_lj = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'live.json')
def _gate():
    import subprocess
    try: J = json.load(open(_lj))
    except Exception: return 'tools/live.json does not say which commit is live: write {"ref": "<commit>"} there'
    g = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--gone=')), ''); r = subprocess.run([sys.executable, '-I', os.path.join(os.path.dirname(_lj), 'mergegate.py'), J['ref']] + (['--gone', g] if g else []) + next((['--to', a.split('=', 1)[1]] for a in sys.argv if a.startswith('--ref=')), []) + ['--built', DIST], capture_output=True, text=True); print('\n'.join('  ' + l for l in r.stdout.split('\n') if 'STOP' in l or 'GATE' in l or 'GONE' in l), flush=True)
    return None if r.returncode == 0 else 'the merge gate found something gone since build ' + str(J.get('build')) + ' (python3 -I tools/mergegate.py ' + J['ref'] + '): put it back, or name it with --gone='
_mg = _gate()
if _mg: print('NOT SENT: ' + _mg, flush=True); sys.exit(4)

files = {}
for root, _, names in os.walk(DIST):
    for n in names:
        p = os.path.join(root, n); rel = os.path.relpath(p, DIST).replace(os.sep, '/')
        files[rel] = {'sha1': sha1(p), 'size': os.path.getsize(p)}
print(f'{len(files)} files, {sum(f["size"] for f in files.values()) / 1e6:.1f} MB in {DIST}', flush=True)

# which files the live site already serves, byte for byte: only content-hashed assets are candidates (a name that
# carries its own hash cannot hold other bytes); each is HEADed for its length, and the build re-checks the sha1
def live_has(rel, size):
    try:
        req = urllib.request.Request(LIVE + '/' + urllib.parse.quote(rel), method='HEAD', headers={'User-Agent': 'encounters-deploy'})
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status == 200 and int(r.headers.get('Content-Length') or -1) == size
    except Exception:
        return False
import re
HASHED = re.compile(r'^assets/.+\.[0-9a-f]{10}\.[A-Za-z0-9]+$')
carry, send = [], []
import concurrent.futures as _cf                                              # (24 Dec 2026, R225: 895 questions one after another took a minute and a half; thirty-two at once, three seconds)
_names = sorted(files)
with _cf.ThreadPoolExecutor(32) as _ex: _have = list(_ex.map(lambda rel: bool(HASHED.match(rel)) and live_has(rel, files[rel]['size']), _names))
for rel, h in zip(_names, _have): (carry if h else send).append(rel)
sent_bytes = sum(files[r]['size'] for r in send)
print(f'carry {len(carry)} from the live site, send {len(send)} ({sent_bytes / 1e6:.1f} MB):', flush=True)
for r in send: print('   send', r, files[r]['size'], flush=True)

REBUILD = r'''# _deploy/rebuild.py — runs in Netlify's build (tools/netlifydeploy.py wrote it): lays out _site from the files sent in
# this zip and the files carried from the deploy being replaced, every byte checked against the manifest
import hashlib, json, os, shutil, sys, urllib.parse, urllib.request
M = json.load(open('_deploy/manifest.json'))
OUT = '_site'; os.makedirs(OUT, exist_ok=True)
CACHE = os.path.join(os.environ.get('NETLIFY_CACHE_DIR') or '/opt/build/cache', 'encounters-assets')
try: os.makedirs(CACHE, exist_ok=True)
except Exception: CACHE = None
def sha1b(b): return hashlib.sha1(b).hexdigest()
got = {'sent': 0, 'cache': 0, 'live': 0}
def lay(it):                                                                 # (sixteen files at once, each by itself proved against the manifest: 24 Dec 2026; one mismatch and nothing is published)
    rel, f = it
    dst = os.path.join(OUT, rel); os.makedirs(os.path.dirname(dst) or '.', exist_ok=True)
    if f['how'] == 'send':
        b = open(os.path.join('_deploy/send', rel), 'rb').read(); how = 'sent'
    else:
        b = None; cp = CACHE and os.path.join(CACHE, f['sha1'])
        if cp and os.path.exists(cp):
            b = open(cp, 'rb').read(); how = 'cache'
            if sha1b(b) != f['sha1']: b = None
        if b is None:
            for attempt in range(4):
                try:
                    with urllib.request.urlopen(urllib.request.Request(M['live'] + '/' + urllib.parse.quote(rel), headers={'User-Agent': 'encounters-rebuild'}), timeout=300) as r: b = r.read()
                    if sha1b(b) == f['sha1']: break
                    print('sha1 mismatch on', rel, 'attempt', attempt, flush=True); b = None
                except Exception as e:
                    print('fetch failed', rel, e, flush=True); b = None
            how = 'live'
            if b is not None and cp:
                try: open(cp, 'wb').write(b)
                except Exception: pass
    if b is None or sha1b(b) != f['sha1']:
        print('FAILED', rel, flush=True); return None
    open(dst, 'wb').write(b); return how
import concurrent.futures, time
T0 = time.time()
with concurrent.futures.ThreadPoolExecutor(16) as ex: done = list(ex.map(lay, M['files'].items()))
if None in done: print('FAILED:', done.count(None), 'files could not be proved', flush=True); sys.exit(1)
for how in done: got[how] += 1
print('laid in %.0f s' % (time.time() - T0), flush=True)
n = sum(len(fs) for _, _, fs in os.walk(OUT))
if n != len(M['files']): print('FAILED: _site holds', n, 'files, the manifest', len(M['files']), flush=True); sys.exit(1)
print('rebuilt', n, 'files:', got, flush=True)
'''
TOML = '[build]\n  command = "python3 _deploy/rebuild.py"\n  publish = "_site"\n'

manifest = {'live': LIVE, 'files': {rel: {'sha1': f['sha1'], 'size': f['size'], 'how': 'send' if rel in send else 'carry'} for rel, f in files.items()}}
buf = io.BytesIO()
with zipfile.ZipFile(buf, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    z.writestr('netlify.toml', TOML)
    z.writestr('_deploy/rebuild.py', REBUILD)
    z.writestr('_deploy/manifest.json', json.dumps(manifest))
    for rel in send: z.write(os.path.join(DIST, rel), '_deploy/send/' + rel)
zipb = buf.getvalue()
print(f'zip {len(zipb) / 1e6:.2f} MB', flush=True)
if DRY: sys.exit(0)

u = urllib.parse.urlparse(PROXY + f'/api/v1/sites/{SITE}/builds')
bnd = '----NetlifyFormBoundary' + uuid.uuid4().hex
body = (f'--{bnd}\r\nContent-Disposition: form-data; name="zip"; filename="deploy-{int(time.time() * 1000)}.zip"\r\n'
        f'Content-Type: application/zip\r\n\r\n').encode() + zipb + f'\r\n--{bnd}--\r\n'.encode()
c = http.client.HTTPSConnection(u.netloc, timeout=1800)
c.request('POST', u.path, body, {'Content-Type': f'multipart/form-data; boundary={bnd}', 'Content-Length': str(len(body)), 'User-Agent': 'netlify-mcp'})
r = c.getresponse(); rb = r.read()
print('build request', r.status, r.reason, flush=True)
if r.status >= 300: print(rb[:500], flush=True); sys.exit(1)
d = json.loads(rb); d = d[0] if isinstance(d, list) else d
did = d.get('deploy_id'); print('deploy', did, 'build', d.get('id'), flush=True); _t0 = time.time()
last = None
for k in range(900):
    try:
        with urllib.request.urlopen(urllib.request.Request(PROXY + f'/api/v1/deploys/{did}', headers={'User-Agent': 'netlify-mcp'}), timeout=60) as rr: st = json.loads(rr.read())
    except Exception as e:
        print('poll error', e, flush=True); time.sleep(5); continue
    s = st.get('state')
    if s != last: print('state', s, 'at %.0f s' % (time.time() - _t0), flush=True); last = s
    if s in ('ready', 'error'):
        if s == 'error': print('error:', st.get('error_message'), flush=True); sys.exit(1)
        print('DONE', did, flush=True)
        # (Chad, 30 Oct: "Make sure that whatever method it is, the final deployed site is always perfect and identical to
        # the latest build you built.") THE LIVE SITE IS CHECKED HERE, every file fetched and compared byte for byte with
        # dist/ — _headers is Netlify's config, never served, so its EFFECT is checked instead (an asset's immutable cache
        # and index.html's revalidation). Anything else and the deploy is reported failed, never done.
        import concurrent.futures as cf
        # (19 Nov 2026: fetching every file back cost the site 1.1 GB of its usage a deploy, and with Netlify's own fetch of
        # the carried files, about 2 GB: some 100 deploys in November held the site for "Usage exceeded". Now the files
        # SENT in this zip are fetched and compared byte for byte; a CARRIED file, whose sha1 Netlify's build has already
        # checked against the manifest before publishing (rebuild.py fails the build on one mismatch), is read by a HEAD
        # alone: its length, and its ETag where that is the sha1. A carried file whose length differs is fetched.)
        sent = set(send); got = [0]
        def fetch_ok(url, rel):
            for attempt in range(4):
                try:
                    with urllib.request.urlopen(urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'byteverify'}), timeout=180) as rr:
                        b = rr.read(); got[0] += len(b); return hashlib.sha1(b).hexdigest() == files[rel]['sha1']
                except Exception:
                    time.sleep(2 * (attempt + 1))
            return False
        def check(rel):
            url = LIVE + '/' + ('' if rel == 'index.html' else urllib.parse.quote(rel))
            if rel in sent: return rel, fetch_ok(url, rel)
            for attempt in range(4):
                try:
                    with urllib.request.urlopen(urllib.request.Request(url, method='HEAD', headers={'Cache-Control': 'no-cache', 'User-Agent': 'byteverify'}), timeout=60) as rr:
                        n = int(rr.headers.get('Content-Length') or -1); et = (rr.headers.get('ETag') or '').replace('W/', '').strip('"').split('-')[0]
                        if et == files[rel]['sha1']: return rel, True
                        if n == files[rel]['size']: return rel, True
                        break
                except Exception:
                    time.sleep(2 * (attempt + 1))
            return rel, fetch_ok(url, rel)
        with cf.ThreadPoolExecutor(32) as ex: res = list(ex.map(check, [r for r in files if r != '_headers']))
        bad = [r for r, ok in res if not ok]
        print(f'verify fetched {got[0] / 1e6:.1f} MB (the {len(sent)} files sent, and any carried one whose length differed)', flush=True)
        def hdr(path):
            with urllib.request.urlopen(urllib.request.Request(LIVE + path, method='HEAD', headers={'User-Agent': 'byteverify'}), timeout=60) as rr:
                return (rr.headers.get('Cache-Control') or '').replace(' ', '')
        an = next(r for r in sorted(files) if r.startswith('assets/'))
        hok = 'immutable' in hdr('/' + an) and 'must-revalidate' in hdr('/')
        print(f'VERIFY: {len(res)} served files checked, {len(res) - len(bad)} identical to {DIST}; _headers in force: {hok}', flush=True)
        for r in bad: print('  MISMATCH', r, flush=True)
        if not bad and hok:                                                   # (it is live, whole: the gate's next measure, and the rented machine's list of the live files)
            import subprocess; _r = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ref = subprocess.run(['git', '-C', _r, 'log', '-1', '--format=%h', '--', 'src', 'assets', 'shell.html', 'build.py'], capture_output=True, text=True).stdout.strip(); m = re.search(r'^BUILD = "(\d+)"', open(os.path.join(_r, 'build.py')).read(), re.M)
            json.dump({'build': m[1] if m else None, 'ref': next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--ref=')), ref), 'deploy': did, 'files': len(res)}, open(_lj, 'w'), indent=1); open(os.path.join(_r, 'tools', 'gpu', 'list.txt'), 'w').write('\n'.join(sorted(files)) + '\n'); print('live.json and gpu/list.txt written', flush=True)
        sys.exit(0 if not bad and hok else 3)
    time.sleep(2)
print('timed out waiting', did, flush=True); sys.exit(1)
