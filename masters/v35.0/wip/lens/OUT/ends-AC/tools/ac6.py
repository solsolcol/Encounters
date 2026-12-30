# ac6.py: ending A's new clock and what everybody does in it (MAIN's talk, 28 Dec 2026; the board: OUT/BOARD-A.md); C's clock with its new lines
import os
A='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/'; S=A+'masters/v32.0/parts/'
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p[-22:],s.count(a),a[:140]); s=s.replace(a,b)
    open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print(p[-22:],len(L))
s=open(S+'y_endings.js',encoding='utf-8').read()
i=s.index("    A: (() => { const T = tl(0.8, [['zv54A1', 0.5]"); j=s.index("                /* (28 Dec 2026, a stranger of nine pictures of it",i)
s=s[:i]+"""    A: (() => { const T = tl(0.8, [['zv54A1', 0.5], ['ry54A1', 0.3], ['@go'], [4.5], ['zv54A2', 0.5], ['ry54A8', 0.35], ['zv54A15', 1.1], ['@hold'], [0.3], ['ds54A1', 0.7], ['js54A1', 0.35], ['zv54A3', 0.95],
                                   ['js54A2', 0.45], ['zv54A16', 0.8], ['@glance'], [3.3], ['@walk'], ['zv54A4', 3.0], ['@village'], [1.5], ['ly54A1', 0.35], ['ry54A2', 0.45], ['ly54A4', 0.9], ['js54A3', 0.45], ['zv54A17', 0.5], ['js54A4', 0.35], ['rs54A1', 1.1], ['zv54A5', 1.3],
                                   ['@morning'], [1.6], ['zv54A6', 0.8], ['ly54A2', 0.4], ['zv54A7', 0.4], ['ry54A3', 0.5], ['zv54A8', 0.9], ['ly54A5', 0.7], ['zv54A18', 1.3],
                                   ['@altar'], [1.4], ['zv54A9', 2.2], ['@balcony'], [3.1], ['ry54A4', 0.5], ['zv54A10', 0.6], ['ry54A5', 0.4], ['zv54A11', 0.7],
                                   ['ry54A6', 0.5], ['zv54A12', 1.5], ['ry54A9', 0.8], ['zv54A19', 4.4], ['ry54A10', 0.5], ['zv54A20', 1.9], ['@later'], [1.2], ['ry54A7', 0.6], ['ly54A3', 1.0], ['zv54A13', 0.9], ['zv54A14', 1.6], ['@black']]);
                /* (28 Dec 2026, Chad's R300, its talk written whole. Before "Is it following us?" nobody speaks for a second; and before his voice begins there are three in which only shoes are heard: @glance, where the boy's head begins to go round) */
"""+s[j:]
i=s.index("    C: (() => { const T = tl(0.8, [['@go']"); j=s.index("                T.end = T.black + 1.8; return T; })(),",i)
s=s[:i]+"""    C: (() => { const T = tl(0.8, [['@go'], [4.2], ['zv54C1', 0.5], ['ry54C1', 0.5], ['js54C1', 0.2], ['ly54C1', 0.3], ['zv54C2', 0.5], ['ry54C2', 0.8], ['@up'], [1.6], ['ry54C3', 0.6], ['rs54C2', 0.5],
                                   ['zv54C3', 0.8], ['zv54C4', 0.8], ['@walk'], [3.4], ['@village'], [1.2], ['js54C2', 0.4], ['ml54C1', 0.3], ['rs54C1', 0.9], ['js54C3', 0.45], ['bn54C1', 0.9], ['zv54C5', 1.2],
                                   ['@morning'], [1.6], ['ly54C2', 0.5], ['zv54C6', 0.7], ['ly54C3', 0.6], ['zv54C10', 1.1], ['@altar'], [3.8], ['@balcony'], [2.4], ['zv54C7', 0.6], ['ry54C4', 1.9], ['ry54C5', 2.4], ['zv54C11', 1.8],
                                   ['@later'], [1.2], ['zv54C8', 0.7], ['zv54C9', 1.0], ['@black']]);
"""+s[j:]
open(S+'y_endings.js.n','w',encoding='utf-8').write(s); os.replace(S+'y_endings.js.n',S+'y_endings.js'); print('clocks')
ed(S+'c_yfilm.js',[
 ("const tk = T.zv54A2 != null ? smo(c01((t - T.zv54A2 - 0.6) / 1.0)) : 0, ry = R.ry + angTo(R.ry, faceOut(RS.ryan)) * tk;\n        standF(P, R.x, R.z, ry, t); boyUp(T.zv54A2 != null ? 1 - smo(c01((t - T.zv54A2 - 0.45) / 1.0)) : 1); return;      // (his face up at it, until he is told: \"Ryan. Look at me.\")",
  "const tk = T.zv54A15 != null ? smo(c01((t - T.zv54A15 - 1.9) / 1.5)) : 0, ry = R.ry + angTo(R.ry, faceOut(RS.ryan)) * tk;\n        standF(P, R.x, R.z, ry, t); if (T.zv54A15 != null) boyA(T, t); else boyUp(1); return;      // (his face up at it; at \"Look at me\" his eyes come down to him, and slide up again; they come down for good to a pair of shoes: c_yzac.js)"),
 ("[x, z, out] = roadSoft(s - 0.72 * e - go, lp(d, -0.74, e)), G = goesOf('ryan', P);","[x, z, out] = roadSoft(s + 0.55 * e - go, lp(d, -0.40, e)), G = goesOf('ryan', P);"),
 ("legsF(P, G, (WLK.rDist + go + 0.72 * e) / G.w.stride,","legsF(P, G, (WLK.rDist + go - 0.55 * e) / G.w.stride,"),
 ("0, restSec(P, t)); else standF(P, x, z, out, t); return; }\n      const [s, d] = wkRyanAt(), [x, z] = roadPos(s, d);","0, restSec(P, t)); else standF(P, x, z, out, t); boyA(T, t); return; }\n      const [s, d] = wkRyanAt(), [x, z] = roadPos(s, d);"),
 ("(and on, at his side: a little behind his shoulder at the hold's end, half a step before him from there on, where he can see him)","(and on, behind him: his eyes on the heels of the man before him, as he was told)"),
 ("LINE.back.filter(n => n !== 'ryan').forEach((n, i) => { const P = cast[n]; if (!P || !P.ready) return; const L = [];","LINE.back.filter(n => n !== 'ryan').forEach((n, i) => { const P = cast[n]; if (!P || !P.ready) return; if (n === 'jason' && backA(T, t) > 0.002) { jasonBack(T, t); return; } const L = [];"),
 ("jason: [T.zv54A3 + 5.95, 1.1, 1, 3.0] }[n];","jason: [T.zv54A4 + 1.3, 1.1, 1, 3.0] }[n];"),
])
ed(S+'c_yhome.js',[("if (k === 'A') { lookIn('lily', 'ryan', t, T.ly54A1 - 0.6, T.zv54A5 - 0.1, 0.95); lookIn('ryan', 'lily', t, T.ly54A1 + 0.7, T.zv54A5 - 0.4, 0.95); }","if (k === 'A') crowdA(T, t);")])
ed(S+'c_yzac.js',[
 ("    /* C: WHO IS DRAWN HOW FAR,","""    /* ---- A: THE BOY'S EYES. Up in it; "Look at me": down to him, for as long as he can, and up again; "my shoes": down, for good. All the way home they lie on two white heels, but for one moment: nobody speaks, his head begins to go round to it, and comes back */
    const heelA = () => { const h = himHead(); return [h[0], 0.05, h[2]]; };
    const glanceA = (T, t) => smo(c01((t - T.glance - 0.75) / 1.1)) * (1 - smo(c01((t - T.glance - 2.05) / 0.85)));
    function boyA(T, t) {
      const P = cast.ryan; if (!P || !P.ready) return; const p = P.group.position, ry = P.group.rotation.y;
      if (t < T.hold + 0.01) { const see = smo(c01((t - T.ry54A8 + 0.25) / 0.7)) * (1 - smo(c01((t - T.ry54A8 - 1.35) / 0.9))), low = smo(c01((t - T.zv54A15 - 0.85) / 1.3)), up = (1 - see) * (1 - low);
        lookMix(P, [[crownPt(), up], [himHead(), see * (1 - low)], [heelA(), low]], 0.95); return; }
      const g = glanceA(T, t), a = ry + 1.45 * g, r = lp(0.95, 3.6, g), k = smo(c01((t - T.hold) / 0.5));
      lookNow(P, [p.x + Math.sin(a) * r, lp(0.04, 2.5, g), p.z + Math.cos(a) * r], lp(0.75, 1, k), 0.95, 0);
    }
    /* ---- A: JASON WALKS BACKWARDS, two lines long: he has turned round to them, and what he looks at is behind their backs; "Turn round, Jason.": he does */
    const backA = (T, t) => smo(c01((t - T.js54A2 + 1.25) / 0.95)) * (1 - smo(c01((t - T.zv54A16 - 1.05) / 1.05)));
    function jasonBack(T, t) {
      const P = cast.jason, k = backA(T, t), see = smo(c01((t - T.js54A2 + 0.45) / 0.6)) * (1 - smo(c01((t - T.zv54A16 - 0.1) / 0.5))); P.group.rotation.y -= Math.PI * k; P.group.updateMatrixWorld(true);
      lookMix(P, [[crownPt(), see], [himHead(), Math.max(0, k - see)]], 0.95);
    }
    /* ---- A: AT THE VILLAGE. She has his hand; he says he is all right, to the ground; at Jason's question everybody turns out to have the same one; Auntie Rose is busy with her bag */
    function crowdA(T, t) {
      const P = cast.ryan, L = cast.lily; if (!P || !P.group || !L || !L.group) return; const m = (h, k = 0.5) => [L.group.position.x + (P.group.position.x - L.group.position.x) * k, h, L.group.position.z + (P.group.position.z - L.group.position.z) * k], V = T.village, by = (n, d, side, y) => { const q = cast[n].group, a = q.rotation.y + side; return [q.position.x + Math.sin(a) * d, y, q.position.z + Math.cos(a) * d]; };
      lookIn('lily', 'ryan', t, V - 1.5, T.ly54A4 - 0.35, 0.95, 0.4, 0.4); lookIn('lily', m(0.92), t, T.ly54A4 - 0.3, T.ly54A4 + 0.75, 0.95, 0.45, 0.5); lookIn('lily', 'ryan', t, T.ly54A4 + 0.8, T.ly54A4 + 2.35, 0.95, 0.45, 0.5); lookIn('lily', 'zavier', t, T.ly54A4 + 2.4, T.zv54A5 + 3.6, 0.95, 0.6, 0.7); lookIn('lily', 'ryan', t, T.zv54A5 + 3.8, T.morning + 1, 0.95);
      lookIn('ryan', by('ryan', 1.2, 0.35, 0.2), t, V - 1.5, T.ry54A2 - 0.6, 0.8, 0.3, 0.5); lookIn('ryan', 'lily', t, T.ry54A2 - 0.55, T.ry54A2 + 0.75, 0.95, 0.5, 0.5); lookIn('ryan', by('ryan', 1.1, -0.7, 0.35), t, T.ry54A2 + 0.8, T.zv54A17 - 0.4, 0.85, 0.5, 0.6); lookIn('ryan', 'zavier', t, T.zv54A17 - 0.3, T.zv54A17 + 3.4, 0.9); lookIn('ryan', by('ryan', 1.2, 0.2, 0.3), t, T.zv54A17 + 3.6, T.zv54A5 + 3.3, 0.7); lookIn('ryan', 'zavier', t, T.zv54A5 + 3.5, T.morning + 1, 0.95);
      lookIn('jason', 'zavier', t, T.js54A3 - 0.7, T.js54A4 - 0.25, 0.95, 0.5, 0.4); lookIn('jason', by('jason', 1.6, 0.9, 0.5), t, T.js54A4 - 0.2, T.rs54A1 + 0.55, 0.9, 0.4, 0.4); lookIn('jason', 'rose', t, T.rs54A1 + 0.6, T.zv54A5 + 0.2, 0.95, 0.35, 0.6); lookIn('jason', 'zavier', t, T.zv54A5 + 0.4, T.morning + 1, 0.9);
      ['meiling', 'benny', 'desmond', 'mala', 'ravi'].forEach((n, i) => { lookIn(n, i % 2 ? 'ryan' : 'lily', t, V - 0.4 + 0.25 * i, T.js54A3 - 0.3 + 0.1 * i, 0.8); lookIn(n, 'zavier', t, T.js54A3 + 1.15 + 0.3 * i, T.zv54A5 + 3.4 + 0.25 * i, 0.95, 0.6, 0.8); });
      lookIn('rose', 'ryan', t, V - 0.2, T.ly54A4 + 1.4, 0.8); lookIn('rose', by('rose', 0.32, 0.1, 0.92), t, T.js54A3 - 0.4, T.zv54A5 - 0.3, 0.95, 0.7, 0.5); lookIn('rose', 'zavier', t, T.zv54A5 - 0.1, T.morning + 1, 0.95);
    }

    /* C: WHO IS DRAWN HOW FAR,"""),
 ("[T.village, { go: [[T.village - 0.9, 0.42, 79.35], [T.village + 0.95, 0.14, 81.32]] }], [T.village + 1.05, { cut: false, x: 0.14, z: 81.32, ry: -52 * DEG, at: () => HIM54.spot('ryan') }],",
  "[T.village, { go: [[T.village - 0.9, 0.42, 79.35], [T.village + 0.95, 0.14, 81.32]] }], [T.village + 1.05, { cut: false, x: 0.14, z: 81.32, ry: -52 * DEG, at: () => HIM54.spot('ryan') }],\n        /* to Jason; to all of them; and a step nearer to one of them */\n        [T.js54A3 + 0.2, { cut: false, x: 0.14, z: 81.32, ry: -8 * DEG, at: () => HIM54.spot('jason') }], [T.zv54A5 - 0.4, { cut: false, x: 0.14, z: 81.32, ry: 6 * DEG }], [T.zv54A5 + 3.55, { cut: false, go: [[T.zv54A5 + 3.6, 0.14, 81.32], [T.zv54A5 + 4.7, -0.42, 81.72]] }], [T.zv54A5 + 4.8, { cut: false, x: -0.42, z: 81.72, ry: -50 * DEG, at: () => HIM54.spot('ryan') }],"),
 ("if (k === 'A') return [[T.zv54A3 - 0.35, T.zv54A3 + 1.5, 'jason'], [T.zv54A4 + 4.2, T.zv54A4 + 6.2, 'ryan'], [T.zv54A5 - 0.3, T.zv54A5 + 1.5, 'lily'], [T.zv54A5 + 1.5, T.zv54A5 + 3.0, 'rose'], [T.zv54A5 + 3.0, T.morning, 'ryan'], ...altar(T.altar, T.balcony),",
  "if (k === 'A') return [[T.zv54A2 - 0.5, T.zv54A15 + 0.35, 'ryan'], [T.zv54A15 + 0.35, T.zv54A15 + 1.35, () => { const h = himHead(); return [h[0] - 0.15, 0.05, h[2] - 0.35]; }], [T.zv54A15 + 1.35, T.hold, 'ryan'], [T.zv54A3 - 0.35, T.zv54A3 + 1.2, 'jason'], [T.js54A2 + 0.5, T.zv54A16 + 1.7, 'jason'],\n        [T.ly54A1 - 0.6, T.js54A3 + 0.3, 'ryan'], [T.js54A3 + 0.3, T.rs54A1 + 0.5, 'jason'], [T.rs54A1 + 0.5, T.zv54A5 - 0.2, 'rose'], [T.zv54A5 - 0.2, T.zv54A5 + 1.6, 'benny'], [T.zv54A5 + 1.6, T.zv54A5 + 3.3, 'meiling'], [T.zv54A5 + 3.3, T.morning, 'ryan'], [T.zv54A8 + 1.2, T.ly54A5 - 0.4, 'ryan'], [T.ly54A5 - 0.4, T.altar, 'lily'], ...altar(T.altar, T.balcony),"),
])
