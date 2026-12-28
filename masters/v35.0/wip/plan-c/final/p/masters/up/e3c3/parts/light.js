    /* ---- the light fittings: two tubes, a fan, the coils turning under the
       beams, two lanterns inside the door */
    for (const x of [-1.6, 1.6]) { box(0.06, 0.05, 1.3, x, SB.H - 0.03, -4.0, matSteel, shrG, false); box(0.04, 0.04, 1.22, x, SB.H - 0.07, -4.0, matTubeB, shrG, false);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.6), addGlow(glowWarm, 0.42)); gl.rotation.x = Math.PI / 2; gl.position.set(x, SB.H - 0.012, -4.0); shrG.add(gl); }
    { const pivot = new THREE.Group(); pivot.position.set(0, SB.H - 0.66, -4.6); shrG.add(pivot);
      const g = box(1.2, 0.02, 0.16, 0, 0.3, 0, matWood, pivot, false), g2 = box(0.16, 0.02, 1.2, 0, 0.3, 0, matWood, pivot, false);
      thai('ceilfan', 0, 0, 0, { s: 0.55, cast: false, parent: pivot, hide: [g, g2] });
      shrLife.fans.push(pivot); }
    for (const [x, z] of [[-1.5, -3.2], [1.5, -3.3], [-1.6, -5.9], [1.6, -5.8], [-2.7, -7.7], [2.6, -2.3]]) mkCoil(x, z);
    for (const x of [-2.25, 2.25]) mkLantern(x, 2.95, -0.75, 0.24, false);

    /* the builders World B uses (they add to shrG; every glow is painted) */
    function mkFlame(parent, x, y, z, s = 1) {
      const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.012 * s, 8, 6), matFlame); core.scale.y = 2.2; g.add(core);
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.16 * s, 0.16 * s), addGlow(glowWarm, 0.55)); g.add(glow);
      shrLife.flames.push({ core, glow, ph: shrLife.flames.length * 1.7 });
      return g;
    }
    function mkSmoke(parent, x, y, z, n, h, w) {
      const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
      const puffs = [];
      n = Math.round(n * 1.6);                   // (more of them, thinner: VB-6)
      for (let i = 0; i < n; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), matSmoke.clone()); g.add(p); puffs.push(p); owned.push({ dispose: () => p.material.dispose() }); }
      shrLife.smokes.push({ g, puffs, h, w, sp: 0.16 + hash(x * 7, z * 3) * 0.08, ph: hash(x, z) });
      return g;
    }
    function mkUrn(parent, x, y, z, r, nStubs, nLit, big = false) {
      const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
      const h = r * (big ? 1.0 : 0.8);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.84, h, 18, 1, true), matBronzeD); bowl.position.y = h / 2; g.add(bowl);
      cyl(r * 1.04, r * 1.04, r * 0.06, 0, h, 0, matBronze, 18, g);
      cyl(r * 0.84, r * 0.84, r * 0.05, 0, 0.0, 0, matBronze, 18, g);
      for (const s of [-1, 1]) { const ear = new THREE.Mesh(new THREE.TorusGeometry(r * 0.22, r * 0.05, 6, 12, Math.PI), matBronze); ear.position.set(s * r * 1.02, h * 0.95, 0); ear.rotation.y = Math.PI / 2; g.add(ear); }
      cyl(r * 0.98, r * 0.98, 0.01, 0, h - r * 0.08, 0, matSand, 18, g);
      if (nStubs) {
        const st = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0028, 0.0028, 1, 4), new THREE.MeshStandardMaterial({ color: 0xa83a1c, roughness: 0.8 }), nStubs), m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
        for (let i = 0; i < nStubs; i++) {
          const a = hash(i, r * 9) * Math.PI * 2, rr = Math.sqrt(hash(i, r * 3)) * r * 0.85, len = (big ? 0.05 : 0.02) + hash(i, 7) * (big ? 0.22 : 0.08);
          q.setFromEuler(new THREE.Euler((hash(i, 11) - 0.5) * 0.3, 0, (hash(i, 13) - 0.5) * 0.3));
          m4.compose(new THREE.Vector3(Math.cos(a) * rr, h - r * 0.08 + len / 2, Math.sin(a) * rr), q, new THREE.Vector3(1, len, 1)); st.setMatrixAt(i, m4);
        }
        g.add(st);
      }
      const lit = [];
      for (let i = 0; i < nLit; i++) {
        const sx = (i - (nLit - 1) / 2) * r * 0.22, L = big ? 0.36 : 0.16;
        const s = cyl(0.003, 0.003, L, sx, h + L / 2 - r * 0.08, 0.0, new THREE.MeshStandardMaterial({ color: 0xc0301c, roughness: 0.7 }), 4, g);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 4), matEmber); tip.position.set(sx, h + L - r * 0.08, 0); g.add(tip);
        lit.push(s, tip);
      }
      mkSmoke(g, 0, h + (big ? 0.34 : 0.15), 0, big ? 7 : 4, big ? 1.1 : 0.5, big ? 0.22 : 0.1);
      g.userData.lit = lit;
      return g;
    }
    function mkFruit(parent, x, y, z) {
      const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
      cyl(0.13, 0.1, 0.02, 0, 0.01, 0, matGold, 16, g);
      const om = new THREE.MeshStandardMaterial({ color: 0xf08a1a, roughness: 0.55 });
      for (let i = 0; i < 5; i++) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), om); o.position.set(i < 4 ? Math.cos(i * 1.57) * 0.05 : 0, i < 4 ? 0.06 : 0.12, i < 4 ? Math.sin(i * 1.57) * 0.05 : 0); g.add(o); }
      owned.push({ dispose: () => om.dispose() });
    }
    /* a red paper lantern, lit from within (unlit material: it is the light) — its two shared materials are declared
       at the top of build(): the street's lanterns are made before this point, and a `let` here was still in its
       dead zone when they asked for it (the v21.1 deploy threw on boot) */
    function mkLantern(x, y, z, r, outside) {
      const g = new THREE.Group(); g.position.set(x, y, z); shrG.add(g);
      /* (one skin for all of them, and rounder: ending B holds a close-up on one — VB-9) */
      if (!lanternSkinMat) lanternSkinMat = new THREE.MeshBasicMaterial({ map: tex(makeLanternSkin(THREE, cnv)), fog: true });
      const skin = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 24), lanternSkinMat);
      skin.scale.y = 0.82; g.add(skin);
      for (const s of [-1, 1]) cyl(r * 0.42, r * 0.42, r * 0.14, 0, s * r * 0.82, 0, matGold, 24, g);
      cyl(0.004, 0.004, SB.H - y - r * 0.9, 0, (SB.H - y) / 2 + r * 0.4, 0, matInk, 4, g);
      /* the tassel: a knot, a gold band, and a fringe that flares and is open at its end (it was a solid 8-sided
         rod with a flat dark end) */
      if (!tasselMat) tasselMat = new THREE.MeshStandardMaterial({ color: 0xc81a10, roughness: 0.9, side: THREE.DoubleSide });
      const knot = new THREE.Mesh(new THREE.SphereGeometry(r * 0.09, 12, 8), tasselMat); knot.position.y = -r * 0.9; g.add(knot);
      cyl(r * 0.07, r * 0.07, r * 0.05, 0, -r * 1.0, 0, matGold, 12, g);
      const tas = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.06, r * 0.19, r * 0.8, 24, 1, true), tasselMat); tas.position.y = -r * 1.42; g.add(tas);
      const hl = new THREE.Mesh(new THREE.PlaneGeometry(r * 4.5, r * 4.5), addGlow(glowRed, outside ? 0.5 : 0.38)); g.add(hl);
      shrLife.lanterns.push({ halo: hl, bill: true, sway: g, ph: x * 1.3 + z });
      return g;
    }
    /* an incense coil hung from a beam: a cone of spiral, a red tag, its
       burning end and a thread of smoke */
    function mkCoil(x, z) {
      const top = SB.H - 0.95, pts = [];
      for (let i = 0; i <= 120; i++) { const t = i / 120, a = t * Math.PI * 2 * 6.5, r = 0.02 + 0.19 * t; pts.push(new THREE.Vector3(Math.cos(a) * r, -0.05 - 0.3 * t, Math.sin(a) * r)); }
      const g = new THREE.Group(); g.position.set(x, top, z); shrG.add(g);
      const coil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.0055, 5, false), new THREE.MeshStandardMaterial({ color: 0x6a4a2c, roughness: 0.85 }));
      g.add(coil);
      cyl(0.003, 0.003, SB.H - top, 0, (SB.H - top) / 2, 0, matInk, 4, g);
      for (let k = 0; k < 3; k++) { const a = k * 2.094; const s = cyl(0.0015, 0.0015, 0.36, Math.cos(a) * 0.1, -0.13, Math.sin(a) * 0.1, matInk, 3, g); s.rotation.z = Math.cos(a) * 0.28; s.rotation.x = -Math.sin(a) * 0.28; }
      /* (one tag drawn for every coil: each drew its own 512×1024 sheet, six identical ones — PF-13) */
      if (!coilTagMat) coilTagMat = new THREE.MeshBasicMaterial({ map: tex(makeSignTxt(THREE, cnv, '福', '#c01a10', '#ffd86a', 0.5)), side: THREE.DoubleSide, fog: true });
      plane(0.07, 0.14, coilTagMat, 0, -0.34, 0, 0, g);
      const end = pts[pts.length - 1];
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 4), matEmber); tip.position.copy(end); g.add(tip);
      mkSmoke(g, end.x, end.y + 0.05, end.z, 4, 0.5, 0.1);
      shrLife.coils.push({ g, sp: 0.08 + hash(x, z) * 0.06 });
    }
    function shrineTick(wdt, t) {
      if (!shrPeople.visible) return;
      camera.getWorldQuaternion(_cq);
      for (const f of shrLife.flames) { f.core.scale.y = 2.2 * (1 + Math.sin(t * 11 + f.ph) * 0.16 + Math.sin(t * 23 + f.ph) * 0.07); f.glow.quaternion.copy(_cq); }
      /* the lanterns sway; a gust (the roar; ending D as he names Hanuman) swings them harder and faster, on an accumulated phase so it never jumps */
      const gu = shrLife.gust || 0, gA = 0.018 * (1 + 6 * gu);
      shrLife.swayPh = (shrLife.swayPh || 0) + wdt * (0.9 + 2.4 * gu);
      for (const l of shrLife.lanterns) { if (l.bill) l.halo.quaternion.copy(_cq); if (l.sway) { l.sway.rotation.z = gA * Math.sin(shrLife.swayPh + l.ph); l.sway.rotation.x = 0.5 * gA * gu * Math.sin(shrLife.swayPh * 1.3 + l.ph * 2); } }
      for (const p of shrLife.fans) p.rotation.y += wdt * 2.4;
      for (const c of shrLife.coils) c.g.rotation.y += wdt * c.sp;
      for (const s of shrLife.smokes) {
        for (let i = 0; i < s.puffs.length; i++) {
          const u = ((t * s.sp + i / s.puffs.length + s.ph) % 1), p = s.puffs[i];
          p.position.set(Math.sin(t * 0.7 + i * 1.3) * 0.04 * u, u * s.h, Math.cos(t * 0.5 + i) * 0.03 * u);
          /* WISPS, not orbs: each puff drawn tall and narrow on the screen (it faces the lens), thinner — against the
             medium's black robe the round ones read as grey discs and a glowing ball (VB-6, VC-9) */
          p.quaternion.copy(_cq); p.scale.set(0.03 + u * s.w * 0.5, 0.06 + u * s.w * 1.5, 1);
          p.material.opacity = 0.2 * Math.sin(Math.PI * u);
        }
      }
    }

