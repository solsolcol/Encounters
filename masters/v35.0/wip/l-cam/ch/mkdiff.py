# mkdiff.py <chapter> : <ch>/before.diff (the tip -> the mover's newest cut, with the order mend) and <ch>/after.diff (the same and mine), and <ch>/mine.diff (mine alone, over them)
import sys, subprocess, difflib, os, re
ch = sys.argv[1]; L = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/ch/' + ch + '/'; V = {'e5c4': 'v32.0', 'e5c3': 'v31.0'}[ch]; REF = 'origin/claude/vigilant-maxwell-frsy11'
def show(p): return subprocess.run(['git', 'show', REF + ':' + p], capture_output=True, text=True, cwd='/home/user/Encounters', check=True).stdout
def one(path, a, b):
    if a == b: return ''
    o = ''.join(difflib.unified_diff(a.splitlines(True), b.splitlines(True), 'a/' + path, 'b/' + path)); assert '\\ No newline' not in o
    o2 = [];
    for l in o.splitlines(True): o2.append(l if l.endswith('\n') else l + '\n\\ No newline at end of file\n')
    return 'diff --git a/%s b/%s\n' % (path, path) + ''.join(o2)
rd = lambda f: open(f, encoding='utf-8').read(); before, after, mine = [], [], []
for f in sorted(os.listdir(L + 'base')):
    p = 'masters/%s/parts/%s' % (V, f)
    try: t = show(p)
    except subprocess.CalledProcessError: t = ''
    b, m = rd(L + 'base/' + f), rd(L + 'parts/' + f); before.append(one(p, t, b)); after.append(one(p, t, m)); mine.append(one(p, b, m))
if os.path.exists(L + 'edits.py'):      # rows for the old assembler's EDITS (PLAN-B's order mend)
    ns = {}; exec(rd(L + 'edits.py'), ns); p = 'masters/%s/assemble.py' % V; t = show(p); a = 'EDITS = [\n'; assert t.count(a) == 1
    n = t.replace(a, a + ''.join('    (%r,\n     %r),\n' % (x, y) for q, x, y in ns['E'] if q == '@edits')); before.append(one(p, t, n)); after.append(one(p, t, n))
    if 'MessageChannel' in n: t = show('tools/probes/undefscan.mjs'); b = ' queueMicrotask BigInt'; assert t.count(b) == 1; u = one('tools/probes/undefscan.mjs', t, t.replace(b, b + (' MessageChannel' if 'MessageChannel' not in t else ''))); before.append(u); after.append(u)      # (PLAN-B's order mend reads it: the build's scan does not know the name yet)
# the camera's own mends (src/films, tools/lens), where they are not in the tip yet
W = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/t2/'; mends = [one('src/main.js', show('src/main.js'), rd(W + 'src/main.js'))] + [one('src/films/' + f, show('src/films/' + f), rd(W + 'src/films/' + f)) for f in ('hand.mjs', 'looks.mjs', 'heads.mjs', 'over.mjs')]; after += mends
O = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/out/tools/lens/'; mends = mends + [one('fixturetest.mjs', show('fixturetest.mjs'), rd(W + 'fixturetest.mjs')), one('docs/SEAMS.md', show('docs/SEAMS.md'), rd(W + 'docs-SEAMS.md')), one('tools/lens/README.md', show('tools/lens/README.md'), rd(W + 'lens-README.md'))] + [one('tools/lens/' + f, show('tools/lens/' + f), rd(O + f)) for f in ('walk.mjs', 'hides.py')]
if subprocess.run(['git', 'cat-file', '-e', REF + ':tools/lens/closes.py'], cwd='/home/user/Encounters', capture_output=True).returncode: t = rd(O + 'closes.py'); mends.append('diff --git a/tools/lens/closes.py b/tools/lens/closes.py\nnew file mode 100644\n' + ''.join(difflib.unified_diff([], t.splitlines(True), '/dev/null', 'b/tools/lens/closes.py')))
for n, D in (('before', before), ('after', after), ('mine', mine), ('mends', mends)): open(L + n + '.diff', 'w', encoding='utf-8').write(''.join(D)); print(n, sum(1 for d in D if d), 'files', sum(map(len, D)), 'bytes')
