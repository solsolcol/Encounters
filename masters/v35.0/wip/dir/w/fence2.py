import os,re
P='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def rd(f): return open(P+f,encoding='utf-8').read()
def wr(f,s): open(P+f+'.n','w',encoding='utf-8').write(s); os.replace(P+f+'.n',P+f)
def one(s,a,b): assert s.count(a)==1,(s.count(a),a[:150]); return s.replace(a,b)
# ---------------- where everybody looks
s=rd('c_yhome.js'); i=s.index("    function fenceLooks(t, T) {"); j=s.index("      looksLay();\n    }",i)+len("      looksLay();\n    }")
s=s[:i]+"""    /* WHERE EACH LOOKS, by the talk's own moments (28 Dec 2026, R300): [at whom or what, from, to, how far a neck goes, in, out]. The first half looks at the house, or at whoever has the joke; the boy down the road, all the while. "Flowers" turns every head to him; then nobody can look at anybody: the ground, or the road behind them. AUNTIE LILY looks past him, down it, and not at him, as she says it */
    const FLOOKS = new WeakMap(), fDown = (n) => { const q = FENCE.at[n], a = q.ry + 0.25; return [q.x + Math.sin(a) * 1.5, 0.35, q.z + Math.cos(a) * 1.5]; };
    function fenceSees(T) { if (FLOOKS.has(T)) return FLOOKS.get(T); const W = (n) => fwallOf(n), HIMs = FHIM(), ROAD = FROADB(), win = HILL54.win || W('meiling'), all = (n, w) => [[HIMs, T.zv54f1 + 0.15 + w, T.js54f2 - 0.6], [HIMs, T.zv54f2 + 0.1 + w, T.js54f5 - 0.1]], fl = T.ry54f1 + 1.25;
      const L = {
        jason: [[W('jason'), -2, T.rs54f1 - 0.6], ['meiling', T.rs54f1 - 0.6, T.rs54f1 + 1.6, 0.7], [W('jason'), T.rs54f1 + 2.5, T.bn54f1 + 0.4], ['benny', T.bn54f1 + 3.2, T.laugh + 0.8, 0.8], [win, T.panes - 0.4, T.ml54f3 + 1.6], [HIMs, T.zv54f1 + 0.4, T.js54f2 - 0.7, 0.8], [W('jason'), T.js54f2 - 0.45, T.ly54f1 + 0.3], ['lily', T.ly54f1 + 0.3, T.zv54f2 - 0.2, 0.9], ['zavier', T.zv54f2 - 0.1, T.zv54f3 + 0.2, 0.8], ['ryan', fl + 0.3, T.nobody + 0.6, 0.9], [fDown('jason'), T.nobody + 0.9, T.js54f3 - 0.5, 0.6], ['meiling', T.js54f3 + 0.1, T.ds54f1 + 0.6, 0.8], [W('jason'), T.zv54f4 + 3.4, T.zv54f4 + 5.2, 0.9, 0.7, 0.7]],
        meiling: [[W('meiling'), -2, T.ml54f1 + 1.6], [win, T.ml54f1 + 2.0, T.ml54f3 + 1.2], [fDown('meiling'), T.ml54f3 + 1.5, T.zv54f1, 0.6], ...all('meiling', 0.21), ['jason', T.js54f2 - 0.1, T.ly54f1 + 0.6, 0.8], ['jason', T.js54f5, T.zv54f8 + 1.0, 0.8], ['ryan', fl + 0.1, T.nobody + 0.9, 0.9], [fDown('meiling'), T.nobody + 1.2, T.js54f3 - 0.2, 0.6], ['jason', T.js54f3 + 0.35, T.ds54f1 + 1.0, 0.8]],
        rose: [[W('rose'), -2, T.js54f1 + 1.4], ['benny', T.bn54f1 + 2.2, T.js54f4 + 0.4, 0.8], ['jason', T.js54f4 + 0.6, T.js54f4 + 2.6, 0.9], ['benny', T.js54f4 + 2.9, T.ml54f1 + 0.4, 0.8], ...all('rose', 0.07), ['jason', T.js54f2 + 0.3, T.ly54f1 + 0.4, 0.8], ['ryan', fl, T.nobody + 0.7, 0.9], [fDown('rose'), T.nobody + 1.0, T.bn54f3 - 1.2, 0.6], [ROAD, T.bn54f3 - 0.6, T.zv54f4 + 2, 0.8]],
        benny: [[W('benny'), -2, T.bn54f1 + 2.0], ['rose', T.bn54f1 + 3.1, T.js54f4 - 0.1, 0.7], ['jason', T.js54f4 + 0.9, T.js54f4 + 2.2, 0.8], [W('benny'), T.js54f4 + 2.6, T.bn54f2 + 1.0, 0.8], ['jason', T.bn54f2 + 1.3, T.laugh + 1.6, 0.8], ...all('benny', 0.14), ['ryan', fl + 0.15, T.nobody + 4.4, 0.9], ['ryan', T.ry54f2 - 0.2, T.bn54f3 + 2.6, 0.8]],
        lily: [[W('lily'), -2, T.js54f1 + 2.2], ['ryan', T.rs54f1 + 0.2, T.rs54f1 + 2.6, 0.9], [W('lily'), T.bn54f1 + 0.6, T.bn54f1 + 4.6], ['benny', T.js54f4 + 0.4, T.laugh + 0.9, 0.8], ...all('lily', 0.28), ['jason', T.js54f2 + 0.2, T.zv54f2 - 0.2, 0.9], ['ryan', T.zv54f9 + 0.5, T.nobody + 0.8, 0.9], [ROAD, T.nobody + 1.2, T.ry54f2 - 0.1, 0.9], ['ryan', T.ry54f2 + 0.05, T.ry54f2 + 1.6, 0.8]],
        ryan: [[ROAD, -2, T.zv54f9 + 1.6, 0.85], ['benny', T.ry54f1 + 0.85, T.ry54f1 + 3.0, 1.1, 0.6], [ROAD, T.nobody + 0.5, T.ry54f2 - 0.5, 0.85, 1.2], ['lily', T.ry54f2 - 0.3, T.ry54f2 + 0.9, 0.8, 0.5], ['benny', T.bn54f3 + 0.2, T.bn54f3 + 2.4, 1.0], [ROAD, T.js54f3, T.zv54f4 + 3.6, 0.85]],
        ravi: [[W('ravi'), -2, T.bn54f1 + 0.4], ['benny', T.bn54f1 + 1.2, T.laugh + 1.0, 0.9], ...all('ravi', 0.35), ['jason', T.js54f2 + 0.5, T.ly54f1 + 0.6, 0.9], ['ryan', fl + 0.35, T.nobody + 1.0, 0.9], ['mala', T.nobody + 1.3, T.ly54f2 + 1.6, 0.7]],
        mala: [['ravi', -2, T.rs54f1 - 0.4, 0.7], [W('mala'), T.rs54f1 + 0.2, T.bn54f1 + 0.2], ['benny', T.bn54f1 + 1.6, T.laugh + 1.3, 0.9], ...all('mala', 0.42), ['jason', T.js54f2 + 0.4, T.ly54f1 + 0.5, 0.9], ['ryan', fl + 0.2, T.nobody + 1.0, 0.9], ['ravi', T.nobody + 1.25, T.ly54f2 + 1.4, 0.7]],
        desmond: [[W('desmond'), -2, T.rs54f1 + 1.0], [ROAD, T.bn54f1 + 0.5, T.js54f2 + 0.2, 0.8], ['jason', T.js54f2 + 0.4, T.ly54f1 + 0.6, 0.9], [HIMs, T.zv54f2 + 0.3, T.zv54f2 + 2.0, 0.9], [ROAD, T.zv54f2 + 2.8, fl - 0.2, 0.8], ['ryan', fl + 0.25, T.nobody + 0.6, 0.9], [ROAD, T.nobody + 1.0, T.js54f3 - 0.3, 0.8], ['zavier', T.js54f3 + 0.7, T.zv54f4 + 0.5, 0.8]] };
      FLOOKS.set(T, L); return L; }
    function fenceLooks(t, T) {
      if (T.vision != null && t >= T.vision) { fenceWaits(t, T); return; }
      const L = fenceSees(T); for (const n of FENCE.order) for (const [to, a, b, reach = 0.8, inn = 0.9, out = 1.0] of L[n]) lookIn(n, to, t, a, b, reach, inn, out);
      looksLay();
    }"""+s[j:]
