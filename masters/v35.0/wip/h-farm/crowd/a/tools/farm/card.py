#!/usr/bin/env python3
"""card.py · THE FARM'S JOBS ON A RENTED MACHINE (R245, 24 Dec 2026: "Make full use of all the cores and gpu and machines you have active"). The same asks as GitHub's machines take (farm.py), here with the card, on ten lanes of their own beside the machine's queue (tools/gpu/queue.sh).
   card.py feed                    stands by: every three seconds it looks whether a push has laid an ask in its folder (tools/farm/card/; on the first machine tools/farm/card1/, FARM_CARD=card1) and queues it; and it is the lanes: a job begins where the machine has cores free (FREE below), ten at once at the most
                                   (/root/farm/lanes), the finale's before the older chapters', within that who waits longest, never while a release is being built. One of these a machine: bash -c '. /root/env.sh; setsid nohup python3 -I /root/farm/card.py feed > /root/farm/feed.err 2>&1 &'
   card.py take <push> <ask> [n ...]   an ask that lies in tools/farm/ask/ (GitHub's) at that push, or some of its jobs, taken here
   card.py job <ask> <n>           one job, called by a lane: the ask's own copy of the project (made by the first of its jobs to come), the command, its verdict
   card.py again <ask> <n ...>     those of its jobs once more
   card.py drop <ask>              its jobs that have not begun are taken out (farm.py drop, from home, does this too, by the next push it sees)
   card.py show <ask> [name]       what has ended, a line a job, waiting up to 40 seconds for something new (a call to this machine may not last a minute); with a name, that job's whole words
   card.py now                     one glance: cores (real work and kernel), browsers, what runs, what waits, since when, for whom
   card.py busy                    how many of these jobs run, wait and have ended
   card.py builds                  EVERY NEW BUILD NUMBER runs here, by itself, the tests that need a card (farm.py list @card), as GitHub's machines run all the others: what each said, build by build, and a red's own words
AN ASK'S COPY IS ITS OWN: only what nobody writes is shared by hard links (the assets, the packages, git's objects). Everything else is copied: the motion check writes its pass into the tree, an assembled chapter is written over the old one, and a linked file written in place is changed in every copy at once."""
import sys, os, json, re, subprocess, time, pathlib, fcntl, shutil, signal, threading
CARD = os.environ.get('FARM_CARD') or 'card'      # (the folder its asks lie in: card, the second machine; card1, THE FILMS' LANE ON THE FIRST: three jobs at once at the most, in its places four to six, nothing new while a build is being made or checked, no build's suite)
LANES, FREE, BROWSERS = int(os.environ.get('FARM_LANES') or (3 if CARD == 'card1' else 10)), 3.0, 7      # (NOTHING NEW WHILE SEVEN BROWSERS ARE OPEN ON THE WHOLE MACHINE, whoever opened them; measured 24 Dec 2026 over 190 stretches of ten seconds, the real work of all pages together: 4 to 7 browsers 5.1 cores, 8 to 11 3.9, 12 to 15 1.7, 16 to 43 1.3 to 2.0, the rest is the sandbox's own kernel; a walk that had taken 200 s in the crowd took 20. `echo 16 > /root/farm/browsers` to try another number)
F = pathlib.Path('/root/farm'); BASE = F / 'base'; JOBS = F / 'jobs'; URL = 'https://github.com/solsolcol/encounters'; B = 'claude/vigilant-maxwell-frsy11'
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
        if (w / 'tools/assemble.py').exists():
            r = sh('git status --porcelain | cut -c4- | python3 -I tools/assemble.py --touched', w)
            if r.returncode: return 'a chapter does not assemble: ' + (r.stderr or r.stdout).strip()[-400:]
        else:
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
        env = dict(os.environ, PATH=('/root/mp/bin:' if os.path.isdir('/root/mp/bin') else '') + os.environ['PATH'], FARM_OUT=str(o), ENC_DIST=str(w / 'dist'), NODRAW='--import=' + str(w / 'tools/farm/nodraw.mjs'), FARM_NAME=j['name'],      # (its python3 is the one that reads pictures: cv2, numpy)
                   **({'LEAN': LEAN} if LEAN and 'BARE1 && PHONE' in (w / 'tools/filmcheck/filmcheck.mjs').read_text(encoding='utf-8') else {}))      # (a tree whose check knows how to tell the lean browser a phone's page)
        for go in (1, 2):
          with open(o / 'words.txt', 'wb') as q:
            p = subprocess.Popen(['nice', '-n', '5', 'bash', '-c', j['run']], cwd=w, env=env, stdout=q, stderr=subprocess.STDOUT, start_new_session=True)
            try: x = p.wait(timeout=int(j.get('mins') or 40) * 60); V['verdict'] = 'ok' if x == 0 else f'RED: exit {x}'
            except subprocess.TimeoutExpired: V['verdict'] = f'LATE: stopped after {j.get("mins")} minutes'
            try: os.killpg(p.pid, signal.SIGKILL)      # (whatever it left behind: a browser with no father)
            except ProcessLookupError: pass
          # (a browser taken away from outside, as when somebody stops every browser on the machine, is no answer: once more. Nor is a harness that only ran out of its waiting time while twenty pages were opening beside it, 24 Dec 2026, build 205's `step`)
          if V['verdict'] == 'ok' or go == 2 or not re.search(rb'browser has been closed|browserType\.launch|Target closed|Browser closed|name: .TimeoutError', (o / 'words.txt').read_bytes()): break
          V['again'] = 1; print('once more:', j['name']); shutil.copy(o / 'words.txt', o / 'words-first.txt')
        V['secs'] = round(time.time() - t1)
    L = [l for l in (o / 'words.txt').read_text(errors='replace').split('\n') if l.strip()]; V.update(name=j['name'], all=round(time.time() - t0), last='\n'.join(L[-12:])[-1500:]); (o / 'verdict.json').write_text(json.dumps(V)); print(V['verdict'], V['secs'], j['name'])
    if V['verdict'].startswith('RED'): since_when(id_, j)
    with Lock(F / 'w' / (id_ + '.lock')):
        if not [i for i in a.get('take') or range(1, len(a['jobs']) + 1) if not (F / 'out' / id_ / f'{i:02d}' / 'verdict.json').exists()]: shutil.rmtree(w, ignore_errors=True)

