# land.py : hold-skin.diff (the seven chapters) + the engine's reading, its test and the probe, over the newest commit -> out/land.diff, and t/landbase.diff (the probe alone). python3 -I land.py
import os, re, shutil, subprocess
D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/'; R = '/home/user/Encounters'; W = D + 'wl/'
def cut(scripts, adds):
    shutil.rmtree(W, ignore_errors=True); show = lambda p: subprocess.run(['git', '-C', R, 'show', 'HEAD:' + p], capture_output=True)
    def put(side, p, data): os.makedirs(os.path.dirname(W + side + '/' + p) or '.', exist_ok=True); open(W + side + '/' + p, 'wb').write(data)
    os.makedirs(W + 'a'); os.makedirs(W + 'b')
    if scripts:
        for p in ('src/main.js', 'fixturetest.mjs'): o = show(p).stdout; put('a', p, o); put('b', p, o)
        for t in scripts: r = subprocess.run(['python3', '-I', D + t, W + 'b/'], capture_output=True, text=True); assert r.returncode == 0, r.stderr[-600:]
    for d, _, F in os.walk(D + adds):
        for f in F:
            q = os.path.relpath(os.path.join(d, f), D + adds); put('b', q, open(os.path.join(d, f), 'rb').read()); r = show(q)
            if r.returncode == 0: put('a', q, r.stdout)
    r = subprocess.run(['git', 'diff', '--no-index', '--no-color', '--src-prefix=a/', '--dst-prefix=b/', 'a', 'b'], capture_output=True, text=True, cwd=W).stdout
    r = re.sub(r'^diff --git a/(?:a|b)/(\S+) b/(?:a|b)/(\S+)', r'diff --git a/\1 b/\2', r, flags=re.M); r = re.sub(r'^--- a/a/', r'--- a/', r, flags=re.M); r = re.sub(r'^\+\+\+ b/b/', r'+++ b/', r, flags=re.M); shutil.rmtree(W); return r
h = open(D + 'hold-skin.diff', encoding='utf-8', errors='surrogateescape').read()
for out, t in (('out/land.diff', h + cut(['skinengine.py', 'skintest.py'], 'add3')), ('t/landbase.diff', cut([], 'add3'))):
    open(D + out, 'w', encoding='utf-8', errors='surrogateescape').write(t); print(out, len(t), subprocess.run(['git', '-C', R, 'apply', '--check', D + out], capture_output=True, text=True).stderr[:300] or 'LAYS'); print(' '.join(re.findall(r'^\+\+\+ b/(\S+)', t, re.M)))
