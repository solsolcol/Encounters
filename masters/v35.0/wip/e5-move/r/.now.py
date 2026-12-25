import sys, os; W=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,W); from people2 import PAIRS2, FRAME
# p2.py : e4c2: Pong's turn at the shutter, her turn from the counter, five looks that began before their branch or had too little time, his own walk out behind them
R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/t3/masters/v25.0/'; F={}
def rep(f,a,b,n=1):
    s=F.get(f) or open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:110]); F[f]=s.replace(a,b)
B='parts/b_build4.js'; A='assemble.py'
# he turns 140 degrees to the shutter in nine tenths of a second, then waits a second and a half
rep(B,"P.group.rotation.y = r0 + angTo(r0, r1) * ezk(t, t0 + 0.1, t0 + 1.0); }","P.group.rotation.y = r0 + angTo(r0, r1) * ezk(t, t0 + 0.1, t0 + 1.85); }   // (v35.0: 140 degrees in nine tenths of a second, then he stood a second and a half: he takes the time a man takes)")
# her turn (p1's) a little longer, her weight off the counter while she turns
rep(B,"function womanGoes(t, t0, secs = 1.4, v = 1.15) {","function womanGoes(t, t0, secs = 1.65, v = 1.15) {")
rep(B,"      const A = walkPace(P, W_OUT, t, t0 + secs * 0.62, v);\n","      const A = walkPace(P, W_OUT, t, t0 + secs * 0.62, v);\n      const off = 0.035 * ezk(t, t0 - 0.3, t0 + 0.2) * (1 - ezk(t, t0 + secs * 0.62, t0 + secs + 0.6)); P.group.position.x += off; P.group.position.z += off;      // (her hand clears the counter's edge as it comes round)\n")
# the opening: down to the piece and back up to her
rep(B,"(1 - smo(sgk(t, O.q2o2b - 0.25, O.q2o2b + 0.75)))","(1 - smo(sgk(t, O.q2o2b - 0.3, O.q2o2b + 0.95)))")
# the call: from his altar round and down to the phone (a hundred degrees and more), and to the shutter's lit edge
rep(B,"const back = smo(sgk(t, C.q2c2 - 0.5, C.q2c2 + 0.9))","const back = smo(sgk(t, C.q2c2 - 0.8, C.q2c2 + 1.3))")
rep(B,"else if (t < C.q2c2 - 0.5) at = aimTurn(eye, door, altar,","else if (t < C.q2c2 - 0.8) at = aimTurn(eye, door, altar,")
rep(B,"at = aimTurn(eye, altar, ph, smo(sgk(t, C.q2c2 - 0.5, C.q2c2 + 1.2)), 1);","at = roundTo(ph);")
rep(B,"smo(sgk(t, C.offer + 6.0, C.q2c2 - 0.5)) * (1 - smo(sgk(t, C.q2c2 - 0.5, C.q2c2 + 1.2)))","smo(sgk(t, C.offer + 6.0, C.q2c2 - 0.8)) * (1 - smo(sgk(t, C.q2c2 - 0.8, C.q2c2 + 1.4)))")
rep(B,"at = aimEase(eye, door, UNDER, smo(sgk(t, C.q2c3 - 0.2, C.q2c3 + 1.2)));","at = aimEase(eye, door, UNDER, smo(sgk(t, C.q2c3, C.q2c3 + 1.5)));")
rep(B,"        fLens(lp(fl, Fp.fl, w)); camAt(eye, aimEase(eye, at, Fp.at, w));","        /* (v35.0) while his look comes round from the altar it comes round to the fitted phone itself: the pan and the ease onto the fit, one on the other, crossed the last sixty degrees in half a second */\n        const round = t >= C.q2c2 - 0.8 && t < C.q2c2 + 1.85;\n        fLens(lp(fl, Fp.fl, w)); camAt(eye, round ? roundTo(lp3(ph, Fp.at, w)) : aimEase(eye, at, Fp.at, w));")
rep(B,"      let at;\n      if (t < C.offer) at = aimEase(eye, ph, door,","      /* (v35.0) FROM HIS ALTAR ROUND AND DOWN TO THE PHONE, from Pong's last word: more than a hundred degrees over two seconds and a half (it was one and seven tenths), his eyes down first, so they pass over his counter and not over the bare wall */\n      const roundTo = (b) => { const a = aimTurn(eye, altar, b, smo(sgk(t, C.q2c2 - 0.8, C.q2c2 + 1.85)), 1), d = aimTurn(eye, altar, b, smo(sgk(t, C.q2c2 - 0.8, C.q2c2 + 1.2)), 1), hx = a[0] - eye[0], hz = a[2] - eye[2], n = Math.hypot(hx, hz) || 1, y = d[1] - eye[1], r = Math.sqrt(Math.max(0.01, 100 - y * y)); return [eye[0] + hx / n * r, d[1], eye[2] + hz / n * r]; };\n      let at;\n      if (t < C.offer) at = aimEase(eye, ph, door,")
rep(B,*FRAME)
# the visit: to Pong, and back to the master: each look begins where the last one ended, on its own first picture
rep(B,"        if (t < V.intro) { const both = lp3(bP, bL, 0.62), kL = smo(sgk(t, 1.8, 4.6)), kH = smo(sgk(t, tLin - 0.6, tLin + 0.8));\n          const hL = headOf(L, bL).slice(); hL[1] = Math.max(bL[1], hL[1] - 0.15);\n","        const hL = headOf(L, bL).slice(); hL[1] = Math.max(bL[1], hL[1] - 0.15);\n        if (t < V.intro) { const both = lp3(bP, bL, 0.62), kL = smo(sgk(t, 1.8, 4.6)), kH = smo(sgk(t, tLin - 0.6, tLin + 0.8));\n")
rep(B,"at = aimEase(V_EYE, headOf(L, [0, 1.5, -0.35]), PG_LOOK, smo(sgk(t, V.intro - 0.2, V.intro + 0.9)));","at = aimEase(V_EYE, hL, PG_LOOK, smo(sgk(t, V.intro, V.intro + 1.15)));      // (v35.0: it began a fifth of a second before its own branch, from another point: a jump of two degrees)")
rep(B,"at = aimEase(V_EYE, PG_LOOK, faceOf(L, [0, 1.55, -0.35]), smo(sgk(t, V.turn - 0.1, V.turn + 1.0)));","at = aimEase(V_EYE, PG_LOOK, faceOf(L, [0, 1.55, -0.35]), smo(sgk(t, V.turn, V.turn + 1.15)));")
# the examination: his eyes drop at his own "Yes", and come back up
rep(B,"smo(sgk(t, X.q2e3 - 0.1, X.q2e3 + 0.3)) * (1 - smo(sgk(t, X.lc2e5 - 0.3, X.lc2e5 + 0.3)))","smo(sgk(t, X.q2e3 - 0.2, X.q2e3 + 0.6)) * (1 - smo(sgk(t, X.lc2e5 - 0.35, X.lc2e5 + 0.45)))")
# the fourth ending's morning: down to the piece on the glass, and up from it
rep(B,"smo(sgk(t, T.q2D2 - 0.35, T.q2D2 + 1.0)) * (1 - smo(sgk(t, T.last - 0.3, T.last + 1.2)))","smo(sgk(t, T.q2D2 - 0.4, T.q2D2 + 1.15)) * (1 - smo(sgk(t, T.last - 0.3, T.last + 1.55)))")
# his own steps behind them: at a stroll his head rode no step at all
s=open(R+A,encoding='utf-8').read(); i=s.index('\n]\n', s.index('EDITS = ['))
q=lambda t: "r'''"+t+"'''" if "'''" not in t and not t.endswith("'") else repr(t)
P2=PAIRS2+[("P.neck = neck; P.lookW = 1;","P.neck = neck; P.lookHold = true;")]
s=s[:i]+"\n    # (v35.0) A LOOK GOES FROM ONE THING TO THE NEXT, as chapter 1's now does\n"+''.join("    (%s,\n     %s),\n"%(q(a),q(b)) for a,b in P2).rstrip('\n')+s[i:]; i=s.index('\n]\n', s.index('EDITS = ['))
F[A]=s[:i]+"\n    # (v35.0) his own eyes ride his steps at a stroll too (at 0.8 metres a second they rose by half a centimetre: a glide)\n    (\"ground(a[0], a[1]) + 1.62 + 0.012 * k * (1 - Math.cos(ph)) / 2\",\n     \"ground(a[0], a[1]) + 1.62 + 0.012 * k * (2 - k) * (1 - Math.cos(ph)) / 2\"),"+s[i:]
for f,s in F.items(): open(R+f,'w',encoding='utf-8').write(s)
print('p2 laid')
