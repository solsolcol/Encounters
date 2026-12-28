import sys,re
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('tools/filmcheck/page.js',[
 ("const r = f0(), X = r[0], F = X.frame, E = X.end; X.frame =","const r = f0(), X = r[0], F = X.frame, E = X.end; if (X.himSeen) return r; X.himSeen = true;      /* (a chapter may keep its films: one read a second time is still walked through once a step) */ X.frame ="),
])
ed('src/people/him.mjs',[
 ("  function hide() { if (!shown) return;","  /* (as he was laid already for this moment: a second picture of it) */\n  function again() { const P = K.P(); if (!film || !S || !P || P.ready === false) return false; P.hidden = false; P.group.visible = true; shown = true; return true; }\n  function hide() { if (!shown) return;"),
 ("go, show, hide, get shown()","go, show, again, hide, get shown()"),
])
ed('src/people/himself.mjs',[
 ("  function filmHim(show, t) { if (!show) {","  /* (`laid`: asked for a second time in one moment, by another picture of it, he is as he was for the first. Nothing of him is laid twice, his eyes least of all: worked out twice in one moment, on a head a breath aside of where it was, they ran away to one side and stayed there) */\n  let laid = false;\n  function filmHim(show, t) { if (!show) {"),
 ("if (!film || !HIM.show(film.t)) return; torch(true);","if (film && laid && HIM.again()) { torch(true); drawn(); return; } if (!film || !HIM.show(film.t)) return; laid = true; torch(true);"),
 ("X.frame = function (t) { const r = f0.call(this, t);","X.frame = function (t) { laid = false; const r = f0.call(this, t);"),
])
