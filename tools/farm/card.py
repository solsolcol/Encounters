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
import sys, os, json, re, subprocess, time, pathlib, fcntl, shutil, signal, threading, ctypes
CARD = os.environ.get('FARM_CARD') or 'card'      # (the folder its asks lie in: card, the second machine; card1, THE FIRST, which makes every build: nothing new while one is being made or checked, and what runs stands still until it is out (hush); of films, three at once at the most. Until 25 Dec 2026, 05:45, it took films alone and stood empty while 212 of our jobs waited on GitHub. Its kernel is hardly touched by a crowd: seventeen jobs at once 11 cores of real work and 1 to 5 of kernel, a walk in 35 to 45 s where GitHub takes 105 and the second machine 330)
LANES, FREE, BROWSERS = int(os.environ.get('FARM_LANES') or (22 if CARD == 'card1' else 10)), .15 * os.cpu_count(), 99 if CARD == 'card1' else 7      # (NOTHING NEW WHILE SEVEN BROWSERS ARE OPEN ON THE WHOLE MACHINE, whoever opened them; measured 24 Dec 2026 over 190 stretches of ten seconds, the real work of all pages together: 4 to 7 browsers 5.1 cores, 8 to 11 3.9, 12 to 15 1.7, 16 to 43 1.3 to 2.0, the rest is the sandbox's own kernel; a walk that had taken 200 s in the crowd took 20. `echo 16 > /root/farm/browsers` to try another number)
F = pathlib.Path('/root/farm'); BASE = F / 'base'; JOBS = F / 'jobs'; URL = 'https://github.com/solsolcol/encounters'; B = 'claude/vigilant-maxwell-frsy11'
def sh(c, cwd=None, **k): return subprocess.run(['bash', '-c', c], cwd=cwd, capture_output=True, text=True, **k)
def say(*a): print(time.strftime('%H:%M:%S', time.gmtime()), *a, flush=True)
class Lock:
    def __init__(s, p): s.p = p
    def __enter__(s): s.p.parent.mkdir(parents=True, exist_ok=True); s.f = open(s.p, 'w'); fcntl.flock(s.f, fcntl.LOCK_EX); return s
    def __exit__(s, *a): s.f.close()
SPARSE = '/*\n' + ''.join(f'!/masters/**/*.{e}\n' for e in 'mp3 wav jpg png webp glb xlsx ogg osm gz csv npz npy blend fbx zip tar mp4'.split()) + '!/masters/v35.0/wip/\n'      # (28 Dec 2026: what the helpers' unfinished work is saved into: no test reads it, and with three whole copies of the project in it by a slip, 70,000 files, eleven asks stood at 100 % of a core each for forty minutes laying it out)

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

def family(top):
    """whoever descends from these, by their fathers, never by a name"""
    F_ = {}
    for p in os.listdir('/proc'):
        if p.isdigit():
            try: F_.setdefault(int(open(f'/proc/{p}/stat').read().rsplit(')', 1)[1].split()[1]), []).append(int(p))
            except (OSError, ValueError): pass
    L, K = list(top), []
    while L: q = F_.get(L.pop(), []); K += q; L += q
    return K

def clear(p):
    """A JOB THAT IS OVER, OR PAST ITS TIME, TAKES WITH IT EVERYBODY IT BEGAN (25 Dec 2026, 05:15 UTC: 939 processes on the second machine, a page that did not open in 240 s). A browser stands in a group of its own, given it by the tool that opens it, and stayed behind whenever that tool was stopped.
    Whoever loses his father comes to this process (the kernel's own rule, asked for as the job begins), so nobody gets away: its own group first, then whoever still descends from here, until there is nobody"""
    try: os.killpg(p.pid, signal.SIGKILL)
    except ProcessLookupError: pass
    for _ in range(40):
        while True:
            try:
                if not os.waitpid(-1, os.WNOHANG)[0]: break
            except ChildProcessError: return
        for q in family([os.getpid()]):
            try: os.kill(q, signal.SIGKILL)
            except OSError: pass
        time.sleep(.1)

def wait(p, secs):
    """until it ends or its time is up, and meanwhile whoever lost his father and came to this process is let go as he ends (648 of the 1,343 processes of 25 Dec 2026, 06:28, were dead ones nobody had taken leave of: each is counted and asked with the rest)"""
    end = time.time() + secs
    while True:
        while True:
            try: r = os.waitid(os.P_ALL, 0, os.WEXITED | os.WNOHANG | os.WNOWAIT)
            except ChildProcessError: break
            if r is None: break
            if r.si_pid == p.pid: return p.wait()
            try: os.waitpid(r.si_pid, os.WNOHANG)
            except ChildProcessError: pass
        if TOLD.get('look') and TOLD['look'].exists(): TOLD['why'] = 'its build never went out'; raise Told()
        if time.time() > end: raise subprocess.TimeoutExpired(p.args, secs)
        time.sleep(.5)

