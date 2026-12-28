# p9.py: e4c4: the judge's two: he rises inside the picture (ending D), his look leaves Ravi as he arrives and the thing has its hold on her as it comes back; the held takes go on over the joints film > play > ending
R='/tmp/claude-0/s/917798009212/scratchpad/ag/move/tree/masters/v27.0/parts/'; F={}
def rep(f,a,b,n=1):
    s=F.get(f) or open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:120]); F[f]=s.replace(a,b)
C='c_ufilm.js'; Z='z_tail.js'
# 1. the trance: back to her as he arrives
rep(Z,"rv: 12.8, back: 15.4, end: 17.8 };      // (v35.0: he shouts and then he runs, so the turn of the head to him has a reason and is there before he is half way)",
      "rv: 12.8, back: 14.9, end: 17.8 };      // (v35.0: he shouts and then he runs, so the turn of the head to him has a reason and is there before he is half way; and he is left as he arrives, a step from her: his eyes go back to her with her son's)")
rep(C,"          { t: TR.back + 0.1, name: 'ravi', eye: S_EYE, at: [R1.x, 1.32, R1.z], fp: 60, fd: 56 },\n          { t: TR.back + 1.45, name: 'end', eye: S_EYE, at: END_AIM, fp: 64, fd: 58, turn: true },\n",
      "          { t: TR.back + 1.45, name: 'end', eye: S_EYE, at: END_AIM, fp: 64, fd: 58, turn: true },\n")
rep(C,"pose(P, 'cry', Math.max(0, heldAt(t - TR.cry, 3.6, 3.6, 4.2, 2.6, 2.4)), false, 'claw', 1 - smo(c01((t - TR.cry + 0.15) / 0.3)), (t - TR.claw) * 0.9); });",
      "pose(P, 'cry', Math.max(0, heldAt(t - TR.cry, 4.2, 4.2, 5.0, 3.6, 2.4)), false, 'claw', 1 - smo(c01((t - TR.cry + 0.15) / 0.3)), (t - TR.claw) * 0.9); });      // (v35.0: over her, its arms round her, as his eyes come back to them)")
# 2. film > play > ending: a held take goes on from the moment it was left at
rep(C,"    const _obq = new THREE.Quaternion(), _ofq = new THREE.Quaternion(), _ofe = new THREE.Euler();\n    const FILMS = {};\n",
      """    const _obq = new THREE.Quaternion(), _ofq = new THREE.Quaternion(), _ofe = new THREE.Euler();
    /* (v35.0) A HELD TAKE GOES ON OVER A JOINT. Play holds a person on a stretch of a take, there and back, from the stretch's beginning; the film before it leaves them somewhere on it, and an ending began it again at its beginning whenever he chose: the thing on her back stood a metre off from one picture to the next, twice.
       holdOn: play's hold begun where the film left the take, going the way it went; leftAt: how far into that swing play is as an ending begins (seconds, added to the film's clock) */
    function holdOn(P, name, from, len, fade, secs, up = true) { const A = P.acts[name], T = A ? A.time : from; hold(P, name, from, len, fade, secs); const u = Math.acos(1 - 2 * c01((T - from) / len)) / (2 * Math.PI); P.clock = (up ? u : 1 - u) * secs; }
    const leftAt = (P, name, secs) => (P && P.ready && P.cur === name && P.win && P.win[name] ? P.clock % secs : 0);
    const FILMS = {};
""")
rep(C,"        whenReady(cast.ravi, (P) => { rushAt(P, 2.5); hold(P, 'rush', 2.45, 0.12, 0.2, 1.4); });\n        whenReady(cast.amma, (P) => hold(P, 'trance', 8.2, 1.5, 0.3, 3.2));\n        whenReady(cast.mala, (P) => hold(P, 'lightlamp', 5.4, 0.2, 0.3, 2.5));\n        whenReady(spirits.oppress, (P) => hold(P, 'cry', 2.6, 1.6, 0.3, 2.4));\n",
      "        whenReady(cast.ravi, (P) => { rushAt(P, 2.5); holdOn(P, 'rush', 2.45, 0.12, 0.2, 1.4); });\n        whenReady(cast.amma, (P) => holdOn(P, 'trance', 8.2, 1.5, 0.3, 3.2, false));\n        whenReady(cast.mala, (P) => holdOn(P, 'lightlamp', 5.4, 0.2, 0.3, 2.5));\n        whenReady(spirits.oppress, (P) => holdOn(P, 'cry', 2.6, 1.6, 0.3, 2.4));\n")
