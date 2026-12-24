    /* ------------------------------------------------- OUTSIDE (v10.1) ---
       Chad: "should maybe show the parade square the same way it was built
       in ep 2 chp 1. The outside should have trees too." Past the +z parapet
       is THE PARADE SQUARE to chapter 1's recipe — tarmac, the bays as real
       geometry (v8.9's law: a 10 cm stripe on a tarmac tile is two texels),
       the far block with its bands and windows and stair tower, the flag
       stand with the drawn Singapore flag and its two unit flags, six
       street lights — turned so it lies along z from the hall. Past the −z
       parapet is the walkway, a grass verge and the BUNK BLOCKS: three
       storeys of balconies, the one the chapter's bunk is in. Everything
       out here is beyond the bounds, so none of it needs a blocker. */
    const nfm = (o) => new THREE.MeshStandardMaterial(Object.assign({}, o));
    const SQ = { z0: H.z + 1.6, z1: 52, w: 60 };
    {
      const walk = new THREE.Mesh(new THREE.PlaneGeometry(H.x * 2 + 8, 3.0), new THREE.MeshStandardMaterial({ map: terrazzo, color: 0xb8b4a8, roughness: 0.7 }));
      walk.rotation.x = -Math.PI / 2; walk.position.set(0, -0.005, H.z + 1.5); walk.receiveShadow = true; world.add(walk);
      const gr = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), matGrass);
      gr.rotation.x = -Math.PI / 2; gr.position.set(0, -0.06, 20); gr.receiveShadow = true; world.add(gr);
      const sq = new THREE.Mesh(new THREE.PlaneGeometry(SQ.w, SQ.z1 - SQ.z0), matTarmac);
      sq.rotation.x = -Math.PI / 2; sq.position.set(0, -0.02, (SQ.z0 + SQ.z1) / 2); sq.receiveShadow = true; world.add(sq);
      // the bays: two rows back to back, one InstancedMesh, from z 20 on
      {
        const BAY_W = 2.5, BAY_D = 5.0, Z0 = 20, XN = 25;
        const divs = [];
        for (const zc of [Z0 + BAY_D / 2, Z0 + BAY_D * 1.5]) for (let x = -XN; x <= XN + 0.01; x += BAY_W) divs.push({ x, z: zc, w: 0.10, d: BAY_D });
        divs.push({ x: 0, z: Z0 + BAY_D, w: XN * 2, d: 0.10 });
        const bays = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), nfm({ color: 0x8e8f88, roughness: 0.95 }), divs.length);
        const mtx = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
        divs.forEach((d, i) => { mtx.compose(new THREE.Vector3(d.x, -0.011, d.z), q, new THREE.Vector3(d.w, d.d, 1)); bays.setMatrixAt(i, mtx); });
        bays.instanceMatrix.needsUpdate = true; bays.computeBoundingSphere(); world.add(bays);
      }
      // the far block the square ends on, 46 m wide, three storeys, a stair tower
      const bw = 46, bh = 11, bd = 10, bz = 46;
      const far = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), matBlock); far.position.set(0, bh / 2, bz); far.receiveShadow = true; world.add(far);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.7, 0.5, bd + 0.7), nfm({ color: 0x8a9a7c, roughness: 0.9 })); cap.position.set(0, bh + 0.25, bz); world.add(cap);
      const tower = new THREE.Mesh(new THREE.BoxGeometry(9, bh + 3.2, bd + 0.6), matBlock); tower.position.set(-8, (bh + 3.2) / 2, bz); world.add(tower);
      const matBand = nfm({ color: 0xd79a52, roughness: 0.9 }), matPane = nfm({ color: 0x2a3a44, roughness: 0.35, metalness: 0.3 });
      for (let f = 0; f < 3; f++) {
        const y = 2.4 + f * 3.3;
        const bnd = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.4, 0.3, 0.35), matBand); bnd.position.set(0, y + 1.5, bz - bd / 2 - 0.05); world.add(bnd);
        for (let i = 0; i < 13; i++) { const w = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.3, 0.22), matPane); w.position.set(-bw / 2 + 2.4 + i * 3.5, y, bz - bd / 2 - 0.08); world.add(w); }
      }
      const crest = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 0.2), nfm({ color: 0xb03a34, roughness: 0.8 })); crest.position.set(-8, bh - 1.2, bz - bd / 2 - 0.16); world.add(crest);
    }
    /* THE FLAG STAND (v9.3/v9.4's recipe, turned): a stepped plinth in front
       of the block, the Singapore flag drawn, two unit flags flanking it,
       every flag waving by its own vertices. */
    const sqFlags = [], sqLampMats = [], sqPools = [];
    {
      const SG_RED = '#ee2536';
      const flagTex = (fn) => { const t = paint(256, fn, null); madeTex.push(t); return t; };
      const sgFlag = flagTex((cx, S) => {
        const W = S, Hh = S * 2 / 3, y0 = (S - Hh) / 2;
        cx.fillStyle = '#0b0b0b'; cx.fillRect(0, 0, S, S);
        cx.fillStyle = '#ffffff'; cx.fillRect(0, y0, W, Hh);
        cx.fillStyle = SG_RED;   cx.fillRect(0, y0, W, Hh / 2);
        const cy = y0 + Hh / 4, k = W / 384;
        cx.fillStyle = '#ffffff'; cx.beginPath(); cx.arc(62 * k, cy, 42 * k, 0, Math.PI * 2); cx.fill();
        cx.fillStyle = SG_RED;    cx.beginPath(); cx.arc(80 * k, cy, 35 * k, 0, Math.PI * 2); cx.fill();
        cx.fillStyle = '#ffffff';
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + i * Math.PI * 2 / 5, sx = 110 * k + Math.cos(a) * 22 * k, sy = cy + Math.sin(a) * 22 * k;
          cx.beginPath();
          for (let j = 0; j < 10; j++) { const r = (j % 2 ? 4.6 : 10.5) * k, t = -Math.PI / 2 + j * Math.PI / 5; const px = sx + Math.cos(t) * r, py = sy + Math.sin(t) * r; j ? cx.lineTo(px, py) : cx.moveTo(px, py); }
          cx.closePath(); cx.fill();
        }
      });
      const unitFlag = (field) => flagTex((cx, S) => {
        const Hh = S * 2 / 3, y0 = (S - Hh) / 2;
        cx.fillStyle = '#0b0b0b'; cx.fillRect(0, 0, S, S);
        cx.fillStyle = field; cx.fillRect(0, y0, S, Hh);
        cx.fillStyle = '#c8a23c'; cx.fillRect(S - S * 0.055, y0, S * 0.055, Hh);
      });
      const matPoleF = nfm({ color: 0xe8e8e2, roughness: 0.5, metalness: 0.2 });
      const matFinial = nfm({ color: 0xc8a23c, roughness: 0.4, metalness: 0.7 });
      const matIsland = nfm({ color: 0xbdbcb2, roughness: 0.95 });
      const PLINTH = { x: 0, z: 38.5, step: 0.19, top: 0.34 };
      const kerb = new THREE.Mesh(new THREE.BoxGeometry(6.2, PLINTH.step, 3.5), matIsland); kerb.position.set(PLINTH.x, PLINTH.step / 2, PLINTH.z); world.add(kerb);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(5.0, PLINTH.top - PLINTH.step, 2.5), nfm({ color: 0xc9c8bd, roughness: 0.9 })); deck.position.set(PLINTH.x, (PLINTH.step + PLINTH.top) / 2, PLINTH.z); world.add(deck);
      const POLES = [{ x: -1.35, h: 8.6, fw: 2.45, tex: null }, { x: 0, h: 9.4, fw: 2.70, tex: sgFlag }, { x: 1.35, h: 8.6, fw: 2.45, tex: null }];
      POLES.forEach((P, pi) => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.082, P.h, 8), matPoleF); pole.position.set(P.x, PLINTH.top + P.h / 2, PLINTH.z); world.add(pole);
        const fin = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 6), matFinial); fin.position.set(P.x, PLINTH.top + P.h + 0.09, PLINTH.z); world.add(fin);
        /* v10.2 (Chad): only the Singapore flag flies — the two flanking
           poles keep their finials and stand bare, the same in both squares */
        if (pi !== 1) return;
        const fh = P.fw * 2 / 3;
        const geo = new THREE.PlaneGeometry(P.fw, fh, 14, 4); geo.translate(P.fw / 2, 0, 0);
        const fm = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: P.tex, roughness: 0.85, side: THREE.DoubleSide, emissive: new THREE.Color(0xffffff), emissiveMap: P.tex, emissiveIntensity: 0.25 }));
        fm.position.set(P.x, PLINTH.top + P.h - 0.28 - fh / 2, PLINTH.z);
        fm.rotation.y = 0;                                // its face across the square, toward the hall
        fm.userData.moves = true;
        world.add(fm);
        sqFlags.push({ mesh: fm, w: P.fw, base: geo.attributes.position.array.slice(), ph: pi * 1.7 });
      });
      // the street lights: two rows of three, heads over the square (dark by day; their pools painted faint)
      const matLampPole = nfm({ color: 0x9aa0a2, roughness: 0.6, metalness: 0.35 });
      for (const lx of [-12, 12]) {
        const inward = lx > 0 ? -1 : 1;
        for (const lz of [14, 22, 30]) {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.13, 7.0, 8), matLampPole); pole.position.set(lx, 3.5, lz); world.add(pole);
          const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.30, 8), matIsland); base.position.set(lx, 0.15, lz); world.add(base);
          const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 6), matLampPole); arm.position.set(lx + inward * 0.80, 6.92, lz); arm.rotation.z = -Math.PI / 2 + inward * 0.18; world.add(arm);
          const headMat = nfm({ color: 0x8d9294, roughness: 0.5, emissive: new THREE.Color(0xffd089), emissiveIntensity: 0 });
          const head = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.16, 0.34), headMat); head.position.set(lx + inward * 1.58, 6.78, lz); world.add(head);
          sqLampMats.push(headMat);
        }
      }
    }
    /* THE BUNK BLOCKS past the −z side: the storeys of balconies the men
       sleep behind — cream, ochre bands, the balcony rails, a stair tower —
       with a water tank on the roof and a verge in front. */
    {
      const bz = -26, bw = 44, bh = 12.5, bd = 12;
      const blk = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), matBlock); blk.position.set(2, bh / 2, bz); blk.receiveShadow = true; world.add(blk);
      const matBand = nfm({ color: 0xd79a52, roughness: 0.9 }), matRail = nfm({ color: 0x6a7076, roughness: 0.6, metalness: 0.4 });
      for (let f = 0; f < 3; f++) {
        const y = 0.2 + f * 4.0;
        const slab = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.25, 2.4), matBlock); slab.position.set(2, y + 3.9, bz + bd / 2 + 1.2); world.add(slab);
        const rail = new THREE.Mesh(new THREE.BoxGeometry(bw, 1.0, 0.12), matRail); rail.position.set(2, y + 4.5, bz + bd / 2 + 2.35); world.add(rail);
        const bnd = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.3, 0.3, 0.3), matBand); bnd.position.set(2, y + 2.2, bz + bd / 2 + 0.05); world.add(bnd);
        for (let i = 0; i < 11; i++) { const w = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.3, 0.2), nfm({ color: 0x2a3a44, roughness: 0.35 })); w.position.set(2 - bw / 2 + 2.5 + i * 4.0, y + 1.6 + 3.9 - 3.9, bz + bd / 2 + 0.05); w.position.y = y + 2.9 - 1.3; world.add(w); }
      }
      const tower = new THREE.Mesh(new THREE.BoxGeometry(8, bh + 3, bd + 3), matBlock); tower.position.set(-16, (bh + 3) / 2, bz); world.add(tower);
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 2.2, 14), nfm({ color: 0xcfd4d6, roughness: 0.5, metalness: 0.3 })); tank.position.set(12, bh + 1.1, bz); world.add(tank);
      const walk = new THREE.Mesh(new THREE.PlaneGeometry(H.x * 2 + 8, 3.0), new THREE.MeshStandardMaterial({ map: terrazzo, color: 0xb8b4a8, roughness: 0.7 }));
      walk.rotation.x = -Math.PI / 2; walk.position.set(0, -0.005, -H.z - 1.5); walk.receiveShadow = true; world.add(walk);
      const road = new THREE.Mesh(new THREE.PlaneGeometry(70, 6), matTarmac); road.rotation.x = -Math.PI / 2; road.position.set(0, -0.02, -14); world.add(road);
    }
    /* THE TREES: Chad's kit (v6.15/v6.17), dealt from seed 11 — along both
       sides of the square, round the far block's ends, along the road and
       the ends of the hall. Every spot is outside the far block's box
       (x −23…23, z 41…51), the bunk block's (x −20…24, z −32…−20) and the
       hall's own walkways. */
    const TREE_AT = [
      [-28, 14], [-28, 22], [-29, 30], [-28, 38], [-27, 46], [28, 14], [28, 22], [29, 30], [28, 38], [27, 46],
      [-31, 52], [31, 52], [-24, 56], [24, 56], [0, 58], [-12, 57], [12, 57],
      [-14, -12], [-8, -13], [8, -13], [14, -12], [-24, -12], [26, -10], [-30, -22], [30, -22], [-28, -35], [30, -36],
      [-14, 5], [-14, -3], [14, 5], [14, -3], [-16, 10], [16, 10], [-26, 8]
    ];
    const treeStand = plantTrees ? plantTrees(world, TREE_AT.map(([x, z], i) => ({ x, z, h: 6.6 + ((i * 29) % 9) * 0.3 })),
      { seed: 11, tint: new THREE.Color(0.96, 1.0, 0.92), roughness: 0.94, lowKeep: 0.55 }) : null;

