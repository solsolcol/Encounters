# opening.py : ONE parcel over the project's newest commit: the files read beside the page (aside.py), a person's landing in fewer steps (skin.py's seven chapters in hold-skin.diff, skinengine.py), the water's light of e3c4 (older5.py), their tests and probes -> out/opening.diff
#   python3 -I opening.py            (first: env FULL=1 HELD=1 python3 -I partb.py skin py:<D>/skin.py)
import os, re, shutil, subprocess, sys
D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/'; R = '/home/user/Encounters'; W = D + 'wo/'
shutil.rmtree(W, ignore_errors=True); os.makedirs(W + 'a'); os.makedirs(W + 'b')
show = lambda p: subprocess.run(['git', '-C', R, 'show', 'HEAD:' + p], capture_output=True)
def put(side, p, data): os.makedirs(os.path.dirname(W + side + '/' + p) or W + side, exist_ok=True); open(W + side + '/' + p, 'wb').write(data)
for p in ('src/main.js', 'fixturetest.mjs', 'csptest.mjs', 'docs/WORKFLOW.md', 'src/chapters/e3/e3c4.js', 'src/chapters/e3/e3c5.js', 'masters/up/e3c4/parts/world_paint_tray.js', 'masters/up/e3c5/parts/world_paint.js'): o = show(p).stdout; assert o, p; put('a', p, o); put('b', p, o)
for t in ('aside.py', 'asidetest.py', 'strictpage.py', 'skinengine.py', 'skintest.py', 'older5.py'):
    r = subprocess.run(['python3', '-I', D + t, W + 'b/'], capture_output=True, text=True); assert r.returncode == 0, (t, r.stderr[-700:]); print(t, r.stdout.strip()[-120:])
p = W + 'b/docs/WORKFLOW.md'; s = open(p, encoding='utf-8').read(); a = "By function: `tools/probes/loadprof.mjs` (`WHOLE=1`) |"; assert s.count(a) == 1
s = s.replace(a, "WHERE IT GOES: by function `FROM=<the chapter before> CH=... WHOLE=1 node tools/probes/loadprof.mjs`; as a tree, what asked for what: the same with `RAW=<file.gz>`, then `node tools/probes/loadtree.mjs <file.gz>` (a build with names: tools/build.mjs, `--minify` made `--minify-syntax`, `--minify-whitespace`); and what it calls \"(program)\", THE BROWSER'S OWN WORK, by its own record: `tools/probes/loadtrace.mjs` (25 Dec 2026: a quarter of every wait was the files' pieces handed to the page's one thread, which no list of functions could show) |"); open(p, 'w', encoding='utf-8').write(s)
for A in ('add2', 'add3'):
    for d, _, F in os.walk(D + A):
        for f in F:
            q = os.path.relpath(os.path.join(d, f), D + A); put('b', q, open(os.path.join(d, f), 'rb').read()); r = show(q)
            if r.returncode == 0: put('a', q, r.stdout)
r = subprocess.run(['git', 'diff', '--no-index', '--no-color', '--src-prefix=a/', '--dst-prefix=b/', 'a', 'b'], capture_output=True, text=True, cwd=W).stdout
r = re.sub(r'^diff --git a/(?:a|b)/(\S+) b/(?:a|b)/(\S+)', r'diff --git a/\1 b/\2', r, flags=re.M); r = re.sub(r'^--- a/a/', r'--- a/', r, flags=re.M); r = re.sub(r'^\+\+\+ b/b/', r'+++ b/', r, flags=re.M); shutil.rmtree(W)
h = open(D + 'hold-skin.diff', encoding='utf-8', errors='surrogateescape').read(); t = h + r; OUT = D + 'out/opening.diff'; open(OUT, 'w', encoding='utf-8', errors='surrogateescape').write(t)
print(len(t), subprocess.run(['git', '-C', R, 'apply', '--check', OUT], capture_output=True, text=True).stderr[:400] or 'LAYS'); print(' '.join(re.findall(r'^\+\+\+ b/(\S+)', t, re.M)))