def since_when(id_, j):
    """MAIN, 24 Dec 2026: "if something is red, and only then, the one harness that is red is asked of the builds before it, to find since when": the nearest build before this one that knows the harness and has not said is asked (a red of its own asks the next)"""
    m = re.match(r'build-(\d+)$', id_)
    for d in sorted((F / 'asks').glob('build-*'), key=lambda p: -int(p.name[6:])) if m else []:
        if int(d.name[6:]) >= int(m[1]): continue
        a = json.loads((d / 'ask.json').read_text()); i = next((i for i, x in enumerate(a['jobs'], 1) if x['name'] == j['name']), 0)
        if not i: continue
        v = F / 'out' / d.name / f'{i:02d}' / 'verdict.json'
        if v.exists() and not json.loads(v.read_text())['verdict'].startswith('left'): return      # (it has said)
        v.unlink(missing_ok=True); (JOBS / f'1.000000000_{d.name}_{i:02d}').write_text(''); say(f'{j["name"]} is red on {id_[6:]}: asked of {d.name[6:]}, to find since when'); return

def queue(id_, take=None):
    a = json.loads((F / 'asks' / id_ / 'ask.json').read_text()); a['take'] = take or list(range(1, len(a['jobs']) + 1)); (F / 'asks' / id_ / 'ask.json').write_text(json.dumps(a)); JOBS.mkdir(exist_ok=True)
    k = 5 if id_.startswith('build-') else a.get('rank', 4)      # (farm.py rank: 0 the finale's judge folders, 1 its checks, 2 the net, 3 older chapters' stills, 4 their checks; the newest build's own suite last of all: it answers after the build is live, and nobody waits for it. MAIN, 25 Dec 2026)
    for i, n in enumerate(a['take']): (JOBS / f'{k:.1f}{int(time.time()) - 1798000000 + 20 * i:08d}_{id_}_{n:02d}').write_text('')      # (within a rank who waits longest goes first; each further job of one ask counts as asked twenty seconds later, or one list of sixty would stand before everybody's one)
    say(f'{id_}: {len(a["take"])} jobs queued ({a.get("by")})')

