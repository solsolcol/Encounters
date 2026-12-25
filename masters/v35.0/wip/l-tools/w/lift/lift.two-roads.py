#!/usr/bin/env python3
"""lift.py · THE LIFT DESK (25 Dec 2026, v35.0; Chad's R238 to R242: the older chapters go in one after another, each made of pieces by several hands on the same files, and nothing of theirs may be lost on the way). ONE COMMAND lays the pieces in their order on the branch's last pushed commit, in a copy
of its own, puts the chapter together, builds it, asks everything at once, and says ONE PAGE: green, or what stopped it and which piece brought it. Nothing is merged and nothing here is touched: what comes out is one clean diff and its page, for the reader who lays it.

    sh tools/lift.sh <chapter> <piece> [<piece> ...] [--said <words for the commit>] [--here | --card] [--only a,b] [--skip a,b] [--tip <commit>] [--out <folder>] [--fast] [--keep]

  A PIECE is     <file.diff>        laid with git apply: by what stands round a change, never by a line's number. An assembled chapter in it is left out where its parts are in it too: the assembler makes that file
                 'run:<command>'    a recipe, run after the pieces before it ('run:bash masters/v32.0/people/stand.sh': bodies made again, no file to carry about)
                 <folder>           its diffs, then its other files laid over the copy at the same place (assets/p54lily.glb; such files cannot go to the farm: with them everything is asked here)
                 beside a piece: <the same name>.said   the lines its commit must carry (`Gone, meant: a, b (why)`), read by themselves; --said gives more
  ASKED          the build with its nine checks (every chapter the very file its parts make, namescan, clashscan, inventory of the source ...), the merge gate, chaptertest, askscan, the table of seams; and ON THE FARM, a machine each: the motion check on both frames (plain Node), the net with the
                 chapter's allow files, the inventory with its stage as it runs, the faces on their lines, the words on the page, the ways into the chapter. --here: all of it on this machine. --card: the whole desk on the second rented machine, one job with all its cores (its page is read there: the line it ends with says how)
  WHO BROUGHT IT when something is red, it alone is asked again of the tip and of the pieces one more each time, all at once: every finding is told with the first piece it was seen with; what was there before any piece is told as today's own. (--fast: not done)
  WHAT COMES OUT <out>/<chapter>/: page.md, <chapter>.lift.diff (all pieces as one, words only), assets/ (bodies made or changed), words/ (each check's whole words); with --keep desk/ too (the copy, its build in desk/dist)
The copy: git's objects are shared with the repository and never written to, assets by hard links, eighty megabytes while it works, laid in two seconds, taken away at the end."""
import sys, os, re, json, time, shlex, shutil, subprocess, threading, pathlib, hashlib, filecmp
R = pathlib.Path(os.environ.get('LIFT_REPO') or pathlib.Path(__file__).resolve().parents[1]); A = sys.argv[1:]; T0 = time.time(); LOCK = threading.Lock()
def opt(n, d=None):
    if n not in A: return d
    i = A.index(n); v = A[i + 1]; del A[i:i + 2]; return v
def flag(n): return n in A and (A.remove(n) or True)
TIP, OUT, SAID, ONLY, SKIP, BASE = opt('--tip'), opt('--out', os.environ.get('LIFTDIR', '/tmp/enc-lift')), opt('--said', ''), opt('--only'), opt('--skip', ''), opt('--base'); FAST, HERE, KEEP, CARD = flag('--fast'), flag('--here'), flag('--keep'), flag('--card')
if len(A) < 2 or A[0].startswith('-'): print(__doc__); sys.exit(2)
KEY, PIECES = A[0], A[1:]; L = pathlib.Path(OUT).resolve() / KEY; DESK, WORDS = L / 'desk', L / 'words'; SAID = SAID.replace('\\n', '\n'); FARMED = []; MINE = threading.local(); MANY = (os.cpu_count() or 4) >= 16      # (MANY: a machine with cores to spare: the steps stand side by side, each on a desk of its own)
def desk(): return getattr(MINE, 'desk', DESK)
def say(*a): print(f'{time.time() - T0:5.0f}s', *a, flush=True)
def sh(*c, cwd=None, env=None, inp=None, ok=True, secs=600):
    r = subprocess.run([str(x) for x in c], cwd=cwd or desk(), env={**os.environ, **(env or {})}, input=inp, capture_output=True, text=True, timeout=secs)
    if ok and r.returncode: stop(' '.join(str(x) for x in c)[:120] + ' did not go', (r.stdout + r.stderr).strip())
    return r
