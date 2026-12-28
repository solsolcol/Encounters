/* v31.0 (e5c3, R7: Chad, 10 Dec 2026: "Look at all the arms and hands clipping issue. After so many versions you still get
   this wrong , dont you ever learn anything at all"). EVERY ARM AND HAND OF EVERY SHOWN PERSON, MEASURED AGAINST THE SKIN
   IT MUST NOT GO INTO, on whatever picture stands in the page (a film sought to a moment, or play). limbclip.js reads
   capsules against the place's solids and against other bodies; it never read an arm going into ITS OWN body (a hand
   sunk in its own thigh on a seat, a forearm through its own belly in a talk take), which is what a sitting or talking
   take on a body it was not made on does first. This reads the skin itself:
     1. each shown skinned body (a person's group visible all the way up) is posed on the CPU as the picture draws it
        (three's own skinning, getVertexPosition, then the mesh's world matrix), and its posed normals summed from its
        posed triangles;
     2. its vertices are split by the bone that carries most of each: the LEFT arm's forearm and hand (and fingers), the
        RIGHT arm's, and everything else; and the upper arm's ELBOW HALF (its points past 45 % of the way from the shoulder
        to the elbow: the half nearer the shoulder meets the chest at the armpit by design) is read with the forearm;
     3. each forearm or hand vertex (every second one) looks for the nearest vertex of the REST of the same body (not its
        own arm, so a hand on the other arm counts) and of every other shown body, within 7.5 cm (a hash of 2.5 cm
        cells, rings out to three): where it lies BEHIND that surface, along that vertex's own normal, by more than TOL,
        it is INSIDE, by that depth, but only where it lies NEARLY STRAIGHT BEHIND that point (its depth at least 0.8 of
        its distance from it, within 37 degrees: RATIO). (v33.0, e5c5: a point in the hollow beside a curved body, an
        elbow's half by the waist, lies behind the plane of a vertex 5 to 8 cm off to one side of it without being in the
        body: Cheryl's BIND POSE and her standing rest, her arms clear of her body in pictures from in front and beside,
        read 115 points "4 cm inside her waist", every one an upper arm's point 4 to 8 cm from the nearest skin. Measured
        (dbgarmratio, 18 Dec 2026): in that clear pose no point's depth reached 0.8 of its distance (the most 0.6 to 0.8,
        23 of 504 points); with an arm swung into her body, two thirds of the points inside lie at 0.9 to 1.0, the deepest
        ones all. A point truly inside lies behind the skin nearest it, along that skin's own normal);
     4. where the arm goes IN is what a picture can show (a point inside skin is behind that skin by definition): the
        arm's points just outside, on a triangle of its own skin that has a point inside, are the JUNCTION; each is carried
        through the picture's own lens and counts as SEEN where it stands inside the picture (in front of the lens, |x|
        under 1, |y| under the film's bars at YB) AND nothing drawn stands before it: a depth pass of the whole scene from
        the picture's own camera at a third of its size (MeshDepthMaterial over everything, glows and see-through things
        left out), read back, the point kept where its depth is within 1.5 % of the nearest drawn there. Without the
        chapter's THREE (stage.dbg.THREE) the depth test is skipped and every junction point in the frame counts.
   `window.__armclip()` answers [{ who, arm: 'L'|'R', into: '<who>:<part>', n, seen, depth, ndc: [x, y] }] for the
   picture, an arm's findings grouped by what it goes into (the part named by the bone carrying that nearest skin), with
   the count inside, the count of those inside the picture, the deepest (m) and the middle of the seen ones on screen.
   A finding is a LEAD (CLAUDE.md, v12.3): photographed full size at its moment before anything moves. Installed by
   evaluating this file's text in the page (tools/probes/e5c3arms.mjs). */