def drop(id_):
    f = F / 'asks' / id_ / 'ask.json'; n = 0
    if not f.exists(): return
    a = json.loads(f.read_text())
    for p in list(JOBS.glob(f'*_{id_}_*')):
        i = int(p.name.rsplit('_', 1)[1]); p.unlink(missing_ok=True); n += 1; a['take'] = [x for x in a.get('take') or [] if x != i]
    if n: f.write_text(json.dumps(a)); say(f'{id_}: {n} jobs taken out')
    with Lock(F / 'w' / (id_ + '.lock')):
        if not [i for i in a.get('take') or [] if not (F / 'out' / id_ / f'{i:02d}' / 'verdict.json').exists()]: shutil.rmtree(F / 'w' / id_, ignore_errors=True)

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

SEEN = {}
def used(was):
    """the cores at work since it was last asked, by every process's own clock (this machine's load reads 0 whatever it does)"""
    D = {}
    for p in os.listdir('/proc'):
        if p.isdigit():
            try:
                r = open(f'/proc/{p}/stat').read().rsplit(')', 1)[1].split()
                if r[0] == 'Z': continue
                D[p] = int(r[11]) + int(r[12]); k = SEEN.get(p, [0, False])
                if k[0] < 3: k = [k[0] + 1, '--type=gpu-process' in open(f'/proc/{p}/cmdline').read()]      # (a process just born has not yet its own words: looked at three times)
                SEEN[p] = k
            except OSError: pass
    for p in [p for p in SEEN if p not in D]: del SEEN[p]
    t = time.time(); return D, t, sum(c - was[0].get(p, c) for p, c in D.items()) / os.sysconf('SC_CLK_TCK') / max(.1, t - was[1]) if was else 99.0

class Old:
    """a job begun by the feed that stood here before this one"""
    def __init__(s, p): s.p = p
    def poll(s): return None if pathlib.Path('/proc/' + s.p).exists() else 0
def olds():
    L = []
    for p in os.listdir('/proc'):
        try: c = open(f'/proc/{p}/cmdline').read().split('\0') if p.isdigit() else []; L += [(Old(p), 0., slow(*c[c.index('job') + 1:][:2]), (2 if named(*c[c.index('job') + 1:][:2]).startswith('motion check') else 1) if light(*c[c.index('job') + 1:][:2]) else 0, lengthy(*c[c.index('job') + 1:][:2]))] if 'job' in c and c[c.index('job') - 1].endswith('card.py') and 'bash' not in c[0] else []
        except (OSError, ValueError, TypeError): pass
    return L
SLOW, KNOWN = {'fixture', 'leak', 'hud motion', 'hud states'}, {}
LEAN = '/workspace/lp/lightpanda' if os.access('/workspace/lp/lightpanda', os.X_OK) else ''
def named(id_, i):
    if (id_, i) not in KNOWN:
        try: KNOWN[id_, i] = json.loads((F / 'asks' / id_ / 'ask.json').read_text())['jobs'][int(i) - 1]['name']
        except (OSError, ValueError, IndexError): KNOWN[id_, i] = ''
    return KNOWN[id_, i]
def light(id_, i):
    """one that opens no browser of the door's: plain node, or the motion check in Lightpanda (MAIN, 25 Dec 2026: "let those run past the seven-browser rule, held only by the cores")"""
    return named(id_, i) in ('faces on the lines', 'every chapter', 'chapter') or named(id_, i).startswith(('inventory', 'net ')) or bool(LEAN) and named(id_, i).startswith('motion check')
QUICK = {'text', 'csp', 'ghost', 'perf', 'hosted', 'title', 'menu', 'state', 'walk', 'sound', 'step', 'census', 'motion', 'pile', 'tick', 'sanity', 'inv', 'final', 'restart', 'bodies'}
def lengthy(id_, i):
    """one that holds its place for more than five minutes, or nobody knows how long: seven lanes are always kept for the short ones (25 Dec 2026, 03:12: a phone's HUD, a whole play of the finale and the ways in held every place for twenty to forty minutes, and a check of half a minute stood ten behind them)"""
    return not light(id_, i) and (re.sub(r'^\d+ · ', '', named(id_, i)).split() or [''])[0] not in QUICK
def slow(id_, i):
    """one of the five to fifteen minutes: three of them at once and no more, or they hold every lane while the short ones wait behind them (25 Dec 2026: six engine tests at once, and 9 jobs done in ten minutes where there had been 30)"""
    return named(id_, i) in SLOW

