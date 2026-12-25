KEY = 'e5c1'
W = 'b_world.js'
Y = 'c_yfilm2.js'
E = [
# every pane and every corridor's light knows its block and its floor
(W, "const p = P(lx, y, lz); towerWins.push([p[0], p[1], p[2], ry + fr, ww, wh]);", "const p = P(lx, y, lz); towerWins.push([p[0], p[1], p[2], ry + fr, ww, wh, TOWERS.length - 1]);"),
(W, "towerStrips.push([at(-e, y0), at(e, y0), at(e, y1), at(-e, y1), 1.6 - (span / 2 - ((cols - 1) * 3.2) / 2) + 0.6]);", "towerStrips.push([at(-e, y0), at(e, y0), at(e, y1), at(-e, y1), 1.6 - (span / 2 - ((cols - 1) * 3.2) / 2) + 0.6, TOWERS.length - 1]);"),
(W, "      flush(cityG);\n      const pg = new THREE.Mesh(new THREE.PlaneGeometry(18, 8), mPool);",
"""      flush(cityG);
      { const sm = cityG.children.find(q => q.isMesh && q.material === mTowerStrip); if (sm) { sm.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(sm.geometry.attributes.position.count * 3).fill(1), 3)); mTowerStrip.vertexColors = true; stripMesh = sm; } }      // (v35.0: each floor's corridor its own light, all of them on: cityOut, below)
      const pg = new THREE.Mesh(new THREE.PlaneGeometry(18, 8), mPool);"""),
(W, "    const towerMats = []; let mTowerStrip = null; ", "    let stripMesh = null; const towerMats = []; let mTowerStrip = null; "),
(W, "    cityWindows('HOME');\n",
"""    cityWindows('HOME');
    /* THE WINDOWS ACROSS GO OUT (v35.0, R238 to R242: an addition; docs/V35.0-E5C1.md, "its picture is glass"). While his teacher talks to him at three in the morning the blocks opposite go dark. First as windows do at that hour, one here, one there; then the rest in an order, block after block toward him, in each block
       floor after floor toward his own height, each floor's corridor with it, the road's lamps and its cars, and last the one pane straight across. `cityOut(u, lone)`: u 0 as the look has it, 1 all out; `lone` 0 to 1 the one window that is lit again when it is over, somebody standing in it, up for a glass of water; null gives
       the look back. A pure function of its two numbers (v6.4: a seek and a skip land on the same picture), written to the page ten times a second at the most; no light is added or taken from the scene */
    const CITYOUT = { u: null, lone: 0, dirty: false, W: null, S: null, P: null, last: -1, back: -1, who: null };
    function cityOutPlan() {
      const D = TOWERS.map(b => Math.hypot(b.x - HX, b.z)), front = D.map((d, i) => i).filter(i => TOWERS[i].z > 20).sort((a, b) => D[b] - D[a]), rk = D.map((d, i) => Math.max(0, front.indexOf(i)) / Math.max(1, front.length - 1));
      const fl = (i, y) => 1 - Math.min(1, y > EYE ? (y - EYE) / Math.max(6, TOWERS[i].top - EYE) : (EYE - y) / (EYE - GH)), at = (i, y) => 0.40 + 0.57 * (0.66 * rk[i] + 0.34 * fl(i, y)), n = winSeed.length;
      CITYOUT.W = Float32Array.from(towerWins, (w, i) => (winSeed[(i * 13 + 5) % n] < 0.36 ? 0.02 + 0.40 * winSeed[(i * 29 + 11) % n] : at(w[6], w[1]) + 0.012 * winSeed[(i * 7 + 3) % n]));
      CITYOUT.S = Float32Array.from(towerStrips, s => at(s[5], (s[0][1] + s[2][1]) / 2) + 0.006);
      CITYOUT.P = new Map(); for (const p of pools) if (p.q.parent === cityG && (p.look === 'night' || p.look === 'city')) { let T = 0.60 + 0.34 * (1 - Math.min(1, Math.abs(p.q.position.x - HX) / 140));
        if (p.look === 'city') { let j = 0; TOWERS.forEach((b, i) => { if (Math.hypot(b.x - p.q.position.x, b.z - p.q.position.z) < Math.hypot(TOWERS[j].x - p.q.position.x, TOWERS[j].z - p.q.position.z)) j = i; }); T = at(j, TOWERS[j].top); } CITYOUT.P.set(p, T); }
    }
    /* the pane he sees straight across along `d` from `e`: facing him, nothing before it, the nearest to that line (`lit`: of those lit at three) */
    function paneAt(e, d, lit) {
      const L = Math.hypot(d[0], d[1], d[2]); let best = -1, bs = Infinity;
      towerWins.forEach((w, i) => { if (w[4] < 2 || (lit && !(winSeed[i] < 0.11))) return; const v = [w[0] - e[0], w[1] - e[1], w[2] - e[2]], q = Math.hypot(v[0], v[1], v[2]), c = (v[0] * d[0] + v[1] * d[1] + v[2] * d[2]) / (q * L), f = -(Math.sin(w[3]) * v[0] + Math.cos(w[3]) * v[2]) / q;
        if (c < 0.9 || f < 0.35) return; const s = Math.acos(Math.min(1, c)) + q * 0.0008; if (s >= bs) return;
        for (let k = 1; k < 40; k++) { const x = e[0] + v[0] * k / 40.5, y = e[1] + v[1] * k / 40.5, z = e[2] + v[2] * k / 40.5; if (z > 20 && TOWERS.some((b, j) => { if (j === w[6] || y > b.top) return false; const dx = x - b.x, dz = z - b.z, co = Math.cos(b.ry), si = Math.sin(b.ry); return Math.abs(dx * co - dz * si) < b.w / 2 && Math.abs(dx * si + dz * co) < b.d / 2; })) return; }
        bs = s; best = i; });
      return best;
    }
    function cityAim(e, d, e2, d2) { CITYOUT.last = paneAt(e, d, true); CITYOUT.back = paneAt(e2, d2, false); CITYOUT.dirty = true;
      if (CITYOUT.who && CITYOUT.back >= 0) { const w = towerWins[CITYOUT.back], k = 0.35, g = CITYOUT.who; g.position.set(w[0] + Math.sin(w[3]) * 0.06 + Math.cos(w[3]) * k, w[1] - 1.5 + 0.16, w[2] + Math.cos(w[3]) * 0.06 - Math.sin(w[3]) * k); g.rotation.y = w[3] + 0.5; } }
    function cityOut(u, lone = 0) {
      if (u == null) { if (CITYOUT.u == null) return; CITYOUT.u = null; CITYOUT.lone = 0; cityWindows(lookNameW); for (const m of towerMats) if (m.userData.day0) m.color.copy(m.userData.day0); if (stripMesh) { stripMesh.geometry.attributes.color.array.fill(1); stripMesh.geometry.attributes.color.needsUpdate = true; } carIM.count = CARS; if (CITYOUT.who) CITYOUT.who.visible = false; worldLook(lookNameW); return; }
      u = Math.round(Math.max(0, Math.min(1, u)) * 110) / 110; if (!CITYOUT.W) cityOutPlan();
      if (u === CITYOUT.u && lone === CITYOUT.lone && !CITYOUT.dirty) return; CITYOUT.u = u; CITYOUT.lone = lone; CITYOUT.dirty = false;
      const dk = Math.max(0, Math.min(1, (u - 0.45) / 0.55)), sm = dk * dk * (3 - 2 * dk), off = _wo.setHex(0x14181f).multiplyScalar(1 - 0.72 * sm), all = u >= 1;
      for (let i = 0; i < towerWins.length; i++) { const on = winSeed[i] < 0.11 && (i === CITYOUT.last ? !all : u < CITYOUT.W[i]);
        if (i === CITYOUT.back && lone > 0) _wc.setHex(0xffc27c).multiplyScalar(lone * 1.15);
        else if (on) _wc.setHex(winKind[i] < 4 ? 0xe8b878 : winKind[i] < 6 ? 0xd8dcd8 : 0x9fc0e8).multiplyScalar(0.55 + 0.45 * winSeed[(i * 7) % towerWins.length]);
        else _wc.copy(off);
        winIM.setColorAt(i, _wc); }
      winIM.instanceColor.needsUpdate = true;
      for (const m of towerMats) { m.emissiveIntensity = 0.26 * (1 - 0.9 * sm); m.color.copy(m.userData.day0 || (m.userData.day0 = m.color.clone())).multiplyScalar(1 - 0.8 * sm); }
      if (stripMesh) { const a = stripMesh.geometry.attributes.color, A = a.array; for (let i = 0; i < towerStrips.length; i++) { const on = u < CITYOUT.S[i] ? 1 : 0; if (A[i * 18] !== on) A.fill(on, i * 18, i * 18 + 18); } a.needsUpdate = true; }
      for (const [p, T] of CITYOUT.P) { const k = u < T ? 1 : 0; p.m.opacity = p.o0 * k; p.q.visible = k > 0; }
      for (const p of pools) if (p.look === 'cityglow') { const k = (lookOver.cityglow != null ? lookOver.cityglow : 1) * (1 - Math.min(1, 1.05 * u * u)); p.m.opacity = p.o0 * k; p.q.visible = k > 0.001; }      // (and the city's light on his own floor and ceiling)
      carIM.count = Math.round(CARS * (1 - Math.max(0, Math.min(1, (u - 0.2) / 0.7))));
      if (CITYOUT.who) CITYOUT.who.visible = lone > 0.3 && CITYOUT.back >= 0;
    }
    const _wo = new THREE.Color();
    /* A REAL BODY'S OWN SHAPE, standing still: its lightest file once, in one moment of its own standing take, as a plain mesh (black in the glass, black against a lit window). `lo`: nothing of it below that height */
    function stillOf(key, at, lo) {
      return parseOnce(key).then(({ scene: src, animations }) => { if (!alive) return null;
        const m = cloneSkinned(src), mx = new THREE.AnimationMixer(m), c = animations.find(q => q.name === 'Idle'); if (c) { mx.clipAction(c).play(); mx.setTime(at); } m.updateMatrixWorld(true);
        const P = [], v = new THREE.Vector3(); let x0 = 0, z0 = 0, n0 = 0, y0 = Infinity;
        m.traverse(q => { if (!q.isSkinnedMesh) return; const p = q.geometry.attributes.position, ix = q.geometry.index, B = new Float32Array(p.count * 3);
          for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); q.applyBoneTransform(i, v); v.applyMatrix4(q.matrixWorld); v.toArray(B, i * 3); x0 += v.x; z0 += v.z; n0++; if (v.y < y0) y0 = v.y; }
          const n = ix ? ix.count : p.count; for (let i = 0; i < n; i++) { const j = (ix ? ix.getX(i) : i) * 3; P.push(B[j], B[j + 1], B[j + 2]); } });
        if (!n0) return null; x0 /= n0; z0 /= n0; const F = []; for (let i = 0; i < P.length; i += 9) { if (lo && Math.min(P[i + 1], P[i + 4], P[i + 7]) - y0 < lo) continue; for (let j = 0; j < 9; j += 3) F.push(P[i + j] - x0, P[i + j + 1] - y0, P[i + j + 2] - z0); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(F, 3)); owned.push(g); return g; }).catch(e => { console.warn('e5c1: a still shape', e); return null; });
    }
    const mShape = new THREE.MeshBasicMaterial({ color: 0x000000, fog: false, side: THREE.DoubleSide }), mHole = new THREE.MeshBasicMaterial({ color: 0x000000, opacity: 0, blending: THREE.NoBlending, depthTest: false, fog: false, side: THREE.DoubleSide }); mats.push(mShape, mHole);      // (mHole: in the glass it leaves nothing at all where it stands, and the glass shows black there; the sofa before it is as dark as it is, so it is drawn whole over it, to its feet)
    /* AND THEN THE GLASS IS A MIRROR, as any window is with no light behind it: of his own dark room next to nothing, its one small lamp, a table's edge; and where nobody should stand, a shape, black, whole, in what little light his phone throws behind him. The night outside stays the night and the windows that still burn stay as bright. It
       does not move, and nobody speaks of it. (He is not in it himself: v24.56; it stands aside from him, further back in the room, and holds nothing.) A true reflection, as his friend's lift has one (e5c3): the room drawn once more from behind the glass into a small picture, laid on the glass; only while `nightGlass(k)` is over nothing,
       only in the call at three */
    const NGLASS = { k: 0, busy: false, mesh: null, cam: null, rt: null, shape: null, seen: null, at: [HX - 0.6, -0.5], r: [0.5, 0.95] };
    const _ngE = new THREE.Vector3(), _ngF = new THREE.Vector3(), _ngU = new THREE.Vector3(), _ngC = new THREE.Vector4(), _ngQ = new THREE.Vector4(), _ngN = new THREE.Plane(), _ngB = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    { const rt = NGLASS.rt = new THREE.WebGLRenderTarget(640, 640, { type: THREE.HalfFloatType, depthBuffer: true, stencilBuffer: false, samples: 4 }); rt.texture.colorSpace = THREE.LinearSRGBColorSpace; madeTex.push(rt);
      NGLASS.cam = new THREE.PerspectiveCamera(60, 1, 0.05, 20);
      const m = new THREE.ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, fog: false, toneMapped: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
        uniforms: { tR: { value: rt.texture }, uM: { value: new THREE.Matrix4() }, uK: { value: 0 }, uP: { value: new THREE.Vector4(0.5, 0.5, 1, 1) }, uH: { value: new THREE.Vector3(0.036, 0.050, 0.074) }, uC: { value: new THREE.Vector2(0.42, 1.0) } },
        vertexShader: 'uniform mat4 uM; varying vec4 vR;\\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vR = uM * w; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: ['uniform sampler2D tR; uniform float uK; uniform vec4 uP; uniform vec3 uH; uniform vec2 uC; varying vec4 vR;',
          'void main() {',
          '  vec2 u = vR.xy / vR.w, q = (u - uP.xy) / uP.zw; vec4 s = texture2D(tR, u); float f = 1.0 - clamp(s.a, 0.0, 1.0), l = dot(s.rgb, vec3(0.2126, 0.7152, 0.0722));',
          '  vec3 c = (s.rgb * (uC.x * l * l / (l * l + uC.y)) + uH * exp(-dot(q, q))) * (1.0 - f);',      // (what is lit in the room, next to nothing of its grey walls; the phone's light about the shape)
          '#ifdef TONE_MAPPING',
          '  c = toneMapping(c);',
          '#endif',
          '  gl_FragColor = vec4(c * uK, 0.96 * f * uK);',
          '  #include <colorspace_fragment>',
          '}'].join('\\n') });
      mats.push(m); const q = NGLASS.mesh = new THREE.Mesh(new THREE.PlaneGeometry(LIV.x1 - LIV.x0, FLAT.ceil), m); owned.push(q.geometry); q.name = 'his window at three'; q.position.set((LIV.x0 + LIV.x1) / 2, FLAT.ceil / 2, LIV.z1 - 0.012); q.rotation.y = Math.PI; q.frustumCulled = false; q.visible = false; q.renderOrder = 3; hisSideG.add(q);
      q.onBeforeRender = (r, sc, cam) => {
        if (!(NGLASS.k > 0) || NGLASS.busy || cam === NGLASS.cam || !cam.isPerspectiveCamera) return;
        cam.getWorldPosition(_ngE); cam.getWorldDirection(_ngF); const Z = LIV.z1; if (_ngE.z >= Z - 0.1) return; m.uniforms.uK.value = NGLASS.k;
        /* (the room in it stands still: it is drawn again only when his eye has gone two millimetres, or his look a quarter of a degree; between two of them the last one lies on the glass where it belongs) */
        const O = NGLASS.seen, p0 = cam.projectionMatrix.elements[5]; if (O && O.e.distanceToSquared(_ngE) < 4e-6 && O.f.dot(_ngF) > 0.9999905 && Math.abs(O.p / p0 - 1) < 0.002 && O.x === NGLASS.at[0] && O.z === NGLASS.at[1] && O.s === !!NGLASS.shape) return;
        NGLASS.seen = { e: _ngE.clone(), f: _ngF.clone(), p: p0, x: NGLASS.at[0], z: NGLASS.at[1], s: !!NGLASS.shape }; NGLASS.busy = true;
        const V = NGLASS.cam, prevT = r.getRenderTarget(), ar = r.info.autoReset, su = r.shadowMap.autoUpdate, sn = r.shadowMap.needsUpdate, mwa = sc.matrixWorldAutoUpdate, two = 2 * Z, bg = sc.background, cv = cityG.visible, ca = r.getClearAlpha();
        _ngU.set(0, 1, 0).transformDirection(cam.matrixWorld);
        V.position.set(_ngE.x, _ngE.y, two - _ngE.z); V.up.set(_ngU.x, _ngU.y, -_ngU.z); V.lookAt(_ngE.x + _ngF.x, _ngE.y + _ngF.y, two - _ngE.z - _ngF.z); V.projectionMatrix.copy(cam.projectionMatrix); V.updateMatrixWorld(true);
        m.uniforms.uM.value.copy(_ngB).multiply(V.projectionMatrix).multiply(V.matrixWorldInverse);
        /* (nothing outside the glass is in it: the near plane laid along it, as three's Reflector lays it; the room is on the low side) */
        _ngN.normal.set(0, 0, -1); _ngN.constant = Z - 0.07; _ngN.applyMatrix4(V.matrixWorldInverse); _ngC.set(_ngN.normal.x, _ngN.normal.y, _ngN.normal.z, _ngN.constant);
        const e = V.projectionMatrix.elements; _ngQ.set((Math.sign(_ngC.x) + e[8]) / e[0], (Math.sign(_ngC.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); _ngC.multiplyScalar(2 / _ngC.dot(_ngQ)); e[2] = _ngC.x; e[6] = _ngC.y; e[10] = _ngC.z + 1; e[14] = _ngC.w;
        const hid = NGLASS.hide ? NGLASS.hide().filter(o => o && o.visible) : [], S = NGLASS.shape;
        try {
          for (const o of hid) o.visible = false; q.visible = false; cityG.visible = false; sc.background = null;
          if (S) { S.position.set(NGLASS.at[0], 0, NGLASS.at[1]); S.rotation.y = 0.8 * Math.atan2(_ngE.x - NGLASS.at[0], _ngE.z - NGLASS.at[1]); S.visible = true; S.updateMatrixWorld(true); }
          /* (the light about it: where it stands in this picture, two thirds of a metre round it and a metre up and down) */
          { const U = m.uniforms.uP.value; _ngU.set(NGLASS.at[0], 1.05, NGLASS.at[1]).applyMatrix4(V.matrixWorldInverse); const d = Math.max(0.3, -_ngU.z), P = cam.projectionMatrix.elements; U.set(0.5 + 0.5 * _ngU.x * P[0] / d, 0.5 + 0.5 * _ngU.y * P[5] / d, 0.5 * NGLASS.r[0] * P[0] / d, 0.5 * NGLASS.r[1] * P[5] / d); }
          r.info.autoReset = false; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false; sc.matrixWorldAutoUpdate = false;
          r.setClearAlpha(1); r.setRenderTarget(NGLASS.rt); r.clear(); r.render(sc, V);
        } catch (x) { console.warn('e5c1: his window at three', x); }
        finally { r.setRenderTarget(prevT); r.setClearAlpha(ca); for (const o of hid) o.visible = true; q.visible = true; cityG.visible = cv; sc.background = bg; if (S) S.visible = false; r.info.autoReset = ar; r.shadowMap.autoUpdate = su; r.shadowMap.needsUpdate = sn; sc.matrixWorldAutoUpdate = mwa; NGLASS.busy = false; }
      }; }
    function nightGlass(k, at, hide) { if (!(k > 0.003)) NGLASS.seen = null; NGLASS.k = k; if (at) NGLASS.at = at; if (hide) NGLASS.hide = hide; NGLASS.mesh.visible = k > 0.003; }
    if (have('p51marcus')) stillOf('p51marcus', 1.0).then(g => { if (!g || !alive) return; const s = NGLASS.shape = new THREE.Mesh(g, mHole); s.name = 'the shape in the glass'; s.renderOrder = 999; s.frustumCulled = false; s.visible = false; hisSideG.add(s); });
    if (have('p51grace')) stillOf('p51grace', 1.0, 0.86).then(g => { if (!g || !alive) return; const s = CITYOUT.who = new THREE.Mesh(g, mShape); s.name = 'somebody up for a glass of water'; s.frustumCulled = false; s.visible = false; cityG.add(s); });
"""),
(W, "      if (name !== lookNameW) { lookNameW = name; cityWindows(name); }\n", "      if (name !== lookNameW) { lookNameW = name; cityWindows(name); } if (CITYOUT.u != null) CITYOUT.dirty = true;\n"),
(W, "                    stairTube, bathLight, candleLit, ovenClock, cityWindows, insideHer,", "                    stairTube, bathLight, candleLit, ovenClock, cityWindows, cityOut, cityAim, nightGlass, insideHer,"),
# the call at three
(Y, "    const END2 = {\n      begin(k, api, s, E) {",
"""    /* THE CALL AT THREE, WHAT HE SEES (v35.0; docs/V35.0-E5C1.md): from the moment his eyes are on his glass to the instant before "Get the white thread" the blocks across go out (WORLD.cityOut); as the last go, the glass turns to a mirror (WORLD.nightGlass) with somebody standing in it, further back in his room, and is let go as he
       turns away for the thread. The city stays dark through the barrier. After "It's gone. Breathe." one window across the road is lit. In D he is on his knees, his back to the glass: there it is the city's light that goes out of his room. Every shot, word and second of the four endings is as it was */
    const F2CITY = { A: 2.7, B: 2.2, C: 1.9, D: 0.4 };
    /* (where the shape stands, on a wide page and on an upright one: in the way between his sofa and his table with nothing before it, whole to its feet; on a phone, whose foot the call covers, where his eyes pass over it: by the sofa's end, behind its back) */
    const F2SHAPE = { A: [[F2HX - 0.36, -0.5], [F2HX - 1.05, -0.3]], B: [[F2HX - 0.6, -0.5], [F2HX - 2.02, -1.92]], C: [[F2HX - 0.65, -1.0], [F2HX - 1.95, -1.95]], D: [[F2HX - 0.6, -0.5], [F2HX - 0.6, -0.5]] };
    function f2CityAt(t, E, k) {
      const Bm = E.bar; if (t >= E.d0 - 0.02) { WORLD.cityOut(null); WORLD.nightGlass(0); return 0; }
      const t0 = E.connect + F2CITY[k], t1 = Bm.ph51x2 - 0.35, u = c01((t - t0) / (t1 - t0)), one = f2smo(f2win(t, Bm.ph51x5 + 1.75, Bm.ph51x5 + 1.95));
      WORLD.cityOut(t < t0 ? 0 : u, one);
      WORLD.nightGlass(k === 'D' ? 0 : f2smo(f2win(t, t0 + 0.5 * (t1 - t0), t1 - 1.3)) * (1 - f2smo(f2win(t, Bm.walk0 + 0.1, Bm.walk0 + 0.9))), F2SHAPE[k][isNarrow() ? 1 : 0], () => [F2M.phone, f2FloorPhone, f2TablePhone]);      // (whole a second before he begins to turn for his bag)
      return t >= Bm.ph51x5 + 1.75 ? 0.85 : u;
    }
    const END2 = {
      begin(k, api, s, E) {"""),
(Y, "        f2Look('NIGHT');\n        if (api.duck) for (const n of ['u51bdawn', 'u51bbalc']) api.duck(n, 0);\n",
"""        f2Look('NIGHT');
        { const v = f2Keys(F2.keys, E.b0 - 0.05), q = F2SIT; if (v) WORLD.cityAim([v[0], v[1], v[2]], [v[3] - v[0], v[4] - v[1] + 0.25, v[5] - v[2]], [q.x, q.y, q.z], [-0.27, 0.03, 0.95]); }
        if (api.duck) for (const n of ['u51bdawn', 'u51bbalc']) api.duck(n, 0);
"""),
(Y, "        if (t < E.d0) f2Beds(f2NightBeds(t < E.b0 ? p : Math.min(p, t < Bm.chant ? 1 : 0.4), vr[0] > 0.5, t >= Bm.chant ? { m6a: 0, m6b: 0, m6c: 0, tin: 0, brth: t < Bm.brk ? 0.22 : 0.1, night: t >= Bm.brk ? 0.32 : 0.05 } : null));\n",
"""        const dark = f2CityAt(t, E, k);
        if (t < E.d0) { const o = f2NightBeds(t < E.b0 ? p : Math.min(p, t < Bm.chant ? 1 : 0.4), vr[0] > 0.5, t >= Bm.chant ? { m6a: 0, m6b: 0, m6c: 0, tin: 0, brth: t < Bm.brk ? 0.22 : 0.1, night: t >= Bm.brk ? 0.32 : 0.05 } : null); if (t < Bm.chant) o.night *= 1 - 0.9 * dark; f2Beds(o); }      // (v35.0: and the city's own sound with its lights)
"""),
(Y, "      end() {\n        if (!F2.on) return;\n        F2.on = false;\n        f2FxOff();", "      end() {\n        if (!F2.on) return;\n        F2.on = false; WORLD.cityOut(null); WORLD.nightGlass(0);\n        f2FxOff();"),
]

# a handle for the lab
T = [(W, '    function nightGlass(k, at, hide) {', '    window.__NG = NGLASS;\n    function nightGlass(k, at, hide) {')]
