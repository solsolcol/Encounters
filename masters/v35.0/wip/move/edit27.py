"""edit27.py: the supper's fifth staging (DIR, 28 Dec, 12:41: b15 seen, right): marks, looks and ways as DIR has them in his copy; and Desmond goes into the middle on his own feet"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.rep("Uncle Benny and Auntie Rose still sit at their table, across it from each other; the old couple stand a little off, under the awning's edge; and he is one of them, on his feet at the table's far side, between the two, until Auntie Lily calls him and he comes round behind the boy's\n       shoulder.",
      "Uncle Benny and Auntie Rose still sit at their table, side by side on its far side, faces to us; the old couple stand a little off, under the awning's edge; and he is one of them, on his feet behind the two, between them, until Auntie Lily calls him and he comes round to her and stands by\n       the boy.",'words')
Y.rep("{ benny: { x: -0.9, z: 97.84, ry: 270, sit: true }, rose: { x: -2.3, z: 97.84, ry: 90, sit: true }, ravi: { x: -0.95, z: 102.2, ry: 196 }, mala: { x: -1.5, z: 102.4, ry: 138 } };",
      "{ benny: { x: -1.24, z: 98.9, ry: 180, sit: true }, rose: { x: -1.96, z: 98.9, ry: 180, sit: true }, ravi: { x: -0.95, z: 102.2, ry: 184 }, mala: { x: -0.62, z: 101.55, ry: 166 } };",'first')
Y.rep("at the table's far end; called, round behind Auntie Rose to the boy's shoulder; then through them and out to the path's first light, where the film's own eye always stood.",
      "behind the two at the table; called, round it to Auntie Lily and the boy; then out to the path, past where the film's own eye always stood, and round to them.",'where')
Y.rep("const HECOMES = [[0.09, -1.6, 99.2], [1.14, -0.55, 99.25], [2.42, 0.45, 98.45], [3.24, 1.0, 97.9], [4.1, 1.72, 97.55]], HEGOES = [[1.48, 1.72, 97.55], [2.43, 0.6, 96.95], [3.48, 0.35, 95.55], [4.53, 0.2, 94.1]];",
      "const HECOMES = [[0.09, -1.6, 99.5], [1.10, -0.55, 99.3], [2.10, 0.12, 98.25], [3.20, 0.42, 96.85], [3.80, 0.70, 96.25], [4.40, 1.3, 95.95]], HEGOES = [[0.6, 1.3, 95.95], [3.45, 0.33, 92.6]];",'ways')
Y.rep("    const HEWAY = [[0, 1.72, 97.55], [1.0, 0.64, 97.02], [2.05, 0.33, 95.5], [3.05, 0.2, 94.1]];\n","",'heway')
# whom they look at: a man on his way is looked at where he is
Y.rep("const q = ringMark(to, t, T); return [q.x, 1.55, q.z]; };\n    /* a look's direction","const q = ringPlace(to, t, T); return [q.x, 1.55, q.z]; };\n    /* a look's direction",'rtpt')
Y.rep("      if (T.bn54o1 != null && T.rs54o1 != null) { I.benny.push({ a: T.bn54o1 + 1.8, b: T.bn54o1 + 3.4, to: 'me' }, { a: T.ly54o2 + 0.55, b: T.ly54o2 + 1.9, to: 'me' }); I.rose.push({ a: T.rs54o1 + 2.2, b: T.rs54o1 + 4.0, to: 'me' }, { a: T.ly54o2 + 0.35, b: T.ly54o2 + 5.2, to: 'me' }); }      // (she is turned the way he goes and watches him all the way; Uncle Benny till he is behind him)",
      "      if (T.ly54o2 != null) { I.benny.push({ a: T.ly54o2 + 1.7, b: T.ly54o2 + 3.9, to: 'me' }); I.rose.push({ a: T.ly54o2 + 1.9, b: T.ly54o2 + 5.2, to: 'me' }); }      // (he stood behind them: they see him go as he comes round the table)",'two')
Y.rep("/* (he stands at their table: the joke is told to him as well, and she has counted for him to hear; and they see him go when he is called) */","/* (they see him go when he is called) */",'two2')
Y.rep("      if (T.zv54o3 != null) I.ryan.push({ a: T.zv54o3 + 1.6, b: (T.zv54o4","      if (T.zv54o2 != null) I.ryan.push({ a: T.zv54o2 + 0.3, b: T.zv54o2 + 1.75, to: 'me' });      // (\"Welcome, Ryan.\": for a second he looks at him: whoever has seen that knows that he is there)\n      /* (\"...I walk in the middle.\": the two he puts himself between look at who has come) */\n      if (T.ds54o2 != null) { I.meiling.push({ a: T.ds54o2 + 0.75, b: 1e6, to: 'desmond' }); I.jason.push({ a: T.ds54o2 + 1.1, b: 1e6, to: 'desmond' }); }\n      if (T.zv54o3 != null) I.ryan.push({ a: T.zv54o3 + 0.9, b: (T.zv54o4",'ryan')
# "Nothing, Auntie.": his head alone
Y.rep("    function talkOf(n, T, said, t) {","    const TALKNOT = { ry54o2: 1, ds54o2: 1 };      // (\"Nothing, Auntie.\": only his head goes to her, his talking take began by swinging it fifty degrees the other way; \"...I walk in the middle.\": he says it as he goes)\n    function talkOf(n, T, said, t) {",'not')
Y.rep("for (const key of said) { if (T[key] == null || !LINES[key] || WHO_KEY[LINES[key][0]] !== n) continue; const a = T[key], b = a + (SECS[key] || 2.5);\n        if (t >= a - 0.4","for (const key of said) { if (T[key] == null || !LINES[key] || WHO_KEY[LINES[key][0]] !== n || TALKNOT[key]) continue; const a = T[key], b = a + (SECS[key] || 2.5);\n        if (t >= a - 0.4",'not2')
# Desmond on his own feet
Y.rep("""    /* THE TWO NEAREST GIVE WAY as he goes through them, half a step, and look after him: Auntie Lily toward the boy, Desmond back: [seconds after his thought begins, over how long, x, z] */
    const RINGGIVE = { lily: [1.15, 0.85, 0.17, -0.13], desmond: [1.45, 0.9, 0.1, 0.24] };