def stop(what, words=''):
    p = [f'# The lift desk · {KEY}: STOPPED', '', f'**{what}**', '', *['    ' + l[:220] for l in words.split('\n')[-14:]]]; L.mkdir(parents=True, exist_ok=True); (L / 'page.md').write_text('\n'.join(p) + '\n', encoding='utf-8'); print('\n'.join(p)); sys.exit(1)
def git(*c, **k): return sh('git', *c, **k).stdout
def short(p): return p if str(p).startswith('run:') else os.path.basename(str(p).rstrip('/'))
def sha1(p): return hashlib.sha1(pathlib.Path(p).read_bytes()).hexdigest()[:12]

# ---- the copy
def lay_desk():
    if DESK.exists():
        if not (DESK / '.git/lift').exists(): stop(f'{DESK} is there and is no desk of mine')
        shutil.rmtree(DESK)
    for p in (WORDS, L / 'assets'): shutil.rmtree(p, ignore_errors=True)
    free = shutil.disk_usage(R).free
    if free < 1.5 * 2 ** 30: stop(f'{free / 2 ** 30:.1f} GB are free on this disk, and a desk does not begin under 1.5: clear some, or let the second machine do it (--card), where only the words come home')      # (25 Dec 2026: two built desks left standing here, whose files had been the repository's own until it wrote new ones, came to 1.4 GB, and the disk was full)
    DESK.mkdir(parents=True); WORDS.mkdir(parents=True); g = pathlib.Path(git('rev-parse', '--path-format=absolute', '--git-common-dir', cwd=R).strip()); up = sh('git', 'merge-base', 'HEAD', '@{u}', cwd=R, ok=False).stdout.strip(); tip = git('rev-parse', TIP or up or 'HEAD', cwd=R).strip()      # (the last commit that is pushed: the farm fetches it)
    git('init', '-q', '.'); (DESK / '.git/lift').write_text(tip); (DESK / '.git/objects/info/alternates').write_text(str(g / 'objects') + '\n')
    if (g / 'shallow').exists(): shutil.copy(g / 'shallow', DESK / '.git/shallow')
    git('update-ref', '--no-deref', 'HEAD', tip)
    for c in (('gc.auto', '0'), ('user.name', 'the lift desk'), ('user.email', 'lift@desk'), ('advice.updateSparsePath', 'false'), ('core.logAllRefUpdates', 'false'), ('sparse.expectFilesOutsideOfPatterns', 'true')): git('config', *c)      # (the last: assets/ lies here by our hand; unsaid, a checkout sweeps it away)
    for l in filter(None, git('config', '--local', '--get-regexp', r'^(remote\.origin\.(url|promisor|partialclonefilter)|extensions\.partialclone)$', cwd=R, ok=False).split('\n')): git('config', *l.split(' ', 1)); l.startswith('extensions') and git('config', 'core.repositoryformatversion', '1')      # (where the project was cloned without its older files, git fetches one when it is asked for: here too)
    (DESK / '.git/info/exclude').write_text('node_modules\ndist\ndist.refused\nassets\nbundle.js\nhellnote.html\nwrapped.html\n__pycache__\n'); git('sparse-checkout', 'set', '--no-cone', '/*', '!/*/', '/src/', '/tools/', '!/tools/farm/ask/', '!/tools/farm/card/', '!/tools/farm/card1/', '/docs/inventory/', '/masters/v34.0/faces/cast/run/', '/masters/**/voices/phone.json', '/masters/**/sound/breath/MADE.json'); git('read-tree', '-m', '-u', 'HEAD')
    sh('cp', '-al', R / 'assets', DESK / 'assets')      # (hard links, nothing copied)
    for f in filter(None, git('diff', '--name-only', tip, '--', 'assets', cwd=R).split('\n')): from_git(f, tip, R)      # (the tip's own bytes, where the working copy has gone on)
    modules(); sh('python3', '-I', 'tools/assemble.py', '--same', '--brief')      # (this brings the chapters' parts in, too)
    return tip
def modules():
    """node_modules is the repository's, a link to each package; its .cache is the desk's own: what one build keeps there is renamed into place, and of two builds side by side in one folder the second found its file gone (25 Dec 2026: two steps of a desk gave no answer)"""
    m = desk() / 'node_modules'; m.mkdir(exist_ok=True)
    for f in (R / 'node_modules').iterdir():
        if f.name == '.cache': shutil.copytree(f, m / '.cache', copy_function=shutil.copy2, dirs_exist_ok=True)
        elif not (m / f.name).is_symlink(): (m / f.name).symlink_to(f.resolve())
