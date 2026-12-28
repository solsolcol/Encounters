# longframe.py <folder that holds parts/> : a phone's one long frame: the lens that follows a head goes where it was going, never past it (25 Dec 2026, the last look)
import sys
p = sys.argv[1] + '/parts/c_yfilm.js'; s = open(p, encoding='utf-8').read(); a = "const v = (l[i] - F.m[i] - F.d[i]) / 0.11;"
assert s.count(a) == 1, s.count(a)
open(p, 'w', encoding='utf-8').write(s.replace(a, "const v = (l[i] - F.m[i] - F.d[i]) / Math.max(0.11, dt);")); print('laid: a long frame')
