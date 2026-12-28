# after2.py <a tree's root> : the seam's row in docs/SEAMS.md, its proof in fixturetest.mjs
import sys, os, subprocess
T = sys.argv[1].rstrip('/') + '/'; R = os.path.dirname(os.path.abspath(__file__)) + '/'
p = T + 'docs/SEAMS.md'; s = open(p, encoding='utf-8').read(); row = open(R + 'light_row.md', encoding='utf-8').read().rstrip('\n') + '\n'; a = '| `ctx.lib.people('
if s.count(a) != 1: sys.exit('after2: SEAMS %d' % s.count(a))
i = s.index(a); j = s.index('\n', i) + 1; open(p, 'w', encoding='utf-8').write(s[:j] + row + s[j:])
subprocess.run([sys.executable, '-I', R + 'light_fixture.py', T + 'fixturetest.mjs'], check=True)
