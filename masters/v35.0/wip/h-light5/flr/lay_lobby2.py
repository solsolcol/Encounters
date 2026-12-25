# lay_lobby2.py <the finale's parts folder> [lab] : the lobby's second parcel (25 Dec 2026, two judges of build 240), by the words that stand there
import sys
D = sys.argv[1].rstrip('/') + '/'; LAB = len(sys.argv) > 2; F = {}
def put(f, a, b, n=1):
    s = F.get(f) or open(D + f, encoding='utf-8').read(); k = s.count(a)
    if k != n: sys.exit('lay_lobby2: %s: %d times instead of %d: %s' % (f, k, n, a[:110]))
    F[f] = s.replace(a, b)
W = 'b_world.js'; P = 'b_worldz_people.js'
# 1. the sofas
put(W, "place('lobbySofa' + i, 'w55sofa', sx, 0, sz, ry, { parent: gLin, h: 1.087, done: () => { stand0.visible = false; } }); }",
"""place('lobbySofa' + i, 'w55sofa', sx, 0, sz, ry, { parent: gLin, h: 1.087, done: (m) => { stand0.visible = false;
        /* (25 Dec 2026, a judge of the lobby's wide pictures: "the red sofas are solid black") VELVET AND TEAK, NOT METAL: the generator's own sheet calls the burgundy more than half a metal, and a metal gives back the room and nothing of its colour; and its red is the red of a cloth in the shade, so it is let up to what velvet has under a lamp */
        m.traverse(q => { if (q.isMesh) { q.material.metalness = 0; q.material.envMapIntensity = 1; q.material.color.setRGB(...SOFA55); } }); } }); }""")
put(W, "    { const sz = LOB.z - 4.15, SOFAS = ", "    const SOFA55 = [1.6, 1.8, 1.8];\n    { const sz = LOB.z - 4.15, SOFAS = ")
# 3. the front: its rail under the ceiling's drop, the green of its edges, a shade under every pot
put(W, "    const [frostC, frostX] = wCanvas(64, 64);",
"""    /* (the ceiling's drop along both side walls hangs lower than the head: the head steps down under it, or it is cut off in the air) */
    for (const sd of [-1, 1]) { boxW(mSteelDark, LOB.x + sd * 5.55, 3.262, LB.z1, 0.9, 0.076, 0.085); boxW(mSteelDark, LOB.x + sd * 5.095, 3.43, LB.z1, 0.05, 0.34, 0.085); }
    const [frostC, frostX] = wCanvas(64, 64);""")
