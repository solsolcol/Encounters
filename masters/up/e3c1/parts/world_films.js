    /* ============================================================ THE FILM SETS
       Five pockets, far outside the wat (the camera's far plane is 160 m, so
       at these distances neither can ever see the other — v8.9's law: distance
       does the hiding). Every material is UNLIT and fog-free (the v4.9 recipe:
       the fog and the dawn lights are the wat's, and a memory has its own
       light painted into it). Nothing here casts a shadow. */
    let ordTrees = null;
    /* v19.0 · a passenger seated on an aircraft seat by his POSED SKIN: the
       hips over the seat's middle, the lowest skin under the hips (the thighs'
       and the seat's underside) set ON the cushion — never into it — and the
       back brought to the backrest, whose face leans back as it rises
       (raycast through the file: sz - 0.233 at y 0.87, sz - 0.327 at 1.34). */
    const paxRigs = [];
    function fitSeat(r, seat) {
      if (!r.model || !r.hips) return;
      const P = [];
      const sample = () => {
        P.length = 0; r.model.updateMatrixWorld(true);
        r.model.traverse(o => {
          if (!o.isSkinnedMesh) return;
          const n = o.geometry.attributes.position.count, step = Math.max(1, Math.floor(n / 6000));
          for (let i = 0; i < n; i += step) { o.getVertexPosition(i, _sv); _sv.applyMatrix4(o.matrixWorld); P.push(_sv.x, _sv.y, _sv.z); }
        });
      };
      sample(); r.hips.getWorldPosition(_v);
      r.group.position.x += seat.x - _v.x; r.group.position.z += seat.z - _v.z;
      sample(); r.hips.getWorldPosition(_v);
      const hx = _v.x, hy = _v.y, hz = _v.z;
      let under = Infinity;
      for (let i = 0; i < P.length; i += 3) if (Math.abs(P[i] - hx) < 0.2 && Math.abs(P[i + 2] - hz) < 0.15) under = Math.min(under, P[i + 1]);
      if (isFinite(under)) r.group.position.y += seat.top + 0.006 - under;
      const dy = isFinite(under) ? seat.top + 0.006 - under : 0;
      let push = -Infinity;
      for (let i = 0; i < P.length; i += 3) {
        const y = P[i + 1] + dy;
        if (y < seat.top + 0.2 || y > seat.top + 0.62 || Math.abs(P[i] - hx) > 0.22) continue;
        const face = seat.z - 0.233 - (y - (seat.top + 0.195)) * 0.2;   // the backrest's face at this height (world)
        push = Math.max(push, face + 0.012 - P[i + 2]);
      }
      if (isFinite(push)) r.group.position.z += push;
      void hy;
      r.model.updateMatrixWorld(true);
      /* the culling sphere from the POSED skin, in world space and then in
         each mesh's own frame (v18.5: a Meshy rig's mesh hangs under a 0.01
         armature, so wideBounds' 1.9 is 1.9 cm there — photographed, the woman
         in the aisle seat was simply not drawn). Each mesh's own sphere only:
         clones share their geometry, and the next passenger sits elsewhere. */
      const inv = new THREE.Matrix4();
      r.model.traverse(o => {
        if (!o.isSkinnedMesh) return;
        const bb = new THREE.Box3(), n = o.geometry.attributes.position.count, step = Math.max(1, Math.floor(n / 4000));
        for (let i = 0; i < n; i += step) { o.getVertexPosition(i, _sv); _sv.applyMatrix4(o.matrixWorld); bb.expandByPoint(_sv); }
        const sph = bb.getBoundingSphere(new THREE.Sphere());
        inv.copy(o.matrixWorld).invert();
        const c = sph.center.clone().applyMatrix4(inv), k = o.matrixWorld.getMaxScaleOnAxis() || 1;
        o.boundingSphere = new THREE.Sphere(c, sph.radius * 1.15 / k);
      });
      r.culled = true;
    }
    /* (v35.0, R319: the morning he walked out had the dawn of the temple's yard on it: a sun of its own, high on the right of the road, for the light and for every shade it throws) */
    const ORD_SUN = [0.62, 0.66, 0.42], ORD_DAY = { stops: [[0.00, '#c9dbe6'], [0.30, '#a9c8e0'], [1.00, '#5f93c6']], bg: 0xb9cfde, fog: [0xc4d4de, 0.004], hemi: [0xe2edf8, 0x7d8468, 0.95], key: [0xffeccd, 2.1, ...ORD_SUN.map(v => v * 26)], fill: [0xc4d2e4, 0.25], stars: 0, moon: 0, sun: 0, clouds: 0 };
    const film = buildFilm();
    function buildFilm() {
      const root = new THREE.Group(); world.add(root);
      const basic = (o) => new THREE.MeshBasicMaterial({ fog: false, ...o });
      const fbox = (w, h, d, x, y, z, m, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); p.add(b); return b; };
      const fplane = (w, h, x, y, z, m, p, ry = 0, rx = 0) => { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); b.position.set(x, y, z); b.rotation.set(rx, ry, 0); p.add(b); return b; };
      const shade = (hex, k) => new THREE.Color(hex).multiplyScalar(k);

      /* ---- 1 · THE CAMP GATE AT NOON (ORD) ---- */
      const ord = new THREE.Group(); ord.position.set(400, 0, 0); root.add(ord);
      {
        /* painted at about half the brightness it should read at: the
           renderer's ACES curve at exposure 1.42 lifts everything (v8.9) */
        const sky = new THREE.Mesh(new THREE.SphereGeometry(80, 32, 16),
          basic({ map: tex(makeSkyGrad(THREE, cnv, ['#3f78b4', '#86b2d4', '#b9c9c2'])), side: THREE.BackSide, depthWrite: false }));
        sky.position.y = 0; ord.add(sky);
        const lit = (o) => new THREE.MeshStandardMaterial({ fog: false, roughness: 0.9, ...o });
        const gnd = new THREE.Mesh(new THREE.CircleGeometry(78, 40), lit(grassTex ? { map: grassTex.map, color: 0xd6e0a8 } : { color: 0x7d9a5c }));
        if (grassTex) { grassTex.map.wrapS = grassTex.map.wrapT = THREE.RepeatWrapping; }
        gnd.rotation.x = -Math.PI / 2; gnd.position.y = 0.0; gnd.receiveShadow = true; ord.add(gnd);
        const road = fplane(7, 150, 0, 0.01, 0, lit({ map: tex(makeRoad(THREE, cnv)) }), ord, 0, -Math.PI / 2);
        road.material.map.repeat.set(1, 20);
        // the fence both sides of the gate, chain-link on posts, concertina on top
        const link = tex(makeLink(THREE, cnv));
        for (const s of [-1, 1]) {
          const lt = link.clone(); lt.needsUpdate = true; lt.repeat.set(12, 1); madeTex.push(lt);
          const f = fplane(40, 2.6, s * 24, 1.3, 0, basic({ map: lt, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, color: 0x9aa0a4 }), ord);
          void f;
          for (let x = 4; x <= 44; x += 3) fbox(0.08, 2.9, 0.08, s * x, 1.45, 0, basic({ color: 0x6a7074 }), ord);
        }
        // the guardhouse to the right of the road, its window, the boom across
        fbox(3.2, 2.8, 3.0, 5.4, 1.4, 1.6, lit({ color: 0xd8d1bf }), ord);
        fbox(3.6, 0.25, 3.4, 5.4, 2.93, 1.6, lit({ color: 0x5d6a4a }), ord);
        fbox(0.05, 0.9, 1.6, 3.78, 1.7, 1.6, lit({ color: 0x2c3a44, roughness: 0.3 }), ord);
        fbox(0.4, 1.1, 0.4, 3.6, 0.55, 0.0, lit({ color: 0xe8e4d8 }), ord);
        const boom = new THREE.Group(); boom.position.set(3.6, 1.05, 0); ord.add(boom);
        fbox(7.2, 0.14, 0.14, -3.6, 0, 0, lit({ color: 0xf1ede2 }), boom);
        for (let k = 0; k < 7; k++) fbox(0.5, 0.15, 0.15, -0.6 - k * 1.0, 0, 0, lit({ color: 0xc0271f }), boom);
        // the camp behind: two blocks either side, the flagpole, a sign
        fbox(24, 9, 8, -22, 4.5, 16, lit({ map: tex(makeCampFacade(THREE, cnv)) }), ord);
        fbox(18, 7, 8, 22, 3.5, 18, lit({ color: 0xd9d2bd }), ord);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 9, 8), basic({ color: 0xe6e6e0 }));
        pole.position.set(-7, 4.5, 6); ord.add(pole);
        const flag = fplane(1.8, 1.2, -6.1, 8.3, 6.02, basic({ map: tex(makeSgFlag(THREE, cnv)), side: THREE.DoubleSide }), ord);
        void flag;
        const sg = fplane(3.4, 0.8, -5.2, 2.6, 0.2, basic({ map: tex(makeSignTex(THREE, cnv, 'CAMP EXIT · DRIVE SAFELY', '#1f3b2a', '#f1ecd8', 4.25)) }), ord, Math.PI);
        void sg;
        fbox(0.1, 2.4, 0.1, -6.6, 1.2, 0.25, basic({ color: 0x4d5257 }), ord);
        fbox(0.1, 2.4, 0.1, -3.8, 1.2, 0.25, basic({ color: 0x4d5257 }), ord);
        /* outside: Chad's trees along both sides of the road (the game's own
           kit, not blobs — v6.15's rule: no generated trees anywhere), a bus
           stop, and the road running off into them */
        if (plantTrees) {
          const spots = [];
          for (let i = 0; i < 16; i++) {
            const side = i % 2 ? 1 : -1;
            spots.push({ x: side * (6.5 + hash(i, 4) * 5), z: -8 - i * 3.6 - hash(i, 3) * 2, h: 7 + hash(i, 5) * 4 });
          }
          for (let i = 0; i < 8; i++) spots.push({ x: -30 + i * 8, z: 26 + hash(i, 6) * 6, h: 8 + hash(i, 7) * 3 });
          ordTrees = plantTrees(ord, spots, { tint: 0xe8e0c8, fog: false, shadow: false, lowKeep: 0.6 });
        }
        fbox(4, 0.15, 1.6, 8, 2.6, -8, lit({ color: 0x607f8c }), ord);
        fbox(0.1, 2.6, 0.1, 6.2, 1.3, -8.7, lit({ color: 0x777777 }), ord);
        fbox(0.1, 2.6, 0.1, 9.8, 1.3, -8.7, lit({ color: 0x777777 }), ord);
        /* (v35.0, seam 128) the road out of the camp was a strip on bare ground under an empty horizon: its kerbs, a path along one side, hedges and scrub on both verges, the street's lamps going off down it, and the estate's blocks standing in the haze beyond, as beyond every camp here. Nothing of the road, the gate, the trees or the lens is moved */
        if (ctx.props) ctx.props.mine(() => {
          const kerbM = lit({ color: 0xa9a598 }), pathM = lit({ color: 0x98958a }), poleM = lit({ color: 0x9da3a3, roughness: 0.5, metalness: 0.3 }), dull = lit({ color: 0x4f6a34 }); dull.visible = false;      // (nothing stood here before: no leaves landed, no hedge)
          for (const s of [-1, 1]) fbox(0.16, 0.14, 70, s * 3.62, 0.05, -39, kerbM, ord); fbox(1.5, 0.08, 70, -5.0, 0.03, -39, pathM, ord); fbox(0.1, 0.1, 70, -5.8, 0.04, -39, kerbM, ord);
          const n = 150, G = new THREE.InstancedMesh(new THREE.BoxGeometry(0.8, 0.7, 0.8), dull, n), M = new THREE.Matrix4(); for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, z = -5 - hash(i, 21) * 67, w = 0.7 + hash(i, 22) * 0.9, h = 0.5 + hash(i, 23) * 1.1; M.makeScale(w, h, w).setPosition(s * ((s < 0 ? 6.5 : 4.7) + hash(i, 24) * 5), h * 0.33, z); G.setMatrixAt(i, M); } G.instanceMatrix.needsUpdate = true; G.computeBoundingSphere(); ord.add(G); ctx.props.clumps(G, { fog: false, tint: 0xc9e8a0, seed: 29, high: 1.35 });
          for (let i = 0; i < 4; i++) { const z = -12 - i * 17, p = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.1, 8.4, 10), poleM); p.position.set(4.35, 4.2, z); ord.add(p); const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.9, 8), poleM); arm.rotation.z = Math.PI / 2 - 0.16; arm.position.set(3.45, 8.52, z); ord.add(arm); fbox(0.72, 0.1, 0.26, 2.35, 8.68, z, poleM, ord).rotation.z = -0.1; fbox(0.24, 0.5, 0.2, 4.35, 0.75, z, poleM, ord); }
          /* what stands at the end of it: blocks of flats over a line of rain trees, as behind every camp here (src/props/far.mjs); they were five boxes with blue bars */
          const far = ctx.props.far(ord, { fog: false, plain: true, seed: 19, gain: 0.78, at: [0, 0], blocks: [[-25, -70, 0.24, { w: 34, h: 17 }], [9, -74, -0.10, { w: 40, h: 21, rear: true }], [44, -62, -0.55, { w: 34, h: 17 }], [-56, -52, 0.80, { w: 34, h: 19, rear: true }]],
            rows: [{ from: [-60, -58], to: [58, -60], n: 34, h: [6, 9.5], deep: 4 }, { from: [-34, -60], to: [-22, 14], n: 14, h: [7, 11], deep: 6 }, { from: [24, 14], to: [34, -58], n: 14, h: [7, 11], deep: 6 }] });
          void far;
          /* THE SUN ON THE ROAD OUT (Chad's R316, R319): morning, high on the right: the trees' shade lies across the tarmac in patches, and the lamps', the gate's and the hedge's */
          road.material.color.set(0xb0a478); road.material.roughness = 0.95;      /* (31 Dec 2026: 0xb9bcc0 came out violet under this morning's sky; his road is a warm dark brown there: held to it by measure) */
          if (ctx.props.sun) ctx.props.sun(ord, { way: ORD_SUN, dark: 0.36, fog: false, trees: [[8.5, 1.0, 7.5, 4.0]], skip: (o) => o === boom || o.parent === boom, on: [{ at: [-8, 0.01, -34], u: [16, 0, 0], v: [0, 0, 42], px: 2048, edge: 0.0, soft: 0.28, dark: 1 }, { at: [-8, 0.01, -76], u: [16, 0, 0], v: [0, 0, 42], px: 1024, edge: 0.0, soft: 0.28 }] });
        });
        root.userData.boom = boom;
      }

      /* ---- 2 · THE OFFICE AT NIGHT ---- */
      const off = new THREE.Group(); off.position.set(700, 0, 0); root.add(off);
      const codeCv = cnv(256), codeTex = new THREE.CanvasTexture(codeCv[0]);
      codeTex.colorSpace = THREE.SRGBColorSpace; madeTex.push(codeTex);
      /* v19.0: the drawn office is the STAND-IN now (v4.7: a failed download
         costs a nicer room, never the shot) — hidden the moment Chad's lands */
      const offOld = new THREE.Group(); off.add(offOld);
      {
        const room = new THREE.Mesh(new THREE.BoxGeometry(16, 3.2, 12), basic({ color: 0x14161c, side: THREE.BackSide }));
        room.position.set(0, 1.6, 0); offOld.add(room);
        const carpet = fplane(16, 12, 0, 0.005, 0, basic({ map: tex(makeCarpet(THREE, cnv)) }), offOld, 0, -Math.PI / 2);
        carpet.material.map.repeat.set(6, 4);
        // ceiling light panels, all off but one strip at the far end
        for (let x = -6; x <= 6; x += 3) for (let z = -4; z <= 4; z += 4) fplane(1.2, 0.6, x, 3.18, z, basic({ color: x === 6 ? 0x5a6470 : 0x23262c }), offOld, 0, Math.PI / 2);
        // the window wall: the city at night
        const city = fplane(16, 3.0, 0, 1.6, -5.95, basic({ map: tex(makeCity(THREE, cnv)) }), offOld);
        void city;
        for (let x = -7.5; x <= 7.5; x += 2.5) fbox(0.08, 3.2, 0.1, x, 1.6, -5.9, basic({ color: 0x0b0c10 }), offOld);
        fbox(16, 0.1, 0.12, 0, 0.9, -5.9, basic({ color: 0x0b0c10 }), offOld);
        // rows of desks, monitors dark, chairs pushed in
        const deskM = basic({ color: 0x3a3632 }), legM = basic({ color: 0x1e1f22 }), monM = basic({ color: 0x0a0b0d }), chairM = basic({ color: 0x1b1d22 });
        for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
          const x = -5.5 + c * 3.4, z = 2.8 - r * 2.8;
          if (r === 1 && c === 2) continue;        // his, built below
          fbox(1.6, 0.04, 0.8, x, 0.74, z, deskM, offOld);
          fbox(0.04, 0.72, 0.7, x - 0.76, 0.36, z, legM, offOld); fbox(0.04, 0.72, 0.7, x + 0.76, 0.36, z, legM, offOld);
          fbox(0.55, 0.34, 0.03, x, 1.0, z - 0.25, monM, offOld);
          fbox(0.5, 0.5, 0.5, x, 0.45, z + 0.62, chairM, offOld);
        }
        // HIS desk: three monitors of scrolling code, a lamp, a mug, the empty chair
        const hx = -5.5 + 2 * 3.4, hz = 0;
        const hisDesk = new THREE.Group(); hisDesk.position.set(hx, 0, hz); offOld.add(hisDesk);
        fbox(1.8, 0.04, 0.85, 0, 0.74, 0, basic({ color: 0x6a5f54 }), hisDesk);
        fbox(0.04, 0.72, 0.75, -0.86, 0.36, 0, legM, hisDesk); fbox(0.04, 0.72, 0.75, 0.86, 0.36, 0, legM, hisDesk);
        const scr = basic({ map: codeTex });
        for (const [dx, ry] of [[-0.58, 0.32], [0, 0], [0.58, -0.32]]) {
          const g = new THREE.Group(); g.position.set(dx, 1.02, -0.22); g.rotation.y = ry; hisDesk.add(g);
          fbox(0.56, 0.35, 0.03, 0, 0, -0.01, monM, g);
          fplane(0.52, 0.31, 0, 0, 0.007, scr, g);
          fbox(0.05, 0.25, 0.05, 0, -0.2, -0.03, legM, g);
        }
        // the glow the screens throw on the desk and the chair: soft additive quads
        const glow = basic({ color: 0x3f7fd0, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false });
        fplane(1.9, 1.2, 0, 0.765, 0.15, glow, hisDesk, 0, -Math.PI / 2);
        fplane(1.9, 1.6, 0, 1.0, 0.25, basic({ color: 0x2f5fa0, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }), hisDesk);
        fbox(0.3, 0.02, 0.12, -0.1, 0.77, 0.12, basic({ color: 0x202226 }), hisDesk);     // the keyboard
        const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 12), basic({ color: 0xd8d4cc }));
        mug.position.set(0.6, 0.81, 0.2); hisDesk.add(mug);
        // the lamp: an arm and a warm cone of light on the desk's corner
        fbox(0.02, 0.5, 0.02, 0.8, 1.0, -0.3, legM, hisDesk);
        const lampPool = fplane(0.6, 0.5, 0.72, 0.765, 0.0, basic({ color: 0xffc88a, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }), hisDesk, 0, -Math.PI / 2);
        void lampPool;
        const shadeM = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.14, 12, 1, true), basic({ color: 0xffd9a0, side: THREE.DoubleSide }));
        shadeM.position.set(0.75, 1.24, -0.22); shadeM.rotation.z = 0.6; hisDesk.add(shadeM);
        // the empty chair, turned a little, lit blue from the screens
        const ch = new THREE.Group(); ch.position.set(0.1, 0, 0.75); ch.rotation.y = 0.35; hisDesk.add(ch);
        fbox(0.5, 0.08, 0.5, 0, 0.47, 0, basic({ color: 0x1f2a3a }), ch);
        fbox(0.48, 0.62, 0.07, 0, 0.84, 0.22, basic({ color: 0x223044 }), ch);
        fbox(0.05, 0.42, 0.05, 0, 0.22, 0, legM, ch);
        /* v19.0 · CHAD'S OFFICE (Mersus Office, Sketchfab — tools/prepfilm.mjs,
           in metres, its desks at 0.74 m). Turned a half turn and set so the
           two monitors of the desk the film is about stand where the drawn
           desk's did, so the camera path and the stand-in agree. His desk is
           the dual-monitor one whose keyboard is at (0.80, 0.78) in the file;
           its two panels were found as connected pieces of the Computers mesh
           and measured by their own vertices (masters/v19.0/screens.mjs):
           centre, facing (toward the keyboard) and width.

           NIGHT, PAINTED: every material becomes an unlit one whose colour is
           multiplied by the light the shot needs — a low blue ambient, the
           screens' pool round his desk, and one panel left on far off — so the
           room is dark where nobody is working, which is what the shot is
           about. (A real light would change the light COUNT, and every lit
           material in the chapter would build its shader again — v15.1.) */
        const OFF_T = [1.967, 0, 0.997];
        const offM = new THREE.Group(); offM.position.set(OFF_T[0], 0, OFF_T[2]); offM.rotation.y = Math.PI; off.add(offM);
        const nU = {
          /* photographed: at an ambient of 0.085 and a 3.6 m pool the wood
             floor read as day — these are the numbers that read as night */
          nAmb: { value: new THREE.Color(0.045, 0.052, 0.08) },
          nPA: { value: new THREE.Vector3(off.position.x + 1.30, 1.12, off.position.z - 0.10) }, nCA: { value: new THREE.Color(0.40, 0.60, 1.05) }, nRA: { value: 2.5 },
          nPB: { value: new THREE.Vector3(off.position.x - 5.5, 3.4, off.position.z - 6.0) }, nCB: { value: new THREE.Color(0.15, 0.15, 0.18) }, nRB: { value: 6.0 },
        };
        const nightMat = (src) => {
          const m = new THREE.MeshBasicMaterial({ map: src.map || null, color: src.color ? src.color.clone() : 0xffffff, fog: false,
            transparent: !!src.transparent, opacity: src.opacity ?? 1, side: THREE.DoubleSide, alphaTest: src.alphaTest || 0, depthWrite: src.depthWrite !== false });
          m.onBeforeCompile = (sh) => {
            Object.assign(sh.uniforms, nU);
            sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vNW;')
              .replace('#include <fog_vertex>', '#include <fog_vertex>\nvNW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
            sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vNW;\nuniform vec3 nAmb, nPA, nCA, nPB, nCB;\nuniform float nRA, nRB;')
              .replace('#include <opaque_fragment>', 'float kA = 1.0 - smoothstep(0.0, nRA, distance(vNW, nPA));\nfloat kB = 1.0 - smoothstep(0.0, nRB, distance(vNW, nPB));\noutgoingLight *= nAmb + nCA * kA * kA + nCB * kB * kB;\n#include <opaque_fragment>');
          };
          m.customProgramCacheKey = () => 'e3c1night';
          return m;
        };
        // the code, on his two real screens (hidden until the room is there to hold them)
        const offScr = new THREE.Group(); offScr.visible = false; offM.add(offScr);
        for (const [mx, my, mz, ry] of [[0.318, 1.122, 1.192, 2.737], [1.015, 1.122, 1.242, -2.843]]) {
          const sc = fplane(0.655, 0.37, 0, 0, 0, basic({ map: codeTex }), offScr);
          sc.position.set(mx + Math.sin(ry) * 0.018, my, mz + Math.cos(ry) * 0.018); sc.rotation.set(0, ry, 0);
        }
        // and their glow on the desk under them
        const offGlow = fplane(1.5, 0.9, 0.66, 0.748, 0.85, basic({ color: 0x3f7fd0, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }), offScr, 0, -Math.PI / 2);
        void offGlow;
        // the city at night through the windows, all the way round
        const cityTex = tex(makeCity(THREE, cnv)); cityTex.wrapS = THREE.RepeatWrapping; cityTex.repeat.set(5, 1);
        const city2 = new THREE.Mesh(new THREE.CylinderGeometry(19, 19, 9, 48, 1, true), basic({ map: cityTex, side: THREE.BackSide }));
        city2.position.set(3.7, 3.4, 2.1); off.add(city2); city2.visible = false;
        parseOnce('filmoffice').then(gltf => {
          if (!alive) return;
          const g = gltf.scene.clone(true), mats = new Map();
          g.traverse(o => {
            if (!o.isMesh) return;
            o.castShadow = o.receiveShadow = false;
            const ms = Array.isArray(o.material) ? o.material : [o.material];
            const nm = ms.map(m => { if (!mats.has(m)) mats.set(m, nightMat(m)); return mats.get(m); });
            o.material = Array.isArray(o.material) ? nm : nm[0];
          });
          offM.add(g); offScr.visible = true; city2.visible = true; offOld.visible = false;
          if (offM.userData.again) for (const o of [g, offScr, city2]) o.traverse(q => { if (q.isMesh) ctx.props.aside([q]); });      /* (the new one landed first) */
        }).catch(err => { console.warn('filmoffice failed to load', err); ctx.loadFail && ctx.loadFail('filmoffice', err); });
        root.userData.code = { cv: codeCv, tex: codeTex, t: 0, lines: [] };
        /* THE OFFICE MADE AGAIN, A REAL ONE (1 Jan 2027, Chad's R392: "the part about working in IT as software engineer, those laptop on table and computers"): masters/up/e3c1/office/office.py, on his own model's plan to the centimetre: benches, screens with their cables, keys, chairs, a tiled ceiling, windows over the night's towers, lit by his two screens, a lamp left on at the far
           end and the town. His model stays behind it, drawn only if this one never lands. What stands on his screens is a page of a real editor and the night's jobs (src/props/screens.mjs), by the film's clock */
        if (ctx.props && ctx.props.place) {
          const page = (w, hh) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; madeTex.push(t); return { c, t }; };
          const pages = [page(1024, 576), page(1024, 576)], two = new THREE.Group(); two.visible = false; two.userData.stay = 1; offM.add(two);
          [[0.318, 1.122, 1.192, 2.737], [1.015, 1.122, 1.242, -2.843]].forEach(([mx, my, mz, ry], i) => { const sc = fplane(0.655, 0.3684, 0, 0, 0, basic({ map: pages[i].t }), two); sc.position.set(mx + Math.sin(ry) * 0.0122, my, mz + Math.cos(ry) * 0.0122); sc.rotation.set(0, ry, 0); });
          ctx.props.place(offM, 'ph_off', { paints: { ceil: [0.80, 1.05, 1.6], floor: [0.76, 0.82, 0.54] }      /* (his office at night: a blue-white ceiling over a yellow wood floor: R360) */, light: ['ph_offa', 'ph_offb'], shade: 'ph_offs', env: 'ph_offenv', film: 1.25, shine: 2, sun: [0, 1, 0], gain: 1.7, power: 0.0001, top: 2.4, lamp: 1, fog: false, with: () => [...offM.children.filter(o => !o.userData.stay && !/^place:/.test(o.name)), offOld, city2], then: () => { two.visible = true; root.userData.code.pages = pages; offM.userData.again = 1; } });
        }
      }

      /* ---- 3 · THE CAMERA BUSINESS (v19.0) ----
         Chad: "the car camera business scene need to be greatly improved, it
         looks really bad. There's no need to have the gates. Just show a
         table, laptop, and the cameras on the table, and pan slowly while
         voiceline talks." So the warehouse — its racks, which read as gates,
         and its roller door — is gone, and what is left is the business: a
         wooden table, his laptop with the orders climbing on it (Chad's
         laptop model), and the cameras he sells laid out in front of it
         (Chad's Xiaomi Yi 4K, at its real 6.6 cm). LIT, because black plastic
         and a glass lens are nothing but their shading; the warm room behind
         is just enough of a place to sit the table in. */
      const ware = new THREE.Group(); ware.position.set(1000, 0, 0); root.add(ware);
      const chartCv = cnv(256), chartTex = new THREE.CanvasTexture(chartCv[0]); chartTex.colorSpace = THREE.SRGBColorSpace; madeTex.push(chartTex);
      root.userData.chart = { cv: chartCv, tex: chartTex, k: 0 };
      const BIZ = { top: 0.775 };
      {
        const wl = (o) => new THREE.MeshStandardMaterial({ fog: false, roughness: 0.75, ...o });
        /* behind the table, a dark warm backdrop and nothing else (photographed:
           a lit room was a brown box that pulled the eye off the table) — the
           table is the scene, the way a product is shot */
        const back = new THREE.Mesh(new THREE.SphereGeometry(7, 32, 16),
          basic({ map: tex(makeSkyGrad(THREE, cnv, ['#0b0907', '#2a1d14', '#120d0a'])), side: THREE.BackSide, depthWrite: false }));
        back.position.y = 0.8; ware.add(back);
        // THE TABLE: a thick light-oak top on four dark legs, a lamp's warm pool on it
        const topT = tex(makeOak(THREE, cnv));
        fbox(1.7, 0.05, 0.86, 0, BIZ.top - 0.025, 0, wl({ map: topT, roughness: 0.5 }), ware);
        fplane(1.5, 0.8, -0.18, BIZ.top + 0.002, 0.05, basic({ map: tex(makePool(THREE, cnv)), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }), ware, 0, -Math.PI / 2);
        for (const sx of [-0.78, 0.78]) for (const sz of [-0.36, 0.36]) fbox(0.06, BIZ.top - 0.05, 0.06, sx, (BIZ.top - 0.05) / 2, sz, wl({ color: 0x24201c, roughness: 0.6 }), ware);
        /* THE LAPTOP, at the back of the table, its screen the orders chart.
           The model's screen faces its own -x; a quarter turn faces it at the
           pan. The drawn laptop stands in until the file lands. */
        const lapAt = { x: 0.32, z: -0.14, ry: Math.PI / 2 - 0.42 };
        const lapOld = new THREE.Group(); lapOld.position.set(lapAt.x, BIZ.top + 0.008, lapAt.z); lapOld.rotation.y = -0.42; ware.add(lapOld);
        fbox(0.36, 0.015, 0.25, 0, 0, 0, basic({ color: 0x9a9ea4 }), lapOld);
        fplane(0.34, 0.22, 0, 0.12, -0.12, basic({ map: chartTex }), lapOld, 0, -0.25);
        parseOnce('filmlaptop').then(gltf => {
          if (!alive) return;
          const g = gltf.scene.clone(true);
          g.position.set(lapAt.x, BIZ.top, lapAt.z); g.rotation.y = lapAt.ry;
          g.traverse(o => {
            if (!o.isMesh) return;
            o.castShadow = false; o.receiveShadow = false;
            const m = o.material;
            o.material = (m && m.name === 'screen') ? basic({ map: chartTex }) : m.clone();
            if (o.material.isMeshStandardMaterial) o.material.fog = false;
          });
          ware.add(g); lapOld.visible = false; if (ware.userData.again) g.traverse(q => { if (q.isMesh) ctx.props.aside([q]); });
        }).catch(err => { console.warn('filmlaptop failed to load', err); ctx.loadFail && ctx.loadFail('filmlaptop', err); });
        /* THE CAMERAS, in a loose row along the front of the table, each
           turned its own way — what he sells, lens to the light. Stand-ins:
           the drawn camera (a body, a lens), swapped for Chad's model. */
        /* set out as a seller sets them out (photographed: scattered at random
           they read as dice): a front row facing the pan, a second row behind
           turned a little, every lens toward the light */
        const CAMS = [[-0.62, 0.22, 0.30], [-0.47, 0.25, 0.12], [-0.32, 0.23, -0.06], [-0.17, 0.26, 0.10], [-0.02, 0.24, -0.12],
                      [-0.55, 0.06, 0.45], [-0.38, 0.08, 0.20], [-0.21, 0.07, -0.20], [-0.06, 0.09, 0.28]];
        const camOld = new THREE.Group(); ware.add(camOld);
        for (const [x, z, ry] of CAMS) {
          const cg = new THREE.Group(); cg.position.set(x, BIZ.top + 0.022, z); cg.rotation.y = ry; camOld.add(cg);
          fbox(0.066, 0.043, 0.03, 0, 0, 0, basic({ color: 0x151517 }), cg);
          const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 16), basic({ color: 0x2a3444 }));
          lens.rotation.x = Math.PI / 2; lens.position.set(0.015, 0, 0.02); cg.add(lens);
        }
        parseOnce('actioncam').then(gltf => {
          if (!alive) return;
          /* black plastic and a glass lens, shaded: the file's metalness (0.49)
             with nothing to reflect rendered it bronze (photographed) — a
             satin plastic that takes the room's environment instead */
          const camMats = new Map();
          for (const [x, z, ry] of CAMS) {
            const g = gltf.scene.clone(true);
            g.position.set(x, BIZ.top, z); g.rotation.y = ry;
            g.traverse(o => {
              if (!o.isMesh) return;
              o.castShadow = false; o.receiveShadow = false;
              if (!camMats.has(o.material)) {
                const m = o.material.clone(); m.fog = false; m.metalness = 0.1; m.roughness = 0.45;
                m.envMap = scene.environment || null; m.envMapIntensity = 0.22;   // at 0.9 the black bodies read WHITE (photographed)
                camMats.set(o.material, m);
              }
              o.material = camMats.get(o.material);
            });
            ware.add(g); if (ware.userData.again) g.traverse(q => { if (q.isMesh) ctx.props.aside([q]); });
          }
          camOld.visible = false;
        }).catch(err => { console.warn('actioncam failed to load', err); ctx.loadFail && ctx.loadFail('actioncam', err); });
        /* HIS BUSINESS MADE AGAIN, A REAL PLACE (1 Jan 2027, Chad's R392: "Many chapters still look bad, like the part about the car amera business"): masters/up/e3c1/biz/biz.py: the same nine cameras in the same rows (Chad's own model, its light worked out point by point), a solid oak table, his laptop, their boxes, parcels, labels, a notebook of orders, a lamp on its arm; behind, in the
           dark, planks of stock and a window over the town. What was here stays behind it, drawn only if this one never lands. The laptop shows his shop's own page (src/props/screens.mjs), its line climbing as before */
        if (ctx.props && ctx.props.place) {
          const c = document.createElement('canvas'); c.width = 1024; c.height = 640; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; madeTex.push(t);
          const G9 = {"at": [0.36296, 0.9027, -0.2361], "n": [-0.40833, -1e-05, 0.91283], "w": 0.34414, "h": 0.21808}, pg = fplane(0.311, 0.1944, 0, 0, 0, basic({ map: t, color: 0xa2a2a2 }), ware); pg.position.set(G9.at[0] + G9.n[0] * 0.0009, G9.at[1] + 0.003, G9.at[2] + G9.n[2] * 0.0009); pg.rotation.set(0, Math.atan2(G9.n[0], G9.n[2]), 0); pg.visible = false; pg.userData.stay = 1;
          ctx.props.place(ware, 'ph_biza', { light: ['ph_bizaa', 'ph_bizab'], paints: { oak: [1.12, 0.86, 0.55] }      /* (his table is orange oak: brought to his own pictures of it, R360) */, shade: 'ph_bizas', env: 'ph_bizaenv', film: 1.25, shine: 4, sun: [0, 1, 0], gain: 1.12, power: 0.0001, top: 2.4, lamp: 1, fog: false, with: () => ware.children.filter(o => !o.userData.stay && !/^place:/.test(o.name)), then: () => { pg.visible = true; root.userData.chart.page = { c, t }; ware.userData.again = 1; } });
        }
      }

      /* ---- 4 · THE DESK AT NIGHT, AND THE AMULET ---- */
      const desk = new THREE.Group(); desk.position.set(1300, 0, 0); root.add(desk);
      let amuletSpin = null, candleFl = null;
      {
        const room = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 6), basic({ color: 0x0c0907, side: THREE.BackSide }));
        room.position.y = 1.5; desk.add(room);
        const top = fplane(1.6, 0.8, 0, 0.75, 0, basic({ map: tex(makeDeskWood(THREE, cnv)) }), desk, 0, -Math.PI / 2);
        void top;
        fbox(1.6, 0.04, 0.8, 0, 0.725, 0, basic({ color: 0x1a120c }), desk);   // its top 5 mm under the wood (CP4: coplanar, it striped)
        // the candle's light, painted: a warm pool on the wood, a glow in the air
        fplane(1.1, 0.75, 0.2, 0.752, 0.0, basic({ color: 0xffa650, transparent: true, opacity: 0.30, blending: THREE.AdditiveBlending, depthWrite: false }), desk, 0, -Math.PI / 2);
        const glow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12),
          basic({ color: 0xff8a30, transparent: true, opacity: 0.10, blending: THREE.AdditiveBlending, depthWrite: false }));
        glow.position.set(0.32, 0.92, -0.12); desk.add(glow);
        const cnd = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.12, 12), basic({ color: 0x8a7c62 }));
        cnd.position.set(0.32, 0.81, -0.12); desk.add(cnd);
        candleFl = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), basic({ color: 0xffb040 }));
        candleFl.scale.set(1, 2.2, 1); candleFl.position.set(0.32, 0.895, -0.12); desk.add(candleFl);
        // a red cloth, and on it, the amulet — episode 1's Phiboon
        const cloth = fplane(0.22, 0.22, -0.02, 0.753, 0.02, basic({ color: 0x4a0c08 }), desk, 0, -Math.PI / 2);   // velvet, painted dark (ACES)
        cloth.rotation.z = 0.3;
        amuletSpin = new THREE.Group(); amuletSpin.position.set(-0.02, 0.757, 0.02); desk.add(amuletSpin);
        // three more amulets at the edge of the cloth, a collector's desk
        for (let i = 0; i < 3; i++) {
          const a = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.004, 0.042), basic({ color: [0xb89a5a, 0x6a5a40, 0xd8c8a0][i] }));
          a.position.set(-0.28 + i * 0.07, 0.756, 0.2 - i * 0.02); a.rotation.y = hash(i, 8) - 0.5; desk.add(a);
        }
        // a notebook of figures, a pen
        fplane(0.2, 0.26, -0.45, 0.754, -0.1, basic({ map: tex(makeLedger(THREE, cnv)) }), desk, 0.2, -Math.PI / 2);
        fbox(0.14, 0.008, 0.008, -0.34, 0.758, 0.02, basic({ color: 0x1a1a1a }), desk);
        parseOnce('phiboon').then(gltf => {
          if (!alive) return;
          const g = gltf.scene.clone(true);
          const bb = new THREE.Box3().setFromObject(g), sz = bb.getSize(new THREE.Vector3());
          const s = 0.075 / Math.max(sz.x, sz.y, sz.z);
          g.scale.setScalar(s);
          const c = bb.getCenter(new THREE.Vector3());
          g.position.set(-c.x * s, -bb.min.y * s, -c.z * s);
          /* lying on its back, face up to the candle; lit by the candle, which
             is painted — the materials take their own map as a warm glow */
          const lie = new THREE.Group(); lie.rotation.x = -Math.PI / 2; lie.position.y = 0.004; lie.add(g);
          g.position.set(-c.x * s, -c.y * s, -bb.min.z * s);
          g.traverse(o => {
            if (!o.isMesh) return;
            o.castShadow = false;
            const m = o.material.clone();
            if (m.map) { m.emissiveMap = m.map; m.emissive = new THREE.Color(0xffb070); m.emissiveIntensity = 0.55; }   // the candle, not a lamp: at 1.1 its relief washed out (CP4)
            m.fog = false; o.material = m; owned.push({ dispose: () => m.dispose() });
          });
          amuletSpin.add(lie);
        }).catch(err => { console.warn('phiboon failed to load', err); ctx.loadFail && ctx.loadFail('phiboon', err); });
      }

      /* ---- 5 · THE PLANE WINDOW AT DAWN ---- */
      const plane = new THREE.Group(); plane.position.set(1600, 0, 0); root.add(plane);
      {
        /* the world outside (v19.0, Chad: "Colour the sky outside with clouds and
           sun"): a whole sky now, not a curved strip — deep blue overhead, the
           dawn low on the horizon with the sun in it, a sea of cloud below and
           towers of cumulus standing out of it, painted on a sphere round the
           cabin. The sun is out of the window's side and a little ahead. */
        const out = new THREE.Mesh(new THREE.SphereGeometry(70, 48, 24),
          basic({ map: tex(makePlaneSky(THREE, cnv)), side: THREE.BackSide, depthWrite: false }));
        out.position.set(0, 1.3, 0); plane.add(out);
        const planeOld = new THREE.Group(); plane.add(planeOld);
        /* the wing, reaching out and swept back below the window. Drawn in the
           plane of the ground: with rotation.x = -PI/2 a shape point (x, y)
           lands at world (x, 0, -y), so the outline is written as (x, -z) */
        const wing = new THREE.Shape();
        wing.moveTo(0.9, 0.6); wing.lineTo(14.0, -6.0); wing.lineTo(14.4, -7.6); wing.lineTo(0.9, -3.6); wing.closePath();
        /* v19.0: shaded — a flat grey wedge read as a cut-out against the new
           sky (photographed); now its top catches the dawn toward the leading
           edge and darkens to the flaps (ShapeGeometry's UVs are the shape's
           own coordinates, so the gradient is laid out across them) */
        const wingT = tex(makeWing(THREE, cnv)); wingT.repeat.set(1 / 14.5, 1 / 8.4); wingT.offset.set(-0.9 / 14.5, 7.8 / 8.4);
        const wm = new THREE.Mesh(new THREE.ShapeGeometry(wing), basic({ map: wingT, side: THREE.DoubleSide }));
        wm.rotation.x = -Math.PI / 2; wm.position.y = -0.85; plane.add(wm);   // v19.0: a metre lower — the sky is the window, the wing at its foot
        // a lighter leading edge catching the dawn, and the winglet at the tip
        const le = new THREE.Shape(); le.moveTo(0.9, 0.6); le.lineTo(14.0, -6.0); le.lineTo(14.0, -6.25); le.lineTo(0.9, 0.3); le.closePath();
        const lem = new THREE.Mesh(new THREE.ShapeGeometry(le), basic({ color: 0xb8a898, side: THREE.DoubleSide }));
        lem.rotation.x = -Math.PI / 2; lem.position.y = -0.84; plane.add(lem);
        const tipS = new THREE.Shape(); tipS.moveTo(-0.7, -0.6); tipS.lineTo(0.7, -0.6); tipS.lineTo(0.35, 0.6); tipS.lineTo(-0.05, 0.6); tipS.closePath();   // swept, not a square
        const tip = new THREE.Mesh(new THREE.ShapeGeometry(tipS), basic({ color: 0x23324c, side: THREE.DoubleSide }));
        tip.position.set(14.2, -0.25, 6.8); tip.rotation.y = Math.PI / 2; plane.add(tip);
        /* v19.0: retired with the drawn cabin — through Chad's window it read
           as a flat blade cutting the sky in two (photographed, on desktop and
           phone), and the ask is the sky: clouds and the sun */
        wm.visible = false; lem.visible = false; tip.visible = false;
        // the cabin wall around the window: a panel with a rounded hole in it
        const panel = new THREE.Shape();
        panel.moveTo(-1.2, -1.0); panel.lineTo(1.2, -1.0); panel.lineTo(1.2, 1.3); panel.lineTo(-1.2, 1.3); panel.closePath();
        const hole = new THREE.Path();
        const rw = 0.2, rh = 0.3, r = 0.14;
        hole.moveTo(-rw + r, -rh); hole.lineTo(rw - r, -rh); hole.quadraticCurveTo(rw, -rh, rw, -rh + r);
        hole.lineTo(rw, rh - r); hole.quadraticCurveTo(rw, rh, rw - r, rh); hole.lineTo(-rw + r, rh);
        hole.quadraticCurveTo(-rw, rh, -rw, rh - r); hole.lineTo(-rw, -rh + r); hole.quadraticCurveTo(-rw, -rh, -rw + r, -rh);
        panel.holes.push(hole);
        const wall = new THREE.Mesh(new THREE.ShapeGeometry(panel), basic({ color: 0x4a4744, side: THREE.DoubleSide }));   // a dim cabin: the light is outside
        wall.position.set(0, 1.3, 0); wall.rotation.y = -Math.PI / 2; wall.position.x = 0.62; planeOld.add(wall);
        // the shade, half up, and the window's own inner frame
        const shadeP = fplane(0.4, 0.3, 0.61, 1.52, 0, basic({ color: 0x6a655e, side: THREE.DoubleSide }), planeOld, -Math.PI / 2);
        void shadeP;
        const frame = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.03, 6, 28), basic({ color: 0xbdb8ae }));
        frame.material.color.setHex(0x6e6a63);
        frame.scale.set(0.72, 1.05, 1); frame.rotation.y = Math.PI / 2; frame.position.set(0.6, 1.3, 0); planeOld.add(frame);
        /* v19.0 · CHAD'S CABIN (Airplane Inside, Sketchfab — a slice of five
           rows of three, one wall of windows; tools/prepfilm.mjs x17.5, so the
           cushion stands 0.37 m off the floor and the seat back 1.08). The
           seats face +z. Set so HIS window — the second row's — is where the
           drawn one was (its inner rim at x 0.62, its middle at y 1.30, z 0):
           every number below was raycast through the file
           (masters/v19.0/holes2.mjs) and moved by that one offset. */
        const CAB_T = [-0.196, 0.17, 1.175];
        const CAB = { seatX: [-0.706, -0.206, 0.294], rowZ: [-1.336, -0.147, 1.032, 2.221, 3.411], top: 0.675,
                      aisle: -1.309, wallTop: 2.56, floor: 0.297, z0: -1.825, z1: 4.175 };
        const across = (x) => 2 * CAB.aisle - x;   // a seat's twin across the aisle
        const cabin = new THREE.Group(); cabin.position.set(CAB_T[0], CAB_T[1], CAB_T[2]); plane.add(cabin);
        parseOnce('planecabin').then(gltf => {
          if (!alive) return;
          const g = gltf.scene.clone(true);
          g.traverse(o => {
            if (!o.isMesh) return;
            o.castShadow = false; o.receiveShadow = false;
            if (/^Wall_|^Chair_/.test(o.name)) o.userData.fineOff = 1;      /* (the shell and the seats are curved: half of a wall took its light from the flat sheet of it, half from the air, and a ragged line ran where the two met: all of it from the air. 31 Dec 2026, R386) */
            const m = o.material.clone(); m.fog = false;
            /* the window panes (blinn5) are one opaque grey sheet in the file:
               glass now, so the sky is what is in the window */
            if (o.material.name === 'blinn5') { m.transparent = true; m.opacity = 0.06; m.depthWrite = false; m.color.setHex(0xdfeaf2); }
            o.material = m;
          });
          cabin.add(g); planeOld.visible = false;
          /* the file is HALF a cabin: one block of three and the wall beside
             it, open on the aisle side and at both ends (photographed: the sky
             stood in the cabin on the right). It is mirrored about the aisle
             — the floor's open edge, x -1.113 in the file, so the aisle is
             0.76 m wide — for the block of three across, and a ceiling and the
             two end bulkheads close the box. */
          const twin = g.clone(true); twin.scale.x = -1;
          const cab2 = new THREE.Group(); cab2.position.set(2 * CAB.aisle - CAB_T[0], CAB_T[1], CAB_T[2]); plane.add(cab2); cab2.add(twin);
          cabShell.visible = true;
        }).catch(err => { console.warn('planecabin failed to load', err); ctx.loadFail && ctx.loadFail('planecabin', err); });
        const cabShell = new THREE.Group(); cabShell.visible = false; plane.add(cabShell);
        {
          const lin = new THREE.MeshStandardMaterial({ color: 0xd9d3c8, roughness: 0.85, fog: false, side: THREE.DoubleSide });
          const cw = CAB.wallTop, x0 = 0.142, x1 = 2 * CAB.aisle - x0, z0 = CAB.z0, z1 = CAB.z1, fl = CAB.floor;
          fplane(x0 - x1, z1 - z0, (x0 + x1) / 2, cw - 0.01, (z0 + z1) / 2, lin, cabShell, 0, Math.PI / 2);                    // the ceiling
          fplane(0.5, z1 - z0, CAB.aisle, cw - 0.02, (z0 + z1) / 2, basic({ color: 0xfff1d8 }), cabShell, 0, Math.PI / 2);   // its light strip
          for (const z of [z0, z1]) fplane(2 * (0.97 - CAB.aisle) + 0.2, cw - fl, CAB.aisle, (cw + fl) / 2, z, lin, cabShell, 0, 0);   // the bulkheads
          fplane(0.7, 1.9, CAB.aisle, fl + 0.95, z1 - 0.01, new THREE.MeshStandardMaterial({ color: 0x23324c, roughness: 0.9, fog: false, side: THREE.DoubleSide }), cabShell);   // a curtain, forward
          fplane(0.36, 0.12, CAB.aisle, cw - 0.25, z1 - 0.02, basic({ color: 0x3fd07a }), cabShell);   // and an exit sign over it
        }
        /* THE PASSENGERS (Chad: "add other seated characters (you can reuse
           from tangki event to be added to the airplane seats), make sure they
           dont sink into the seats"): episode 1 chapter 3's seated audience, in
           the rows ahead of his, each parked on a quiet frame of its own take.
           Seated on their POSED SKIN, never their bones (v16.8): the underside
           of the thighs on the cushion, the back against the backrest. */
        const PAX = [
          ['sitwoman', 0, 2, 'Armature|Sit_Cross_Legged|baselayer', 0.0],
          ['sitman', 2, 2, 'Armature|Sitting_Clap|baselayer', 0.02],
          ['sitangry', 0, 3, 'mixamo.com', 0.0],
          ['sitshout', 1, 3, 'Armature|Sit_Shout_Hands_on_Mouth|baselayer', 0.0],
          ['sitclap', 2, 4, 'mixamo.com', 0.0],
          ['sitman', 0, 4, 'Armature|Sitting_Clap|baselayer', 0.5],
          // and three across the aisle (seat index 3 + i is the twin of i)
          ['sitangry', 3, 2, 'mixamo.com', 0.0],   // frame 0: at 0.4 an arm was up (photographed)
          ['sitshout', 4, 3, 'Armature|Sit_Shout_Hands_on_Mouth|baselayer', 0.0],
          ['sitclap', 5, 4, 'mixamo.com', 0.6],
        ].filter((_, i) => !LOW || i < 3 || i === 6 || i === 7);
        for (const [key, si, ri, take, at] of PAX) {
          const sx = plane.position.x + (si < 3 ? CAB.seatX[si] : across(CAB.seatX[si - 3])), sz = plane.position.z + CAB.rowZ[ri];
          paxRigs.push(mkRig(key, { x: sx, y: CAB.top, z: sz, ry: 0, height: 1.30, seated: true, idle: take, at,
            then: (r) => fitSeat(r, { x: sx, z: sz, top: plane.position.y + CAB.top }) }));
        }
        // the stand-in's seat in front, the armrest, the overhead's glow
        fbox(0.12, 0.9, 0.55, 0.3, 0.8, -0.72, basic({ color: 0x2a3550 }), planeOld);
        fbox(0.5, 0.08, 0.08, 0.3, 0.64, 0.35, basic({ color: 0x6a6a6a }), planeOld);
        fplane(2.4, 0.3, 0.1, 2.3, 0, basic({ color: 0x3c3a37 }), planeOld, -Math.PI / 2, 0);
      }
      return { root, ord, off, ware, desk, plane, amuletSpin: () => amuletSpin, candleFl: () => candleFl,
               ORD_DAY, boom: root.userData.boom, P: { ord: ord.position, off: off.position, ware: ware.position, desk: desk.position, plane: plane.position } };
    }
    /* the film's live paint: the code scrolls, the chart climbs, the phone lights */
    let codeAt = 0;
    function filmTick(t) {
      if (getState() !== 'cine' || !film) return;
      const cx = yaw.position.x;
      if (Math.abs(cx - 700) < 30 && t - codeAt > 0.09) {
        codeAt = t;
        const C = film.root.userData.code, [cv, x] = C.cv;
        if (C.pages) { if (ctx.props.screens.code(C.pages[0].c, C.at || 0)) C.pages[0].t.needsUpdate = true; if (ctx.props.screens.log(C.pages[1].c, C.at || 0)) C.pages[1].t.needsUpdate = true; } else {
        C.t++;
        if (!C.lines.length || C.t % 2 === 0) {
          const ind = Math.floor(hash(C.t, 2) * 4) * 12;
          const len = 30 + hash(C.t, 3) * 150;
          const kinds = ['#7fb8ff', '#c9d1d9', '#8fe39a', '#e6b673', '#d58fe0'];
          C.lines.push({ ind, len, col: kinds[Math.floor(hash(C.t, 4) * kinds.length)], len2: hash(C.t, 6) * 60 });
          if (C.lines.length > 26) C.lines.shift();
        }
        x.fillStyle = '#0d1117'; x.fillRect(0, 0, 256, 256);
        C.lines.forEach((l, i) => {
          const y = 8 + i * 9.4;
          x.fillStyle = '#3b4250'; x.fillRect(4, y, 10, 5);
          x.fillStyle = l.col; x.fillRect(20 + l.ind, y, l.len, 5);
          if (l.len2 > 20) { x.fillStyle = '#c9d1d9'; x.fillRect(24 + l.ind + l.len, y, l.len2, 5); }
        });
        x.fillStyle = '#e6edf3'; if ((C.t >> 2) % 2) x.fillRect(20 + (C.lines[C.lines.length - 1].ind), 8 + (C.lines.length) * 9.4, 6, 7);
        C.tex.needsUpdate = true; }
      }
      if (Math.abs(cx - 1000) < 30) {
        const H = film.root.userData.chart, [cv, x] = H.cv;
        H.k = H.at !== undefined ? H.at : Math.min(1, H.k + 0.004);   // v19.0: the film's own clock drives it (a frame count crawled on a slow box)
        if (H.page && ctx.props.screens.orders(H.page.c, H.k)) H.page.t.needsUpdate = true;
        x.fillStyle = '#f5f7fa'; x.fillRect(0, 0, 256, 256);
        x.fillStyle = '#1f2a3a'; x.font = 'bold 20px sans-serif'; x.fillText('DRIVORA · ORDERS', 14, 30);
        x.strokeStyle = '#d0d6de'; x.lineWidth = 1;
        for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(14, 60 + i * 40); x.lineTo(244, 60 + i * 40); x.stroke(); }
        x.strokeStyle = '#1d9a5a'; x.lineWidth = 5; x.beginPath();
        const N = 12;
        for (let i = 0; i <= N * H.k; i++) {
          const px = 14 + i * (230 / N), v = Math.pow(i / N, 1.7) * 0.85 + hash(i, 9) * 0.08;
          const py = 220 - v * 170;
          i ? x.lineTo(px, py) : x.moveTo(px, py);
        }
        x.stroke();
        H.tex.needsUpdate = true;
      }
      if (film.candleFl()) film.candleFl().scale.y = 2.2 + Math.sin(t * 13) * 0.3 + Math.sin(t * 29) * 0.15;
    }

    const readyAt = performance.now();
    return (S = {
      world, noteTex, blockers: blockers(), groundAt, STAIR,
      pileVia: { what: "the private room's door", x: KDOOR.x + 0.4, z: KDOOR.z },   // the Ajarn is behind a scene change (walktest)
      ready: () => (ajarn.ready && other.ready && monk.ready) || performance.now() - readyAt > 12000,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      /* v16.0: barefoot on the sala's planks, shod everywhere else. The
         engine asks every footfall (stepSound); null keeps its own. */
      stepSound: () => { const x = yaw.position.x, z = yaw.position.z;
                         return (pIdx(phase) >= 2 && (inSala(x, z) || inWalk(x, z) || inRoom(x, z))) ? 'barestep' : null; },
      // the chapter's own
      SALA, DAIS, AJ, CUSH, WAIT, WAI, RACK, STALL, GATE, ALT, BODHI, DAIS_TOP, ajarnFace,
      ROOM, RDOOR, RIN, MD, MON, BLESS, WALK, KUTI, KDOOR, HELP, ROOMLIGHT,
      get STOOL_TOP() { return STOOL_TOP; },
      ajarn, other, auntie, assistant, monk, putAjarn, putOther, myShoes, handTray, film,
      /* for the endings: the room's door opened by the scene, and the way out */
      roomDoor: (k) => { roomDoorWant = k; roomDoorK = k; if (roomLeaf) roomLeaf.rotation.y = -k * 1.3; },
      leaveRoom: () => { roomDoorWant = 0; roomDoorK = 0; if (roomLeaf) roomLeaf.rotation.y = 0; if (kit) kit.daylight(null, 0); },
      get phase() { return phase; },
      setPhase, applyPhase, after, dayClock, sayLine,
      info: () => ({ phase, seated, t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard],
                     blessing: !!blessing, entering: !!entering, flicks: blessing ? blessing.flick : null,
                     inRoom: inRoom(yaw.position.x, yaw.position.z), monkArm: +monkArmK.toFixed(2),
                     until: +speak.until.toFixed(2), pending: speak.pending ? speak.pending.name : null,
                     stool: +STOOL_TOP.toFixed(3), ajSeatTop: ajarn.seatTop ? +ajarn.seatTop.toFixed(3) : null,
                     beds: DATA.ambience.beds.map(b => [b[0], +b[1].toFixed(3)]),
                     yant: yantPick, seatAt: [+zoneSeat.position.x.toFixed(2), +zoneSeat.position.z.toFixed(2)] }),
      hotspots,
      updateNotes: (dt, t) => { updateNotes(dt, t); filmTick(t); },
      updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }

