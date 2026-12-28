import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('b_yhill.js',[("* 0.45; } }      // (28 Dec 2026, two strangers: \"the sign glows like a television and lights nothing\": half its strength)","* 0.9; } }")])
p=T+'c_yfilm.js'; s=open(p,encoding='utf-8').read(); i=s.index("    const FPT = new WeakMap();\n"); j=s.index("    function picFence(T) {\n",i)
NEW=r"""    /* (what a light falls on: a patch of what is there made brighter by it, as ROAD's on the path are: two laid over each other, for a picture's colour cannot be more than one; it faces the lens and stands a hand before what it lights. A telephone reaches a stair, never a wall thirty metres off: it falls off as light does) */
    const FSPOT = [], FPT = new WeakMap(), _fsM = new THREE.Vector3();
    function spotsMake() { if (FSPOT.length) return; const pic = blackPic54(64, 64, (u, v) => Math.pow(Math.max(0, 1 - Math.hypot(u, v * 2 - 1)), 1.25)), g = new THREE.PlaneGeometry(1, 1); owned.push(g);
      for (let i = 0; i < 3; i++) FSPOT.push([0, 1].map(k => { const q = new THREE.Mesh(g, litMat54(pic, 0xffffff)); q.visible = false; q.frustumCulled = false; q.renderOrder = 5; q.name = "a telephone's light on the stair"; gR.add(q); return q; })); }
    function spotAt(i, to, k, size) { for (const q of FSPOT[i] || []) { q.visible = k > 0.01; if (!q.visible) continue; camera.getWorldPosition(_fsM); const d = Math.hypot(_fsM.x - to[0], _fsM.y - to[1], _fsM.z - to[2]) || 1, u = Math.min(0.6, size * 0.4) / d; q.position.set(to[0] + (_fsM.x - to[0]) * u, to[1] + (_fsM.y - to[1]) * u, to[2] + (_fsM.z - to[2]) * u); q.lookAt(_fsM); q.scale.setScalar(size); q.material.color.setRGB(0.86 * k, 0.93 * k, 1.0 * k); } }
    function fencePhones(t, T) { beamsMake(); spotsMake(); if (!FPT.has(T)) FPT.set(T, fencePts(T)); const L = FPT.get(T), up = 1 - smo(c01((t - T.zv54f4 - 0.35) / 1.1)); DBM.few = up > 0;      // (`few`: only these three are held up; the others' hang and light the path: c_castlight.js. Theirs go down as he says "We go back the same way.")
      FPHONE.forEach((n, i) => { const P = cast[n], M = DBM.list[i], K = L[n]; if (!P || !P.group || !M) return; P.noPhone54 = up > 0; if (!(up > 0)) { M.visible = false; DBM.lens[i].visible = false; spotAt(i, [0, 0, 0], 0, 1); return; } const g = P.group.position, ry = P.group.rotation.y;
        let k = 0; while (k < K.length - 1 && t >= K[k + 1][0]) k++; const a = K[k][1], b = K[k + 1], u = b ? rtEase(c01((t - K[k][0]) / Math.max(0.05, b[0] - K[k][0]))) : 0, q = b ? b[1] : a, sway = n === 'desmond' ? 0.05 : 0.16, w = Math.hypot(a[0] - g.x, a[2] - g.z) > 8 ? 2.2 : 1;
        const to = [lp(a[0], q[0], u) + sway * w * Math.sin(t * 1.1 + i * 2.1), lp(a[1], q[1], u) + sway * w * 0.7 * Math.sin(t * 0.8 + i), lp(a[2], q[2], u) + sway * w * Math.sin(t * 0.9 + i * 1.3)];
        const from = handROf(P, { x: g.x, z: g.z, ry }), far = Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]), op = up * (n === 'desmond' ? 0.055 : 0.075);
        if (n === 'meiling') HILL54.lit = HILL54.at ? 0.85 * smo(c01(1 - Math.hypot(to[0] - HILL54.at.x, to[1] - HILL54.at.y, to[2] - HILL54.at.z) / 3.2)) : 0;      // (the board answers whoever's light is on it: b_yhill.js hillTick)
        /* (the shaft of it in the damp air: seen, and no more; it goes out before it reaches what it falls on) */
        const st = 0.86; beamAt(M, from, [from[0] + (to[0] - from[0]) * st, from[1] + (to[1] - from[1]) * st, from[2] + (to[2] - from[2]) * st], op * (far < 4 ? 0.10 : 0.22)); lensAt(i, from, op); DBM.pool[i].visible = false; spotAt(i, to, up * (n === 'desmond' ? 0.7 : 1) * Math.min(1, 40 / (far * far)), Math.min(4.5, 0.7 + 0.34 * far));
        /* (it passes over whoever looks down from the top: a point that opens to a glare as it comes round to the lens) */
        if (DBM.lens[i].visible) { camera.getWorldPosition(_fvC); const dx = _fvC.x - from[0], dy = _fvC.y - from[1], dz = _fvC.z - from[2], d = Math.hypot(dx, dy, dz) || 1, c = ((to[0] - from[0]) * dx + (to[1] - from[1]) * dy + (to[2] - from[2]) * dz) / (d * far), h = Math.pow(Math.max(0, c), 90); DBM.lens[i].scale.setScalar(0.085 + 0.004 * d + 0.10 * d * h); } }); }
    function fencePhonesOff() { beamsOff(); DBM.few = false; HILL54.lit = 0; for (const [a, b] of FSPOT) a.visible = b.visible = false; for (const n of FPHONE) if (cast[n]) cast[n].noPhone54 = false; }
"""
s=s[:i]+NEW+s[j:]
for a,b in [
 ("null, () => { premOff(); beamsOff(); HILL54.lit = 0; });","null, () => { premOff(); fencePhonesOff(); });"),
 ("      return { jason: [[0, low], [1.9, low], [3.4, top], [5.2, wall], [T.js54f1 + 1.6, win], [T.bn54f1 + 2, wall], [T.js54f2 + 0.35, wall], [T.js54f2 + 1.05, up], [T.js54f2 + 1.35, up], [T.ly54f1 + 0.1, wall], [T.ly54f1 + 0.75, own(js, 1.3)], [T.js54f3 - 0.35, own(js, 1.3)], [T.js54f3 + 0.45, win], [T.zv54f4 + 0.6, wall], [T.zv54f4 + 5.6, G]],",
  "      const one = P3(S, L - 1.9, 1.15), two = P3(S, L - 8.5, 4.7), three = P3(S, L - 11.5, 6.4);\n      return { jason: [[0, one], [1.4, one], [3.0, two], [4.8, three], [T.js54f1 + 1.6, two], [T.bn54f1 + 2, three], [T.ml54f1 + 1.2, three], [T.zv54f1 - 0.5, one], [T.zv54f1 + 1.6, one], [T.js54f2 - 0.1, two], [T.js54f2 + 0.35, wall], [T.js54f2 + 1.05, up], [T.js54f2 + 1.35, up], [T.ly54f1 + 0.1, wall], [T.ly54f1 + 0.75, own(js, 1.3)], [T.js54f3 - 0.35, own(js, 1.3)], [T.js54f3 + 0.45, two], [T.zv54f4 + 0.4, one], [T.zv54f4 + 1.5, own(js, 1.2)]],"),
 ("[T.zv54f1 + 2.0, foot], [T.zv54f4 + 1.2, foot], [T.zv54f4 + 3.6, G]],","[T.zv54f1 + 2.0, foot], [T.zv54f4 + 0.4, foot], [T.zv54f4 + 1.5, own(FENCE.at.meiling, 1.2)]],"),
 ("[T.ds54f1 + 1.7, home], [T.zv54f4 + 0.4, home], [T.zv54f4 + 1.4, G]] }; }","[T.ds54f1 + 1.7, home], [T.zv54f4 + 0.4, home], [T.zv54f4 + 1.5, own(ds, 1.2)]] }; }"),
 (", home = P3(S - 13, -0.4, 0.05), G = 'go';",", home = P3(S - 9, -0.4, 0.05);"),
]:
    assert s.count(a)==1,(s.count(a),a[:140]); s=s.replace(a,b)