wr('c_yhome.js',s)
# ---------------- their arms
s=rd('c_yways.js'); i=s.index("      /* THE FENCE: who has no telephone in the hand"); j=s.index("return W; },\n",i)+len("return W; },\n")
s=s[:i]+"""      /* THE FENCE: three of the ten have a way of standing with their arms, no two the same (a judge of the opening: "six people hold nearly the same crossed hands"): Auntie Lily's hands together till she goes to her boy, Mala's hand at her elbow, Ravi's on his belt; the others' hang, or a recorded take has them, or a telephone; and where they have stopped and wait for him, let go again before play has them */
      fence: (T) => { const t0 = T.zv54f4, cut = T.vision != null ? T.vision : T.end, W = { lily: [[-9, T.ly54f2 - 2.3, 'Front', 0]] }; for (const n of ['ravi', 'mala']) W[n] = [[-9, t0 + FGO[n].go - WAYDN - 0.1, WAY54[n], 0]]; if (T.end - cut > 4) for (const n of ['ravi', 'mala', 'rose']) (W[n] = W[n] || []).push([cut, T.end - WAYDN - 0.35, WAY54[n], 1]); return W; },
"""+s[j:]
wr('c_yways.js',s)
# ---------------- he
s=rd('c_zzahim.js')
i=s.index("himFence54 = (T) => [["); j=s.index("];\n",i)+3
s=s[:i]+"himFence54 = (T) => [[T.zv54f2 - 0.2, T.zv54f3 - 0.16, 'jason'], [T.zv54f3 - 0.16, T.zv54f3 + 0.35, [-2.2, 0.9, -172.4]], [T.zv54f3 + 0.35, T.zv54f3 + 2.9, HIMHOUSE54], [T.zv54f3 + 2.9, T.zv54f3 + 3.6, [-1.4, 0.7, -171.6]], [T.zv54f3 + 3.6, T.js54f3 - 0.2, 'ryan'], [T.js54f3 - 0.2, T.zv54f4 - 0.2, 'desmond'], [T.zv54f4 - 0.2, T.back - 0.1, 'lily']];\n"+s[j:]
i=s.index("    const himFeels54 = (T) => {"); j=s.index("\n",i)+1
s=s[:i]+"""    /* (what the house does to him, and he keeps it: his eyes go up to it and find nothing; a breath; he swallows; the mouth shut. Then they come down, and stop on the boy: the brow lets go) */
    const himFeels54 = (T) => { const u = T.zv54f3 + 0.35, e = T.zv54f3 + 3.5; return [{ t: u + 0.35, to: e, a: 0.9, b: 0.6, v: { browInnerUp: 0.30, browDownLeft: 0.12, browDownRight: 0.12 } }, { t: u + 0.7, to: u + 1.7, a: 0.6, b: 0.7, v: { jawOpen: 0.06, mouthFunnel: 0.04 } }, { t: u + 1.9, name: 'swallow', k: 1 }, { t: u + 2.2, to: e, a: 0.6, b: 0.6, v: { mouthPressLeft: 0.20, mouthPressRight: 0.20 } }, { t: T.zv54f9 - 0.5, to: T.zv54f9 + 1.9, a: 0.6, b: 0.8, v: { browInnerUp: 0.22 } }]; };
"""+s[j:]
s=one(s,"[T.js54f2 - 0.15, null], [T.back + 0.02,","[T.js54f2 - 0.15, null], [T.zv54f2 - 0.25, { x: -3.0, z: -174.12, ry: 1.64 }], [T.zv54f3 - 0.25, { x: -3.0, z: -174.12, ry: 0.10 }], [T.ry54f1 - 0.6, { x: -3.0, z: -174.12, ry: 0.86 }], [T.back + 0.02,")
wr('c_zzahim.js',s)
# ---------------- their faces
s=rd('c_zzface.js')
s=one(s,"fence: { ryan: [['bn54f1', 3.9, 6.7]] }","fence: { ryan: [['laugh', -0.2, 2.3], ['ry54f1', -0.7, 3.2]], meiling: [['ml54f2', -0.5, 1.2], ['ml54f3', -0.6, 1.0]], desmond: [['ds54f2', -0.5, 1.0], ['ds54f1', -0.5, 1.0]], jason: [['js54f5', -0.5, 1.0], ['js54f3', -0.5, 1.0]], lily: [['ly54f2', -0.6, 1.2]], benny: [['bn54f1', -0.6, 1.0], ['bn54f3', -0.6, 1.2]] }")
s=one(s,"fence: { ryan: [['js54f2', 0.9, 'js54f3', 0.4, HELD54, 0.7, 0.9],","fence: { ryan: [['js54f2', 0.9, 'zv54f9', 0.4, HELD54, 0.7, 0.9],")
s=one(s,"        fence: { ...hall, ryan:","        fence: { ...hall, benny: [back, ['ry54f1', 1.7, 'frightened', 0.55]], rose: [back, ['ry54f1', 1.6, 'frightened', 0.45]], lily: [['uneasy', 0.4], ['js54f2', 1.0, 'frightened', 0.6], ['ry54f1', 1.5, 'frightened', 0.8]], meiling: [back, ['ml54f2', 0.2, 'uneasy', 0.6], ['ml54f3', 0.2, 'frightened', 0.6]], ryan:")
s=one(s,"jason: [back, ['js54f3', 0.4, 'doubtful', 0.4]]","jason: [back, ['js54f3', 0.4, 'doubtful', 0.4], ['zv54f4', 0.6, 'uneasy', 0.7]]")
wr('c_zzface.js',s); print('ok')
