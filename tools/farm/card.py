#!/usr/bin/env python3
"""card.py · THE FARM'S JOBS ON A RENTED MACHINE (R245, 24 Dec 2026: "Make full use of all the cores and gpu and machines you have active"). The same asks as GitHub's machines take (farm.py), here with the card, as jobs of this machine's own queue (tools/gpu/queue.sh).
   card.py feed                    stands by: every three seconds it looks whether a push has laid an ask in tools/farm/card/ (farm.py ask ... --on card2), lays it out and queues it. One of these a machine: (setsid nohup python3 -I /root/farm/card.py feed > /root/farm/feed.err 2>&1 &)
   card.py take <push> <ask> [n ...]   an ask that lies in tools/farm/ask/ (GitHub's) at that push, or some of its jobs, taken here
   card.py job <ask> <n>           one job, called by the queue: the ask's own copy of the project (made by the first of its jobs to come), the command, its verdict
   card.py show <ask> [name]       what has ended, a line a job, waiting up to 75 seconds for something new; with a name, that job's whole words
   card.py busy                    how many of these jobs run, wait and have ended
AN ASK'S COPY IS ITS OWN: only what nobody writes is shared by hard links (the assets, the packages, git's objects). Everything else is copied: the motion check writes its pass into the tree, an assembled chapter is written over the old one, and a linked file written in place is changed in every copy at once."""
import sys, os, json, re, subprocess, time, pathlib, fcntl, shutil, signal
F = pathlib.Path('/root/farm'); BASE = F / 'base'; JOBS = pathlib.Path('/root/jobs'); URL = 'https://github.com/solsolcol/encounters'; B = 'claude/vigilant-maxwell-frsy11'
def sh(c, cwd=None, **k): return subprocess.run(['bash', '-c', c], cwd=cwd, capture_output=True, text=True, **k)
def say(*a): print(time.strftime('%H:%M:%S', time.gmtime()), *a, flush=True)
class Lock:
    def __init__(s, p): s.p = p
    def __enter__(s): s.p.parent.mkdir(parents=True, exist_ok=True); s.f = open(s.p, 'w'); fcntl.flock(s.f, fcntl.LOCK_EX); return s
    def __exit__(s, *a): s.f.close()
SPARSE = '/*\n' + ''.join(f'!/masters/**/*.{e}\n' for e in 'mp3 wav jpg png webp glb xlsx ogg osm gz csv npz npy blend fbx zip tar mp4'.split())

def base():
    """the tree every ask's copy begins from: the whole project but the heavy sources, the newest commit, its packages, built once (what the build remembers)"""
    with Lock(F / 'base.lock'):
        if not (BASE / '.ok').exists():
            shutil.rmtree(BASE, ignore_errors=True); r = sh(f"git clone -q --depth 1 --filter=blob:none --no-checkout -b {B} {URL} {BASE} && cp -aln /root/enc/.git/objects/. {BASE}/.git/objects/ && cd {BASE} && git config gc.auto 0 && git sparse-checkout init --no-cone && cat > .git/info/sparse-checkout && git checkout -q -f {B} && PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --ignore-scripts --no-audit --no-fund && npm i --no-save --no-audit --no-fund --ignore-scripts --prefix {F} sharp@0.35.5 @gltf-transform/core@4.5.1 @gltf-transform/extensions@4.5.1 @gltf-transform/functions@4.5.1 meshoptimizer@1.3.0 && ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > {F}/base.build.txt 2>&1", input=SPARSE)
            if r.returncode: raise RuntimeError('the base tree: ' + (r.stderr or r.stdout).strip()[-600:])
            (BASE / '.ok').write_text('')