def lanes():
    run, was, n = olds(), None, os.cpu_count(); here = pathlib.Path(__file__).resolve(); D, t, u = used(None); was = (D, t)
    while True:
        time.sleep(2); D, t, u = used(was); was = (D, t); run = [r for r in run if r[0].poll() is None]; young = sum(t - r[1] < 14 for r in run); B_ = sum(k[1] for k in SEEN.values()); (F / 'state').write_text(f'{len(run)} {u:.1f} {n} {B_}')
        on = pathlib.Path('/root/release.on')
        if (on.exists() and time.time() - on.stat().st_mtime < 480) or (F / 'hold').exists(): continue      # (touch /root/farm/hold: nothing new begins)
        most = int((F / 'lanes').read_text()) if (F / 'lanes').exists() else LANES      # (echo 4 > /root/farm/lanes)
        J = sorted(p.name for p in JOBS.iterdir()); full = int((F / 'browsers').read_text()) if (F / 'browsers').exists() else BROWSERS
        for at in J:
            if n - u - 2 * young <= FREE: break      # (one just begun has not yet taken what it will: it is counted as two cores)
            k, id_, i = at.split('_'); lt = light(id_, i); W = [r for r in run if not r[3]]
            if lt and named(id_, i).startswith('motion check') and sum(r[3] == 2 for r in run) >= 4: continue      # (each has four of those lean browsers at work, and they wear the sandbox's kernel as the others do: 13 of them 3.6 cores of it, 25 Dec 2026)
            new = sum(t - r[1] < 14 for r in W)      # (a job still being laid out has no browser yet: it is counted all the same)
            if not lt and (len(W) >= most or max(B_ + new, len(W)) >= full or (slow(id_, i) and sum(r[2] for r in W) >= 3) or (most > 10 and lengthy(id_, i) and sum(r[4] for r in W) >= most - 7)): continue
            try: (JOBS / at).unlink()
            except FileNotFoundError: continue
            young += 1
            run.append((subprocess.Popen(['bash', '-c', f'. /root/env.sh; export ENC_RANK={k[:3]}; {"export ENC_SEAT_FROM=4; " if CARD == "card1" else ""}exec python3 -I {here} job {id_} {int(i)}'], stdout=open(F / 'jobs.log', 'a'), stderr=subprocess.STDOUT, start_new_session=True), time.time(), slow(id_, i), 2 if lt and named(id_, i).startswith('motion check') else lt, lengthy(id_, i)))

def suite(h, n):
    """a new build's own tests that stay on a card. One still AT WORK for a build before is not begun again; one that only WAITED for it is taken over: it is the newest build that has to be told"""
    R = F / 'repo'; r = sh(f"git sparse-checkout set --no-cone /tools/farm/ /tools/net/net.mjs /tools/net/stamps.json /build.py /runtests.mjs /walktest.mjs /hudtest.mjs && git -c advice.detachedHead=false checkout -q -f {h} && python3 -I tools/farm/farm.py list @card && python3 -I tools/farm/farm.py list all && if grep -q '^half' tools/farm/card/on; then echo HALF; python3 -I tools/farm/farm.py list free; fi", R)
    if r.returncode: say(f'build {n}: its list could not be read: ' + r.stderr.strip()[-200:]); return
    at = set()
    for d in (F / 'asks').glob('build-*'):
        a = json.loads((d / 'ask.json').read_text())
        for i in a.get('take') or []:
            w = next(iter(JOBS.glob(f'*_{d.name}_{i:02d}')), None)
            if w: w.unlink(missing_ok=True); o = F / 'out' / d.name / f'{i:02d}'; o.mkdir(parents=True, exist_ok=True); (o / 'words.txt').write_text(''); (o / 'verdict.json').write_text(json.dumps({'verdict': f'left to build {n}', 'secs': 0, 'all': 0, 'name': a['jobs'][i - 1]['name'], 'last': ''}))
        at |= {a['jobs'][i - 1]['name'] for i in a.get('take') or [] if not (F / 'out' / d.name / f'{i:02d}' / 'verdict.json').exists()}
    out, _, half = r.stdout.partition('HALF\n'); FREE_ = {j['name'] for l in half.split('\n') if l.startswith('[') for j in json.loads(l)}      # (what looks at no picture runs on GitHub: tools/farm/card/on, "half")
    A_ = [j for l in out.strip().split('\n') if l.startswith('[') for j in json.loads(l) if j['name'] not in FREE_]; J = [j for i, j in enumerate(A_) if j['name'] not in at and j['name'] not in [k['name'] for k in A_[:i]]]      # (those that need the card first, then all the others)
    was = {}
    for v in (F / 'out').glob('build-*/*/verdict.json'): V = json.loads(v.read_text()); was[V['name']] = max(was.get(V['name'], 0), int(v.parent.parent.name[6:]) if V.get('secs', 0) > 5 else 0)
    J.sort(key=lambda j: was.get(j['name'], 0))      # (builds come faster than a whole suite ends: the one that has waited longest for an answer goes first, or the last of the list would never be asked at all)
    d = F / 'asks' / f'build-{n}'
    if not J or d.exists(): return
    d.mkdir(parents=True); (d / 'ask.json').write_text(json.dumps({'id': d.name, 'by': 'the build itself', 'commit': h, 'jobs': [dict(j, want='build browser') for j in J]})); queue(d.name)

