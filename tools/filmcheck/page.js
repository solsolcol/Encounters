/* tools/filmcheck/page.js · THE STANDING MOTION CHECK, its measuring half (R112 of docs/V33.0-E5C5-PLAN.md, Chad, 22 Dec 2026: "why cant you fucking make it a sop to check for these
   sort of jerking problems?"). Evaluated inside the chapter's own closure (filmcheck.mjs, or an open lab): one film stepped as it plays, thirty times a second, nothing drawn; at every
   step the lens, every person's head, hips, hands and feet, the taxi, the doors. Answers with what a viewer would see as a fault:
     lens    the camera's speed or its turn changing in one step more than a hand can change it (cuts apart)
     snap    a head or hips thrown out of their way in one frame; a hand or a foot thrown further than a step throws it
     buzz    a head, hips or hand trembling: back and forth, frame after frame
     glide   someone going over the ground with their feet not going
    pace    someone going faster than they walk: her 1.0 m/s, him 1.55 (R93: her brisk walk came back by itself when a film's clock asked it of her, and nothing was looking)
     spin    a body turning faster than a body turns
     wall    someone's middle inside a wall, a desk, a plant
     door    someone's skin inside a door's leaf as it swings
     car     anything drawn on the street inside the taxi
     skin    a person's own skin inside a wall or a piece of furniture (R118)
     seat    someone riding in the taxi with their skin through their seat's back (R154)
     apart   the two of them nearer each other than friends keep: 1.5 m walking together (R115), a metre standing (R37, R76)
     face    a face that drops (R167): someone whose head stands 44 points tall or more on a phone's 1,688 drawn as the lighter body, whose face does not move; a piece of the full
             body (its lashes, its lids, its mouth) not shown with it; eight seconds seen without a blink; lips still over a line of their own; the EYES thrown from side to side
             (R169): turning faster than 55 degrees a second, or there and back within nine tenths of a second
     left    the lens left off its mount when the film ends (the first glimpse's bob left it up to 1.3 m high for the rest of the sitting, live from build 121 to 154)
   What is meant is named in allow.json, one moment at a time with its reason; never a whole kind. */
