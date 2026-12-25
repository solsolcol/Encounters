# m5.py : Mr Koh comes into his doorway as the leaf passes him
R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/t3/masters/v28.0/'; F={}
def rep(f,a,b,n=1):
    s=F.get(f) or open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:110]); F[f]=s.replace(a,b)
Y='parts/c_yfilm.js'; Z='parts/z_tail.js'
rep(Y,"          if (t < T.walk) { put(P, A.kohDoor[0], A.kohDoor[1], Math.PI); fmRest(P, 'koh', t); }","          if (t < T.walk - 0.75) { put(P, A.kohDoor[0], A.kohDoor[1], Math.PI); fmRest(P, 'koh', t); }")
rep(Y,"fmWalk(P, t, T.walk, [A.kohDoor, [-8.48, -5.35], [-8.5, -6.0], [-8.4, -9.5], A.kohGate], 1.3, restOf5('koh', t), Math.PI + 0.2, { ry0: Math.PI });      // (v35.0: he stands clear of the leaf as it comes in, at its handle's side: it swung through him)","fmWalk(P, t, T.walk - 0.75, [A.kohDoor, [-8.48, -5.35], [-8.5, -6.0], [-8.4, -9.5], A.kohGate], 1.18, restOf5('koh', t), Math.PI + 0.2, { ry0: Math.PI });      // (v35.0: he stands at the leaf's handle side as it comes in, where it swung through him, and comes into the doorway as it passes him: three quarters of a second sooner and a little slower, so he is as near the gate at the cut as he was)")
rep(Z,"    sfx(T.walk + 0.4, 'u5step1', 0.18);","    sfx(T.walk - 0.2, 'u5step2', 0.16); sfx(T.walk + 0.4, 'u5step1', 0.18);")
for f,s in F.items(): open(R+f,'w',encoding='utf-8').write(s)
print('m5 laid')
