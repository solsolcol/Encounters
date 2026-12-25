# ed63.py: a take that is played backwards does not begin again at every picture (the medium sat down by leaps): only one whose moment leaps
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a="(w > 0.3 && t < (V.T[n] ?? t) - 0.02)"; assert s.count(a)==1
s=s.replace(a,"(w > 0.3 && Math.abs(t - (V.T[n] ?? t)) > Math.max(0.12, 3.5 * d))")
open(p,'w',encoding='utf-8').write(s); print('ed63')