class Told(Exception): pass
TOLD = {}      # (A JOB ENDS ITSELF, BY A WORD IT LOOKS FOR: the file GIVEN_BACK beside its ask's answers. It ends as one past its time does, takes everybody it began with it and says why. Nobody ends it from outside: 25 Dec 2026, 07:43:42, the first trial of back() ended a job, which adopts what its children leave behind, and those children by SIGKILL, and in that second the whole rented machine was gone, "runtime_failed", with everybody's work on it. Whether that was the cause is not known; it is not done again)

def job(id_, n):
    TOLD['look'] = F / 'out' / id_ / 'GIVEN_BACK'; ctypes.CDLL(None).prctl(36, 1, 0, 0, 0)      # (PR_SET_CHILD_SUBREAPER: see clear())
    a = json.loads((F / 'asks' / id_ / 'ask.json').read_text()); j = a['jobs'][n - 1]; o = F / 'out' / id_ / f'{n:02d}'; o.mkdir(parents=True, exist_ok=True); w = F / 'w' / id_; no = F / 'out' / id_ / 'NOT_RUN'; t0 = time.time()
    with Lock(F / 'w' / (id_ + '.lock')):
        if not (w / '.ready').exists() and not no.exists():
            try: e = lay(a, w, id_)
            except Exception as x: e = str(x)
            if e: no.write_text(e)
    t1 = time.time(); V = {}
    if no.exists(): V = {'verdict': 'NOT RUN: ' + no.read_text(), 'secs': 0}; (o / 'words.txt').write_text(no.read_text())
    else:
        env = dict(os.environ, PATH=('/root/mp/bin:' if os.path.isdir('/root/mp/bin') else '') + os.environ['PATH'], FARM_OUT=str(o), ENC_DIST=str(w / 'dist'), NODRAW='--import=' + str(w / 'tools/farm/nodraw.mjs'), FARM_NAME=j['name'], **({'PAGES': '4'} if weight(id_, n) > 2 and not os.environ.get('PAGES') else {}),      # (its python3 is the one that reads pictures: cv2, numpy)
                   **({'LEAN': LEAN} if LEAN and 'BARE1 && PHONE' in (w / 'tools/filmcheck/filmcheck.mjs').read_text(encoding='utf-8') else {}))      # (a tree whose check knows how to tell the lean browser a phone's page)
        for go in (1, 2):
          with open(o / 'words.txt', 'wb') as q:
            p = subprocess.Popen(['nice', '-n', '5', 'bash', '-c', j['run']], cwd=w, env=env, stdout=q, stderr=subprocess.STDOUT, start_new_session=True)
            try: x = wait(p, int(j.get('mins') or 40) * 60); V['verdict'] = 'ok' if x == 0 else f'RED: exit {x}'
            except subprocess.TimeoutExpired: V['verdict'] = f'LATE: stopped after {j.get("mins")} minutes'
            except Told: V['verdict'] = 'left: ' + TOLD['why']
            clear(p)
          # (a browser taken away from outside, as when somebody stops every browser on the machine, is no answer: once more. Nor is a harness that only ran out of its waiting time while twenty pages were opening beside it, 24 Dec 2026, build 205's `step`)
          if V['verdict'] == 'ok' or 'why' in TOLD or go == 2 or not re.search(rb'browser has been closed|browserType\.launch|Target closed|Browser closed|name: .TimeoutError', (o / 'words.txt').read_bytes()): break
          V['again'] = 1; print('once more:', j['name']); shutil.copy(o / 'words.txt', o / 'words-first.txt')
        V['secs'] = round(time.time() - t1)
        # A RELEASE'S OWN SUITE SAYS NO RED FOR THE CROWD (MAIN, 25 Dec 2026: build 242's `hud realpage`, read as a mark at the page's corner, was an answer that had lived and gone between two frames; alone, 30 of 30): what opens a browser and is red, or late, is asked once more when the machine is quiet, nothing beside it but what is at work already, and only that second answer counts. The first one's words stay (words-first.txt, first.json)
        if id_.startswith('build-') and V['verdict'] != 'ok' and 'why' not in TOLD and not light(id_, n):
            if not (o / 'first.json').exists(): (o / 'first.json').write_text(json.dumps(dict(V, name=j['name']))); shutil.copy(o / 'words.txt', o / 'words-first.txt'); (JOBS / f'0.050000000_{id_}_{n:02d}').write_text(''); print(V['verdict'], V['secs'], j['name'], '· asked once more, in a quiet machine'); return
            V['verdict'] += ', twice: the second time in a quiet machine'
        elif (o / 'first.json').exists(): V['crowd'] = json.loads((o / 'first.json').read_text())['verdict']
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

