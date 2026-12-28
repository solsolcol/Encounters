# spring.py : the people's library, the head's spring (28 Dec 2026, DESK; e3c4's owner, ending A 38.80 s), its proof in the engine's test and its row in the seams' table. Run in a tree that has the library's seventh cut
import sys
def edit(p, R):
    s=open(p,encoding='utf8').read()
    for a,b in R:
        assert s.count(a)==1,(p,s.count(a),a[:110]); s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s); print('laid', p)
edit('src/people/index.mjs', [
("""    if (Math.abs(r) / d > (X.o.pace === false ? most * 0.8 : 30 * D2R) || Math.abs(S.e) > 1e-3) { S.e += r; if""",
"""    if (!X.first) { if (Math.abs(r) / d > HEADQ) S.h = (S.h || 0) + r; if (S.h) { const c1 = S.h, c2 = (S.hv || 0) + HEADW * c1, q = Math.exp(-HEADW * d); S.h = (c1 + c2 * d) * q; S.hv = (c2 - HEADW * (c1 + c2 * d)) * q; if (Math.abs(S.h) < 2e-3 && Math.abs(S.hv) < 0.05) S.h = S.hv = 0; } }
    if (Math.abs(r) / d > (X.o.pace === false ? most * 0.8 : 30 * D2R) || Math.abs(S.e) > 1e-3) { S.e += r; if"""),
("""  /* ---- a body that comes round no faster than people do, and gathers that and spends it as people do:""",
"""  /* (28 Dec 2026: THE HEAD GOES FIRST, AND TAKES A THIRD OF A SECOND TO. A chapter that swings somebody round by less than a jump, 33 degrees in one picture as he sets off for the shelf (episode 3 chapter 4's owner), had his hips brought round as a body comes round, and his head and chest given the whole of it in that same picture: the head was flung, and both hands with the chest. What a turn
     quicker than a head goes (HEADQ, 240 degrees a second) leaves the head behind by is `h`, spent on a spring that never goes past its mark (HEADW: 33 degrees in a third of a second, six a picture at the most). A turn at a body's own pace is as it was, the head there at once) */
  const HEADQ = 240 * D2R, HEADW = 14;
  /* ---- a body that comes round no faster than people do, and gathers that and spends it as people do:"""),
("""if (cut || S.was == null || X.carried) { S.was = y; S.e = S.w = 0; return; } if (d < 1e-4) { G.y = y - S.e; return; }""",
"""if (cut || S.was == null || X.carried) { S.was = y; S.e = S.w = 0; S.h = S.hv = 0; return; } if (d < 1e-4) { G.y = y - S.e; return; }"""),
("""if (Math.abs(r) > (4 + 900 * d) * D2R) { S.e = S.w = 0; return; }""","""if (Math.abs(r) > (4 + 900 * d) * D2R) { S.e = S.w = 0; S.h = S.hv = 0; return; }"""),
("""const S = X.ld || (X.ld = { v: 0, a: 0, k: 0 }), e = X.trn ? X.trn.e : 0; if (cut)""",
"""const S = X.ld || (X.ld = { v: 0, a: 0, k: 0 }), e0 = X.trn ? X.trn.e : 0, h = (X.trn && X.trn.h) || 0, e = !h ? e0 : e0 > 0 ? Math.max(0, e0 - Math.max(0, h)) : Math.min(0, e0 - Math.min(0, h)); if (cut)"""),
])
edit('fixturetest.mjs', [
("rounds = false, crosses = false, face = 0;", "rounds = false, crosses = false, swings = false, face = 0, look = 0;"),
("face = Math.atan2(at.x, at.z); } return raw.apply(this, arguments); };", "face = Math.atan2(at.x, at.z); at.set(0, 0, 1).applyQuaternion(B.Head.getWorldQuaternion(Q)); look = Math.atan2(at.x, at.z); } return raw.apply(this, arguments); };"),
("const w = t >= 0.5 && t < 2.5 && !rounds && !crosses;", "const w = t >= 0.5 && t < 2.5 && !rounds && !crosses && !swings;"),
("-1.2 + (rounds || crosses ? 0 : 0.75", "-1.2 + (rounds || crosses || swings ? 0 : 0.75"),
("who.rotation.y = rounds && t >= 1.5 ? -Math.PI : 0;", "who.rotation.y = rounds && t >= 1.5 ? -Math.PI : swings && t >= 1 ? 0.6 : 0;"),
("aside, arm, wrist, face, exact:", "aside, arm, wrist, face, look, exact:"),
("crosses = true; const cr = await run({}, 2.4); crosses = false;", "crosses = true; const cr = await run({}, 2.4); crosses = false; swings = true; const sg = await run({}, 2.4); swings = false;"),
("      const said = [], err0 = console.error;", "      { const v = sg.S.map(x => x.look), i = sg.S.findIndex(x => x.t >= 1), step = Math.max(...v.slice(1).map((q, j) => Math.abs(q - v[j]))); R.laid._swings = [step, v[v.length - 1], sg.S[i + 3].look - sg.S[i + 3].face].map(q => +q.toFixed(3)); R.laid.headTakesTime = step < 0.25 && Math.abs(v[v.length - 1] - 0.6) < 0.05 && sg.S[i + 3].look > sg.S[i + 3].face + 0.02 && sg.S.every(x => x.exact); }      // (swung round by thirty-four degrees in one picture: the head goes first and takes a third of a second, never in that picture)\n      const said = [], err0 = console.error;"),
])
edit('docs/SEAMS.md', [
("is one body going one way; a take with steps of its own", "is one body going one way; swung round in one picture by less than a jump (thirty degrees or so), the head goes first and takes a third of a second, the hips after it; a take with steps of its own"),
])
