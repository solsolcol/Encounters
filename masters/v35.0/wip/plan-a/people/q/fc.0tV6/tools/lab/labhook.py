# the chapter for a lab: as assembled, with a door into its own closure (window.__labEval), so a film's code can be changed live
import sys
import os
s=open(os.environ.get('ENC_CHSRC') or '/home/user/Encounters/src/chapters/e5/e5c5.js',encoding='utf-8').read(); n="/* FILMS-DOOR */"; a="FILMSAPI.end = wrap(FILMSAPI.end, 'end'); }"      # (the same two doors as tools/lab/door.mjs: the named mark, or where a chapter up to build 173 wrapped its films)
if s.count(n)==1: s=s.replace(n,n+"\n    window.__labEval = (src) => eval(src);\n")
else:
    assert s.count(a)==1; s=s.replace(a,a+"\n    window.__labEval = (src) => eval(src);\n"); b="X.frame = (t) => { const r = f0.call(X, t);"; assert s.count(b)==1; s=s.replace(b,"F1.curFilm = X; "+b)
open(sys.argv[1],'w',encoding='utf-8').write(s)
