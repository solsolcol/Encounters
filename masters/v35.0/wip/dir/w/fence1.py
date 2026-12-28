import os,re
P='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def rd(f): return open(P+f,encoding='utf-8').read()
def wr(f,s): open(P+f+'.n','w',encoding='utf-8').write(s); os.replace(P+f+'.n',P+f)
def one(s,a,b): assert s.count(a)==1,(s.count(a),a[:150]); return s.replace(a,b)
def cut(s,a,b,new,after=True):
    i=s.index(a); assert s.count(a)==1,(s.count(a),a[:120]); j=s.index(b,i)+(len(b) if after else 0); return s[:i]+new+s[j:]
# ---------------- c_yfilm.js
s=rd('c_yfilm.js')
s=one(s,"return { n, run: !!(o.run","return { n, run: !!(o.run") if False else s
s=one(s,"J = { n, run: !!(o.run && GOES54[n].r),","J = { n, takes: o.takes || null, run: !!(o.run && GOES54[n].r),")
s=one(s,"      if (!G) { pose(P, rk, restSec(P, t + J.off), true); return; }\n      legsF(P, G, ph, mv, b,",
"""      if (!G) { pose(P, rk, restSec(P, t + J.off), true); return; }
      /* (RECORDED PEOPLE: while somebody stands, a take of a real person who listens, answers, is caught out may be on them (MOVE's, masters/v32.0/people/moves.sh; `takes`: [the take, from which second, to which, from which second of it, in, out]); never while the legs go) */
      { const q = J.takes && mv < 0.002 ? takeOn(P, J, t) : null; if (q) { if (onTwo(P)) restF(P, restSec(P, t + J.off), J.legs.length ? legK(J.legs, t - J.from) : 0, q[0], q[1], q[2]); else pose(P, rk, restSec(P, t + J.off), true, q[0], q[1], q[2]); return; } }
      legsF(P, G, ph, mv, b,""")