os.remove(p); open(p,'w',encoding='utf-8').write(s); print('c_yfilm')
edit('c_castlight.js',[("up = !!(DBM.lens && DBM.lens.some(q => q.visible));","up = !DBM.few && !!(DBM.lens && DBM.lens.some(q => q.visible));")])
edit('c_zzahim.js',[
 ("[T.js54f2 - 0.15, null], [T.home - 0.15,","[T.js54f2 - 0.15, null], [T.back + 0.02, { x: -3.3, z: -174.05, ry: -0.35 }], [T.vision - 0.02, null], [T.home - 0.15,"),
])
edit('z_shots.js',[
 # the opening's last two
 ("wide: [[3.05, 1.56, 96.66], [3.3, 1.55, 96.72]], at: [[1.35, 1.42, 96.26], [1.35, 1.42, 96.14]],","wide: [[3.05, 1.56, 96.66], [3.3, 1.55, 96.72]], at: [[1.37, 1.42, 96.17], [1.35, 1.42, 96.14]],"),
 ("wide: [[1.12, 1.45, 98.1], [1.2, 1.44, 97.95]], at: [[0.66, 1.36, 100.9], [0.4, 1.42, 100.9]], fov: [27, 16.5],","wide: [[0.54, 1.45, 98.06], [0.5, 1.44, 97.95]], at: [[0.71, 1.36, 100.85], [0.35, 1.42, 100.85]], fov: [27, 16.5],"),
 # the fence
 ("at: [[-0.6, 0.84, -172.5], [-0.6, 1.16, -172.3]], fov: [52, 27], key: UPLIT(28),","at: [[-0.6, 0.84, -172.5], [-0.6, 1.16, -172.3]], fov: [52, 27], key: WALLS,"),
 ("fov: [34, 19], key: UPLIT(32), focus: ['benny', 'rose'],","fov: [34, 19], key: WALLS, focus: ['benny', 'rose'],"),
 ("size: [0.27, 0.32], key: POST(-30, 14), why: 'and one who","size: [0.27, 0.32], key: HOMELAMP, why: 'and one who"),
 ("wide: [-3.7, 1.6, -174.4], at: [[-23.6, 11.4, -158.4], [-22.7, 12.0, -157.4]], fov: [12, 8], torch: 0, why:","wide: [0.0, 1.55, -170.2], at: [-24.5, 11.5, -160.2], fov: [13, 8.5], to: { at: [-22.75, 12.0, -157.45] }, starts: 0.1, ends: 1.5, key: { at: [-1.2, 1.35, -173.2], far: 40, wide: 6, color: PHONE }, why:"),
 ("fov: [56, 46], key: SKY, focus: ['jason', 'zavier'],","fov: [56, 46], key: { at: [-0.6, 1.9, -174.9], far: 9, wide: 24, color: PHONE }, focus: ['jason', 'zavier'],"),
 ("face: 'zavier', eye: [[-2.75, 1.42, -172.6], [-2.75, 1.42, -172.4]], size: [0.21, 0.25], push: 1.15, key: UPLIT(-22, -4),","face: 'zavier', eye: [[-3.62, 1.36, -172.55], [-3.62, 1.36, -172.35]], size: [0.23, 0.26], push: 1.15, key: UPLIT(-24, 4),"),
 ("wide: [[-3.2, 1.42, -175.85], [-3.0, 1.42, -175.6]], at: [[-1.4, 1.3, -173.8], [-1.35, 1.38, -173.7]], fov: [43, 23], key: UPLIT(30),","wide: [[-3.45, 1.3, -174.95], [-3.55, 1.36, -174.95]], at: [[-1.45, 1.4, -173.85], [-1.4, 1.42, -173.8]], fov: [44, 23], key: UPLIT(30, 2),"),
 ("wide: [[-3.75, 1.46, -172.9], [-3.6, 1.45, -172.75]], at: [[-2.12, 1.32, -171.1], [-1.95, 1.4, -171.15]], fov: [34, 22], key: UPLIT(28),","wide: [[-3.42, 1.44, -173.05], [-3.42, 1.44, -172.95]], at: [[-2.02, 1.38, -171.1], [-1.75, 1.42, -171.05]], fov: [34, 22], key: UPLIT(30, 2),"),
 ("face: 'zavier', eye: [[-4.35, 1.55, -174.95], [-4.4, 1.55, -174.85]], size: [0.24, 0.29], key: UPLIT(-40, -4),","face: 'zavier', eye: [[-4.35, 1.5, -174.8], [-4.4, 1.5, -174.8]], size: [0.23, 0.28], key: UPLIT(38, 6),"),
 ("fov: [44, 28], key: UPLIT(-30), focus: 'zavier',","fov: [44, 28], key: UPLIT(-30, 2), focus: 'zavier',"),
 ("    const SKY = { side: -115,","    /* at the hospital: what comes back to them off the white stair and the wall where all their lights are; and the one lamp on the road home, where it stands */\n    const WALLS = { at: [-6.6, 2.2, -171.5], far: 9, wide: 62, color: PHONE }, HOMELAMP = { at: [15.52, 6.4, -154.6], color: LAMP, wide: 40, far: 3 };\n    const SKY = { side: -115,"),
])
