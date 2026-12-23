# fix2.py <parts folder>: the second half of the FRAMES fork's list (after fix.py), each by one unique string
import sys
P=sys.argv[1].rstrip('/')+'/'; T={}
def rep(f,a,b,what,n=1):
    s=T.get(f) or open(P+f,encoding='utf-8').read(); assert s.count(a)==n,(f,what,s.count(a)); T[f]=s.replace(a,b); print('ok',f,what)
W,Y,C,H='b_world.js','c_yfilm.js','c_cast.js','a_head.js'
# ---------------- 2 · the plates, by the model's own (its file read: back 40 x 15 cm, its middle 0.856 up, leaning 9 degrees; front 40 x 18.4 cm at 0.476, upright)
rep(W,"{ const g = new THREE.PlaneGeometry(0.40, 0.176); { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); } owned.push(g);",
      "{ const g = new THREE.PlaneGeometry(0.408, 0.162); { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); } owned.push(g);",'2 the plate its own size')
rep(W,"q.position.set(-2.279, 0.88, 0); q.rotation.y = -Math.PI / 2; q.name = 'the taxi\\'s number plate'; taxiG.add(q);",
      "q.position.set(-2.214, 0.856, 0); q.rotation.order = 'YXZ'; q.rotation.set(-0.165, -Math.PI / 2, 0); q.name = 'the taxi\\'s number plate'; taxiG.add(q);\n"
      "      /* (and on its nose, where the model's was a blank white board: the same plate, upright, a hair proud of it. Both places read from the model's own file: where its paint is a plate's) */\n"
      "      const q2 = new THREE.Mesh(g, m); q2.position.set(2.301, 0.476, 0); q2.scale.y = 1.17; q2.rotation.y = Math.PI / 2; q2.name = 'the taxi\\'s number plate, its nose'; taxiG.add(q2);",'2 both plates')
# ---------------- 21 · a doorway's own thickness in its frame's wood, not in the wall's paper
rep(W,"const solid = o.solid !== false, sides = o.sides || 3, mat2 = o.mat2 || mat, reveals = o.reveals !== false, caps = o.caps !== false;",
      "const solid = o.solid !== false, sides = o.sides || 3, mat2 = o.mat2 || mat, reveals = o.reveals !== false, caps = o.caps !== false, rm = o.revealMat || mat;     // (`revealMat`: what an opening's own thickness is lined with, its two sides and its head: the corridor's in the frames' wood)",'21 the lining')
rep(W,"if (sides & 1) boxW(mat, c, yc, mid, b - a, h, d, 1); if (sides & 2) boxW(mat2, c, yc, mid, b - a, h, d, 2); if (caps) boxW(mat, c, yc, mid, b - a, h, d, 16 | 32);",
      "if (sides & 1) boxW(mat, c, yc, mid, b - a, h, d, 1); if (sides & 2) boxW(mat2, c, yc, mid, b - a, h, d, 2); if (caps) { if (un === mat) boxW(mat, c, yc, mid, b - a, h, d, 16 | 32); else { boxW(mat, c, yc, mid, b - a, h, d, 16); boxW(un, c, yc, mid, b - a, h, d, 32); } }",'21 x')
rep(W,"if (sides & 1) boxW(mat, mid, yc, c, d, h, b - a, 4); if (sides & 2) boxW(mat2, mid, yc, c, d, h, b - a, 8); if (caps) boxW(mat, mid, yc, c, d, h, b - a, 16 | 32);",
      "if (sides & 1) boxW(mat, mid, yc, c, d, h, b - a, 4); if (sides & 2) boxW(mat2, mid, yc, c, d, h, b - a, 8); if (caps) { if (un === mat) boxW(mat, mid, yc, c, d, h, b - a, 16 | 32); else { boxW(mat, mid, yc, c, d, h, b - a, 16); boxW(un, mid, yc, c, d, h, b - a, 32); } }",'21 z')