def from_git(f, at, where=None):
    (desk() / f).unlink(missing_ok=True); b = subprocess.run(['git', 'show', f'{at}:{f}'], cwd=where or desk(), capture_output=True)
    if b.returncode: return
    (desk() / f).parent.mkdir(parents=True, exist_ok=True); q = R / f
    if q.exists() and q.read_bytes() == b.stdout: os.link(q, desk() / f)
    else: (desk() / f).write_bytes(b.stdout)
def new_assets():
    """what the desk's assets have that the repository's have not: another file under a name, or a new name"""
    out = []
    for d, _, fs in os.walk(desk() / 'assets'):
        for f in fs:
            p = os.path.join(d, f); r = os.path.relpath(p, desk()); q = R / r
            if not q.exists() or (q.stat().st_ino != os.stat(p).st_ino and not filecmp.cmp(p, q, shallow=False)): out.append(r)
    made = set(sh('git', 'check-ignore', '--stdin', cwd=R, inp='\n'.join(out) + '\n', ok=False).stdout.split('\n')) if out else (); return sorted(r for r in out if r not in made)      # (the packs of sound a build lays there are nobody's piece)

# ---- the pieces
def outs(): return {J['out']: (J.get('key'), str(f.parent.relative_to(desk())) + '/') for f in [*(desk() / 'masters').glob('*/chapter.json'), *(desk() / 'masters/up').glob('*/chapter.json')] for J in [json.loads(f.read_text(encoding='utf-8'))]}
def out_of():
    q = next(((o, h) for o, (k, h) in outs().items() if k == KEY), None); return q or stop(f'no chapter.json tells of {KEY}')
def apply(d, k):
    t = pathlib.Path(d).read_text(encoding='utf-8', errors='replace'); F = set(re.findall(r'^\+\+\+ b/([^\t\n]+)', t, re.M)) | set(re.findall(r'^--- a/([^\t\n]+)', t, re.M))
    if not F: stop(f'piece {k}, {short(d)}: no diff is in it')
    x = ['--exclude=' + o for o, (_, h) in outs().items() if o in F and any(f.startswith(h) and re.match(r'(parts|pinned|script)/|chapter\.json$|assemble\.py$', f[len(h):]) for f in F)]; r = sh('git', 'apply', '--check', '--whitespace=nowarn', *x, d, ok=False)
    if r.returncode: stop(f'piece {k}, {short(d)}, DOES NOT LIE on the tip' + (f' with the {k - 1} before it' if k > 1 else '') + ': it is to be cut again', r.stderr)
    git('apply', '--whitespace=nowarn', *x, d)
def recipe(c, k):
    """a recipe runs in the copy. A file made again in the old one's place would be the repository's own (they are one file until then): those it names are copied first, and that nothing of the repository's has changed is looked at after it"""
    t = c + '\n' + '\n'.join((DESK / w).read_text(encoding='utf-8', errors='replace') for w in re.findall(r'[\w./-]+\.(?:sh|py|mjs|js)\b', c) if (DESK / w).is_file())
    for n in set(re.findall(r'\w+', t)):
        for f in (DESK / 'assets').glob(n + '.*'):
            if f.is_file() and os.stat(f).st_nlink > 1: b = f.read_bytes(); f.unlink(); f.write_bytes(b)
    was = git('status', '--porcelain', '--', 'assets', cwd=R); r = sh('bash', '-c', c, ok=False, secs=1800)
    if git('status', '--porcelain', '--', 'assets', cwd=R) != was: stop(f'piece {k}, run:{c}, WROTE INTO THE REPOSITORY\'S OWN assets/: put them back with git, and mend the recipe (a new file beside the old one, then mv)')
    if r.returncode: stop(f'piece {k}, run:{c}, did not run', r.stdout + r.stderr)
