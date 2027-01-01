    /* ---- THE ENDINGS' own things (the scenes direct them through stage.film):
       the entrance bay's shutter, which only ending B brings down; a bus in
       the far lane for ending C; the cup of talisman water put in his hand in
       A; and a gust through the lanterns (D: as he names Hanuman under the
       lantern, looking at his own hand) */
    const entMat = matShutter.clone(); entMat.map = tex(matShutter.map.clone()); entMat.map.needsUpdate = true; entMat.side = THREE.DoubleSide;
    owned.push({ dispose: () => entMat.dispose() });
    const entShutter = plane(4.0, 2.55, entMat, -2.25, 2.62 - 1.275, 0.01, 0, shrG); entShutter.visible = false;
    // (its bottom rail, which comes down with it: the shutter's edge was only where the slats' picture stopped — VB-7)
    const entRail = box(4.0, 0.05, 0.05, -2.25, 2.62, 0.03, matBoxSteel, shrG, false); entRail.visible = false;
    function entShutterK(k) {
      k = THREE.MathUtils.clamp(k, 0, 1);
      entShutter.visible = k > 0.002; entRail.visible = entShutter.visible;
      entShutter.scale.y = Math.max(0.002, k); entShutter.position.y = 2.62 - 1.275 * k;
      entRail.position.y = 2.62 - 2.55 * k + 0.025;
      entMat.map.repeat.set(4, 2.2 * k); entMat.map.offset.y = 2.2 * (1 - k);   // the slats come down out of the box, not squashed
    }
    /* (from +50 to −80 now, at the same 13.9 m/s: it drove off the road's end at −34 and blinked out on a desktop's
       screen; the road runs to ±90 and the fog has it by −80 — GF-6) */
    const BUS = { x0: 50, x1: -80, z: 11.45 };          // (v21.8: 11.6 → 11.45, clear of the cars parked at the far kerb)
    /* a Singapore single-decker (v21.14, Chad: "the buses look too basic and plain, they need to be further improved
       significantly"): makeCityBus below builds it — extruded from its side profile, its cabin seen through the glass —
       once for the night (ending C's: unlit materials, the cabin lit) and once for the morning (the film's: lit
       materials, dark glass). The night's keeps what the box bus had: its lamps' glow, the beam they throw on the road
       ahead and the cabin's light spilling under it */
    /* v21.16 · PEOPLE IN THE SEATS, NEVER BLOCKS (Chad: "You should never ever use those generated fake block figures
       in any part of the game. They ruin the entire look of the game. All your generated block figures must all be
       replaced by real 3d model characters."). The buses and the coach drew their passengers as a cylinder, a ball and
       a cap. Each is one of the chapter's own seated people now — the shop auntie, the youth, the clapping man — posed
       ONCE on the frame they sit in and their skin BAKED to plain geometry (every vertex and its normal carried through
       the skin, the hips at the origin): a still, a mesh per part, no skeleton and no mixer, nothing to tick, cloned
       into every seat a builder lists. Until a file lands the seat is empty — never a block in its place. */
    const PASSENGERS = [
      { key: 'sitclap', height: 1.22, idle: SIT_W, at: 0.0, sizeAt: 0.15 },
      { key: 'sitshout', height: 1.27, idle: SHOUT, at: 0.0 },
      { key: 'sitman', height: 1.25, idle: ASST_CLAP, at: ASST_REST }];
    const _sp = new THREE.Vector3(), _sq = new THREE.Vector3(), _sN = new THREE.Matrix3(), stills = new Map();
    const GET = ['getX', 'getY', 'getZ', 'getW'];
    const copyAttr = (a) => {                         // (component by component: an interleaved or quantized one reads right)
      const out = new Float32Array(a.count * a.itemSize);
      for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) out[i * a.itemSize + k] = a[GET[k]](i);
      return new THREE.BufferAttribute(out, a.itemSize);
    };
    function sitterStill(spec, turn = 0) {      // (`turn`, 1 Jan 2027: which way the head looks, radians to his left: the two on the bus who look at him, R437)
      const key = spec.key + (turn ? ':' + turn : ''); if (stills.has(key)) return stills.get(key);
      const p = parseOnce(spec.key).then((gltf) => {
        if (!alive) return null;
        const g = cloneSkinned(gltf.scene), holder = new THREE.Group(); holder.add(g);
        const mixer = (gltf.animations || []).length ? new THREE.AnimationMixer(g) : null;
        const pose = (name, at) => {
          const clip = mixer && gltf.animations.find(c => c.name === name); if (!clip) return;
          mixer.stopAllAction(); const a = mixer.clipAction(clip); a.play(); a.time = clip.duration * at; a.paused = true; mixer.update(0);
        };
        // sized as mkRig sizes them (the bone span to the crown, on their own take), then posed on the frame they sit in
        pose(spec.sizeOn || spec.idle, spec.sizeAt ?? spec.at ?? 0);
        holder.updateMatrixWorld(true);
        let lo = Infinity, hi = -Infinity, crown = false, hips = null;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(_sp); lo = Math.min(lo, _sp.y); hi = Math.max(hi, _sp.y);
          if (/HeadTop_End|head_end/.test(o.name)) crown = true;
          if (!hips && /Hips(_\d+)?$/.test(o.name)) hips = o;
        });
        if (isFinite(lo) && hi > lo) g.scale.multiplyScalar(spec.height / ((hi - lo) / (crown ? 1 : 0.935)));
        pose(spec.idle, spec.at ?? 0);
        holder.updateMatrixWorld(true);
        if (turn) { let hd = null; g.traverse(o => { if (!hd && o.isBone && /Head(_\d+)?$/.test(o.name)) hd = o; }); if (hd) { const pq = hd.parent.getWorldQuaternion(new THREE.Quaternion()), rq = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), turn); hd.quaternion.premultiply(pq.clone().invert().multiply(rq).multiply(pq)); holder.updateMatrixWorld(true); } }
        const hp = hips ? hips.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3();
        const parts = []; let seat = Infinity;
        g.traverse(o => {
          if (!o.isMesh || !o.geometry.attributes.position) return;
          const src = o.geometry, pos = src.attributes.position, nrm = src.attributes.normal, n = pos.count;
          const P = new Float32Array(n * 3), N = new Float32Array(n * 3);
          _sN.getNormalMatrix(o.matrixWorld);
          for (let i = 0; i < n; i++) {
            _sp.fromBufferAttribute(pos, i);
            if (nrm) _sq.fromBufferAttribute(nrm, i).add(_sp);           // (a skin is affine: T(p + n) − T(p) is n carried by it)
            if (o.isSkinnedMesh) { o.applyBoneTransform(i, _sp); if (nrm) o.applyBoneTransform(i, _sq); }
            if (nrm) { _sq.sub(_sp).applyMatrix3(_sN).normalize(); N[i * 3] = _sq.x; N[i * 3 + 1] = _sq.y; N[i * 3 + 2] = _sq.z; }
            _sp.applyMatrix4(o.matrixWorld).sub(hp);
            P[i * 3] = _sp.x; P[i * 3 + 1] = _sp.y; P[i * 3 + 2] = _sp.z;
            if (Math.abs(_sp.x) < 0.14 && Math.abs(_sp.z) < 0.14 && _sp.y < seat) seat = _sp.y;   // what sits on the seat: the skin under the hips
          }
          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
          if (nrm) geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
          for (const k of ['uv', 'uv1', 'color']) if (src.attributes[k]) geo.setAttribute(k, copyAttr(src.attributes[k]));
          if (src.index) geo.setIndex(new THREE.BufferAttribute(src.index.array.slice(), 1));
          for (const gr of src.groups) geo.addGroup(gr.start, gr.count, gr.materialIndex);
          if (!nrm) geo.computeVertexNormals();
          geo.computeBoundingSphere();
          /* by day his own materials (cloned: nothing a scene does to the shop's rigs reaches him); by night unlit and
             warm, lit by the cabin's light as the bus's own lining is */
          const one = (m) => m.clone(), night = (m) => new THREE.MeshBasicMaterial({ map: m.map || null, color: 0xdcc8aa, fog: true, side: m.side,
                                                                                transparent: m.transparent, alphaTest: m.alphaTest || 0 });
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          parts.push({ geo, day: mats.length > 1 ? mats.map(one) : one(mats[0]), night: mats.length > 1 ? mats.map(night) : night(mats[0]) });
        });
        if (mixer) { mixer.stopAllAction(); mixer.uncacheRoot(g); }
        return parts.length ? { parts, seatDy: isFinite(seat) ? seat : -0.1 } : null;
      }).catch(err => { console.warn('e3c3: passenger ' + spec.key + ' failed', err); return null; });
      stills.set(key, p);
      return p;
    }
    /* each seat a builder lists gets one, dealt round the three from `deal` (a phone seats about half of them); the
       seat's pan under the skin his hips carry, facing the front of the bus (its −x) */
    function seatPeople(g, night, deal) {
      const seats = g.userData.seats || [];
      const use = LOW ? seats.filter((s, i) => i % 2 === 0) : seats;
      use.forEach((s, i) => {
        sitterStill(PASSENGERS[(i + deal) % PASSENGERS.length]).then(st => {
          if (!alive || !st) return;
          const p = new THREE.Group(); p.userData.stay = 1; p.position.set(s.x, s.y - st.seatDy - 0.012, s.z); p.rotation.y = -Math.PI / 2;
          for (const part of st.parts) { const m = new THREE.Mesh(part.geo, night ? part.night : part.day); m.castShadow = false; m.receiveShadow = false; p.add(m); }
          g.add(p);
        });
      });
    }
    /* v21.18 · the corridor's diners (shopRow listed them before the stills were defined): each on its stool's top,
       by the skin his hips carry, as a passenger sits */
    let dinersSeated = 0;                            // (v21.19: a function, so the film's podium, built further down, seats its own)
    function seatDiners() {
      for (; dinersSeated < SHOP_SEATED.length; dinersSeated++) {
        const s = SHOP_SEATED[dinersSeated];
        if (LOW && !s.low) continue;
        const spec = s.who === 'sitwoman' ? { key: 'sitwoman', height: 1.2, idle: WIFE_SIT } : PASSENGERS[2];
        sitterStill(spec).then(st => {
          if (!alive || !st) return;
          const p = new THREE.Group(); p.userData.stay = 1; p.position.set(s.x, s.y - st.seatDy - 0.012, s.z); p.rotation.y = s.ry;
          for (const part of st.parts) { const m = new THREE.Mesh(part.geo, part.day); m.castShadow = false; m.receiveShadow = false; p.add(m); }
          s.parent.add(p);
        });
      }
    }
    seatDiners();
    function makeBus(parent, day, mine) {
      const g = makeCityBus(THREE, cnv, tex, day); g.visible = false; parent.add(g);
      if (mine) g.userData.seats = g.userData.seats.filter(s => !mine(s));     // (v21.19: his own seat stays his)
      seatPeople(g, !day, day ? 0 : 1);
      if (!day) {
        for (const s of [-1, 1]) {
          const hl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), addGlow(glowWarm, 0.95)); hl.position.set(-6.17, 0.78, s * 0.92); hl.rotation.y = -Math.PI / 2; g.add(hl);
          const tl = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), addGlow(glowRed, 0.9)); tl.position.set(6.13, 1.05, s * 1.1); tl.rotation.y = Math.PI / 2; g.add(tl);
        }
        const beam = new THREE.Mesh(new THREE.PlaneGeometry(7, 4), addGlow(glowWarm, 0.35)); beam.rotation.x = -Math.PI / 2; beam.position.set(-9.0, 0.02, 0); g.add(beam);
        const spill = new THREE.Mesh(new THREE.PlaneGeometry(12, 4.2), addGlow(glowWarm, 0.16)); spill.rotation.x = -Math.PI / 2; spill.position.set(0.25, 0.02, 0); g.add(spill);
      }
      return g;
    }
    /* v21.2: a TOUR COACH at rest at Golden Mile Complex's kerb (where the coaches to Hat Yai leave from). v21.14:
       makeTourCoach below builds it; turned to face east, the way the near lane runs, so its door is on the kerb */
    function makeCoach(parent, x, z) {
      const g = makeTourCoach(THREE, cnv, tex); g.position.set(x, 0, z); g.rotation.y = Math.PI; parent.add(g);
      seatPeople(g, false, 2);
      return g;
    }
    const busG = makeBus(shrG, false);
    function busK(k) {
      busG.visible = k > 0 && k < 1;
      busG.position.set(BUS.x0 + (BUS.x1 - BUS.x0) * k, 0, BUS.z);
    }
    /* v21.17 · THE LORONG'S BUSES (Chad: "For the taoist medium shop's road outside, you can have buses pass by with
       more frequency with its own bus sound effects. So that the player sees more activity outside. Currently i think
       the bus only appears after some options cutscenes, and there is no guarantee that the user will see it."). The
       night bus above is ending C's alone, driven by that scene's timeline. In play at the shrine a second one goes by
       now (busTick, below the frame): every 20–34 s from its own seeded stream, the two lanes in turn — the near lane
       east, its doors on our kerb, the far lane west — and the ARRIVAL begins on it: the black lifts on the bus that
       brought him, stopped across the road at the stop, its doors shutting; it pulls away and the view goes with it,
       and on round to the shrine's door (the sighting nobody can miss). A clone of the night bus — its geometry, its
       materials, its lamps, no second set of canvases — with its own passengers seated after the clone (a clone
       carries the seats, not the people). Its engine is a LOOP the frame steers by where the bus is: louder as it
       nears, quieter the deeper he stands in the room, panned to its bearing on his screen (a bed's third value) */
    const passG = busG.clone(); passG.visible = false; shrG.add(passG);
    seatPeople(passG, true, 2);
    const BUS_STOP = { x: -14.0, z: 13.6 };                // across the road, against the far kerb (15.06): the bus that brought him
    /* the stop: a pole on the far verge by its front door (local −5.2 of the bus's middle), the board on it */
    { const pm = new THREE.MeshStandardMaterial({ color: 0x8a9096, roughness: 0.5, metalness: 0.4 });
      const bm = new THREE.MeshBasicMaterial({ map: tex(makeStopBoard(THREE, cnv, '80339', 'Aft Lor 5', [['2', '13'], ['21', '67']])), color: 0x6a6a62, fog: true });
      owned.push({ dispose: () => pm.dispose() }, { dispose: () => bm.dispose() });
      const px = BUS_STOP.x - 5.2, pz = 15.42;
      cyl(0.035, 0.035, 2.75, px, 1.375 + 0.1, pz, pm, 8, shrG).castShadow = false;
      for (const s of [1, -1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.68), bm); b.position.set(px + s * 0.026, 2.2, pz); b.rotation.y = s * Math.PI / 2; shrG.add(b); }
      box(0.05, 0.7, 0.44, px, 2.2, pz, pm, shrG, false); }
    // the cup of talisman water (built for the hands' pass: it rides his right arm in scene A)
    const cupProp = new THREE.Group(); cupProp.visible = false;
    /* (the body is an open-ended cylinder, and seen from above — at his lips — its inside is the BACK face: drawn
       one-sided, the cup was a navy hoop with the table showing through its wall. Both sides now — the v21.1 review) */
    { const por = new THREE.MeshStandardMaterial({ color: 0xf2eee6, roughness: 0.28, side: THREE.DoubleSide }), rim = new THREE.MeshStandardMaterial({ color: 0x2a4a8a, roughness: 0.4 }),
            wat = new THREE.MeshStandardMaterial({ map: tex(makeAshWater(THREE, cnv)), roughness: 0.15 });
      for (const m of [por, rim, wat]) owned.push({ dispose: () => m.dispose() });
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.028, 0.058, 18, 1, true), por); c.position.y = 0.029; cupProp.add(c);
      const b = new THREE.Mesh(new THREE.CircleGeometry(0.028, 16), por); b.rotation.x = -Math.PI / 2; cupProp.add(b);
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.0025, 6, 24), rim); r.rotation.x = Math.PI / 2; r.position.y = 0.058; cupProp.add(r);
      const w = new THREE.Mesh(new THREE.CircleGeometry(0.035, 18), wat); w.rotation.x = -Math.PI / 2; w.position.y = 0.046; cupProp.add(w);
      cupProp.traverse(o => { if (o.geometry) owned.push({ dispose: () => o.geometry.dispose() }); }); }
    /* (v21.30: the Luang Phu Tim that hung from his fingertip under the lantern in D is gone with that shot — Chad: "the
       amulet has nothing to do with the trance"; D looks at his own hand there now, ownHand) */
    shrLife.gust = 0;

    /* v21.30 · THE TALISMANS THE ENDINGS GIVE (docs/V21.30-PLAN.md §4: "no practice and no practitioner is ever the
       villain" — in all four endings the medium is kind, and three of them offer the young man a talisman). The medium
       takes one off the stack on his table, holds it up as he speaks and lays it at the table's near edge for him (B:
       refused and left lying there; C, D: taken); the assistant's lies ready at the near edge of his desk (A). Each is a
       yellow fu on its own plane in World B; the one in his hand is drawn in the hands' pass (talHeld), pinched at its top
       edge and hanging from his fingertip. talTick moves the world one on wall time toward
       where its mode puts it, so the mode is the whole state: a scene's steps set it, and every scene's first frame
       sets 'off' (a skip and a replay find it where they should). */
    const talMat = new THREE.MeshStandardMaterial({ map: tex(makeTalisman(THREE, cnv, 7)), roughness: 0.85, side: THREE.DoubleSide });
    const talGeo = new THREE.PlaneGeometry(0.11, 0.3);
    owned.push({ dispose: () => { talMat.dispose(); talGeo.dispose(); } });
    const talOut = new THREE.Mesh(talGeo, talMat); talOut.visible = false; talOut.castShadow = false; shrG.add(talOut);
    const talAsst = new THREE.Mesh(talGeo, talMat); talAsst.visible = false; talAsst.castShadow = false;
    talAsst.position.set(ASD.x - 0.3, 0.737, ASD.z + 0.04); talAsst.rotation.set(-Math.PI / 2, 0, -Math.PI / 2 + 0.12); shrG.add(talAsst);   // (its top away from him, +x: he reads it from the room side)
    const TAL_STACK = new THREE.Vector3(MTB.x - 0.5, MTB.top + 0.033, MTB.z - 0.05);
    const TAL_EDGE = new THREE.Vector3(MTB.x - 0.06, MTB.top + 0.004, MTB.z + MTB.d / 2 - 0.1);
    const TAL_FLAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0.06));
    const talHeld = new THREE.Group(); talHeld.visible = false;
    { const m = new THREE.Mesh(talGeo, talMat); m.scale.setScalar(0.75); m.position.y = -0.112; m.castShadow = false; talHeld.add(m); }   // (its top edge on the group's origin: pinched there)
    let talMode = 'off', talK = 1;
    const talFrom = { p: new THREE.Vector3(), q: new THREE.Quaternion() };
    const _tlP = new THREE.Vector3(), _tlQ = new THREE.Quaternion(), _tlC = new THREE.Vector3(), _tlM = new THREE.Matrix4(), _tlU = new THREE.Vector3(0, 1, 0);
    function talSet(mode) {
      if (mode === talMode) return;
      talFrom.p.copy(talOut.position); talFrom.q.copy(talOut.quaternion);
      if (talMode === 'off' || talMode === 'taken') { talFrom.p.copy(TAL_STACK); talFrom.q.copy(TAL_FLAT); }
      talMode = mode; talK = 0;
      talOut.visible = mode === 'stack' || mode === 'hand' || mode === 'edge';
    }
    /* where the mode puts it, in shrG's frame: on the stack; up in the medium's right hand (its foot at his palm, facing
       the young man); flat at the table's near edge, its top toward the medium */
    function talTarget(p, q) {
      if (talMode === 'hand' && medium.handR) {
        medium.handR.localToWorld(_tlP.copy(palmOf(medium, medium.handR)));
        _tlP.y += 0.1;
        camera.getWorldPosition(_tlC);
        _tlM.lookAt(_tlC, _tlP, _tlU);                 // (+z toward the lens: the drawn face to him)
        q.setFromRotationMatrix(_tlM);
        shrG.worldToLocal(p.copy(_tlP));
        return;
      }
      if (talMode === 'edge') { p.copy(TAL_EDGE); q.copy(TAL_FLAT); return; }
      p.copy(TAL_STACK); q.copy(TAL_FLAT);
    }
    function talTick(wdt) {
      if (!talOut.visible) return;
      talK = Math.min(1, talK + wdt / (talMode === 'hand' ? 0.45 : 0.6));
      talTarget(_tlP, _tlQ);
      const k = smooth(talK);
      talOut.position.lerpVectors(talFrom.p, _tlP, k);
      talOut.quaternion.slerpQuaternions(talFrom.q, _tlQ, k);
    }
    /* v21.30: the sword and the bell SET DOWN (B, C, D: he sits to talk with the young man) — carried from his hands to
       their places on the table over 0.8 s of wall time; medStand(false) puts them back in one frame, which is right
       for a reset and a resume and wrong in front of the lens */
    let toolsFly = null;
    function medSitDown(secs = 0.8) {
      const r = medium; if (!r.acts) return;
      const items = [];
      for (const g of [swordG, bellG]) {
        if (!g || !toolHome.has(g)) continue;
        const H = toolHome.get(g);
        if (g.parent !== H.parent) H.parent.attach(g);
        items.push({ g, p0: g.position.clone(), q0: g.quaternion.clone(), s0: g.scale.x, H, qH: new THREE.Quaternion().setFromEuler(H.rot) });
      }
      toolsFly = { t: 0, secs, items };
      medStanding = false; r.standTo = 0; medPose(MED_SIT, 0.5);
    }
    function toolsFlyTick(wdt) {
      const T = toolsFly; if (!T) return;
      T.t = Math.min(1, T.t + wdt / T.secs);
      const k = smooth(T.t);
      for (const it of T.items) {
        it.g.position.lerpVectors(it.p0, it.H.pos, k);
        it.g.quaternion.slerpQuaternions(it.q0, it.qH, k);
        it.g.scale.setScalar(it.s0 + (1 - it.s0) * k);
      }
      if (T.t >= 1) toolsFly = null;
    }
    /* v21.30 · THE NEXT MORNING (ending C): the shop put back as an ordinary morning — the owner at his counter, the
       staff man at his, nobody at the altar (the monk and the celebration's four gone home), the candles out, the radio
       off (the ending's own music is what plays), the LP Tim's stand empty (it is round his neck), the shop's light, the
       clock at a quarter past ten. The beds follow the camera into World A by themselves (inShrine). A Retry or a replay
       (castHome) puts every one of them back. */
    function shopMorning() {
      castHome(); worldB(false);
      for (const r of [girl, manW, auntie, youth]) r.group.visible = false;
      if (monk.group) monk.group.visible = false;
      flames.forEach(f => { f.visible = false; }); flamesOn = false;
      radioOn = false; radioLed.visible = false;
      lpAmulet.visible = false; lpHalo.visible = false;
      if (ownerStool) { ownerStool.rotation.z = 0; ownerStool.position.y = 0; }
      girlPhone.visible = false; danceTo = 0; danceHalt = false; filmG.visible = false; if (ctx.kit && ctx.kit.far) ctx.kit.far(0);
      clockTo(10, 15);
      if (kit) kit.daylight(null, 0);
    }

