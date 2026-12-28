    /* ================================================================ THE LAMPS ONE SEES, ON EVERYBODY (masters/v32.0/parts/c_castlight.js; v35.0, 25 and 28 Dec 2026, Chad's R238 to R242 and R291: "All the improvements in graphics and more"; docs/V35.0-E5C4.md 2.3)
       The one colour of the night (c_cast.js nightTick) gave each of the nine the lamps' STRENGTH and none of their side: as bright on the cheek turned away as on the one toward the lamp, like a picture of a person cut out and laid on the road (a judge of twelve moments, 28 Dec: "the people are not lit by the place and cast almost
       no shadow, so they look pasted on"). The finale's light (ctx.lib.light, src/light/index.mjs) gives them a side, from any side a lens may stand: the road's sodium lamps where they hang, dead, stuttering or low as they burn; the hawker centre's tubes and the lamps of its forecourt; the torch he carries; the phone each of them holds
       down at the path (the plan's 8: "the group at the stair's foot, lit by their own phones"), its light coming up at them off the ground; the torch that fell at Ryan's feet; the morning at his balcony. And a shade under every shoe.
       Nothing gives light to any scene (v9.4), nothing of a take, a film or a save knows of it, and `LIGHT54.off()` gives the old look back whole. The colour of the night stays for whoever is not drawn by it, and Ryan's own cold (his R52: what holds him shows on him) lies over both */
    /* ---- the phones in their hands: a point of cold light at a hand that hangs, and what it lights: a patch of the path before their feet, laid as light on what is there (what it lies on made brighter, its own cracks and leaves in it), never a white spot */
    const PHN54 = { on: 1, made: false, list: [], dots: null, lit: null, hz: null, n: 0 }, _ph = new THREE.Vector3(), _phM = new THREE.Matrix4(), _phQ = new THREE.Quaternion(), _phE = new THREE.Euler(0, 0, 0, 'YXZ'), _phS = new THREE.Vector3(), _phC = new THREE.Color();
    /* LIGHT ON THE GROUND, as light and not as paint: what lies there is multiplied up, twice or three times over (a screen's colour cannot be more than one, so a strong light is laid in turns), and a breath of its own colour added for the air */
    const litMat54 = (map, color, add) => { const m = new THREE.MeshBasicMaterial({ map, color, transparent: true, depthWrite: false, fog: false, opacity: 1 }); m.toneMapped = false; m.blending = THREE.CustomBlending; m.blendSrc = add ? THREE.OneFactor : THREE.DstColorFactor; m.blendDst = THREE.OneFactor; m.blendSrcAlpha = THREE.ZeroFactor; m.blendDstAlpha = THREE.OneFactor; mats.push(m); return m; };
    const blackPic54 = (W, H, f) => { const [c, x] = wCanvas(W, H), I = x.createImageData(W, H), d = I.data; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const v = Math.round(255 * Math.max(0, Math.min(1, f((i + 0.5) / W * 2 - 1, (j + 0.5) / H)))), k = (j * W + i) * 4; d[k] = d[k + 1] = d[k + 2] = v; d[k + 3] = 255; } x.putImageData(I, 0, 0); return tex(done(THREE, c, false)); };
    function phonesMake54() {
      if (PHN54.made) return; PHN54.made = true; const N = NINE.length, r = rng(54710);
      /* (the patch: long before the feet, brightest near, its far edge lost) */
      const pic = blackPic54(64, 64, (u, v) => { const y = 1 - v, a = Math.hypot(u, (y - 0.42) * 1.9); return Math.pow(Math.max(0, 1 - a), 1.4) * (0.75 + 0.25 * Math.min(1, (1 - y) * 1.6)); }), g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); owned.push(g);
      const many54 = (m, ro) => { const q = new THREE.InstancedMesh(g, m, N); q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); q.setColorAt(0, _phC.setRGB(0, 0, 0)); q.instanceColor.setUsage(THREE.DynamicDrawUsage); q.frustumCulled = false; q.renderOrder = ro; q.name = "the phones' light on the path"; q.count = 0; gR.add(q); return q; };
      PHN54.lit = [many54(litMat54(pic, 0xffffff), 3), many54(litMat54(pic, 0xffffff), 3)]; PHN54.hz = many54(litMat54(pic, 0xffffff, true), 3);
      const P = new THREE.BufferGeometry(); P.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3).setUsage(THREE.DynamicDrawUsage)); P.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 3), 3).setUsage(THREE.DynamicDrawUsage)); owned.push(P);
      const m = new THREE.PointsMaterial({ size: 0.10, map: glowTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); m.toneMapped = false; mats.push(m); PHN54.dots = new THREE.Points(P, m); PHN54.dots.frustumCulled = false; PHN54.dots.renderOrder = 7; PHN54.dots.name = 'the phones in their hands'; gR.add(PHN54.dots);
      NINE.forEach((n, i) => PHN54.list.push({ n, i, k: 0, at: [0, 0, 0], g: [0, 0.05, 0], ry: 0, y0: 0, ph: r() * 6.283, w: 0.6 + r() * 0.5, br: 0.75 + r() * 0.5, hand: null }));
    }
    /* (run by nightTick, before every drawing: v how far along the road into the night they stand, 0 in the village) */
    function phoneAt54(P, i, v, morning) {
      const H = PHN54.list[i]; if (!H) return; const b = P.bone; if (!H.hand && b) for (const k in b) if (/^(mixamorig:?)?LeftHand$/.test(k)) H.hand = b[k];
      H.k = PHN54.on && !morning && P.group.visible && H.hand && !P.noPhone54 ? v * H.br : 0; if (!(H.k > 0.004)) return;
      H.hand.updateWorldMatrix(true, false); _ph.setFromMatrixPosition(H.hand.matrixWorld); const t = performance.now() / 1000, ry = P.group.rotation.y + 0.10 * Math.sin(t * H.w + H.ph) + 0.06 * Math.sin(t * 1.7 * H.w + 2.1 * H.ph), y0 = P.group.position.y, dx = Math.sin(ry), dz = Math.cos(ry);
      H.at[0] = _ph.x + dx * 0.05; H.at[1] = _ph.y - 0.10; H.at[2] = _ph.z + dz * 0.05; const far = 0.62 + 0.5 * Math.max(0, H.at[1] - y0) + 0.05 * Math.sin(t * 0.9 * H.w + H.ph); H.g[0] = _ph.x + dx * far; H.g[1] = y0 + 0.05; H.g[2] = _ph.z + dz * far; H.ry = ry; H.y0 = y0;
    }
    function phonesLay54() {
      const D = PHN54; if (!D.made) return; let n = 0; const p = D.dots.geometry.attributes.position, c = D.dots.geometry.attributes.color;
      for (const H of D.list) { const k = H.k; p.setXYZ(H.i, H.at[0], k > 0.004 ? H.at[1] : -999, H.at[2]); c.setXYZ(H.i, 0.40 * k, 0.44 * k, 0.52 * k); if (!(k > 0.004)) continue;
        _phE.set(0, H.ry + Math.PI, 0); _phM.compose(_ph.set(H.g[0], H.y0 + 0.045 + 0.0012 * H.i, H.g[2]), _phQ.setFromEuler(_phE), _phS.set(1.05, 1, 1.75)); for (const q of [...D.lit, D.hz]) q.setMatrixAt(n, _phM); for (const q of D.lit) q.setColorAt(n, _phC.setRGB(0.58 * k, 0.61 * k, 0.68 * k)); D.hz.setColorAt(n, _phC.setRGB(0.026 * k, 0.030 * k, 0.038 * k)); n++; }
      p.needsUpdate = c.needsUpdate = true; for (const q of [...D.lit, D.hz]) { q.count = n; q.visible = n > 0; if (n) { q.instanceMatrix.needsUpdate = true; q.instanceColor.needsUpdate = true; } } D.dots.visible = n > 0; D.n = n;
    }
    /* ---- THE LAMPS, where each hangs, its colour, how much it gives (src/light/index.mjs says what each word is) */
    const lampFall54 = { p: null, k: 0 };          // (the torch at Ryan's feet: c_zgame.js says where it lies, and whether it is there)
    const LAMPS54 = [...LAMPS.map(l => ({ name: 'road' + l.s, at: () => (l.lit ? [l.lit.x, l.lit.y, l.lit.z] : [l.x, 6.55, l.z]), c: 0xffa24a, k: () => 85 * (l.lit ? l.lit.w : 1), reach: 34 })),
      { name: 'hall', at: [(HALL54.xf + HALL54.x1) / 2, 3.3, HALL54.z0 + 2.6], along: [(HALL54.x1 - HALL54.xf) / 2 - 1, 0, 0], c: 0xfff0dc, k: 26, reach: 34 }, { name: 'sign', at: [-2.7, 5.9, HALL54.z0 - 2.95], along: [2.2, 0, 0], c: 0xfff2dc, k: 16, reach: 26 },
      { name: 'fore1', at: [-11, 5.3, 97.5], c: 0xfff0d8, k: 40, reach: 30 }, { name: 'fore2', at: [-33.6, 5.3, 98], c: 0xfff0d8, k: 40, reach: 30 },
      ...[roadPos(14, 24.18), [roadPos(0, 24.18)[0], VZ0 + 12]].map(([x, z], i) => ({ name: 'park' + i, at: [x, 6.7, z], c: 0xffa24a, k: 85, reach: 34 })),
      ...NINE.map((n, i) => ({ name: 'phone' + i, at: () => (PHN54.list[i] ? PHN54.list[i].g : null), c: 0xdfe8ff, k: () => (PHN54.list[i] ? 1.5 * PHN54.list[i].k : 0), reach: 5 })),
      { name: 'fallen', at: () => lampFall54.p, c: 0xffe6b8, k: () => lampFall54.k, reach: 6 }];
    const LIGHT54 = ctx.lib && ctx.lib.light ? ctx.lib.light(THREE, { who: Object.assign(Object.fromEntries(NINE.map(n => [n, { P: () => cast[n], hair: n === 'meiling' || n === 'mala' ? 0.32 : 0.24 }])), { zavier: { P: () => cast.zavier || null, hair: 0.24, ank: 0.138, neck: [1, 1, 1.17], shade: [0.93, 1.03, 0.92], lips: [0.98, 1.10, 0.74] } }), lamps: LAMPS54, own: (x) => mats.push(x),
      place: (x, z) => { if (x > 150) return 'flat'; const s = roadNear(x, z).s, v = (s - 20) / 24; return v <= 0 ? 'village' : v < 1 ? ['road', 'village', v * v * (3 - 2 * v)] : s < RS.bend + 4 ? 'road' : s > RS.bend + 20 ? 'hill' : ['hill', 'road', (s - RS.bend - 4) / 16]; },
      places: @PLACES@, numbers: { back: [0.2, 0.1, 0.2, 0.4] }, hook: (n, sh) => { if (sh.uniforms.uNt54) { litNight54(n); sh.uniforms.uNt54 = LITN54[n]; } } }) : null;
    if (LIGHT54) phonesMake54();
    /* what the lit copy of somebody is multiplied by (their own paint's is the night's colour, nightTick: two numbers, so that nobody is ever both) */
    const LITN54 = {}, litNight54 = (n) => (LITN54[n] || (LITN54[n] = { value: new THREE.Color(1, 1, 1) })).value;
    /* at the end of every tick: the phones' light where the hands are now; the fallen torch while it lies there (and no phone in the hand that let it go); and no phones down at the path while ten torches point up into the tree (c_yfilm.js DBM) */
    function nightLight54() { const lies = !!(RB.g && RB.g.visible), up = !!(DBM.lens && DBM.lens.some(q => q.visible)); lampFall54.k = lies && lampFall54.p ? 0.9 : 0; if (cast.ryan) cast.ryan.noPhone54 = lies; PHN54.on = up ? 0 : 1; phonesLay54(); }
    /* A TORCH LYING ON THE GROUND: a wedge of light from its lens, fierce at the lens and gone in three metres, streaked by the blades and the grit it runs over; laid in turns as the phones' patches are */
    function beamLie54(g, x, z, ry, L) {
      const pic = blackPic54(128, 256, (u, v0) => { const v = 1 - v0, d = v * L, w = (0.05 + 0.40 * d) / (0.40 * L + 0.05), q = u / Math.max(0.02, w), a = Math.atan2(u * 1.36, v * 3.4 + 0.02), st = 0.74 + 0.26 * Math.sin(a * 63 + 2.1 * Math.sin(a * 21)) * Math.sin(a * 37 + d * 2.3) + 0.10 * Math.sin(d * 19 + a * 40);
        return Math.exp(-q * q * 1.9) * Math.min(1, 0.62 / Math.pow(d + 0.34, 1.35)) * (1 - Math.pow(v, 3)) * st * Math.min(1, v * 30); });
      const W = 2 * 0.40 * L + 0.1, geo = new THREE.PlaneGeometry(W, L); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, -L / 2); owned.push(geo); const G = new THREE.Group(); G.position.set(x, 0.036, z); G.rotation.y = ry; g.add(G);
      const lay = (m, y) => { const q = new THREE.Mesh(geo, m); q.position.y = y; q.renderOrder = 2; q.name = "the fallen torch's light"; G.add(q); return q; }; for (let i = 0; i < 3; i++) lay(litMat54(pic, 0xfff0d2), i * 0.0015); lay(litMat54(pic, 0x2a2418, true), 0.006); return { q: G, m: null, o0: 0, look: null };
    }