SEEN, PULSE, FATHERS = {}, {'ms': 0., 'user': 0., 'kernel': 0., 'bad': 0, 'good': 0, 'full': False}, {}
def used(was):
    """the cores at work since it was last asked, from the machine's own clock of all its work (one line; this machine's load reads 0 whatever it does), how many threads there are and how many of them want to run, how long the kernel takes to say what one process does, and how long a plain sum takes (SUM).
    ONE LINE, AND NOT EVERY PROCESS'S: until 25 Dec 2026, 06:30, every two seconds each process was asked by name, and with 1,340 of them that alone was five to seven seconds of the kernel's time a round: the measure was a good part of what it measured"""
    t = time.time(); D = [int(l.split()[1]) for l in open('/sys/fs/cgroup/cpuacct/cpuacct.stat')]; PULSE['wants'], PULSE['threads'] = (int(x) for x in open('/proc/loadavg').read().split()[3].split('/')); y = F / 'still'; PULSE['threads'] -= int(y.read_text() or 0) if y.exists() and t - y.stat().st_mtime < 20 else 0; a = time.perf_counter()
    for _ in range(20): open('/proc/self/stat').read()
    b = time.perf_counter(); x = 0
    for i in range(800000): x += i * i % 7      # (in one go: a short one is let through at full speed by a machine that has nothing left, 3.2 ms beside 3.0, while a long one takes five times as long)
    q = 1000 * (time.perf_counter() - b); f = F / 'rest'; PULSE['ms'] = 50 * (b - a); PULSE['last'] = (PULSE.get('last') or [])[-2:] + [(q, PULSE['wants'])]; PULSE['sum'], PULSE['w'] = (sum(l[i] for l in PULSE['last']) / len(PULSE['last']) for i in (0, 1))
    if not PULSE.get('rest'): PULSE['rest'] = float(f.read_text()) if f.exists() else 999.
    if q < PULSE['rest']: PULSE['rest'] = q; f.write_text(f'{q:.1f}')      # (its time on an empty machine, kept: a feed begun again in a crowd would take the crowd's for it)
    hz = os.sysconf('SC_CLK_TCK') * max(.1, t - was[1]) if was else 1
    for i, w in enumerate(('user', 'kernel')): PULSE[w] = (D[i] - was[0][i]) / hz if was else 0.
    return D, t, PULSE['user'] + PULSE['kernel'] if was else 99.0

def look():
    """every process by name, twice a minute and no oftener: who is whose child (strays), and how many browsers are open"""
    FATHERS.clear()
    for p in os.listdir('/proc'):
        if p.isdigit():
            try:
                r = open(f'/proc/{p}/stat').read().rsplit(')', 1)[1].split()
                if r[0] == 'Z': continue
                FATHERS[p] = (r[1], int(r[19])); k = SEEN.get(p, [0, False])
                if k[0] < 3: k = [k[0] + 1, '--type=gpu-process' in open(f'/proc/{p}/cmdline').read()]      # (a process just born has not yet its own words: looked at three times)
                SEEN[p] = k
            except OSError: pass
    for p in [p for p in SEEN if p not in FATHERS]: del SEEN[p]

def crowded():
    """THE MACHINE ITSELF SAYS WHEN IT CARRIES NO MORE, and nothing new begins until it has room again: no job here, no browser at the door (tools/gpu/seat.sh reads /root/farm/full), no page of plain Node (tools/filmcheck/plainpage.mjs). It is asked as a job feels it: how long a plain sum takes beside its time on an empty machine, and how long the kernel takes to say what one process does (0.02 ms at
    rest, 0.1 with seventeen jobs on the first machine, 3 to 9 where nothing got on any more). ITS OWN CLOCK IS NO MEASURE: IT STANDS STILL AT EIGHT TO ELEVEN "CORES BUSY" WHATEVER IS LAID ON TOP (25 Dec 2026, 06:38, the first machine: twenty plain sums begun at once beside its work, eight and a half cores of it by their own speed, and the clock went from 10.7 to 8.6). "31 % busy" on the second machine was a full one: a sum took
    2.7 to 5 times its time. These twenty cores are ten with two threads each: with all of them at work a sum takes 1.6 times its time at rest, and more than that is a queue"""
    P = PULSE; r = P['sum'] / max(.01, P['rest']); bad = P['ms'] > 1.5 or r > 3.6; good = P['ms'] < .8 and r < 2.6; P['bad'] = P['bad'] + 1 if bad else 0; P['good'] = P['good'] + 1 if good else 0; w = f"a plain sum takes {r:.1f} times its time, the kernel {P['ms']:.2f} ms to say what one process does, {P['wants']} of {P['threads']} threads want to run"
    if P['bad'] >= 4 and not P['full']: P['full'] = True; say('FULL: nothing new begins: ' + w)
    elif P['good'] >= 3 and P['full']: P['full'] = False; say('room again: ' + w)
    (F / 'full').touch() if P['full'] else (F / 'full').unlink(missing_ok=True); return P['full']