(() => {
  const E = window.__enc, THREE_V = E.camera.position.constructor;
  const TOL = window.__armTol || 0.012, YB = window.__armYB || 0.78, CELL = 0.025, RINGS = 3, RATIO = window.__armRatio != null ? window.__armRatio : 0.8;
  const ARM = { L: /^(mixamorig:?)?Left(ForeArm|Hand)/i, R: /^(mixamorig:?)?Right(ForeArm|Hand)/i };
  const UARM = { L: /^(mixamorig:?)?LeftArm$/i, R: /^(mixamorig:?)?RightArm$/i };
  /* (the shoulder's own skin, carried by the clavicle bone, runs on into the upper arm's: it is the arm's, never a body
     the arm can be inside. Left in the body, every bind pose read 8 to 99 points "12 cm inside the body", the arm's own
     deltoid behind its own surface: the take lab's first run) */
  const SHLD = { L: /^(mixamorig:?)?LeftShoulder$/i, R: /^(mixamorig:?)?RightShoulder$/i };
  const seen = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const v = new THREE_V(), w = new THREE_V();
  /* a skinned mesh posed in the world: positions, normals, each vertex's carrying bone's name */
  function posed(m) {
    const g = m.geometry, pos = g.attributes.position, n = pos.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3);
    m.updateWorldMatrix(true, false); if (m.skeleton) m.skeleton.update();
    for (let i = 0; i < n; i++) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z; }
    const ix = g.index ? g.index.array : null, tri = ix ? ix.length / 3 : n / 3;
    for (let t = 0; t < tri; t++) {
      const a = ix ? ix[t * 3] : t * 3, b = ix ? ix[t * 3 + 1] : t * 3 + 1, c = ix ? ix[t * 3 + 2] : t * 3 + 2;
      const ux = P[b * 3] - P[a * 3], uy = P[b * 3 + 1] - P[a * 3 + 1], uz = P[b * 3 + 2] - P[a * 3 + 2];
      const vx = P[c * 3] - P[a * 3], vy = P[c * 3 + 1] - P[a * 3 + 1], vz = P[c * 3 + 2] - P[a * 3 + 2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      for (const k of [a, b, c]) { N[k * 3] += nx; N[k * 3 + 1] += ny; N[k * 3 + 2] += nz; }
    }
    for (let i = 0; i < n; i++) { const l = Math.hypot(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]) || 1; N[i * 3] /= l; N[i * 3 + 1] /= l; N[i * 3 + 2] /= l; }
    const si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = m.skeleton ? m.skeleton.bones : [], B = new Array(n);
    for (let i = 0; i < n; i++) {
      let best = -1, bw = -1; for (let k = 0; k < 4; k++) { const wk = sw.getComponent(i, k); if (wk > bw) { bw = wk; best = si.getComponent(i, k); } }
      B[i] = bones[best] ? bones[best].name : '';
    }
    return { P, N, B, n };
  }
  /* the part of a body a bone carries, in plain words */
  function part(nm) {
    const s = nm.replace(/^mixamorig:?/i, '');
    if (/Hand|Thumb|Index|Middle|Ring|Pinky/i.test(s)) return (/^Left/i.test(s) ? 'left ' : 'right ') + 'hand';
    if (/ForeArm/i.test(s)) return (/^Left/i.test(s) ? 'left ' : 'right ') + 'forearm';
    if (/Arm/i.test(s)) return (/^Left/i.test(s) ? 'left ' : 'right ') + 'upper arm';
    if (/UpLeg/i.test(s)) return (/^Left/i.test(s) ? 'left ' : 'right ') + 'thigh';
    if (/Leg|Foot|Toe/i.test(s)) return (/^Left/i.test(s) ? 'left ' : 'right ') + 'leg';
    if (/Head|Neck/i.test(s)) return 'head';
    if (/Spine|Hips|Shoulder|Chest/i.test(s)) return 'body';
    return s || 'skin';
  }
  function hashOf(list) {
    const H = new Map();
    for (const L of list) for (let i = 0; i < L.n; i++) { if (L.skip && L.skip(i)) continue;
      const k = Math.floor(L.P[i * 3] / CELL) + ',' + Math.floor(L.P[i * 3 + 1] / CELL) + ',' + Math.floor(L.P[i * 3 + 2] / CELL);
      let a = H.get(k); if (!a) H.set(k, a = []); a.push(L, i); }
    return H;
  }
  function nearest(H, x, y, z) {
    const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL), cz = Math.floor(z / CELL);
    let bd = Infinity, bL = null, bi = -1;
    for (let r = 0; r <= RINGS; r++) {
      for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) for (let dz = -r; dz <= r; dz++) {
        if (Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz)) !== r) continue;
        const a = H.get((cx + dx) + ',' + (cy + dy) + ',' + (cz + dz)); if (!a) continue;
        for (let j = 0; j < a.length; j += 2) { const L = a[j], i = a[j + 1];
          const d = (L.P[i * 3] - x) ** 2 + (L.P[i * 3 + 1] - y) ** 2 + (L.P[i * 3 + 2] - z) ** 2; if (d < bd) { bd = d; bL = L; bi = i; } }
      }
      if (bL && Math.sqrt(bd) <= r * CELL) break;   // nothing nearer can lie in a further ring
    }
    return bL ? { L: bL, i: bi, d: Math.sqrt(bd) } : null;
  }
  /* o.only: measure that one person of the cast alone (a take lab: tools/probes/e5c3arms.mjs RUN=lab) */
  /* the depth of what is drawn at each pixel, from the picture's own camera (null where the chapter gives no THREE) */
  const DP = {};
  function depthPass(T) {
    const R = E.renderer, sc = E.scene, cam = E.camera;
    const w = Math.max(64, Math.round(R.domElement.width / 3)), h = Math.max(64, Math.round(R.domElement.height / 3));
    if (!DP.rt || DP.w !== w || DP.h !== h) {
      if (DP.rt) DP.rt.dispose();
      DP.rt = new T.WebGLRenderTarget(w, h, { type: T.FloatType, depthBuffer: true }); DP.w = w; DP.h = h; DP.buf = new Float32Array(w * h * 4);
      DP.mat = DP.mat || new T.MeshDepthMaterial({ depthPacking: T.BasicDepthPacking });
    }
    const off = [];
    sc.traverse(o => { if (!o.visible) return; const m = o.material, ms = Array.isArray(m) ? m : (m ? [m] : []);
      if (o.isSprite || o.isPoints || o.isLine || ms.some(q => q && (q.transparent || q.depthWrite === false || q.opacity < 0.99))) { off.push(o); o.visible = false; } });
    const prevT = R.getRenderTarget(), prevO = sc.overrideMaterial, prevAC = R.autoClear, prevC = R.getClearColor(new T.Color()), prevA = R.getClearAlpha();
    /* (cleared to 0: nothing drawn reads as the farthest; the engine's own clear colour would read as a near wall) */
    R.setClearColor(0x000000, 0);
    sc.overrideMaterial = DP.mat; R.setRenderTarget(DP.rt); R.autoClear = true; R.clear(); R.render(sc, cam);
    R.readRenderTargetPixels(DP.rt, 0, 0, w, h, DP.buf);
    R.setRenderTarget(prevT); sc.overrideMaterial = prevO; R.autoClear = prevAC; R.setClearColor(prevC, prevA);
    for (const o of off) o.visible = true;
    return DP;
  }
  window.__armclip = (o = {}) => {
    const S = E.stage, cast = (S && S.dbg && S.dbg[o.cast || 'cast']) || {}, bodies = [];   // (o.cast: another map of people the chapter's dbg gives: e5c4's `ghosts`)
    const T = S && S.dbg && S.dbg.THREE, D = (T && !o.only && !o.noDepth) ? depthPass(T) : null;
    for (const [who, Pp] of Object.entries(cast)) {
      if (o.only && who !== o.only) continue;
      if (!Pp || !Pp.group || !seen(Pp.group)) continue;
      Pp.group.traverse(o => { if (o.isSkinnedMesh && seen(o) && o.geometry && o.geometry.attributes.skinIndex) bodies.push(Object.assign(posed(o), { who, mesh: o })); });
    }
    const cam = E.camera; cam.updateMatrixWorld(true);
    const out = [];
    for (const A of bodies) for (const side of ['L', 'R']) {
      const mine = (i) => ARM[side].test(A.B[i]) || UARM[side].test(A.B[i]) || SHLD[side].test(A.B[i]);
      const others = bodies.filter(o => o !== A).map(o => ({ P: o.P, N: o.N, B: o.B, n: o.n, who: o.who }));
      const H = hashOf([{ P: A.P, N: A.N, B: A.B, n: A.n, who: A.who, skip: mine }].concat(others));
      const groups = {}, inside = new Map();
      /* the shoulder and the elbow of this arm, where the take holds them: an upper arm's point is read from 45 % of the way */
      let sh = null, el = null; A.mesh.skeleton.bones.forEach(b => { const n = b.name.replace(/^mixamorig:?/i, '');
        if (n === (side === 'L' ? 'LeftArm' : 'RightArm')) sh = b; if (n === (side === 'L' ? 'LeftForeArm' : 'RightForeArm')) el = b; });
      const S0 = sh ? new THREE_V().setFromMatrixPosition(sh.matrixWorld) : null, E0 = el ? new THREE_V().setFromMatrixPosition(el.matrixWorld) : null;
      const ax = S0 && E0 ? E0.clone().sub(S0) : null, L2 = ax ? ax.lengthSq() : 0;
      const outer = (i) => { if (!ax || !L2) return false; const s = ((A.P[i * 3] - S0.x) * ax.x + (A.P[i * 3 + 1] - S0.y) * ax.y + (A.P[i * 3 + 2] - S0.z) * ax.z) / L2; return s > 0.45; };
      const tested = new Uint8Array(A.n);
      for (let i = 0; i < A.n; i++) {
        if (!ARM[side].test(A.B[i]) && !(UARM[side].test(A.B[i]) && outer(i))) continue;
        tested[i] = 1;
        const x = A.P[i * 3], y = A.P[i * 3 + 1], z = A.P[i * 3 + 2], f = nearest(H, x, y, z);
        if (!f) continue;
        const j = f.i, L = f.L, dot = (x - L.P[j * 3]) * L.N[j * 3] + (y - L.P[j * 3 + 1]) * L.N[j * 3 + 1] + (z - L.P[j * 3 + 2]) * L.N[j * 3 + 2];
        if (dot >= -TOL) continue;
        if (-dot < RATIO * f.d) continue;
        const into = (L.who === A.who ? 'self' : L.who) + ':' + part(L.B[j]), g = groups[into] || (groups[into] = { n: 0, seen: 0, depth: 0, sx: 0, sy: 0, edge: new Set() });
        g.n++; g.depth = Math.max(g.depth, -dot); inside.set(i, g);
      }
      /* the junction: the arm's own points outside skin on a triangle of its skin that has a point inside */
      const ix = A.mesh.geometry.index ? A.mesh.geometry.index.array : null;
      if (inside.size && ix) for (let t = 0; t < ix.length; t += 3) {
        const a = ix[t], b = ix[t + 1], c = ix[t + 2], ga = inside.get(a), gb = inside.get(b), gc = inside.get(c), g = ga || gb || gc;
        if (!g) continue;
        for (const v of [a, b, c]) if (tested[v] && !inside.has(v)) g.edge.add(v);
      }
      for (const g of Object.values(groups)) for (const v of g.edge) {
        w.set(A.P[v * 3], A.P[v * 3 + 1], A.P[v * 3 + 2]).project(cam);
        if (!(w.z > -1 && w.z < 1 && Math.abs(w.x) <= 1 && Math.abs(w.y) <= YB)) continue;
        if (D) { const px = Math.min(D.w - 1, Math.max(0, Math.floor((w.x + 1) / 2 * D.w))), py = Math.min(D.h - 1, Math.max(0, Math.floor((w.y + 1) / 2 * D.h)));
          let near = 1; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const qx = px + dx, qy = py + dy; if (qx < 0 || qy < 0 || qx >= D.w || qy >= D.h) continue;
            near = Math.min(near, 1 - D.buf[(qy * D.w + qx) * 4]); }
          const fz = (w.z + 1) / 2; if (fz > near + 0.015 * (1 - near) + 1e-5) continue; }
        g.seen++; g.sx += w.x; g.sy += w.y;
      }
      for (const [into, g] of Object.entries(groups))
        out.push({ who: A.who + (A.mesh.name ? '/' + A.mesh.name : ''), arm: side, into, n: g.n, seen: g.seen, depth: +g.depth.toFixed(3),
                   ndc: g.seen ? [+(g.sx / g.seen).toFixed(2), +(g.sy / g.seen).toFixed(2)] : null });
    }
    return out;
  };
})();