s=one(s,"    function journeyF(P, J, t) {\n","""    function takeOn(P, J, t) { for (const [take, a, b, at = 0, inn = 0.6, out = 0.7] of J.takes) if (t > a && t < b + out && P.acts[take]) { const k = smo(c01((t - a) / inn)) * (1 - smo(c01((t - b) / out))); if (k > 0.002) return [take, k, Math.min(t - a + at, P.acts[take].getClip().duration - 0.01)]; } return null; }
    function journeyF(P, J, t) {
""")
s=one(s,"lily: [-8.0, 0.3, -10], ryan: [-8.75, 0.75, 64]","lily: [-8.0, 0.3, -10], ryan: [-8.75, 0.75, 120]"); m=re.search(r"ravi: \[-7\.2, 2\.4, 10\], mala: \[-7\.95, 2\.15, 16\]",s); assert m; s=s.replace(m.group(0),"ravi: [-6.95, 1.75, 10], mala: [-7.65, 1.5, 16]")      # (the couple a step in from the road: seen from the trees they hid Master Zavier)
s=cut(s,"    /* (JASON WOULD GO UP: he sets one foot for the stair","desmond: (T, q) => [{ t: T.js54f2 + 0.4, face: q.ry - 1.05 }, { t: T.zv54f2 + 1.3, face: q.ry }] };\n",
"""    /* WHAT THEY DO BEFORE THEY GO HOME (28 Dec 2026, to the talk written again whole, R300). JASON cannot stand still: he comes round to Uncle Benny's shoulder to ask it ("Got see anything or not, that time?"), has his laugh, and goes back to the stair; sets one foot for it, and "We stop here. Nobody goes up."; he calls from there, and at his name comes off it. DESMOND has turned his back to the house before
       the second joke, and looks at the road home: he asks about the curtain so; half round as Jason shouts; and round to Master Zavier for "Can go?". At "flowers" they stop, all of them; the first who moves is AUNTIE LILY: she comes to her boy, and her hand is on his arm. UNCLE BENNY turns to the boy to say his line; AUNTIE ROSE has turned for home before he says it */
    const FJB = [1.26, -171.08], FACTS = {
      jason: (T, q) => [{ t: T.bn54f1 + 0.5, go: [[-0.45, -173.95], [0.85, -172.5], [1.42, -171.66], FJB], v: 1.35, up: 0.5, down: 0.8, then: -1.25 }, { t: T.laugh + 0.8, go: [[1.3, -171.75], [0.8, -172.6], [-0.4, -173.95], [q.x, q.z]], v: 1.3, up: 0.6, down: 0.8, then: q.ry },
        { t: T.zv54f1 - 0.6, step: [-0.44, 0.10], secs: 0.75 }, { t: T.ly54f1 + 0.45, step: [0.44, -0.10], secs: 0.9 }],
      desmond: (T, q) => [{ t: T.js54f4 + 0.9, face: 0.42 }, { t: T.js54f2 + 0.45, face: 1.7 }, { t: T.zv54f2 + 1.3, face: 0.42 }, { t: T.js54f3 - 0.3, face: -2.55 }],
      lily: (T) => [{ t: T.ly54f2 - 1.55, face: 1.10 }, { t: T.ly54f2 - 1.45, step: [0.16, 0.05], secs: 0.95 }], benny: (T) => [{ t: T.ry54f2 - 0.6, face: 0.70 }], rose: (T) => [{ t: T.bn54f3 - 1.0, face: 0.62 }] };
    const FTAKES = {
      jason: (T) => [['Tell_4', T.js54f4 - 0.35, T.bn54f2 - 0.3, 2.3], ['Away_1', T.js54f5 - 0.25, T.js54f5 + 2.9], ['Tell_2', T.js54f3 - 0.75, T.ds54f1 + 0.2, 0.3]],
      benny: (T) => [['Tell_3', T.bn54f1 + 0.1, T.js54f4 - 0.7], ['Listen_F1', T.js54f4 - 0.1, T.laugh + 1.9, 0, 0.8]],
      ryan: (T) => [['Listen_3', T.ml54f1, T.zv54f9 + 0.6], ['Tell_3', T.ry54f1 - 0.1, T.nobody + 1.2, 0.1]],
      lily: (T) => [['Take_Hand', T.ly54f2 - 0.35, T.ry54f2 + 0.9, 0, 0.3, 0.6]], desmond: (T) => [['Tell_1', T.ds54f1 + 1.2, T.ds54f1 + 2.6, 0, 0.3, 0.4]] };
""")
s=one(s,"acts: (FACTS[n] && T.zv54f1 != null ? FACTS[n](T, q) : []).concat(","takes: FTAKES[n] ? FTAKES[n](T) : null, acts: (FACTS[n] ? FACTS[n](T, q) : []).concat(")
# the telephones
s=cut(s,"js = FENCE.at.jason, ds = FENCE.at.desmond,","home = P3(S - 9, -0.4, 0.03);","js = FENCE.at.jason, ds = FENCE.at.desmond, ml = FENCE.at.meiling, own = (q, k, ry = q.ry) => [q.x + Math.sin(ry) * k, 0.03, q.z + Math.cos(ry) * k], home = P3(S - 9, -0.4, 0.03), jb = own({ x: FJB[0], z: FJB[1] }, 1.5, -1.25), dh = own(ds, 1.15, 0.42), win = HILL54.win || top;")
i=s.index("      return { jason: [[0, one], [1.4, one]"); j=s.index("[T.zv54f4 + 1.5, own(ds, 1.2)]] }; }",i)+len("[T.zv54f4 + 1.5, own(ds, 1.2)]] }; }")
s=s[:i]+"""      return { jason: [[0, one], [1.4, one], [3.0, two], [4.8, three], [T.js54f1 + 1.6, two], [T.bn54f1 + 0.3, two], [T.bn54f1 + 1.5, jb], [T.laugh + 0.9, jb], [T.laugh + 2.2, own(js, 1.3, 0.6)], [T.ml54f2, own(js, 1.3)], [T.ds54f2, three], [T.panes + 0.55, three], [T.panes + 1.25, win], [T.panes + 2.0, win], [T.ml54f3 + 1.0, two], [T.zv54f1 - 0.5, one], [T.zv54f1 + 1.6, one], [T.js54f2 - 0.1, two], [T.js54f2 + 0.35, wall], [T.js54f2 + 1.05, up], [T.js54f2 + 1.35, up], [T.ly54f1 + 0.1, wall], [T.ly54f1 + 0.75, own(js, 1.3)], [T.js54f3 - 0.35, own(js, 1.3)], [T.js54f3 + 0.45, two], [T.zv54f4 + 0.4, one], [T.zv54f4 + 1.5, own(js, 1.2)]],
        meiling: [[0, foot], [2.4, foot], [5.0, low], [T.rs54f1, low], [T.bn54f1 + 1.5, top], [T.ml54f1 - 0.35, top], [T.ml54f1 + 0.5, bd], [T.ml54f1 + 1.9, bd], [T.ml54f1 + 3.2, win], [T.ml54f3 + 0.5, win], [T.ml54f3 + 2.0, own(ml, 1.2)], [T.zv54f1 + 0.9, own(ml, 1.2)], [T.zv54f1 + 2.0, foot], [T.nobody + 0.8, foot], [T.nobody + 2.2, own(ml, 1.1)], [T.zv54f4 + 1.5, own(ml, 1.2)]],
        desmond: [[0, own(ds, 1.0)], [T.js54f4 + 0.9, own(ds, 1.0)], [T.js54f4 + 2.0, dh], [T.js54f2 + 0.3, dh], [T.js54f2 + 1.3, own(ds, 1.15, 1.7)], [T.zv54f2 + 1.3, own(ds, 1.15, 1.7)], [T.zv54f2 + 2.3, dh], [T.js54f3 - 0.3, dh], [T.js54f3 + 0.9, own(ds, 1.1, -2.55)], [T.zv54f4 + 0.6, own(ds, 1.1, -2.55)], [T.zv54f4 + 1.8, home]] }; }"""+s[j:]
