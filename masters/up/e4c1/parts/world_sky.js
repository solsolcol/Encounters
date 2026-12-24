    /* ============================================== THE SKY DOME (CP1, §3.3)
       The rice country's storm: a generated equirectangular panorama (assets/e4sky.jpg — the zenith down to 6° under
       the horizon, row 1029 of 1098 the horizon) on a sphere segment of radius 140 that rides with the lens, so its
       horizon is the true one wherever he stands. Drawn after the engine's own dome (renderOrder −900 to its −1000)
       and before everything else, neither tested nor written to depth; unlit and untoned, so the photograph's own
       colours stand and a preset's `dome` tint is the only thing that moves them. The light here is still the
       presets' — the dome is a picture, never a light (v15.1). */
    const DOME_R = 140, DOME_THETA = THREE.MathUtils.degToRad(96.46);
    {
      const g = new THREE.SphereGeometry(DOME_R, 64, 24, 0, Math.PI * 2, 0, DOME_THETA);
      const m = B({ color: 0xffffff, side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false, toneMapped: false });
      const d = new THREE.Mesh(g, m);
      d.renderOrder = -900; d.frustumCulled = false; d.visible = false;
      world.add(d);
      domeLive.mesh = d; domeLive.mat = m;
      loadImageTexture('e4sky', 'image/jpeg').then(t => {
        if (!alive || !t) return;
        madeTex.push(t);
        /* an ImageBitmap ignores flipY (its first row is the image's top): flipped here by the repeat, so the zenith
           is the top of the sphere segment */
        t.wrapS = THREE.RepeatWrapping; t.repeat.set(1, -1); t.offset.set(0, 1);
        m.map = t; m.needsUpdate = true; d.visible = true;
      });
    }
    /* the tint a preset gives the dome (the photograph is the gold arrival; the waiting greys it, the storm darkens it) */
    const DOME_TINT = { YARD0: [1, 1, 1], YARD1: [0.84, 0.84, 0.88], YARD2: [0.46, 0.46, 0.55], AFTER: [0.86, 0.9, 1.0],
                        ROAD: [1.06, 1.02, 0.98], ROOM: [0.5, 0.52, 0.6], DARK: [0.16, 0.17, 0.22], FLASH: [0.9, 0.95, 1.1], HUSH: [0.6, 0.66, 0.78] };
    function domeTint(name, secs = 0) {
      const v = DOME_TINT[name] || [1, 1, 1];
      domeLive.tintFrom.copy(domeLive.tint); domeLive.tintTo.setRGB(v[0], v[1], v[2]);
      domeLive.t0 = wallNow(); domeLive.t1 = domeLive.t0 + Math.max(0.001, secs);
    }
    function domeFrame(now) {
      /* only the world the lens is in is drawn: from the shop (x −250) the paddies' far edge, the road and its palms are
         inside the far plane and were drawn behind the shop's walls for nothing (168 draws where 39 belong) */
      { const w = worldOf(yaw.position.x); doorWorld(w === 'R');
        worldC.visible = w === 'C' || (w === 'R' && doorSeen()); worldR.visible = w === 'R'; worldS.visible = w === 'S'; worldT.visible = w === 'T';
        doorFrame(now); }
      const d = domeLive.mesh; if (!d) return;
      /* the dome rides with the lens in WORLD C (the rice country); the room, the shop and the taxi have their own skies —
         (v24.26) and the room's door looks out on World C, so its sky is the yard's whenever the yard is drawn */
      const w = worldOf(yaw.position.x);
      d.visible = !!domeLive.mat.map && (w === 'C' || (w === 'R' && worldC.visible));
      d.position.set(yaw.position.x, 0, yaw.position.z);
      const k = Math.min(1, Math.max(0, (now - domeLive.t0) / Math.max(0.001, domeLive.t1 - domeLive.t0)));
      domeLive.tint.copy(domeLive.tintFrom).lerp(domeLive.tintTo, k);
      domeLive.mat.color.copy(domeLive.tint);
    }

    /* (v24.27) THE PALM FRONDS' OWN GLOW, HELD TO THE LIGHT. Chad's palms carry an emissive fill on their fronds — their
       author's daylight translucency, dropped at prep until v24.27 (the crowns drew as black silhouettes against the sky).
       Kept as delivered, a glow is the same in the storm and the dark as at noon, so its strength follows the hemisphere
       light's: the arrival's 0.95 is the author's full fill, the storm's 0.58 about three fifths, a lightning stroke lifts
       it with everything else. Found once the near palms' stand has landed (the only materials with an emissive map) */
    const glow = { mats: null, next: 0, hemi: null };
    function glowFrame(now) {
      if (!glow.mats) {
        if (now < glow.next) return;
        glow.next = now + 2;
        const ms = new Set();
        for (const st of yard.stands) if (st && st.traverse) st.traverse(o => { for (const m of [].concat(o.material || [])) if (m && m.emissiveMap) ms.add(m); });
        if (!ms.size) return;
        glow.mats = [...ms];
        scene.traverse(o => { if (o.isHemisphereLight && !glow.hemi) glow.hemi = o; });
      }
      const k = glow.hemi ? Math.min(1, Math.max(0.12, glow.hemi.intensity / 0.95)) : 1;
      for (const m of glow.mats) m.emissiveIntensity = k;
    }

    /* ============================================== THE YARD THROUGH THE DOOR (v24.26)
       Chad, 1 Nov 2026: "in the ajahn room, the door looks to the outside scenery but it is drawn so badly?" — it was a
       picture painted in code on a board 2.4 m out. The room's door opens on the yard it stands in, so the door shows the
       yard itself now: Chad's trees and cars, the sala, the gate, the fields and the sky, at their real distances.
       While the lens is in World R, World C is moved under the room by the room's own mapping — the yard's (x, y, z) is
       the room's (x − 8.5, y − 0.5, z + 8.4): the yard's receiving room IS the room, its door RDOOR the room's ENTRY, the
       top of its plinth the room's floor — its own receiving room is set aside (yard.roomShell: its walls, floor and roof
       stand where the room's are drawn) and its people are parked in a hidden group, out of sight and out of every "is he
       visible" test exactly as they were while the yard was hidden, and handed back to their own parents, unmoved, on the
       frame the lens leaves the room. The yard is drawn only while the doorway is in the lens's frustum, and then only
       what can be seen THROUGH it (doorFrame: the rest is taken off the camera's layers, never its visibility, as the
       engine's own sphere cull does). Nothing that reads the yard moves with it: the blockers were read once at build,
       the yard's frame functions wait for the lens to be in it, and the key light's shadow box stands over the yard's own
       origin, so nothing moved casts into the room. Outside the door it rains as the room's windows say (room.rainK, and
       the drizzle he walked in through before the storm), and the light out there is the storm's, not the room's tube
       (the veil). */
    const DOOR_OFF = new THREE.Vector3(RX - 8.5, -0.5, 8.4);
    const doorView = { on: false, parked: [], hold: null, cands: null, cull: true,
                       box: new THREE.Box3(), fr: new THREE.Frustum(), pm: new THREE.Matrix4(),
                       planes: [new THREE.Plane(), new THREE.Plane(), new THREE.Plane(), new THREE.Plane()],
                       eye: new THREE.Vector3(), q: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], c: new THREE.Vector3() };
    function doorWorld(inR) {
      if (inR === doorView.on) return;
      doorView.on = inR;
      if (!doorView.hold) { doorView.hold = new THREE.Group(); doorView.hold.visible = false; doorView.hold.name = 'yardPeopleParked'; world.add(doorView.hold); }
      if (inR) {
        worldC.position.copy(DOOR_OFF);
        if (yard.roomShell) yard.roomShell.visible = false;
        for (const P of people) {
          let under = false; for (let q = P.group.parent; q; q = q.parent) if (q === worldC) { under = true; break; }
          if (under) { doorView.parked.push([P.group, P.group.parent]); doorView.hold.add(P.group); }
        }
        doorView.cands = null;                            // what the portal may cull, gathered afresh (models land late)
      } else {
        worldC.position.set(0, 0, 0);
        if (yard.roomShell) yard.roomShell.visible = true;
        for (const [g, par] of doorView.parked) par.add(g);
        doorView.parked.length = 0;
        doorShowAll();
      }
      worldC.updateMatrixWorld(true);
    }
    /* the doorway's opening, in the room's own metres: ENTRY on the front wall, floor to head */
    function doorCorners(out) {
      const E = RMC.ENTRY;
      out[0].set(RX + E.x0, 0, RM.z1); out[1].set(RX + E.x1, 0, RM.z1); out[2].set(RX + E.x1, E.h, RM.z1); out[3].set(RX + E.x0, E.h, RM.z1);
      return out;
    }
    function doorSeen() {
      camera.updateWorldMatrix(true, false);
      doorView.pm.multiplyMatrices(camera.projectionMatrix, doorView.pm.copy(camera.matrixWorld).invert());
      doorView.fr.setFromProjectionMatrix(doorView.pm);
      const E = RMC.ENTRY;
      doorView.box.min.set(RX + E.x0, 0, RM.z1 - 0.02); doorView.box.max.set(RX + E.x1, E.h, RM.z1 + 0.02);
      return doorView.fr.intersectsBox(doorView.box);
    }
    /* THE PORTAL: what cannot be seen through the opening is not drawn. Each of the yard's own pieces (its top-level
       children: a car, a tree, a stand of palms, a house — not the merged ground, which is everywhere) is a sphere; a
       sphere wholly outside one of the four planes through his eye and the opening's edges is behind the room's walls
       wherever it is, and its meshes go off the camera's layers (their own masks kept, and put back the moment it comes
       into the opening or the lens leaves the room) */
    function doorCands() {
      const list = [], bb = new THREE.Box3(), sp = new THREE.Sphere();
      for (const o of worldC.children) {
        if (o === yard.roomShell || o.name === 'merged') continue;
        const meshes = [];
        o.traverse(m => { if (m.isMesh || m.isPoints || m.isLine || m.isSprite) meshes.push(m); });
        if (!meshes.length) continue;
        o.updateWorldMatrix(true, true); bb.setFromObject(o); if (bb.isEmpty()) continue;
        bb.getBoundingSphere(sp);
        list.push({ o, meshes, masks: meshes.map(m => m.layers.mask), c: sp.center.clone().sub(worldC.position), r: sp.radius, out: false });
      }
      return list;
    }
    function doorShow(k) { if (!k.out) return; k.meshes.forEach((m, i) => { m.layers.mask = k.masks[i]; }); k.out = false; }
    function doorShowAll() { if (doorView.cands) for (const k of doorView.cands) doorShow(k); doorView.cands = null; }
    function doorFrame(now) {
      const seen = doorView.on && worldC.visible;
      if (room.doorRain) room.doorRain.visible = false;
      if (room.doorVeil) room.doorVeil.visible = seen;
      if (!seen) return;
      /* the portal's planes, from his eye through the opening's four edges (pointing inward) */
      camera.getWorldPosition(doorView.eye);
      const Q = doorCorners(doorView.q), eye = doorView.eye;
      /* a point surely inside the portal, to say which side of each plane is in: on the line from his eye through the
         opening's centre, as far beyond it again (a point straight out from the door is outside the portal from the
         room's far corner — the probe's pixel check found the gate's post culled through the open door) */
      doorView.c.set(RX + (RMC.ENTRY.x0 + RMC.ENTRY.x1) / 2, RMC.ENTRY.h / 2, RM.z1).sub(eye).multiplyScalar(2).add(eye);
      const deep = eye.z < RM.z1 - 0.05;                  // at the threshold itself the four planes fold flat: draw what the lens sees
      for (let i = 0; i < 4; i++) {
        const pl = doorView.planes[i]; pl.setFromCoplanarPoints(eye, Q[i], Q[(i + 1) % 4]);
        if (pl.distanceToPoint(doorView.c) < 0) pl.negate();
      }
      if (!doorView.cands) doorView.cands = doorCands();
      for (const k of doorView.cands) {
        let inside = true;
        if (doorView.cull && deep) {
          if (!k.o.parent) { doorShow(k); continue; }
          const c = doorView.c.copy(k.c).add(worldC.position);
          for (const pl of doorView.planes) if (pl.distanceToPoint(c) < -k.r) { inside = false; break; }
        }
        if (inside) doorShow(k);
        else if (!k.out) { k.meshes.forEach((m, i) => { k.masks[i] = m.layers.mask; m.layers.mask = 0; }); k.out = true; }
      }
      /* the rain outside: as heavy as the room's windows say it is, and the drizzle he walked in through until the storm */
      const R2 = room.doorRain;
      if (R2) {
        const k = Math.max(room.rainK, phase === 'consult' || phase === 'items' ? DOOR_DRIZZLE : 0);
        R2.visible = k > 0.003;
        if (R2.visible) { const U = R2.material.uniforms; U.uTime.value = now % 1000; U.uK.value = k; }
      }
      /* the veil: the yard is lit by the room's lights (the engine's three are the only lights there are), so the
         doorway multiplies what is seen through it toward the storm's light — the preset's own dome tint, eased with it */
      if (room.doorVeil) {
        const T = domeLive.tint, V = DOOR_VEIL;
        room.doorVeil.material.color.setRGB(Math.min(1, V[0] + V[3] * T.r), Math.min(1, V[1] + V[3] * T.g), Math.min(1, V[2] + V[3] * T.b), THREE.SRGBColorSpace);
      }
    }
    const DOOR_DRIZZLE = 0.18;                            // the rain he came in through (kit.rain 0.12 in the yard, seen at a distance)
    const DOOR_VEIL = [0.38, 0.39, 0.44, 0.62];           // the veil's floor and how much of the preset's dome tint lifts it

    /* ============================================== THE WORLDS, AS BOXES (CP2)
       CP4–CP6 build each place out; until then each is its floor, its walls and its masses, so the chapter boots, every
       world can be reached and the flow can be walked end to end. */
    const mEarth = M({ color: 0x9a5a3c, roughness: 0.95 });       // red earth
    const mPaddy = M({ color: 0x5a7a3a, roughness: 0.6 });         // the paddies (CP5: water and rice)
    const mRoad  = M({ color: 0x4a4a4c, roughness: 0.9 });
    const mTeak  = M({ color: 0x5a3e2a, roughness: 0.8 });
    const mConc  = M({ color: 0xb8b2a8, roughness: 0.9 });
    const mZinc  = M({ color: 0x8a8e92, roughness: 0.5, metalness: 0.4 });
    const mMint  = M({ color: 0x9ac8b4, roughness: 0.9 });
    const mFloor = M({ color: 0x8a8278, roughness: 0.8 });
    const mWhite = M({ color: 0xf0f0ec, roughness: 0.6 });
    const mDark  = M({ color: 0x1a1a1e, roughness: 0.7 });

    // WORLD C: the compound — built in full below (CP5)
    // WORLD R: the receiving room — built in full below (CP4)
    // WORLD S: his shop at dawn (local) — built in full below (CP6)
    // WORLD T: the taxi's cabin (local) — built in full below (CP6)

