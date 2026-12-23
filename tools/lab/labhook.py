# the chapter for a lab: as assembled, with a door into its own closure (window.__labEval), so a film's code can be changed live
import sys
import os
s=open(os.environ.get('ENC_CHSRC') or '/home/user/Encounters/src/chapters/e5/e5c5.js',encoding='utf-8').read(); a="FILMSAPI.end = wrap(FILMSAPI.end, 'end'); }"
assert s.count(a)==1
s=s.replace(a, a+"\n    window.__labEval = (src) => eval(src);\n"); b="const r = f0.call(X, t);"; assert s.count(b)==1
s=s.replace("X.frame = (t) => { const r = f0.call(X, t);","F1.curFilm = X; X.frame = (t) => { const r = f0.call(X, t);"); open(sys.argv[1],'w',encoding='utf-8').write(s)
