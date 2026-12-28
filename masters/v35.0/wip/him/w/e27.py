import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 # a picture's first frame: the lens under it may leap in that very frame, by the clock's last figure
 ("if (a !== null && t - a < 0.3) { const k = leapIn(a, Math.min(a + 0.3, b === null ? 1e9 : b)); if (k !== null && t < k) at = k + 0.004; }",
  "if (a !== null && t - a < 0.3) { const k = leapIn(Math.max(0, a - 0.02), Math.min(a + 0.3, b === null ? 1e9 : b)); if (k !== null && t < k + 0.02) at = k + 0.02; }"),
 # a mark that is a cut is one of the picture's
 ("cuts = Array.isArray(cs) && cs.length ? cs : null; LEAP.clear();",
  "cuts = Array.isArray(cs) && cs.length ? cs : null; LEAP.clear(); if (cuts && Array.isArray(mk)) mk = mk.map(q => { if (q[1] && q[1].cut === false) return q; const c = cuts.find(c => Math.abs(c - q[0]) < 0.12); return c === undefined ? q : [c, q[1]]; }); /* (a mark that is a cut is put where the picture cuts: a tenth of a second before it he would be seen to jump) */"),
 # a look down: his head does it, not his lids
 ("S.gp += loose(a[1] - S.gp, N.slackP);", "S.gp += loose(a[1] - S.gp, a[1] < -0.05 ? N.slackP * 0.25 : N.slackP); /* (down at somebody shorter his head goes all the way: eyes left low in a level head were read as asleep) */"),
])
ed('src/people/himself.mjs',[
 ("k = 0.05 + 0.13 * smo((el - 0.02) / 0.22); raised(k); }",
  "S0 = HIM.state, low = S0 ? -Math.min(0, S0.gp) : 0, k = Math.min(0.25, 0.05 + 0.13 * smo((el - 0.02) / 0.22) + 0.11 * smo((low - 0.05) / 0.25)); raised(k); }      /* (and where he looks down his lids do not go with it: from in front a lid that hangs is read as sleep) */"),
])
ed('masters/v32.0/parts/c_zzahim.js',[
 ("A: himAltar54, D: himAltar54,",
  """D: himAltar54,
          /* (A: they have gone: he turns round to the balcony, where the boy sat, and then to the trees beyond it, by daylight) */
          A: (T) => [...himAltar54(T), [T.zv54A13 - 0.5, T.zv54A13 + 4.6, [MORNAT.stool[0], 0.9, MORNAT.stool[1]]], [T.zv54A13 + 4.6, T.black, [HX - 0.9, 1.5, 12]]],"""),
])
ed('tools/filmcheck/films/e5c4.js',[
 ("window.__fcCut.held = 0; return [{ begin: (a, s) => F.begin(a, s), frame: (t) => { if (!went", "window.__fcCut.held = 0; return [{ keys: F.keys, begin: (a, s) => F.begin(a, s), frame: (t) => { if (!went"),
])
