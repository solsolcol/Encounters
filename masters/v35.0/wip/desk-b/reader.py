# reader.py : THE FILES READ BESIDE THE PAGE as a parcel over the project's newest commit -> out/reader.diff. python3 -I reader.py
import os, re, shutil, subprocess
D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/'; R = '/home/user/Encounters'; W = D + 'wr/'
shutil.rmtree(W, ignore_errors=True)
show = lambda p: subprocess.run(['git', '-C', R, 'show', 'HEAD:' + p], capture_output=True)
def put(side, p, data): os.makedirs(os.path.dirname(W + side + '/' + p), exist_ok=True); open(W + side + '/' + p, 'wb').write(data)
MORE = os.environ.get('WITH', '').split()
for p in ('src/main.js', 'fixturetest.mjs', 'docs/WORKFLOW.md') + (('tools/patchthree.mjs',) if MORE else ()): o = show(p).stdout; put('a', p, o); put('b', p, o)
for t in ['aside.py', 'asidetest.py'] + MORE: r = subprocess.run(['python3', '-I', D + t, W + 'b/'], capture_output=True, text=True); assert r.returncode == 0, r.stderr[-600:]
p = W + 'b/docs/WORKFLOW.md'; s = open(p, encoding='utf-8').read(); a = "By function: `tools/probes/loadprof.mjs` (`WHOLE=1`) |"; assert s.count(a) == 1
s = s.replace(a, "WHERE IT GOES: by function `FROM=<the chapter before> CH=... WHOLE=1 node tools/probes/loadprof.mjs`; as a tree, what asked for what: the same with `RAW=<file.gz>`, then `node tools/probes/loadtree.mjs <file.gz>` (a build with names: tools/build.mjs, `--minify` made `--minify-syntax`, `--minify-whitespace`); and what it calls \"(program)\", THE BROWSER'S OWN WORK, by its own record: `tools/probes/loadtrace.mjs` (25 Dec 2026: a quarter of every wait was the files' pieces handed to the page's one thread, which no list of functions could show) |"); open(p, 'w', encoding='utf-8').write(s)
NAMES = os.environ.get('NAMES')
if NAMES: o = show('tools/build.mjs').stdout; put('a', 'tools/build.mjs', o); n = o.replace(b"'--minify',", b"'--minify-syntax', '--minify-whitespace',"); assert n != o; put('b', 'tools/build.mjs', n)
for d, _, F in os.walk(D + 'add2'):
    for f in F:
        q = os.path.relpath(os.path.join(d, f), D + 'add2'); put('b', q, open(os.path.join(d, f), 'rb').read()); r = show(q)
        if r.returncode == 0: put('a', q, r.stdout)
r = subprocess.run(['git', 'diff', '--no-index', '--no-color', '--src-prefix=a/', '--dst-prefix=b/', 'a', 'b'], capture_output=True, text=True, cwd=W).stdout
r = re.sub(r'^diff --git a/(?:a|b)/(\S+) b/(?:a|b)/(\S+)', r'diff --git a/\1 b/\2', r, flags=re.M); r = re.sub(r'^--- a/a/', r'--- a/', r, flags=re.M); r = re.sub(r'^\+\+\+ b/b/', r'+++ b/', r, flags=re.M)
OUT = D + (os.environ.get('OUT') or ('t/names.diff' if NAMES else 'out/reader.diff')); open(OUT, 'w', encoding='utf-8').write(r); shutil.rmtree(W)
print(subprocess.run(['git', '-C', R, 'apply', '--check', OUT], capture_output=True, text=True).stderr[:400] or 'LAYS', len(r)); print(' '.join(re.findall(r'^\+\+\+ b/(\S+)', r, re.M)))