rep(W,"const piece = (a, b, ya, yb, sol) => { if (b - a < 0.005 || yb - ya < 0.005) return;","const piece = (a, b, ya, yb, sol, un = mat) => { if (b - a < 0.005 || yb - ya < 0.005) return;",'21 piece')
rep(W,"if (along === 'x') vquadX(mat, a, mid - hd, mid + hd, ya, yb, f); else vquadZ(mat, a, mid - hd, mid + hd, ya, yb, f); };\n      for (const op of cuts) {",
      "if (along === 'x') vquadX(rm, a, mid - hd, mid + hd, ya, yb, f); else vquadZ(rm, a, mid - hd, mid + hd, ya, yb, f); };\n      for (const op of cuts) {",'21 reveal')
rep(W,"piece(op.a0, op.a1, op.y1, y1, false);\n","piece(op.a0, op.a1, op.y1, y1, false, rm);\n",'21 head')
rep(W,"wallRun(mCD, 'z', mid, wd, ze, zl, 0, 1.0, ops, { sides });","wallRun(mCD, 'z', mid, wd, ze, zl, 0, 1.0, ops, { sides, revealMat: mFrame });",'21 dado')
rep(W,"wallRun(mCW, 'z', mid, wd, ze, zl, 1.0, H, ops, { sides, solid: false });","wallRun(mCW, 'z', mid, wd, ze, zl, 1.0, H, ops, { sides, solid: false, revealMat: mFrame });",'21 paper')
# ---------------- 18 · the wall under the dressing table in the table's own shade
rep(W,"      sol(te - 0.58, 0, te + 0.58, 0.52, 0.8);\n",
      "      sol(te - 0.58, 0, te + 0.58, 0.52, 0.8);\n"
      "      /* (FRAMES, 23 Dec 2026: from inside the glass the wall between its legs was the brightest thing under the table, a flat cream card: nothing here casts a shadow, v9.3) ITS SHADE on that\n"
      "         wall and on the floor under it, deepest up under the top, gone a hand below the drawer's line and at the skirting */\n"
      "      { const shade = (w, h, x, y, z, rx, o) => { const m = B({ map: kneeTex, transparent: true, opacity: o, depthWrite: false }), q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); owned.push(q.geometry); q.position.set(x, y, z); q.rotation.order = 'YXZ'; q.rotation.set(rx, dir > 0 ? 0 : Math.PI, 0); q.renderOrder = 1; q.name = name + \"'s dressing table's shade\"; G.add(q); };\n"
      "        shade(1.30, 0.78, X(te), 0.37, Z(0.006), 0, 0.86); shade(1.22, 0.62, X(te), 0.007, Z(0.28), -Math.PI / 2, 0.62); }\n",'18 the shade')
rep(W,"    /* a flat card of painted light lying on a surface or standing in the air (never a light: v9.4); a glow round a bulb */\n    const pools = [];",
      "    /* (FRAMES, 23 Dec 2026) the shade under a table, on the wall behind it: black, deepest at the top edge (v 1: a canvas's top row), going out toward the floor and the two sides */\n"
      "    const kneeTex = (() => { const [c, x] = wCanvas(128, 128), im = x.createImageData(128, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const u = Math.min(i, 127 - i) / 127, s = Math.min(1, u / 0.13), v = j / 127, k = (s * s * (3 - 2 * s)) * (1 - 0.6 * Math.pow(v, 1.7)); im.data[(j * 128 + i) * 4 + 3] = Math.round(255 * Math.max(0, k)); } x.putImageData(im, 0, 0); const t = tex(done(THREE, c, false)); return t; })();\n"
      "    /* a flat card of painted light lying on a surface or standing in the air (never a light: v9.4); a glow round a bulb */\n    const pools = [];",'18 its picture')