def lay(k, p):
    said = ''; bare = False
    if p.startswith('run:'): recipe(p[4:], k)
    else:
        q = pathlib.Path(p).resolve(); s = q.with_suffix('.said') if q.is_file() else q / 'piece.said'; said = s.read_text(encoding='utf-8').strip() if s.exists() else ''
        if q.is_file(): apply(q, k)
        elif q.is_dir():
            for d in sorted(q.glob('*.diff')): apply(d, k)
            for f in sorted(x for x in q.rglob('*') if x.is_file() and x.suffix not in ('.diff', '.md', '.said')):
                r = f.relative_to(q); t = DESK / r; bare = bare or r.parts[0] == 'assets'
                if r.parts[0] not in ('assets', 'src', 'masters', 'tools', 'docs'): stop(f'piece {k}, {short(p)}: {r} has no place in the project (assets/, src/, masters/, tools/ or docs/)')
                t.parent.mkdir(parents=True, exist_ok=True); t.unlink(missing_ok=True); shutil.copy(f, t)
        else: stop(f'piece {k}: {p} is not there')
    N = new_assets(); r = sh('python3', '-I', 'tools/assemble.py', '--touched', inp='\n'.join([l[3:] for l in git('status', '--porcelain', '-uall').split('\n') if l] + N) + '\n', ok=False)
    if r.returncode: stop(f'piece {k}, {short(p)}: the chapter could not be put together', r.stdout + r.stderr)
    git('add', '-A', '--sparse', '--', *[f for f in ('src', 'tools', 'docs', 'masters', 'build.py', 'wrap.py', 'shell.html') if (DESK / f).exists()]); git('add', '-u'); N and (git('update-index', '--no-skip-worktree', '--', *[f for f in N if git('ls-files', '--', f)]), git('add', '--sparse', '-f', '--', *N))
    git('commit', '-q', '--allow-empty', '-m', '\n'.join((f'piece {k}: {short(p)}', '', f'Chapters: {KEY} (the lift)', said, SAID if k == len(PIECES) else ''))); F = git('show', '--name-only', '--format=', 'HEAD').split(); return {'piece': short(p), 'files': len(F), 'commit': git('rev-parse', 'HEAD').strip(), 'said': said, 'bare': bare}
def stand_at(at):
    """the copy as it was with the first pieces: git's files, and the bodies"""
    tip = (desk() / '.git/lift').read_text(); was = set(new_assets()); git('checkout', '-q', '-f', at)
    for f in was | set(new_assets()) | set(filter(None, git('diff', '--name-only', tip, at, '--', 'assets').split('\n'))): from_git(f, at)

# ---- the build, and what is asked of it
def build(tag=''):
    t = time.time(); r = sh('node', 'tools/build.mjs', env={'ENC_DISTLINK': '1', 'ENC_NOZIP': '1'}, ok=False, secs=900); w = r.stdout + r.stderr; (WORDS / f'build{tag}.txt').write_text(w, encoding='utf-8')
    for f in ('hellnote.html', 'wrapped.html', 'bundle.js'): (desk() / f).unlink(missing_ok=True)      # (the single file twice over: two hundred megabytes nobody asks for here)
    S = [pathlib.Path(BASE)] if BASE else sorted((p for p in pathlib.Path('/home/user').glob('e55-s*') if (p / 'index.html').exists()), key=lambda p: int(re.sub(r'\D', '', p.name[4:]) or 0))
    for d, _, fs in os.walk(desk() / 'dist') if S and not r.returncode else ():      # (what the live build has already is shared with it, not kept twice)
        for f in fs:
            p = os.path.join(d, f); q = S[-1] / os.path.relpath(p, desk() / 'dist'); a = os.stat(p)
            if a.st_nlink == 1 and a.st_size > 100000 and q.exists() and q.stat().st_dev == a.st_dev and filecmp.cmp(p, q, shallow=False): os.unlink(p); os.link(q, p)
    return r.returncode, time.time() - t, [l.strip()[:200] for l in w.split('\n') if re.search(r'REFUSED|FAILED|[Ee]rror', l)][:20] if r.returncode else []
MOVE = 'node tools/filmcheck/filmcheck.mjs'
def asks():
    """name: (the command, gigabytes, seconds at the most, asked on the farm)"""
    has = lambda p: (desk() / p).exists(); film = KEY == 'e5c5' or has(f'tools/filmcheck/films/{KEY}.js'); n = os.environ.get('PAGES', '2' if HERE else '3'); tip = (desk() / '.git/lift').read_text()
    Q = {'merge gate': (f'python3 -I tools/mergegate.py {tip} --to HEAD', 0.2, 300, 0), 'chaptertest': ('node chaptertest.mjs', 0.4, 300, 0), 'asked for and not there': (f'node tools/askscan.mjs --ch {KEY}', 0.6, 300, 0),
         **({'table of seams': (f'node tools/twins.mjs {KEY}', 1.0, 300, 0)} if has(out_of()[1] + 'parts/a_twins.js') else {}),
         **({'motion, desktop': (f'PLAIN=1 CH={KEY} PAGES={n} {MOVE}', 2.4, 1500, 1), 'motion, phone': (f'PLAIN=1 FRAME=phone CH={KEY} PAGES={n} {MOVE}', 2.4, 1500, 1)} if film else {}),
         'net': (f'node tools/net/net.mjs check {KEY} --moments --all --words 400', 2.6, 1500, 1), 'inventory': (f'node tools/inventory.mjs {KEY} --run --brief', 1.6, 900, 1), 'faces on their lines': ('node tools/face/lates.mjs', 0.6, 300, 1),
         'words on the page': ('node runtests.mjs text', 1.4, 900, 2), 'ways in': (f'NODE_OPTIONS=--import=$PWD/tools/farm/nodraw.mjs node waystest.mjs {KEY} --nopic', 1.6, 1500, 2)}      # (2: it opens a browser)
    return {k: v for k, v in Q.items() if (not ONLY or any(o.strip() in k for o in ONLY.split(','))) and not any(s.strip() and s.strip() in k for s in SKIP.split(','))}
