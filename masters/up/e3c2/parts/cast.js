    /* ------------------------------------------------------------- the cast
       THE LAYPEOPLE. Five characters re-posed SITTING ON THE FLOOR (the
       monk's own Sit_Cross_Legged_on_Floor, retargeted in world space by
       tools/retarget.mjs, then simplified for a crowd: masters/v18.0/crowd),
       each dressed in white on a copy of its own texture. A clone is sized
       from its BIND pose (a standing skeleton — the v5.05 law), handed the
       floor take parked on one frame, grounded on its POSED SKIN (v5.21), and
       then its arms are brought into añjali by a two-bone solve (prayArms).
       No mixer runs after that: the pose is the bones' own locals, and only
       a bow, a head or a hero's look writes them again. */
    const KIND = {
      /* v19.6 · CHAD'S CONGREGATION: his four in white (two women, two men,
         Meshy scans on a 28-bone rig), kneeling on Mixamo's own PRAYING take
         and turning their heads on its KNEELING IDLE — both applied to each
         rig by tools/retarget.mjs --align --hips (docs/V19.6-CONGREGATION.md).
         `kneel` names the take a head turns on; `own`: already dressed white */
      /* v20.0 (Chad: "some have their palms facing up to their face, some
         have the proper hands cupped in prayer position. Remove those that
         have their palms facing up ... only use a mix of those 2 correct
         models"): photographed on the praying take at five points of its
         loop, woman 1 and man 1 hold their palms UP toward the face the whole
         way and woman 2 and man 2 hold them PRESSED TOGETHER the whole way —
         the retarget keeps each rig's own wrist twist, and only these two
         rigs' twists land on añjali. cg_woman1/cg_man1 (and their close
         cuts) leave the chapter; their files stay in git and masters/v19.8. */
      cg_woman2:   { h: 1.57, take: 'pray', kneel: 'kneel', own: true },
      cg_man2:     { h: 1.69, take: 'pray', kneel: 'kneel', own: true },
      // the four nearest him at close detail (48k triangles, 2048 sheets): the woman beside him and Yai are the woman, the man beside Yai and the man in front the man
      cg_woman2hd: { h: 1.57, take: 'pray', kneel: 'kneel', own: true },
      cg_man2hd:   { h: 1.69, take: 'pray', kneel: 'kneel', own: true },
      monkrow:      { h: 1.70, take: 'Sit_Cross_Legged_on_Floor' }
    };
    function parseOnce(key) {
      if (!parsedGlb.has(key)) {
        parsedGlb.set(key, assetBytes(key).then(BUF => new Promise((res, rej) =>
          new GLTFLoader().parse(BUF, '', (gltf) => {
            rescueTextures(gltf, BUF);
            res({ scene: gltf.scene, animations: gltf.animations });
          }, rej))));
      }
      return parsedGlb.get(key);
    }
    /* white clothes on a copy of each kind's sheet: every pixel that is not
       skin and not hair goes to a warm white at its own brightness. One copy
       per KIND (every clone of a kind shares it). */
    const whiteCache = new Map();
    /* which texels of a sheet are SKIN (1) or DARK (2: hair, trousers, the
       empty atlas) — everything else is cloth and goes white. Hue alone left
       blotches: a print or a check with skin-hued threads (the first
       photographs had pink and brown flecks all over the white shirts). So a
       texel is skin only when, among the non-dark texels of a 13x13 window
       round it, most are skin-coloured — a skin island stays whole right to
       its edge against the empty atlas, a pattern falls away. Prototyped on
       the five sheets offline before it went in (masters/v18.0 notes). */
    function skinMap(p, W, Hh) {
      const N = W * Hh, raw = new Uint8Array(N);
      for (let n = 0, i = 0; n < N; n++, i += 4) {
        const r = p[i], g = p[i + 1], b = p[i + 2], L = 0.30 * r + 0.59 * g + 0.11 * b;
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx ? (mx - mn) / mx : 0;
        let hue = 0;
        if (mx !== mn) hue = mx === r ? 60 * (((g - b) / (mx - mn)) % 6) : mx === g ? 60 * ((b - r) / (mx - mn) + 2) : 60 * ((r - g) / (mx - mn) + 4);
        if (hue < 0) hue += 360;
        if (L < 42 && !(L > 14 && hue >= 48 && hue <= 110 && sat > 0.28)) raw[n] = 2;   // v18.5: not the olive of a shirt in the scan's own shadow
        else if (hue >= 4 && hue <= 38 && sat > 0.21 && sat < 0.66 && L > 58 && r > g + 10) raw[n] = 1;
      }
      const R = 6, out = new Uint8Array(N), W1 = W + 1;
      const integ = (cls) => { const S = new Int32Array(W1 * (Hh + 1));
        for (let y = 0; y < Hh; y++) { let row = 0; for (let x = 0; x < W; x++) { row += raw[y * W + x] === cls ? 1 : 0; S[(y + 1) * W1 + x + 1] = S[y * W1 + x + 1] + row; } }
        return S; };
      const S0 = integ(0), S1 = integ(1);
      const box = (S, x0, y0, x1, y1) => S[y1 * W1 + x1] - S[y0 * W1 + x1] - S[y1 * W1 + x0] + S[y0 * W1 + x0];
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
        const n = y * W + x;
        if (raw[n] === 2) { out[n] = 2; continue; }
        const x0 = Math.max(0, x - R), y0 = Math.max(0, y - R), x1 = Math.min(W, x + R + 1), y1 = Math.min(Hh, y + R + 1);
        const sk = box(S1, x0, y0, x1, y1), cl = box(S0, x0, y0, x1, y1);
        if (raw[n] === 1 ? sk > (sk + cl) * 0.62 : sk > (sk + cl) * 0.9) out[n] = 1;   // a cloth texel deep in skin is skin too (a pore, a shadow)
      }
      return out;
    }
    const whiteGeos = new Map();
    /* v19.2: each bone's BODY REGION (1 head and neck, 2 hands, 3 legs, 0 the
       rest), kept on the geometry so coverLabels can decide an island by where
       on the body it is — the colour test alone has failed three photographic
       passes (white specks in hair, a white patch across an eye, white
       fingertips, saw-toothed collars) */
    function boneRegions(mesh) {
      const geo = mesh && mesh.geometry;
      if (!geo || geo.userData.boneCls || !mesh.skeleton) return;
      geo.userData.boneCls = Uint8Array.from(mesh.skeleton.bones, (b) => {
        const n = b.name;
        if (/head|neck|jaw|eye/i.test(n)) return 1;
        if (/hand|finger|thumb|index|middle|ring|pinky/i.test(n) && !/forearm/i.test(n)) return 2;
        if (/leg|thigh|knee|calf|shin/i.test(n) && !/foot|toe/i.test(n)) return 3;
        return 0;
      });
    }
    function whiteOf(m, geo, mesh) {
      if (mesh) boneRegions(mesh);
      if (geo && geo.isBufferGeometry) { const gs = whiteGeos.get(m) || []; if (!gs.includes(geo)) gs.push(geo); whiteGeos.set(m, gs); }
      if (whiteCache.has(m)) return whiteCache.get(m);
      const c = m.clone();
      c.roughness = 0.85; c.metalness = 0;
      owned.push({ dispose: () => c.dispose() });
      whiteCache.set(m, c);
      /* the sheet may not have decoded yet when the first clone of a kind is
         dressed (the loader hands textures over asynchronously), so the
         recolour waits for its image rather than giving up on it — the first
         photographs had every admin tee still in olive */
      const paint = (tries) => {
        if (!alive) return;
        const img = m.map && m.map.image;
        if (!img || !img.width) { if (m.map && tries < 150) setTimeout(() => paint(tries + 1), 200); return; }
        try {
          const W = img.width, Hh = img.height, cv = document.createElement('canvas');
          cv.width = W; cv.height = Hh;
          const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
          const d = x.getImageData(0, 0, W, Hh), p = d.data;
          const cls = skinMap(p, W, Hh);
          /* v18.5: WHITE SPECKS IN EVERY HEAD OF HAIR. The scan baked
             olive flecks into its hair (and its padding follows each island
             in the island's own colours), and an olive fleck is "not skin,
             not dark", so it went white with the shirt: specks along every
             hairline, plain at the distance he kneels from the next row.
             The decision is made per UV island now (coverLabels). */
          const lab = coverLabels(cls, W, Hh, whiteGeos.get(m));
          for (let i = 0, n = 0; i < p.length; i += 4, n++) {
            if (lab[n]) continue;                         // skin, and the dark of hair and trousers, stay
            const L = 0.30 * p[i] + 0.59 * p[i + 1] + 0.11 * p[i + 2];
            const v = Math.min(255, 188 + L * 0.30);   // v19.2: darks lifted (172 + 0.4L left black shorts a grey 180 under the dusk light — not white)
            p[i] = v; p[i + 1] = v * 0.988; p[i + 2] = v * 0.955;
          }
          x.putImageData(d, 0, 0);
          const t = new THREE.CanvasTexture(cv);
          t.colorSpace = m.map.colorSpace; t.flipY = m.map.flipY; t.wrapS = m.map.wrapS; t.wrapT = m.map.wrapT;
          t.anisotropy = 4; madeTex.push(t); c.map = t; c.needsUpdate = true;
        } catch (err) { console.warn('white recolour failed', err); }
      };
      setTimeout(() => paint(0), 0);   // after the whole model has registered its meshes
      return c;
    }
    /* each texel's class, decided per UV ISLAND and spread into the padding.
       An island is a connected run of triangles in UV space (vertices are
       split at UV seams, so the index graph's components are the islands).
       In an island that is mostly hair or trousers or skin — under a fifth
       shirt-coloured — a shirt-coloured texel with hair (and skin) all round
       it is a fleck the scan baked into the hair, and keeps its own colour;
       everything else shirt-coloured goes white.
       Every texel no triangle covers takes the class of the nearest one that
       is covered (a breadth-first fill), so padding follows its island.
       With no UVs, the classes as they were. */
    function coverLabels(cls, W, Hh, geos) {
      if (!geos || !geos.length) return cls;
      const N = W * Hh, isl = new Int32Array(N).fill(-1);
      const cloth = [], tot = [], trg = new Uint8Array(N);   // trg: each texel's TRIANGLE region (v19.2, below)
      let base = 0;
      for (const geo of geos) {
        const uv = geo.attributes.uv; if (!uv) continue;
        const idx = geo.index, nV = uv.count, nT = (idx ? idx.count : nV) / 3;
        const par = new Int32Array(nV); for (let i = 0; i < nV; i++) par[i] = i;
        const find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
        const vi = (t, k) => idx ? idx.getX(t * 3 + k) : t * 3 + k;
        for (let t = 0; t < nT; t++) { const a0 = find(vi(t, 0)), a1 = find(vi(t, 1)), a2 = find(vi(t, 2)); par[a1] = a0; par[find(a2)] = a0; }
        const ids = new Map();
        const sI = geo.attributes.skinIndex, sW = geo.attributes.skinWeight, bc = geo.userData.boneCls;
        for (let t = 0; t < nT; t++) {
          const a = vi(t, 0), b = vi(t, 1), c2 = vi(t, 2), r = find(a);
          if (!ids.has(r)) { ids.set(r, base + ids.size); cloth.push(0); tot.push(0); }
          const id = ids.get(r), tw = [0, 0, 0, 0];   // [all, head, hand, leg] skin weight on this triangle
          if (sI && sW && bc) for (const v of [a, b, c2]) for (let k = 0; k < 4; k++) {
            const w = sW.getComponent(v, k); if (!w) continue;
            const cl = bc[sI.getComponent(v, k)] || 0; tw[0] += w; if (cl) tw[cl] += w;
          }
          let rg = !tw[0] ? 0 : tw[1] + tw[2] > tw[0] * 0.5 ? 1 : tw[3] > tw[0] * 0.5 ? 2 : 3;
          const ax = uv.getX(a) * W, ay = uv.getY(a) * Hh, bx = uv.getX(b) * W, by = uv.getY(b) * Hh, cx = uv.getX(c2) * W, cy = uv.getY(c2) * Hh;
          const x0 = Math.max(0, Math.floor(Math.min(ax, bx, cx))), x1 = Math.min(W - 1, Math.ceil(Math.max(ax, bx, cx)));
          const y0 = Math.max(0, Math.floor(Math.min(ay, by, cy))), y1 = Math.min(Hh - 1, Math.ceil(Math.max(ay, by, cy)));
          for (const [vx, vy] of [[ax, ay], [bx, by], [cx, cy]]) {
            const qx = Math.min(W - 1, Math.max(0, vx | 0)), qy = Math.min(Hh - 1, Math.max(0, vy | 0)); isl[qy * W + qx] = id; trg[qy * W + qx] = rg;
          }
          const den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
          if (Math.abs(den) < 1e-9) continue;
          /* v19.2: a SLIVER — a hair-thin triangle whose UVs run hundreds of
             texels across the sheet (the scans' exports carry them at seams).
             Painted by its own region it drew white lines straight across the
             man in front's face and specks through his hair; it covers no
             surface anyone sees, so it decides nothing */
          const Lm = Math.max(Math.hypot(bx - ax, by - ay), Math.hypot(cx - bx, cy - by), Math.hypot(ax - cx, ay - cy));
          if (Lm > W * 0.04 && Math.abs(den) < Lm * Lm * 0.06) continue;
          const inside = (x, y) => { const px = x + 0.5, py = y + 0.5;
            const l1 = ((by - cy) * (px - cx) + (cx - bx) * (py - cy)) / den, l2 = ((cy - ay) * (px - cx) + (ax - cx) * (py - cy)) / den;
            return l1 >= -0.02 && l2 >= -0.02 && 1 - l1 - l2 >= -0.02; };
          if (rg === 3) {                     // a garment triangle is decided on its own texels
            let nt = 0, ns = 0, nd = 0;
            for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inside(x, y)) { nt++; const c = cls[y * W + x]; if (c === 1) ns++; else if (c === 2) nd++; }
            if (nt) rg = ns >= nt * 0.45 ? 3 : nd >= nt * 0.6 && tw[1] > tw[0] * 0.02 ? 5 : 4;
          }
          for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inside(x, y)) { isl[y * W + x] = id; trg[y * W + x] = rg; }
        }
        base += ids.size;
      }
      if (!base) return cls;
      for (let n = 0; n < N; n++) { const id = isl[n]; if (id < 0) continue; tot[id]++; if (!cls[n]) cloth[id]++; }
      const W1 = W + 1, I1 = new Int32Array(W1 * (Hh + 1)), I2 = new Int32Array(W1 * (Hh + 1));
      for (let y = 0; y < Hh; y++) { let r1 = 0, r2 = 0; for (let x = 0; x < W; x++) { const c = cls[y * W + x]; r1 += c === 1 ? 1 : 0; r2 += c === 2 ? 1 : 0;
        I1[(y + 1) * W1 + x + 1] = I1[y * W1 + x + 1] + r1; I2[(y + 1) * W1 + x + 1] = I2[y * W1 + x + 1] + r2; } }
      const R = Math.max(2, Math.round(W / 170));
      const fleck = (n) => {          // a shirt-coloured texel with hair (and skin) all round it
        const x = n % W, y = (n / W) | 0, x0 = Math.max(0, x - R), y0 = Math.max(0, y - R), x1 = Math.min(W, x + R + 1), y1 = Math.min(Hh, y + R + 1);
        const A = (x1 - x0) * (y1 - y0), bx = (I) => I[y1 * W1 + x1] - I[y0 * W1 + x1] - I[y1 * W1 + x0] + I[y0 * W1 + x0];
        const dk = bx(I2), sk = bx(I1);
        return dk >= A * 0.3 && dk + sk >= A * 0.7;
      };
      const lab = new Uint8Array(N), seen = new Uint8Array(N), q = new Int32Array(N);
      let qh = 0, qt = 0;
      /* v19.2: decided by where on the body each TRIANGLE is, from its skin
         weights — an island was too coarse, because the Meshy scans pack a
         face, a neck and half a blouse into one island (Yai's printed blouse
         stayed grey, the island being mostly head). 1 HEAD, NECK and HANDS
         keep every texel (hair, faces, ears, nails — never cloth). 2 LEGS go
         white whole, knees and shins too (white trousers and sarongs to the
         ankle, as an evening chant is dressed; the feet are their own bones).
         The rest is GARMENT, decided on the triangle's own texels: 3 mostly
         skin (a bare arm, a neckline) keeps its skin and its shadows; 5 mostly
         dark with any head weight (hair down the back) keeps the dark; 4
         anything else goes white whole, the print's skin-hued flecks with it.
         0 no weights: the colour test by island, as before. */
      for (let n = 0; n < N; n++) {
        const id = isl[n]; if (id < 0) continue;
        const rg = trg[n], c = cls[n];
        lab[n] = rg === 1 ? 1 : rg === 2 || rg === 4 ? 0 : rg === 3 ? c : rg === 5 ? (c === 2 ? 2 : 0)
               : cloth[id] > tot[id] * 0.8 ? (c === 1 ? 1 : 0) : c || (cloth[id] < tot[id] * 0.2 && fleck(n) ? 2 : 0);
        seen[n] = 1; q[qt++] = n;
      }
      while (qh < qt) {
        const n = q[qh++], x = n % W, y = (n / W) | 0, l = lab[n];
        if (x > 0 && !seen[n - 1]) { seen[n - 1] = 1; lab[n - 1] = l; q[qt++] = n - 1; }
        if (x < W - 1 && !seen[n + 1]) { seen[n + 1] = 1; lab[n + 1] = l; q[qt++] = n + 1; }
        if (y > 0 && !seen[n - W]) { seen[n - W] = 1; lab[n - W] = l; q[qt++] = n - W; }
        if (y < Hh - 1 && !seen[n + W]) { seen[n + W] = 1; lab[n + W] = l; q[qt++] = n + W; }
      }
      return lab;
    }
    /* a monk's robe: saffron on a copy of the monk's own sheet is already
       his; the crowd monk keeps its own colours */
    const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
    const boneOf = (r, re) => r.bones.find(b => re.test(b.name)) || null;
    const sitShadowG = new THREE.PlaneGeometry(0.95, 0.85);
    const sitShadowM = new THREE.MeshBasicMaterial({ map: tex(makeContactShadow(THREE, cnv)), color: 0x000000, transparent: true, opacity: 0.62, depthWrite: false });
    function mkSitter(key, x, z, ry, o = {}) {
      const group = new THREE.Group(); group.position.set(x, o.y || 0, z); group.rotation.y = ry; (o.parent || world).add(group);
      const H0 = (o.h || KIND[key].h) * 0.55;
      const proxy = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, Math.max(0.1, H0 - 0.4), 4, 8), matProxy);
      /* (v21.16: never drawn — a capsule was a block of a person; until the model lands, and for good if it never does,
         the mat stays empty: Chad's rule, no block figures anywhere) */
      proxy.position.y = H0 / 2 + 0.1; proxy.castShadow = false; proxy.visible = false; group.add(proxy);
      /* v19.2: a CONTACT SHADOW painted under every sitter, on a phone as on a
         desktop — LOW casts no shadows at all, so nobody touched the floor
         (the v9.3 law: a body that measures right still floats without the
         dark where it meets the ground). One shared plane and texture. */
      if (o.shadow !== false) { const cs = new THREE.Mesh(sitShadowG, sitShadowM); const k = (o.h || KIND[key].h) / 1.6;
        cs.scale.set(k, k, 1); cs.rotation.x = -Math.PI / 2; cs.position.set(0, 0.011, 0.04); cs.renderOrder = 1; group.add(cs); }
      const r = { key, group, proxy, model: null, bones: [], head: null, headRest: null, spine: [], lookYaw: 0, lookPitch: 0,
                  lookW: 0, lookTo: 0, bow: 0, bowRest: null, ready: false, x, z, ry };
      parseOnce(key).then((gltf) => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        g.traverse(o2 => {
          if (o2.isBone) r.bones.push(o2);
          if (!o2.isMesh) return;
          o2.castShadow = !LOW && !!o.cast; o2.receiveShadow = false;
          if (o.white !== false && !(KIND[key] && KIND[key].own)) o2.material = Array.isArray(o2.material) ? o2.material.map(mm => whiteOf(mm, o2.geometry, o2)) : whiteOf(o2.material, o2.geometry, o2);
          /* v19.8: Chad's congregation draws its colour WITHOUT mipmaps — the
             v5.11 law (zavNoMip) for the same kind of atlas. Their scans pack
             patches of black hair flush against white shirt patches with no
             gap between, so every shrunken copy of the sheet averages the two
             into a white line along the hair. tools/chartfix.mjs took the
             two-texel patches and the borders off the edge at the prep (masters/
             v19.8); what a mipmap still reaches, plain bilinear sampling does
             not. The normal maps keep theirs. */
          if (KIND[key] && KIND[key].own) for (const mm of [].concat(o2.material)) { const t = mm && mm.map;
            if (t && t.generateMipmaps !== false) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } }
          o2.frustumCulled = true;
          if (o2.isSkinnedMesh) { const sp = new THREE.Sphere(new THREE.Vector3(0, 0.6, 0), 1.3); o2.boundingSphere = sp.clone(); if (o2.geometry) o2.geometry.boundingSphere = sp.clone(); }
        });
        group.add(g); r.model = g;
        // size from the BIND pose (standing)
        g.updateMatrixWorld(true);
        let lo = Infinity, hi = -Infinity;
        for (const b of r.bones) { b.getWorldPosition(_v); lo = Math.min(lo, _v.y); hi = Math.max(hi, _v.y); }
        const crown = r.bones.some(b => /HeadTop_End|head_end/.test(b.name));
        if (isFinite(lo) && hi > lo) g.scale.multiplyScalar((o.h || KIND[key].h) / ((hi - lo) / (crown ? 1 : 0.935)));
        // the floor take, parked on one frame
        const KN = KIND[key] && KIND[key].kneel;
        const clip = (gltf.animations || []).find(c => c.name === (o.take || KIND[key].take)) || (gltf.animations || [])[0];
        if (clip && KN) {
          /* v19.6: Chad's congregation PLAYS its praying take ("the same praying
             animation pose throughout the audience"), each at its own phase and
             pace so the hall does not move as one; the kneeling idle is ready
             for a head that must turn (animTick) */
          const mixer = new THREE.AnimationMixer(g), act = mixer.clipAction(clip);
          const kc = (gltf.animations || []).find(c => c.name === KN);
          act.play(); act.time = clip.duration * (o.at ?? 0.1); mixer.update(0);
          r.mixer = mixer; r.acts = { pray: act, kneel: kc ? mixer.clipAction(kc) : act }; r.takeNow = 'pray';
          r.rate = 0.9 + hash(x * 7.1, z * 3.3) * 0.2; r.slot = crowdSlot++;
          owned.push({ dispose: () => mixer.stopAllAction() });
        } else if (clip) {
          const mixer = new THREE.AnimationMixer(g), act = mixer.clipAction(clip);
          act.play(); act.time = clip.duration * (o.at ?? 0.1); act.paused = true; mixer.update(0);
          owned.push({ dispose: () => mixer.stopAllAction() });
        }
        g.updateMatrixWorld(true);
        /* grounded on the posed skin (what is actually on the floor) —
           v19.2: on the SEAT. The lowest point of the retargeted floor take is
           the crossed ankles, and grounding those left every seat 3–7 cm over
           the mat; the seat (the skin the hips carry) now rests a few mm into
           the mat, the ankles at most 4.5 cm under it */
        let sl = Infinity, seat = Infinity;
        g.traverse(o2 => {
          if (!o2.isSkinnedMesh) return;
          o2.skeleton.update();
          const hb = o2.skeleton.bones.map(b => /hips|pelvis/i.test(b.name));
          const sI = o2.geometry.attributes.skinIndex, sW = o2.geometry.attributes.skinWeight;
          const n = o2.geometry.attributes.position.count;
          for (let i = 0; i < n; i += 7) {
            o2.getVertexPosition(i, _v); _v.applyMatrix4(o2.matrixWorld); if (_v.y < sl) sl = _v.y;
            if (sI && sW) { let w = 0; for (let k = 0; k < 4; k++) if (hb[sI.getComponent(i, k)]) w += sW.getComponent(i, k); if (w > 0.5 && _v.y < seat) seat = _v.y; }
          }
        });
        if (isFinite(sl)) {
          const fl = group.position.y;
          /* v19.6: a KNEELING body is on its knees and toes — the lowest skin a
             few mm into the mat (its hips are half a metre up, not on a seat) */
          if (KN) g.position.y += fl - 0.004 - sl;
          else g.position.y += isFinite(seat) ? Math.max(fl - 0.004 - seat, fl - 0.045 - sl) : fl + 0.012 - sl;
        }
        g.updateMatrixWorld(true);
        /* v19.7: THE KNEES STAY PLANTED. The two takes are rooted ~22 cm apart
           (retargeted, each from its own Mixamo file): 'pray' holds the knees
           and hips forward of where 'kneel' does, so a head turn's crossfade
           skated the whole body across its mat on its knees — the review's
           finding, measured on every cg_* file. Each take's knee midpoint is
           read once with that take alone (in the group's frame, where the
           model's position lives) and animTick moves the model by the
           weighted difference, e3c1's rootComp shape (v17.2). The pray pose
           is put back exactly as it was before anything else is measured. */
        if (r.mixer && r.acts.kneel !== r.acts.pray) {
          const legs = r.bones.filter(b => /(Left|Right)Leg(_\d+)?$/.test(b.name));
          if (legs.length === 2) {
            const kneeMid = () => {
              group.updateWorldMatrix(true, true);
              const m = new THREE.Vector3();
              for (const b of legs) m.add(group.worldToLocal(b.getWorldPosition(new THREE.Vector3())));
              return m.multiplyScalar(0.5);
            };
            const pr = r.acts.pray, kn = r.acts.kneel, tp = pr.time;
            const kp = kneeMid();
            pr.stop(); kn.reset(); kn.play(); kn.time = kn.getClip().duration * 0.5; r.mixer.update(0);
            const kk = kneeMid();
            kn.stop(); pr.reset(); pr.play(); pr.time = tp; r.mixer.update(0);
            g.updateMatrixWorld(true);
            r.root0 = g.position.clone();
            r.kneelOff = { x: kk.x - kp.x, z: kk.z - kp.z };
          }
        }
        r.head = boneOf(r, /(^|[^A-Za-z])Head(_\d+)?$|mixamorigHead(_\d+)?$/);
        /* the retargeted floor take leaves some heads tipped back at the
           ceiling (the source's neck is not theirs): stand each head up, a
           little bowed, from its own crown bone — chanting people look down
           at the book, not up at the roof */
        if (r.head) {
          const top = r.head.children.find(ch => ch.isBone && /HeadTop|head_end/i.test(ch.name)) || r.head.children.find(ch => ch.isBone);
          if (top && !KN) {
            const fwd = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry));
            const hp = r.head.getWorldPosition(new THREE.Vector3()), tp = top.getWorldPosition(new THREE.Vector3());
            aimBone(r.head, tp.sub(hp).normalize(), new THREE.Vector3(0, 1, 0).multiplyScalar(Math.cos(o.nod ?? 0.22)).addScaledVector(fwd, Math.sin(o.nod ?? 0.22)).normalize());
            g.updateMatrixWorld(true);
          }
          r.headRest = r.head.quaternion.clone();
          // v19.2: the neck takes part of every look
          if (r.head.parent && r.head.parent.isBone && /neck/i.test(r.head.parent.name)) { r.neck = r.head.parent; r.neckRest = r.neck.quaternion.clone(); }
        }
        /* v19.2: the spine by HIERARCHY, lowest first — by name the Meshy rigs
           (Hips > Spine02 > Spine01 > Spine) gave their CHEST the bow's big
           share, so the women folded at the neck while the men bowed from the
           waist */
        { const hips = r.bones.find(b => b.children.some(ch => ch.isBone && /spine/i.test(ch.name)));
          const s0 = hips && hips.children.find(ch => ch.isBone && /spine/i.test(ch.name));
          const s1 = s0 && s0.children.find(ch => ch.isBone && /spine/i.test(ch.name));
          r.spine = s0 ? [s0, s1].filter(Boolean) : [boneOf(r, /Spine(_\d+)?$/), boneOf(r, /Spine1(_\d+)?$|Spine01(_\d+)?$/)].filter(Boolean); }
        if (o.pray !== false && !KN) prayArms(r);           // (v19.6: the praying take IS the prayer)
        r.bowRest = r.spine.map(b => ({ b, q: b.quaternion.clone() }));
        /* v19.6: a playing take rewrites these bones every frame, so their
           "rest" is the take's own pose THIS frame — kept here, refreshed by
           animTick, and read by the look and the bow (which lay on top) */
        if (r.mixer) {
          r.clipPose = new Map();
          for (const b of [r.head, r.neck, ...r.spine]) if (b) r.clipPose.set(b, b.quaternion.clone());
          if (r.head) r.headRest = r.clipPose.get(r.head);
          if (r.neck) r.neckRest = r.clipPose.get(r.neck);
          r.bowRest = r.spine.map(b => ({ b, q: r.clipPose.get(b) }));
        }
        /* v18.5: THE CULLING SPHERE, IN THE MESH'S OWN SPACE. The one set above
           is 1.3 m only where a mesh's world scale is 1 — the Meshy women's
           mesh hangs under an Armature at 0.01, so theirs was 1.3 CENTIMETRES,
           and grounding then put it under the floor: thirteen of the
           twenty-three sitters (the woman beside him and Yai among them) were
           culled whenever that point left the frame. Now a 1.3 m sphere round
           the body, wherever and at whatever scale the mesh is. */
        g.updateMatrixWorld(true);
        const wc = group.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.6, 0));
        g.traverse(o2 => {
          if (!o2.isSkinnedMesh) return;
          const inv = o2.matrixWorld.clone().invert(), ws = o2.getWorldScale(new THREE.Vector3());
          const sp = new THREE.Sphere(wc.clone().applyMatrix4(inv), 1.3 / Math.max(1e-6, Math.min(ws.x, ws.y, ws.z)));
          o2.boundingSphere = sp; if (o2.geometry) o2.geometry.boundingSphere = sp.clone();
        });
        proxy.visible = false; r.ready = true;
        if (o.then) o.then(r);
        redoShadows();
      }).catch(err => { console.warn(key + ' failed to load', err); ctx.loadFail && ctx.loadFail(key, err); r.ready = true; });
      return r;
    }
    /* AÑJALI by a two-bone solve, once, in world space: each hand is put in
       front of the chest, a palm's breadth apart, the elbow falling down and
       out (a pole below and outside the shoulder), and the hand turned so its
       fingers point up. Solved on the parked pose, and then left alone. */
    function prayArms(r) {
      const g = r.model; if (!g) return;
      g.updateMatrixWorld(true);
      const fwd = new THREE.Vector3(Math.sin(r.ry), 0, Math.cos(r.ry));
      const side = new THREE.Vector3(fwd.z, 0, -fwd.x);              // the rig's LEFT
      /* v19.2: a rig whose hands carry no finger bone (the Meshy women —
         the woman beside him, Yai, every granny) RESTS ITS HANDS ON ITS
         THIGHS instead of praying: the hand could only be aimed along the
         forearm, and the take's bent wrist crossed one hand 6.5 cm through
         the other at 37° — the women nearest the lens looked broken. Apart,
         nothing can cross, and a resting hand IS aimed along its forearm.
         (Left in the take's own pose they held their arms out like wings.) */
      const hbL = boneOf(r, /LeftHand(_\d+)?$/), lap = !!(hbL && !hbL.children.some(ch => ch.isBone));
      const chestB = boneOf(r, /LeftShoulder(_\d+)?$/);
      const chest = chestB && chestB.parent ? chestB.parent : null;
      if (!chest) return;
      chest.getWorldPosition(_v3);
      const up = new THREE.Vector3(0, 1, 0);
      for (const sd of [1, -1]) {
        const S = sd > 0 ? 'Left' : 'Right';
        const arm = boneOf(r, new RegExp(S + 'Arm(_\\d+)?$')), fore = boneOf(r, new RegExp(S + 'ForeArm(_\\d+)?$')), hand = boneOf(r, new RegExp(S + 'Hand(_\\d+)?$'));
        if (!arm || !fore || !hand) continue;
        const tip = hand.children.find(ch => ch.isBone);
        /* v20.0: THE PALMS PRESSED TOGETHER (Chad: "The monks in the praying
           position, have their palms open to the front"). The solve aimed
           each hand's LENGTH up and never set its TWIST, so the hands rose
           with their palms to the hall and crossed. Now each hand's own palm
           is measured off the mesh (palmOf), the hand is turned on its long
           axis until that palm faces the other hand (palmTo), and the arms
           are solved a second time with the wrists exactly as far apart as
           the two palms' own thickness (palmReach) — so they meet. */
        const pl = lap ? null : palmOf(r, hand, tip, S);
        const inward = side.clone().multiplyScalar(-sd);              // toward the other hand
        const solve = (spread) => {
          const sh = arm.getWorldPosition(new THREE.Vector3()), el = fore.getWorldPosition(new THREE.Vector3()), wr = hand.getWorldPosition(new THREE.Vector3());
          const a = sh.distanceTo(el), b = el.distanceTo(wr);
          const T0 = lap ? _v3.clone().addScaledVector(fwd, 0.16 + a * 0.45).addScaledVector(up, -0.40).addScaledVector(side, sd * 0.15)
                         : _v3.clone().addScaledVector(fwd, 0.10 + a * 0.55).addScaledVector(up, -0.09).addScaledVector(side, sd * spread);
          const dvec = T0.clone().sub(sh); let dl = dvec.length();
          dl = Math.min(Math.max(dl, Math.abs(a - b) + 0.01), a + b - 0.005);
          const dir = dvec.normalize();
          const pole = up.clone().multiplyScalar(-1).addScaledVector(side, sd * 0.55).addScaledVector(fwd, -0.15).normalize();
          const n = pole.addScaledVector(dir, -pole.dot(dir)).normalize();
          const cosA = (a * a + dl * dl - b * b) / (2 * a * dl), sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
          const elbow = sh.clone().addScaledVector(dir, a * cosA).addScaledVector(n, a * sinA);
          aimBone(arm, el.clone().sub(sh).normalize(), elbow.clone().sub(sh).normalize());
          g.updateMatrixWorld(true);
          const el2 = fore.getWorldPosition(new THREE.Vector3()), wr2 = hand.getWorldPosition(new THREE.Vector3());
          const T1 = sh.clone().addScaledVector(dir, dl);
          aimBone(fore, wr2.clone().sub(el2).normalize(), T1.clone().sub(el2).normalize());
          g.updateMatrixWorld(true);
          // the hand: its own length runs on from the forearm; point it up and a little forward
          // (v20.0: pressed palms point the SAME way — the old inward lean crossed the fingers)
          const el3 = fore.getWorldPosition(new THREE.Vector3()), wr3 = hand.getWorldPosition(new THREE.Vector3());
          const hdir = tip ? tip.getWorldPosition(new THREE.Vector3()).sub(wr3).normalize() : wr3.clone().sub(el3).normalize();
          aimBone(hand, hdir, lap ? fwd.clone().multiplyScalar(0.85).addScaledVector(up, -0.5).normalize()
                                  : up.clone().multiplyScalar(0.92).addScaledVector(fwd, 0.25).addScaledVector(side, pl ? 0 : -sd * 0.12).normalize());
          g.updateMatrixWorld(true);
          if (pl) { palmTo(hand, pl, inward); g.updateMatrixWorld(true); }
        };
        solve(0.035);
        if (pl) solve(palmReach(hand, pl, inward) + PALM_GAP);
      }
    }
    /* v20.0 · A HAND'S OWN PALM, measured once per rig and side: every vertex
       the hand (and its tip bone) carries, in the hand bone's own frame —
       where it never moves, whatever the pose. The finger axis is the bone
       to its tip; the hand is flat, so across it the widest spread is the
       line of the knuckles and the narrowest is THROUGH the palm. Which face
       is the palm comes from the thumb (the one long tail across the hand,
       its skew) and the handedness: a right palm is thumb × fingers, a left
       one fingers × thumb. Checked against the scan's own A-pose, where a
       palm faces its thigh: the thumb rule agrees on both hands (0.99). The
       fingers' curl (fingertips toward the palm) is measured too, for the
       probe only — on Chad's monk it DISAGREES on the left hand, so it is
       not used. Measured in the hall: each hand's flat now lies 0.99–1.00
       along the line between them, the fingertips meeting and the palms
       cupped (stage.palms() reports what was measured). */
    const palmCache = new Map();
    const PALM_GAP = 0.002;          // between the two palms, each side of the middle
    function palmOf(r, hand, tip, S) {
      const ck = r.key + ':' + S;
      if (palmCache.has(ck)) return palmCache.get(ck);
      r.model.updateMatrixWorld(true);
      const pts = [];
      r.model.traverse(o => {
        if (!o.isSkinnedMesh || !o.skeleton) return;
        const bi = o.skeleton.bones.indexOf(hand), ti = tip ? o.skeleton.bones.indexOf(tip) : -1;
        const sI = o.geometry.attributes.skinIndex, sW = o.geometry.attributes.skinWeight;
        if (bi < 0 || !sI || !sW) return;
        o.skeleton.update();
        const n = o.geometry.attributes.position.count;
        for (let i = 0; i < n; i++) {
          let w = 0; for (let k = 0; k < 4; k++) { const j = sI.getComponent(i, k); if (j === bi || (ti >= 0 && j === ti)) w += sW.getComponent(i, k); }
          if (w < 0.6) continue;
          o.getVertexPosition(i, _v); _v.applyMatrix4(o.matrixWorld);
          pts.push(hand.worldToLocal(_v.clone()));
        }
      });
      if (pts.length < 30) { palmCache.set(ck, null); return null; }
      const f = (tip ? tip.position.clone() : new THREE.Vector3(0, 1, 0)).normalize();
      const m = new THREE.Vector3(); for (const p of pts) m.add(p); m.multiplyScalar(1 / pts.length);
      const e1 = new THREE.Vector3(1, 0, 0); if (Math.abs(e1.dot(f)) > 0.9) e1.set(0, 0, 1);
      e1.addScaledVector(f, -e1.dot(f)).normalize();
      const e2 = new THREE.Vector3().crossVectors(f, e1), d = new THREE.Vector3();
      let saa = 0, sab = 0, sbb = 0;
      for (const p of pts) { d.subVectors(p, m); const a = d.dot(e1), b = d.dot(e2); saa += a * a; sab += a * b; sbb += b * b; }
      const th = 0.5 * Math.atan2(2 * sab, saa - sbb);
      const w = e1.clone().multiplyScalar(Math.cos(th)).addScaledVector(e2, Math.sin(th));      // across the knuckles
      let s3 = 0; for (const p of pts) { const x = d.subVectors(p, m).dot(w); s3 += x * x * x; }
      const thumb = w.clone().multiplyScalar(s3 < 0 ? -1 : 1);
      const palm = S === 'Left' ? new THREE.Vector3().crossVectors(f, thumb) : new THREE.Vector3().crossVectors(thumb, f);
      palm.normalize();
      // the curl, for the probe: the far quarter of the hand against its middle, along the palm
      const ts = pts.map(p => d.subVectors(p, m).dot(f)).sort((x, y) => x - y);
      const tFar = ts[Math.floor(ts.length * 0.75)], tMid0 = ts[Math.floor(ts.length * 0.25)], tMid1 = ts[Math.floor(ts.length * 0.6)];
      let cf = 0, nf = 0, cm = 0, nm = 0;
      for (const p of pts) { d.subVectors(p, m); const t = d.dot(f), y = d.dot(palm); if (t >= tFar) { cf += y; nf++; } else if (t >= tMid0 && t <= tMid1) { cm += y; nm++; } }
      const out = { pts: pts.filter((_, i) => i % 2 === 0), f, palm, curlAgrees: (nf && nm) ? (cf / nf - cm / nm) > 0 : null, n: pts.length };
      palmCache.set(ck, out);
      return out;
    }
    // turn the hand on its own long axis until its palm faces `inward`
    function palmTo(hand, pl, inward) {
      const hq = hand.getWorldQuaternion(new THREE.Quaternion());
      const F = pl.f.clone().applyQuaternion(hq).normalize();
      const N = pl.palm.clone().applyQuaternion(hq), T = inward.clone();
      N.addScaledVector(F, -N.dot(F)); T.addScaledVector(F, -T.dot(F));
      if (N.lengthSq() < 1e-8 || T.lengthSq() < 1e-8) return;
      N.normalize(); T.normalize();
      const ang = Math.atan2(new THREE.Vector3().crossVectors(N, T).dot(F), N.dot(T));
      _q.setFromAxisAngle(F, ang);
      hand.getWorldQuaternion(_q2); _q2.premultiply(_q);
      const pq = hand.parent ? hand.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion();
      hand.quaternion.copy(pq.invert().multiply(_q2));
    }
    // how far the palm's face stands from the wrist bone, toward the other hand
    function palmReach(hand, pl, inward) {
      hand.updateWorldMatrix(true, false);
      const wr = hand.getWorldPosition(new THREE.Vector3()), q = [];
      for (const p of pl.pts) q.push(_v.copy(p).applyMatrix4(hand.matrixWorld).sub(wr).dot(inward));
      q.sort((x, y) => x - y);
      return Math.max(0.005, q[Math.floor(q.length * 0.97)] || 0);    // the face, not the one vertex furthest out
    }
    // turn a bone so that a world direction `from` (its child, now) becomes `to`
    function aimBone(bone, from, to) {
      _q.setFromUnitVectors(from, to);
      bone.getWorldQuaternion(_q2);
      _q2.premultiply(_q);
      const pq = bone.parent ? bone.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion();
      bone.quaternion.copy(pq.invert().multiply(_q2));
    }
    /* a head's look: ABSOLUTE from its rest (never stacked on itself — the
       v11.5 law; no mixer runs here to put it back) */
    const _e = new THREE.Euler();
    /* v19.2: THE LOOK IN WORLD SPACE. The head turned about its own bone's
       local axis, which on the Meshy rigs leans 18–22° off the head's up and
       further by the nod — so a woman turning to him cocked her head 32°
       onto her shoulder and tipped her chin up; the shoulders' 35% came on
       top of the head's full turn, so every look overshot him; and the row
       IN FRONT, clamped at 72°, stared at the side wall. Now the bearing is
       SHARED (shoulders 30%, the waist too for someone behind him, the head
       the rest), the head turns about world up and tips to his eye, and a man
       directly in front keeps to the side he started turning to. */
    const _up = new THREE.Vector3(0, 1, 0), _lookD = new THREE.Vector3(), _pAx = new THREE.Vector3(), _q3 = new THREE.Quaternion();
    function spineTurn(r, b, ang) {
      const sp = r.bowRest && r.bowRest.find(p => p.b === b); if (!sp) return;
      const pq = b.parent.getWorldQuaternion(_q2);
      const loc = _pAx.copy(_up).applyQuaternion(pq.invert());
      b.quaternion.copy(sp.q).premultiply(_q.setFromAxisAngle(loc, ang));
    }
    function headTick(r, wdt) {
      if (!r.head || !r.headRest) return;
      r.lookW += (r.lookTo - r.lookW) * (1 - Math.exp(-wdt * 3.2));
      if (r.lookW < 0.002 && r.lookTo === 0) { r.head.quaternion.copy(r.headRest); if (r.neck && r.neckRest) r.neck.quaternion.copy(r.neckRest); r.lookSide = 0; return; }
      const w = r.lookW;
      const dx = yaw.position.x - r.x, dz = yaw.position.z - r.z;
      let a = Math.atan2(dx, dz) - r.ry; while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI;
      if (r.lookSide && Math.abs(a) > 2.4 && Math.sign(a) !== r.lookSide) a += r.lookSide * 2 * Math.PI;   // (no flip across his back)
      r.lookSide = Math.sign(a) || 1;
      const sh = THREE.MathUtils.clamp(a * 0.3, -0.45, 0.45);
      const waist = Math.abs(a) > 1.75 ? Math.sign(a) * Math.min(0.45, Math.abs(a) - 1.55) : 0;
      // the rest shared between the NECK and the head (on the head bone alone a 66° turn stretched the neck into a twisted tube)
      const rem = a - sh - waist, nk = r.neck ? THREE.MathUtils.clamp(rem * 0.45, -0.5, 0.5) : 0;
      const hd = THREE.MathUtils.clamp(rem - nk, -0.85, 0.85);
      if (r.neck && r.neckRest) {
        r.neck.parent.updateWorldMatrix(true, false);
        const npq = r.neck.parent.getWorldQuaternion(_q2);
        r.neck.quaternion.copy(r.neckRest).premultiply(_q.setFromAxisAngle(_pAx.copy(_up).applyQuaternion(npq.invert()), nk * w));
      }
      if (r.bow < 0.01) {
        if (r.spine[0]) spineTurn(r, r.spine[0], waist * w);
        if (r.spine[1]) spineTurn(r, r.spine[1], sh * w);
        r.spineFresh = true;
      }
      // the head: from its rest, about world up, then tipped toward his eye
      r.head.parent.updateWorldMatrix(true, false);
      const pq = r.head.parent.getWorldQuaternion(_q3);
      _q2.copy(pq).multiply(r.headRest);                                  // the rest, in the world
      _q2.premultiply(_q.setFromAxisAngle(_up, hd * w));
      const th = r.ry + (sh + waist + nk + hd) * w;
      _lookD.set(Math.sin(th), 0, Math.cos(th));
      r.head.getWorldPosition(_v); camera.getWorldPosition(_v2);
      const tip = THREE.MathUtils.clamp(Math.atan2(_v2.y - _v.y, Math.hypot(_v2.x - _v.x, _v2.z - _v.z)), -0.35, 0.3);
      _pAx.crossVectors(_lookD, _up).normalize();
      _q2.premultiply(_q.setFromAxisAngle(_pAx, tip * w));
      r.head.quaternion.copy(pq.invert()).multiply(_q2);
    }
    /* the krap: a bow from the waist, hands still together at the chest */
    const _ax = new THREE.Vector3();
    function bowTick(r) {
      if (!r.bowRest || !r.bowRest.length) return;
      if (r.bow < 0.001 && !r.bowWas) return;
      r.bowWas = r.bow > 0.001;
      const side = _ax.set(Math.cos(r.ry), 0, -Math.sin(r.ry));   // the rig's right, in the world
      r.spineFresh = true;
      r.bowRest.forEach((p, i) => {
        const ang = r.bow * (i === 0 ? 0.62 : 0.38);
        const pq = p.b.parent.getWorldQuaternion(_q2);
        const loc = side.clone().applyQuaternion(pq.clone().invert());
        p.b.quaternion.copy(p.q).premultiply(_q.setFromAxisAngle(loc, ang));
      });
    }

    /* the rows: 23 places and his. Three are people in the scene: the woman
       beside him (sitwoman — the hero, nearest the lens), Yai in front of her
       (the granny) with her grandson beside her (the botak recruit, small),
       and the man in front of him. Everyone else is dealt from the four kinds
       on a fixed seed so the rows are varied and the same every load. */
    /* v19.6: the rows are Chad's four and only them (Chad: "completely
       replace ... with only a mix of these 4 models"). The four people the
       scenes direct are the close cuts — the woman beside him and Yai are the
       two women, the man beside Yai and the man in front the two men — and
       every other place is dealt from the four crowd cuts on a fixed seed and
       then SOLVED so doubles sit as far apart as four models allow (v19.7,
       below — the seat-by-seat deal this comment used to promise could not
       keep its promise). v20.0: TWO models now, not four — the woman and
       the man whose hands meet in prayer — so the search lays them out as
       near a checkerboard as the rows allow, and the four who act are two
       of each. */
    const deal = ['cg_woman2', 'cg_man2'];      // v20.0: only the two whose palms meet in prayer (Chad)
    const crowd = [];
    let crowdSlot = 0;
    let neighbour = null, yai = null, kid = null, frontMan = null;
    /* a phone keeps the rows near him — v19.2: the rows IN FRONT of him
       (0–2), which his kneeling view sees; v18's 1–3 kept the row behind him
       and left the front row's mats and stands empty in the middle of his
       frame for the whole chant, fight and peak */
    const keep = (r, c) => !LOW || r <= 2;      // (v19.2: every column — c ≤ 3 left the right of the aisle one man per row)
    const dealt = new Map();                    // "row,col" -> the base model there (crowd or close)
    const base = (k) => k.replace(/hd$/, '');
    const ROLE = new Map([[NEIGH.x + ',' + NEIGH.z, 'cg_woman2'], [YAI.x + ',' + YAI.z, 'cg_woman2'], [KID.x + ',' + KID.z, 'cg_man2'], [FRONT.x + ',' + FRONT.z, 'cg_man2']]);
    /* v19.7: the seats are SOLVED, not dealt one at a time (the v19.6 review:
       seat by seat, a place whose every model was ruled out fell back with no
       check at all — two of one woman 1.00 m apart, a double right behind the
       man beside Yai). v5.29's shape, chapter 3's tent: a balanced deal over
       the free places on a fixed seed, then a swap search over a
       distance-weighted neighbour graph (any two places within 2.6 m, weight
       1/d², three times heavier when one of them is a person the scenes
       direct), swapping two places only when it lowers the same-model cost.
       With four models and a place's eight neighbours some repeat is forced;
       what the search buys is that the nearest pairs go first and the four
       who act keep their doubles furthest away. `seatStats()` reports it. */
    const seats = [];
    for (let r = 0; r < ROWZ.length; r++) for (let c = 0; c < ROWX.length; c++) {
      const x = ROWX[c], z = ROWZ[r];
      if (x === PLACE.x && z === PLACE.z) continue;
      const role = ROLE.get(x + ',' + z) || null;
      if (role || keep(r, c)) seats.push({ r, c, x, z, role, key: role });
    }
    const free = seats.filter(s => !s.role);
    free.forEach((s, i) => { s.key = deal[i % deal.length]; });
    for (let i = free.length - 1; i > 0; i--) { const j = Math.floor(hash(i, 37) * (i + 1)); const t = free[i].key; free[i].key = free[j].key; free[j].key = t; }
    const seatEdges = [];
    for (let i = 0; i < seats.length; i++) for (let j = i + 1; j < seats.length; j++) {
      const d = Math.hypot(seats[i].x - seats[j].x, seats[i].z - seats[j].z);
      if (d < 2.6) seatEdges.push([seats[i], seats[j], (seats[i].role || seats[j].role ? 3 : 1) / (d * d), d]);
    }
    const seatCost = () => { let s = 0; for (const [a, b, w] of seatEdges) if (a.key === b.key) s += w; return s; };
    let seatBest = seatCost();
    for (let pass = 0, better = true; better && pass < 40; pass++) {
      better = false;
      for (let i = 0; i < free.length; i++) for (let j = i + 1; j < free.length; j++) {
        const a = free[i], b = free[j];
        if (a.key === b.key) continue;
        let t = a.key; a.key = b.key; b.key = t;
        const c2 = seatCost();
        if (c2 < seatBest - 1e-9) { seatBest = c2; better = true; } else { t = a.key; a.key = b.key; b.key = t; }
      }
    }
    const seatStats = () => {
      const pairs = (lim) => seatEdges.filter(([a, b, , d]) => d < lim && a.key === b.key).length;
      const kinds = {}; for (const s of seats) kinds[s.key] = (kinds[s.key] || 0) + 1;
      return { seats: seats.length, edges: seatEdges.length, cost: +seatBest.toFixed(3), sameAdjacent: pairs(1.05), sameWithin16: pairs(1.6), sameWithin26: pairs(2.6),
               roleDoublesWithin16: seatEdges.filter(([a, b, , d]) => d < 1.6 && a.key === b.key && (a.role || b.role)).length, kinds };
    };
    for (const s of seats) {
      const { r, c, x, z } = s;
      const jx = (hash(r, c + 11) - 0.5) * 0.08, jz = (hash(r, c + 13) - 0.5) * 0.08, ry = Math.PI + (hash(r, c + 17) - 0.5) * 0.14;
      let p = null;
      if (s.role) {
        p = mkSitter(s.role + 'hd', x, z, Math.PI + (hash(r, c + 19) - 0.5) * 0.12, { cast: true, at: hash(r, c + 23) });
        if (x === NEIGH.x && z === NEIGH.z) neighbour = p; else if (x === YAI.x && z === YAI.z) yai = p;
        else if (x === KID.x && z === KID.z) kid = p; else frontMan = p;
      } else {
        p = mkSitter(s.key, x + jx, z + jz, ry, { at: hash(r, c) });
      }
      dealt.set(r + ',' + c, s.key);
      if (p) { crowd.push(p); p.row = r; p.col = c; }
    }
    // the monks, at crowd detail, facing across the hall
    const monks = MONKS.map((m, i) => (LOW && i % 2) ? null : mkSitter('monkrow', m.x, m.z, -Math.PI / 2, { y: MPLAT.h + 0.06, white: false, pray: true, at: 0.1 + hash(i, 41) * 0.5, cast: false, shadow: false })).filter(Boolean);

    /* ------------------------------------------- THE THEVADA: SHADOW AND GLIMPSE
       Nothing in this chapter has a body but the people. What rises with his
       hands is seen two ways and never straight on: as HIS SHADOW on the floor
       ahead of his mat, thrown by the candle rack behind him — a kneeling man's
       shadow whose arms rise with his hands and on whose head a tiered crown
       grows as they do — and as a faint gold figure at the EDGE of the frame,
       behind him, that is gone when he turns to look at it. Both are drawn on
       a canvas from the same numbers as the hands. */
    const shadowCv = document.createElement('canvas'); shadowCv.width = 256; shadowCv.height = 256;
    const shadowTex = tex(new THREE.CanvasTexture(shadowCv)); shadowTex.colorSpace = THREE.SRGBColorSpace;
    // thrown LONG by the candle rack behind him, from his knees forward across
    // the light mats of the rows ahead — where a shadow reads (first placed
    // short, on the dark stone under the man in front, it never showed)
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3.6), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.0, color: 0x000000 }));
    // v18.5: in the gap beside the man in front (centred on his line, it lay under his body)
    /* v19.2: and ADDED to the world again — v18.5 wrote that note into the
       middle of this line, which turned `world.add(shadow)` into comment text,
       so from v18.5 to v19.1 the shadow was drawn every frame onto nothing:
       no shadow in play, at the peak, or in any ending */
    shadow.rotation.x = -Math.PI / 2; shadow.position.set(PLACE.x + 0.75, 0.016, PLACE.z - 0.45 - 1.8);   // (x +0.75: at +0.5 its crowned head fell behind the man in front, from his eye)
    shadow.renderOrder = 2; world.add(shadow);
    const glimCv = document.createElement('canvas'); glimCv.width = 256; glimCv.height = 256;
    const glimTex = tex(new THREE.CanvasTexture(glimCv)); glimTex.colorSpace = THREE.SRGBColorSpace;
    const glimpse = new THREE.Sprite(new THREE.SpriteMaterial({ map: glimTex, transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending, fog: false }));
    // v18.5: in front of him (it stood 141° behind him); v19.2: placed per screen in figureTick, and added to the world (the same lost line)
    glimpse.scale.set(1.3, 1.3, 1); glimpse.position.set(PLACE.x + 0.9, 1.35, PLACE.z - 1.8);
    glimpse.visible = false; world.add(glimpse);
    /* the figure: kneeling, the body a soft wedge, the head, and — with k —
       a chada crown (three narrowing tiers and a spire) and two arms lifted
       into a dancer's curve with the fingers bent back */
    function drawFigure(x, k, t, gold) {
      const W = 256;
      x.clearRect(0, 0, W, W);
      const cx = W / 2;
      if (gold) {
        const gr = x.createRadialGradient(cx, 120, 6, cx, 120, 120);
        gr.addColorStop(0, `rgba(255,214,120,${0.30 * k})`); gr.addColorStop(1, 'rgba(255,214,120,0)');
        x.fillStyle = gr; x.fillRect(0, 0, W, W);
      }
      x.fillStyle = gold ? 'rgba(255,214,128,0.9)' : 'rgba(0,0,0,1)';
      x.strokeStyle = x.fillStyle; x.lineCap = 'round'; x.lineJoin = 'round';
      // the kneeling body
      x.beginPath(); x.moveTo(cx - 46, 236); x.quadraticCurveTo(cx - 52, 170, cx - 30, 128); x.lineTo(cx + 30, 128);
      x.quadraticCurveTo(cx + 52, 170, cx + 46, 236); x.closePath(); x.fill();
      // the head
      x.beginPath(); x.arc(cx, 108, 17, 0, Math.PI * 2); x.fill();
      // the crown, growing with k
      if (k > 0.05) {
        const c = Math.min(1, (k - 0.05) / 0.6);
        x.globalAlpha = c;
        x.beginPath(); x.moveTo(cx - 15, 98); x.lineTo(cx - 11, 82); x.lineTo(cx + 11, 82); x.lineTo(cx + 15, 98); x.fill();
        x.beginPath(); x.moveTo(cx - 10, 84); x.lineTo(cx - 7, 70); x.lineTo(cx + 7, 70); x.lineTo(cx + 10, 84); x.fill();
        x.beginPath(); x.moveTo(cx - 6, 72); x.lineTo(cx, 30 + 10 * (1 - c)); x.lineTo(cx + 6, 72); x.fill();
        x.globalAlpha = 1;
      }
      // the arms: from the clasp at the chest (k 0) out into the dance (k 1)
      x.lineWidth = 9;
      for (const s of [-1, 1]) {
        const ph = t * (s > 0 ? 0.83 : 0.77) + (s > 0 ? 0 : 1.7);
        const sx = cx + s * 26, sy = 136;
        const ex = cx + s * (12 + 42 * k + 6 * Math.sin(ph) * k), ey = 168 - 34 * k + 8 * Math.sin(ph * 1.3) * k;
        const hx = cx + s * (4 + 64 * k + 10 * Math.sin(ph * 0.9) * k), hy = 140 - 70 * k + 10 * Math.sin(ph * 1.2) * k;
        x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo(ex, ey, hx, hy); x.stroke();
        // the hand, fingers curling back
        x.lineWidth = 5;
        x.beginPath(); x.moveTo(hx, hy); x.quadraticCurveTo(hx + s * 10 * k, hy - 14, hx + s * (16 * k + 2), hy - 10 - 6 * k); x.stroke();
        x.lineWidth = 9;
      }
    }
    let figAt = 0, figT0 = 0;                          // figT0: play's figure clock when a scene took it (v19.2)
    const shAt = { k: -1, t: -9 };                     // the last shadow a scene drew (v19.2: throttled like play's)
    function figureTick(wdt, t) {
      const k = kit && kit.getHands ? kit.getHands() : 0;
      const st = getState();
      const on = (st === 'play' || st === 'decide') && seated && k > 0.02;
      // the shadow: always there when he kneels (a plain kneeling shadow at k 0)
      shadow.visible = !!seated && (st === 'play' || st === 'decide' || st === 'cine');
      /* v18.4: under a cutscene the SCENE owns the shadow — its crown (C),
         its fade as he stands (B) — so play's plain kneeling figure is not
         drawn over it every 0.07 s (C's crown flickered at ~14 Hz, and below
         14 fps was never seen at all) */
      if (st === 'cine') {
        glimpse.visible = false; glimpse.material.opacity = 0;
        /* v18.5 started every scene on the plain kneeling shadow here; v19.2:
           this runs AFTER the scene's own first frame (cineUpdate comes before
           updateNotes), so it overwrote what every scene drew and dropped a
           crowned 0.8 shadow to a plain 0.32 under hands still raised. Every
           scene now draws its own from the level play left (A and B forcing it
           down, C up, D settling), on a clock continuous with play's. */
        figureTick.cine = true; figureTick.lastK = -1;   // (a scene draws on the same canvas: play redraws its own when it comes back)
        return;
      }
      figureTick.cine = false; figT0 = t; shAt.k = -1;   // the scene's first frame carries on from here
      shadow.material.opacity = seated ? 0.32 + 0.48 * k : 0;
      // v19.2: and not again while the hands are still — at k 0 the drawing is the same every time, and it went up 14 times a second through the chant
      if (t - figAt > 0.07 && shadow.visible && !(k < 0.02 && figureTick.lastK < 0.02)) {
        figAt = t; figureTick.lastK = k;
        drawFigure(shadowCv.getContext('2d'), k, t, false); shadowTex.needsUpdate = true;
      }
      /* v19.4: no glimpse (Chad: "When the hands are moving gracefully, there is
         like a glowing figure on the right moving its hands too. It looks bad,
         and i will rather you remove that glowing figure"). The gold figure at
         the frame's edge is never wanted now; the dark shadow on the mats
         stays. */
      const want = 0;
      glimpse.material.opacity += (want * 0.55 - glimpse.material.opacity) * (1 - Math.exp(-wdt * (want > glimpse.material.opacity ? 1.2 : 6)));
      glimpse.visible = glimpse.material.opacity > 0.01;
      if (glimpse.visible && t - (figureTick.g || 0) > 0.09) {
        figureTick.g = t; drawFigure(glimCv.getContext('2d'), Math.max(0.4, k), t, true); glimTex.needsUpdate = true;
      }
    }