rep(C,"        FM.once = new Set(); FM.key = k; FM.whole = true;\n","        FM.once = new Set(); FM.key = k; FM.whole = true; FM.onA = leftAt(cast.amma, 'trance', 3.2); FM.onO = leftAt(spirits.oppress, 'cry', 2.4);\n")
rep(C,"    const FM = { key: '', once: new Set(), lit: '', must: null, endK: 0 };","    const FM = { key: '', once: new Set(), lit: '', must: null, endK: 0, onA: 0, onO: 0 };")
rep(C,"1 - smo(c01((t - t0) / 0.4)), pingOf(t, 8.2, 1.5, 3.2)); }); }","1 - smo(c01((t - t0) / 0.4)), pingOf(t + FM.onA, 8.2, 1.5, 3.2)); }); }")
rep(C,"pose(P, 'trance', pingOf(t, 8.2, 1.5, 3.2)); }); }","pose(P, 'trance', pingOf(t + FM.onA, 8.2, 1.5, 3.2)); }); }")
rep(C,"pose(P, 'trance', pingOf(t, 8.2, 1.5, 3.2), false, 'wsit', 0.7 * f, 2.8); });","pose(P, 'trance', pingOf(t + FM.onA, 8.2, 1.5, 3.2), false, 'wsit', 0.7 * f, 2.8); });")
rep(C,"        if (t < cry) pose(P, 'cry', pingOf(t, 2.6, 1.6, 2.4), false, 'claw', kc, tc);","        if (t < cry) pose(P, 'cry', pingOf(t + FM.onO, 2.6, 1.6, 2.4), false, 'claw', kc, tc);")
# 3. ending D: he gets up where he knelt, inside the picture, and steps clear of the wheel once he is up; his face comes up with him, not before him
rep(C,"          if (t > E.rise + UP_AT) { put(P, KR.x + CLEAR_R * smo(c01((t - E.rise - UP_AT) / 1.3)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));\n            const it = 2 + (t - E.rise - 3.6) * 0.35;\n            if (!malaCall(P, t, E.Rv, SECS.rv4R1 || 4.6, 'Stand_and_Chat', 'Idle_3', it))",
      "          if (t > E.rise + UP_AT) { const up = t - E.rise - UP_AT; put(P, KR.x + CLEAR_R * smo(c01((up - 0.95) / 1.3)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));      // (v35.0: once he is up: over his rise it took him out at the picture's edge, near enough to the lens to hide his teacher)\n            const it = 2 + (t - E.rise - 3.6) * 0.35;\n            if (!malaCall(P, t, E.Rv, SECS.rv4R1 || 4.6, 'Stand_and_Chat', 'Idle_3', it))")
rep(C,"runOf(t, E.rise + 0.6, E.rise + 3.6, 4.2, 0.2));\n            lookNow(P, HER_HEAD(), 1, 0.9); return; }","runOf(t, E.rise + 0.6, E.rise + 3.6, 4.2, 0.2));\n            lookNow(P, HER_HEAD(), 1, 0.9 - 0.5 * smo(c01(up / 0.35)) * (1 - smo(c01((up - 0.75) / 0.6)))); return; }      // (his face comes up with him: held on hers from below it was thrown back)")
for f,s in F.items(): open(R+f,'w',encoding='utf-8').write(s)
print('laid', {k:len(v) for k,v in F.items()})