# ---------------- 20 · the breakfast table not burnt white in the morning; 20 and 10 · SEVEN IN THE MORNING OUTSIDE
rep(W,"      lathe(mWhite, [[0.0, 0], [0.4, 0], [0.4, 0.03], [0.0, 0.03]], tx, 0.72, tz, 28);","      lathe(mTableTop, [[0.0, 0], [0.4, 0], [0.4, 0.03], [0.0, 0.03]], tx, 0.72, tz, 28);",'20 the table')
rep(W,"    for (const [tx, tz] of BREAKFAST) {\n","    const mTableTop = M({ color: 0x8f8a80, roughness: 0.5, metalness: 0 });     // (FRAMES, 23 Dec 2026: white laminate stood at 255 of 255 in the window's light: a grey one reads as white there)\n    for (const [tx, tz] of BREAKFAST) {\n",'20 its paint')
rep(W,"place('bkPlate', 'w51plate', tx, top, tz - 0.2, 0, { parent: gLin, h: 0.024 });",
      "place('bkPlate', 'w51plate', tx, top, tz - 0.2, 0, { parent: gLin, h: 0.024, done: (m) => m.traverse(q => { if (q.isMesh) { q.material = [].concat(q.material).map(a => { const b = a.clone(); if (b.color) b.color.multiplyScalar(0.62); mats.push(b); return b; }); if (q.material.length === 1) q.material = q.material[0]; } }) });",'20 the plate')