put(W, "uK: { value: new THREE.Vector2(0.10, 0.30) }", "uK: { value: new THREE.Vector2(0.10, 0.10) }"); put(W, "FGLASS.u.uK.value.set(mornNew ? 0.16 : 0.10, mornNew ? 0.8 : 0.30);", "FGLASS.u.uK.value.set(mornNew ? 0.16 : 0.10, mornNew ? 0.2 : 0.10);")
put(W, "      place('lobbyPalm' + i, WK.plant, LOB.x + px, 0, pz, ry, { parent: gLin, h: 1.6, solid: [0.5, 0.5, 1.2] });\n",
"""      place('lobbyPalm' + i, WK.plant, LOB.x + px, 0, pz, ry, { parent: gLin, h: 1.6, solid: [0.5, 0.5, 1.2] });
    /* (25 Dec 2026, a judge: "no shade under the plant pots") THE SOFT SHADE A POT STANDS IN: dark where it touches the stone, gone a hand's width out */
    const mPotShade = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(128, 128), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.36, 'rgba(0,0,0,0.95)'); g.addColorStop(0.55, 'rgba(0,0,0,0.42)'); g.addColorStop(0.78, 'rgba(0,0,0,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; })(), false)), transparent: true, opacity: 0.6, depthWrite: false });
    function potShades(parent, y, L) { const g = new THREE.PlaneGeometry(0.92, 0.92); g.rotateX(-Math.PI / 2); owned.push(g); const q = new THREE.InstancedMesh(g, mPotShade, L.length), m = new THREE.Matrix4(); L.forEach(([x, z], i) => q.setMatrixAt(i, m.makeTranslation(x, 0, z))); q.name = "the shade the palms' pots stand in"; q.position.y = y; q.renderOrder = 1; q.frustumCulled = false; owned.push(q); parent.add(q); }
    if (have(WK.plant)) potShades(gLin, 0.0045, [[LOB.x - 1.75, LB.z1 - 0.7], [LOB.x + 1.75, LB.z1 - 0.7], [LOB.x - 1.45, LB.z0 + 0.7], [LOB.x + 1.45, LB.z0 + 0.7]]);
""")
put(W, "place('porchPalm' + i, WK.plant, LOB.x + px, GY_DRIVE, ST.porch + 0.75, ry, { parent: gL, h: 1.6, solid: [0.5, 0.5, 1.2] }); }", "place('porchPalm' + i, WK.plant, LOB.x + px, GY_DRIVE, ST.porch + 0.75, ry, { parent: gL, h: 1.6, solid: [0.5, 0.5, 1.2] });\n      if (have(WK.plant)) potShades(gL, GY_DRIVE + 0.006, [[LOB.x - 1.75, ST.porch + 0.75], [LOB.x + 1.75, ST.porch + 0.75]]); }")
# 2. hair by day
put(W, "edge: 20.0, hair: 0.45, face: 1.3,", "edge: 20.0, hair: 0.45, strand: [0.45, 3.4], face: 1.3,")
put(P, "e: { value: new THREE.Vector4(0, 0, 0, -1) }", "hb: { value: new THREE.Vector2(0, 0) }, e: { value: new THREE.Vector4(0, 0, 0, -1) }")
put(P, "uniform vec4 uPlSh;\\n", "uniform vec2 uPlHb;\\nuniform vec4 uPlSh;\\n"); put(P, "sh.uniforms.uPlSh = U.sh;", "sh.uniforms.uPlHb = U.hb; sh.uniforms.uPlSh = U.sh;")
put(P, "      + '    float fr = 0.046 + 0.6 * pow(1.0 - saturate(dot(plN, V)), 5.0);", """      /* (25 Dec 2026, two judges of the morning in the lobby: her hair from behind, before the glass, "a solid black helmet") A LAMP OR A WINDOW BEHIND SOMEBODY'S HAIR: a strand mirrors it all round its own ring, so the crown and the fall of it stand in the day though the head's own middle is turned from it; strand by strand, by the paint's own streaks. `uPlHb`: how much of it, and how much more of the room's own shine; nothing by night */
      + '    if (uPlHb.x > 0.0) { a1 *= 1.0 + uPlHb.y; a2 *= 1.0 + uPlHb.y; float s2 = (0.25 + 1.75 * smoothstep(0.0006, 0.008, lu)) * uPlHb.x / str; for (int i = 0; i < 2; i++) { vec3 q = uPlBd[i], c = uPlBc[i] * plPass(q) * s2; float u = dot(q, T) + vt, w = clamp(dot(q, plN) * 0.62 + 0.44, 0.0, 1.0); w *= w; a1 += c * w * exp(-pow2(u - 0.10) * 9.0); a2 += c * w * exp(-pow2(u + 0.16) * 5.0); } }\\n'
      + '    float fr = 0.046 + 0.6 * pow(1.0 - saturate(dot(plN, V)), 5.0);""")
put(P, "1 + (PLN.mouth - 1) * seeW, PLN.band);", "1 + (PLN.mouth - 1) * seeW, PLN.band); if (mornNew) U.hb.value.set(...MORN55.strand); else U.hb.value.set(0, 0);")
if LAB: put(W, "    function potShades(", "    window.SOFA55 = SOFA55; window.GLIN55 = gLin; setTimeout(() => { window.M55 = MORN55; window.FG55 = FGLASS; }, 0);\n    function potShades(")
for f, s in F.items(): open(D + f, 'w', encoding='utf-8').write(s)
print('laid in', ', '.join(F))