flat = lambda l: re.sub(r'\s+', ' ', l.strip())
def finds(n, w):
    """what a check found, a line each"""
    W = w.split('\n')
    if n.startswith('motion'): F = [flat(re.sub(r'\bNEW\b\s+', '', l, count=1)) for l in W if re.match(r'\s{6,}(?:\w+ +)?NEW +\S', l)] + [flat(l) for l in W if 'DID NOT FINISH' in l]
    elif n == 'net': F = [flat(l) for l in W if re.match(r'\s{4}\S', l) and not l.strip().startswith('and ')]
    elif n == 'ways in':      # (NOT <chapter> <where> by <the way in>: what differs; and what else differs there, a line each under it)
        F, at = [], ''
        for l in W:
            m = re.match(r'\s*\d+s NOT (?:the same )?(.+? by [^:]+): (.*)', l)
            if m: at = m[1]; F.append(f'{at}: {flat(m[2])}')
            elif at and re.match(r'\s{8}\S', l): F.append(f'{at}: {flat(l)}')
            else: at = ''
    elif n in ('merge gate', 'inventory'): F = [flat(re.sub(r'^\s*(GONE|SHORTENED)\s+', '', l)) for l in W if re.match(r'\s+(GONE|SHORTENED)\b', l)] or [flat(l) for l in W if l.startswith('STOP')]
    else: F = [flat(l) for l in W if re.search(r'\b(FAIL\w*|STOP|RED|NEW|GONE|REFUSED|Error|ERROR|false)\b', l)][:40]
    return [f[:220] for f in F] or ['it stopped: ' + (flat([l for l in W if l.strip()][-1])[:180] if w.strip() else 'not a word')]
def same(n, a, b):
    """is it the same finding? A fault of a film may come a little sooner or later, or be a little larger"""
    if a == b: return True
    q = [re.match(r'(.*?) (\d+\.\d+) to (\d+\.\d+) x\d+ worst \S+ (.*)', x) for x in (a, b)]
    if n.startswith('motion') and all(q): return q[0][1] == q[1][1] and abs(float(q[0][2]) - float(q[1][2])) < 1.5
    return re.sub(r'\d+(\.\d+)?', '#', a) == re.sub(r'\d+(\.\d+)?', '#', b)
def told(out, n, x, secs, w, tag):
    (WORDS / (re.sub(r'\W+', '-', n) + tag + '.txt')).write_text(w, encoding='utf-8'); F = finds(n, w) if x else []; V = [flat(l) for l in w.split('\n') if l.strip()]
    with LOCK: out[n] = {'x': x, 'secs': secs, 'finds': F, 'last': (V[-1] if V else '')[:170]}
    say(('ok ' if not x else 'RED ') + n + (f' · with {tag[1:]} pieces' if tag else '') + f' · {secs:.0f} s · ' + (out[n]['last'] if not x else f'{len(F)} found'))
def ask_here(Q, tag=''):
    """side by side, as many as there is memory and there are cores for"""
    out, on, left, K = {}, {}, dict(Q), desk(); room = lambda: next(int(l.split()[1]) / 1e6 for l in open('/proc/meminfo') if l.startswith('MemAvailable'))
    def one(n, c, gb, secs, far):
        MINE.desk = K; t = time.time()
        try: r = sh(*(['sh', 'tools/bslot.sh'] if far == 2 and not MANY else []), 'bash', '-c', c, env={'ENC_DIST': str(K / 'dist'), 'NODRAW': '1'}, ok=False, secs=secs); x, w = r.returncode, r.stdout + r.stderr
        except subprocess.TimeoutExpired: x, w = 124, f'it was not done in {secs} s'
        told(out, n, x, time.time() - t, w, tag); on.pop(n)
    while left or on:
        for n, v in list(left.items()):
            with LOCK: busy = len(on)
            if busy and (busy >= max(2, os.cpu_count() or 4) or v[1] > room() - 0.8): continue
            left.pop(n); on[n] = v[1]; threading.Thread(target=one, args=(n, *v), daemon=True).start(); time.sleep(1.5 if v[1] > 1 else 0.1)      # (one that is starting has not taken its memory yet)
        time.sleep(0.4)
    return out