def builds():
    for d in sorted((F / 'asks').glob('build-*'), key=lambda p: int(p.name[6:]))[-6:]:
        a = json.loads((d / 'ask.json').read_text()); out = []
        for i in a.get('take') or []:
            v = F / 'out' / d.name / f'{i:02d}' / 'verdict.json'; V = json.loads(v.read_text()) if v.exists() else None; out.append(f'{a["jobs"][i - 1]["name"]} ' + ('at work or waiting' if not V else f'{V["secs"]} s' if V['verdict'] == 'ok' else V['verdict'] if V['verdict'].startswith('left') else V['verdict'].upper()))
        print(d.name + ': ' + ' | '.join(out))
        for i in a.get('take') or []:
            v = F / 'out' / d.name / f'{i:02d}' / 'verdict.json'
            if v.exists() and json.loads(v.read_text())['verdict'] != 'ok' and not json.loads(v.read_text())['verdict'].startswith('left'): print(f'   {a["jobs"][i - 1]["name"]}: ' + ' / '.join(l.strip()[:200] for l in (v.parent / 'words.txt').read_text(errors='replace').split('\n') if re.search(r'ERR |broken|FAIL|Error|\bfalse\b', l))[:700])

def feed():
    p = F / 'feed.pid'
    if p.exists() and pathlib.Path('/proc/' + p.read_text().strip()).exists() and p.read_text().strip() != str(os.getpid()): sys.exit('one stands by already')
    p.write_text(str(os.getpid())); JOBS.mkdir(parents=True, exist_ok=True); (F / 'card1').touch() if CARD == 'card1' else (F / 'card1').unlink(missing_ok=True); base(); threading.Thread(target=lanes, daemon=True).start(); last = last_b = ''
    while True:
        h = sh(f'git ls-remote {URL} refs/heads/{B}').stdout.split('\t')[0]
        if h and h != last:
            try:
                for id_ in fetch(h, 'tools/farm/' + CARD): queue(id_)
                b = re.search(r'^BUILD = "(\d+)"', sh(f'git show {h}:build.py', F / 'repo').stdout, re.M); b = b[1] if b else ''
                if b and last_b and b != last_b and CARD == 'card': suite(h, b)
                last_b = b or last_b
                for id_ in sh(f'git show {h}:tools/farm/dropped.txt', F / 'repo').stdout.split(): drop(id_)
                last = h
            except Exception as e: say('the push could not be read:', e)
        time.sleep(3)

def show(id_, name=None):
    a = json.loads((F / 'asks' / id_ / 'ask.json').read_text()); T = a.get('take') or range(1, len(a['jobs']) + 1); O = F / 'out' / id_; seen = lambda: {i: json.loads((O / f'{i:02d}' / 'verdict.json').read_text()) for i in T if (O / f'{i:02d}' / 'verdict.json').exists()}
    if name: i = next(i for i in T if a['jobs'][i - 1]['name'] == name); print((O / f'{i:02d}' / 'words.txt').read_text(errors='replace')); return
    was, t = len(seen()), time.time()
    while len(seen()) < len(T) and time.time() - t < 40 and (len(seen()) == was or time.time() - t < 20): time.sleep(1)
    D = seen()
    for i, V in D.items(): L = [l for l in V['last'].split('\n') if l.strip()]; print(f'{"ok " if V["verdict"] == "ok" else V["verdict"] + " ·"} {V["secs"]} s ({V["all"]} in all) {V["name"]} · {(L[-1] if L else "")[:200]}')
    print(f'{sum(V["verdict"] == "ok" for V in D.values())} ok, {sum(V["verdict"] != "ok" for V in D.values())} not, {len(T) - len(D)} still at work or waiting; its files: {O}/<nn>/')

