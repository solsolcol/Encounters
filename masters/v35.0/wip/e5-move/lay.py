# m3.py: e5c3's mends, each an exact string found once (v14.1), laid on the parts as they stand at HEAD
import sys, subprocess
T = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/'
def lay(path, pairs, back=True):
    if back: subprocess.run(['git', 'checkout', '-q', '--', path], cwd=T, check=True)
    s = open(T + path, encoding='utf-8').read()
    for a, b in pairs:
        n = s.count(a)
        if n != 1: sys.exit('%s: found %d times: %r' % (path, n, a[:110]))
        s = s.replace(a, b)
    open(T + path, 'w', encoding='utf-8').write(s)

