"""final.py <key> ... : the whole of one chapter's mends as ONE difference against the tip as it is (git's own HEAD), and the sum of the file it makes.
   A light copy of the chapter's folder and the assembler is taken from HEAD, my first round laid (each text exactly once), the accepted movement (git apply, which refuses what does not fit), my second round over it, assembled there; final/<key>.diff is what goes in"""
import sys, os, subprocess, shutil, runpy, hashlib, io, tarfile
H = os.path.dirname(os.path.abspath(__file__)); R = '/home/user/Encounters'; S = os.path.abspath(H + '/../../..')
V = {'e5c4': 'v32.0', 'e5c3': 'v31.0', 'e5c2': 'v30.0', 'e5c1': 'v29.0', 'e4c5': 'v28.0', 'e4c4': 'v27.0', 'e4c3': 'v26.0'}
PLAN = {      # first round, the movement accepted, second round
 'e5c4': (['e5c4-view'], None, []),
 'e5c3': (['e5c3-lift', 'e5c3-number', 'e5c3-two'], 'e5c3-move.diff', ['e5c3-nose', 'e5c3-steel', 'e5c3-panel', 'e5c3-keys', 'e5c3-name', 'e5c3-fold', 'e5c3-gold']),
 'e5c2': ([], 'e5c2-both.diff', ['e5c2-bubble']),      # (both: my first cut e5c2-face and the movement together)
 'e5c1': (['e5c1-packet'], 'e5c1-move.diff', ['e5c1-plate', 'e5c1-glass', 'e5c1-floor']),
 'e4c5': (['e4c5-bag', 'e4c5-room', 'e4c5-shop', 'e4c5-neck'], None, []),
 'e4c4': (['e4c4-bodies', 'e4c4-light', 'e4c4-walls', 'e4c4-four'], None, []),
 'e4c3': (['e4c3-hand', 'e4c3-lean', 'e4c3-petal'], None, []),
 'e4c1': (['e4c1-roof', 'e4c1-wheel'], None, [])}
OVER = {'e5c1': '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/out/e5c1-over-planb.diff'}      # (E5-MOVE's second round, cut over this chapter as it stands here)
LINKS = []      # (what the assembler asks for and does not write to: since build 239 it makes a chapter's table of seams again from the bodies' own files)
AFTER = {'e5c1': ['e5c1-after']}
sh = lambda *a, **k: subprocess.run(a, capture_output=True, text=True, **k)
def src(k): return f'src/chapters/{k[:2]}/{k}.js'
def take(key, to):
    shutil.rmtree(to, ignore_errors=True); os.makedirs(to); want = ['tools/assemble.py', 'tools/chapterparts.py', src(key)] + ([f'masters/{V[key]}'] if key in V else [f'masters/up/{key}'])
    names = [n for n in sh('git', '-C', R, 'ls-tree', '-r', '--name-only', 'HEAD', *want).stdout.split('\n') if n and (not n.startswith('masters/') or n.endswith(('.py', '.js', '.json', '.txt', '.md')))]
    b = subprocess.run(['git', '-C', R, 'archive', 'HEAD', *names], capture_output=True, check=True).stdout; tarfile.open(fileobj=io.BytesIO(b)).extractall(to, filter='data')
    LINKS.clear(); LINKS.extend(['node_modules', 'assets', 'build.py'] + ['tools/' + n for n in os.listdir(R + '/tools') if not os.path.exists(f'{to}/tools/{n}')]); [os.symlink(f'{R}/{n}', f'{to}/{n}') for n in LINKS]      # (the tests an assembled chapter must pass; the assembler itself is a copy of its own: it writes beside itself)
def lay(key, ids, t):
    for i in ids:
        M = runpy.run_path(f'{H}/edits/{i}.py'); assert M['KEY'] == key
        for n, (f, a, b) in enumerate(M['E']):
            if f == '@edits': p = None; L = [q for q in (f'{t}/masters/{V[key]}/chapter.json', f'{t}/masters/{V[key]}/assemble.py') if os.path.exists(q)]; sys.exit(f'{i} edit {n + 1} is on what the assembler edits itself: by hand')
            p = f'{t}/masters/{V[key]}/parts/{f}' if key in V else f'{t}/{src(key)}'; s = open(p, encoding='utf-8').read(); c = s.count(a)
            if c != 1: sys.exit(f'{i} edit {n + 1} in {f}: its anchor stands {c} times: {a[:110]!r}')
            open(p, 'w', encoding='utf-8').write(s.replace(a, b))
def one(key):
    A, B = f'{H}/fin/a', f'{H}/fin/b'; take(key, A); take(key, B); first, move, then = PLAN[key]; G = ['git', '-C', B, '-c', 'user.name=x', '-c', 'user.email=x@x']; [subprocess.run(G + q, capture_output=True) for q in (['init', '-q'], ['add', '-A', '--', 'masters', 'src'], ['commit', '-q', '-m', 'as it is'])]; lay(key, first, B)      # (a chapter whose parts hold something set aside is put together against what git says they made before)
    if move:
        r = sh('git', 'apply', '--include=masters/*', '--include=src/*', next(p for p in (f'{S}/accepted/{move}', f'{S}/accepted/old/{move}') if os.path.exists(p)), cwd=B, env={**os.environ, 'GIT_CEILING_DIRECTORIES': os.path.dirname(B)})
        if r.returncode: sys.exit(key + ': the movement does not lay: ' + r.stderr[:800])
    lay(key, then, B); f = f'{B}/{src(key)}'
    if key in OVER:
        r = sh('git', 'apply', '--include=masters/*/parts/*', OVER[key], cwd=B, env={**os.environ, 'GIT_CEILING_DIRECTORIES': os.path.dirname(B)})
        if r.returncode: sys.exit(key + ': what lies over it does not lay: ' + r.stderr[:800])
    lay(key, AFTER.get(key, []), B)
    if key in V:
        r = sh('python3', '-I', 'tools/assemble.py', '--chapter', key, cwd=B)
        if r.returncode: sys.exit(key + ' assemble: ' + (r.stdout + r.stderr)[-1500:])
    if key not in V:      # (a chapter kept in parts since 24 Dec: the change made in its file is carried into them, and the file put together from them again)
        r = sh('python3', '-I', 'tools/assemble.py', '--touched', cwd=B, input=src(key) + '\n')
        if r.returncode: sys.exit(key + ' carried: ' + (r.stdout + r.stderr)[-1500:])
    r = sh('node', '--check', f)
    if r.returncode: sys.exit('node --check: ' + r.stderr[-600:])
    os.makedirs(H + '/final', exist_ok=True); [os.unlink(f'{q}/{z}') for q in (A, B) for z in LINKS]; shutil.rmtree(B + '/.git'); d = sh('git', 'diff', '--no-index', '--no-prefix', 'a', 'b', cwd=H + '/fin').stdout
    open(f'{H}/final/{key}.diff', 'w', encoding='utf-8').write(d); shutil.copy(f, f'{H}/final/{key}.js'); s = lambda p: hashlib.sha1(open(p, 'rb').read()).hexdigest()[:12]; L = d.splitlines()
    print(f"{key}  as it is {s(A + '/' + src(key))}  mended {s(f)}  · {[l[6:] for l in L if l.startswith('+++ b/')]} · {sum(l[:1] == '+' and l[:3] != '+++' for l in L)} lines in, {sum(l[:1] == '-' and l[:3] != '---' for l in L)} out")
for k in sys.argv[1:] or PLAN: one(k)