""","""    /* "...I WALK IN THE MIDDLE.": and he goes and stands there: as Master Zavier has said his last word Desmond comes round, goes the metre between Jason and Mei Ling and before them, on his own walk, and turns to the dark again, a friend at either shoulder (DIR's picture from behind them: the gap is shut). `ringPlace`: where each of them is at this moment */
    const RMIDDLE = { go: [0.29, 99.44], before: 0.5 }, RMID = new WeakMap();
    function ringMid(n, t, T) { if (n !== 'desmond' || !T || T.ds54o2 == null || t < T.ds54o2 - RMIDDLE.before) return null;
      if (!RMID.has(T)) { const q = RING.at.desmond, t0 = T.ds54o2 - RMIDDLE.before; RMID.set(T, journey('desmond', { at: [q.x, q.z], ry: ringBase('desmond', t0, T), from: t0, to: T.end + 0.1, off: RING.order.indexOf('desmond') * 0.41, beat: 0, acts: [{ t: t0, go: [RMIDDLE.go], v: 1.0, up: 0.45, down: 0.6, then: rad54(180) }] })); }
      return RMID.get(T); }
    function ringPlace(n, t, T) { const J = ringMid(n, t, T); if (!J) return ringMark(n, t, T); const [x, z, ry] = journeyAt(J, t); return { x, z, ry }; }
""",'give')
Y.rep("        let x = q.x, z = q.z; const G = RINGGIVE[n]; if (G && T.zv54o3 != null) { const k = smo(c01((t - T.zv54o3 - G[0]) / G[1])); x += G[2] * k; z += G[3] * k; }\n        standTalkF(P, x, z, ry0 + dB,",
      "        const J = ringMid(n, t, T); if (J) { journeyF(P, J, t); if (tw && P.ready && tw.k > 0.002 && tw.tp) lookLevel(P, tw.tp, tw.k, undefined, tw.lev); continue; }\n        standTalkF(P, q.x, q.z, ry0 + dB,",'frame')
Y.done()
H=E('c_yhome.js')
H.rep("[T.ly54o2 + 2.5, 2.5, 380], [T.js54o1 + 0.2, 2.9, 330]","[T.ly54o2 + 2.2, 2.4, 165], [T.js54o1 + 0.2, 2.9, 330]",'l1')
H.rep("[T.js54o4 + 0.55, 1.7, 335], [T.zv54o3 + 1.6, 1.9, 250], [T.ds54o2 + 0.2, 2.0, 135]","[T.js54o4 + 0.55, 1.9, 215], [T.zv54o3 + 1.6, 1.9, 200], [T.ds54o2 + 0.2, 2.0, 135]",'l2')
H.done()
