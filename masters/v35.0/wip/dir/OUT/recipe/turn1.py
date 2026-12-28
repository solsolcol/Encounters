"""turn1.py: THE TURN to the new talk: laid after the fence's three (fence.sh runs it as fence9)"""
import os
P='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def rd(f): return open(P+f,encoding='utf-8').read()
def wr(f,s): open(P+f+'.n','w',encoding='utf-8').write(s); os.replace(P+f+'.n',P+f)
def one(s,a,b): assert s.count(a)==1,(s.count(a),a[:150]); return s.replace(a,b)
# ---- the eight, going home
s=rd('c_ygait.js'); i=s.index("    /* THEY STOP INTO THE PICTURE (the turn's first second"); j=s.index("LINE.back.forEach((n) => { if (TSTOP[n]) journeyF(cast[n], TSTOP[n], t); }); }",i)+len("LINE.back.forEach((n) => { if (TSTOP[n]) journeyF(cast[n], TSTOP[n], t); }); }")
s=s[:i]+"""/* NEARLY HOME (28 Dec 2026, to the talk written again whole, R300: "Tomorrow morning nobody call me before ten."). The film begins before the turn: the eight go home along the path, everybody talking; the boy has stopped, behind them, and we see it and they do not. At the sound of his torch on the path they stop one after another where they will stand (STOOD54), and come round: Auntie Lily first,
       who had called him and had no answer. TGO: [how long after the torch falls each stands, metres a second]. And MEI LING, when he has said it, comes a step behind Jason, where she was not before */
    const TGO = { lily: [0.40, 1.04], benny: [0.55, 1.02], desmond: [0.65, 1.0], jason: [0.8, 1.05], ravi: [0.95, 1.0], rose: [1.05, 1.03], mala: [1.2, 1.0], meiling: [1.3, 1.03] };
    const TSIDE = { lily: 0.34, rose: -0.27, benny: -0.2 };      // (metres across the path while they walk: the two aunties side by side, he behind them)
    let TSTOP = null, TSTOPT = null;
    function turnWays(T) { if (TSTOP && TSTOPT === T) return TSTOP; TSTOPT = T; TSTOP = {};
      LINE.back.filter(m => m !== 'ryan').forEach((n, i) => { const q = turnSpot(i), [late, v] = TGO[n], m = v * (T.fell + late + 0.75), s0 = q.s + m, d0 = TSIDE[n] != null ? TSIDE[n] : q.d * 0.8, way = []; for (let a = 1.4; a < m - 0.3; a += 1.4) way.push(roadPos(s0 - a, lp(d0, q.d, smo(c01((a - m + 3.2) / 2.6))))); way.push(roadPos(q.s, q.d)); const jq = turnSpot(LINE.back.filter(m => m !== 'ryan').indexOf('jason'));
        TSTOP[n] = journey(n, { at: roadPos(s0, d0), ry: faceIn(s0) + Math.PI, from: -1.2, to: T.end + 0.3, off: i * 0.37, beat: 0.5 * (i % 2), side: i % 2 ? 1 : -1, takes: n === 'jason' ? [['Away_1', T.ry54t2 + 0.2, T.ry54t2 + 3.3, 0, 0.5, 0.6]] : null,
          acts: [{ t: -1.15, go: way, v, up: 0.25, down: 0.7, then: q.ry }].concat(n === 'meiling' ? [{ t: T.ry54t1 + 0.3, go: [roadPos(jq.s - 1.0, jq.d - 0.34)], v: 0.95, up: 0.4, down: 0.6, then: jq.ry + 0.1 }] : []) }); });
      return TSTOP; }
    function turnStopF(t) { const W = turnWays(TN54); LINE.back.forEach((n) => { if (W[n]) journeyF(cast[n], W[n], t); }); }"""+s[j:]
wr('c_ygait.js',s)
# ---- his torch, the boy, his own eyes' clock
s=rd('c_yfilm.js')
s=one(s,"""      boyUp(1, 0.9 + 0.1 * smo(c01(t / 16)));
    }""","""      boyUp(1, 0.9 + 0.1 * smo(c01(t / 30))); torchFell(t, TN54.fell); turnLooks(t, TN54);
    }
    /* HIS TORCH FALLS (28 Dec 2026): till then the light in his hand hangs like the others'; it is on the path with the sound, and rolls a hand's breadth more to where play has it lie (c_zgame.js bossMake), its light with it. Nothing else of the tree's hold is seen here */
    function torchFell(t, t0) { if (t < t0) { if (RB.g) { RB.g.visible = false; RB.g.position.set(0, 0, 0); } return; } bossMake(); RB.g.visible = true; for (const S of RB.strands) { S.st = 'off'; smokeHide(S); } for (const Q of RB.runners) { Q.on = false; Q.burn = -9; runnerLay(Q); }
      const u = c01((t - t0) / 0.9), k = 0.24 * (1 - u) * (1 - u) * (1 - u), R = TURNAT.ryan.ry; RB.g.position.set(Math.cos(R) * -k, 0, Math.sin(R) * k); }""")