i=s.index("    const FPUP = { jason: [1, (T) =>"); j=s.index("FPLOW = 0.26;",i)+len("FPLOW = 0.26;")
s=s[:i]+"""    const FPUP = { jason: [1, (T) => [[T.bn54f1 + 0.4, T.ds54f2 - 0.9], [T.zv54f2 + 0.7, T.js54f3 - 0.5]]], meiling: [0.88, (T) => [[T.ml54f3 + 1.1, T.zv54f1 + 0.9], [T.nobody + 0.7, 1e9]]], desmond: [0.62, (T) => [[T.nobody + 2.4, 1e9]]] }, FPLOW = 0.26;      // ([from, to] in which the arm is let sink)"""+s[j:]
s=one(s,"[hi, F] = FPUP[n], [s0, s1] = F(T);","[hi, F] = FPUP[n];")
s=one(s,"const up = (1 - smo(c01((t - s0) / 0.9)) * (1 - smo(c01((t - s1) / 0.9)))), k = lp(FPLOW, hi, up) * all;","const up = F(T).reduce((u, [s0, s1]) => u * (1 - smo(c01((t - s0) / 0.9)) * (1 - smo(c01((t - s1) / 0.9)))), 1), k = lp(FPLOW, hi, up) * all;")
# the pale cloth in one window, while her light is on it for the first time and never again
s=one(s,"waysLay('fence', t, FN54); fencePhones(t); }","waysLay('fence', t, FN54); fencePhones(t); if (HILL54.cloth) HILL54.cloth.visible = t > FN54.ml54f1 + 0.4 && t < FN54.ml54f2 - 0.1; }")
s=one(s,"() => { premOff(); beamsOff(); phonesUpOff(); HILL54.lit = 0; DBM.few = false; });","() => { premOff(); beamsOff(); phonesUpOff(); HILL54.lit = 0; DBM.few = false; if (HILL54.cloth) HILL54.cloth.visible = false; });")
wr('c_yfilm.js',s)
# ---------------- b_yhill.js: the cloth
s=rd('b_yhill.js')
a="        quadUV(mEnd, L3(-W2, 0, 0), L3(W2, 0, 0), L3(W2, EV, 0), L3(-W2, EV, 0));\n"
s=one(s,a,a+"""        /* (28 Dec 2026, the fence shot to the talk of R300: "Eh, that window still got curtain." "Where got curtain?" In one of the tall windows of the end wall, the nearest to the board, something pale hangs, a hand inside the opening, for the four seconds in which a light comes to it first; when it is looked for the window is as black as the others. Nobody speaks of it again) */
        { const u0 = 4.17, [c, x] = wCanvas(96, 192), r = rng(54991); x.clearRect(0, 0, 96, 192); for (let i = 0; i < 96; i++) { const f = 0.62 + 0.26 * Math.sin(i * 0.31) + 0.12 * Math.sin(i * 0.83 + 1), low = 178 - 9 * Math.abs(Math.sin(i * 0.12 + 0.6)) - r() * 5, v = 150 * f + 46; x.fillStyle = `rgba(${v | 0},${v * 0.97 | 0},${v * 0.88 | 0},${i < 3 || i > 92 ? 0.5 : 0.96})`; x.fillRect(i, 0, 1, low); }
          const mC = M({ map: tex(done(THREE, c, false)), transparent: true, roughness: 1, depthWrite: false }); mC.color.setRGB(0.62, 0.62, 0.60); const g = new THREE.BufferGeometry(), q4 = [L3(u0 + 0.05, 4.24, -0.02), L3(u0 + 0.50, 4.24, -0.02), L3(u0 + 0.50, 5.97, -0.02), L3(u0 + 0.05, 5.97, -0.02)]; g.setAttribute('position', new THREE.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap(i => q4[i]), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: 6 }, () => [-TB.tz, 0, TB.tx]).flat(), 3));
          const cl = new THREE.Mesh(g, mC); cl.name = 'the pale cloth'; cl.visible = false; cl.renderOrder = 1; gR.add(cl); HILL54.cloth = cl; HILL54.win = L3(u0 + 0.44, 5.1, 0); }
""")
wr('b_yhill.js',s)
print('ok')
