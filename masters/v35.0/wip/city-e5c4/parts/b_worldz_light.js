    /* ================================================================ THE LAMPS' LIGHT ON WHATEVER STANDS IN IT, AND LEAVES THAT ARE LEAVES
       (v35.0, 25 Dec 2026, his R238: "work backwards to all previous chapters and improve every single chapter with this chapter 's same level of
       quality and polish"; the road's pictures of build 245 read beside the finale's street). WHAT WAS SEEN: a street lamp here is paint on the ground
       and a glow at its head (v9.4: never a light), so nothing that STOOD in it was lit: the grass stood black in the bright pool, a crown was the
       same dark green beside a lamp and forty metres from it, the poles silver as by day. And every crown was plain shards of green as long as an arm.
       ONE PIECE FOR ALL OF IT, two hooks on a material and no light added (the engine's count of lights, and so every other program, as it was):
         lampLit(m, o)   what eight lamps throw on a thing, worked out where its corners are (eight short sums a corner, nothing a point), laid on its own
                         paint after the scene's lights; each lamp by its own dimming (b_world.js lampK: `Lp.lit`), so the one that dies takes its light
                         off the trees with it and the one that stutters stutters on them
         leafy(m, o)     the same, and its green parts cut into small leaves: one painted sheet of sprays (LEAF54) laid flat on every shard in the world's
                         own metres, each leaf its own lean and its own shade, light coming through it; what is bark stays bark (the paint's own green
                         says which); past 12 to 42 m the sheet is laid four times as large, so a far crown keeps a ragged edge and never sparkles
       Nothing is taken away: the same trees, each where it stood (R241) */
    const LAMPN = RS.lamps.length;
    const LAMPU = { uLmp: { value: RS.lamps.map(s => { const [x, z] = roadPos(s, 3.4); return new THREE.Vector4(x, 6.55, z, 1); }) }, uLmc: { value: new THREE.Vector3(6.6, 3.75, 1.15) } };
    const LEAFU = { uLfT: { value: null }, uLfS: { value: new THREE.Vector4(0.86, 0.21, 12, 42) }, uLfG: { value: new THREE.Vector4(0.34, 1.32, 0.95, 0.62) } };
    /* a spray of leaves, 1.16 m of it, wrapping both ways: red and green hold a leaf's lean, blue its shade, alpha its shape (written point by point: a canvas keeps no colour where nothing is drawn) */
    function wLeafSheet54(seed) {
      const W = 512, r = rng(seed), [ca, xa] = wCanvas(W, W), [cb, xb] = wCanvas(W, W); xa.fillStyle = '#000'; xa.fillRect(0, 0, W, W); xb.fillStyle = 'rgb(128,128,96)'; xb.fillRect(0, 0, W, W);
      const lf54 = (px, py, a, L, w, sh) => { const lx = 128 + Math.cos(a) * 34 + (r() - 0.5) * 70, ly = 128 + Math.sin(a) * 34 + (r() - 0.5) * 70;
        for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const cx = px + ox, cy = py + oy; if (cx < -L || cx > W + L || cy < -L || cy > W + L) continue;
          for (const [x, st] of [[xa, '#fff'], [xb, `rgb(${lx | 0},${ly | 0},${sh | 0})`]]) { x.save(); x.translate(cx, cy); x.rotate(a); x.fillStyle = st; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.32, -w, L, 0); x.quadraticCurveTo(L * 0.32, w, 0, 0); x.fill();
            if (x === xb) { x.strokeStyle = `rgba(${lx | 0},${ly | 0},${Math.min(255, sh * 1.35) | 0},0.8)`; x.lineWidth = 1.6; x.beginPath(); x.moveTo(1, 0); x.lineTo(L * 0.9, 0); x.stroke(); } x.restore(); } } };
      /* (the sprays far down first and dark, the near ones over them and lighter: a crown has depth) */
      for (const [n, s0, s1] of [[19, 34, 80], [18, 62, 130], [15, 105, 215]]) for (let k = 0; k < n; k++) { let x = r() * W, y = r() * W, a = r() * 6.2832; const bend = (r() - 0.5) * 0.16, sh = s0 + r() * (s1 - s0);
        for (let i = 0; i < 9; i++) { const L = 30 + r() * 18, w = L * (0.27 + r() * 0.08); for (const sd of [-1, 1]) lf54(x, y, a + sd * (0.85 + r() * 0.35), L * (1 - i * 0.045), w, sh * (0.82 + r() * 0.36)); x += Math.cos(a) * 13; y += Math.sin(a) * 13; a += bend; } lf54(x, y, a, 38, 11, sh); }
      const A = xa.getImageData(0, 0, W, W).data, C = xb.getImageData(0, 0, W, W).data, d = new Uint8Array(W * W * 4); for (let i = 0; i < d.length; i += 4) { d[i] = C[i]; d[i + 1] = C[i + 1]; d[i + 2] = C[i + 2]; d[i + 3] = A[i]; }
      const t = new THREE.DataTexture(d, W, W, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; owned.push(t); return t; }
    const LAMP_VC = `uniform vec4 uLmp[${LAMPN}]; varying vec2 vLmp; varying vec3 vLw;\n`;
    const LAMP_VB = `{ vec4 lw = vec4(transformed, 1.0); vec3 ln = normal;
#ifdef USE_INSTANCING
  lw = instanceMatrix * lw; ln = mat3(instanceMatrix) * ln;
#endif
  lw = modelMatrix * lw; ln = mat3(modelMatrix) * ln; ln /= max(length(ln), 1e-5); vLw = lw.xyz; float a = 0.0, b = 0.0;
  for (int i = 0; i < ${LAMPN}; i++) { vec3 d = uLmp[i].xyz - lw.xyz; float q = dot(d, d), s = sqrt(q), f = uLmp[i].w * max(0.0, 1.0 / (1.0 + q * 0.035) - 0.024) * mix(0.30, 1.0, smoothstep(-0.35, 0.35, d.y / s)); a += f * max(dot(ln, d) / s, 0.0); b += f; } vLmp = vec2(a, b); }\n`;
    function lampLit(m, o = {}) { if (!m || m.userData.lmp54) return m; m.userData.lmp54 = 1; const prev = m.onBeforeCompile, was = m.customProgramCacheKey ? m.customProgramCacheKey() : '', U = { uLmk: { value: new THREE.Vector2(o.k == null ? 1 : o.k, o.dark == null ? 1 : o.dark) } }, leaf = !!o.leaf, wall = o.wall || null; m.userData.lmk54 = U.uLmk.value;
      m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); Object.assign(sh.uniforms, LAMPU, U); if (leaf || wall) Object.assign(sh.uniforms, LEAFU);
        sh.vertexShader = LAMP_VC + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n' + LAMP_VB);
        sh.fragmentShader = 'varying vec2 vLmp; varying vec3 vLw; uniform vec3 uLmc; uniform vec2 uLmk;\n' + (leaf || wall ? 'uniform sampler2D uLfT; uniform vec4 uLfS; uniform vec4 uLfG; vec4 lfT = vec4(0.5, 0.5, 0.5, 1.0); float lfM = 0.0;\n' : '') + sh.fragmentShader;
        if (leaf) sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
{ float hi = max(diffuseColor.r, diffuseColor.b); lfM = smoothstep(0.10, 0.30, (diffuseColor.g - hi) / max(diffuseColor.g, 1e-5)); vec3 an = abs(cross(dFdx(vLw), dFdy(vLw))); vec2 q = an.y > max(an.x, an.z) ? vLw.xz : an.x > an.z ? vLw.zy + vec2(0.37, 0.0) : vLw.xy + vec2(0.0, 0.61);
  lfT = mix(texture2D(uLfT, q * uLfS.x), texture2D(uLfT, q * uLfS.y + 0.31), smoothstep(uLfS.z, uLfS.w, vViewPosition.z)); float cut = step(0.5, lfM); diffuseColor.a *= mix(1.0, lfT.a, cut); diffuseColor.rgb *= mix(1.0, uLfG.x + uLfG.y * lfT.b, lfM); }`)
          .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + vec3(lfT.xy - 0.5, 0.0) * (uLfG.z * lfM));');
        /* (a picture of a forest's edge, far off and unlit: its own faint colour stays as it was, and what a torch or a lamp throws on it falls on leaves) */
        if (wall) sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\nlfT = texture2D(uLfT, vMapUv * vec2(${wall[0].toFixed(1)}, ${wall[1].toFixed(1)}) * 0.62); lfM = 1.0; diffuseColor.rgb = vec3(0.020, 0.036, 0.013) * (uLfG.x + uLfG.y * lfT.b);`).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + vec3(lfT.xy - 0.5, 0.0) * uLfG.z);');
        sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', (leaf || wall ? 'outgoingLight = outgoingLight * uLmk.y + diffuseColor.rgb * uLmc * (uLmk.x * mix(vLmp.x, mix(vLmp.x, vLmp.y, uLfG.w), lfM));' : 'outgoingLight = outgoingLight * uLmk.y + diffuseColor.rgb * uLmc * (uLmk.x * vLmp.x);') + '\n#include <opaque_fragment>'); };
      m.customProgramCacheKey = function () { return (leaf ? 'leaf54|' : wall ? 'wall54|' + wall + '|' : 'lamp54|') + was; }; m.needsUpdate = true; return m; }
    /* THE ROAD GIVES A LAMP BACK: asphalt worn smooth and a little damp at night: under each lamp a long soft streak toward the eye, broken by the stone's own grain; worked out from the lamps' places, no second drawing of the world */
    function sheen54(m, k = 1) { const prev = m.onBeforeCompile, was = m.customProgramCacheKey ? m.customProgramCacheKey() : '', U = { uShk: { value: new THREE.Vector4(k, 34, 2.1, 0) } }; m.userData.shk54 = U.uShk.value;
      m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); Object.assign(sh.uniforms, { uLmp: LAMPU.uLmp, uLmc: LAMPU.uLmc }, U); sh.vertexShader = 'varying vec3 vShw;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvShw = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = `varying vec3 vShw; uniform vec4 uLmp[${LAMPN}]; uniform vec3 uLmc; uniform vec4 uShk;\n` + sh.fragmentShader.replace('#include <opaque_fragment>', `{ vec3 e = vShw - cameraPosition; float de = length(e.xz), se = -e.y / max(de, 1e-3), sum = 0.0; vec2 ue = e.xz / max(de, 1e-3); float g = clamp((diffuseColor.r + diffuseColor.g) * 9.0, 0.35, 1.7);
  for (int i = 0; i < ${LAMPN}; i++) { vec2 l = uLmp[i].xz - cameraPosition.xz; float dl = length(l); if (dl < de) continue; vec2 ul = l / dl; float side = (ue.x * ul.y - ue.y * ul.x), sl = (uLmp[i].y - vShw.y + cameraPosition.y - vShw.y) / dl; if (dot(ue, ul) < 0.0) continue; float up = se / max(sl, 1e-3); sum += uLmp[i].w * exp(-side * side * uShk.y * uShk.y) * exp(-abs(log(max(up, 1e-3))) * uShk.z) * (1.0 / (1.0 + dl * dl * 0.0016)); }
  float fr = pow(1.0 - clamp(-e.y / length(e), 0.0, 1.0), 4.0); outgoingLight += uLmc * (0.020 * uShk.x * g * fr * sum); }\n#include <opaque_fragment>`); };
      m.customProgramCacheKey = () => 'sheen54|' + was; m.needsUpdate = true; return m; }
    function leafy(m, o = {}) { if (!LEAFU.uLfT.value) LEAFU.uLfT.value = wLeafSheet54(54601); m.alphaTest = 0.5; m.alphaToCoverage = true; m.side = THREE.DoubleSide; return lampLit(m, Object.assign({ leaf: true }, o)); }
    /* a wall of far trees whose leaves a torch finds: its picture at its own brightness, and light on it */
    function forest54(pic, w, h, hex) { if (!LEAFU.uLfT.value) LEAFU.uLfT.value = wLeafSheet54(54601); return lampLit(M({ map: pic, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, emissive: hex, emissiveMap: pic }), { wall: [w, h] }); }
    /* every material of a model stood in the world */
    const litAll = (f, o) => (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.isMeshStandardMaterial) f(mt, o); });
    /* THE AIR ROUND A LAMP. Its glow was a disc with an edge, like a second moon: a small bright middle now and a long soft fall to nothing; and the light in the damp air under it, a
       soft cone from its head to the ground, laid as a card that always faces the lens. Both dim, die and stutter with it (its own records: b_world.js lampK). A card's light stands in its ALPHA: the haze is laid on a card's
       colour, and an additive one with a black ground stood far off as a pale board (the first cut's pictures) */
    const airPic54 = (W, H, f) => { const [c, x] = wCanvas(W, H), I = x.createImageData(W, H), d = I.data; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const v = Math.max(0, Math.min(1, f((i + 0.5) / W * 2 - 1, (j + 0.5) / H))), k = (j * W + i) * 4; d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = Math.round(255 * v); } x.putImageData(I, 0, 0); return tex(done(THREE, c, false)); };
    const HALO54 = airPic54(128, 128, (u, v) => { const r = Math.hypot(u, v * 2 - 1), e = Math.max(0, 1 - r); return Math.exp(-r * r * 260) + (0.30 * Math.exp(-r * 9) + 0.10 * Math.exp(-r * 3.2)) * e * e; });
    const BEAM54 = airPic54(128, 128, (u, v) => { const w = 0.16 + 0.70 * v, q = u / w; return Math.exp(-q * q * 1.9) * Math.pow(1 - v, 1.15) * (1 - Math.exp(-v * 14)) / (0.34 + 1.2 * v) * 0.62 * Math.max(0, 1 - Math.pow(Math.abs(u), 6)); });
    function halo54(rec, size) { rec.m.map = HALO54; rec.q.scale.set(size, size, 1); return rec; }
    function beam54(x, z) { const m = new THREE.SpriteMaterial({ map: BEAM54, color: 0xffa654, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(m); const q = new THREE.Sprite(m); q.center.set(0.5, 1); q.position.set(x, 6.74, z); q.scale.set(9.4, 6.9, 1); q.renderOrder = 2; gR.add(q); const rec = { q, m, o0: 0.3, look: 'lamps' }; pools.push(rec); return rec; }
    /* A CROWN LINE HAS LEAVES: laid on a far trees' picture once its crowns stand: small leaves past the outline, slits of sky inside it, up and down every step of it. A stream of its own, so every crown stands where it stood */
    function leafEdge54(x, W, H, seed, wrap) { const r = rng(seed), img = x.getImageData(0, 0, W, H).data, top = new Int16Array(W); for (let i = 0; i < W; i++) { let y = 0; while (y < H && img[(y * W + i) * 4 + 3] < 128) y++; top[i] = y; }
      const dot = (px, py, L) => { const a = r() * 6.2832; for (const ox of wrap ? [-W, 0, W] : [0]) { if (px + ox < -8 || px + ox > W + 8) continue; x.beginPath(); x.ellipse(px + ox, py, L, L * 0.45, a, 0, 6.2832); x.fill(); } };
      x.fillStyle = '#0b0f0b'; for (let i = 0; i < W * 3; i++) { const px = r() * W, t = top[px | 0]; if (t < H) dot(px + (r() - 0.5) * 5, t + (r() - 0.66) * 10, 1.8 + r() * 4); }
      for (let i = 0; i < W; i++) { const a = top[i], b = top[(i + 1) % W]; if ((i + 1 < W || wrap) && Math.abs(a - b) > 4 && a < H && b < H) for (let y = Math.min(a, b); y < Math.max(a, b); y += 2.5) dot(i + (r() - 0.5) * 11, y, 1.8 + r() * 4); }
      x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < W * 1.2; i++) { const px = r() * W, t = top[px | 0]; if (t < H) dot(px, t + 3 + r() * r() * 34, 0.9 + r() * 2.2); } x.globalCompositeOperation = 'source-over'; }
    /* a ragged row of shoots, 2.4 m of it: what stands up out of a hedge's top and along a bank's edge, so neither ends in a ruled line */
    function wShoots54(seed) { const W = 512, H = 128, [c, x] = wCanvas(W, H), r = rng(seed); x.clearRect(0, 0, W, H); const lf = (px, py, a, L, g) => { x.fillStyle = `rgb(${g * 0.62 | 0},${g | 0},${g * 0.42 | 0})`; for (const ox of [-W, 0, W]) { x.save(); x.translate(px + ox, py); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.35, -L * 0.3, L, 0); x.quadraticCurveTo(L * 0.35, L * 0.3, 0, 0); x.fill(); x.restore(); } };
      for (let k = 0; k < 120; k++) { const px = r() * W, tall = H * (0.25 + r() * r() * 0.7), n = 7 + (r() * 7 | 0), bend = (r() - 0.5) * 30, g0 = 46 + r() * 52; for (let i = 0; i < n; i++) { const u = i / (n - 1), y = H + 4 - tall * u, X = px + bend * u * u; lf(X, y, -1.57 + (i & 1 ? 1 : -1) * (0.5 + r() * 0.7), 15 + r() * 13, g0 * (0.7 + 0.5 * u)); } }
      return c; }
