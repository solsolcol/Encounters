    /* ---- THE ROAR's own things: Chad's Hanuman as the medium sees him (gold
       light where the young man stood — a body of light over a glow, both
       unlit, both through the dark), and a gold flash over the lens */
    const hanuG = new THREE.Group(); hanuG.visible = false; hanuG.rotation.order = 'YXZ'; world.add(hanuG);
    const hanuMats = [];
    /* (its box until the file lands: a figure of its height, a forearm round) */
    const hanuLocal = new THREE.Box3(new THREE.Vector3(-0.55, 0, -0.5), new THREE.Vector3(0.55, 1.95, 0.5)), hanuPts = [];
    const echoG = [0, 1].map(() => { const g = new THREE.Group(); g.visible = false; g.rotation.order = 'YXZ'; world.add(g); return g; });
    const echoMats = [[], []];
    const _hM = new THREE.Matrix4(), _hQ = new THREE.Quaternion(), _hE = new THREE.Euler(0, 0, 0, 'YXZ'), _hS = new THREE.Vector3(1, 1, 1), _hP = new THREE.Vector3();
    parseOnce('hanuman').then(gl => {
      if (!alive) return;
      const src = gl.scene;
      src.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(src), k = 1.95 / (bb.max.y - bb.min.y);
      /* (photographed: both layers drawn two-sided with no depth write summed
         every surface of 118k triangles front and back, and the additive one
         blew the whole figure out to a white blob with no face — now the body
         is one solid gold surface that hides its own far side, and the glow is
         a thin front-faced shell over it) */
      for (const [color, op, blend, sc, dw] of [[0xffd27a, 0.86, THREE.NormalBlending, 1.0, true], [0xffa83a, 0.26, THREE.AdditiveBlending, 1.02, false]]) {
        const m = src.clone(true);
        m.traverse(o => {
          if (!o.isMesh) return;
          const mt = new THREE.MeshBasicMaterial({ map: o.material.map || null, color, transparent: true, opacity: 0, depthWrite: dw, blending: blend, fog: false, side: THREE.FrontSide });
          mt.userData.peak = op; hanuMats.push(mt); owned.push({ dispose: () => mt.dispose() });
          o.material = mt; o.castShadow = false; o.receiveShadow = false; o.renderOrder = 3;
        });
        const w = new THREE.Group(); w.scale.setScalar(k * sc); w.position.y = -bb.min.y * k * sc;
        w.add(m); hanuG.add(w);
      }
      /* v21.8: its box in its own frame (the roar film frames it — the whole figure, raised arm and tail, on every
         screen shape), and two echoes of its glow that trail it down the line it lunges along */
      hanuLocal.set(new THREE.Vector3(bb.min.x * k, 0, bb.min.z * k), new THREE.Vector3(bb.max.x * k, (bb.max.y - bb.min.y) * k, bb.max.z * k));
      /* (and points ON it — every so many of the body's own vertices, in its frame: a box's corners stand well off a
         figure with one arm up and a tail out, and a frame fitted to them stood half a metre further back than the
         figure needs) */
      hanuG.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(hanuG.matrixWorld).invert(), mw = new THREE.Matrix4();
      hanuG.children[0].traverse(o => {
        if (!o.isMesh) return;
        const pa = o.geometry.attributes.position, st = Math.max(1, Math.floor(pa.count / 1500));
        mw.multiplyMatrices(inv, o.matrixWorld);
        for (let i = 0; i < pa.count; i += st) hanuPts.push(new THREE.Vector3().fromBufferAttribute(pa, i).applyMatrix4(mw));
      });
      for (let i = 0; i < 2; i++) {
        const m = src.clone(true);
        m.traverse(o => {
          if (!o.isMesh) return;
          const mt = new THREE.MeshBasicMaterial({ map: o.material.map || null, color: 0xffb347, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.FrontSide });
          echoMats[i].push(mt); owned.push({ dispose: () => mt.dispose() });
          o.material = mt; o.castShadow = false; o.receiveShadow = false; o.renderOrder = 3;
        });
        const w = new THREE.Group(); w.scale.setScalar(k * 1.01); w.position.y = -bb.min.y * k * 1.01;
        w.add(m); echoG[i].add(w);
      }
    }).catch(err => { console.warn('hanuman failed to load', err); ctx.loadFail && ctx.loadFail('hanuman', err); });
    const flashM = new THREE.MeshBasicMaterial({ color: 0xffc860, transparent: true, opacity: 0, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const flashQ = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), flashM); flashQ.position.z = -0.5; flashQ.renderOrder = 9; flashQ.visible = false;
    camera.add(flashQ);
    owned.push({ dispose: () => { camera.remove(flashQ); flashQ.geometry.dispose(); flashM.dispose(); } });
    /* v21.30 · LIGHT THROUGH CLOSED EYES (ending A): an opaque warm sheet over the lens, so that when the scene's black
       thins a little what shows is a glow and never the room — the roar's additive flash let the medium show through
       the dark, and the photographs read as eyes half open, against "Close your eyes" */
    const lidM = new THREE.MeshBasicMaterial({ color: 0xbe4a1c, transparent: true, opacity: 1, depthTest: false, depthWrite: false, fog: false, toneMapped: false });
    const lidQ = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), lidM); lidQ.position.z = -0.45; lidQ.renderOrder = 10; lidQ.visible = false;
    camera.add(lidQ);
    owned.push({ dispose: () => { camera.remove(lidQ); lidQ.geometry.dispose(); lidM.dispose(); } });
    const LID_RGB = [0xbe / 255, 0x4a / 255, 0x1c / 255];
    function lidSet(on, b = 1) { lidQ.visible = !!on; if (on) lidM.color.setRGB(LID_RGB[0] * b, LID_RGB[1] * b, LID_RGB[2] * b, THREE.SRGBColorSpace); }
    /* v21.8 · THE LUNGE's LIGHT (Chad: "i want the camera to pan to show the entire panning perspective of the
       hanuman looking like it lunged out towards the medium, with special glowing effects ... This moment needs to
       feel cinematic and powerful and impressive"): a halo that breathes behind the figure's body, embers coming off
       it, a streak of gold down the line it flies, and the ring that goes out of the medium when it reaches him — all
       unlit and additive (no light: the light count never changes, v15.1), each a pure function of the film's clock,
       so a seek or a skip lands on the same frame (v5.30) */
    const hfxG = new THREE.Group(); world.add(hfxG);
    const goldGlow = tex(makeGlowTex(THREE, cnv, [255, 200, 110])), ringTex = tex(makeShockRing(THREE, cnv)), streakTex = tex(makeStreak(THREE, cnv));
    const hfxMat = (map) => { const m = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide }); owned.push({ dispose: () => m.dispose() }); return m; };
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), hfxMat(goldGlow)); halo.renderOrder = 4; halo.visible = false; hfxG.add(halo);
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), hfxMat(ringTex)); ring.renderOrder = 6; ring.visible = false; hfxG.add(ring);
    /* v21.9: and one flat on the floor, the stamp going out across the tiles from its feet */
    const ringF = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), hfxMat(ringTex)); ringF.rotation.x = -Math.PI / 2; ringF.renderOrder = 6; ringF.visible = false; hfxG.add(ringF);
    const streaks = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), hfxMat(streakTex)); m.renderOrder = 4; m.visible = false; hfxG.add(m); return m; });
    const EMB = 90, embGeo = new THREE.BufferGeometry(), embSeed = [];
    { const r = rng(9107); for (let i = 0; i < EMB; i++) embSeed.push([r() * Math.PI * 2, 0.2 + r() * 0.5, r() * 2.1, 0.5 + r() * 1.2, (r() - 0.5) * 2.4, r()]); }
    embGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(EMB * 3), 3));
    const embMat = new THREE.PointsMaterial({ map: goldGlow, color: 0xffe0a0, size: 0.11, sizeAttenuation: true, transparent: true, opacity: 0,
                                              depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    owned.push({ dispose: () => embMat.dispose() });
    const embers = new THREE.Points(embGeo, embMat); embers.frustumCulled = false; embers.renderOrder = 5; embers.visible = false; hfxG.add(embers);
    const _fxV = new THREE.Vector3();
    const roarFx = {
      flash(k) { flashM.opacity = 0.85 * k; flashQ.visible = k > 0.002; },
      /* the figure at `at`, turned to face `to`, k its light, push a lunge along its facing; v21.8: `lift` off the
         floor and `tilt` forward into the lunge, about its own feet */
      hanu(k, at, to, push = 0, lift = 0, tilt = 0, sc = 1, glow = 1) {
        hanuG.visible = k > 0.002;
        if (!hanuG.visible) return;
        const ry = Math.atan2(to.x - at.x, to.z - at.z);
        hanuG.position.set(at.x + Math.sin(ry) * push, lift, at.z + Math.cos(ry) * push);
        hanuG.rotation.set(tilt, ry + HANU_FACE, 0, 'YXZ');
        hanuG.scale.setScalar(sc);   // v21.12: the zoom as it comes into view (1 for every other moment)
        /* (v21.12: `glow` brightens the additive shell alone — the body of light stays one solid gold — while it
           comes into view and stands there glowing) */
        for (const m of hanuMats) m.opacity = Math.min(1, m.userData.peak * k * (m.blending === THREE.AdditiveBlending ? glow : 1));
      },
      /* its halo and its embers, at k, about its body where it is now; t the film's clock; v21.9: `flare` swells the
         halo for the moment it rears and roars (0 for none) */
      aura(k, t, flare = 0, inK = 0) {
        halo.visible = embers.visible = k > 0.002;
        if (!halo.visible) return;
        hanuG.updateWorldMatrix(true, false);
        _fxV.set(0, 1.15, 0).applyMatrix4(hanuG.matrixWorld);
        halo.position.copy(_fxV); camera.getWorldQuaternion(halo.quaternion);
        halo.scale.setScalar((2.9 + 0.25 * Math.sin(t * 7.0)) * (1 + 0.5 * flare));
        halo.material.opacity = Math.min(0.95, 0.62 * k * (0.86 + 0.14 * Math.sin(t * 11.0)) * (1 + 0.45 * flare));
        const EP = embGeo.attributes.position;
        /* (v21.12: `inK` draws the embers IN to it as it forms — out from as far as two metres off, down onto its
           chest — instead of rising off it; between the two they blend) */
        const cy = _fxV.y;
        for (let i = 0; i < EMB; i++) {
          const [a0, r0, y0, rise, spin, ph] = embSeed[i], u = (t * rise * 0.55 + ph) % 1, a = a0 + t * spin * 0.6, rr = r0 + u * 0.55;
          let ex = _fxV.x + Math.cos(a) * rr, ey = hanuG.position.y + 0.1 + ((y0 + u * 1.6) % 2.1), ez = _fxV.z + Math.sin(a) * rr;
          if (inK > 0.001) {
            const v = (t * rise * 0.9 + ph) % 1, ri = (r0 + 0.35) * 3.2 * (1 - v), yi = cy + (y0 - 1.05) * 0.9 * (1 - v);
            ex += (_fxV.x + Math.cos(a) * ri - ex) * inK; ey += (yi - ey) * inK; ez += (_fxV.z + Math.sin(a) * ri - ez) * inK;
          }
          EP.setXYZ(i, ex, ey, ez);
        }
        EP.needsUpdate = true;
        embMat.opacity = 0.95 * k;
      },
      /* a streak of gold down the line it flew, from `from` to `to`, at height y — one upright plane and one flat,
         the texture's hot end at its head */
      streak(k, from, to, y) {
        for (const m of streaks) m.visible = k > 0.002;
        if (k <= 0.002) return;
        const dx = to.x - from.x, dz = to.z - from.z, L = Math.max(0.05, Math.hypot(dx, dz)), ry = Math.atan2(dx, dz);
        streaks.forEach((m, i) => {
          m.position.set((from.x + to.x) / 2, y, (from.z + to.z) / 2);
          m.rotation.set(i ? -Math.PI / 2 : 0, ry - Math.PI / 2, 0, 'YXZ');
          m.scale.set(L + 0.6, i ? 0.9 : 1.3, 1);
          m.material.opacity = 0.75 * k;
        });
      },
      /* v21.9: the stamp across the floor from its feet, at k (0–1), its widest `r` metres — faded out before it can
         reach anyone */
      floorRing(k, at, r = 2.2) {
        ringF.visible = k > 0.002 && k < 0.998;
        if (!ringF.visible) return;
        ringF.position.set(at.x, 0.015, at.z);
        ringF.scale.setScalar(0.3 + 2 * r * k);
        ringF.material.opacity = 0.85 * (1 - k) * (1 - k);
      },
      /* the ring going out of IT (v21.9: its chest — until v21.9 the medium's, when it reached him) */
      ring(k, at) {
        ring.visible = k > 0.002 && k < 0.998;
        if (!ring.visible) return;
        ring.position.set(at.x, at.y, at.z); camera.getWorldQuaternion(ring.quaternion);
        ring.scale.setScalar(0.35 + 3.8 * k);
        ring.material.opacity = 0.95 * (1 - k) * (1 - k);
      },
      /* v21.8: points on the figure in the world, posed as hanu() would pose it — what the roar film frames (its own
         vertices once the file has landed, its box's corners until then) */
      corners(at, to, push = 0, lift = 0, tilt = 0) {
        const ry = Math.atan2(to.x - at.x, to.z - at.z);
        _hP.set(at.x + Math.sin(ry) * push, lift, at.z + Math.cos(ry) * push);
        _hQ.setFromEuler(_hE.set(tilt, ry + HANU_FACE, 0, 'YXZ'));
        _hM.compose(_hP, _hQ, _hS);
        const b = hanuLocal, out = [];
        if (hanuPts.length) for (const p of hanuPts) { _fxV.copy(p).applyMatrix4(_hM); out.push({ x: _fxV.x, y: _fxV.y, z: _fxV.z }); }
        else for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) {
          _fxV.set(x, y, z).applyMatrix4(_hM); out.push({ x: _fxV.x, y: _fxV.y, z: _fxV.z });
        }
        return out;
      },
      /* v21.8: its echoes — each a gold afterimage of the figure where it was a moment before ([{ push, lift, tilt, k }]) */
      echoes(at, to, list) {
        const ry = Math.atan2(to.x - at.x, to.z - at.z);
        echoG.forEach((g, i) => {
          const e = list && list[i];
          g.visible = !!e && e.k > 0.002;
          if (!g.visible) return;
          g.position.set(at.x + Math.sin(ry) * e.push, e.lift, at.z + Math.cos(ry) * e.push);
          g.rotation.set(e.tilt, ry + HANU_FACE, 0, 'YXZ');
          g.scale.setScalar(e.sc || 1);   // v21.12: larger copies closing in on it as it zooms into view
          for (const m of echoMats[i]) m.opacity = 0.34 * e.k;
        });
      },
      off() { halo.visible = embers.visible = ring.visible = ringF.visible = false; for (const m of streaks) m.visible = false; for (const g of echoG) g.visible = false; },
      /* v21.9: points on the figure as it stands NOW (for probes: how near it comes to the medium) */
      points() {
        if (!hanuG.visible || !hanuPts.length) return [];
        hanuG.updateMatrixWorld(true);
        return hanuPts.map(p => { _fxV.copy(p).applyMatrix4(hanuG.matrixWorld); return { x: _fxV.x, y: _fxV.y, z: _fxV.z }; });
      }
    };
    const HANU_FACE = 0;                                   // the model faces +z (photographed front-on, v21.0)
    function talismanGiven(on) { if (talLaid) talLaid.visible = !on; }
    /* the sword in his right hand, the bell in his left, for the rites; put
       back on the table as they were found (a reset, a replay).
       (Photographed, the first grip was a fixed offset in the hand bone's
       frame: the sword came out of his wrist as a thin dark line and the bell
       sat inside his sleeve. A Mixamo hand bone is the WRIST and his hand has
       no finger bones, so the grip is measured instead: the PALM is the
       centroid of the vertices skinned mainly to the hand bone, in its own
       frame; each tool's grip point — the sword's hilt, the bell's handle —
       is put there; and its turn rides the hand but is pulled every frame
       toward how the thing is held — the blade up and toward the man before
       him, the bell hanging mouth down — so a take that swings the wrist
       swings the tool without ever driving it into the floor or the body.) */
    const toolHome = new Map();
    const SWORD_GRIP = new THREE.Vector3(-0.31, 0, 0), BELL_GRIP = new THREE.Vector3(0, 0.12, 0);
    const SWORD_UP = (() => {
      const x = new THREE.Vector3(-0.22, 1, 0.42).normalize(), z0 = new THREE.Vector3(0, 0, 1);
      const y = z0.clone().addScaledVector(x, -z0.dot(x)).normalize(), z = new THREE.Vector3().crossVectors(x, y);
      return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    })();
    const BELL_UP = new THREE.Quaternion();
    const _gq = new THREE.Quaternion(), _gq2 = new THREE.Quaternion(), _gs = new THREE.Vector3(), _gp = new THREE.Vector3(), _gm = new THREE.Matrix4();
    function palmOf(r, hand) {
      if (hand.userData.palm) return hand.userData.palm;
      r.model.updateMatrixWorld(true);
      _gm.copy(hand.matrixWorld).invert();
      const c = new THREE.Vector3(), v = new THREE.Vector3(); let n = 0;
      r.model.traverse(m => {
        if (!m.isSkinnedMesh) return;
        const bi = m.skeleton.bones.indexOf(hand); if (bi < 0) return;
        const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight;
        m.skeleton.update();
        for (let i = 0; i < si.count; i++) {
          let w = 0;
          for (let k = 0; k < 4; k++) if (si.getComponent(i, k) === bi) w += sw.getComponent(i, k);
          if (w < 0.5) continue;
          m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld).applyMatrix4(_gm); c.add(v); n++;
        }
      });
      if (n) c.multiplyScalar(1 / n); else c.set(0, 0.07, 0);
      return (hand.userData.palm = c);           // in the bone's own frame and units
    }
    function toolsInHands(on, settle = 0) {
      const r = medium;
      if (on && r.mixer) { r.mixer.update(0); r.model.updateMatrixWorld(true); }   // the hand where the new take has it
      for (const [g, hand] of [[swordG, r.handR], [bellG, r.handL]]) {
        if (!g) continue;
        if (!toolHome.has(g)) toolHome.set(g, { parent: g.parent, pos: g.position.clone(), rot: g.rotation.clone() });
        const H = toolHome.get(g);
        if (on && hand) {
          hand.add(g);
          /* held exactly as it should be until the take has blended in, and
             from then on riding the hand */
          g.userData.rideQ = null; g.userData.settleUntil = performance.now() + settle * 1000;
          toolsTick();
        } else if (!on) {
          H.parent.add(g); g.position.copy(H.pos); g.rotation.copy(H.rot); g.scale.setScalar(1);
        }
      }
    }
    function toolsTick() {
      if (!medStanding) return;
      const r = medium;
      for (const [g, hand, grip, ideal, w] of [[swordG, r.handR, SWORD_GRIP, SWORD_UP, 0.55], [bellG, r.handL, BELL_GRIP, BELL_UP, 0.8]]) {
        if (!g || !hand || g.parent !== hand) continue;
        hand.getWorldQuaternion(_gq); hand.getWorldScale(_gs);
        if (!g.userData.rideQ || performance.now() < g.userData.settleUntil) g.userData.rideQ = (g.userData.rideQ || new THREE.Quaternion()).copy(_gq).invert().multiply(ideal);
        _gq2.copy(_gq).multiply(g.userData.rideQ).slerp(ideal, w);    // riding the hand, pulled toward how it is held
        g.quaternion.copy(_gq).invert().multiply(_gq2);
        const k = 1 / (_gs.x || 1);
        g.scale.setScalar(k);                                          // the bone carries the model's (and its armature's) scale
        _gp.copy(grip).applyQuaternion(g.quaternion).multiplyScalar(k);
        g.position.copy(palmOf(r, hand)).sub(_gp);
      }
    }