rep(W,"    let lookNameW = 'ROOM';\n","""    let lookNameW = 'ROOM';
    /* (FRAMES, 23 Dec 2026, read from the pictures of the two mornings, ending C's lobby and ending D's breakfast table, "7:12" on his phone: a day's sky over a street still lit for the
       night, its windows, its neon and its lamps) SEVEN IN THE MORNING OUTSIDE: whatever in the street shines by itself (every self-lit paint in the street's own groups and nowhere
       else: found once, by what is there, so a new sign is in it the day it is built) taken down to what the daylight leaves of it, a lit room to an ember, the walls' night shade and the
       lamps' and signs' light off them, the far blocks' windows out and their walls in the day; all put back with any other look */
    /* `self`: what is left of a sign, a lit window, a tube; `paint`: the street's own paints and paving in the day, over the look's lights (they were mixed for the night); `high`: the walls'
       upper floors, in the low sun while the pavement is still in the shade; `room`: a lit room; `far`: the blocks' walls */
    const DAY55 = { self: 0.38, paint: 1.55, high: 1.7, room: 0.16, far: 6.0 };
    let NIGHTLIT = null, dayW = false;
    function nightLit() { const inS = new Set(), out = new Set(); gL.traverse(o => { if (!o.material || !(o.isMesh || o.isPoints)) return; let st = false; for (let p = o; p; p = p.parent) if (p === gLs) { st = true; break; } for (const m of [].concat(o.material)) if (m && (m.isMeshBasicMaterial || m.isMeshStandardMaterial) && m.color) (st ? inS : out).add(m); });
      for (const m of [mShopIn, mSignLit, mNeon, mTube, mCross, mCrossBox, mWinLit, mSodium]) { inS.add(m); out.delete(m); }
      return [...inS].filter(m => !out.has(m)).map(m => ({ m, c: m.color.clone(), k: m.isMeshBasicMaterial ? DAY55.self : DAY55.paint })); }
    function dayOut(on) {
      if (on === dayW) return; dayW = on; if (!NIGHTLIT) NIGHTLIT = nightLit();
      for (const q of NIGHTLIT) { q.m.color.copy(q.c); if (on) q.m.color.multiplyScalar(q.k); }
      ROOM55.k.value = on ? DAY55.room : 1; WALL55.k.set(1.0, on ? 0 : 1.0, on ? DAY55.high : 0.5, on ? 0.06 : 1.0); CITYK.k.w = on ? 0.06 : 1; CITYK.g.y = on ? DAY55.far : 1;
    }
""",'20 the morning')
rep(W,"      lookNameW = name; if (hvKit.v) hvKit.v.U.k.value.y = lightK('street');","      lookNameW = name; dayOut(name === 'MORNING'); if (hvKit.v) hvKit.v.U.k.value.y = lightK('street');",'20 with the look')
rep(H,"bg: 0xb4c4d6, fog: [0xc8d0d8, 0.0024],","bg: 0xb4c4d6, fog: [0xccd4dc, 0.0105],     // (FRAMES, 23 Dec 2026: 0.0024; the morning's haze over the road, so the far row stands back in it)",'20 the haze')
# (the street's cars on any clock: a third word, the way they go round on it, for a film that is not the opening)
rep(W,"    function streetTraffic(t, J) {\n","    /* `loop`: (FRAMES, 23 Dec 2026) the metres of road after which a car comes round again, for a film on another clock than the opening's: the two mornings' street was empty */\n    function streetTraffic(t, J, loop) {\n",'20 traffic')
rep(W,": null) : LOB.x + R.x0 + R.dir * R.v * t;",": null) : loop ? LOB.x + (((({ red: 68, suv: 20, bus: 112, rider2: 44, white: 10, delivery: 52, tuk: 95 })[R.name] || 0) + R.dir * (R.lane === 'C' ? 9.5 : 11.5) * t) % loop + loop * 1.5) % loop - loop / 2 : LOB.x + R.x0 + R.dir * R.v * t;",'20 its loop')
# ---------------- 19 · the taxi's map
rep(W,"    const cabMat = (extra) => new THREE.ShaderMaterial(Object.assign({\n","""    /* (FRAMES, 23 Dec 2026) THE MAP ON ITS SCREEN GOES WITH THE RIDE: it said "350 m" and "1.2 km" with the cab standing at the hotel's doors. Two more pictures of it, side by side on one sheet
       (drawn once here, on the chip before the film: nothing is uploaded on the way), and which shows a number: 0 the cabin's own, 1 the turn in, 2 there. `CAB.navK` */
    CAB.nav = { value: null }; CAB.navK = { value: 0 };
    { const [c, x] = wCanvas(1024, 640), r = rng(55610); x.fillStyle = '#121820'; x.fillRect(0, 0, 1024, 640); const rr = (a, b, w, h, q) => { x.beginPath(); x.roundRect(a, b, w, h, q); x.fill(); };
      for (const n of [0, 1]) { x.save(); x.beginPath(); x.rect(n * 512, 0, 512, 640); x.clip(); x.translate(n * 512, 0); x.lineCap = 'round'; x.lineJoin = 'round';
        x.strokeStyle = '#26303c'; for (let i = 0; i < 20; i++) { x.lineWidth = 6 + r() * 9; const a = r() * 640, b = r() * 512; x.beginPath(); x.moveTo(0, a); x.lineTo(512, a + (r() - 0.5) * 260); x.stroke(); x.beginPath(); x.moveTo(b, 0); x.lineTo(b + (r() - 0.5) * 200, 640); x.stroke(); }
        x.strokeStyle = '#3a4656'; x.lineWidth = 30; x.beginPath(); x.moveTo(256, 660); x.lineTo(256, 90); x.stroke();
        const py = n ? 372 : 268; x.strokeStyle = '#428eff'; x.lineWidth = 22; x.beginPath(); if (!n) { x.moveTo(256, 520); x.lineTo(256, py + 30); x.quadraticCurveTo(256, py, 226, py); x.lineTo(150, py); } else { x.moveTo(256, py + 40); x.lineTo(256, py); } x.stroke();
        const pin = n ? [256, py - 10] : [140, py - 8]; x.fillStyle = '#ff5a4a'; x.beginPath(); x.moveTo(pin[0], pin[1]); x.bezierCurveTo(pin[0] - 44, pin[1] - 46, pin[0] - 30, pin[1] - 104, pin[0], pin[1] - 104); x.bezierCurveTo(pin[0] + 30, pin[1] - 104, pin[0] + 44, pin[1] - 46, pin[0], pin[1]); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(pin[0], pin[1] - 68, 13, 0, 7); x.fill();
        const ay = n ? py + 62 : 520; x.fillStyle = '#ebf2ff'; x.beginPath(); x.moveTo(256, ay - 44); x.lineTo(222, ay + 30); x.lineTo(256, ay + 10); x.lineTo(290, ay + 30); x.closePath(); x.fill();
        x.fillStyle = '#185c42'; rr(14, 14, 484, 96, 16); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'left'; x.font = '600 44px "Helvetica Neue", Arial, sans-serif';
        if (!n) { x.beginPath(); x.moveTo(62, 58); x.lineTo(90, 36); x.lineTo(90, 50); x.lineTo(120, 50); x.lineTo(120, 90); x.lineTo(106, 90); x.lineTo(106, 65); x.lineTo(90, 65); x.lineTo(90, 80); x.closePath(); x.fill(); x.fillText('40 m', 140, 64); } else x.fillText('You have arrived', 66, 64);
        x.fillStyle = '#1c222c'; rr(14, 552, 484, 74, 14); x.fillStyle = '#78dc96'; x.font = '600 38px "Helvetica Neue", Arial, sans-serif'; x.fillText('23:42', 74, 591); x.fillStyle = '#dce2ec'; x.font = '34px "Helvetica Neue", Arial, sans-serif'; x.textAlign = 'right'; x.fillText(n ? 'Hotel' : '0 min', 446, 591); x.restore(); }
      const t = tex(done(THREE, c, false)); t.flipY = false; t.anisotropy = 4; CAB.nav.value = t; }
    const cabMat = (extra) => new THREE.ShaderMaterial(Object.assign({
""",'19 the map')
rep(W,"uLC: CAB.LC, uEye: CAB.eyeV },\n      vertexShader: 'attribute vec4 _l0;","uLC: CAB.LC, uEye: CAB.eyeV, uNav: CAB.nav, uNavK: CAB.navK },\n      vertexShader: 'attribute vec4 _l0;",'19 its word')
rep(W,"uniform vec3 uW[5];\\nuniform vec3 uEye;\\nvarying vec2 vU;\\nvarying vec3 vP;\\nvarying vec3 vN;\\nvarying vec4 vA;\\nvarying vec4 vB;\\n' + CABGLSL",
      "uniform vec3 uW[5];\\nuniform vec3 uEye;\\nuniform sampler2D uNav;\\nuniform float uNavK;\\nvarying vec2 vU;\\nvarying vec3 vP;\\nvarying vec3 vN;\\nvarying vec4 vA;\\nvarying vec4 vB;\\n' + CABGLSL",'19 its name')
