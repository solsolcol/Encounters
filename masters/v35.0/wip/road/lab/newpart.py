# newpart.py : writes masters/v32.0/parts/b_worldz_light.js (the bark's table from pic/dump/bark54.txt)
B=open('/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/dump/bark54.txt').read()
T=r'''    /* ================================================================ THE LAMPS' LIGHT ON WHATEVER STANDS IN IT, AND LEAVES THAT ARE LEAVES
       (v35.0, 25 and 28 Dec 2026, his R238: "work backwards to all previous chapters and improve every single chapter with this chapter 's same level of
       quality and polish"; the road's pictures of build 245 read beside the finale's street). WHAT WAS SEEN: a street lamp here is paint on the ground
       and a glow at its head (v9.4: never a light), so nothing that STOOD in it was lit: the grass stood black in the bright pool, a crown was the
       same dark green beside a lamp and forty metres from it, the poles silver as by day. And every crown was plain shards of green as long as an arm.
       ONE PIECE FOR ALL OF IT, hooks on a material and no light added (the engine's count of lights, and so every other program, as it was):
         lampLit(m, o)   what eight lamps throw on a thing, worked out where its corners are (eight short sums a corner, nothing a point), laid on its own
                         paint after the scene's lights; each lamp by its own dimming (b_world.js lampK: `Lp.lit`), so the one that dies takes its light
                         off the trees with it and the one that stutters stutters on them. k how much, dark how much of the night's own light it keeps,
                         thin how much goes through it (a blade, a leaf)
         leafy(m, g)     the same, and its leaves cut into small ones: one painted sheet of sprays (LEAF54) laid flat on every shard in the world's own
                         metres, each leaf its own lean and its own shade. What is bark stays whole: BARK54 says which corners are
         forest54, hedge54   a wall of leaves far off or clipped: the same sheet as its paint, in clumps with the dark between them
       Nothing is taken away: the same trees, each where it stood (R241) */
    const LAMPN = RS.lamps.length;
    const LAMPU = { uLmp: { value: RS.lamps.map(s => { const [x, z] = roadPos(s, 3.4); return new THREE.Vector4(x, 6.55, z, 1); }) }, uLmc: { value: new THREE.Vector3(6.6, 3.75, 1.15) } };
    /* uLfS: the sheet's scale near and far, and between how many metres a point of the picture it goes from one to the other (by the picture, not by the distance: a long lens brings a tree near, a small window sets it far);
       uLfG: a leaf's darkest, its range, its lean, the lamps' share that goes through it; uLfO: how many sprays are let go near: inside a shard, and how many more toward its rim, so no shard ends in a straight cut edge (a shard is a flat closed thing: at its rim the corners' own leans turn away from the face, and that is read, no data needed); how many far off, where past some 90 m a crown is whole; how olive a lamp turns a leaf */
    const LEAFU = { uLfT: { value: null }, uLfS: { value: new THREE.Vector4(0.78, 0.21, 0.016, 0.055) }, uLfG: { value: new THREE.Vector4(0.30, 1.40, 0.95, 0.62) }, uLfO: { value: new THREE.Vector4(0.02, 0.34, 0.08, 0.30) } };
    /* WHICH CORNERS OF A ROAD TREE ARE BARK (28 Dec 2026). Told by the paint's green alone, a mossy limb was cut into leaves and one saw through it (two metres over his head at 18 and 268 m). Told now by shape and paint together, smoothed over the skin (a leaf is flat with
       its two sides close together, a limb is round), for each of the two trees' three bodies, known by how many corners it has: run lengths, leaf first, five bits a letter. THE TREE's crown is made of thick pads, no flat shards: its own is told by the paint, as it was */
    const BARK54 = @@BARK@@;
    function barkOf54(g) { const n = g && g.attributes.position ? g.attributes.position.count : 0, s = BARK54[n]; if (!s) return false; if (g.attributes.aLfk) return true;
      const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-', o = new Uint8Array(n); let i = 0, v = 0, on = true; for (const c of s) { const k = A.indexOf(c); v = v * 32 + (k & 31); if (k < 32) { if (on) o.fill(255, i, i + v); i += v; on = !on; v = 0; } }
      g.setAttribute('aLfk', new THREE.BufferAttribute(o, 1, true)); return true; }
    /* a sheet of sprays, 1.28 m of it, wrapping both ways: red and green hold a leaf's lean, blue its shade, alpha its shape AND its place in the pile: each spray has its own number from the back to the front, so fewer of them can be asked for near his eye, where a crown's shard is a big flat thing,
       and all of them far off (written point by point: a canvas keeps no colour where nothing is drawn) */
    function wLeafSheet54(seed) {
      const W = 512, r = rng(seed), [ca, xa] = wCanvas(W, W), [cb, xb] = wCanvas(W, W); xa.fillStyle = '#000'; xa.fillRect(0, 0, W, W); xb.fillStyle = 'rgb(128,128,96)'; xb.fillRect(0, 0, W, W);
      const lf54 = (px, py, a, L, w, sh, lv) => { const lx = 128 + Math.cos(a) * 34 + (r() - 0.5) * 70, ly = 128 + Math.sin(a) * 34 + (r() - 0.5) * 70;
        for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const cx = px + ox, cy = py + oy; if (cx < -L || cx > W + L || cy < -L || cy > W + L) continue;
          for (const [x, st] of [[xa, `rgb(${lv | 0},${lv | 0},${lv | 0})`], [xb, `rgb(${lx | 0},${ly | 0},${sh | 0})`]]) { x.save(); x.translate(cx, cy); x.rotate(a); x.fillStyle = st; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.32, -w, L, 0); x.quadraticCurveTo(L * 0.32, w, 0, 0);
            /* (its edge dark, where it lies over the next one: a leaf is told from the leaves behind it) */
            if (x === xb) { x.strokeStyle = `rgba(${lx | 0},${ly | 0},${(sh * 0.34) | 0},0.85)`; x.lineWidth = 2.6; x.stroke(); } x.fill();
            if (x === xb) { x.strokeStyle = `rgba(${lx | 0},${ly | 0},${Math.min(255, sh * 1.35) | 0},0.8)`; x.lineWidth = 1.6; x.beginPath(); x.moveTo(1, 0); x.lineTo(L * 0.9, 0); x.stroke(); } x.restore(); } } };
      /* (the sprays far down first and dark, the near ones over them and lighter: a crown has depth) */
      let nth = 0; for (const [n, s0, s1] of [[24, 30, 74], [22, 58, 126], [18, 105, 225]]) for (let k = 0; k < n; k++) { let x = r() * W, y = r() * W, a = r() * 6.2832; const bend = (r() - 0.5) * 0.16, sh = s0 + r() * (s1 - s0), lv = 146 + 109 * (nth++) / 63;
        for (let i = 0; i < 8; i++) { const L = 32 + r() * 18, w = L * (0.21 + r() * 0.07); for (const sd of [-1, 1]) lf54(x, y, a + sd * (0.85 + r() * 0.35), L * (1 - i * 0.045), w, sh * (0.82 + r() * 0.36), lv); x += Math.cos(a) * 17; y += Math.sin(a) * 17; a += bend; } lf54(x, y, a, 40, 10, sh, lv); }
      const A = xa.getImageData(0, 0, W, W).data, C = xb.getImageData(0, 0, W, W).data, d = new Uint8Array(W * W * 4); for (let i = 0; i < d.length; i += 4) { d[i] = C[i]; d[i + 1] = C[i + 1]; d[i + 2] = C[i + 2]; d[i + 3] = A[i]; }
      const t = new THREE.DataTexture(d, W, W, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; owned.push(t); return t; }
    const leafSheet54 = () => { if (!LEAFU.uLfT.value) LEAFU.uLfT.value = wLeafSheet54(54601); };
    const LAMP_VC = `uniform vec4 uLmp[${LAMPN}]; varying vec2 vLmp; varying vec3 vLw;\n`;
    const LAMP_VB = `{ vec4 lw = vec4(transformed, 1.0); vec3 ln = normal;
#ifdef USE_INSTANCING
  lw = instanceMatrix * lw; ln = mat3(instanceMatrix) * ln;
#endif
  lw = modelMatrix * lw; ln = mat3(modelMatrix) * ln; ln /= max(length(ln), 1e-5); vLw = lw.xyz; float a = 0.0, b = 0.0;
  for (int i = 0; i < ${LAMPN}; i++) { vec3 d = uLmp[i].xyz - lw.xyz; float q = dot(d, d), s = sqrt(q), f = uLmp[i].w * max(0.0, 1.0 / (1.0 + q * 0.035) - 0.024) * mix(0.30, 1.0, smoothstep(-0.35, 0.35, d.y / s)); a += f * max(dot(ln, d) / s, 0.0); b += f; } vLmp = vec2(a, b); }\n`;
    const LEAF_FC = 'uniform sampler2D uLfT; uniform vec4 uLfS; uniform vec4 uLfG; uniform vec4 uLfO; vec4 lfT = vec4(0.5, 0.5, 0.5, 1.0); float lfM = 0.0;\n';
    function lampLit(m, o = {}) { if (!m || m.userData.lmp54) return m; m.userData.lmp54 = 1; const prev = m.onBeforeCompile, was = m.customProgramCacheKey ? m.customProgramCacheKey() : '', U = { uLmk: { value: new THREE.Vector4(o.k == null ? 1 : o.k, o.dark == null ? 1 : o.dark, o.thin || 0, o.olive || 0) } }, leaf = !!o.leaf, bark = !!o.bark, flat = !!m.flatShading, wall = o.wall || null; m.userData.lmk54 = U.uLmk.value;
      if (wall) { U.uWlc = { value: new THREE.Vector4(...wall.col, wall.thin) }; U.uWls = { value: new THREE.Vector4(wall.w, wall.h, wall.leaf, wall.dark) }; m.userData.wlc54 = U.uWlc.value; m.userData.wls54 = U.uWls.value; }
      m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); Object.assign(sh.uniforms, LAMPU, U); if (leaf || wall) Object.assign(sh.uniforms, LEAFU);
        sh.vertexShader = LAMP_VC + (bark ? 'attribute float aLfk; varying float vLfk;\n' : '') + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n' + LAMP_VB + (bark ? 'vLfk = aLfk;\n' : ''));
        sh.fragmentShader = 'varying vec2 vLmp; varying vec3 vLw; uniform vec3 uLmc; uniform vec4 uLmk;\n' + (bark ? 'varying float vLfk;\n' : '') + (leaf || wall ? LEAF_FC : '') + (wall ? 'uniform vec4 uWlc; uniform vec4 uWls;\n' : '') + sh.fragmentShader;
        /* (laid on the plane of the world each face lies nearest to; how large a point of the picture is on the leaf says which scale: cr is that point's own patch of the shard) */
        if (leaf) sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
{ float gr = (diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) / max(diffuseColor.g, 1e-5); lfM = ${bark ? 'smoothstep(0.02, 0.16, gr) * step(0.5, vLfk)' : 'smoothstep(0.10, 0.30, gr)'}; vec3 cr = cross(dFdx(vLw), dFdy(vLw)), an = abs(cr); vec2 q = an.y > max(an.x, an.z) ? vLw.xz : an.x > an.z ? vLw.zy + vec2(0.37, 0.0) : vLw.xy + vec2(0.0, 0.61);
  float px = sqrt(length(cr)), fr = smoothstep(uLfS.z, uLfS.w, px), cut = step(0.5, lfM), rim = ${flat ? '0.3' : 'smoothstep(0.03, 0.38, 1.0 - abs(dot(normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), cr / max(length(cr), 1e-12))))'}; vec4 nr = texture2D(uLfT, q * uLfS.x), fa = texture2D(uLfT, q * uLfS.y + 0.31); nr.a -= fr * 0.5; fa.a -= 0.5 - fr * 0.5; lfT = nr.a > fa.a ? nr : fa; diffuseColor.a *= mix(1.0, lfT.a - mix(uLfO.x + uLfO.y * rim, mix(uLfO.z, -0.08, smoothstep(0.05, 0.11, px)), fr), cut); diffuseColor.rgb *= mix(1.0, uLfG.x + uLfG.y * lfT.b, lfM); }`)
          .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + vec3(lfT.xy - 0.5, 0.0) * (uLfG.z * lfM));');
        /* (a wall of leaves: its own picture gives its outline and, far off, its own faint colour; what a torch or a lamp throws on it falls on leaves, two sheets of them at two scales changing places from clump to clump so none is seen to come again, and between the clumps it is dark) */
        if (wall) sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
{ vec2 w = vMapUv * uWls.xy; float n = sin(w.x * 0.93 + sin(w.y * 1.31 + 0.7) * 1.6) * sin(w.y * 1.17 + sin(w.x * 0.71) * 1.9 + 1.3), c = smoothstep(-0.55, 0.65, n); vec2 v = mat2(0.80, 0.60, -0.60, 0.80) * w; lfT = mix(texture2D(uLfT, w * uWls.z), texture2D(uLfT, v * uWls.z * 0.77 + 0.43), smoothstep(-0.12, 0.12, sin(w.x * 1.7 + w.y * 0.6) + sin(w.y * 2.1 - w.x * 0.8)));
  lfM = uWlc.w; diffuseColor.rgb = uWlc.rgb * (uLfG.x + uLfG.y * lfT.b) * mix(uWls.w, 1.0, c) * mix(0.35, 1.0, step(0.3, lfT.a)); }`).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + vec3(lfT.xy - 0.5, 0.0) * uLfG.z);');
        /* (sodium light on a leaf: olive, never the green of noon; and a leaf that leans to the lamp takes more of it than its neighbour) */
        sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', (leaf || wall ? 'float lfS = uLfO.w * lfM, lfW = 0.28 + 0.76 * lfT.x, lfV = uLfG.w * lfM;' : 'float lfS = uLmk.w, lfW = 1.0, lfV = uLmk.z;') + '\nvec3 lfA = mix(diffuseColor.rgb, vec3(1.12, 0.86, 0.26) * dot(diffuseColor.rgb, vec3(0.30, 0.60, 0.10)), lfS); outgoingLight = outgoingLight * uLmk.y + lfA * uLmc * (uLmk.x * lfW * mix(vLmp.x, vLmp.y, lfV));' + '\n#include <opaque_fragment>'); };
      m.customProgramCacheKey = function () { return (leaf ? 'leaf54' + (bark ? 'b' : '') + (flat ? 'f|' : '|') : wall ? 'wall54|' : 'lamp54|') + was; }; m.needsUpdate = true; return m; }
    /* (the cut's soft edge is given to the card's own four samples a point; the picture's own alpha is kept whole by the blend: a page's canvas with holes in it is a page showing through) */
    function leafy(m, g) { leafSheet54(); m.alphaTest = 0.5; m.alphaToCoverage = true; m.side = THREE.DoubleSide; m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.ZeroFactor; m.blendSrcAlpha = THREE.ZeroFactor; m.blendDstAlpha = THREE.OneFactor; return lampLit(m, { leaf: true, bark: barkOf54(g) }); }
    /* WHERE A WALL OF FAR TREES BEGINS AND ENDS (C21, 9; 28 Dec 2026): its picture was cut there as with a ruler, and beside the hill and behind the grove at 46 m it stood against the sky as a black board. Its last three metres are let go in the shape of crowns now, up its height and a
       little further back the higher it goes. The picture runs along the road by the road's own metres, so its own numbers say where a point stands: E = [from, to, from, to], W and H the picture's metres */
    function ends54(m, E, W, H) { const prev = m.onBeforeCompile, was = m.customProgramCacheKey ? m.customProgramCacheKey() : '', U = { uNdE: { value: new THREE.Vector4(...E) }, uNdS: { value: new THREE.Vector2(W, H) } };
      m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); Object.assign(sh.uniforms, U); sh.fragmentShader = 'uniform vec4 uNdE; uniform vec2 uNdS;\n' + sh.fragmentShader.replace('#include <alphatest_fragment>', `{ vec2 w = vMapUv * uNdS; float d = max(min(w.x - uNdE.x, uNdE.y - w.x), min(w.x - uNdE.z, uNdE.w - w.x)), h = w.y;
  float n = 0.9 * sin(h * 1.7 + 0.6) + 0.55 * sin(h * 4.3 + 2.1) + 0.28 * sin(h * 11.0 + w.x * 5.0) + 0.16 * sin(h * 23.0 - w.x * 9.0); diffuseColor.a *= step(1.9 + n + 0.45 * max(h - uNdS.y * 0.38, 0.0), d); }\n#include <alphatest_fragment>`); };
      m.customProgramCacheKey = () => 'ends54|' + was; m.needsUpdate = true; return m; }
    /* a wall of far trees whose leaves a torch finds: its picture at its own brightness, and light on it */
    function forest54(pic, w, h, hex) { leafSheet54(); return lampLit(M({ map: pic, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, emissive: hex, emissiveMap: pic }), { wall: { w, h, leaf: 0.62, dark: 0.10, thin: 1, col: [0.020, 0.034, 0.012] } }); }
    /* a clipped hedge's leaves, a finger long */
    function hedge54(m, w, h) { leafSheet54(); return lampLit(m, { k: 1.15, wall: { w, h, leaf: 1.7, dark: 0.55, thin: 0.45, col: [0.017, 0.040, 0.012] } }); }
    /* every leaf of a model stood in the world, whichever hand toned it (the road's, the hill's, the village's) */
    const leafAll = (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.isMeshStandardMaterial) leafy(mt, q.geometry); });
    /* THE AIR ROUND A LAMP. Its glow was a disc with an edge, like a second moon: a small bright middle now and a long soft fall to nothing; and the light in the damp air under it, a
       soft cone from its head to the ground, laid as a card that always faces the lens. Both dim, die and stutter with it (its own records: b_world.js lampK). A card's light stands in its ALPHA: the haze is laid on a card's
       colour, and an additive one with a black ground stood far off as a pale board (the first cut's pictures) */
    const airPic54 = (W, H, f) => { const [c, x] = wCanvas(W, H), I = x.createImageData(W, H), d = I.data; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const v = Math.max(0, Math.min(1, f((i + 0.5) / W * 2 - 1, (j + 0.5) / H))), k = (j * W + i) * 4; d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = Math.round(255 * v); } x.putImageData(I, 0, 0); return tex(done(THREE, c, false)); };
    const HALO54 = airPic54(128, 128, (u, v) => { const r = Math.hypot(u, v * 2 - 1), e = Math.max(0, 1 - r); return 0.42 * Math.exp(-r * r * 120) + (0.30 * Math.exp(-r * 9) + 0.10 * Math.exp(-r * 3.2)) * e * e; });
    const BEAM54 = airPic54(128, 128, (u, v) => { const w = 0.16 + 0.70 * v, q = u / w; return Math.exp(-q * q * 1.9) * Math.pow(1 - v, 1.15) * (1 - Math.exp(-v * 14)) / (0.34 + 1.2 * v) * 0.62 * Math.max(0, 1 - Math.pow(Math.abs(u), 6)); });
    function halo54(rec, size) { rec.m.map = HALO54; rec.q.scale.set(size, size, 1); return rec; }
    function beam54(x, z) { const m = new THREE.SpriteMaterial({ map: BEAM54, color: 0xffa654, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(m); const q = new THREE.Sprite(m); q.center.set(0.5, 1); q.position.set(x, 6.8, z); q.scale.set(9.4, 6.96, 1); q.renderOrder = 2; gR.add(q); const rec = { q, m, o0: 0.3, look: 'lamps' }; pools.push(rec); return rec; }
    /* A CROWN LINE HAS LEAVES: laid on a far trees' picture once its crowns stand: tufts of small leaves past the outline, here and there and never in a row, and up and down every step of it. A stream of its own, so every crown stands where it stood */
    function leafEdge54(x, W, H, seed, wrap) { const lo = wrap ? 0 : 26, hi = wrap ? W : W - 26, r = rng(seed), img = x.getImageData(0, 0, W, H).data, top = new Int16Array(W); for (let i = 0; i < W; i++) { let y = 0; while (y < H && img[(y * W + i) * 4 + 3] < 128) y++; top[i] = y; }
      const dot = (px, py, L) => { const a = r() * 6.2832; for (const ox of wrap ? [-W, 0, W] : [0]) { if (px + ox < -8 || px + ox > W + 8) continue; x.beginPath(); x.ellipse(px + ox, py, L, L * 0.45, a, 0, 6.2832); x.fill(); } }, bell = () => (r() + r() + r() - 1.5) / 1.5;
      x.fillStyle = '#0b0f0b'; for (let i = 0; i < W * 0.17; i++) { const px = lo + r() * (hi - lo), n = 9 + r() * 22, sx = 4 + r() * 12, sy = 3 + r() * r() * 11; for (let k = 0; k < n; k++) { const qx = px + bell() * sx, t = top[((qx | 0) % W + W) % W]; if (t < H) dot(qx, t + (r() * 0.9 - 0.62) * sy, 1.5 + r() * 3.4); } }
      for (let i = 0; i < W; i++) { const a = top[i], b = top[(i + 1) % W]; if ((wrap || (i > 6 && i < W - 8)) && Math.abs(a - b) > 4 && a < H && b < H) for (let y = Math.min(a, b); y < Math.max(a, b); y += 2.5) dot(i + (r() - 0.5) * 11, y, 1.8 + r() * 4); }
      /* (a crown is thin at its rim: the sky through it in a few ragged places) */
      x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < W * 0.035; i++) { const px = lo + r() * (hi - lo), t = top[px | 0], n = 3 + r() * 7; if (t < H) for (let k = 0; k < n; k++) dot(px + bell() * 9, t + 5 + r() * 13, 0.8 + r() * 1.9); } x.globalCompositeOperation = 'source-over'; }
    /* a ragged row of shoots, 2.4 m of it: what stands up out of a hedge's top, so it does not end in a ruled line */
    function wShoots54(seed) { const W = 512, H = 128, [c, x] = wCanvas(W, H), r = rng(seed); x.clearRect(0, 0, W, H); const lf = (px, py, a, L, g) => { x.fillStyle = `rgb(${g * 0.62 | 0},${g | 0},${g * 0.42 | 0})`; for (const ox of [-W, 0, W]) { x.save(); x.translate(px + ox, py); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.35, -L * 0.3, L, 0); x.quadraticCurveTo(L * 0.35, L * 0.3, 0, 0); x.fill(); x.restore(); } };
      for (let k = 0; k < 120; k++) { const px = r() * W, tall = H * (0.25 + r() * r() * 0.7), n = 7 + (r() * 7 | 0), bend = (r() - 0.5) * 30, g0 = 46 + r() * 52; for (let i = 0; i < n; i++) { const u = i / (n - 1), y = H + 4 - tall * u, X = px + bend * u * u; lf(X, y, -1.57 + (i & 1 ? 1 : -1) * (0.5 + r() * 0.7), 15 + r() * 13, g0 * (0.7 + 0.5 * u)); } }
      return c; }
'''
open('/tmp/claude-0/s/917798009212/scratchpad/ag/road/tree/masters/v32.0/parts/b_worldz_light.js','w',encoding='utf-8').write(T.replace('@@BARK@@',B))