def ask_far(Q, k, P, tag=''):
    """on the farm, a machine each: the pieces as one patch on the pushed commit, their recipes run there before the check, and the chapter's sha1 said there, so that it is this one that was asked"""
    if not Q: return {}
    tip = (DESK / '.git/lift').read_text(); at = P[k - 1]['commit'] if k else tip; D = WORDS / f'patch{tag}.diff'; D.write_text(git('diff', tip, at, '--', '.', ':(exclude)assets', *[f':(exclude){o}' for o in outs()]), encoding='utf-8'); runs = [p[4:] for p in PIECES[:k] if p.startswith('run:')]
    pre = 'bash farm-with/lift-recipe.sh && ' if runs else ''; S = WORDS / 'lift-recipe.sh'      # (once a machine: several of an ask's jobs may stand on one, in one folder)
    if runs: S.write_text('#!/bin/bash\n# the recipes of a lift, once, whoever comes first; then the chapter and the build again\nexec 9> .git/lifting; flock 9; [ -f .git/lifted ] && exit 0\n{\n' + ' &&\n'.join([f'{{ {c}; }}' for c in runs] + ['git status --porcelain -uall | cut -c4- | python3 -I tools/assemble.py --touched', 'ENC_DISTLINK=1 ENC_NOZIP=1 npm run build']) + '\n} > .git/lifting.txt 2>&1 || { tail -n 20 .git/lifting.txt; exit 1; }\ntouch .git/lifted\n', encoding='utf-8')
    made = out_of()[0]; want = hashlib.sha1(subprocess.run(['git', 'show', f'{at}:{made}'], cwd=DESK, capture_output=True).stdout).hexdigest()[:12]
    jobs = [x for n, v in Q.items() for x in (f'lift {KEY} {n}' + (f' with {k} of {len(P)}' if tag else ''), f'{pre}echo "THE CHAPTER THERE: $(sha1sum {made} | cut -c1-12)" && ' + v[0].replace('NODE_OPTIONS=--import=$PWD/tools/farm/nodraw.mjs', 'NODE_OPTIONS=$NODRAW'))]
    def go(*more):
        """asked, and each answer said as it comes"""
        q = subprocess.Popen([str(x) for x in (sys.executable, '-I', R / 'tools/farm/farm.py', 'ask', *jobs, '--by', 'LIFT', '--rank', os.environ.get('LIFT_RANK', '0.5'), '--on', 'github', '--commit', tip, *(['--patch', D] if D.stat().st_size else []), *(['--with', S] if runs else []), *more)], cwd=R, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True); W = []
        for l in q.stdout:
            W.append(l); m = re.match(r'(ok |RED|LATE|NOT RUN|LEFT|DROPPED|ASKED|RUN)', l); m and say('    farm' + (f', with {k} of {len(P)}' if tag else '') + ': ' + flat(l)[:170])
        return q.wait(), ''.join(W)
    x, w = go(); x, w = go('--twice') if x == 3 else (x, w); m = re.search(r'words in (\S+)', w); out = {}      # (3: the same was asked of a rented machine before, whose words do not come home by themselves)
    if not m: (WORDS / f'farm{tag}.txt').write_text(w, encoding='utf-8'); say('THE FARM DID NOT ANSWER, so it is asked here: ' + flat(w.strip().split('\n')[-1])[:200]); return ask_here(Q, tag) if not tag else {}
    H = pathlib.Path(m[1]); FARMED.append(H.name)
    for i, n in enumerate(Q):
        f = H / re.sub(r'[^\w.-]', '_', jobs[2 * i]); q = f.with_name(f.name + '.txt'); w1 = q.read_text(encoding='utf-8') if q.exists() else 'no words came'; V = json.loads(f.with_name(f.name + '.json').read_text()) if f.with_name(f.name + '.json').exists() else {'verdict': 'no verdict', 'secs': 0}; x = 0 if V['verdict'] == 'ok' else 1; g = re.search(r'THE CHAPTER THERE: (\w+)', w1)
        if not x and (not g or g[1] != want): x = 8; w1 += f'\nSTOP: the chapter asked there was {g[1] if g else "not named"}, this desk\'s is {want}'
        told(out, n, x, V.get('secs') or 0, w1 if x < 8 and not V['verdict'].startswith(('NOT', 'LATE', 'no')) else w1 + '\nSTOP: ' + V['verdict'], tag)
    return out