rep(W,"T.a = clamp((1.0 - T.a) / 0.9, 0.0, 1.0); vec3 q = texture2D(uNr, vU).rgb;",
      "T.a = clamp((1.0 - T.a) / 0.9, 0.0, 1.0); vec2 navU = vec2(vU.x * 8.0 - 6.0, (vU.y * 2048.0 - 1024.0) / 640.0); vec3 navT = texture2D(uNav, vec2((clamp(navU.x, 0.004, 0.996) + max(uNavK - 1.0, 0.0)) * 0.5, clamp(navU.y, 0.0, 1.0))).rgb; if (uNavK > 0.5 && navU.x > 0.0 && navU.x < 1.0 && navU.y > 0.0 && navU.y < 1.0) T = vec4(navT, 0.0); vec3 q = texture2D(uNr, vU).rgb;",'19 it is shown')
rep(Y,"          CAB.brake = 0; CAB.phone = ","          CAB.navK.value = t < T.porch - 0.3 ? 0 : t < T.dr55o1 - 1.3 ? 1 : 2;\n          CAB.brake = 0; CAB.phone = ",'19 with the ride')
# ---------------- 19 · the rain on her window: its beads smaller, and few of them between the lens and a face
rep(W,"bead(r() * N, r() * N, 2.4 + Math.pow(r(), 2) * 5.2, 1 + r() * 0.35);","bead(r() * N, r() * N, 2.0 + Math.pow(r(), 2) * 2.9, 1 + r() * 0.35);",'19 beads')
rep(W,"bead(x, y, 3.6 + r() * 2.4, 1.25); }","bead(x, y, 2.7 + r() * 1.4, 1.25); }",'19 runs')
rep(W,"uniforms: { uWet: { value: wetT }, uCabInv: CAB.inv, uW: CAB.W, uLP: CAB.LP, uLC: CAB.LC, uEye: CAB.eyeV, uT: CAB.tm },","uniforms: { uWet: { value: wetT }, uCabInv: CAB.inv, uW: CAB.W, uLP: CAB.LP, uLC: CAB.LC, uEye: CAB.eyeV, uT: CAB.tm, uFaceA: { value: new THREE.Vector3(CAB.her[0], 1.225, CAB.her[2]) }, uFaceB: { value: new THREE.Vector3(CAB.him[0], 1.25, CAB.him[2]) } },",'19 the faces')
rep(W,"uniform vec3 uEye;\\nuniform float uT;\\nvarying vec2 vU;\\nvarying vec3 vP;\\nvarying vec3 vN;\\n'\n        + 'void main() { vec3 V = normalize(uEye - vP), G = normalize(vN);",
      "uniform vec3 uEye;\\nuniform float uT;\\nuniform vec3 uFaceA;\\nuniform vec3 uFaceB;\\nvarying vec2 vU;\\nvarying vec3 vP;\\nvarying vec3 vN;\\n'\n        + 'float offFace(vec3 F, vec3 d) { vec3 a = F - uEye; return dot(a, d) < 0.0 ? 1.0 : smoothstep(0.09, 0.21, length(cross(a, d))); }\\n'\n        + 'void main() { vec3 V = normalize(uEye - vP), G = normalize(vN);",'19 how far off a face')
