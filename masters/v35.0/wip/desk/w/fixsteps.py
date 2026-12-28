import sys
p=sys.argv[1]; s=open(p,encoding='utf8').read()
a="if (C && C.busy === undefined) { save(X); X.did = true; try { stepsItself(THREE, X, n); } finally { give(X); } } return !!C && C.busy; };"
assert s.count(a)==1,s.count(a)
b="if (C && C.busy === undefined) { X.did = true; if (X.saved) stepsItself(THREE, X, n); /* (asked while a picture is being laid: what is kept then is the chapter's own body, given back when the picture is drawn. Kept anew here, the laid one took its place, and a man who had just stopped walking was left as he was drawn, 6 cm off: the engine's test, takenOff, 28 Dec 2026) */ else { save(X); X.did = true; try { stepsItself(THREE, X, n); } finally { give(X); } } } return !!C && C.busy; };"
s=s.replace(a,b); open(p,'w',encoding='utf8').write(s); print('laid')