JUDGED = {}
def strays(now_):
    """WHO WORKS FOR NOBODY IS ENDED, twice a minute: a browser whose opener is gone (its father is the machine's first process: nobody can ask it anything any more), and whatever a job of this farm began and outlived it (its surroundings say whose it was, FARM_OUT, and no such job is at work). By father and by what it is, never by a word in its command; twenty seconds old at the least"""
    real = {x for x in (*(pathlib.Path(f).read_text().strip() for f in ('/root/chrome.path', '/workspace/chrome.path') if os.path.exists(f)), LEAN) if x}; hz = os.sysconf('SC_CLK_TCK'); up = float(open('/proc/uptime').read().split()[0]); K = []
    for p, (father, born) in list(FATHERS.items()):
        if father != '1' or up - born / hz < 20: continue
        if (p, born) not in JUDGED:
            try: J = 'browser' if os.readlink(f'/proc/{p}/exe') in real else ''
            except OSError: J = ''
            if not J:
                try: m = re.search(r'(?:^|\0)FARM_OUT=' + str(F) + r'/out/([^/\0]+)/(\d+)', open(f'/proc/{p}/environ').read()); J = m[1] + ' ' + str(int(m[2])) if m else ''
                except (OSError, ValueError): pass
            JUDGED[p, born] = J
        J = JUDGED[p, born]
        if J == 'browser' or J and J not in now_: K.append(int(p))
    for q in [k for k in JUDGED if k[0] not in FATHERS]: del JUDGED[q]
    if K:
        L = K + family(K); say(f'{len(K)} left behind by whoever began them, ended with their own ({len(L)} processes): ' + ', '.join(sorted({JUDGED.get((str(p), FATHERS[str(p)][1]), '?') for p in K}))[:200])
        for p in L:
            try: os.kill(p, signal.SIGKILL)
            except OSError: pass

def words_():
    """every process's own command, those of this farm's jobs among them"""
    for p in list(FATHERS):
        try: c = open(f'/proc/{p}/cmdline').read()
        except OSError: continue
        if 'card.py' in c: yield c.replace('\0', ' ').split()

HUSHED = {}
def hush(stop, run):
    """A BUILD GOES BEFORE EVERYTHING (MAIN, 25 Dec 2026): while one is made and checked here, and the cores are taken, every job in hand but a film stands still with all it began, and goes on when they are free again or the build is out. Three minutes at the most: a test's own patience is four"""
    if stop and time.time() - HUSHED.setdefault('t', time.time()) < 180:
        for q in family([int(r[0].p) if isinstance(r[0], Old) else r[0].pid for r in run if not (r[5] and film(*r[5]))]):
            if q not in HUSHED.setdefault('who', set()):
                try: os.kill(q, signal.SIGSTOP); HUSHED['who'].add(q)
                except OSError: pass
    elif HUSHED.get('who'):
        for q in HUSHED['who']:
            try: os.kill(q, signal.SIGCONT)
            except OSError: pass
        say(f'for a release {len(HUSHED["who"])} processes stood still {time.time() - HUSHED["t"]:.0f} s'); HUSHED['who'] = set()
    if not stop: HUSHED.clear()

class Old:
    """a job begun by the feed that stood here before this one"""
    def __init__(s, p): s.p = p
    def poll(s): return None if pathlib.Path('/proc/' + s.p).exists() else 0
def olds():
    """the jobs begun by the feed that stood here before this one"""
    L = []
    for p in os.listdir('/proc'):
        try: c = open(f'/proc/{p}/cmdline').read().split('\0') if p.isdigit() else []; L += [(Old(p), 0., slow(*c[c.index('job') + 1:][:2]), (2 if named(*c[c.index('job') + 1:][:2]).startswith('motion check') else 1) if light(*c[c.index('job') + 1:][:2]) else 0, lengthy(*c[c.index('job') + 1:][:2]), tuple(c[c.index('job') + 1:][:2]))] if 'job' in c and c[c.index('job') - 1].endswith('card.py') and 'bash' not in c[0] else []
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
FILM = re.compile(r'(?<!--check )(?:(?<=^)|(?<=[\s=;&|(]))(?:tools/gpu|farm-with)/(?:rec|recany|hsame)\.mjs\b')      # (farm.py has the same)
def film(id_, i):
    """a moving film, or pictures held to the last digit, on the machine that makes the builds: three at once, and never stopped in the middle"""
    if (id_, i, 'film') not in KNOWN:
        try: KNOWN[id_, i, 'film'] = CARD == 'card1' and bool(FILM.search(json.loads((F / 'asks' / id_ / 'ask.json').read_text())['jobs'][int(i) - 1]['run']))
        except (OSError, ValueError, IndexError): return False
    return KNOWN[id_, i, 'film']