rep(W,"float k = max(a.b, b.b); vec2 n = (b.b > a.b ? b.xy : a.xy) * 2.0 - 1.0;\\n'","float ff = min(offFace(uFaceA, -V), offFace(uFaceB, -V)), k = max(a.b, b.b) * mix(0.16, 1.0, ff); vec2 n = (b.b > a.b ? b.xy : a.xy) * 2.0 - 1.0;\\n'",'19 fewer over a face')
rep(Y,"SH(T_IN, c1, 'window', CW([-1.66, 1.25, 0.40]), CW([0.02, 1.235, 0.83]), [38, 28], CW([-1.30, 1.25, 0.54]), CW([0.0, 1.235, 0.86]), [35.5, 26], { p: [null, CW([-0.36, 1.235, 0.80])], focus: false }),",
      "SH(T_IN, c1, 'window', CW([-1.66, 1.25, 0.40]), CW([0.02, 1.235, 0.83]), [46, 28], CW([-1.30, 1.25, 0.54]), CW([0.0, 1.235, 0.86]), [43, 26], { p: [null, CW([-0.36, 1.235, 0.87]), null, CW([-0.36, 1.235, 0.90])], focus: false }),",'19 her head whole')
# ---------------- 17 · the voice's own picture from inside the glass: from its far side, so the television's black board stands off his neck, and a face three quarters on
rep(Y,": [E6(5.68, 1.56, 0.10), E6(5.60, 1.57, 0.22), E6(5.52, 1.58, 0.36), E6(5.42, 1.585, 0.55), E6(5.34, 1.59, 0.70)][n];",": [E6(6.14, 1.53, 0.12), E6(6.02, 1.545, 0.26), E6(5.90, 1.56, 0.40), E6(5.74, 1.575, 0.60), E6(5.60, 1.585, 0.76)][n];",'17 the glass')
# ---------------- 22 · the mirror's 13 s
rep(Y,"'edge', E6(4.96, 1.40, 0.36), E6(5.40, 1.66, 0.035), [48, 36], E6(5.00, 1.41, 0.33), E6(5.40, 1.66, 0.035), [45, 33.5], { focus: false }","'edge', E6(5.06, 1.34, 1.18), E6(5.66, 1.60, 0.02), [58, 44], E6(5.12, 1.36, 1.06), E6(5.64, 1.61, 0.02), [55, 41], { focus: false }",'22 the blow')
rep(Y,"'glass6', E6(5.00, 1.42, 2.55), E6(5.80, 1.50, 0.02), [44, 34], E6(5.12, 1.44, 2.20), E6(5.82, 1.50, 0.02), [41, 31], { focus: false }","'glass6', E6(6.58, 1.50, 2.12), E6(5.85, 1.50, 0.02), [50, 38], E6(6.50, 1.50, 1.90), E6(5.85, 1.51, 0.02), [47, 35.5], { focus: false }",'22 the two in it')
# ---------------- 20 · D: she goes to the lift past his shoulder
rep(Y,"'goesL', [LX + 3.4, 1.42, LZ + 1.0], [LX - 0.9, 1.10, LBZ + 1.2], [48, 36], [LX + 3.3, 1.42, LZ + 0.8], [LX - 0.4, 1.10, LBZ + 1.0], [44, 33], { focus: false, p: [null, herGo, null, herGo] });",
      "'goesL', [LX - 0.45, 1.44, LZ + 1.7], [LX - 0.15, 1.16, LBZ + 1.2], [62, 38], [LX - 0.40, 1.44, LZ + 1.45], [LX + 0.0, 1.17, LBZ + 1.2], [58, 35], { focus: false, p: [[LX - 0.10, 1.44, LZ + 2.0], [LX + 0.22, 1.16, LBZ + 1.2], [LX - 0.08, 1.44, LZ + 1.8], [LX + 0.24, 1.17, LBZ + 1.2]] });",'20 past his shoulder')