def ask(Q, k, P, tag=''):
    here = {n: v for n, v in Q.items() if HERE or not v[3]}; far = {n: v for n, v in Q.items() if n not in here}; got, T = [], [threading.Thread(target=lambda f=f, a=a: got.append(f(*a))) for f, a in ((ask_here, (here, tag)), (ask_far, (far, k, P, tag))) if a[0]]; [t.start() for t in T]; [t.join() for t in T]; return {n: v for d in got for n, v in d.items()}

# ---- the desk's work
def main():
    global HERE
    say(f'{KEY}: {len(PIECES)} pieces'); tip = lay_desk(); say(f'the copy is laid on {tip[:8]}'); P = []; n = len(PIECES)
    for k, p in enumerate(PIECES, 1): P.append(lay(k, p)); say(f'piece {k} lies: {P[-1]["piece"]} ({P[-1]["files"]} files)')
    if any(p['bare'] for p in P) and not HERE: HERE = True; say('a piece brings files of its own into assets/: they cannot go to the farm, everything is asked here (a recipe, run:, can)')
    x, secs, F = build(); say(f'built in {secs:.0f} s' if not x else 'THE BUILD IS REFUSED: ' + '; '.join(F[:3])); D = L / f'{KEY}.lift.diff'; D.write_text(git('diff', tip, 'HEAD', '--', '.', ':(exclude)assets'), encoding='utf-8'); N = new_assets(); made = DESK / out_of()[0]
    for f in N: (L / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy(DESK / f, L / f)
    got = {'the build': {'x': x, 'secs': secs, 'finds': F, 'last': ''}, **({} if x else ask(asks(), n, P))}; red = {m: v for m, v in got.items() if v['x']}; at, more = {}, []
    if red and not FAST:
        all_ = asks()
        def steps(K, M):
            """the checks M asked again with the first k pieces, for every k of K, side by side where the machine has the cores"""
            far = {m: v for m, v in all_.items() if m in M and v[3] and not HERE}; near = {m: v for m, v in all_.items() if m in M and m not in far}
            def step(k):
                if MANY: MINE.desk = L / f'desk.{k}'; shutil.rmtree(MINE.desk, ignore_errors=True); sh('cp', '-al', DESK, MINE.desk, cwd=L)
                stand_at(P[k - 1]['commit'] if k else tip); q = at.setdefault(k, {}); bx, bs, bf = build(f'.{k}') if x or any(v[3] for v in near.values()) else (0, 0, []); q['the build'] = {'x': bx, 'finds': bf}; bx or q.update(ask_here(near, f'.{k}')); MANY and shutil.rmtree(MINE.desk, ignore_errors=True)
            T = [threading.Thread(target=lambda k=k: at.setdefault(k, {}).update(ask_far(far, k, P, f'.{k}'))) for k in K] if far else []; [(t.start(), time.sleep(2)) for t in T]
            if near or x: U = [threading.Thread(target=step, args=(k,)) for k in K]; [(u.start(), MANY or u.join()) for u in U]; [u.join() for u in U]
            [t.join() for t in T]
        say('who brought it: first the tip as it is, for ' + ', '.join(red)); steps([0], red); more = [m for m, v in red.items() if any(not any(same(m, f, g) for g in at.get(0, {}).get(m, {}).get('finds', [])) for f in v['finds'])]
        if more and n > 1: say('not there before: some of ' + ', '.join(more) + ': the pieces one more each time'); steps(range(1, n), more)
        if not MANY and (x or any(HERE or not all_.get(m, (0, 0, 0, 0))[3] for m in red)): stand_at(P[-1]['commit']); KEEP and build()
    dumb = lambda k, m: not at.get(k, {}).get(m) or (at[k][m]['finds'] or [''])[0].startswith(('it stopped', 'it was not done')) and not red[m]['finds'][0].startswith(('it stopped', 'it was not done'))
    def who(m, f):
        """with how many pieces a finding was first seen: 0 today's own, -1 not known (a step gave no answer)"""
        for k in range(n):
            if k and m not in more: return n
            if dumb(k, m): return -1
            if any(same(m, f, g) for g in at[k][m]['finds']): return k
        return n
    fresh = {m: [f for f in v['finds'] if FAST or who(m, f)] for m, v in red.items()}; green = not any(fresh.values()); ok = [m for m in got if not got[m]['x'] and m != 'the build']
    b = lambda at, f: sum(1 for _ in json.loads(sh('git', 'show', f'{at}:tools/filmcheck/{KEY}/{f}.json', ok=False).stdout or '{"faults":[]}').get('faults', [])); known = [f'{w} {b(tip, f)} -> {b("HEAD", f)}' for w, f in (('a desktop', 'baseline'), ('a phone', 'baseline-phone'))] if (DESK / f'tools/filmcheck/{KEY}').exists() else []
    p = [f'# The lift desk · {KEY}: {"GREEN" if green else "RED"}', '', f'{n} pieces on {tip[:8]}, {time.time() - T0:.0f} s. The chapter: `{out_of()[0]}` sha1 {sha1(made)}.' + (f' Known faults of its films: {", ".join(known)}.' if known else '') + (f' Asked on the farm: {", ".join(FARMED)}, the same chapter there.' if FARMED else ''), '']
    p += [f'{k}. {q["piece"]}: lies, {q["files"]} files' for k, q in enumerate(P, 1)] + ['', '**Green:** ' + '; '.join((['the build and its nine checks'] if not x else []) + [m + (f' ({got[m]["last"]})' if m in ('net', 'inventory') or m.startswith('motion') else '') for m in ok]) + '.']
    if red:
        p += ['', '**Red' + (', and all of it stood before any piece' if green else '') + ':**']
        for m, v in red.items():
            S, most = fresh[m] or v['finds'], 10 if fresh[m] else 2; p += [f'- {m}: ' + (f'{len(fresh[m])} brought by the pieces' + (f' (and {len(v["finds"]) - len(fresh[m])} that stood before any)' if len(v['finds']) > len(fresh[m]) else '') if fresh[m] and not FAST else f'{len(v["finds"])}' + ('' if FAST else ', every one of them there before any piece (today\'s own)'))] + [f'    - {f}' + ('' if FAST or not who(m, f) else ' · who brought it is not known: a step gave no answer' if who(m, f) < 0 else f' · **piece {who(m, f)}, {P[who(m, f) - 1]["piece"]}**') for f in S[:most]] + ([f'    - and {len(S) - most} more: words/'] if len(S) > most else [])
    p += ['', f'**To lay:** `{D}` (sha1 {sha1(D)}, {D.stat().st_size} bytes)' + (f' and {len(N)} files of `{L}/assets/`: ' + ', '.join(f'{os.path.basename(f)} {sha1(DESK / f)}' for f in N[:12]) + (' (its recipe makes them: ' + '; '.join(q for q in PIECES if q.startswith('run:')) + ')' if any(q.startswith('run:') for q in PIECES) else '') if N else '') + '.', '', 'Its commit carries:', '', f'    Chapters: {KEY} (the lift)', *['    ' + l for q in P for l in q['said'].split('\n') if l], *['    ' + l for l in SAID.split('\n') if l]]
    (L / 'page.md').write_text('\n'.join(p) + '\n', encoding='utf-8'); print('\n' + '\n'.join(p)); print(f'\n(the page: {L}/page.md; every word: {WORDS}/' + (f'; the copy and its build: {DESK})' if KEEP else ')')); KEEP or shutil.rmtree(DESK, ignore_errors=True); sys.exit(0 if green else 1)
def on_card():
    """the whole desk on the second rented machine, one job there with every core it wants: the pieces go with the ask"""
    W = [q for p in PIECES if not p.startswith('run:') for q in (pathlib.Path(p).resolve(), pathlib.Path(p).resolve().with_suffix('.said')) if q.is_file()]; miss = [p for p in PIECES if not p.startswith('run:') and not pathlib.Path(p).is_file()]; miss and stop(f'on the card a piece is a .diff or a recipe: {", ".join(miss)}')
    c = ' '.join(shlex.quote(p if p.startswith('run:') else 'farm-with/' + os.path.basename(p)) for p in PIECES); o = ' '.join([*(['--fast'] if FAST else []), *(['--said', shlex.quote(SAID)] if SAID else []), *(['--only', shlex.quote(ONLY)] if ONLY else []), *(['--skip', shlex.quote(SKIP)] if SKIP else [])])
    os.execvp(sys.executable, [sys.executable, '-I', str(R / 'tools/farm/farm.py'), 'ask', f'lift {KEY}', f'LIFTDIR=$FARM_OUT/lift PAGES=4 sh tools/lift.sh {KEY} {c} --here {o}', '--with', ','.join(map(str, W)), '--on', 'card2', '--want', 'assets browser', '--by', 'LIFT', '--rank', '0.5', '--twice'])
on_card() if CARD else main()