HEAVY = re.compile(r'\bPLAIN=1|\bLEAN=node|\bQUICK=1|filmcheck/gate\.sh')
def weight(id_, i):
    """how many cores it wants: a motion check is so many pages of plain Node, each a whole chapter stepped as fast as a core goes (four of them each, below: PAGES); anything else a core and a bit. Without it sixteen checks were let in while their pages were still opening, and 132 pages stood on twenty cores (25 Dec 2026, 06:42)"""
    if (id_, i, 'w') not in KNOWN:
        try: j = json.loads((F / 'asks' / id_ / 'ask.json').read_text())['jobs'][int(i) - 1]; KNOWN[id_, i, 'w'] = 5. if HEAVY.search(j['run']) or re.match(r'motion|lists|proof|plant |final (e\d|ch)|chapter (e\d|ch)|five ', j['name']) else 1.4
        except (OSError, ValueError, IndexError): return 1.4
    return KNOWN[id_, i, 'w']
def quiet(id_, i): return (F / 'out' / id_ / f'{int(i):02d}' / 'first.json').exists() and not (F / 'out' / id_ / f'{int(i):02d}' / 'verdict.json').exists()
def slow(id_, i):
    """one of the five to fifteen minutes: three of them at once and no more, or they hold every lane while the short ones wait behind them (25 Dec 2026: six engine tests at once, and 9 jobs done in ten minutes where there had been 30)"""
    return named(id_, i) in SLOW

def places(feel, ms, threads, waits, S=pathlib.Path('/root/seats')):
    """HOW MANY BROWSERS MAY STAND OPEN IS MEASURED, NOT KEPT (25 Dec 2026, 08:04: 26 stood at the first machine's door, older chapters' films for a quarter of an hour, while its eighteen did four cores of work and a plain sum took its time at rest: a test that waits in real time holds a place and uses nothing).
    Between eighteen and twenty-six: one more every half minute while a sum takes under one and a half times its time, the kernel answers at once, under 3,300 threads stand and somebody waits; one fewer past 2.2 times, or past 4,000 threads. By hand: /root/farm/seats.fixed keeps what /root/seats says"""
    try: n = int(S.read_text())
    except (OSError, ValueError): return
    if (F / 'seats.fixed').exists(): return
    m = min(26, n + 1) if waits > 1 and feel < 1.5 and ms <= .12 and threads < 3300 else max(18, n - 1) if n > 18 and (feel > 2.2 or ms > .3 or threads > 4000) else n
    if m != n: q = S.with_name('seats.new'); q.write_text(f'{m}\n'); q.rename(S)