def now():
    """one glance: the cores by their own clocks over eight seconds, the pages' real work beside the kernel's, what runs, what waits and since when"""
    def snap():
        D = {}
        for p in os.listdir('/proc'):
            if p.isdigit():
                try: f = open(f'/proc/{p}/stat').read().rsplit(')', 1)[1].split(); D[p] = (int(f[11]), int(f[12]))
                except OSError: pass
        return D
    a, t = snap(), time.time(); time.sleep(8); b, d = snap(), time.time() - t; u, k = (sum(b[p][i] - a[p][i] for p in b if p in a) / os.sysconf('SC_CLK_TCK') / d for i in (0, 1)); r, _, n, *w = (F / 'state').read_text().split(); J = []
    for p in sorted(JOBS.iterdir(), key=lambda p: (F / 'asks' / p.name.split('_')[1] / 'ask.json').stat().st_mtime): _, i, x = p.name.split('_'); A = json.loads((F / 'asks' / i / 'ask.json').read_text()); J.append((A.get('by') or '?', A['jobs'][int(x) - 1]['name'], (time.time() - (F / 'asks' / i / 'ask.json').stat().st_mtime) / 60))
    who = {}; [who.__setitem__(j[0], who.get(j[0], 0) + 1) for j in J]; q = subprocess.run(['nvidia-smi', '--query-gpu=utilization.gpu,memory.used', '--format=csv,noheader'], capture_output=True, text=True).stdout.strip(); done = sum(json.loads(v.read_text()).get('secs', 0) > 5 for v in (F / 'out').glob('*/*/verdict.json') if time.time() - v.stat().st_mtime < 600)      # (what was taken back or left to a newer build ends in a second: not work)
   
    print(f'{"THE FIRST MACHINE, its films lane" if (F / "card1").exists() else "THE SECOND MACHINE"}: {u + k:.1f} of {n} cores busy ({u:.1f} real work, {k:.1f} the sandbox\'s kernel), {w[0] if w else "?"} browsers open, the card {q}; the farm\'s jobs: {r} run, {len(J)} wait, {done} done in the last ten minutes' + (f'; the oldest waits {J[0][2]:.0f} min ({J[0][1]}, {J[0][0]}); whose: ' + ', '.join(f'{k} {v}' for k, v in sorted(who.items(), key=lambda x: -x[1])[:8]) if J else ''))

def busy():
    r, u, n, *b = (F / 'state').read_text().split(); q = len(list(JOBS.iterdir())); d = len(list((F / 'out').glob('*/*/verdict.json'))); print(f'{r} of the farm\'s jobs run here, {q} wait, {d} have ended; {u} of {n} cores at work' + (f', {b[0]} browsers open on the whole machine' if b else ''))

if __name__ == '__main__':
    A = sys.argv[1:] or ['']
    if A[0] == 'job': job(A[1], int(A[2]))
    elif A[0] == 'feed': feed()
    elif A[0] == 'take':
        fetch(A[1], 'tools/farm/ask', [A[2]]); queue(A[2], [int(x) for x in A[3:]] or None)
    elif A[0] == 'drop': [drop(x) for x in A[1:]]
    elif A[0] == 'again':
        for n in A[2:]: (F / 'out' / A[1] / f'{int(n):02d}' / 'verdict.json').unlink(missing_ok=True); (JOBS / f'1.000000000_{A[1]}_{int(n):02d}').write_text('')
    elif A[0] == 'show': show(*A[1:3])
    elif A[0] == 'busy': busy()
    elif A[0] == 'now': now()
    elif A[0] == 'builds': builds()
    elif A[0] == 'suite': suite(A[1], A[2])
    else: print(__doc__); sys.exit(2)