# ---------------- 10 · C: asleep from in front, then the doors
rep(Y,"keys.push(keyAt(T.after, 'after', eyeC(-0.578, 0.127, 1.7), SEATC, { cut: true, fp: 50, fd: 40 }), keyAt(tu0, 'after', eyeC(-0.566, 0.122, 1.69), SEATC, { fp: 49, fd: 39 }), keyAt(tu1, 'dawn', eyeC(-0.6, 0.06, 1.74), DAWNC, { fp: 56, fd: 46 }), keyAt(Math.max(T.end, tu1 + 0.1), 'dawn', eyeC(-0.62, 0.04, 1.75), DAWNC, { fp: 54, fd: 44 })); }",
      "/* (FRAMES, 23 Dec 2026: from above and behind her the picture was a mass of black hair on a white shirt: nobody could tell it is a woman asleep. Her lids shut now (R128): from low in front,\n"
      "           near, her bowed face, slowly nearer (never from the side, nor her lap: the take holds her forearms up off it); and its own cut to over her shoulder at the glass doors and the morning in them) */\n"
      "        const ASL = [CC[0], 0.99, CC[2] + 0.10], TOD = [LOB.x + 0.55, 1.42, WORLD.place.ST.porch + 0.5];\n"
      "        keys.push(...SH(T.after, tu0, 'after', eyeC(1.44, 0.58, 0.80), [ASL[0], 1.045, ASL[2]], [40, 30], eyeC(1.26, 0.50, 0.78), ASL, [37, 28], { focus: false }),\n"
      "                  ...SH(tu0, Math.max(T.end, tu1 + 0.1), 'dawn', eyeC(-1.00, 0.62, 1.42), TOD, [56, 44], eyeC(-0.92, 0.54, 1.45), [TOD[0], 1.48, TOD[2]], [53, 42], { focus: false })); }",'10 asleep, and the doors')
# (the two mornings' street has its cars and its people, the lobby's nights before them their cars: v30.0, R49)
rep(Y,"        if (t < T.lobby || (t >= T.after && k !== 'C')) hideF(cast.clerk);\n",
      "        if (t < T.lobby || (t >= T.after && k !== 'C')) hideF(cast.clerk);\n        { const st = t >= T.lobby && (t < T.after || k === 'C' || k === 'D') ? t : null; if (WORLD.streetTraffic) WORLD.streetTraffic(st, null, 150); if (WORLD.streetPeople) WORLD.streetPeople(t >= T.after ? st : null); }\n",'20 people and cars')
rep(Y,"camera.rotation.z += Math.sin(u * 23) * 0.03 * k0; camera.rotation.y = Math.sin(u * 17 + 0.7) * 0.05 * k0;\n      }, () => { F1.eyesOn = null; hideF(cast.zavier);","camera.rotation.z += Math.sin(u * 23) * 0.03 * k0; camera.rotation.y = Math.sin(u * 17 + 0.7) * 0.05 * k0;\n      }, () => { F1.eyesOn = null; if (WORLD.streetTraffic) WORLD.streetTraffic(null); if (WORLD.streetPeople) WORLD.streetPeople(null); hideF(cast.zavier);",'20 and gone with the film')
for f,s in T.items(): open(P+f,'w',encoding='utf-8').write(s)
print('written',len(T),'files in',P)