def lanes():
    run, was, n = olds(), None, os.cpu_count(); here = pathlib.Path(__file__).resolve(); D, t, u = used(None); was = (D, t); looked = 0; B_ = 0
    for q in family([int(r[0].p) for r in run]):      # (whatever the feed before this one had stopped for a release)
        try: os.kill(q, signal.SIGCONT)
        except OSError: pass
    while True:
        time.sleep(2); D, t, u = used(was); was = (D, t); run = [r for r in run if r[0].poll() is None]; young = sum(t - r[1] < 14 for r in run); full_ = crowded()
        if t - looked > 30:
            looked = t; look(); B_ = sum(k[1] for k in SEEN.values())
            with open(F / 'pulse.log', 'a') as q: q.write(f'{time.strftime("%H:%M:%S", time.gmtime())} jobs {len(run)} wait {len(list(JOBS.iterdir()))} browsers {B_} threads {PULSE["threads"]} want {PULSE["wants"]} real {PULSE["user"]:.1f} kernel {PULSE["kernel"]:.1f} ms {PULSE["ms"]:.2f} sum {PULSE["sum"]:.0f} of {PULSE["rest"]:.0f} done {sum(time.time() - v.stat().st_mtime < 600 for v in (F / "out").glob("*/*/verdict.json"))}\n')      # (what this machine carries, half a minute a line: the only way to know how many are too many)
            places(PULSE['sum'] / max(.01, PULSE['rest']), PULSE['ms'], PULSE['threads'], sum(any(x.endswith('seat.sh') for x in c[:3]) for c in words_()))
            try: strays({' '.join((c[c.index('job') + 1], str(int(c[c.index('job') + 2])))) for c in words_() if 'job' in c and len(c) > c.index('job') + 2 and any(x.endswith('card.py') for x in c)})
            except Exception as e: say('strays:', e)
        (F / 'state').write_text(f'{len(run)} {u:.1f} {n} {B_} {PULSE["ms"]:.2f} {"full" if full_ else "open"}')
        feel = PULSE['sum'] / max(.01, PULSE['rest'])
        on = pathlib.Path('/root/release.on'); rel = on.exists() and time.time() - on.stat().st_mtime < 480
        if CARD == 'card1': hush(rel and feel > (1.25 if HUSHED.get('who') else 1.6), run)      # (by what a job feels: its clock never says more than eleven of twenty cores, and until 07:00 of 25 Dec 2026 a release had the farm at its elbow)
        if full_ or rel and (CARD != 'card1' or feel > 1.25) or (F / 'hold').exists(): continue      # (touch /root/farm/hold: nothing new begins)
        most = int((F / 'lanes').read_text()) if (F / 'lanes').exists() else LANES      # (echo 4 > /root/farm/lanes)
        J = sorted(p.name for p in JOBS.iterdir()); full = int((F / 'browsers').read_text()) if (F / 'browsers').exists() else BROWSERS
        y = F / 'still.jobs'; idle = {(l.split()[0], int(l.split()[1])) for l in y.read_text().split('\n') if len(l.split()) == 2} if y.exists() and time.time() - y.stat().st_mtime < 20 else set()      # (jobs made to stand still for a while, by whoever writes their names here: they weigh nothing)
        still_ = any(quiet(*r[5]) for r in run if r[5])      # (one of those is at work: little is begun beside it)
        for at in J:
            # PLACES ARE GIVEN BY WHAT THE MACHINE STILL HAS, NOT BY A NUMBER (MAIN, 25 Dec 2026, 06:23): the next begins while a plain sum still takes nearly its time at rest and the kernel answers at once; and one after another, or ten have begun before the first has weighed anything (a job is heaviest fifteen seconds after it began, when its page opens)
            # AND NOT PAST THREE AND A HALF THOUSAND THREADS (six jobs of the farm always): the real work of all together, read half a minute a line for two hours (pulse.log): 8 cores with one to two thousand of them, 4.9 with two and a half, 3.3 to 4.6 with four to five, 1.8 with seven (a page in Chrome is 130, one of plain Node eleven)
            q2 = quiet(*at.split('_')[1:])
            if q2 and (still_ or PULSE['threads'] + 130 * young > 2200 and time.time() - (JOBS / at).stat().st_mtime < 900): continue      # (a red one asked again waits until there is room round it, a quarter of an hour at the most, and one goes at a time)
            if feel > 2.2 or PULSE['ms'] > .3 or young >= (8 if feel < 1.3 else 5 if feel < 1.7 else 2) or (len(run) >= 6 or still_) and PULSE['threads'] + 130 * young > (1800 if still_ else 3500): break
            if sum(weight(*r[5]) for r in run if r[5] and (r[5][0], int(r[5][1])) not in idle) + weight(*at.split('_')[1:]) > 2.5 * n: continue
            k, id_, i = at.split('_'); lt = light(id_, i); W = [r for r in run if not r[3]]
            if rel and not lt: continue      # (behind a release only what opens no browser, on the half of the cores it leaves)
            if lt and named(id_, i).startswith('motion check') and sum(r[3] == 2 for r in run) >= 4: continue      # (each has four of those lean browsers at work, and they wear the sandbox's kernel as the others do: 13 of them 3.6 cores of it, 25 Dec 2026)
            new = sum(t - r[1] < 14 for r in W)      # (a job still being laid out has no browser yet: it is counted all the same)
            fm = film(id_, i)
            if not lt and (len(W) >= most or (fm and sum(film(*r[5]) for r in run if r[5]) >= 3) or max(B_ + new, len(W)) >= full or (slow(id_, i) and sum(r[2] for r in W) >= 3) or (most > 10 and lengthy(id_, i) and sum(r[4] for r in W) >= most - 7)): continue
            try: (JOBS / at).unlink()
            except FileNotFoundError: continue
            young += 1
            run.append((subprocess.Popen(['bash', '-c', f'. /root/env.sh; export ENC_RANK={k[:3]}; {"export ENC_SEAT_FROM=4; " if CARD == "card1" else ""}exec python3 -I {here} job {id_} {int(i)}'], stdout=open(F / 'jobs.log', 'a'), stderr=subprocess.STDOUT, start_new_session=True), time.time(), slow(id_, i), 2 if lt and named(id_, i).startswith('motion check') else lt, lengthy(id_, i), (id_, i)))