def lay(a, w, id_):
    base(); t = time.time(); shutil.rmtree(w, ignore_errors=True); w.mkdir(parents=True)
    r = sh(f"cp -al {BASE}/assets {BASE}/node_modules {w}/ && rm -rf {w}/node_modules/.cache && cp -r {BASE}/node_modules/.cache {w}/node_modules/ ; tar cf - -C {BASE} --exclude=./assets --exclude=./node_modules --exclude=./dist --exclude=./.git/objects --exclude=./.ok --exclude=./hellnote.html --exclude=./wrapped.html . | tar xf - -C {w} && cp -al {BASE}/.git/objects {w}/.git/objects && cd {w} && rm -f .git/FETCH_HEAD .git/index.lock && git fetch -q --depth 1 --filter=blob:none origin {a['commit']} && git -c advice.detachedHead=false checkout -q -f FETCH_HEAD")
    if r.returncode: return f"the commit {a['commit'][:8]} could not be laid out: " + r.stderr.strip()[-300:]
    if a.get('patch'):
        r = sh(f"git apply --whitespace=nowarn {F}/asks/{id_}/{a['patch']}", w)
        if r.returncode: return f"the patch does not apply to {a['commit'][:8]}: " + r.stderr.strip()[-300:]
        for v in sorted({m[1] for m in re.finditer(r'^.. (masters/[^/]+)/parts/', sh('git status --porcelain', w).stdout, re.M)}):
            r = sh(f'python3 -I {v}/assemble.py', w)
            if r.returncode: return f'{v} does not assemble: ' + (r.stderr or r.stdout).strip()[-400:]
    if sh(f'cmp -s package-lock.json {BASE}/package-lock.json', w).returncode: sh('rm -rf node_modules && PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --ignore-scripts --no-audit --no-fund', w)
    if any('build' in (j.get('want') if j.get('want') is not None else 'build browser') for j in a['jobs']):
        r = sh('ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > .build.txt 2>&1', w)
        if r.returncode or not (w / 'dist/index.html').exists(): return 'it does not build: ' + (w / '.build.txt').read_text()[-600:]
    (w / '.ready').write_text(f'{time.time() - t:.0f}'); return ''

def job(id_, n):
    a = json.loads((F / 'asks' / id_ / 'ask.json').read_text()); j = a['jobs'][n - 1]; o = F / 'out' / id_ / f'{n:02d}'; o.mkdir(parents=True, exist_ok=True); w = F / 'w' / id_; no = F / 'out' / id_ / 'NOT_RUN'; t0 = time.time()
    with Lock(F / 'w' / (id_ + '.lock')):
        if not (w / '.ready').exists() and not no.exists():
            try: e = lay(a, w, id_)
            except Exception as x: e = str(x)
            if e: no.write_text(e)
    t1 = time.time(); V = {}
    if no.exists(): V = {'verdict': 'NOT RUN: ' + no.read_text(), 'secs': 0}; (o / 'words.txt').write_text(no.read_text())
    else:
        env = dict(os.environ, FARM_OUT=str(o), ENC_DIST=str(w / 'dist'), NODRAW='--import=' + str(w / 'tools/farm/nodraw.mjs'), FARM_NAME=j['name'])
        with open(o / 'words.txt', 'wb') as q:
            p = subprocess.Popen(['nice', '-n', '5', 'bash', '-c', j['run']], cwd=w, env=env, stdout=q, stderr=subprocess.STDOUT, start_new_session=True)
            try: x = p.wait(timeout=int(j.get('mins') or 40) * 60); V['verdict'] = 'ok' if x == 0 else f'RED: exit {x}'
            except subprocess.TimeoutExpired: V['verdict'] = f'LATE: stopped after {j.get("mins")} minutes'
            try: os.killpg(p.pid, signal.SIGKILL)      # (whatever it left behind: a browser with no father)
            except ProcessLookupError: pass
        V['secs'] = round(time.time() - t1)
    L = [l for l in (o / 'words.txt').read_text(errors='replace').split('\n') if l.strip()]; V.update(name=j['name'], all=round(time.time() - t0), last='\n'.join(L[-12:])[-1500:]); (o / 'verdict.json').write_text(json.dumps(V)); print(V['verdict'], V['secs'], j['name'])
    with Lock(F / 'w' / (id_ + '.lock')):
        if not [i for i in a.get('take') or range(1, len(a['jobs']) + 1) if not (F / 'out' / id_ / f'{i:02d}' / 'verdict.json').exists()]: shutil.rmtree(w, ignore_errors=True)

