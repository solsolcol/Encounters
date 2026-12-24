    /* ------------------------------------------------ THE THREE (CP1's scans)
       ONE parse each; a LOD per place — the near level only for a figure close to the lens (KID_LOD), the far one
       wearing the near one's material over the same vertices. Each file is baked base-down on y 0, height 1.0,
       facing +z (CP1), so a place is a position, a turn and a height in metres. */
    const kidLive = KIDS.map(K => ({ K, altar: null, counter: null, ready: false }));
    const KID_SHADOW_GEO = new THREE.PlaneGeometry(1, 1);
    let kidShadowMat = null;
    /* hold the counter copy of child `i` on one level (null hands it back to the distance) */
    function kidForce(i, lvl) {
      const g = kidLive[i] && kidLive[i].counter, lod = g && g.children[0]; if (!lod || !lod.isLOD) return;
      if (lvl == null) { lod.autoUpdate = true; return; }
      lod.autoUpdate = false;
      const n = Math.min(lvl, lod.levels.length - 1); lod.levels.forEach((L, j) => { L.object.visible = j === n; });
    }
    /* (CP13, the geometry lens: `noNear` — a copy no shot ever holds in macro: the temple tray's red and shy ones, beside
       the little one's close-up; `distAt` — the counter's, 1.10–1.17 m from him, where the far level was 361k triangles
       for three figures 140 px tall: the lightest from 0.9, the lean's close look still finds the far and near ones) */
    function kidLOD(src, h, o = {}) {
      const lod = new THREE.LOD();
      const far = src.far.clone();
      const wf = new THREE.Group(); wf.add(far);
      if (o.noNear) lod.addLevel(wf, 0);
      else { const wn = new THREE.Group(); wn.add(src.near.clone()); lod.addLevel(wn, 0); lod.addLevel(wf, KID_LOD); }
      if (src.dist) { const wd = new THREE.Group(); wd.add(src.dist.clone()); lod.addLevel(wd, o.distAt || KID_DIST); }
      const g = new THREE.Group(); g.add(lod); g.scale.setScalar(h);
      /* a soft contact shadow under the base (CP13, the counter's vision review: the three cast no shadow — castShadow is
         off on their scans — and in film K's macro the shy one's base hung over the cloth like a disc); 1 mm under the
         base, whatever it stands on */
      if (src.foot) {
        if (!kidShadowMat) { const t = makeSoftDot('rgba(0,0,0,0.6)', 'rgba(0,0,0,0)'); madeTex.push(t); kidShadowMat = B({ map: t, transparent: true, depthWrite: false }); }
        const sh = new THREE.Mesh(KID_SHADOW_GEO, kidShadowMat); sh.rotation.x = -Math.PI / 2; sh.position.y = -0.001 / h;
        sh.scale.setScalar(src.foot); sh.renderOrder = 1; g.add(sh);
      }
      return g;
    }
    for (const L of kidLive) {
      const K = L.K;
      parseOnce(K.asset).then(({ scene: sc }) => {
        if (!alive) return;
        const near = sc.getObjectByName(K.asset + '_near'), far = sc.getObjectByName(K.asset + '_far'), dist = sc.getObjectByName(K.asset + '_dist');
        if (!near || !far) throw new Error(`${K.asset}: no ${K.asset}_near / ${K.asset}_far node`);
        for (const o of [far, dist]) if (o) o.traverse(m => { if (m.isMesh) m.material = near.material; });
        for (const o of [near, far, dist]) if (o) o.traverse(m => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } });
        /* the base's reach, in the file's own units (base-down, height 1.0): its shadow a little wider than the widest of it */
        const fb = new THREE.Box3().setFromObject(far), fs = fb.getSize(new THREE.Vector3());
        const src = { near, far, dist, foot: Math.max(fs.x, fs.z) * 1.15 };
        L.farSrc = far;                                        // (his double is a copy of this level, CP7)
        // on the riser under the window, facing into the room (−x): a model at ry θ faces (sin θ, 0, cos θ)
        L.altar = kidLOD(src, K.h);
        L.altar.position.set(RISER.x, KID_BASE, ALTAR_Z[K.slot]);
        L.altar.rotation.y = -Math.PI / 2;
        worldR.add(L.altar);
        // and on the red cloth on the owner's glass, facing him (−x as well) — SET DOWN there as the owner opens the cloth
        L.counter = kidLOD(src, K.h, { distAt: 0.9 });
        L.counter.position.set(CNT.x, CNT.y + 0.003, CNT_Z[K.slot]);
        L.counter.rotation.y = -Math.PI / 2;
        worldS.add(L.counter);
        // and on the tray before the monk in World M's hall (film M), facing him (+x)
        L.night = kidLOD(src, K.h, K.slot < 2 ? { noNear: true } : {});
        L.night.position.set(nightSet.tray.x, nightSet.tray.y, nightSet.tray.z + (K.slot - 1) * 0.12);
        L.night.rotation.y = Math.PI / 2;
        nightSet.g.add(L.night);
        const st = cntLive.kidSet[K.slot] || (cntLive.kidSet[K.slot] = mkSet(null));
        st.obj = L.counter; st.y0 = L.counter.position.y; st.s0 = K.h; setDraw(st);
        L.ready = true;
        /* and its double, built now and hung hidden in the room (CP13, the geometry lens: built on the possession's first
           frame, its two shader programs compiled on screen as it rose) — the entry curtain's warm compiles it */
        doubleOf(kidLive.indexOf(L));
      }).catch(e => { console.warn('e3c5: ' + K.asset + ' could not be placed — ' + (e && e.message)); if (ctx.loadFail) ctx.loadFail(K.asset, e); });
    }