def suite(h, n):
    """a new build's own tests: what is drawn on the second machine, what looks at no picture on the first. One still AT WORK for a build before is not begun again; one that only WAITED for it is taken over: it is the newest build that has to be told"""
    R = F / 'repo'; r = sh(f"git sparse-checkout set --no-cone /tools/farm/ /tools/net/net.mjs /tools/net/stamps.json /build.py /runtests.mjs /walktest.mjs /hudtest.mjs && git -c advice.detachedHead=false checkout -q -f {h} && python3 -I tools/farm/farm.py list @card && python3 -I tools/farm/farm.py list all && if grep -q '^half\\|^parted\\|^alone' tools/farm/card/on; then echo HALF; python3 -I tools/farm/farm.py list free; fi", R)
    if r.returncode: say(f'build {n}: its list could not be read: ' + r.stderr.strip()[-200:]); return
    at = set()
    for d in (F / 'asks').glob('build-*'):
        a = json.loads((d / 'ask.json').read_text())
        for i in a.get('take') or []:
            w = next(iter(JOBS.glob(f'*_{d.name}_{i:02d}')), None)
            if w: w.unlink(missing_ok=True); o = F / 'out' / d.name / f'{i:02d}'; o.mkdir(parents=True, exist_ok=True); (o / 'words.txt').write_text(''); (o / 'verdict.json').write_text(json.dumps({'verdict': f'left to build {n}', 'secs': 0, 'all': 0, 'name': a['jobs'][i - 1]['name'], 'last': ''}))
        at |= {a['jobs'][i - 1]['name'] for i in a.get('take') or [] if not (F / 'out' / d.name / f'{i:02d}' / 'verdict.json').exists()}
    alone = CARD == 'card1' and 'alone' in (R / 'tools/farm/card/on').read_text()      # (there is no second machine: tools/farm/card/on says so, and the first does a build's whole suite)
    out, _, half = r.stdout.partition('HALF\n'); FREE_ = {j['name'] for l in half.split('\n') if l.startswith('[') for j in json.loads(l)}      # (what looks at no picture: tools/farm/card/on says "parted", and the first machine does it, two to four minutes behind the release; "half", and GitHub does)
    A_ = [j for l in out.strip().split('\n') if l.startswith('[') for j in json.loads(l) if alone or (j['name'] in FREE_) == (CARD == 'card1')]; J = [j for i, j in enumerate(A_) if j['name'] not in at and j['name'] not in [k['name'] for k in A_[:i]]]      # (those that need the card first, then all the others)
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

def back(t):
    """a build that was refused, or overtaken before it went out (tools/conveyor.py writes it down: tools/gpu/refused.txt), gives its suite back at once, what is at work as well; and its films, whose recorders read the same list (/root/refused.txt: tools/gpu/older.sh, rec.mjs)"""
    pathlib.Path('/root/refused.txt').write_text(t)
    for n, c in re.findall(r'^(\d+) ([0-9a-f]{8})', t, re.M):
        id_ = f'build-{n}'; f = F / 'asks' / id_ / 'ask.json'
        if not f.exists() or not (a := json.loads(f.read_text()))['commit'].startswith(c) or (F / 'out' / id_ / 'GIVEN_BACK').exists(): continue
        k = at_work(id_); drop(id_); (F / 'out' / id_).mkdir(parents=True, exist_ok=True); (F / 'out' / id_ / 'GIVEN_BACK').write_text(''); t = time.time()
        while at_work(id_) and time.time() - t < 20: time.sleep(.5)
        say(f'{id_} ({c}) never went out: its suite is given back, {k} of it at work ended themselves in {time.time() - t:.0f} s')
def at_work(id_):
    """how many jobs of this ask are at work"""
    n = 0
    for p in os.listdir('/proc'):
        if p.isdigit():
            try: w = open(f'/proc/{p}/cmdline').read().split('\0')
            except OSError: continue
            n += 'job' in w and 'bash' not in w[0] and any(x.endswith('card.py') for x in w) and w[w.index('job') + 1:][:1] == [id_]
    return n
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
                if b and last_b and b != last_b and (CARD == 'card' or re.search('parted|alone', sh(f'git show {h}:tools/farm/card/on', F / 'repo').stdout)): suite(h, b)
                back(sh(f'git show {h}:tools/gpu/refused.txt', F / 'repo').stdout); last_b = b or last_b; no = F / 'out' / f'build-{b}'
                if b and ((no / 'NOT_RUN').exists() or (no / 'GIVEN_BACK').exists()) and sh(f'git diff --quiet {json.loads((F / "asks" / f"build-{b}" / "ask.json").read_text())["commit"]} {h} -- . ":!tools/farm" ":!docs"', F / 'repo').returncode == 1:      # (a build whose first push could not be built, or was refused, is made again under the same number: it is this one that has to be told. 242, 25 Dec 2026)
                    say(f'build {b} is made again under its number: its suite is asked again'); [shutil.rmtree(F / x / f'build-{b}', ignore_errors=True) for x in ('asks', 'out', 'w')]; [p.unlink(missing_ok=True) for p in JOBS.glob(f'*_build-{b}_*')]; suite(h, b)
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
    for i, V in D.items():
        L = [l for l in V['last'].split('\n') if l.strip()]; w = O / f'{i:02d}' / 'words.txt'; P = re.findall(r'^=== part (\d+) (\d+) (\d+)$', w.read_text(errors='replace'), re.M) if a.get('parts') and w.exists() else []
        for q, e, t_ in P: print(f'{"ok " if e == "0" else "RED: exit " + e + " ·"} {t_} s {a["parts"][int(q) - 1]}')
        print(f'{"ok " if V["verdict"] == "ok" else V["verdict"] + " ·"} {V["secs"]} s ({V["all"]} in all) {V["name"]} · {(L[-1] if L else "")[:200]}')
    print(f'{sum(V["verdict"] == "ok" for V in D.values())} ok, {sum(V["verdict"] != "ok" for V in D.values())} not, {len(T) - len(D)} still at work or waiting; its files: {O}/<nn>/')