def queue(id_, take=None):
    a = json.loads((F / 'asks' / id_ / 'ask.json').read_text()); a['take'] = take or list(range(1, len(a['jobs']) + 1)); (F / 'asks' / id_ / 'ask.json').write_text(json.dumps(a)); JOBS.mkdir(exist_ok=True)
    # (40 to 49: behind the films, 10 to 39; from 50 up only two lanes take a job. A short ask goes before a long one)
    k = 41 if len(a['take']) <= 6 else 45
    for n in a['take']: p = JOBS / f'.{id_}-{n:02d}'; p.write_text(f'exec python3 -I /root/farm/card.py job {id_} {n}\n'); p.rename(JOBS / f'{k}-farm-{id_}-{n:02d}.sh')
    say(f'{id_}: {len(a["take"])} jobs queued ({a.get("by")})')

def fetch(push, folder, names=None):
    R = F / 'repo'
    if not (R / '.git').exists(): sh(f'git init -q {R} && cd {R} && git remote add origin {URL} && git config gc.auto 0')
    r = sh(f'git fetch -q --depth 1 --filter=blob:none origin {push}', R)
    if r.returncode: raise RuntimeError(r.stderr.strip()[-300:])
    new = []
    for f in sh(f'git ls-tree --name-only {push} {folder}/', R).stdout.split():
        id_ = pathlib.Path(f).stem
        if not f.endswith('.json') or (names and id_ not in names) or (F / 'asks' / id_ / 'ask.json').exists(): continue
        d = F / 'asks' / id_; d.mkdir(parents=True, exist_ok=True); a = json.loads(sh(f'git show {push}:{f}', R).stdout)
        if a.get('patch'): (d / a['patch']).write_text(sh(f'git show {push}:{folder}/{a["patch"]}', R).stdout)
        (d / 'ask.json').write_text(json.dumps(a)); new.append(id_)
    return new

def feed():
    p = F / 'feed.pid'
    if p.exists() and pathlib.Path('/proc/' + p.read_text().strip()).exists() and p.read_text().strip() != str(os.getpid()): sys.exit('one stands by already')
    p.write_text(str(os.getpid())); last = ''; base()
    while True:
        h = sh(f'git ls-remote {URL} refs/heads/{B}').stdout.split('\t')[0]
        if h and h != last:
            try:
                for id_ in fetch(h, 'tools/farm/card'): queue(id_)
                last = h
            except Exception as e: say('the push could not be read:', e)
        time.sleep(3)

def show(id_, name=None):
    a = json.loads((F / 'asks' / id_ / 'ask.json').read_text()); T = a.get('take') or range(1, len(a['jobs']) + 1); O = F / 'out' / id_; seen = lambda: {i: json.loads((O / f'{i:02d}' / 'verdict.json').read_text()) for i in T if (O / f'{i:02d}' / 'verdict.json').exists()}
    if name: i = next(i for i in T if a['jobs'][i - 1]['name'] == name); print((O / f'{i:02d}' / 'words.txt').read_text(errors='replace')); return
    was, t = len(seen()), time.time()
    while len(seen()) < len(T) and time.time() - t < 75 and (len(seen()) == was or time.time() - t < 20): time.sleep(1)
    D = seen()
    for i, V in D.items(): L = [l for l in V['last'].split('\n') if l.strip()]; print(f'{"ok " if V["verdict"] == "ok" else V["verdict"] + " ·"} {V["secs"]} s ({V["all"]} in all) {V["name"]} · {(L[-1] if L else "")[:200]}')
    print(f'{sum(V["verdict"] == "ok" for V in D.values())} ok, {sum(V["verdict"] != "ok" for V in D.values())} not, {len(T) - len(D)} still at work or waiting; its files: {O}/<nn>/')

def busy():
    q = len(list(JOBS.glob('*-farm-*.sh'))); r = int(sh("pgrep -fc 'farm/card.py job' || true").stdout.strip() or 0); d = len(list((F / 'out').glob('*/*/verdict.json'))); print(f'{r} farm jobs run here, {q} wait, {d} have ended; load {os.getloadavg()[0]:.0f}; pages {sh("ps ax -o args | grep -c [t]ype=renderer").stdout.strip()}')

if __name__ == '__main__':
    A = sys.argv[1:] or ['']
    if A[0] == 'job': job(A[1], int(A[2]))
    elif A[0] == 'feed': feed()
    elif A[0] == 'take':
        fetch(A[1], 'tools/farm/ask', [A[2]]); queue(A[2], [int(x) for x in A[3:]] or None)
    elif A[0] == 'show': show(*A[1:3])
    elif A[0] == 'busy': busy()
    else: print(__doc__); sys.exit(2)