i=s.index("      const keys = [\n        /* (half round, back down the path."); j=s.index("        keyAt(T.end, 'hand', eye, rface, { fp: 72, fd: 72 })\n      ];",i)
b=s[i:j]
b=b.replace("keyAt(0, 'tree', eye, treeAt, { cut: true, fp: 66, fd: 56 }),","keyAt(0, 'tree', eye, treeAt, { cut: true, fp: 66, fd: 56 }), keyAt(E0, 'tree', eye, treeAt, { cut: true, fp: 66, fd: 56 }),").replace("keyAt(1.5, 'ryan'","keyAt(E0 + 1.5, 'ryan'").replace("keyAt(T.above - 0.01, 'ryan', eye, rface, { fp: 52, fd: 42 }),","keyAt(E0 + 6.95, 'ryan', eye, rface, { fp: 52, fd: 42 }),")
assert b.count('E0')==3+0,b.count('E0')
s=s[:i]+"      const E0 = T.ry54t1 - 2.5;      // (Chad's own picture of the boy's back stays to the frame what it was, on a clock that begins later: he spoke at 2.5)\n"+b+s[j:]
s=one(s,"      return stubFilm('turn', keys, [[0, 'TREE']], (t) => { turnF(t); });","      return stubFilm('turn', keys, [[0, 'TREE']], (t) => { turnF(t); }, null, () => { if (RB.g) RB.g.position.set(0, 0, 0); });")
wr('c_yfilm.js',s)
# ---- where they look
s=rd('c_yhome.js'); a="    function fenceLooks(t, T) {"
s=one(s,a,"""    /* THE TURN: going home nobody looks round; then all of them at the boy, and nobody up. "I'm not joking.": then they cannot look at him either */
    const TLOOKS = new WeakMap();
    function turnSees(T) { let L = TLOOKS.get(T); if (!L) { const st = (n) => T.fell + TGO[n][0] + 0.5, dn = (n) => { const q = turnSpot(LINE.back.filter(m => m !== 'ryan').indexOf(n)), [x, z] = roadPos(q.s + 1.4, q.d * 0.7); return [x, 0.3, z]; }, E = T.end + 1, z1 = T.ry54t2 + 1.0;
        L = { rose: [['benny', T.rs54t1 - 0.2, T.rs54t1 + 1.7, 0.6], ['ryan', st('rose'), E]], benny: [['rose', T.rs54t1 + 0.5, T.ly54t1 + 0.6, 0.6], ['ryan', st('benny'), E]], lily: [[[9.6, 1.3, 14], T.ly54t1 - 1, T.ly54t1 + 1.6, 0.5], ['ryan', T.fell - 0.35, E, 0.95, 0.5]],
          jason: [['ryan', st('jason'), z1 + 0.2], ['ryan', z1 + 3.4, E]], meiling: [['ryan', st('meiling'), z1], [dn('meiling'), z1 + 0.5, E, 0.6]], ravi: [['ryan', st('ravi'), E]], mala: [['ryan', st('mala'), z1 + 0.6], ['ravi', z1 + 1.0, E, 0.7]], desmond: [['ryan', st('desmond'), T.ry54t1 + 2.2], [dn('desmond'), T.ry54t1 + 2.7, E, 0.6]] }; TLOOKS.set(T, L); } return L; }
    function turnLooks(t, T) { const L = turnSees(T);
      for (const n in L) for (const [to, a, b, reach = 0.8, inn = 0.8, out = 0.9] of L[n]) lookIn(n, to, t, a, b, reach, inn, out); looksLay(); }
"""+a)
wr('c_yhome.js',s)
# ---- he
s=rd('c_zzahim.js')
s=one(s,"[T.past, null]], A: himMorning54('A')","[T.past, null]], turn: (T) => { const A = TURNAT.A, R = TURNAT.ryan, home = faceIn(STATION.turn.at.s) + Math.PI, boy = Math.atan2(R.x - A.x, R.z - A.z); return [[T.fell - 0.4, { x: A.x, z: A.z, ry: home }], [T.fell + 0.1, { cut: false, x: A.x, z: A.z, ry: boy }]]; }, A: himMorning54('A')")
s=one(s,"turn: (T) => [[0, T.zv54t1 + 1.55, 'ryan'],","turn: (T) => [[T.fell + 0.05, T.zv54t1 + 1.55, 'ryan'],")
wr('c_zzahim.js',s)
# ---- their faces
s=rd('c_zzface.js')
s=one(s,"        turn: { ...lag([['uneasy', 0.8], ['ry54t1', 1.6, 'frightened', 0.9]]), ryan:","        turn: { ...lag([['calm', 0.5], ['fell', 0.4, 'uneasy', 0.8], ['ry54t1', 1.6, 'frightened', 0.9]]), benny: [rest, ...laugh('bn54t1', -0.3, 0.5, 0.45), ['fell', 0.6, 'uneasy', 0.8], ['ry54t1', 1.9, 'frightened', 0.8]], rose: [rest, ...laugh('rs54t1', -0.2, 0.9, 0.45), ['fell', 0.9, 'uneasy', 0.8], ['ry54t1', 1.7, 'frightened', 0.9]], lily: [rest, ['ly54t1', 1.7, 'uneasy', 0.6], ['fell', 0.2, 'concerned', 0.9], ['ry54t1', 1.5, 'frightened', 1.0]], ryan:")
wr('c_zzface.js',s)
# ---- the pictures
s=rd('z_shots.js'); i=s.index("      /* ---------------------------------------------------------------- THE BOY SAYS IT."); j=s.index("      /* ---------------------------------------------------------------- A · DON'T LOOK.",i); old=s[i:j]
k=old.index("        { t: T.back, wide:"); keep=old[k:]
s=s[:i]+"""      /* ---------------------------------------------------------------- THE BOY SAYS IT. Everybody is home already in their heads; one has stopped, and we know it before they do: that is the fear of the whole chapter. Then his back; what it does to them; from where it sits; his face; and the face of the one who knows that look from the inside */
      turn: (T) => [
        { t: 0, with: 'lily', from: 'before', far: [2.7, 2.6], aside: [0.02, 0.0], up: -0.03, fov: [45, 26], x: [0.5, 0.48], focus: 'lily', soft: 0.6, rack: [[T.bn54t1 + 0.05, 'benny'], [T.rs54t1 - 0.1, 'rose'], [T.ly54t1 - 0.15, 'lily']], out: ['meiling', 'jason', 'desmond', 'ravi', 'mala', 'zavier'], key: { at: [10.93, 6.2, 19.21], far: 26, color: LAMP, wide: 40 }, why: 'ONE PICTURE, the lens going home before them: the old ones, merry, nearly there; and far back behind them, soft, one light that does not come on. It gets smaller. She calls him without looking round. No answer; two more steps; and her smile goes' },
        { t: T.fell - 0.02, wide: [10.05, 0.28, -22.3], at: [[12.21, 0.28, -12.54], [11.79, 0.54, -12.45]], fov: [38, 28], hand: 0, focus: 'zavier', soft: 0.7, why: 'WHAT TURNED THEM ROUND: his torch on the ground, still burning, and two feet that do not go to it; and up the path, small, in the light, one after another they stop' },
        { t: T.ry54t1 - 0.15, eyes: true, why: 'what he sees: the boy\\'s back on the path under the great limb: it is said without a face' },
        { t: T.js54t1 - 0.15, wide: [[11.55, 1.5, -11.7], [11.3, 1.5, -11.95]], at: [[11.87, 1.45, -7.6], [11.75, 1.44, -7.6]], fov: [25, 22], key: { at: [14.98, 6.2, -11.08], far: 6, color: LAMP, wide: 50 }, focus: 'jason', out: ['zavier'], why: 'a grin that does not hold; she has come a step behind him, where she was not before; one looks at the ground. All of them look at the boy, and nobody up' },
        { t: T.above, wide: [9.62, 5.2, -22.4], at: [11.02, 1.34, -19.5], fov: [19, 12.5], hand: 0, focus: 'ryan', why: 'FROM WHERE IT SITS: the chapter\\'s own cut from above; and his face is lifted to us, and he says it to us. His eyes do not come down' },
"""+keep+s[j:]
wr('z_shots.js',s)
# ---- what it is heard as
s=rd('z_sound.js')
s=one(s,"          under: [[0, { tree: 1, feet: 0 }, 0.5], [T.above - 0.01,","          under: [[0, { tree: 0.35, ins: 0.5, stalls: 0.25, feet: 1 }, 0.5], [T.ly54t1 + 1.6, { tree: 0.6, ins: 0.1, stalls: 0.1, feet: 1 }, 1.4], [T.fell + 0.02, { tree: 0.9, feet: 0.8 }, 0.1], [T.ry54t1 - 0.2, { tree: 1, feet: 0 }, 0.4], [T.above - 0.01,")
s=one(s,"          sfx: [[0.1, 'u54st4', 0.9, 0.35], [0.52, 'u54st1', 0.7, -0.3], [1.1, 'u54st3', 0.5, 0.15], [T.above + 0.9,","          sfx: [[T.fell, 'u54phone', 1, 0.05], [T.fell + 0.75, 'u54st4', 0.8, 0.35], [T.fell + 1.05, 'u54st1', 0.6, -0.3], [T.fell + 1.4, 'u54st3', 0.45, 0.15], [T.above + 1.9,")
wr('z_sound.js',s); print('turn ok')