(NAME, OPT) => {
  const V = (x, y, z) => new THREE.Vector3(x, y, z), FM = FILMSAPI.films, S0 = new Set(), LX = new Set(['X']), LP = new Set(['P']), FPS = OPT.fps || 30, dt = 1 / FPS;
  const at = (x, z, ry) => { yaw.position.set(x, EYE, z); yaw.rotation.y = ry; pitch.rotation.x = 0; yaw.updateMatrixWorld(true); };
  const fallClock = (T, held) => { const FS = FILMSAPI.FALLSLOW || { k: 0.24, w: 0.62 }, win = typeof QUICK55 !== 'undefined' ? QUICK55.fall : 2.4, t1 = T.trip + Math.min(FS.w, FS.k * win); return (t) => { if (t >= t1 && FILMSAPI.FALL55 && FILMSAPI.FALL55.res === null) FILMSAPI.FALL55.res = held; return t >= T.trip && t < t1 ? FS.k : 1; }; };
  const FILMS = {
    open: () => [FM.open(OP55), OP55],
    knock: () => { at(2.3, -24.4, 3.1); const T = knockClock(S0, FM.knockLead()); return [FM.knock(T), T]; },
    knockH: () => { at(5.2, -26.2, 1.5); const T = knockClock(new Set(['H']), FM.knockLead()); return [FM.knock(T), T]; },
    knockB: () => { const T = knockClockB(S0); return [FM.knockB(T), T]; }, knockBP: () => { const T = knockClockB(LP); return [FM.knockB(T), T]; },
    glimpse1: () => { at(5.4, -29.4, 0); return [FM.glimpse(1, GL55), GL55]; }, glimpse2: () => { at(5.4, -29.4, 1.5); return [FM.glimpse(2, GL55), GL55]; }, glimpse3: () => { at(5.4, -29.4, 3.1); return [FM.glimpse(3, GL55), GL55]; },
/* (her fall: the quick moment slows the film's own clock to FALLSLOW.k for as long as its ring is open (main.js: an eventWait's `slow`), and the answer then picks how it goes on: stepped
       at full pace the fall read four times as fast as anyone sees it. Missed, and held) */
    mirror: () => { at(5.4, -29.4, 1.5); return [FM.mirror(MR55), MR55, fallClock(MR55, false)]; }, mirrorHeld: () => { at(5.4, -29.4, 1.5); return [FM.mirror(MR55), MR55, fallClock(MR55, true)]; },
    mirrorB: () => { const T = mirrorClockB(S0); return [FM.mirrorB(T, false), T]; }, mirrorBx: () => { const T = mirrorClockB(LX); return [FM.mirrorB(T, true), T]; },
    bridge: () => [FM.bridge(BR55), BR55],
    close: () => [FM.close(CL55), CL55] };
  for (const k of ['A', 'B', 'C', 'D']) { FILMS['end' + k] = () => { const T = endClock(k, S0); return [FILMSAPI.end(k, T, S0), T]; }; FILMS['end' + k + 'x'] = () => { const T = endClock(k, LX); return [FILMSAPI.end(k, T, LX), T]; };
    /* (22 Dec 2026, R118: the endings with the ledger's P, his answer at the knock, stage the two differently at her door in A and D, and no run of this check had ever played one:
       in A he stood 0.29 m from her there) */
    FILMS['end' + k + 'p'] = () => { const T = endClock(k, LP); return [FILMSAPI.end(k, T, LP), T]; }; }
  if (!NAME) return JSON.stringify(Object.keys(FILMS));
  /* (23 Dec 2026, R125's debug: EVERYONE WHERE PLAY HAS THEM AS THE FILM BEGINS. A film is told where a person stood in play and gives the place back; stepped from an empty room the two visions of
     hers were passed for three days while Cheryl vanished from it after either) */
  const PLAYED = { knock: 'room', knockH: 'room', knockB: 'door', knockBP: 'door', glimpse1: 'room', glimpse2: 'hers', glimpse3: 'hers', mirror: 'hers', mirrorHeld: 'hers', mirrorB: 'hers', mirrorBx: 'hers' }, PH = PLAYED[NAME] || (/^end/.test(NAME) ? 'ask' : null);
  if (PH && typeof worldPhase === 'function') worldPhase(PH, false);
  const WAS = {}; if (/^glimpse/.test(NAME)) for (const n of Object.keys(cast)) { const P = cast[n]; if (P && P.ready && !P.hidden && P.group.visible) WAS[n] = [P.group.position.x, P.group.position.z]; }
  const bone = (P, re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; }, who = Object.keys(cast).filter(n => cast[n] && cast[n].ready);
  const B = {}; for (const w of who) { const P = cast[w]; B[w] = { head: P.head || bone(P, /head$/i), hips: bone(P, /hips$/i), handL: bone(P, /lefthand$/i), handR: bone(P, /righthand$/i), footL: bone(P, /leftfoot$/i), footR: bone(P, /rightfoot$/i) }; }
  const PARTS = ['head', 'hips', 'handL', 'handR', 'footL', 'footR'], SNAP = { head: 16, hips: 14, handL: 46, handR: 46, footL: 75, footR: 75 }, F = [], q = V(), inv = new THREE.Matrix4();
  const fault = (kind, w, t, amt, note = '') => { const L = F[F.length - 1], same = F.filter(f => f.kind === kind && f.who === w && f.note === note).pop(); if (same && t - same.t1 < 0.45) { same.t1 = +t.toFixed(2); same.n++; if (kind === 'apart' ? amt < same.worst : amt > same.worst) same.worst = +amt.toFixed(2); } else F.push({ kind, who: w, t0: +t.toFixed(2), t1: +t.toFixed(2), n: 1, worst: +amt.toFixed(2), note }); };
  const t00 = performance.now(); let X, T, CL; camera.position.set(0, 0, 0); if (NAME !== 'open' && typeof WORLD !== 'undefined') { try { if (WORLD.cabAt) WORLD.cabAt(null); if (WORLD.taxiAt) WORLD.taxiAt(null); } catch (e) { /* a chapter without a taxi */ } } [X, T, CL] = FILMS[NAME](); X.begin(F1.api, F1.s); const END = T.end != null ? T.end : T.stop, R = [];
  /* ---- the street's own triangles by the metre, for the taxi: everything that stands still, once; what moves, as it is at each moment */
  let CARS = null; const CARBOX = { L: 2.25, W: 0.93, y0: 0.25, y1: 1.5 };
  const part = (m, g) => { for (let o = m; o; o = o.parent) if (o === g) return true; return false; }, shown = (m) => { for (let o = m; o; o = o.parent) if (!o.visible) return false; return true; };
  const thin = (m) => { const M = Array.isArray(m.material) ? m.material[0] : m.material; if (!M || M.blending === THREE.AdditiveBlending || (M.transparent && M.opacity < 0.4)) return true; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox; return Math.min(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z) < 0.004; };   // (light, glass haze and flat cards are no body)
  function carsAt(t) {
    const cab = typeof cabG !== 'undefined' && cabG.visible, g = cab ? cabG : WORLD.taxi; if (!g || !g.visible) return; const th = cab ? (CAB.th || 0) : -g.rotation.y, cx = g.position.x, cy = g.position.y, cz = g.position.z, co = Math.cos(th), sn = Math.sin(th);
    if (!CARS) { let r = WORLD.taxi; while (r.parent) r = r.parent; CARS = { root: r, still: new Map() }; }
    const near = new THREE.Box3(V(cx - 2.8, cy + 0.2, cz - 2.8), V(cx + 2.8, cy + 1.6, cz + 2.8)), bb = new THREE.Box3(), M = new THREE.Matrix4(), test = (ax, ay, az, bx, by, bz, dx, dy, dz) => {
      const P = [[ax, ay, az], [bx, by, bz], [dx, dy, dz]].map(([x, y, z]) => [(x - cx) * co + (z - cz) * sn, y - cy, -(x - cx) * sn + (z - cz) * co]); const lo = [0, 1, 2].map(j => Math.min(P[0][j], P[1][j], P[2][j])), hi = [0, 1, 2].map(j => Math.max(P[0][j], P[1][j], P[2][j]));
      return hi[0] > -CARBOX.L && lo[0] < CARBOX.L && hi[2] > -CARBOX.W && lo[2] < CARBOX.W && hi[1] > CARBOX.y0 && lo[1] < CARBOX.y1 && hi[0] - lo[0] < 3 && hi[2] - lo[2] < 3; };
    CARS.root.traverse(m => { if ((!m.isMesh && !m.isInstancedMesh) || m.isSkinnedMesh || !m.geometry || !m.geometry.attributes.position || thin(m) || part(m, cabG) || part(m, WORLD.taxi)) return; if (!shown(m)) return; for (const w in cast) if (cast[w] && cast[w].group && part(m, cast[w].group)) return;
      const geo = m.geometry; if (!geo.boundingBox) geo.computeBoundingBox(); const n = m.isInstancedMesh ? m.count : 1, p = geo.attributes.position, idx = geo.index, N = idx ? idx.count : p.count; m.updateWorldMatrix(true, false);
      for (let k = 0; k < n; k++) { if (m.isInstancedMesh) { m.getMatrixAt(k, M); M.premultiply(m.matrixWorld); } else M.copy(m.matrixWorld); bb.copy(geo.boundingBox).applyMatrix4(M); if (!bb.intersectsBox(near)) continue;
        const big = bb.max.x - bb.min.x > 12 || bb.max.z - bb.min.z > 12; let hits = 0, ex = null;
        if (big) { let S = CARS.still.get(m); if (!S) { S = new Map(); const c = [V(), V(), V()]; for (let i = 0; i < N; i += 3) { for (let j = 0; j < 3; j++) c[j].fromBufferAttribute(p, idx ? idx.getX(i + j) : i + j).applyMatrix4(M); const y0 = Math.min(c[0].y, c[1].y, c[2].y), y1 = Math.max(c[0].y, c[1].y, c[2].y); if (y1 < 0.05 || y0 > 1.7) continue; const x0 = Math.min(c[0].x, c[1].x, c[2].x), x1 = Math.max(c[0].x, c[1].x, c[2].x); if (x1 - x0 > 6) continue; const tr = [c[0].x, c[0].y, c[0].z, c[1].x, c[1].y, c[1].z, c[2].x, c[2].y, c[2].z]; for (let u = Math.floor(x0); u <= Math.floor(x1); u++) { let a = S.get(u); if (!a) S.set(u, a = []); a.push(tr); } } CARS.still.set(m, S); }
          for (let u = Math.floor(cx - 2.6); u <= Math.floor(cx + 2.6); u++) for (const tr of S.get(u) || []) if (test(...tr)) { hits++; ex = ex || [tr[0], tr[2]]; } }
        else { const c = [V(), V(), V()]; for (let i = 0; i < N; i += 3) { for (let j = 0; j < 3; j++) c[j].fromBufferAttribute(p, idx ? idx.getX(i + j) : i + j).applyMatrix4(M); if (test(c[0].x, c[0].y, c[0].z, c[1].x, c[1].y, c[1].z, c[2].x, c[2].y, c[2].z)) { hits++; ex = ex || [c[0].x, c[0].z]; } } }
        if (hits > 1) { let nm = ''; for (let o = m; o && !nm; o = o.parent) if (o.name && !/^(Mesh|Scene|Group|Object|output)/.test(o.name)) nm = o.name; fault('car', cab ? 'cab' : 'taxi', t, hits, (nm || '?') + ' at x ' + Math.round(ex[0]) + ', z ' + Math.round(ex[1])); } } });
  }
  /* THE POSED SKIN, EACH BONE'S MATRIX MADE ONCE (R222, 24 Dec 2026: the check was the longest wait of every build). three's getVertexPosition makes the matrix of a point's four bones again for every point it reads: two thirds of a film's
     time went there. Here each bone's is made once each time a body is read and each point's own numbers (its place in the bind, its bones, its weights) are kept; the same operations in the same order, so the same number to the last bit
     (proved over all 26 films: every fault, moment and worst the same). A mesh whose shape a feeling moves has only the shapes that are on added. each(x, y, z): the point in the room; `n`: about how many points a mesh */
  const SKK = new WeakMap(), SKB = new Map(), SKM = new THREE.Matrix4(), SKV = V(), skinFresh = () => SKB.clear(), aff = (e, x, y, z, o) => { const w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]); o[0] = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w; o[1] = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w; o[2] = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w; }, SB3 = [0, 0, 0];
  function skinEach(m, n, each) { const g = m.geometry, pos = g.attributes.position, N = pos.count, st = Math.max(1, Math.floor(N / n)), S = m.skeleton; let c = SKK.get(m); if (!c || c.st !== st || c.g !== g) { const si = g.attributes.skinIndex, sw = g.attributes.skinWeight, L = Math.ceil(N / st); c = { st, g, L, I: new Int32Array(L * 4), W: new Float64Array(L * 4), P: new Float64Array(L * 3), T: new Map() };
      for (let k = 0, i = 0; i < N; i += st, k++) { for (let q = 0; q < 4; q++) { c.I[k * 4 + q] = si.getComponent(i, q); c.W[k * 4 + q] = sw.getComponent(i, q); } SKV.fromBufferAttribute(pos, i); c.P[k * 3] = SKV.x; c.P[k * 3 + 1] = SKV.y; c.P[k * 3 + 2] = SKV.z; } SKK.set(m, c); }
    let B = SKB.get(S); if (!B) { B = S.bones.map((b, j) => { SKM.multiplyMatrices(b.matrixWorld, S.boneInverses[j]); return Float64Array.from(SKM.elements); }); SKB.set(S, B); } const mp = g.morphAttributes.position, fl = m.morphTargetInfluences; let on = null; if (mp && fl) for (let j = 0; j < mp.length; j++) { if (fl[j] === 0) continue; let T = c.T.get(j); if (!T) { T = new Float64Array(c.L * 3); for (let k = 0; k < c.L; k++) { SKV.fromBufferAttribute(mp[j], k * st); T[k * 3] = SKV.x; T[k * 3 + 1] = SKV.y; T[k * 3 + 2] = SKV.z; } c.T.set(j, T); } (on = on || []).push([T, fl[j]]); }
    const bind = m.bindMatrix.elements, inv = m.bindMatrixInverse.elements, W = m.matrixWorld.elements;
    for (let k = 0; k < c.L; k++) { let x = c.P[k * 3], y = c.P[k * 3 + 1], z = c.P[k * 3 + 2]; if (on) { if (!g.morphTargetsRelative) { THREE.Mesh.prototype.getVertexPosition.call(m, k * st, SKV); x = SKV.x; y = SKV.y; z = SKV.z; } else { let ax = 0, ay = 0, az = 0; for (const [T, f] of on) { ax += T[k * 3] * f; ay += T[k * 3 + 1] * f; az += T[k * 3 + 2] * f; } x += ax; y += ay; z += az; } } const bx = bind[0] * x + bind[4] * y + bind[8] * z + bind[12], by = bind[1] * x + bind[5] * y + bind[9] * z + bind[13], bz = bind[2] * x + bind[6] * y + bind[10] * z + bind[14], bw = bind[3] * x + bind[7] * y + bind[11] * z + bind[15]; let vx = 0, vy = 0, vz = 0; for (let q = 0; q < 4; q++) { const w = c.W[k * 4 + q]; if (w === 0) continue; const e = B[c.I[k * 4 + q]]; vx += (e[0] * bx + e[4] * by + e[8] * bz + e[12] * bw) * w; vy += (e[1] * bx + e[5] * by + e[9] * bz + e[13] * bw) * w; vz += (e[2] * bx + e[6] * by + e[10] * bz + e[14] * bw) * w; } aff(inv, vx, vy, vz, SB3); aff(W, SB3[0], SB3[1], SB3[2], SB3); each(SB3[0], SB3[1], SB3[2]); } }
  /* ---- a person's own skin against a swinging door's leaf */
  const DV = V(); function doorsAt(t) {
    for (const [Fl, R_] of Object.entries(FLOORS)) for (const [no, D] of Object.entries((R_ && R_.doors) || {})) { if (!D || !D.piv || !(D.k > 0.01)) continue; D.piv.updateWorldMatrix(true, true); inv.copy(D.piv.matrixWorld).invert(); const hx = D.piv.matrixWorld.elements[12], hz = D.piv.matrixWorld.elements[14];
      for (const w of who) { const P = cast[w]; if (P.hidden || !P.group.visible) continue; const g = P.group.position; if (Math.hypot(g.x - hx, g.z - hz) > 1.6) continue; let n = 0; P.group.updateWorldMatrix(true, true); skinFresh();
        P.group.traverse(o => { if (!o.isSkinnedMesh || !o.visible || !o.geometry.attributes.position) return; skinEach(o, 700, (x, y, z) => { DV.set(x, y, z).applyMatrix4(inv); if (DV.z > 0 && DV.z < 0.93 && DV.y > 0.02 && DV.y < 2.05 && Math.abs(DV.x) < 0.02) n++; }); });
        if (n > 1) fault('door', w, t, n, 'door ' + no); } } }
  /* (someone is RIDING in the taxi's cabin this frame: the film's own word for it, each frame. The cabin merely being drawn is not that: an open lab's paused opening shows it
     between two films, and every check that steps aside for the cabin stepped aside for whole films: five runs on 22 Dec read 'no fault' where there were thirty) */
  const RIDING = () => typeof cabG !== 'undefined' && cabG.visible && who.some(w => cast[w].carried);
  /* ---- a person's middle inside something solid */
  /* (the chapter's own solids, as they stand at that moment: a door's goes under the floor while it is open. A body is a disc 0.17 m across its middle; seated or lying, it is in its seat) */
  const SB = new THREE.Box3(), SOLS = typeof solids !== 'undefined' ? solids : [];
  function wallsAt(t) { if (RIDING()) return; const L = who.map(w => cast[w]).filter(P => !P.hidden && P.group.visible && !/Sit|Doze|Cry_Seated|Chair|Lying|Fall|Stand_Up/i.test(P.cur || '')); if (!L.length) return; const SKIN = new Map();
    for (const s of SOLS) { if (s.position.y < -1) continue; s.updateWorldMatrix(true, false); SB.setFromObject(s); if (SB.max.y < 0.3 || SB.min.y > 1.3) continue;
      for (const P of L) { const g = P.group.position, dx = Math.max(SB.min.x - g.x, 0, g.x - SB.max.x), dz = Math.max(SB.min.z - g.z, 0, g.z - SB.max.z), d = Math.hypot(dx, dz), nm = P === cast.cheryl ? 'cheryl' : P === cast.zavier ? 'zavier' : 'someone', at = 'the solid at x ' + ((SB.min.x + SB.max.x) / 2).toFixed(1) + ', z ' + ((SB.min.z + SB.max.z) / 2).toFixed(1);
        if (d < 0.17) fault('wall', nm, t, (0.17 - d) * 100, 'cm into ' + at);
        /* (22 Dec 2026, R118: "When cheryl exits the room, she clips into her room's cupboard": the disc at her feet read 2.6 cm into the wardrobe where her shoulder and her swinging
           arm were through its doors) HER OWN SKIN against the solid, as a door's leaf is read: a body within 0.75 m of it has its posed skin sampled once this frame (900 points a
           mesh) and the points more than a centimetre INSIDE the solid counted; three or more is a fault */
        else if (d < 0.75) { let pts = SKIN.get(P); if (!pts) { pts = []; P.group.updateWorldMatrix(true, true); skinFresh();
            P.group.traverse(o => { if (!o.isSkinnedMesh || !o.visible || !o.geometry.attributes.position) return; skinEach(o, 900, (x, y, z) => { pts.push(x, y, z); }); }); SKIN.set(P, pts); }
          let n = 0; for (let i = 0; i < pts.length; i += 3) if (pts[i] > SB.min.x + 0.01 && pts[i] < SB.max.x - 0.01 && pts[i + 2] > SB.min.z + 0.01 && pts[i + 2] < SB.max.z - 0.01 && pts[i + 1] > SB.min.y + 0.01 && pts[i + 1] < SB.max.y - 0.01) n++;
          if (n >= 3) fault('skin', nm, t, n, 'points of the body inside ' + at); } } } }
  /* ---- (R154, 23 Dec 2026: "Why is the driver clipping through his seat", his ring round the driver's seat back, his shirt showing through it from the back seat) SOMEONE RIDING,
     THROUGH THEIR SEAT'S BACK. No check read a body against the cab's seats: the driver's place in his seat was never fitted again when his sitting take was changed (R94), and his
     back stood up to 7 cm behind his seat back's rear face (2,096 skin points over five moments of his take, build 166, live). The cab's own shape is read once, in its own frame
     (its right +x, its nose -z), from its triangles onto 2 cm cells: the driver's seat back's REAR face (what the back seat's lens sees) and the back bench's FRONT face. Every
     third step each rider's posed skin (900 points a mesh) is laid in that frame. The driver: three points or more behind his seat back's rear face is his body through it. A
     passenger: three points or more deeper than 8 cm in the bench's back (a seated body presses 5 to 6 cm into it where the cushion meets the back, hidden from every lens:
     measured on both the same day; more is a body in the seat) */
  let SEATG = null; const SI = new THREE.Matrix4(), SQ = V();
  function seatGrids() {
    const tris = [], a = V(), b = V(), c = V(), M = new THREE.Matrix4(); cabG.updateMatrixWorld(true); SI.copy(cabG.matrixWorld).invert();
    cabG.traverse(m => { if (!m.isMesh || m.isSkinnedMesh || !m.geometry || !m.geometry.attributes.position || /^(glass|win)$/.test(m.name) || thin(m)) return; const p = m.geometry.attributes.position, idx = m.geometry.index, N = idx ? idx.count : p.count; if (N < 18000) return; M.multiplyMatrices(SI, m.matrixWorld);
      for (let i = 0; i < N; i += 3) { a.fromBufferAttribute(p, idx ? idx.getX(i) : i).applyMatrix4(M); b.fromBufferAttribute(p, idx ? idx.getX(i + 1) : i + 1).applyMatrix4(M); c.fromBufferAttribute(p, idx ? idx.getX(i + 2) : i + 2).applyMatrix4(M);
        if (Math.max(a.y, b.y, c.y) < 0.45 || Math.min(a.y, b.y, c.y) > 1.15 || Math.max(a.z, b.z, c.z) < -0.05 || Math.min(a.z, b.z, c.z) > 1.4 || Math.max(a.x, b.x, c.x) < -0.66 || Math.min(a.x, b.x, c.x) > 0.68) continue;
        tris.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z); } });
    const grid = (x0, x1, y0, y1, z0, z1, far) => { const C = 0.02, NX = Math.round((x1 - x0) / C), NY = Math.round((y1 - y0) / C), G = new Float32Array(NX * NY).fill(NaN);
      for (let i = 0; i < tris.length; i += 9) { const ax = tris[i], ay = tris[i + 1], az = tris[i + 2], bx = tris[i + 3], by = tris[i + 4], bz = tris[i + 5], cx = tris[i + 6], cy = tris[i + 7], cz = tris[i + 8];
        if (Math.max(az, bz, cz) < z0 || Math.min(az, bz, cz) > z1) continue; const det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy); if (Math.abs(det) < 1e-10) continue;
        const i0 = Math.max(0, Math.floor((Math.min(ax, bx, cx) - x0) / C)), i1 = Math.min(NX - 1, Math.floor((Math.max(ax, bx, cx) - x0) / C)), j0 = Math.max(0, Math.floor((Math.min(ay, by, cy) - y0) / C)), j1 = Math.min(NY - 1, Math.floor((Math.max(ay, by, cy) - y0) / C));
        for (let j = j0; j <= j1; j++) for (let k = i0; k <= i1; k++) { const x = x0 + (k + 0.5) * C, y = y0 + (j + 0.5) * C, u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / det, v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / det, w = 1 - u - v; if (u < -0.001 || v < -0.001 || w < -0.001) continue;
          const z = u * az + v * bz + w * cz; if (z < z0 || z > z1) continue; const q = j * NX + k, g = G[q]; if (g !== g || (far ? z > g : z < g)) G[q] = z; } }
      return { G, NX, NY, x0, y0, C }; };
    return { n: tris.length / 9, drv: grid(0.12, 0.66, 0.50, 1.10, 0.0, 0.45, true), her: grid(-0.62, -0.16, 0.62, 1.10, 1.0, 1.35, false), him: grid(0.16, 0.62, 0.62, 1.10, 1.0, 1.35, false) };
  }
  function seatsAt(t) { if (!RIDING()) return; if (!SEATG) SEATG = seatGrids(); if (!SEATG.n) return; cabG.updateMatrixWorld(true); SI.copy(cabG.matrixWorld).invert();
    for (const w of who) { const P = cast[w]; if (!P.carried || P.hidden || !P.group.visible || !B[w].hips) continue; B[w].hips.getWorldPosition(SQ).applyMatrix4(SI);
      const S = SQ.z < 0.5 ? (SQ.x > 0 ? SEATG.drv : null) : SQ.x < 0 ? SEATG.her : SEATG.him; if (!S) continue; const front = S === SEATG.drv, lim = front ? 0.003 : 0.08; let n = 0, worst = 0; P.group.updateWorldMatrix(true, true); skinFresh();
      P.group.traverse(o => { if (!o.isSkinnedMesh || !o.visible || !o.geometry.attributes.position) return; 
        skinEach(o, 900, (x, y, z) => { SQ.set(x, y, z).applyMatrix4(SI); const k = Math.floor((SQ.x - S.x0) / S.C), j = Math.floor((SQ.y - S.y0) / S.C); if (k < 0 || j < 0 || k >= S.NX || j >= S.NY) return;
          const g = S.G[j * S.NX + k]; if (g !== g) return; const d = SQ.z - g; if (d > lim) { n++; if (d > worst) worst = d; } }); });
      if (n >= 3) fault('seat', w, t, worst * 100, front ? "cm behind the seat's back: the body through it" : "cm into the back seat's back"); } }
  /* ---- (R167 of docs/V33.0-E5C5-PLAN.md, 23 Dec 2026: "Are the eyeball and lashes fixes always on and consistent throughout the entire chapter and every cutscene? Will there be
     instances where it somehow drops?"; R168: "from a code perspective") A FACE THAT DROPS, read off the game's own choice at every step and off what is laid on the face, never off a picture. The head's size
     is worked out here from the lens and the head's own bone, not taken from the rule it checks */
  /* the way a face points in the room, about the upright: with the eyes' own turn in it, their line of sight (a head that comes round under eyes that hold a thing is no move of theirs) */
  const FYQ = new THREE.Quaternion(), FYV = V(), faceYaw = (P) => { if (!P.headRest) return 0; P.head.getWorldQuaternion(FYQ); FYV.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(FYQ); return Math.atan2(FYV.x, FYV.z); };
  const EYES = OPT.eyes ? [] : null;      // (EYES=<file>, filmcheck.mjs: every step's eyes and what they are asked: [who, t, across, up, the look asked for against the face, degrees, the shot])
  const FC = {}, FV = V(), FI = new THREE.Matrix4(), FCP = 390 / 844, faces = typeof peopleLevels === 'function' && typeof faceOf === 'function';
  function facesAt(t) { if (!faces) return; camera.updateMatrixWorld(true); FI.copy(camera.matrixWorld).invert(); peopleLevels(); const tn = Math.tan(camera.fov * Math.PI / 360);
    for (const w of who) { const P = cast[w]; if (!P.head || !P.lv || P.hidden || !P.group.visible) { delete FC[w]; continue; } const F = P.face, hasFace = (P.lv[0] || P.lv[1] || []).some(m => m.morphTargetInfluences && m.morphTargetInfluences.length >= 11); if (!hasFace) continue;
      P.head.getWorldPosition(FV); FV.y += 0.09; FV.applyMatrix4(FI); const z = -FV.z, px = z > 0.05 ? 0.24 * 844 / tn / z : 0; if (px < 44 || Math.abs(FV.y / z / tn) > 1 || Math.abs(FV.x / z / tn) > Math.max(FCP, 16 / 9)) { delete FC[w]; continue; }
      const L0 = P.lv[0] && P.lv[0].length ? P.lv[0] : P.lv[1]; if (P.lv[0] && P.lv[0].length && P.lvShown !== 0) { fault('face', w, t, px, 'points of head drawn as the lighter body (no blink, no lips)'); continue; }
      const off = L0.filter(m => !m.visible).length; if (off) fault('face', w, t, off, 'pieces of the full body not shown (lashes, lids or mouth)');
      const c = FC[w] || (FC[w] = { b: t, key: null, k0: 0, mx: 0 }), v = F && F.v; if (!v) { if (t - c.b > 0.5) fault('face', w, t, px, 'points of head with nothing laid on the face'); continue; }
      if (EYES) EYES.push([w, +t.toFixed(3), +v[8].toFixed(3), +v[9].toFixed(3), F.yw != null ? +(F.yw * 57.3).toFixed(1) : null, String(F1.seg)]);
      if (v[0] > 0.85 || F.tk > 0.3) c.b = t; if (t - c.b > 8) fault('face', w, t, t - c.b, 'seconds seen without a blink');
      /* (R169, 23 Dec 2026: "Sonetimes the eyes and iris and the white glitter in the eyes of both characters seem to randomly twitch and move rapidly left to right or right to left") the eyes themselves, in their own turn (1 is 18 degrees):
         how fast between two steps, whether they hold what they look at, and their line of sight in the room (the head's turn and theirs together) going over three degrees and back within 0.6 s, the eyes themselves in it (both ways faster than 10 degrees a second: a slow settle is no move). A cut sets them down elsewhere: that is no move; and what
         stands past an eye's reach (17 degrees across here) cannot be held through a turn of the head: that is the reach, not a twitch. 140 degrees a second: a little over the fastest our own rule goes (1.875 / 0.014 = 134) */
      const rm = v[8] + faceYaw(P) / 0.3142; if (c.seg !== F1.seg || c.et == null || t - c.et > 0.2) { c.seg = F1.seg; c.et = t; c.ex = v[8]; c.ey = v[9]; c.rx = rm; c.mv = null; c.off = t; } else if (t - c.et > 1e-4) { const q = t - c.et, sp = Math.hypot(v[8] - c.ex, v[9] - c.ey) / q * 18; if (sp > 140 && v[0] < 0.5 && Math.abs(Math.atan2(Math.sin((rm - v[8] - c.rx + c.ex) * 0.3142), Math.cos((rm - v[8] - c.rx + c.ex) * 0.3142))) * 57.3 / q < 40) fault('face', w, t, sp, 'degrees a second: the eyes thrown'); if (F.yw == null || Math.abs(v[8] * 18 - Math.max(-18, Math.min(18, F.yw * 57.3))) < 3.2 || Math.abs(F.yw) > 0.62 || v[9] > 0.3 || F.tk > 0.02 || F.as > 0.02 || v[0] > 0.6) c.off = t; else if (t - c.off > 0.8) fault('face', w, t, Math.abs(v[8] * 18 - F.yw * 57.3), 'degrees off what they look at: the eyes do not hold it');
        if (F.yw == null || Math.abs(F.yw) > 0.285) c.rch = t; const m = c.mv || (c.mv = { d: 0, t0: t, x0: (c.ru = 0), v0: c.ex, pk: 0 }), dr = (rm - c.rx) * 0.3142, dx = Math.atan2(Math.sin(dr), Math.cos(dr)) / 0.3142, dir = Math.abs(dx) / q > 0.25 ? Math.sign(dx) : 0; c.ru = (c.ru || 0) + dx; if (dir && dir !== m.d) { const amp = Math.abs(c.ru - dx - m.x0), go = amp > 0.167 && amp / Math.max(0.03, c.et - m.t0) > 0.55; if (m.d && go && m.last && m.last.go && t - m.last.t < 0.6 && !(t - c.rch < 0.7) && v[0] < 0.5 && Math.abs((v[8] - m.v0) * 18) > 3) fault('face', w, t, amp * 18, 'degrees: the eyes there and back'); m.last = m.d ? { go, t } : m.last; m.d = dir; m.x0 = c.ru - dx; m.t0 = c.et; m.v0 = c.ex; } c.et = t; c.ex = v[8]; c.ey = v[9]; c.rx = rm; }
      /* (R184 to R186, 24 Dec 2026, of builds 175 and 176, which had passed everything here: "Cheryl's eyes are always half closed all the time and overly twitchy and overly dramatic. Zavier's eyes also have that problem plus ... a smirk and smug for no
         reason"; "extremely rigid and stiff looking") A FACE IS STILL AND ITS EYES ARE OPEN. Read off the engine's own face, asleep, taken and crying left out: an eye less than four fifths open for longer than a blink and a glance (what the upper lid comes down with a look downward is the look's, a quarter of the eye for the whole look, as on real people); one side of a mouth
         by itself; brows, lids, cheeks and corners turning back on themselves too often; any of them thrown. On build 176 her eyes failed it for 99 % of the opening and a mouth went one-sided for 85 to 91 % of the night */
      const QI = typeof FACE !== 'undefined' && FACE.I, a = P.fv; if (QI && a && !(F.as > 0.02 || F.tk > 0.02 || F.cr > 0.02)) { const m = (n) => 0.5 * (a[QI[n + 'Left']] + a[QI[n + 'Right']]), d = (n) => Math.abs(a[QI[n + 'Left']] - a[QI[n + 'Right']]);
        const op = (1 - Math.max(0, m('eyeBlink') - 0.26 * m('eyeLookDown'))) * (1 - 0.235 * m('eyeSquint') - 0.10 * m('cheekSquint') - 0.073 * m('noseSneer')); if (op > 0.80 || c.op == null) c.op = t; else if (t - c.op > 1.1) fault('face', w, t, (1 - op) * 100, 'per cent of the eye shut, and no blink: half closed');
        const sd = Math.max(d('mouthSmile'), d('mouthDimple'), d('mouthFrown'), d('mouthPress'), a[QI.mouthLeft], a[QI.mouthRight]); if (sd < 0.06 || c.sd == null) c.sd = t; else if (t - c.sd > 0.4) fault('face', w, t, sd, 'of one side of the mouth by itself: a smirk');
        /* (24 Dec 2026, R185: "he keeps having a smirk and smug for no reason") AND NO SMILE ON HIM AT ALL, on both corners alike too: a filmed person's tucked corners came in with build 179 through the one layer his ruling did not stand at, and the line above, which reads one side against the other, was blind to it */
        if (w === 'zavier') { const sm = Math.max(a[QI.mouthSmileLeft], a[QI.mouthDimpleLeft], a[QI.cheekSquintLeft]); if (sm > 0.06) fault('face', w, t, sm, 'of a smile on him: not his to show'); }
        const Z = c.zz || (c.zz = {}), W = c.tw || (c.tw = []); for (const n of ['browInnerUp', 'browDown', 'browOuterUp', 'eyeSquint', 'cheekSquint', 'mouthFrown']) { const x = m(n), z = Z[n] || (Z[n] = { x, e: x, d: 0, t }); if (F1.seg !== z.s) { z.s = F1.seg; z.e = z.x = x; z.d = 0; z.t = t; continue; }
          const q = t - z.t; if (q > 1e-4) { const sp = Math.abs(x - z.x) / q; if (sp > (/^mouth(Frown|Smile)/.test(n) ? 2.4 : 1.7)) fault('face', w, t, sp, 'of its whole way a second: ' + n + ' thrown, not eased'); } z.x = x; z.t = t; if (z.d >= 0 && x > z.e) { z.e = x; z.d = 1; } else if (z.d <= 0 && x < z.e) { z.e = x; z.d = -1; } else if (Math.abs(x - z.e) > 0.04) { W.push(t); z.e = x; z.d = -z.d || 1; } }
        while (W.length && t - W[0] > 10) W.shift(); if (W.length > 36) fault('face', w, t, W.length, 'turns of brow, lid, cheek and corner in ten seconds: a face that fidgets');
      } else { c.op = c.sd = t; c.zz = null; }
      if (F.key !== c.key) { if (c.key && c.t1 - c.k0 > 0.8 && c.mx < 0.06) fault('face', w, c.t1, c.mx, 'the most the lips move over ' + c.key); c.key = F.key || null; c.k0 = t; c.mx = 0; } if (c.key) { c.t1 = t; c.mx = Math.max(c.mx, v[1] + v[2] + v[3]); } } }
  /* ---- the film, step by step */
  let seg = null, i = 0; const LK = [];
  for (let t = 0; t < END - 0.02; t += dt * (CL ? CL(t) : 1), i++) {
    X.frame(t); const cut = seg != null && F1.seg !== seg; seg = F1.seg; const cab = RIDING(); if (cab) { cabG.updateMatrixWorld(true); inv.copy(cabG.matrixWorld).invert(); }
    const r = { t, cut, cab, P: {} }; const cp = Math.cos(pitch.rotation.x); LK.push([yaw.position.x, yaw.position.y, yaw.position.z, -Math.sin(yaw.rotation.y) * cp, Math.sin(pitch.rotation.x), -Math.cos(yaw.rotation.y) * cp, camera.fov]);
    for (const w of who) { const P = cast[w]; if (P.hidden || !P.group.visible) continue; P.group.updateMatrixWorld(true); const o = { g: [P.group.position.x, P.group.position.z, P.group.rotation.y] }; for (const k of PARTS) { const b = B[w][k]; if (!b) continue; b.getWorldPosition(q); if (cab) q.applyMatrix4(inv); o[k] = [q.x, q.y, q.z]; } r.P[w] = o; }
    R.push(r); facesAt(t); if (i % 3 === 0) { doorsAt(t); wallsAt(t); seatsAt(t); if (OPT.cars !== false) carsAt(t); }
  }
  /* (22 Dec 2026, build 156) HOW NEAR IS TOO NEAR, by his own words and not one number of mine for both: WALKING TOGETHER, 1.5 m
     ("Increase the distance between zavier and cheryl, dont make them walk so close together", R115: said of the opening, held in
     every film); STANDING, a metre (R37 and R76, where the two were first put "a metre from him, not two thirds of one", and he has
     watched them stand so since: 0.95 here, the stations being set by hand). Walking is both of them having gone 0.15 m or more in
     the half second before, with no cut in it (a cut sets a body down elsewhere: that is no walk) */
  { const NW = OPT.apartWalk || 1.5, NS = OPT.apart || 0.95, HALF = Math.round(FPS / 2);
    for (let k = 0; k < R.length; k++) { const r = R[k], a = r.P.zavier, b = r.P.cheryl; if (!a || !b || r.cab) continue;
      const d = Math.hypot(a.g[0] - b.g[0], a.g[1] - b.g[1]), j = Math.max(0, k - HALF), pa = R[j].P.zavier, pb = R[j].P.cheryl;
      let cutIn = !pa || !pb || R[j].cab; for (let q = j + 1; q <= k && !cutIn; q++) if (R[q].cut) cutIn = true;
      const both = !cutIn && k > j && Math.hypot(a.g[0] - pa.g[0], a.g[1] - pa.g[1]) > 0.15 && Math.hypot(b.g[0] - pb.g[0], b.g[1] - pb.g[1]) > 0.15;
      if (d < (both ? NW : NS)) fault('apart', 'the two of them', r.t, d, both ? 'both walking' : ''); } }
  const d2 = (a, b, c) => [c[0] - 2 * b[0] + a[0], c[1] - 2 * b[1] + a[1], c[2] - 2 * b[2] + a[2]], len = (v) => Math.hypot(v[0], v[1], v[2]);
  for (let k = 2; k < R.length; k++) { if (R[k].cut || R[k - 1].cut) continue; const a = LK[k - 2], b = LK[k - 1], c = LK[k], e = len(d2(a, b, c)) * FPS, w = Math.hypot(c[3] - 2 * b[3] + a[3], c[4] - 2 * b[4] + a[4], c[5] - 2 * b[5] + a[5]) * FPS * 57.3, f = Math.abs(c[6] - 2 * b[6] + a[6]) * FPS; if (e > 0.25) fault('lens', 'the camera', R[k].t, e, 'its way, m/s changed in a frame'); if (w > 9) fault('lens', 'the camera', R[k].t, w, 'its look, degrees/s changed in a frame'); if (f > 9) fault('lens', 'the camera', R[k].t, f, 'its zoom'); }
  for (const w of who) for (const pt of PARTS) { const J = []; for (let k = 2; k < R.length; k++) { const a = R[k - 2].P[w], b = R[k - 1].P[w], c = R[k].P[w]; if (!a || !b || !c || !a[pt] || !b[pt] || !c[pt] || R[k].cut || R[k - 1].cut || R[k].cab !== R[k - 2].cab) { J.push(null); continue; } const v = d2(a[pt], b[pt], c[pt]), m = len(v) * 1000; J.push(v); const gv = /hand|foot/.test(pt) ? Math.hypot(c.g[0] - b.g[0], c.g[1] - b.g[1]) * FPS : 0; if (m > SNAP[pt] * (1 + 0.9 * gv)) fault('snap', w, R[k].t, m, pt); }   // (a hand or a foot is thrown further the faster the body goes: a heel coming down from a brisk stride stops from 4 m/s)
    if (/foot/.test(pt)) continue; for (let k = 15; k < J.length; k++) { let fl = 0, s = 0, n = 0; for (let j = k - 14; j <= k; j++) { const u = J[j - 1], v = J[j]; if (!u || !v) continue; n++; s += len(v); if (u[0] * v[0] + u[1] * v[1] + u[2] * v[2] < -1e-6) fl++; } if (n > 9 && fl >= 7 && s / n > (/hand/.test(pt) ? 0.0045 : 0.0025)) fault('buzz', w, R[k + 2] ? R[k + 2].t : R[k].t, s / n * 1000, pt); } }
  /* (R93, 23 Dec 2026: "cheryl's walking animations is very robotic and fast". Mended in build 153, undone by build 155's own rule, live for a day in nine of her eleven walks after the opening: found by reading the code,
     because no check read how fast anyone goes. The ground gone over in a second with no cut in it. A moment that means her to hurry is named in allow.json) */
  { const PACE = OPT.pace || { cheryl: /^endB/.test(NAME) ? 1.95 : /^endD/.test(NAME) ? 1.8 : 1.42, zavier: /^end[BD]/.test(NAME) ? 1.7 : 1.55 };      /* (R207: "she walks slowly. Even during the option when she say lets hurry": hers was held to 1.0; an easy 1.15 now, and in B a hurry) */
    for (const w of who) { if (!PACE[w]) continue; for (let k = FPS; k < R.length; k++) { const a = R[k - FPS].P[w], c = R[k].P[w]; if (!a || !c) continue; let bad = false; for (let j = k - FPS; j <= k; j++) if (R[j].cab || !R[j].P[w] || (j > k - FPS && R[j].cut)) { bad = true; break; } if (bad) continue;
      const el = R[k].t - R[k - FPS].t; if (el < 0.5) continue; const v = Math.hypot(c.g[0] - a.g[0], c.g[1] - a.g[1]) / el; if (v > PACE[w]) fault('pace', w, R[k].t, v, 'm/s, faster than their own walk'); } } }
  for (const w of who) { for (let k = 1; k < R.length; k++) { const a = R[k - 1].P[w], b = R[k].P[w]; if (!a || !b || R[k].cut || R[k].cab) continue; let d = b.g[2] - a.g[2]; d = Math.atan2(Math.sin(d), Math.cos(d)); const s = Math.abs(d) * FPS * 57.3; if (s > 230) fault('spin', w, R[k].t, s); }
    for (let k = FPS; k < R.length; k += Math.round(FPS / 5)) { const a = R[k - FPS].P[w], c = R[k].P[w]; if (!a || !c || R[k].cab || R[k - FPS].cab) continue; let cutIn = false, lo = 9, hi = -9; const mx = c.g[0] - a.g[0], mz = c.g[1] - a.g[1], m = Math.hypot(mx, mz); if (m < 0.35) continue; for (let j = k - FPS; j <= k; j++) { const o = R[j].P[w]; if (R[j].cut || !o || !o.footL || !o.footR) { cutIn = true; break; } const s = ((o.footL[0] - o.footR[0]) * mx + (o.footL[2] - o.footR[2]) * mz) / m; lo = Math.min(lo, s); hi = Math.max(hi, s); } if (!cutIn && hi - lo < Math.min(0.26, 0.38 * m)) fault('glide', w, R[k].t, m, 'metres gone in a second, the feet ' + (hi - lo).toFixed(2) + ' m apart at most'); } }
  if (X.end) X.end();
  /* (23 Dec 2026, R125's debug) WHO STOOD IN PLAY STANDS THERE STILL when a film that gives play back to the very same place is over: either vision of her room took Cheryl out of it for good, from build 121 to 169 */
  for (const n in WAS) { const P = cast[n], d = Math.hypot(P.group.position.x - WAS[n][0], P.group.position.z - WAS[n][1]); if (P.hidden || !P.group.visible) fault('gone', n, END, 1, 'not there any more as play takes over'); else if (d > 0.03) fault('gone', n, END, d, 'metres from where play had them'); }
  { const cp = camera.position, cr = camera.rotation, off = cp.length() + Math.abs(cr.x) + Math.abs(cr.y); if (off > 1e-4) fault('left', 'the camera', END, off, 'off its mount as the film ended: ' + [cp.x, cp.y, cp.z, cr.x, cr.y].map(q => +q.toFixed(3)).join(', ')); camera.position.set(0, 0, 0); }
  /* (R153, 23 Dec 2026) WHERE THE LENS IS, every `OPT.lens`th step: [t, x, y, z] in the world, asked for by LENS=<file> (filmcheck.mjs), so a thing put into a
     place a film crosses is put clear of the lens's own way instead of being found in front of it afterwards */
  const lens = OPT.lens ? LK.map((q, k) => [R[k].t, q[0], q[1], q[2]].map(v => +v.toFixed(3))).filter((q, k) => k % OPT.lens === 0 || R[k].cut) : undefined;
  return JSON.stringify({ film: NAME, secs: +END.toFixed(1), frames: R.length, ms: Math.round((performance.now() - t00) / R.length * 10) / 10, faults: F, lens, eyes: EYES || undefined });
}
