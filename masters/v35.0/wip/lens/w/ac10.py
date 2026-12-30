# ac10.py: ending A after its board a2: the shoes, the mud, the light behind him, everybody out of the door
import os
A='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/'; S=A+'masters/v32.0/parts/'
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p[-22:],s.count(a),a[:150]); s=s.replace(a,b)
    open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print(p[-22:],len(L))
Z=S+'z_shots_ac.js'
def line(p,start,new):      # one whole line of the list, found by how it begins
    s=open(p,encoding='utf-8').read(); L=s.split('\n'); k=[i for i,l in enumerate(L) if l.strip().startswith(start)]; assert len(k)==1,(start,len(k)); old=L[k[0]]; L[k[0]]=old[:len(old)-len(old.lstrip())]+new; open(p+'.n','w',encoding='utf-8').write('\n'.join(L)); os.replace(p+'.n',p)
line(Z,"const LISTEN = {","const LISTEN = { face: 'ryan', eye: [[300.72, 1.16, 3.14], [300.80, 1.16, 3.12]], size: [0.29, 0.35], x: [-0.06, -0.22], focus: 'ryan', key: { side: -46, up: 30, color: DAY, k: 1.2 } };")
line(Z,"const OVERHEAD = {","const OVERHEAD = { wide: [[299.22, 1.30, 2.92], [299.16, 1.30, 2.90]], at: [[300.80, 1.60, 3.78], [300.84, 1.58, 3.72]], fov: [36, 25], focus: 'zavier', key: { side: 40, up: 28, color: DAY, k: 1.15 } }, PANE = [298.65, 1.4, -0.9];      // (PANE: in his room, the two of them in one pane of his glass)")
line(Z,"{ t: T.zv54A15 + 1.75, wide:","{ t: T.zv54A15 + 1.75, wide: [[10.42, 0.13, -17.28], [9.9, 0.15, -16.1]], at: [[11.198, 0.614, -19.122], [10.777, 0.636, -18.969]], fov: [55, 39], hand: 0.15, focus: [11.17, 0.08, -18.5], rack: [[1.25, 'ryan']], key: { at: [10.2, 1.9, -16.2], far: 6, color: LAMP, wide: 70, k: 1.15 }, why: '\"Only my shoes. Come.\": from the ground: two white shoes on wet concrete; and over them, coming down to them, his face. No tree' },")
line(Z,"{ t: T.zv54A4 - 0.15, wide:","{ t: T.zv54A4 - 0.15, wide: [[9.4, 1.25, 37], [9.4, 1.25, 37]], at: [[8.73, 2.6, 5], [8.34, 1.7, 5]], to: { at: [[7.61, 2.6, 5], [7.22, 1.7, 5]] }, starts: 0, ends: 3.7, fov: [15, 7.4], hand: 0.15, focus: null, stand: { jason: [0.62, 0, 0], benny: [1.25, 0, 0], meiling: [-0.62, 0, 0] }, why: 'FROM FAR DOWN THE ROAD HOME, through a long lens: ten people, their eyes on the ground, coming, and coming, he and the boy among them; and over them, no smaller for all their walking, the tree. \"We did not approach it. We did not call out to it.\"' },")
line(Z,"{ t: T.zv54A4 + 3.55, wide:","{ t: T.zv54A4 + 3.55, wide: [[7.55, 0.17, 21.0], [7.55, 0.17, 21.0]], at: [[8.03, 0.52, 16.0], [8.03, 0.42, 16.0]], to: { at: [[7.375, 0.46, 16.0], [7.375, 0.36, 16.0]] }, starts: 0, ends: 3.3, fov: [40, 26], hand: 0.2, focus: 'zavier', key: { at: [7.6, 6.2, 18.6], far: 16, color: LAMP, wide: 60, k: 1.1 }, out: ['jason', 'desmond', 'benny', 'ravi', 'meiling', 'mala', 'rose', 'lily'], why: '\"We did not investigate.\": the road itself: two white shoes come, all but over us; and a step behind them two that go exactly where they went' },")
ed(Z,[
 ("at: [[9.60, 1.46, 4.75], [9.54, 1.44, 4.75]], to: { eye: [[8.44, 1.44, 9.79], [8.39, 1.44, 9.94]], at: [[8.89, 1.46, 8.79], [8.83, 1.44, 8.79]] }","at: [[9.70, 1.46, 4.75], [9.56, 1.46, 4.75]], to: { eye: [[8.44, 1.44, 9.79], [8.39, 1.44, 9.94]], at: [[8.99, 1.46, 8.79], [8.85, 1.46, 8.79]] }"),
 ("at: [[8.9, 0.75, 13.0], [8.7, 0.45, 13.0]], fov: [27, 17.5]","at: [[8.9, 0.75, 13.0], [8.7, -0.73, 13.0]], fov: [27, 17.5]"),
 ("wide: [[-2.0, 1.5, 83.5], [-2.12, 1.5, 83.62]], at: [[-0.83, 1.25, 82.31], [-0.86, 1.25, 82.28]]","wide: [[-2.265, 1.62, 82.57], [-2.41, 1.64, 82.60]], at: [[-0.90, 1.33, 82.33], [-0.93, 1.34, 82.25]]"),
 ("wide: [[0.95, 1.30, 81.3], [1.02, 1.30, 81.15]], at: [[0.10, 1.34, 83.9], [0.12, 1.34, 83.9]]","wide: [[0.95, 1.30, 81.3], [0.88, 1.30, 81.15]], at: [[0.10, 1.34, 83.9], [0.10, 1.34, 83.9]]"),
 ("wide: [[0.72, 1.62, 83.55], [0.1, 1.55, 86.6]], at: [[0.26, 1.52, 81.3], [0.12, 1.42, 81.3]]","wide: [[0.62, 1.72, 83.55], [0.1, 1.55, 86.6]], at: [[0.21, 1.50, 81.32], [0.12, 1.42, 81.3]]"),
 ("wide: [[-2.12, 1.58, 83.52], [-2.3, 1.58, 83.7]], at: [[-0.33, 1.5, 81.72], [-0.36, 1.5, 81.72]]","wide: [[-2.06, 1.58, 83.64], [-2.15, 1.6, 83.9]], at: [[-0.47, 1.5, 81.71], [-0.42, 1.5, 81.72]]"),
 ("wide: [[296.52, 1.64, 0.60], [296.86, 1.6, 0.62]], at: [[296.20, 1.30, -3.1], [296.14, 1.28, -3.1]], to: { eye: [[296.55, 1.64, 0.50], [296.80, 1.6, 0.38]] }","wide: [[296.52, 1.64, 0.60], [295.75, 1.62, 0.35]], at: [[296.20, 1.30, -3.1], [296.31, 1.28, -3.0]], to: { eye: [[296.55, 1.64, 0.50], [295.79, 1.62, 0.20]] }"),
 ("}, OVERHEAD, { eye: [299.35, 1.24, 3.66], fov: [36, 27] }),","}, OVERHEAD, { wide: [[299.50, 1.36, 3.04], [299.46, 1.36, 3.02]], at: [[300.80, 1.64, 3.78], [300.82, 1.62, 3.74]], fov: [33, 23] }),"),
 ("{ t: T.ry54A6 - 0.15, wide: [299.22, 1.4, -0.9], at: [[300.25, 1.2, 3.0], [300.03, 1.2, 3.0]]","{ t: T.ry54A6 - 0.15, wide: PANE, at: [[300.02, 1.2, 3.0], [299.85, 1.2, 3.0]]"),
 ("{ t: T.zv54A20 + 1.55, wide: [299.22, 1.4, -0.9], at: [[300.25, 1.2, 3.0], [300.03, 1.2, 3.0]]","{ t: T.zv54A20 + 1.55, wide: PANE, at: [[300.02, 1.2, 3.0], [299.85, 1.2, 3.0]]"),
 ("{ t: T.zv54A13 + 5.6, wide: [299.22, 1.4, -0.9], at: [[300.25, 1.2, 3.0], [300.03, 0.98, 3.0]]","{ t: T.zv54A13 + 5.6, wide: PANE, at: [[300.02, 1.2, 3.0], [299.85, 0.98, 3.0]]"),
 ("wide: [[300.12, 1.52, 1.42], [300.02, 1.52, 1.36]], at: [[300.84, 1.52, 3.28], [300.62, 1.50, 3.28]]","wide: [[299.55, 1.52, 1.42], [299.55, 1.52, 1.42]], at: [[300.71, 1.52, 3.75], [300.545, 1.50, 3.82]]"),
 ("wide: [[302.6, 1.5, 5.2], [302.6, 1.5, 5.3]], at: [[300.557, 1.32, 3.592], [300.52, 1.30, 3.66]]","wide: [[302.0, 1.5, 6.3], [302.0, 1.5, 6.3]], at: [[300.406, 1.32, 3.76], [300.24, 1.30, 3.87]]"),
 ("LISTEN, { eye: [[300.66, 0.92, 2.98], [300.74, 0.92, 2.96]] })","LISTEN, { eye: [[300.66, 0.92, 3.10], [300.74, 0.92, 3.08]] })"),
 ("wide: [[299.98, 1.0, 3.5], [299.98, 1.0, 3.5]], at: [[300.90, 0.02, 3.74], [300.90, 0.02, 3.74]], fov: [26, 17], hand: 0.35, out: ['lily', 'ryan'], focus: [300.92, 0.06, 3.76]","wide: [[299.85, 1.02, 3.46], [299.85, 1.02, 3.46]], at: [[300.76, 0.03, 3.75], [300.76, 0.03, 3.75]], fov: [38, 21], hand: 0.35, out: ['lily', 'ryan'], focus: [300.74, 0.06, 3.76]"),
 ("face: 'zavier', eye: [[299.42, 1.30, 3.30], [299.36, 1.30, 3.28]], size: [0.31, 0.37]","face: 'zavier', eye: [[299.42, 1.34, 3.12], [299.36, 1.34, 3.10]], size: [0.31, 0.37]"),
 ("wide: [[297.20, 1.6, 0.34], [297.42, 1.58, 0.42]], at: [[296.08, 1.36, -1.9], [296.20, 1.36, -1.9]]","wide: [[297.20, 1.6, 0.34], [297.42, 1.58, 0.42]], at: [[296.69, 1.38, -1.59], [296.20, 1.36, -1.9]]"),
 ("to: { eye: [[297.18, 1.59, 0.28], [297.36, 1.57, 0.28]] }, fov: [43, 28], focus: 'lily'","to: { eye: [[297.18, 1.59, 0.28], [297.36, 1.57, 0.28]] }, fov: [45, 28], focus: 'lily'"),
])
ed(S+'c_yzac.js',[
 # everybody out of the door before it shuts: the boy walks on down the corridor, and she has room behind him
 ("    const goAC = (k, T) =>","    MORNAT.outIn = Object.assign(MORNAT.outIn || {}, { A: { ryan: [HX + 1.6, -3.5], lily: [HX + 0.4, -3.35] }, C: { ryan: [HX + 1.6, -3.5], lily: [HX + 0.4, -3.35] } });      // (he had stopped a step past the door, in her way, and she stood in the room till it shut)\n    const goAC = (k, T) =>"),
 ("...door, [T.zv54A8 - 0.17,","...door, [T.zv54A8 - 0.17,") if False else ("...altar, ...pour,\n        /* \"And if I see it again?\": to the rail, and he says it to the trees; then round to the boy */","...altar, pour[0], [over, Object.assign({ ry: -102 * DEG, at: by }, RAILA)],\n        /* \"And if I see it again?\": he turns to the rail, and says it to the trees; then round to the boy */"),
 ("[T.ry54A9 + 2.75, { cut: false, go: [[T.ry54A9 + 2.8, HX + 0.98, 3.28], [T.ry54A9 + 3.65, HX + 0.92, 3.74]] }], [T.ry54A9 + 3.7, { cut: false, x: HX + 0.92, z: 3.74, ry: 6 * DEG }], [T.zv54A19 + 5.2, { cut: false, x: HX + 0.92, z: 3.74, ry: -62 * DEG, at: by }],","[T.ry54A9 + 2.75, Object.assign({ cut: false, ry: 6 * DEG }, RAILA)], [T.zv54A19 + 5.2, Object.assign({ cut: false, ry: -74 * DEG, at: by }, RAILA)],"),
 ("    function himMarksAC(k, T) {","    const RAILA = { x: HX + 0.80, z: 3.78 };      // (A: from the water on he stands at his rail, the day behind him: against the balcony's side wall he was a dark man before a dark wall)\n    function himMarksAC(k, T) {"),
 # Jason looks past our ear, not up at the sky
 ("lookMix(P, [[crownPt(), see], [himHead(), Math.max(0, k - see)]], 0.95);","const c = crownPt(); lookMix(P, [[[c[0], 7.2, c[2]], see], [himHead(), Math.max(0, k - see)]], 0.95);      // (behind us, over our shoulder: at the crown itself he showed his nostrils)"),
 # nothing of the night on his shoes till they have walked it
 ("      const P = cast.ryan; if (!P || !P.ready) return; const p = P.group.position, ry = P.group.rotation.y;\n      if (t < T.hold + 0.01)","      MUD54.value = 0; const P = cast.ryan; if (!P || !P.ready) return; const p = P.group.position, ry = P.group.rotation.y;\n      if (t < T.hold + 0.01)"),
 ("    function playsA(T, t) {\n","    function playsA(T, t) {\n      MUD54.value = 1;\n"),
 ("    /* ---- A: THE BOY'S EYES.","""    /* THE NIGHT'S ROAD ON HIS SHOES ("Your shoes very dirty, you know, Brother."). They are pieces of their own on every one of his bodies, white, unpainted: mud laid on them by how high a point stands over its sole (his bodies are two units tall, 1.83 m): a skin of it low down, broken as it goes up, splashes over the toes. None till he has walked home; then till the film is over */
    const MUD54 = { value: 0 };
    function mudReady() { const P = cast.zavier; if (!P || !P.group) return true; P.group.traverse(q => { if (!q.isSkinnedMesh) return; for (const m of [].concat(q.material)) { if (!m || m.name !== 'zshoe' || m.userData.mud54) continue; m.userData.mud54 = 1; const prev = m.onBeforeCompile, pk = m.customProgramCacheKey;
      m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); sh.uniforms.uMd54 = MUD54; const put = (w, at, f) => { if (!sh[w].includes(at)) throw new Error('e5c4, his shoes: no ' + at); sh[w] = sh[w].replace(at, at + '\\n' + f); };
        put('vertexShader', '#include <common>', 'varying vec3 vMd54;'); put('vertexShader', '#include <begin_vertex>', 'vMd54 = (bindMatrix * vec4(position, 1.0)).xyz;');
        put('fragmentShader', '#include <common>', `uniform float uMd54; varying vec3 vMd54; float md54 = 0.0;
          float mdH(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
          float mdN(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(mdH(i), mdH(i + vec3(1, 0, 0)), f.x), mix(mdH(i + vec3(0, 1, 0)), mdH(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(mdH(i + vec3(0, 0, 1)), mdH(i + vec3(1, 0, 1)), f.x), mix(mdH(i + vec3(0, 1, 1)), mdH(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`);
        put('fragmentShader', '#include <color_fragment>', `if (uMd54 > 0.0) { vec3 q = vMd54 + 3.0; float h = (vMd54.y + 1.0) * 0.915, n = 0.55 * mdN(q * 31.0) + 0.30 * mdN(q * 74.0) + 0.15 * mdN(q * 170.0);
          float low = smoothstep(0.02, 0.12, n - 0.30 - h * 6.2), drop = smoothstep(0.74, 0.80, mdN(q * 96.0)) * smoothstep(0.105, 0.045, h); md54 = uMd54 * max(low, 0.9 * drop);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.44, 0.35), uMd54 * 0.55 * smoothstep(0.10, 0.0, h) * (0.5 + 0.7 * n)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.128, 0.086, 0.050) * (0.62 + 0.85 * mdN(q * 57.0)), md54 * 0.93); }`);
        put('fragmentShader', '#include <roughnessmap_fragment>', 'roughnessFactor = mix(roughnessFactor, 0.95, md54);'); };
      m.customProgramCacheKey = function () { return (pk ? pk.call(this) : '') + ':mud54'; }; m.needsUpdate = true; } }); return true; }
    /* (and under the tree, once the lens is near them, of what holds the boy only its smoke is seen: its embers, points of red light, lay on Master Zavier's chest like a rifle's) */
    function embersOff() { for (const S of RB.strands) for (const q of [S.ember, S.halo, S.on]) { q.visible = false; q.material.opacity = 0; } }

    /* ---- A: THE BOY'S EYES."""),
])
ed(S+'c_yfilm.js',[
 ("hairFilm(t < T.walk || (t >= T.zv54A4 + 6.6 && t < T.village), t < T.hold ? 0 : t > T.hold + 0.01 ? 1 : WLK.hairOff, t);","hairFilm(t < T.walk || (t >= T.zv54A4 + 6.6 && t < T.village), t < T.hold ? 0 : t > T.hold + 0.01 ? 1 : WLK.hairOff, t); if (t >= T.zv54A2 - 0.14) embersOff();"),
 ("}, () => { hairFilm(false); morningOff(); if (kit && kit.edge) kit.edge(null); });","}, () => { hairFilm(false); morningOff(); MUD54.value = 0; if (kit && kit.edge) kit.edge(null); });"),
])
ed(S+'d_play.js',[("ready: () => worldReady() && filmsKept() && facesStand() &&","ready: () => worldReady() && filmsKept() && facesStand() && mudReady() &&")])
ed(S+'c_zzface.js',[("['ry54A10', -0.9, 'amused', 0.65, 0.8]","['ry54A10', -0.9, 'amused', 0.9, 0.8]")])