def now():
    """one glance: how full the machine is, by how long a plain sum takes beside its time on an empty one (its own clock stands still at about ten cores: crowded()); the card, the places free at the door; what runs, what waits and since when, and what is red in the newest builds' own suites"""
    n_, CARD1 = os.cpu_count(), (F / 'card1').exists(); clock = lambda: [int(l.split()[1]) for l in open('/sys/fs/cgroup/cpuacct/cpuacct.stat')]; a, t = clock(), time.time(); S = []
    for _ in range(4):
        time.sleep(.7); c = time.perf_counter(); x = 0
        for i in range(800000): x += i * i % 7
        S.append(1000 * (time.perf_counter() - c))
    b, d = clock(), time.time() - t; u, k = ((b[i] - a[i]) / os.sysconf('SC_CLK_TCK') / d for i in (0, 1)); r, _, n, *w = (F / 'state').read_text().split(); feel = sum(S) / 4 / (float((F / 'rest').read_text()) if (F / 'rest').exists() else min(S)); J = []
    for p in sorted(JOBS.iterdir(), key=lambda p: (F / 'asks' / p.name.split('_')[1] / 'ask.json').stat().st_mtime): _, i, x = p.name.split('_'); A = json.loads((F / 'asks' / i / 'ask.json').read_text()); J.append((A.get('by') or '?', A['jobs'][int(x) - 1]['name'], (time.time() - (F / 'asks' / i / 'ask.json').stat().st_mtime) / 60))
    who = {}; [who.__setitem__(j[0], who.get(j[0], 0) + 1) for j in J]; q = subprocess.run(['nvidia-smi', '--query-gpu=utilization.gpu,memory.used', '--format=csv,noheader'], capture_output=True, text=True).stdout.strip(); done = sum(json.loads(v.read_text()).get('secs', 0) > 5 for v in (F / 'out').glob('*/*/verdict.json') if time.time() - v.stat().st_mtime < 600)      # (what was taken back or left to a newer build ends in a second: not work)
   
    N_ = int((pathlib.Path('/root/seats').read_text() if os.path.exists('/root/seats') else '').strip() or max(6, n_ // 4)); free = 0
    for i in range(4 if CARD1 else 1, N_ + 1):      # (a place is a lock the browser itself holds: tools/gpu/seat.sh)
        try:
            with open(f'/dev/shm/enc-seats/{i}', 'a') as l: fcntl.flock(l, fcntl.LOCK_EX | fcntl.LOCK_NB); free += 1
        except OSError: free += not os.path.exists(f'/dev/shm/enc-seats/{i}')
    reds = [f'{d.name[6:]}: {V["name"]}' for d in sorted((F / 'out').glob('build-*'), key=lambda p: -int(p.name[6:]))[:3] for v in sorted(d.glob('*/verdict.json')) for V in [json.loads(v.read_text())] if V['verdict'].startswith(('RED', 'LATE', 'NOT'))]
    print(f'{"THE FIRST MACHINE" if CARD1 else "THE SECOND MACHINE"}: a plain sum takes {feel:.1f} times its time on an empty machine ({"room for more" if feel < 1.5 else "every core at work" if feel < 2.2 else "MORE THAN IT CARRIES"}), the card {q}, {free} of {N_ - 3 * CARD1} places free{"; FULL: nothing new begins until it has room (the kernel takes " + w[1] + " ms to say what one process does)" if len(w) > 2 and w[2] == "full" else ""}{"; A RELEASE IS ON: the rest stands still" if CARD1 and os.path.exists("/root/release.on") else ""} · {w[0] if w else "?"} browsers open (by the sandbox\'s own clock, which stands still at about ten: {u:.1f} cores of real work, {k:.1f} of kernel); the farm\'s jobs: {r} run, {len(J)} wait, {done} done in the last ten minutes' + (f'; the oldest waits {J[0][2]:.0f} min ({J[0][1]}, {J[0][0]}); whose: ' + ', '.join(f'{k} {v}' for k, v in sorted(who.items(), key=lambda x: -x[1])[:8]) if J else '') + (f'\nRED in a build\'s own suite: {"; ".join(reds)[:600]} (card.py builds)' if reds else ''))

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
