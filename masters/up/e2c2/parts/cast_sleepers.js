    /* ------------------------------------------------ THE SLEEPERS (v10.1)
       Chapter 1's deal, exactly: eight beds that are not his, four STATUES
       (`sleeper`, measured and turned by its long axis, head to the pillow)
       and four who BREATHE (`sleepanim`, one parse and three cloneSkinned
       copies, measured ONCE on the shared rest take and turned by the head
       bone), index 3 the bed beside his, every man sunk `SLEEP_SINK` into
       his mattress with a painted contact shadow under him, all of it on the
       bed's own `restOn` list so the bunk model and the sleeper files may
       land in any order. `sleeperRoot` shows only at night. */
    const SLEEP_SINK = 0.085;
    const sleepers = [];
    const sleepBeds = beds.filter(b => !b.his);
    const RIGGED = [1, 3, 5, 6];
    const NEIGHBOUR = 3;
    const SLEEP_TAKE = { 1: 'Sleep_Normally', [NEIGHBOUR]: 'Sleep_Normally', 5: 'Sleep_Normally', 6: 'Cough_While_Sleeping' };
    const SLEEP_RATE = { 1: 0.85, [NEIGHBOUR]: 0.90, 5: 1.00, 6: 0.72 };
    const REST_TAKE = 'Sleep_Normally';
    const sleeperRoot = new THREE.Group(); sleeperRoot.visible = false; pocket.add(sleeperRoot);
    let shadeTex = null;
    function sleepShade(parent, obj, bed) {
      if (!shadeTex) {
        shadeTex = paint(128, (cx, S) => { const g = cx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2); g.addColorStop(0, 'rgba(0,0,0,0.85)'); g.addColorStop(0.5, 'rgba(0,0,0,0.42)'); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.fillRect(0, 0, S, S); });
        madeTex.push(shadeTex);
      }
      obj.updateWorldMatrix(true, true);
      const bb = new THREE.Box3(); let skinned = false; const vv = new THREE.Vector3();
      obj.traverse(o => { if (!o.isSkinnedMesh) return; skinned = true; const pa = o.geometry.attributes.position; for (let k = 0; k < pa.count; k += 7) { o.getVertexPosition(k, vv); vv.applyMatrix4(o.matrixWorld); bb.expandByPoint(vv); } });
      if (!skinned) bb.setFromObject(obj);
      bb.min.z -= PK.z; bb.max.z -= PK.z; bb.min.x -= PK.x; bb.max.x -= PK.x;   // into the pocket's frame
      const w = Math.max(0.5, bb.max.x - bb.min.x) * 1.06, d = Math.max(0.4, bb.max.z - bb.min.z) * 1.30;
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: shadeTex, transparent: true, opacity: 0.62, depthWrite: false, fog: false }));
      sh.rotation.x = -Math.PI / 2; sh.position.set((bb.min.x + bb.max.x) / 2, 0, (bb.min.z + bb.max.z) / 2); sh.renderOrder = 2;
      parent.add(sh); restOnDeck(bed, sh, 0.004); return sh;
    }
    const nfTraverse = (root) => root.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false; for (const mm of (Array.isArray(o.material) ? o.material : [o.material])) mm.fog = false; } });
    assetBytes('sleeper').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const src = gltf.scene; nfTraverse(src); src.updateMatrixWorld(true);
      const bx = new THREE.Box3().setFromObject(src), size = bx.getSize(new THREE.Vector3());
      const long = size.z >= size.x ? 'z' : 'x';
      const len = Math.max(size.x, size.z), sc = Math.min(1, (BED.len - 0.25) / len);
      sleepBeds.forEach((b, i) => {
        if (i >= 8 || RIGGED.includes(i)) return;
        const m = src.clone(); m.scale.setScalar(sc);
        m.rotation.y = long === 'z' ? -b.head * Math.PI / 2 : (b.head > 0 ? Math.PI : 0);
        m.position.set(b.x, 0, b.z); sleeperRoot.add(m);
        restOnDeck(b, m, -bx.min.y * sc - SLEEP_SINK);
        sleepShade(sleeperRoot, m, b);
        sleepers.push({ bed: b, obj: m });
      });
      redoShadows();
    }, (err) => console.warn('sleeper failed to load', err))).catch(err => console.warn('sleeper failed to load', err));
    const sleepRigs = [];
    for (const i of RIGGED) {
      const b = sleepBeds[i]; if (!b) continue;
      const g = new THREE.Group(); g.position.set(b.x, 0, b.z); g.rotation.y = (b.head < 0 ? Math.PI : 0); sleeperRoot.add(g);
      restOnDeck(b, g, -SLEEP_SINK);
      sleepRigs.push({ bed: b, group: g, mixer: null, acts: null, ready: false, take: SLEEP_TAKE[i] || REST_TAKE, rate: SLEEP_RATE[i] || 0.85, idx: i });
    }
    assetBytes('sleepanim').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const copies = sleepRigs.map((_, n) => n === 0 ? gltf.scene : cloneSkinned(gltf.scene));   // EVERY copy before ANY is touched
      const v = new THREE.Vector3();
      const skinBox = (m, g) => { m.updateMatrixWorld(true); g.updateMatrixWorld(true); const bb = new THREE.Box3(); m.traverse(o => { if (o.isSkinnedMesh) { const p = o.geometry.attributes.position; for (let k = 0; k < p.count; k += 7) { o.getVertexPosition(k, v); v.applyMatrix4(o.matrixWorld); g.worldToLocal(v); bb.expandByPoint(v); } } }); return bb; };
      copies.forEach((m, n) => {
        const rig = sleepRigs[n]; nfTraverse(m); wideBounds(m, 'sleepanim'); rig.group.add(m); m.rotation.y = 0;
        if (!gltf.animations.length) return;
        rig.mixer = new THREE.AnimationMixer(m); rig.acts = {};
        for (const clip of gltf.animations) rig.acts[clip.name] = rig.mixer.clipAction(clip);
        (rig.acts[REST_TAKE] || Object.values(rig.acts)[0]).play(); rig.mixer.update(0.2);   // the bind pose is a T-pose STANDING UP: measure on a take
      });
      const g0 = sleepRigs[0].group, m0 = copies[0];
      const boxA = skinBox(m0, g0), sizeA = boxA.getSize(new THREE.Vector3());
      const SC = (BED.len - 0.3) / Math.max(sizeA.x, sizeA.z, 0.01);
      m0.scale.setScalar(SC);
      const boxB = skinBox(m0, g0), cB = boxB.getCenter(new THREE.Vector3()), sizeB = boxB.getSize(new THREE.Vector3());
      let headBone = null; m0.traverse(o => { if (!headBone && HEAD_RE.test(o.name)) headBone = o; });
      const hp = new THREE.Vector3();
      if (headBone) { headBone.getWorldPosition(hp); g0.worldToLocal(hp); } else { hp.copy(cB); hp.z -= 1; }
      const alongX = sizeB.x >= sizeB.z;
      const sign = Math.sign((alongX ? hp.x - cB.x : hp.z - cB.z)) || 1;
      const TURN = alongX ? (sign > 0 ? 0 : Math.PI) : (sign > 0 ? Math.PI / 2 : -Math.PI / 2);
      sleepRigs.forEach((rig, n) => {
        const g = rig.group, b = rig.bed, m = copies[n];
        m.scale.setScalar(SC); m.rotation.y = TURN;
        if (rig.acts) {
          const take = rig.acts[rig.take] || rig.acts[REST_TAKE] || Object.values(rig.acts)[0];
          for (const k in rig.acts) if (rig.acts[k] !== take) rig.acts[k].stop();
          take.reset(); take.setEffectiveTimeScale(rig.rate); take.play(); rig.mixer.update(0.2 + n * 0.7);
        }
        const boxC = skinBox(m, g), cC = boxC.getCenter(new THREE.Vector3());
        m.position.x -= cC.x; m.position.z -= cC.z; m.position.y -= boxC.min.y;
        sleepShade(sleeperRoot, m, b);
        rig.ready = true; sleepers.push({ bed: b, obj: m, rig });
      });
      redoShadows();
    }, (err) => console.warn('sleepanim failed to load', err))).catch(err => console.warn('sleepanim failed to load', err));

