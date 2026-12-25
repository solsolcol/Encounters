    /* ================================================================ THE STREET'S LIFE (R153 and R159, 23 Dec 2026: "The streets is still too empty looking"; R33's "the street alive";
       the written list docs/research/V33.0-STREET.md): who sells, eats, waits, rides and walks on the pavements either side of the taxi's way, and the small things a Bangkok pavement has beside
       them. Called from b_world.js (functions only here, so nothing of it is read before it is written). Every place is taken from the street's own table: the kerbs at z 93 and 114, the fronts
       at 89.5 and 117.5, the lamps every 25 m from x -187.5, the poles between them, the stalls and tables where b_world.js stands them. */
    /* WHO IS WHERE. `take`: the take held; `path`: a walk; `sit`: [stool x, stool z], `up` its top over the pavement. `s`, `t`: the shirt's and the trousers' colour (laid on the crowd's white
       cloth), `h` their height against the body's own. Walking lines: the near pavement 70 cm off the fronts (z 90.2, between the menu boards and the sellers' backs), in file; the far one at 116.4 to 116.9 (behind the stalls), a couple
       abreast; every walk is long enough that nobody comes or goes while the street is seen */
    function lifeRoles() {
      const N = ST.drive[1], F = ST.road[1], y = GY_DRIVE, L = LOB.x, C = 'Checkout_Gesture', I = 'Idle_3', E = 'Sitting_Answering_Questions', H = 'Chair_Sit_Idle_M';
      const navy = [0.05, 0.08, 0.2], maroon = [0.36, 0.05, 0.06], forest = [0.06, 0.22, 0.11], black = [0.04, 0.04, 0.045], mustard = [0.62, 0.38, 0.08], teal = [0.05, 0.32, 0.34], pink = [0.85, 0.36, 0.45], sky = [0.32, 0.52, 0.78],
        grey = [0.3, 0.31, 0.33], cream = [0.86, 0.78, 0.62], plum = [0.26, 0.1, 0.28], brick = [0.5, 0.17, 0.09], olive = [0.24, 0.24, 0.1], vest = [0.95, 0.27, 0.03], denim = [0.1, 0.14, 0.27], khaki = [0.42, 0.34, 0.22], brown = [0.16, 0.09, 0.05], ink = [0.045, 0.055, 0.1];
      const R = [], add = (who, x, z, ry, take, s, t) => R.push({ who, x: L + x, y, z, ry, take, s, t, phase: (R.length * 1.73) % 6 });
      const walk = (who, x0, x1, z, s, t, d0 = 0) => R.push({ who, y, path: [[L + x0, z], [L + x1, z]], take: 'Walking', s, t, d0, gap: 60 });
      const eat = (who, tx, dx, dz, ry, take, s, t) => R.push({ who, y, sit: [L + tx + dx, N - 1.5 + dz], ry, take, s, t, phase: (R.length * 2.31) % 7 });
      /* WHO WEARS WHICH BODY IS SOLVED, NOT PICKED (v5.29; tools/lab/crowdsolve.mjs): against the opening's own lens every quarter second, no two copies of one body are seen 30 pixels tall or more (of a 720-line
         picture) within a third of the picture of each other: 0 of 176 moments, where the first cast had 67. Thirty-seven people, thirty-seven different pairs of shirt and trousers, nobody in the crowd's
         temple white, no two like shirts side by side. A change of who stands where is dealt again by that tool */
      /* the noodle carts: each seller between his cart and the kerb, turned to the pavement; people at three of the four tin tables, on its own stools */
      add('deve', -144.3, N - 0.36, Math.PI, C, navy, denim); add('devg', -143.6, N - 2.25, 0.15, I, black, grey);
      add('devg', -109.6, N - 0.36, Math.PI, C, cream, black); add('deve', -71.1, N - 0.36, Math.PI, C, black, brown); add('devf', -47.6, N - 0.36, Math.PI, C, olive, ink);
      eat('deva', -111.45, -0.2, -0.62, 0.0, E, olive, grey); eat('devf', -111.45, 0.62, 0.16, -Math.PI / 2, H, navy, black); eat('devd', -111.45, 0.32, -0.66, -0.12, H, mustard, ink);
      eat('devc', -69.05, -0.2, -0.62, 0.05, E, plum, grey); eat('devd', -69.05, 0.32, -0.66, -0.1, H, grey, khaki);
      eat('devb', -49.45, -0.2, -0.62, 0.0, E, mustard, black); eat('deva', -49.45, -0.18, 0.62, Math.PI, H, sky, black);
      /* the stalls under their umbrellas, near and far: a seller behind each, a customer waiting at two */
      add('devb', -83.4, N - 2.36, 0.04, C, teal, khaki); add('devg', -31.0, N - 2.36, -0.05, C, brick, black); add('deve', 43.7, N - 2.36, 0.05, C, pink, khaki);
      add('devb', -168.7, F + 1.98, Math.PI, C, mustard, brown); add('devb', -43.8, F + 1.98, Math.PI, C, forest, denim); add('devc', -45.5, F + 1.1, 1.3, I, sky, brown);
      add('devf', 6.2, F + 1.95, Math.PI, C, maroon, khaki); add('devg', 4.4, F + 1.2, 1.25, I, mustard, denim); add('devg', 56.2, F + 1.98, Math.PI, C, mustard, grey); add('deve', 68.7, F + 1.95, Math.PI, C, forest, black);
      /* the motorbike taxi men in their orange vests at the stand past the porch, a third on his bike (lifeThings); a woman waiting by the tuk-tuks, a girl by the shut noodle cart */
      add('devc', 30.1, SHOPH.near + 1.95, 1.35, 'Stand_and_Chat', vest, grey); add('devd', 31.25, SHOPH.near + 2.05, -1.45, 'Listening_Gesture', vest, denim); add('devf', 26.3, N - 0.8, 0.9, I, grey, denim); add('deva', 21.2, N - 1.6, -0.4, I, forest, khaki);
      /* at the far kerb looking up the road for a taxi; at the bus stop, waiting */
      add('deve', -5, F + 0.6, Math.PI - 0.8, I, forest, grey); R[R.length - 1].night = true;      // (she is looking for a taxi near midnight: by the endings' mornings she is home, and hers was the head that sat on every car's roof as it went by)
      add('devc', -92.6, F + 1.05, Math.PI + 0.25, I, black, khaki); add('deve', -94.9, F + 1.2, Math.PI - 0.2, I, teal, brown);
      /* the walkers: an old man walking the way the cab goes, a couple after him; a woman coming the other way past the hotel, a couple after her; a young man along the near fronts */
      walk('devd', -150, -86, F + 2.75, black, ink, 14.4); walk('devf', -80, -14, F + 2.42, brick, khaki); walk('devd', -80.1, -14.1, F + 2.86, mustard, khaki, 0.12);
      walk('devb', 45, -27, F + 3.45, navy, khaki, 2.7); walk('devg', 112, 46, F + 2.42, maroon, grey); walk('deva', 112.3, 46.3, F + 2.86, cream, denim, 0.1);
      walk('devc', -124, -84, N - 2.8, brick, grey);
      return R;
    }
    /* A STREET PERSON'S CLOTHES AND SHOES, on the crowd's white cloth (its file untouched, v12.4). `aH` is the height on the body as it was made, 0 at the sole and 1 at the crown (these bodies'
       skins are stored between -1 and 1 up): under the chin, whatever has no warmth of colour and is not dark is cloth, above `w` the shirt, under it the trousers; under the ankle, shoes. The
       faces, arms and hair are as they were made. One program for all; each person's own numbers */
    const NIGHT55 = { value: 1 };      // (the street's bulbs and lamps on people and poles: out by day, nearDay)
    function pplDress(m, who, s, t, shoe) {
      const q = m.clone(); mats.push(q); const u = { uPpS: { value: new THREE.Vector3(...(s || [1, 1, 1])) }, uPpT: { value: new THREE.Vector3(...(t || [1, 1, 1])) }, uPpK: { value: new THREE.Vector4(lifeW2(who), 0.826, 0.046, 0) }, uPpF: { value: new THREE.Vector3(...(shoe || [0.03, 0.027, 0.025])) }, uPpB: { value: new THREE.Vector4(0, 0, 0, 0) }, uPpN: NIGHT55 }; q.bulb = u.uPpB.value;
      const prev = q.onBeforeCompile, key = q.customProgramCacheKey();
      q.onBeforeCompile = function (sh, r) { prev.call(this, sh, r); Object.assign(sh.uniforms, u);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vPpH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPpH = position.y * 0.5 + 0.5;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vPpH; uniform vec3 uPpS; uniform vec3 uPpT; uniform vec3 uPpF; uniform vec4 uPpK; uniform vec4 uPpB; uniform float uPpN;')
          /* (25 Dec 2026, a judge of the jam: "the woman by the food cart has a black face beside a pale neck": the cart's bulb lit the pavement and the road, and nobody who stood half a metre from it) the bulb she stands at, as a lamp of its own on her: none by day, none for whoever stands at no bulb */
          .replace('#include <opaque_fragment>', 'if (uPpB.w * uPpN > 0.0) { vec3 bl = (viewMatrix * vec4(uPpB.xyz, 1.0)).xyz + vViewPosition; float b2 = dot(bl, bl); outgoingLight += diffuseColor.rgb * vec3(1.0, 0.72, 0.42) * uPpB.w * uPpN * max(0.0, (dot(normal, bl) / sqrt(b2) + 0.3) / 1.3) / (0.15 + b2); }\n#include <opaque_fragment>')
          .replace('#include <map_fragment>', '#include <map_fragment>\n{ vec3 c0 = diffuseColor.rgb; float mx = max(c0.r, max(c0.g, c0.b)), warm = (c0.r - c0.b) / max(mx, 1e-3);\n'
            + ' float cl = smoothstep(0.07, 0.2, mx) * (1.0 - smoothstep(0.2, 0.34, warm)) * step(vPpH, uPpK.y);\n'
            + ' float tr = smoothstep(0.78, 0.86, warm) * smoothstep(0.08, 0.16, mx) * step(vPpH, 0.88);\n'      // (the collar and the cuffs of devb and devg are painted a pure orange no skin has, 0.85 and over by their own pictures: they go with the shirt)
            + ' diffuseColor.rgb = mix(mix(mix(c0, vec3(mx * 0.62) * uPpS, tr), c0 * mix(uPpT, uPpS, smoothstep(uPpK.x - 0.004, uPpK.x + 0.004, vPpH)), cl), uPpF, 1.0 - smoothstep(uPpK.z, uPpK.z + 0.01, vPpH)); }'); };
      q.customProgramCacheKey = () => 'ppl55|' + key; q.needsUpdate = true; return q;
    }
    function lifeW2(who) { return { deva: 0.45, devb: 0.475, devc: 0.46, devd: 0.42, deve: 0.42, devf: 0.48, devg: 0.485 }[who] || 0.46; }
    /* the far body worn on the near one's bones: the same bones by name, each body's own bind */
    const hangOn = function (...o) { if (o.some(q => q && !q.isBone)) { let r = this; while (r.parent && r.parent.isBone) r = r.parent; r.visible = true; } return THREE.Object3D.prototype.add.apply(this, o); };      // (a bone's own `add`, attach goes through it too)
    function lifeFar(m, src) {
      const bones = {}; m.traverse(q => { if (q.isBone) bones[q.name] = q; }); let near = null; m.traverse(q => { if (q.isSkinnedMesh && !near) near = q; });
      const out = []; src.updateMatrixWorld(true); src.traverse(q => { if (!q.isSkinnedMesh) return; const bs = q.skeleton.bones.map(b => bones[b.name]); if (bs.some(b => !b)) return;
        const f = new THREE.SkinnedMesh(q.geometry, q.material); f.name = near.name + '_farbody'; f.position.copy(near.position); f.quaternion.copy(near.quaternion); f.scale.copy(near.scale); f.bindMode = q.bindMode; near.parent.add(f);
        f.bind(new THREE.Skeleton(bs, q.skeleton.boneInverses.map(b => b.clone())), q.bindMatrix.clone()); f.frustumCulled = false; f.castShadow = f.receiveShadow = false; f.visible = false; out.push(f); });
      return out;
    }
    function lfv(i) { const A = lfv.A || (lfv.A = []); return A[i] || (A[i] = new THREE.Vector3()); }
    /* what a body's skin says at the pose it stands in: the lowest point of its feet, or of its seat under the hips (in the body's own frame) */
    function lifeSkin(X, what) {
      const mesh = X.near[0], P = mesh.geometry.attributes.position, v = lfv(0), h = lfv(1); let lo = Infinity, n = 0; X.g.updateWorldMatrix(true, true); X.hips.getWorldPosition(h); X.g.worldToLocal(h);
      /* (24 Dec 2026, the wait before the opening measured: a second and more of it at a mid phone's speed was here. At every point three's localToWorld and worldToLocal ask every parent up to the world for its place again and turn a matrix over: asked once, for all of them, the same steps by the same numbers) */
      mesh.updateWorldMatrix(true, false); X.g.updateWorldMatrix(true, false); const MW = mesh.matrixWorld, GI = new THREE.Matrix4().copy(X.g.matrixWorld).invert(), SM = FASTSKIN ? skinMats(mesh) : null;
      for (let i = 0; i < P.count; i += 2) { const py = P.getY(i) * 0.5 + 0.5; if (what === 'feet' ? py > 0.06 : (py < 0.36 || py > 0.56)) continue; if (SM) skinVertex(mesh, i, v, SM); else mesh.getVertexPosition(i, v); v.applyMatrix4(MW); v.applyMatrix4(GI);
        if (what === 'seat' && (Math.abs(v.x - h.x) > 0.17 || Math.abs(v.z - h.z) > 0.12)) continue; if (v.y < lo) lo = v.y; n++; }
      return { lo: n ? lo : 0, n, hx: h.x, hy: h.y, hz: h.z };
    }
    function mkPpl55(R) {
      const g = new THREE.Group(); g.name = 'the street: ' + R.who + ' (' + (R.path ? 'walk' : R.sit ? 'sit' : 'stand') + ')'; g.visible = false; gL.add(g);
      const X = Object.assign({ g, ready: false, on: false, mixer: null, act: null, len: 1, speed: 1.25, dy: 0, L: R.path ? pplLen55(R.path) : 0, near: [], far: [], dirty: true, posed: null }, R); X.kind = R.path ? 'walk' : R.sit ? 'sit' : 'stand'; PPL55.list.push(X);
      /* (nobody's bones are walked by the engine's own pass over the scene unless that person was just posed: forty bodies of sixty bones each would cost a phone more than drawing them) */
      const up0 = THREE.Object3D.prototype.updateMatrixWorld; g.updateMatrixWorld = function (f) { if (!X.dirty && !f) return; X.dirty = false; up0.call(this, f); };
      const [takes, mid, far] = PPLBODY55[R.who];
      for (const k of [takes, mid, far]) if (!have(k)) { waiting.add(k); return X; }
      Promise.all([parseOnce(mid), parseOnce(far), pplClips55(R.who)]).then(([body, fb, clips]) => {
        if (!alive) return;
        const m = cloneSkinned(body.scene), dress = (q, key) => { if (q.material.map) sheetOf(key, q.material.map); q.material = pplDress(q.material, R.who, R.s, R.t, R.shoe); q.castShadow = false; q.receiveShadow = false; q.frustumCulled = false; };
        m.traverse(q => { if (q.isSkinnedMesh) { dress(q, mid); X.near.push(q); } if (q.isBone && /^(mixamorig:?)?Hips$/.test(q.name)) X.hips = q; });
        X.far = lifeFar(m, fb.scene); for (const q of X.far) dress(q, far); m.traverse(q => { if (q.isBone && !q.parent.isBone) { let hung = false; q.traverse(c => { if (!c.isBone && (c.isMesh || c.isLight || c.isSprite || c.isPoints || c.isLine)) hung = true; }); if (!hung) { q.visible = false; q.traverse(c => { if (c.isBone) c.add = hangOn; }); } } });      // (v34.0: bones draw nothing, and the drawing went through all of them looking for something to draw: 66 a person, every pass. A hidden bone hides whatever hangs on it, and nothing does today; whatever is hung there later shows them again by itself: hangOn)
        g.add(m); X.model = m; X.mixer = new THREE.AnimationMixer(m);
        const clip = clips.find(c => c.name === R.take);
        if (!clip) { console.warn('e5c5 street: ' + takes + ' has no take ' + R.take + ' (it has: ' + clips.map(c => c.name).join(', ') + ')'); return; }
        const a = X.mixer.clipAction(clip); a.play(); X.act = a; X.len = clip.duration; const pose = (t) => { a.time = t; X.mixer.update(0); X.dirty = true; g.updateMatrixWorld(true); };
        /* (the library's Walking is walked on the spot: the pace read from the PLANTED FOOT, v26.0: the lower foot's speed backward under the body through one length of the take, its median) */
        if (R.path) {
          const feet = []; m.traverse(q => { if (q.isBone && /^(mixamorig:?)?(Left|Right)Foot$/.test(q.name)) feet.push(q); });
          const N = 48, v3 = lfv(2), rows = [];
          for (let i = 0; i <= N; i++) { pose(clip.duration * i / N); const ps = feet.map(f => { f.getWorldPosition(v3); g.worldToLocal(v3); return [v3.y, v3.z]; }); rows.push(ps[0][0] < ps[1][0] ? [0, ps[0][1]] : [1, ps[1][1]]); }
          const vs = []; for (let i = 1; i < rows.length; i++) if (rows[i][0] === rows[i - 1][0]) vs.push(-(rows[i][1] - rows[i - 1][1]) / (clip.duration / N));
          vs.sort((p, q) => p - q); const sp = vs.length ? vs[vs.length >> 1] : 0; if (sp > 0.6 && sp < 2.2) { X.speed = sp; X.paceRead = +sp.toFixed(3); } else X.paceRead = -(+sp.toFixed(3) || 0.001);
          X.phase = (R.d0 || 0) / X.speed;
        }
        /* SET DOWN BY ITS OWN SKIN: the soles on the pavement (the middle of six moments of the take), a sitter's hips over the stool's middle (each stool is drawn as high as its own sitter's seat
           then comes to: b_world.js LIFESTOOL, 41 to 48 cm) */
        const ys = []; let hx = 0, hz = 0; for (let i = 0; i < 6; i++) { pose(clip.duration * (i + 0.5) / 6); const r = lifeSkin(X, R.sit ? 'seat' : 'feet'); ys.push(r.lo); hx += r.hx / 6; hz += r.hz / 6; } ys.sort((p, q) => p - q);
        if (R.sit) { const f = []; for (let i = 0; i < 6; i++) { pose(clip.duration * (i + 0.5) / 6); f.push(lifeSkin(X, 'feet').lo); } f.sort((p, q) => p - q); X.dy = -f[2]; } else X.dy = -ys[2]; X.fit = { lo: ys.map(v => +v.toFixed(3)), hx: +hx.toFixed(3), hz: +hz.toFixed(3), top: R.sit ? +(ys[2] + X.dy).toFixed(3) : null };
        if (R.sit) { const c = Math.cos(R.ry), s = Math.sin(R.ry); X.x = R.sit[0] - (hx * c + hz * s); X.z = R.sit[1] - (-hx * s + hz * c); }
        if (!R.path) { g.position.set(X.x, X.y + X.dy, X.z); g.rotation.y = X.ry; X.dirty = true; g.updateMatrixWorld(true); }
        if (!R.path) { let b = null, d = 2.4; for (const q of BULB55) { const r = Math.hypot(q[0] - X.x, q[2] - X.z); if (r < d) { d = r; b = q; } } if (b) for (const q of [...X.near, ...X.far]) if (q.material.bulb) q.material.bulb.set(b[0], b[1], b[2], 0.34); }
        X.ready = true; if (PPL55.t != null) streetPeople(PPL55.t);
      }).catch(err => { console.warn('e5c5 street: ' + takes + ' / ' + mid + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(mid, err); });
      return X;
    }
    /* WHO IS DRAWN, AND BY WHICH BODY, from the lens about to draw (worldTick): nobody behind it or past 150 m; the lighter body near, the far one past PPLFAR; a person past 24 m turned twelve times a
       second, not sixty (nobody can tell at that size, and the bones are the cost). The dark under each pair of feet lies in one mesh */
    /* is somebody standing dx, dz from the lens in its picture, a metre and a half to spare each side? (a skinned body is never culled by itself; proved over the opening's two lenses, every quarter second:
       nobody in a picture is ever left out). A lens pitched past 20 degrees shows everyone before it */
    function lifeInPic(E, f, fov, aspect) { const h = Math.hypot(f.x, f.z) || 1, ux = f.x / h, uz = f.z / h, p = Math.abs(f.y), k = Math.tan((fov || 50) * Math.PI / 360) * (aspect || 1) * 1.08, up = p * (Math.abs(E.y) + 1.5);
      return (dx, dz) => { const fw = dx * ux + dz * uz; return p > 0.35 ? fw > -3 - Math.hypot(dx, dz) * 0.2 : fw > -1.5 && Math.abs(dz * ux - dx * uz) - 1.5 < (Math.max(0, fw) + up) * k; }; }
    function pplShow(cam) {
      if (PPL55.t == null) return; const E = lfv(3), f = lfv(4); cam.getWorldPosition(E); if (E.z < 40) return; cam.getWorldDirection(f); const sh = MIR.busy ? null : PPL55.shade; let n = 0;      // (25 Dec 2026, H-SPEED: the dark under them is laid for the picture's own eye alone. The card is handed a crowd's places as a drawing begins; from build 219 the wet road's picture is made inside the frame's, after that, and it laid the places of whoever ITS eye saw: for the first eight seconds of the opening one had none under their feet, and one lay where nobody stood. From under the road it is never seen)
      const inPic = lifeInPic(E, f, cam.fov, cam.aspect);
      for (const X of PPL55.list) {
        if (!X.on) { if (X.g.visible) X.g.visible = false; continue; }
        const dx = X.g.position.x - E.x, dz = X.g.position.z - E.z, d = Math.hypot(dx, dz), see = d < 150 && inPic(dx, dz);
        if (X.g.visible !== see) X.g.visible = see; if (!see) continue;
        const nearB = d < PPLFAR || !X.far.length; if (X.near[0].visible !== nearB) { for (const q of X.near) q.visible = nearB; for (const q of X.far) q.visible = !nearB; }
        const T = d > 24 ? Math.floor(X.T * 12) / 12 : X.T, moved = X.path && X.fresh !== X.seen;
        if (T !== X.posed) { X.posed = T; X.act.time = ((T % X.len) + X.len) % X.len; X.mixer.update(0); X.dirty = true; } if (moved) { X.seen = X.fresh; X.dirty = true; }
        if (X.dirty) X.g.updateMatrixWorld(true);
        if (sh && n < sh.userData.max) sh.setMatrixAt(n++, sh.userData.m.makeRotationY(X.g.rotation.y).scale(lfv(5).set(X.sit ? 0.75 : 0.62, 1, X.sit ? 0.9 : 0.5)).setPosition(X.g.position.x, GY_DRIVE + 0.009, X.g.position.z)); }
      if (sh) { sh.count = n; sh.instanceMatrix.needsUpdate = true; }
    }
    /* ---------------------------------------------- a two-bone limb brought to a place: the upper bone and the lower turned so the end stands at `to`, the joint between toward `pole` (world) */
    function lifeTurn(b, from, to) { const q = new THREE.Quaternion().setFromUnitVectors(from.clone().normalize(), to.clone().normalize()), w = b.getWorldQuaternion(new THREE.Quaternion()), p = b.parent.getWorldQuaternion(new THREE.Quaternion());
      b.quaternion.copy(p.invert().multiply(q.multiply(w))); b.updateMatrixWorld(true); }
    function lifeLimb(up, lo, end, to, pole) {
      const A = up.getWorldPosition(new THREE.Vector3()), Bp = lo.getWorldPosition(new THREE.Vector3()), Cp = end.getWorldPosition(new THREE.Vector3()), la = A.distanceTo(Bp), lb = Bp.distanceTo(Cp), dir = to.clone().sub(A), d = Math.min(dir.length(), (la + lb) * 0.998); dir.normalize();
      const a = Math.acos(Math.max(-1, Math.min(1, (la * la + d * d - lb * lb) / (2 * la * d)))), pn = pole.clone().sub(A); pn.addScaledVector(dir, -pn.dot(dir)).normalize();
      const J = A.clone().addScaledVector(dir, la * Math.cos(a)).addScaledVector(pn, la * Math.sin(a)); lifeTurn(up, Bp.sub(A), J.clone().sub(A));
      const B2 = lo.getWorldPosition(new THREE.Vector3()), C2 = end.getWorldPosition(new THREE.Vector3()); lifeTurn(lo, C2.sub(B2), A.clone().addScaledVector(dir, d).sub(B2));
    }
    /* A MAN ASTRIDE THE GAME'S MOTORBIKE, posed once and drawn as a still (v21.16): he sits as the library's chair sit does, set on the bike's own seat (measured on e4moto: its top 0.815 m up),
       leaning forward 18 degrees so both hands reach (worked out on three of the bodies: wrists on their marks, elbows bent 117 to 153, knees 101 to 110, 0 to 41 of 2,094 leg points in the bike), his feet on its pegs and his wrists behind its grips (0.36 m either side, 0.98 up, 0.29 forward), the legs apart so the bike's middle passes between them;
       a helmet, and for the delivery man his box behind him. The bike's nose is down +z of `g`'s child, so he is built that way and turned with it */
    function lifeRider(g, o) { Promise.resolve().then(() => { const [takes, mid, far] = PPLBODY55[o.who], key = o.near ? mid : far; if (![takes, key].every(have)) { waiting.add(key); return; }
      return Promise.all([parseOnce(key), pplClips55(o.who)]).then(([body, clips]) => { if (!alive) return; const t = new THREE.Group(), m = cloneSkinned(body.scene), b = {}; t.add(m); m.traverse(q => { if (q.isBone) b[q.name] = q; });
        const clip = clips.find(c => c.name === 'Chair_Sit_Idle_M') || clips.find(c => /Sit/.test(c.name)), mx = new THREE.AnimationMixer(m), ac = mx.clipAction(clip); ac.play(); ac.time = 0.35; mx.update(0); t.updateMatrixWorld(true);
        let mesh = null; m.traverse(q => { if (q.isSkinnedMesh && !mesh) mesh = q; }); const X = { near: [mesh], g: t, hips: b.Hips }, r = lifeSkin(X, 'seat'), SEAT = o.seat || [0.815, -0.06]; m.position.set(-r.hx, SEAT[0] - r.lo, SEAT[1] - r.hz); t.updateMatrixWorld(true);
        const V = (x, y, z) => new THREE.Vector3(x, y, z); { const q = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), o.lean != null ? o.lean : 0.32), s = b.Spine02, w = s.getWorldQuaternion(new THREE.Quaternion()), p = s.parent.getWorldQuaternion(new THREE.Quaternion()); s.quaternion.copy(p.invert().multiply(q.multiply(w))); t.updateMatrixWorld(true); }
        { const q = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -(o.lean != null ? o.lean : 0.32) * 0.8), s = b.neck, w = s.getWorldQuaternion(new THREE.Quaternion()), p = s.parent.getWorldQuaternion(new THREE.Quaternion()); s.quaternion.copy(p.invert().multiply(q.multiply(w))); t.updateMatrixWorld(true); }
        for (const [S, sx] of [['Left', 1], ['Right', -1]]) { const fq = b[S + 'Foot'].getWorldQuaternion(new THREE.Quaternion());
          lifeLimb(b[S + 'UpLeg'], b[S + 'Leg'], b[S + 'Foot'], V(sx * 0.25, 0.42, 0.04), V(sx * 0.62, 0.88, 0.75)); b[S + 'Foot'].quaternion.copy(b[S + 'Leg'].getWorldQuaternion(new THREE.Quaternion()).invert().multiply(fq)); t.updateMatrixWorld(true);
          if (!o.rest) lifeLimb(b[S + 'Arm'], b[S + 'ForeArm'], b[S + 'Hand'], V(sx * 0.345, 1.03, 0.19), V(sx * 0.75, 0.86, -0.25)); }
        const P = mesh.geometry.attributes.position, pos = new Float32Array(P.count * 3), v = V(0, 0, 0); mesh.updateWorldMatrix(true, false); const SM = FASTSKIN ? skinMats(mesh) : null; for (let i = 0; i < P.count; i++) { if (SM) skinVertex(mesh, i, v, SM); else mesh.getVertexPosition(i, v); v.applyMatrix4(mesh.matrixWorld); pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z; }
        if (o.helmet != null) { const a = b.Head.getWorldPosition(V(0, 0, 0)), z = b.head_end ? b.head_end.getWorldPosition(V(0, 0, 0)) : a.clone().add(V(0, 0.2, 0)); a.lerp(z, 0.46); for (let i = 0; i < pos.length; i += 3) { const x = (pos[i] - a.x) / 0.128, y = (pos[i + 1] - a.y) / 0.142, q = (pos[i + 2] - a.z) / 0.152, r = Math.hypot(x, y, q); if (r > 0.95 && r < 1.6 && y > -0.62) { const k = 0.95 / r; pos[i] = a.x + (pos[i] - a.x) * k; pos[i + 1] = a.y + (pos[i + 1] - a.y) * k; pos[i + 2] = a.z + (pos[i + 2] - a.z) * k; } } }      // (his hair inside his helmet: it stood out through the front of it)
        if (!o.rest && o.bare !== true) { const mt = lifeMitts(mesh, pos, b); mt.name = 'his bike\'s rain mitts'; const mh = new THREE.Group(); mh.rotation.y = o.turn != null ? o.turn : Math.PI; mh.add(mt); g.add(mh); }
        const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.BufferAttribute(pos, 3)); ge.setAttribute('uv', mesh.geometry.attributes.uv); ge.setAttribute('aH', mesh.geometry.attributes.position); if (mesh.geometry.index) ge.setIndex(mesh.geometry.index); ge.computeVertexNormals(); lifeSeams(ge); owned.push(ge);
        const mt = lifeStill(mesh.material, o.who, o.s, o.t); if (mt.map) sheetOf(key, mt.map); const still = new THREE.Mesh(ge, mt); still.name = 'a rider: ' + o.who; const h = new THREE.Group(); h.rotation.y = o.turn != null ? o.turn : Math.PI; h.add(still); g.add(h);
        const hd = b.Head.getWorldPosition(V(0, 0, 0)), hq = b.Head.getWorldQuaternion(new THREE.Quaternion()), ht = b.head_end ? b.head_end.getWorldPosition(V(0, 0, 0)) : hd.clone().add(V(0, 0.2, 0)), c = hd.clone().lerp(ht, 0.46);
        if (o.helmet != null) { const he = lifeHelmet(o.helmet); he.position.copy(c); he.rotation.x = 0.06; h.add(he); }
        if (o.box != null) { const bx = new THREE.Mesh(lifeBoxGeo(), M({ color: o.box, roughness: 0.55, emissive: new THREE.Color(o.box).multiplyScalar(0.06) })); bx.position.set(0, 1.08, -0.72); bx.name = "the delivery man's box"; h.add(bx); }
      }); }).catch(err => console.warn('e5c5 street: a rider failed', err)); }
    /* A RIDER'S HANDS ARE INSIDE HIS BIKE'S RAIN MITTS (R17, R20: a hand that would have to close round a grip is never shown, and no finger is bent by code): the padded covers strapped over the grips in the wet
       months, a soft sleeve from behind the wrist to past the fingertips, its cuff open toward him, a grey band round it. Each is fitted to that hand's own posed skin (its length and its width read point by
       point, a centimetre and more clear all round; a far body with too few points there gets a grown hand's own size), so the hand is inside whatever the body. Both hands one mesh, 576 triangles */
    function lifeMitts(mesh, pos, b) { const J = mesh.geometry.attributes.skinIndex, K = mesh.geometry.attributes.skinWeight, bones = mesh.skeleton.bones, POS = [], COL = [], IDX = [], SEG = 16, band = [0.42, 0.43, 0.44], cloth = [0.034, 0.037, 0.043];
      for (const S of ['Left', 'Right']) { const hi = bones.indexOf(b[S + 'Hand']), W = b[S + 'Hand'].getWorldPosition(new THREE.Vector3()), H = [], q = new THREE.Vector3(), d = new THREE.Vector3();
        const fa = W.clone().sub(b[S + 'ForeArm'].getWorldPosition(new THREE.Vector3())).normalize();
        for (let i = 0; i < J.count; i++) { let w = 0; for (let c = 0; c < 4; c++) if (J.getComponent(i, c) === hi) w += K.getComponent(i, c); if (w > 0.2) { q.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]).sub(W); if (q.dot(fa) > -0.02) { H.push(q.clone()); d.add(q); } } }
        if (H.length < 14) { d.copy(fa); const e = new THREE.Vector3(1, 0, 0).addScaledVector(d, -d.x).normalize(), f = new THREE.Vector3().crossVectors(d, e); for (const [al, x, y] of [[0.125, 0, 0], [0.05, 0.046, 0], [0.05, -0.046, 0], [0.05, 0, 0.03], [0.05, 0, -0.03]]) H.push(d.clone().multiplyScalar(al).addScaledVector(e, x).addScaledVector(f, y)); } d.normalize(); if (d.dot(fa) < 0.966) d.addScaledVector(fa, 2).normalize(); const u = new THREE.Vector3(1, 0, 0).addScaledVector(d, -d.x).normalize(), v = new THREE.Vector3().crossVectors(d, u); let a1 = 0, x0 = 9, x1 = -9, y0 = 9, y1 = -9;
        for (const h of H) { a1 = Math.max(a1, h.dot(d)); const x = h.dot(u), y = h.dot(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hx = Math.max(0.03, (x1 - x0) / 2), hy = Math.max(0.024, (y1 - y0) / 2); let k = 1; for (const h of H) k = Math.max(k, Math.hypot((h.dot(u) - cx) / hx, (h.dot(v) - cy) / hy)); const rx = hx * k + 0.014, ry = hy * k + 0.014, o = POS.length / 3;
        const RG = [[-0.075, 0.94, cloth], [-0.062, 1.05, cloth], [-0.048, 1.0, band], [-0.03, 1.0, band], [-0.018, 1.02, cloth], [a1 * 0.45, 1.06, cloth], [a1 - 0.02, 1.02, cloth], [a1 + 0.012, 0.86, cloth], [a1 + 0.034, 0.5, cloth], [a1 + 0.042, 0.02, cloth]];
        RG.forEach(([al, r, col], ri) => { for (let i = 0; i < SEG; i++) { const th = i / SEG * Math.PI * 2, n = 1 + 0.022 * Math.sin(5 * th + al * 46) + 0.014 * Math.sin(9 * th - al * 71 + 1.3); const X = cx + Math.cos(th) * rx * r * n, Y = cy + Math.sin(th) * ry * r * n;
          POS.push(W.x + d.x * al + u.x * X + v.x * Y, W.y + d.y * al + u.y * X + v.y * Y, W.z + d.z * al + u.z * X + v.z * Y); COL.push(...col); if (ri < RG.length - 1) { const a = o + ri * SEG + i, c = o + ri * SEG + (i + 1) % SEG; IDX.push(a, a + SEG, c, c, a + SEG, c + SEG); } } }); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(POS, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(COL, 3)); g.setIndex(IDX); g.computeVertexNormals(); owned.push(g);
      const m = new THREE.Mesh(g, M({ color: 0xffffff, vertexColors: true, roughness: 0.66, metalness: 0, side: THREE.DoubleSide })); return m; }
    /* (a still's normals made from its own posed shape: averaged across the paint's seams, or every seam is a hard edge) */
    function lifeSeams(ge) { const P = ge.attributes.position, N = ge.attributes.normal, map = new Map(); for (let i = 0; i < P.count; i++) { const k = Math.round(P.getX(i) * 2000) + ',' + Math.round(P.getY(i) * 2000) + ',' + Math.round(P.getZ(i) * 2000); const a = map.get(k); if (a) a.push(i); else map.set(k, [i]); }
      for (const a of map.values()) { if (a.length < 2) continue; let x = 0, y = 0, z = 0; for (const i of a) { x += N.getX(i); y += N.getY(i); z += N.getZ(i); } const l = Math.hypot(x, y, z) || 1; for (const i of a) N.setXYZ(i, x / l, y / l, z / l); } }
    function lifeStill(m, who, s, t) { const q = pplDress(m, who, s, t), b = q.onBeforeCompile; q.onBeforeCompile = function (sh, r) { b.call(this, sh, r); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aH;').replace('vPpH = position.y * 0.5 + 0.5;', 'vPpH = aH.y * 0.5 + 0.5;'); };
      const k = q.customProgramCacheKey(); q.customProgramCacheKey = () => 'still55|' + k; return q; }
    /* a full-face helmet: a shell a little longer than round, open under the chin, its visor a dark curved plate over the eyes standing 3 mm proud, a rim at its edge: one mesh, the visor's black in its vertices */
    function lifeHelmetGeo() { const P = [], N = [], C = [], I = [], add = (g, c, s) => { const o = P.length / 3, p = g.attributes.position, n = g.attributes.normal, v = lfv(6); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); P.push(v.x * s[0], v.y * s[1], v.z * s[2]); v.fromBufferAttribute(n, i); v.set(v.x / s[0], v.y / s[1], v.z / s[2]).normalize(); N.push(v.x, v.y, v.z); C.push(...c); }
        for (let i = 0; i < g.index.count; i++) I.push(g.index.getX(i) + o); g.dispose(); };
      add(new THREE.SphereGeometry(1, 22, 14, 0, Math.PI * 2, 0, 2.36), [1, 1, 1], [0.128, 0.142, 0.152]); add(new THREE.SphereGeometry(1, 16, 6, 0.42, Math.PI - 0.84, 1.18, 0.62), [0.012, 0.012, 0.016], [0.1315, 0.1455, 0.1555]);
      const t = new THREE.TorusGeometry(1, 0.05, 6, 22); t.rotateX(Math.PI / 2); t.translate(0, Math.cos(2.36) / 1.0, 0); add(t, [0.05, 0.05, 0.05], [0.0905, 0.142, 0.1075]);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); owned.push(g); return g; }
    function lifeHelmet(color) { if (!PPL55.hg) PPL55.hg = lifeHelmetGeo(); const q = new THREE.Mesh(PPL55.hg, M({ color, vertexColors: true, roughness: 0.28, metalness: 0.05, emissive: new THREE.Color(color).multiplyScalar(0.03) })); q.name = 'a rider\'s helmet'; return q; }
    function lifeBoxGeo() { const w = 0.44, r = 0.03, sh = new THREE.Shape(), a = w / 2 - r; sh.moveTo(-a, -a); sh.lineTo(a, -a); sh.lineTo(a, a); sh.lineTo(-a, a); sh.lineTo(-a, -a); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.38, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 3, curveSegments: 4 }); g.translate(0, 0, -0.19); owned.push(g); return g; }
    /* A TAXI FOR HIRE: the lit sign on its roof, the red "vacant" light low behind its windscreen, on the game's far sedan in a Bangkok taxi's colour (its roof 1.39 m up, 40 cm behind its middle, its nose down -z) */
    function cabSign() { if (lifeCab.sg) return lifeCab.sg; const [c, x] = wCanvas(256, 64); x.fillStyle = '#ffe9a0'; x.fillRect(0, 0, 256, 64); x.fillStyle = '#b01818'; x.font = 'bold 40px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TAXI-METER', 128, 34); x.strokeStyle = '#a01414'; x.lineWidth = 2.4; x.strokeText('TAXI-METER', 128, 34); return (lifeCab.sg = B({ map: tex(done(THREE, c, false)) })); }
    function lifeCab(g) { cabSign(); if (!lifeCab.vg) {
        const [c2, x2] = wCanvas(128, 48); x2.fillStyle = '#2a0202'; x2.fillRect(0, 0, 128, 48); x2.fillStyle = '#ff2a1c'; x2.fillRect(6, 6, 116, 36); x2.fillStyle = '#ffd9d0'; x2.fillRect(14, 20, 100, 8); lifeCab.vg = B({ map: tex(done(THREE, c2, false)) }); }
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.03, 0.24), M({ color: 0x202226, roughness: 0.5 })); owned.push(base.geometry); base.position.set(0, 1.402, 0.4); g.add(base);
      const sg = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.15, 0.17), lifeCab.sg); owned.push(sg.geometry); { const uv = sg.geometry.attributes.uv; for (let i = 0; i < 16; i++) uv.setXY(i, 0.012, 0.94); }      // (its words on its two faces, front and back; its ends plain)
      sg.position.set(0, 1.49, 0.4); sg.name = "a taxi's roof sign"; g.add(sg);
      const v = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.09), lifeCab.vg); owned.push(v.geometry); v.position.set(-0.36, 0.985, -0.9); v.rotation.set(0.25, Math.PI, 0, 'YXZ'); v.name = 'its vacant light'; g.add(v); glow(-0.36, 1.03, -1.06, 0.9, 0xff2a1c, 0.55, 'street', g);      // (it stands on the dashboard's far side from the driver, behind the glass: carDress)
      glow(0, 1.5, 0.4, 1.3, 0xffd070, 0.3, 'street', g); }
    /* THE SMALL THINGS (R153's list), and the marks people leave: the dark under every pair of feet; a tree wrapped in coloured cloth with a shrine at its foot on the far kerb, garlands and a lamp, as
       Bangkok's old trees are kept; a bus stop with two people waiting; street trees along the far kerb clear of the cables; menu boards outside the lit shops; a motorbike taxi man on his bike */
    function lifeThings() {
      { const [c, x] = wCanvas(64, 64), gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
        const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); owned.push(g); const m = B({ map: tex(done(THREE, c, false)), transparent: true, opacity: 0.62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
        const im = new THREE.InstancedMesh(g, m, 48); im.name = 'the dark under the street\'s people'; im.frustumCulled = false; im.count = 0; im.renderOrder = 1; im.visible = false; im.userData = { max: 48, m: new THREE.Matrix4() }; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); gL.add(im); owned.push(im); PPL55.shade = im; }
      const F = ST.road[1], N = ST.drive[1], y = GY_DRIVE;
      /* (the far rain tree's plain-coloured crown read as a ball on a stick at this size: these are the game's own leafed tree, `tree4`, its bark and its leaves photographs, twigs breaking its outline, and a third
         of the triangles. Each stands by the kerb so its crown clears the fronts' awnings, no two of one height or turn) */
      const T = [[-57.4, 4.6, 2.0], [93.7, 4.3, 4.3]];
      if (have('tree4')) for (const [px, h, ry] of T) { place('streetTree' + Math.round(px), 'tree4', LOB.x + px, y - 0.03, F + 0.72, ry, { parent: gLs, h }); solidBox(0.4, 2, 0.4, LOB.x + px, y + 1, F + 0.72); }
      /* the wrapped tree and its shrine: three bands of cloth round the trunk (each to that height's own measured section, a centimetre clear), the shrine turned to the road, a warm lamp in it, a string of marigolds */
      { const px = LOB.x - 57.4, z = F + 0.95; [[0.86, 0xc02a6a, 0.101], [1.02, 0xe0a020, 0.096], [1.18, 0x2a8a4a, 0.092]].forEach(([h, c, r]) => { const g = new THREE.CylinderGeometry(r, r * 1.06, 0.15, 14, 1, true); _rm.makeTranslation(px + 0.052, y + h, F + 0.72 + 0.02); geo(M({ color: c, roughness: 0.8, side: THREE.DoubleSide, emissive: new THREE.Color(c).multiplyScalar(0.12) }), g, _rm); });
        if (have('w55shrine')) { place('streetShrine', 'w55shrine', px + 1.25, y, z + 0.1, Math.PI, { parent: gLs, h: 1.95 }); solidBox(0.8, 1.9, 0.8, px + 1.25, y + 0.95, z + 0.1); glow(px + 1.25, y + 1.42, z - 0.32, 1.7, 0xffc070, 0.75, 'street', gL); pool(px + 1.25, y + 0.008, z - 0.5, 3.0, 2.2, 0xffb868, 0.4, { parent: gL, look: 'street' }); wetSrc(px + 1.25, y + 1.4, z - 0.4, 0.7, 0xffc070, 0.4); } }
      if (have('w55busstop')) { place('streetBusStop', 'w55busstop', LOB.x - 93.7, y, F + 1.15, Math.PI, { parent: gLs, h: 2.8 }); solidBox(4.3, 2.6, 0.5, LOB.x - 93.7, y + 1.3, F + 1.75);
        boxW(mTube, LOB.x - 93.7, y + 2.56, F + 1.2, 1.5, 0.03, 0.05, 63); pool(LOB.x - 93.7, y + 0.008, F + 1.1, 4.8, 2.6, 0xe4f0ff, 0.42, { parent: gL, look: 'street' }); glow(LOB.x - 93.7, y + 2.5, F + 1.1, 2.4, 0xe0ecff, 0.35, 'street', gL); wetSrc(LOB.x - 93.7, y + 2.5, F + 0.6, 1.8, 0xe0ecff, 0.4); }
      /* menu boards: two leaves leaning to each other, a chalked menu on both faces */
      { const mk = (seed) => { const R = rng(seed), [c, x] = wCanvas(256, 384); x.fillStyle = '#1b2220'; x.fillRect(0, 0, 256, 384); x.strokeStyle = '#6a4a2a'; x.lineWidth = 16; x.strokeRect(6, 6, 244, 372); x.fillStyle = ['#f6d25a', '#f2f0e6', '#f0906a'][seed % 3]; x.fillRect(46, 40, 164, 16); x.fillRect(70, 66, 116, 8);
          for (let i = 0; i < 8; i++) { const yy = 104 + i * 32; x.fillStyle = 'rgba(236,234,224,0.86)'; let px = 32; const n = 3 + ((R() * 3) | 0); for (let k = 0; k < n; k++) { const w = 12 + R() * 28; x.fillRect(px, yy, w, 6 + R() * 3); px += w + 6; if (px > 165) break; } x.fillStyle = '#f6d25a'; x.fillRect(196, yy, 26, 7); } return M({ map: tex(done(THREE, c, false)), roughness: 0.85, emissive: 0x0c0c0c }); };
        const mb = [mk(55601), mk(55602), mk(55603)], leg = mSteelDark; [[-131.0, SHOPH.near + 0.24, 0], [-98.5, SHOPH.near + 0.24, 1], [-63.0, SHOPH.near + 0.24, 2], [-37.0, SHOPH.near + 0.24, 0], [36.8, SHOPH.near + 0.24, 1], [-101.5, SHOPH.far - 0.24, 2], [-29.5, SHOPH.far - 0.24, 0], [12.6, SHOPH.far - 0.24, 1], [39.0, SHOPH.far - 0.24, 2]].forEach(([bx, z, i], k) => { const x = LOB.x + bx, w = 0.27, h = 0.92, a = (k * 0.7) % 0.5 - 0.25, c = Math.cos(a), s = Math.sin(a), W = (dx, dy, dz) => [x + dx * c + dz * s, y + dy, z - dx * s + dz * c];
          for (const f of [1, -1]) { const A = W(-w * f, 0.04, 0.165 * f), Bq = W(w * f, 0.04, 0.165 * f), Cq = W(w * f, h, 0.03 * f), D = W(-w * f, h, 0.03 * f); quadUV(mb[i], A, Bq, Cq, D); for (const q of [-w, w]) bar(leg, W(q, 0, 0.175 * f), W(q, h, 0.036 * f), 0.013, 5); } }); }
      /* one of the motorbike taxi men sitting on his bike at the stand, his hands on his legs, waiting */
      { const g = new THREE.Group(); g.position.set(LOB.x + 29.5, y, N - 1.05); g.rotation.y = -0.35; g.name = 'a motorbike taxi man on his bike'; gL.add(g); const k = 1.17 / 1.25; lifeRider(g, { who: 'devg', s: [0.95, 0.27, 0.03], t: [0.04, 0.04, 0.045], turn: 0, rest: true, lean: 0.04, seat: [0.815 * k, -0.2 * k] }); }
      flush(gLs);
    }
