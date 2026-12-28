    /* ================================================================ THE HOTEL'S OWN BUILDING, THE VIADUCT AND THE ROAD'S HARD THINGS (masters/v33.0/parts/b_worldh_hotel.js)
       (R156 and R153, 23 Dec 2026: "You didnt even improve the buildings itself."; docs/research/V33.0-BUILDINGS.md and V33.0-STREET.md)
       The hotel over the porch was one painting 24 m by 42 m, its foot two blank panels of pale stone, the railway's deck a brown slab on brown boxes, the road bare paint and
       asphalt. Built here instead: hotelTower, hotelFoot, forecourtWalls, viaduct, roadThings, each called once by b_world.js where the old piece stood.
       Functions only (this part stands after b_world.js, whose code calls them before anything at this level has run: nothing here is read before it is set). */
    /* what is built inside goes into meshes of its own under `parent`; whatever b_world.js had waiting is left waiting, so nothing of its is split in two */
    function hvOwn(parent, fn) { const keep = [...batches]; batches.clear(); fn(); flush(parent); for (const [k, v] of keep) batches.set(k, v); }
    /* a piece of a picture on a wall that faces +x or -x (fq's like, for the walls that face along the row) */
    function hvX(mat, X, z0, z1, y0, y1, f, r = [0, 0, 1, 1]) {
      if (f > 0) quadPart(mat, [X, y0, z1], [X, y0, z0], [X, y1, z0], [X, y1, z1], r); else quadPart(mat, [X, y0, z0], [X, y0, z1], [X, y1, z1], [X, y1, z0], r); }
    /* a flat piece whose picture's corners are given one by one (a picture lying on its side in its sheet) */
    function hvUV(mat, a, b, c, d, ua, ub, uc, ud) { const Bt = batchOf(mat), nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]), l = Math.hypot(nx, ny, nz) || 1;
      [[a, ua], [b, ub], [c, uc], [a, ua], [c, uc], [d, ud]].forEach(([p, u]) => { Bt.p.push(p[0], p[1], p[2]); Bt.n.push(nx / l, ny / l, nz / l); Bt.u.push(u[0], u[1]); }); }
    /* painted light, many patches in one drawing: each [its middle, half across, half along, its colour], dimmed with the street's other lamps by the hour (pools) */
    function hvLight(parent, list, name, look = 'street') {
      const n = list.length, p = new Float32Array(n * 12), u = new Float32Array(n * 8), c = new Float32Array(n * 12), ix = [], S4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      list.forEach((q, i) => { S4.forEach(([s, t], k) => { const o = i * 4 + k; for (let j = 0; j < 3; j++) { p[o * 3 + j] = q[j] + s * q[3 + j] + t * q[6 + j]; c[o * 3 + j] = q[9 + j]; } u[o * 2] = s > 0 ? 1 : 0; u[o * 2 + 1] = t > 0 ? 1 : 0; });
        ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
      const g = new THREE.BufferGeometry(); owned.push(g); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(ix);
      const m = new THREE.MeshBasicMaterial({ map: poolTex, vertexColors: true, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); if (ONEPASS) m.forceSinglePass = true; mats.push(m);
      const q = new THREE.Mesh(g, m); q.name = name; q.renderOrder = 2; parent.add(q); pools.push({ q, m, o0: 1, look }); return q; }
    /* THE KIT: the pictures drawn here, the paints, and the two programs laid on them. (a) the hotel's: cream paint in patches, rain runs under every band, each band's own shade, the
       street lamps on its lower floors and its own uplights standing on the porch's roof, one at the foot of every pier, their light climbing and dying by the fifth floor. (b) the
       concrete's: a joint every three metres, each segment its own tone, the rain out of the joints, the road lamps, the lamps under the deck, the wet road's orange given back to its
       underside and a little of the signs either side. One small picture of noise, two or three reads of it; nothing repeats as a stain would. k: the weather, the lamps, what is
       kept of the even light high up, the uplights. */
    function hvKit() {
      if (hvKit.v) return hvKit.v;
      const N = 128, [nc, nx] = wCanvas(N, N), im = nx.createImageData(N, N), R = rng(55601);
      const lat = (w, h) => { const a = []; for (let i = 0; i < w * h; i++) a.push(R()); return (u, v) => { const px = u * w, py = v * h, ix = Math.floor(px), iy = Math.floor(py); let fx = px - ix, fy = py - iy; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
        const g = (i, j) => a[(((j % h) + h) % h) * w + (((i % w) + w) % w)]; return (g(ix, iy) * (1 - fx) + g(ix + 1, iy) * fx) * (1 - fy) + (g(ix, iy + 1) * (1 - fx) + g(ix + 1, iy + 1) * fx) * fy; }; };
      const lo = lat(6, 6), md = lat(15, 15), hi = lat(43, 43), s1 = lat(41, 4), s2 = lat(17, 3);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = i / N, v = j / N, o = (j * N + i) * 4;
        im.data[o] = 255 * (0.62 * lo(u, v) + 0.38 * md(u, v)); im.data[o + 1] = 255 * (0.4 * md(u, v) + 0.6 * hi(u, v)); im.data[o + 2] = 255 * (0.6 * s1(u, v) + 0.4 * s2(u, v)); im.data[o + 3] = 255; }
      nx.putImageData(im, 0, 0); const nt = tex(done(THREE, nc, true)); nt.colorSpace = THREE.NoColorSpace; matProxy.keepTower = nt;
      const U = { t: { value: nt }, k: { value: new THREE.Vector4(1.0, 1.0, 0.62, 1.0) } };
      const COM = ['varying vec3 vHvP; varying vec3 vHvN; uniform sampler2D uHvT; uniform vec4 uHvK; uniform vec4 uHvL; uniform vec4 uHvF; uniform sampler2D uHvG;',
        'vec3 hvLamps(vec3 n, vec3 P) { float far = step((uHvL.z + uHvL.w) * 0.5, P.z); vec3 L = vec3(12.5 - mod(P.x - uHvL.x + 12.5, 25.0), uHvL.y - P.y, mix(uHvL.z, uHvL.w, far) - P.z); float d2 = dot(L, L);',
        '  return vec3(1.0, 0.6, 0.27) * 30.0 * max(dot(n, L) * inversesqrt(d2), 0.0) * smoothstep(-3.2, 0.6, L.y) / (d2 + 8.0); }'];
      const TOW = COM.concat(['vec3 hvPaint(vec3 c) { float s = abs(vHvN.x) > 0.5 ? vHvP.z : vHvP.x, y = vHvP.y, up = step(abs(vHvN.y), 0.5);',
        '  float a = texture2D(uHvT, vec2(s * 0.043, y * 0.061)).r, b = texture2D(uHvT, vec2(s * 0.29, y * 0.23)).g, below = uHvF.y - mod(y - uHvF.x, uHvF.y);',
        '  c *= 0.80 + 0.26 * a + 0.12 * b;',
        '  float run = smoothstep(0.46, 0.80, texture2D(uHvT, vec2(s * 0.33, y * 0.021)).b) * (0.2 + 0.8 * smoothstep(2.6, 0.0, below));',
        '  c = mix(c, c * vec3(0.36, 0.34, 0.31), uHvK.x * up * 0.62 * run);',
        '  return c * mix(1.0, 1.0 - 0.34 * smoothstep(0.55, 0.0, below), up); }',
        'vec3 hvLit(vec3 lit, vec3 alb) { vec3 n = normalize(vHvN), P = vHvP; float h = max(P.y - uHvF.z, 0.0), dx = abs(mod(P.x - uHvF.w + 1.5, 3.0) - 1.5), sg = 0.40 + 0.085 * h;',
        '  float u = exp(-dx * dx / (sg * sg)) / (0.5 + 0.17 * h) * exp(-h * 0.055) * smoothstep(-0.05, 0.3, P.y - uHvF.z) * smoothstep(82.35, 82.65, P.z);',
        '  u *= abs(n.y) > 0.5 ? (n.y < 0.0 ? 1.5 : 0.0) : abs(n.z) > 0.5 ? max(n.z, 0.0) : 0.6;',
        '  return lit * mix(1.0, uHvK.z, smoothstep(6.0, 24.0, P.y)) + alb * (hvLamps(n, P) + vec3(1.0, 0.72, 0.42) * 0.95 * u * uHvK.w) * uHvK.y; }']).join('\n');
      const VIA = COM.concat(['vec3 hvPaint(vec3 c) { vec3 n = normalize(vHvN), P = vHvP; float q = (P.x - uHvF.x) / 3.0, seg = floor(q), sx = fract(q) * 3.0, je = min(sx, 3.0 - sx), deck = step(9.93, P.y), wall = step(abs(n.y), 0.75);',
        '  vec2 s = abs(n.y) > 0.75 ? P.xz : vec2(abs(n.x) > 0.6 ? P.z : P.x, P.y);',
        '  c *= 0.70 + 0.36 * texture2D(uHvT, s * vec2(0.047, 0.071)).r + 0.22 * texture2D(uHvT, s * 0.53).g;',
        '  c *= mix(1.0, 0.90 + 0.2 * fract(sin(seg * 12.9898) * 43758.5453), deck) * (1.0 - 0.66 * deck * (1.0 - smoothstep(0.014, 0.04, je)));',
        '  float run = smoothstep(0.60, 0.90, texture2D(uHvT, vec2(s.x * 0.087, s.y * 0.011)).b) * smoothstep(0.35, 0.65, texture2D(uHvT, s * vec2(0.021, 0.013)).r), jr = exp(-je * 5.0) * deck * (0.4 + 0.6 * texture2D(uHvT, vec2(seg * 0.37, 0.5)).g);',
        '  return mix(c, c * vec3(0.36, 0.35, 0.33), uHvK.x * clamp(wall * (0.55 * run + 0.38 * jr) + (1.0 - wall) * 0.25 * jr, 0.0, 0.85)); }',
        'vec3 hvLit(vec3 lit, vec3 alb) { vec3 n = normalize(vHvN), P = vHvP; float sd = P.z < uHvF.y ? -1.0 : 1.0;',
        '  vec3 L = vec3(6.25 - mod(P.x - uHvF.z + 6.25, 12.5), 10.86 - P.y, uHvF.y + sd * 3.2 - P.z); float d2 = dot(L, L), e = 1.35 * max(dot(n, L) * inversesqrt(d2), 0.0) / (d2 + 0.55);',
        '  float dn = max(-n.y, 0.0), gx = (P.x - uHvF.w) / 410.0;',
        '  vec3 sg = texture2D(uHvG, vec2(gx, sd < 0.0 ? 0.625 : 0.125)).rgb * (0.10 * dn + 0.16 * max(sd * n.z, 0.0));',
        '  vec3 bn = vec3(1.0, 0.60, 0.30) * 0.10 * dn * (0.55 + 0.45 * cos((P.x - uHvL.x) * 0.2513274));',
        '  lit = mix(vec3(dot(lit, vec3(0.3, 0.59, 0.11))) * vec3(1.0, 0.985, 0.96), lit, 0.45);',
        '  return lit + alb * (hvLamps(n, P) + vec3(0.80, 0.92, 1.0) * 1.25 * e + bn + sg) * uHvK.y; }']).join('\n');
      const hook = (m, glsl, key, F) => { const f = { value: F }, l = { value: WALL55.lamp };
        m.onBeforeCompile = (sh) => { sh.uniforms.uHvT = U.t; sh.uniforms.uHvK = U.k; sh.uniforms.uHvL = l; sh.uniforms.uHvF = f; sh.uniforms.uHvG = WALL55.glow;
          sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vHvP; varying vec3 vHvN;')
            .replace('#include <fog_vertex>', '#include <fog_vertex>\n vHvP = (modelMatrix * vec4(transformed, 1.0)).xyz; vHvN = normalize(mat3(modelMatrix) * objectNormal);');
          sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + glsl).replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = hvPaint(diffuseColor.rgb);')
            .replace('#include <opaque_fragment>', 'outgoingLight = hvLit(outgoingLight, diffuseColor.rgb);\n#include <opaque_fragment>'); };
        m.customProgramCacheKey = () => key; return m; };
      const FT = new THREE.Vector4(4.4, (STX.top - 4.4) / 13, 4.42, LOB.x - STX.hw), FV = new THREE.Vector4(LOB.x - 600, ST.rail, LOB.x - 593.75, LOB.x - 205);
      const paint = (c, e) => hook(M({ map: plasterMap, color: c, roughness: 0.92, emissive: new THREE.Color(c).multiplyScalar(e) }), TOW, 'hvTow', FT);
      /* the hotel's windows, one sheet: six dark ones (a guest asleep behind his curtains, a blind, an empty room, the glass taking the sky's haze) and six lit (drawn curtains glowing with a
         slit between them, a lamp behind the sheers, a television's blue, a cool tube, the lift lobby's own long window), each in its bronze frame */
      const [c, x] = wCanvas(1024, 1280), CW = 1024 / 3, CH = 256, Q = rng(55603);
      const cell = (i, fn) => { x.save(); x.translate((i % 3) * CW, Math.floor(i / 3) * CH); x.beginPath(); x.rect(0, 0, CW, CH); x.clip(); fn(); x.restore(); };
      const glass = (top, bot) => { const g = x.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, CW, CH); };
      const folds = (a, b, col, k0, k1) => { for (let px = a; px < b; px += 3) { const k = k0 + (k1 - k0) * (0.5 + 0.5 * Math.sin(px * 0.33 + Math.sin(px * 0.071) * 2.2)); x.fillStyle = 'rgb(' + col.map(v => Math.round(v * k)).join(',') + ')'; x.fillRect(px, 0, 3.2, CH); } };
      const shade = (dir, k) => { const g = dir ? x.createLinearGradient(0, 0, 0, CH) : x.createLinearGradient(0, CH, 0, 0); g.addColorStop(0, 'rgba(0,0,0,' + k + ')'); g.addColorStop(0.6, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, CW, CH); };
      const blaze = (cx, cy, r, col, a) => { const g = x.createRadialGradient(cx, cy, 2, cx, cy, r); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); x.fillStyle = g; x.fillRect(0, 0, CW, CH); };
      const refl = (a) => { x.fillStyle = 'rgba(214,176,140,' + a + ')'; for (let i = 0; i < 4; i++) { const px = Q() * CW, w = 14 + Q() * 46; x.beginPath(); x.moveTo(px, 0); x.lineTo(px + w, 0); x.lineTo(px + w - 70, CH); x.lineTo(px - 70, CH); x.closePath(); x.fill(); } };
      const frame = (mid = true) => { x.strokeStyle = '#4a4136'; x.lineWidth = 12; x.strokeRect(5, 5, CW - 10, CH - 10); if (mid) { x.lineWidth = 9; x.beginPath(); x.moveTo(CW / 2, 0); x.lineTo(CW / 2, CH); x.stroke(); }
        x.strokeStyle = 'rgba(190,170,140,0.35)'; x.lineWidth = 1.5; x.strokeRect(11, 11, CW - 22, CH - 22); };
      cell(0, () => { folds(0, CW, [50, 44, 38], 0.55, 1.0); shade(false, 0.45); refl(0.05); frame(); });
      cell(1, () => { glass('#2c2724', '#0d0f13'); folds(0, CW * 0.34, [52, 45, 38], 0.5, 1.0); folds(CW * 0.8, CW, [52, 45, 38], 0.5, 1.0); refl(0.06); frame(); });
      cell(2, () => { glass('#332c28', '#0b0d11'); refl(0.09); frame(); });
      cell(3, () => { glass('#26221f', '#0c0e12'); for (let y = 12; y < CH; y += 9) { x.fillStyle = 'rgba(120,112,100,0.16)'; x.fillRect(10, y, CW - 20, 4); } refl(0.05); frame(); });
      cell(4, () => { folds(0, CW, [42, 46, 52], 0.5, 1.0); shade(false, 0.5); refl(0.06); frame(); });
      cell(5, () => { glass('#2a2a2c', '#101317'); refl(0.08); x.fillStyle = '#2e2a26'; x.fillRect(0, CH * 0.42, CW, 7); frame(); });
      cell(6, () => { folds(0, CW, [214, 150, 84], 0.62, 1.0); blaze(CW * 0.5, 40, 190, '255,226,170', 0.55); x.fillStyle = '#ffe9bf'; x.fillRect(CW * 0.5 - 9, 8, 18, CH - 16); shade(false, 0.42); frame(false); });
      cell(7, () => { folds(0, CW, [168, 104, 58], 0.6, 1.0); blaze(CW * 0.62, 70, 170, '255,196,120', 0.35); shade(false, 0.5); frame(); });
      cell(8, () => { folds(0, CW, [226, 184, 128], 0.78, 1.0); blaze(CW * 0.3, 168, 120, '255,240,206', 0.85); x.fillStyle = 'rgba(92,58,30,0.55)'; x.fillRect(CW * 0.3 - 22, 190, 44, 60); x.fillRect(CW * 0.55, 196, 140, 60); frame(); });
      cell(9, () => { folds(0, CW, [70, 96, 150], 0.6, 1.0); blaze(CW * 0.66, 170, 150, '150,190,255', 0.6); shade(true, 0.4); frame(); });
      cell(10, () => { folds(0, CW * 0.42, [196, 204, 210], 0.66, 1.0); glass('#cfd6d6', '#8f9490'); folds(0, CW * 0.4, [150, 160, 172], 0.6, 1.0); folds(CW * 0.74, CW, [150, 160, 172], 0.6, 1.0); x.fillStyle = '#f6fbff'; x.fillRect(CW * 0.44, 20, 92, 8); shade(false, 0.3); frame(); });
      cell(11, () => { glass('#b0945e', '#6c4a2a'); x.fillStyle = '#7a4c2a'; x.fillRect(0, CH * 0.86, CW, CH * 0.14); for (const px of [0.14, 0.38, 0.62, 0.86]) { blaze(CW * px, 8, 74, '255,240,206', 0.6); x.fillStyle = '#fff6da'; x.fillRect(CW * px - 5, 4, 10, 5); }
        x.fillStyle = '#5b3a22'; x.fillRect(CW * 0.2, CH * 0.3, CW * 0.13, CH * 0.58); x.fillRect(CW * 0.67, CH * 0.3, CW * 0.13, CH * 0.58); x.fillStyle = '#7e776a'; x.fillRect(CW * 0.215, CH * 0.33, CW * 0.1, CH * 0.53); x.fillRect(CW * 0.685, CH * 0.33, CW * 0.1, CH * 0.53);
        x.fillStyle = '#43301e'; x.fillRect(CW * 0.43, CH * 0.26, CW * 0.14, CH * 0.26); x.fillStyle = '#a5824e'; x.fillRect(CW * 0.445, CH * 0.285, CW * 0.11, CH * 0.21); });
      /* (three more lobbies, so no two floors one above another are copies: one kept low for the night with a table and its lamp under a mirror, one lit with a seat between the lifts, one
         switched off, the lift's red figure and the green over the stairs left in it) */
      cell(12, () => { glass('#6e5836', '#382818'); x.fillStyle = '#2c1c10'; x.fillRect(0, CH * 0.86, CW, CH * 0.14); for (const px of [0.38, 0.86]) { blaze(CW * px, 8, 60, '255,226,176', 0.4); x.fillStyle = '#f0d8a4'; x.fillRect(CW * px - 5, 4, 10, 5); }
        x.fillStyle = '#3a2616'; x.fillRect(CW * 0.1, CH * 0.3, CW * 0.13, CH * 0.58); x.fillStyle = '#4e4a42'; x.fillRect(CW * 0.115, CH * 0.33, CW * 0.1, CH * 0.53); x.fillStyle = '#23180f'; x.fillRect(CW * 0.5, CH * 0.62, CW * 0.26, CH * 0.05); x.fillRect(CW * 0.52, CH * 0.66, CW * 0.016, CH * 0.2); x.fillRect(CW * 0.724, CH * 0.66, CW * 0.016, CH * 0.2);
        x.fillStyle = '#7d6a48'; x.fillRect(CW * 0.55, CH * 0.24, CW * 0.16, CH * 0.28); x.fillStyle = '#a08a60'; x.fillRect(CW * 0.562, CH * 0.26, CW * 0.136, CH * 0.24); blaze(CW * 0.545, CH * 0.5, 66, '255,214,150', 0.75); x.fillStyle = '#ffeec4'; x.fillRect(CW * 0.528, CH * 0.46, CW * 0.036, CH * 0.09); });
      cell(13, () => { glass('#a08a5e', '#5c4028'); x.fillStyle = '#4a2f1c'; x.fillRect(0, CH * 0.86, CW, CH * 0.14); for (const px of [0.2, 0.5, 0.8]) { blaze(CW * px, 8, 78, '255,238,200', 0.6); x.fillStyle = '#fff4d4'; x.fillRect(CW * px - 5, 4, 10, 5); }
        x.fillStyle = '#4c3020'; x.fillRect(CW * 0.06, CH * 0.3, CW * 0.13, CH * 0.58); x.fillRect(CW * 0.81, CH * 0.3, CW * 0.13, CH * 0.58); x.fillStyle = '#6f695c'; x.fillRect(CW * 0.075, CH * 0.33, CW * 0.1, CH * 0.53); x.fillRect(CW * 0.825, CH * 0.33, CW * 0.1, CH * 0.53);
        x.fillStyle = '#5a2320'; x.fillRect(CW * 0.36, CH * 0.7, CW * 0.28, CH * 0.13); x.fillStyle = '#6d2c27'; x.fillRect(CW * 0.36, CH * 0.6, CW * 0.28, CH * 0.11); for (const q of [0.27, 0.73]) { x.fillStyle = '#c9a86a'; x.fillRect(CW * q - 4, CH * 0.36, 8, 22); blaze(CW * q, CH * 0.36, 46, '255,220,160', 0.5); } });
      cell(14, () => { glass('#17150f', '#0a0a0b'); refl(0.07); blaze(CW * 0.24, CH * 0.27, 22, '255,70,50', 0.7); x.fillStyle = '#ff5a40'; x.fillRect(CW * 0.24 - 3, CH * 0.27 - 4, 6, 8); blaze(CW * 0.84, CH * 0.2, 54, '90,255,150', 0.28); x.fillStyle = '#58d88e'; x.fillRect(CW * 0.84 - 13, CH * 0.2 - 5, 26, 10); });
      const winT = flipped(c); winT.anisotropy = 8;
      /* the compressor's ledge behind its louvres; the hotel's cladding: honed granite in panels, their joints, a little of the lamps in its polish */
      const [lc, lx] = wCanvas(128, 72); lx.fillStyle = '#17150f'; lx.fillRect(0, 0, 128, 72); for (let y = 5; y < 70; y += 9) { const g = lx.createLinearGradient(0, y, 0, y + 7); g.addColorStop(0, '#b8ab93'); g.addColorStop(1, '#5a5142'); lx.fillStyle = g; lx.fillRect(4, y, 120, 6); }
      lx.strokeStyle = '#8d8069'; lx.lineWidth = 5; lx.strokeRect(2, 2, 124, 68);
      const [gc, gx] = wCanvas(512, 512), gr = rng(55604); gx.fillStyle = '#a7947c'; gx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const v = (gr() - 0.5) * 16; gx.fillStyle = 'rgba(' + (v > 0 ? '255,240,220,' : '30,20,10,') + (Math.abs(v) / 110).toFixed(3) + ')'; gx.fillRect(j * 128 + (i % 2 ? 64 : 0) - 64, i * 64, 128, 64); }
      for (let i = 0; i < 9000; i++) { const v = gr(); gx.fillStyle = v < 0.4 ? 'rgba(52,40,32,0.35)' : v < 0.7 ? 'rgba(226,212,192,0.3)' : 'rgba(150,110,84,0.35)'; gx.fillRect(gr() * 512, gr() * 512, 1 + gr() * 2, 1 + gr() * 2); }
      gx.fillStyle = 'rgba(40,32,26,0.85)'; for (let i = 0; i < 8; i++) { gx.fillRect(0, i * 64, 512, 2); for (let j = 0; j < 5; j++) gx.fillRect(j * 128 + (i % 2 ? 64 : 0), i * 64, 2, 64); }
      return hvKit.v = { U, L: [], wall: paint(0xd6c7ab, 0.045), trim: paint(0xece2cc, 0.05), band: paint(0x8d6f58, 0.045), win: B({ map: winT, color: 0xdedede }), louv: M({ map: flipped(lc), roughness: 0.7, emissive: 0x0b0a08 }),
        clad: M({ map: wPic(gc, 4.8, 4.8), roughness: 0.32, emissive: 0x0d0a07 }), gran: M({ map: wPic(gc, 4.8, 4.8), color: 0x4a4644, roughness: 0.28, emissive: 0x040404 }), bronze: M({ color: 0x5a4a38, roughness: 0.4, metalness: 0.55, emissive: 0x0a0806 }),
        via: hook(M({ map: wPic(wConcrete(55605), 3.0, 3.0), color: 0xb4b2ac, roughness: 0.94, emissive: 0x070707 }), VIA, 'hvVia', FV),
        /* the porch's ceiling: painted panels with a shadow gap, warm with the light the floor gives back */
        soff: (() => { const [pc, px] = wCanvas(256, 256); px.fillStyle = '#cfc4ae'; px.fillRect(0, 0, 256, 256); for (let i = 0; i < 1800; i++) { px.fillStyle = 'rgba(90,76,54,0.05)'; px.fillRect(gr() * 256, gr() * 256, 3, 3); } px.fillStyle = '#4c4234'; px.fillRect(0, 0, 256, 3); px.fillRect(0, 0, 3, 256); const t = wPic(pc, 1.25, 1.25); return M({ map: t, emissiveMap: t, emissive: 0x54422c, roughness: 0.9 }); })() };
    }
    function HVCELL(i) { return [(i % 3) / 3, Math.floor(i / 3) / 5, (i % 3 + 1) / 3, (Math.floor(i / 3) + 1) / 5]; }
    /* THE TOWER, a Bangkok hotel of the 1990s: thirteen floors, eight bays. Its wall cream, its windows set back a hand's length and more in their openings behind their sills, a louvred
       compressor ledge under each; a white band proud of the wall at every floor and a brown pier at every bay running past the parapet; the two middle bays a glass front standing out
       0.9 m with the lift lobby of every floor lit in it, up to a stepped head. At midnight one window in three is lit, most behind drawn curtains, a few open rooms (mRoom). Its two
       sides plainer. On its roof the parapet, the plant room, two masts; the red sign on the crown's face. Drawn from the street only (gDn): never from a room of its own */
    function hotelTower(tz, x0, x1, y0, y1) {
      const K = hvKit(), R = rng(55602), NF = 13, BA = 8, fh = (y1 - y0) / NF, bw = (x1 - x0) / BA, ww = 2.1, sl = 0.92, hd = 2.46, dp = 0.34, cx = (x0 + x1) / 2, mid = (i) => x0 + (i + 0.5) * bw, side = (i) => i < 3 || i > 4;
      hvOwn(gDn, () => {
        for (let i = 0; i <= BA; i++) { if (i === 4) continue; const a = i === 0 ? x0 : i === 5 ? mid(4) - 0.2 : mid(i - 1) + ww / 2, b = i === BA ? x1 : i === 3 ? mid(3) + 0.2 : mid(i) - ww / 2; vquadZ(K.wall, tz, a, b, y0, y1, 1); }
        for (let i = 0; i < BA; i++) { if (!side(i)) continue; const xa = mid(i) - ww / 2, xb = xa + ww;
          for (let f = 0; f <= NF; f++) vquadZ(K.wall, tz, xa, xb, f === 0 ? y0 : y0 + (f - 1) * fh + hd, f === NF ? y1 : y0 + f * fh + sl, 1);
          for (let f = 0; f < NF; f++) { const yb = y0 + f * fh, ya = yb + sl, yt = yb + hd, zw = tz - dp, r = R(), r2 = R();
            vquadX(K.wall, xa, zw, tz, ya, yt, 1); vquadX(K.wall, xb, zw, tz, ya, yt, -1); orientQ(K.wall, [xa, yt, zw], [xb, yt, zw], [xb, yt, tz], [xa, yt, tz], false); orientQ(K.trim, [xa, ya, zw], [xb, ya, zw], [xb, ya, tz], [xa, ya, tz], true);
            if (r < 0.09) { fq(mRoom, xa, xb, ya, yt, zw, 1, roomCell(xa, xb, yt - ya, ya)); boxW(K.band, (xa + xb) / 2, (ya + yt) / 2, zw + 0.02, 0.06, yt - ya, 0.04, 1 | 4 | 8); }
            else fq(K.win, xa, xb, ya, yt, zw, 1, HVCELL(r < 0.34 ? 6 + ((r2 * 5) | 0) : [0, 0, 1, 2, 3, 4, 4][(r2 * 7) | 0]));
            boxW(K.trim, (xa + xb) / 2, ya - 0.04, tz + 0.06, ww + 0.26, 0.08, 0.16, 1 | 4 | 8 | 16 | 32);
            const lx = mid(i) + (i % 2 ? 0.44 : -0.44); fq(K.louv, lx - 0.52, lx + 0.52, yb + 0.22, yb + 0.76, tz + 0.012, 1);
} }
        /* the glass front of the two middle bays */
        { const zc = tz + 0.9, xa = cx - 2.9, xb = cx + 2.9, yt = y1 + 2.9;
          for (const [X, f] of [[xa, -1], [xb, 1]]) vquadX(K.wall, X, tz, zc, y0, yt, f);
          for (let f = 0; f < NF; f++) { const yb = y0 + f * fh; const [ci, fl] = [[11, 0], [12, 0], [13, 0], [14, 0], [11, 1], [12, 1], [13, 0], [11, 0], [14, 1], [12, 0], [11, 1], [13, 0], [12, 1]][f], lb = HVCELL(ci); fq(K.win, xa, xb, yb + 0.5, yb + 2.86, zc, 1, fl ? [lb[2], lb[1], lb[0], lb[3]] : lb); vquadZ(K.band, zc + 0.01, xa, xb, yb - 0.34, yb + 0.5, 1); }
          vquadZ(K.band, zc + 0.01, xa, xb, y1 - 0.34, y1 + 0.3, 1); vquadZ(K.wall, zc, xa, xb, y1 + 0.3, yt, 1); boxW(K.trim, cx, yt + 0.09, tz + 0.45, 6.2, 0.18, 1.2, 63 & ~2);
          /* the red sign on the crown's face (it stood on a frame behind the parapet, where the crown would hide it from the road): the signs' sheet's own word */
          boxW(mSteelDark, cx, y1 + 1.58, zc + 0.05, 5.5, 2.06, 0.1, 63 & ~2); quadPart(mSignsLit, [cx - 2.66, y1 + 0.62, zc + 0.115], [cx + 2.66, y1 + 0.62, zc + 0.115], [cx + 2.66, y1 + 2.54, zc + 0.115], [cx - 2.66, y1 + 2.54, zc + 0.115], SIGN55.hotel);
          for (const mx of [-2.9, -1.45, 0, 1.45, 2.9]) boxW(K.band, cx + mx, (y0 + y1) / 2 + 0.1, zc + 0.05, Math.abs(mx) > 2 ? 0.16 : 0.07, y1 - y0 + 0.2, 0.12, 1 | 4 | 8);
          for (let f = 0; f < NF; f++) for (const dy of [0.5, 1.18, 2.86]) boxW(K.band, cx, y0 + f * fh + dy, zc + 0.04, xb - xa, 0.06, 0.09, 1 | 16 | 32); }
        for (let f = 0; f <= NF; f++) for (const [a, b] of [[x0 - 0.22, cx - 2.9], [cx + 2.9, x1 + 0.22]]) boxW(K.trim, (a + b) / 2, y0 + f * fh + (f ? 0 : 0.14), tz + 0.15, b - a, f ? 0.26 : 0.54, 0.3, 1 | 4 | 8 | 16 | 32);
        for (let i = 0; i <= BA; i++) { if (i === 4 || i === 3 || i === 5) continue; const w = i === 0 || i === BA ? 0.8 : 0.44; boxW(K.band, x0 + i * bw + (i === 0 ? 0.18 : i === BA ? -0.18 : 0), (y0 + y1) / 2 + 0.75, tz + 0.21, w, y1 - y0 + 1.5, 0.42, 1 | 4 | 8 | 16); }
        for (const px of [cx - 3.12, cx + 3.12]) boxW(K.band, px, (y0 + y1) / 2 + 0.75, tz + 0.21, 0.44, y1 - y0 + 1.5, 0.42, 1 | 4 | 8 | 16);
        /* its two sides: the wall, a band a floor, a corner pier at the back, three windows a floor, a pipe */
        for (const sx of [-1, 1]) { const X = sx > 0 ? x1 : x0, zb = tz - STX.deep, sf = sx > 0 ? 4 : 8; vquadX(K.wall, X, zb, tz, y0, y1, sx);
          for (let f = 1; f <= NF; f++) boxW(K.trim, X + sx * 0.06, y0 + f * fh, (zb + tz) / 2, 0.12, 0.26, STX.deep, sf | 16 | 32);
          boxW(K.band, X + sx * 0.1, (y0 + y1) / 2 + 0.75, zb + 0.4, 0.2, y1 - y0 + 1.5, 0.8, sf | 1 | 2);
          for (let f = 2; f < NF; f++) for (const dz of [3.6, 9.4, 15.0]) { const yb = y0 + f * fh, za = tz - dz - 0.72, z1 = za + 1.44, r = R(), ya = yb + 0.95, yt = yb + 2.35;
            hvX(K.win, X + sx * 0.02, za, z1, ya, yt, sx, HVCELL(r < 0.24 ? 6 + ((R() * 5) | 0) : [0, 1, 2, 3, 4][(R() * 5) | 0]));
            boxW(K.trim, X + sx * 0.07, ya - 0.05, (za + z1) / 2, 0.14, 0.09, 1.7, sf | 16 | 1 | 2); boxW(K.trim, X + sx * 0.12, yt + 0.06, (za + z1) / 2, 0.24, 0.09, 1.8, sf | 32 | 1 | 2 | 16); }
          bar(K.trim, [X + sx * 0.09, y0, tz - 6.6], [X + sx * 0.09, y1, tz - 6.6], 0.07, 6); }
        /* the roof */
        for (const [w, d, px, pz, fc] of [[x1 - x0 + 0.1, 0.24, cx, tz - 0.1, 63], [0.24, STX.deep, x0 + 0.1, tz - STX.deep / 2, 63], [0.24, STX.deep, x1 - 0.1, tz - STX.deep / 2, 63]]) { boxW(K.wall, px, y1 + 0.55, pz, w, 1.1, d, fc & ~32); boxW(K.trim, px, y1 + 1.14, pz, w + 0.14, 0.1, d + 0.14, 63); }
        boxW(K.wall, cx + 5.4, y1 + 2.0, tz - 9.0, 7.4, 4.0, 6.4, 63 & ~32); boxW(K.trim, cx + 5.4, y1 + 4.08, tz - 9.0, 7.8, 0.16, 6.8, 63); fq(K.louv, cx + 3.4, cx + 7.4, y1 + 1.2, y1 + 3.2, tz - 5.79, 1);
        bar(mSteelDark, [cx - 9.4, y1, tz - 1.2], [cx - 9.4, y1 + 5.4, tz - 1.2], 0.03, 5); bar(mSteelDark, [cx + 10.2, y1, tz - 1.2], [cx + 10.2, y1 + 6.2, tz - 1.2], 0.03, 5);
      });
    }
    /* THE HOTEL'S FOOT, either side of the lobby's glass: honed granite in panels over a black plinth, a pilaster at each end with its brass lamp throwing its light up and down the stone, coffee shop's window set back in its opening between bronze bars under a thin hood, the hotel's own breakfast room dark behind it (cafeNight); the other side the function room, its long curtains drawn on a low light; a moulded band under the
       first floor's */
    function hotelFoot() {
      const K = hvKit(), zf = ST.porch, y0 = GY_DRIVE, L = K.L; cafeNight();
      { for (const sx of [-1, 1]) { const xs = (v) => LOB.x + sx * v, a = Math.min(xs(6), xs(STX.hw)), b = Math.max(xs(6), xs(STX.hw)), wa = Math.min(xs(7.0), xs(11.2)), wb = wa + 4.2, wy0 = CAFEWIN.y0, wy1 = CAFEWIN.y1, zw = zf - 0.2, wm = (wa + wb) / 2;
          for (const [u, v, p, q] of [[a, wa, y0, 4.4], [wb, b, y0, 4.4], [wa, wb, y0, wy0], [wa, wb, wy1, 4.4]]) vquadZ(K.clad, zf + 0.012, u, v, p, q, 1);
          if (sx > 0) { vquadX(K.clad, wa, zw, zf + 0.012, wy0, wy1, 1); vquadX(K.clad, wb, zw, zf + 0.012, wy0, wy1, -1); orientQ(K.clad, [wa, wy1, zw], [wb, wy1, zw], [wb, wy1, zf + 0.012], [wa, wy1, zf + 0.012], false); orientQ(K.gran, [wa, wy0, zw], [wb, wy0, zw], [wb, wy0, zf + 0.012], [wa, wy0, zf + 0.012], true);
          for (let k = 0; k < 3; k++) fq(K.win, wa + k * 1.4, wa + (k + 1) * 1.4, wy0, wy1, zw + 0.002, 1, HVCELL(7));
          for (const mx of [wa + 0.04, wa + 1.4, wa + 2.8, wb - 0.04]) boxW(K.bronze, mx, (wy0 + wy1) / 2, zw + 0.05, 0.07, wy1 - wy0, 0.09, 1 | 4 | 8);
          for (const my of [wy0 + 0.04, wy1 - 0.62, wy1 - 0.04]) boxW(K.bronze, wm, my, zw + 0.045, wb - wa, 0.07, 0.08, 1 | 16 | 32); }
          boxW(K.gran, wm, wy0 - 0.05, zf + 0.1, wb - wa + 0.3, 0.1, 0.2, 63 & ~2); boxW(K.bronze, wm, wy1 + 0.2, zf + 0.42, wb - wa + 0.5, 0.07, 0.86, 63 & ~2);
          for (const q of [wa - 0.1, wb + 0.1]) bar(K.bronze, [q, wy1 + 0.75, zf + 0.01], [q, wy1 + 0.22, zf + 0.78], 0.014, 5);
          boxW(K.gran, (a + b) / 2, y0 + 0.24, zf + 0.05, b - a, 0.48, 0.1, 63 & ~34);
          for (const px of [xs(6.36), xs(11.68)]) { boxW(K.clad, px, 2.1, zf + 0.09, 0.56, 4.5, 0.18, 1 | 4 | 8); boxW(K.gran, px, y0 + 0.32, zf + 0.12, 0.66, 0.64, 0.26, 63 & ~34); boxW(K.trim, px, 3.86, zf + 0.13, 0.7, 0.14, 0.28, 63 & ~2);
            lathe(mBrass, [[0.0, 0], [0.055, 0.02], [0.075, 0.08], [0.075, 0.3], [0.055, 0.36], [0.0, 0.38]], px, 2.22, zf + 0.25, 12); boxW(mBrass, px, 2.41, zf + 0.19, 0.12, 0.18, 0.04, 63);
            for (const [dy, h, k] of [[0.95, 0.9, 0.30], [-0.98, 1.0, 0.24]]) L.push([px, 2.41 + dy, zf + 0.196, 0.26, 0, 0, 0, h, 0, k, k * 0.70, k * 0.36], [px, 2.41 + dy * 0.8, zf + 0.022, 0.95, 0, 0, 0, h * 1.1, 0, k * 0.5, k * 0.34, k * 0.17]);
            L.push([px, y0 + 0.007, zf + 0.75, 0.8, 0, 0, 0, 0, -0.7, 0.14, 0.095, 0.045]); }
          boxW(K.trim, (a + b) / 2, 4.12, zf + 0.12, b - a, 0.56, 0.24, 63 & ~2); boxW(K.trim, (a + b) / 2, 4.44, zf + 0.2, b - a + 0.1, 0.1, 0.42, 63 & ~2);
          if (sx > 0) L.push([wm, 1.7, zf + 0.03, 2.9, 0, 0, 0, 1.8, 0, 0.055, 0.032, 0.014]); L.push([wm, y0 + 0.007, zf + 0.9, 2.4, 0, 0, 0, 0, -0.9, sx > 0 ? 0.07 : 0.03, sx > 0 ? 0.045 : 0.021, sx > 0 ? 0.02 : 0.011]); }
      }
      /* THE PORCH: its four columns in the hotel's granite on black feet under a cream head, its edge a cream band on three sides over a bronze line with a warm light tucked behind it, its
         ceiling in panels with two long light troughs; and standing on its front corner, the one the taxis come from, the hotel's BLADE SIGN, its two faces read along the road (the
         neighbours' fronts hide everything of the tower lower than their roofs from down there): the word stacked, its Thai over it (w55road) */
      { const z0 = ST.drive[0], z1 = ST.drive[1], zm = (z0 + z1) / 2, X = LOB.x;
        /* (25 Dec 2026, DESK B: the bronze line along the front stands 5 mm out from the band over it, as along the two sides. Both fronts were 9 cm out, 7 mm of the one over the other, and whichever was drawn last was seen: a ragged edge across the whole page at 43.5 s of the opening) */
        for (const [px, pz] of [[-6, 4.0], [6, 4.0], [-6, 11.5], [6, 11.5]]) { const cz = LOB.z + pz; rbox(K.clad, X + px, 2.0 + GY_DRIVE / 2, cz, 0.5, 4.0 - GY_DRIVE, 0.5, 0.03); rbox(K.gran, X + px, GY_DRIVE + 0.17, cz, 0.58, 0.34, 0.58, 0.02);
          rbox(mBrass, X + px, GY_DRIVE + 0.36, cz, 0.55, 0.035, 0.55, 0.008); rbox(K.trim, X + px, 3.8, cz, 0.62, 0.3, 0.62, 0.03); rbox(mBrass, X + px, 3.63, cz, 0.55, 0.035, 0.55, 0.008); }
        boxW(K.soff, X, 3.995, zm, 14.0, 0.002, z1 - z0 - 0.02, 32);
        for (const zt of [LOB.z + 5.0, LOB.z + 11.0]) { boxW(mSodiumWarm, X, 3.986, zt, 9.6, 0.012, 0.07, 32); for (const e of [-0.09, 0.09]) boxW(K.trim, X, 3.975, zt + e, 9.7, 0.045, 0.05, 63 & ~16); L.push([X, 3.982, zt, 5.6, 0, 0, 0, 0, 0.75, 0.30, 0.21, 0.11], [X, GY_DRIVE + 0.007, zt, 5.4, 0, 0, 0, 0, 1.5, 0.10, 0.072, 0.040]); }
        boxW(K.band, X, 4.12, z1 + 0.04, 14.2, 0.62, 0.1, 63 & ~2); boxW(mBrass, X, 3.8, z1 + 0.0375, 14.16, 0.035, 0.115, 63 & ~2); boxW(mSodiumWarm, X, 3.776, z1 - 0.02, 13.9, 0.01, 0.03, 32); L.push([X, 3.90, z1 + 0.094, 7.0, 0, 0, 0, 0.27, 0, 0.028, 0.019, 0.0095]);      /* (the porch's edge in the hotel's dark bronze and its hidden strip a breath of light on it: in cream, right under a street lamp, the whole edge burned like a fire in a phone's look up at the tower, its strip as faint as you like) */
        for (const sx of [-1, 1]) { boxW(K.band, X + sx * 7.05, 4.12, zm, 0.1, 0.62, z1 - z0, 4 | 8 | 16 | 32); boxW(mBrass, X + sx * 7.05, 3.8, zm, 0.11, 0.035, z1 - z0, 4 | 8 | 32); }
        if (have('w55road')) { const sx = X - 6.4, za = z1 - 1.86, zb = z1 - 0.16, ya = 4.9, yb = ya + 4.95; boxW(mSteelDark, sx, (ya + yb) / 2, (za + zb) / 2, 0.26, yb - ya + 0.12, zb - za + 0.12, 63);
          for (const pz of [za + 0.3, zb - 0.3]) boxW(mSteelDark, sx, 4.66, pz, 0.16, 0.52, 0.16, 15); bar(mGalv, [sx + 0.1, 8.6, zm + 3.2], [sx + 2.2, 4.42, zm + 3.2], 0.035, 5);
          for (const f of [-1, 1]) { const xx = sx + f * 0.136, l = f > 0 ? zb : za, r = f > 0 ? za : zb; hvUV(roadSheet(), [xx, ya, l], [xx, ya, r], [xx, yb, r], [xx, yb, l], [1, 1], [1, 0.65625], [0, 0.65625], [0, 1]); }
          glow(sx, (ya + yb) / 2, (za + zb) / 2, 8.0, 0xff4a30, 0.15, 'street', gL); wetSrc(sx, (ya + yb) / 2, zb, 1.0, 0xff5038, 0.42); } }
    }
    /* THE NEIGHBOURS' BARE SIDES on the hotel's forecourt (each a party wall left open when the hotel was set back): what such a wall carries: the electricity meters and their conduits, a
       second pipe, a compressor to each floor with its stain, and on the noodle shop's side its kitchen's duct climbing past the roof; a caged lamp over the forecourt */
    function forecourtWalls(sides) {
      const K = hvKit(), L = K.L, mDial = M({ color: 0xefece0, roughness: 0.55, emissive: 0x151411 });
      { for (const [sx, o] of sides) { const X = LOB.x + sx * STX.hw, f = -sx, xo = (d) => X + f * d, top = GY_DRIVE + SHOPH.gf + (o.storeys - 1) * SHOPH.st + (o.par || 0.95), fs = f > 0 ? 4 : 8;
          const ac = (y, z) => { rbox(mACBody, xo(0.2), y, z, 0.28, 0.52, 0.78, 0.02); hvX(mACFront, xo(0.341), z - 0.37, z + 0.37, y - 0.24, y + 0.24, f); for (const bz of [z - 0.3, z + 0.3]) { bar(mBracket, [X, y - 0.27, bz], [xo(0.36), y - 0.27, bz], 0.012, 4); bar(mBracket, [xo(0.34), y - 0.27, bz], [X, y - 0.6, bz], 0.01, 4); }
            hvX(mStreak, xo(0.02), z - 0.14, z + 0.14, y - 1.9, y - 0.27, f); bar(mACBody, [xo(0.03), y + 0.1, z + 0.36], [xo(0.03), Math.min(top - 0.3, y + 2.4), z + 0.36], 0.016, 5); };
          for (let s = 1; s < o.storeys; s++) { const y = GY_DRIVE + SHOPH.gf + (s - 1) * SHOPH.st; ac(y + 2.5, ST.porch + 4.7 - (s % 2) * 0.35); if (s % 2 === 0) ac(y + 0.62, ST.porch + 1.9); }
          for (let s = 1; s < o.storeys; s++) boxW(PAINTS[o.paint], xo(0.05), GY_DRIVE + SHOPH.gf + (s - 1) * SHOPH.st + 0.06, ST.porch + 3.25, 0.1, 0.16, 6.5, fs | 16 | 32);
          /* the meters: two rows on their board, a conduit up from each three */
          boxW(mBracket, xo(0.03), 1.72, ST.porch + 2.05, 0.06, 1.05, 1.5, 63); for (let r = 0; r < 2; r++) for (let c = 0; c < (sx < 0 ? 5 : 5 - 2 * r); c++) { const z = ST.porch + 1.47 + c * 0.29, y = 1.5 + r * 0.46;
            rbox(mACBody, xo(0.095), y - 0.02, z, 0.07, 0.34, 0.2, 0.012); latheX(mBracket, [[0.0, 0], [0.086, 0], [0.086, 0.03], [0.078, 0.046], [0.0, 0.046]], xo(0.13), y + 0.035, z, f, 18);
            latheX(mDial, [[0.0, 0], [0.068, 0], [0.066, 0.006], [0.0, 0.008]], xo(0.176), y + 0.035, z, f, 18); boxW(mSteelDark, xo(0.186), y + 0.058, z, 0.004, 0.02, 0.072, fs); boxW(mSteelDark, xo(0.186), y + 0.008, z, 0.004, 0.006, 0.05, fs); boxW(mSteelDark, xo(0.134), y - 0.13, z, 0.006, 0.05, 0.12, fs); }
          for (let c = 0; c < 4; c++) { const z = ST.porch + 1.55 + c * 0.32, y2 = 3.3 + c * 0.16; bar(mBracket, [xo(0.05), 2.24, z], [xo(0.05), y2, z], 0.018, 5); bar(mBracket, [xo(0.05), y2, z], [xo(0.05), y2, ST.porch + 6.5], 0.018, 5); }
          bar(mACBody, [xo(0.09), GY_DRIVE + 0.1, ST.porch + 6.1], [xo(0.09), top - 0.2, ST.porch + 6.1], 0.055, 8); for (let y = 1.2; y < top - 1; y += 2.4) boxW(mBracket, xo(0.07), y, ST.porch + 6.1, 0.14, 0.05, 0.18, 63);
          if (sx < 0) { const z = ST.porch + 3.55; boxW(mGalv, xo(0.26), (2.7 + top + 1.3) / 2, z, 0.42, top + 1.3 - 2.7, 0.46, 63); boxW(mGalv, xo(0.12), 2.9, z, 0.24, 0.5, 0.46, 63); for (let y = 3.4; y < top + 1; y += 1.15) boxW(mSteelDark, xo(0.265), y, z, 0.47, 0.05, 0.51, 63); lathe(mGalv, [[0.0, 0], [0.24, 0], [0.24, 0.3], [0.36, 0.34], [0.05, 0.62], [0.0, 0.62]], xo(0.26), top + 1.3, z, 12); }
          { const y = 3.55, z = ST.porch + 5.55; rbox(mSteelDark, xo(0.1), y, z, 0.2, 0.16, 0.26, 0.02); boxW(mSodiumWarm, xo(0.13), y - 0.09, z, 0.13, 0.02, 0.18, 63); L.push([xo(0.03), y - 1.15, z, 0, 0, 1.5, 0, 1.5, 0, 0.24, 0.18, 0.10], [xo(1.0), GY_DRIVE + 0.007, z, 0, 0, 1.6, 1.5, 0, 0, 0.13, 0.095, 0.05]); } }
      }
    }
    /* THE VIADUCT, as Bangkok's railway stands over its roads: a hollow girder, its bottom narrow, its webs leaning out to two wings, a parapet on each wing's edge, cast in three-metre
       segments; on every pier a head that opens out of the column to carry it on four bearings; a cable tray and a drain under each wing, a strip lamp under them every 12.5 m whose cold
       light picks the wing, the web and the pier's head out of the dark between the street lamps' orange. In 20 m lengths (runX). Before it was a slab and boxes of one flat brown */
    function viaduct() {
      const K = hvKit(), zr = ST.rail, X0 = LOB.x - STLEN, X1 = LOB.x + STLEN, my = GY_ROAD + 0.18, L = K.L;
      {
        const side = [[4.25, 12.9], [4.25, 11.56], [4.02, 11.34], [2.42, 11.02], [1.78, 9.95]];
        runX(X0, X1, (a, b) => { for (const f of [-1, 1]) { for (let i = 0; i < 4; i++) { const [d0, y0] = side[i], [d1, y1] = side[i + 1], P = (x, d, y) => [x, y, zr + f * d];      // (its corners given so its front looks out)
              if (f > 0) quad(K.via, P(a, d1, y1), P(b, d1, y1), P(b, d0, y0), P(a, d0, y0), a, y1); else quad(K.via, P(b, d1, y1), P(a, d1, y1), P(a, d0, y0), P(b, d0, y0), -b, y1); }
            vquadZ(K.via, zr + f * 4.05, a, b, 11.8, 12.9, -f); orientQ(K.via, [a, 12.9, zr + f * 4.05], [b, 12.9, zr + f * 4.05], [b, 12.9, zr + f * 4.25], [a, 12.9, zr + f * 4.25], true); }
          orientQ(K.via, [a, 9.95, zr - 1.78], [b, 9.95, zr - 1.78], [b, 9.95, zr + 1.78], [a, 9.95, zr + 1.78], false); orientQ(K.via, [a, 11.8, zr - 4.05], [b, 11.8, zr - 4.05], [b, 11.8, zr + 4.05], [a, 11.8, zr + 4.05], true); });
        /* a pier: rings of eight corners from the median up, opening into its head from 8.0 m */
        const ring = (x, [y, hx, hz, c]) => [[-hx, -hz + c], [-hx + c, -hz], [hx - c, -hz], [hx, -hz + c], [hx, hz - c], [hx - c, hz], [-hx + c, hz], [-hx, hz - c]].map(([dx, dz]) => [x + dx, y, zr + dz]);
        const RG = [[my, 0.9, 0.9, 0.16], [7.9, 0.9, 0.9, 0.16], [8.5, 0.93, 1.08, 0.16], [9.0, 0.98, 1.45, 0.17], [9.42, 1.05, 2.0, 0.18], [9.8, 1.08, 2.1, 0.18]];
        for (let px = -600; px <= 600; px += 25) { const x = LOB.x + px, near = Math.abs(px) <= 225, V = RG.map(r => ring(x, r));
          for (let k = 0; k < V.length - 1; k++) for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; quad(K.via, V[k][j], V[k][i], V[k + 1][i], V[k + 1][j]); }
          orientQ(K.via, [x - 1.0, 9.8, zr - 2.02], [x + 1.0, 9.8, zr - 2.02], [x + 1.0, 9.8, zr + 2.02], [x - 1.0, 9.8, zr + 2.02], true);
          if (near) for (const dx of [-0.6, 0.6]) for (const dz of [-1.25, 1.25]) boxW(mSteelDark, x + dx, 9.875, zr + dz, 0.55, 0.15, 0.6, 15); }
        /* under the wings: the cable tray on its hangers, the drain, the strip lamps */
        runX(LOB.x - 300, LOB.x + 300, (a, b) => { for (const f of [-1, 1]) { boxW(mGalv, (a + b) / 2, 10.93, zr + f * 3.72, b - a, 0.09, 0.3, 1 | 2 | 32); bar(mGalv, [a, 10.86, zr + f * 2.86], [b, 10.86, zr + f * 2.86], 0.075, 6); } });
        for (let x = LOB.x - 293.75; x <= LOB.x + 294; x += 12.5) for (const f of [-1, 1]) { boxW(mSteelDark, x, 10.985, zr + f * 3.2, 1.3, 0.09, 0.16, 63 & ~16); boxW(mTube, x, 10.93, zr + f * 3.2, 1.2, 0.03, 0.09, 1 | 2 | 32);
          if (Math.abs(x - LOB.x) < 140) for (const dx of [-0.5, 0.5]) bar(mGalv, [x + dx, 11.0, zr + f * 3.72], [x + dx, 11.27, zr + f * 3.72], 0.012, 4);
          if (Math.abs(x - LOB.x) < 215) L.push([x, my + 0.004, zr + f * 0.9, 5.0, 0, 0, 0, 0, -1.1, 0.026, 0.031, 0.034], [x, GY_ROAD + 0.0065, zr + f * 4.2, 5.2, 0, 0, 0, 0, -2.1, 0.013, 0.0155, 0.017]); }       // (a lamp eleven metres up throws a wide soft light: narrower and stronger they were a row of pale ovals from a room)
      }
    }
    /* the road's words on one sheet (w55road: masters/v33.0/props/road.py): the direction board, two street name plates, the hotel's blade sign; its material unseen until it lands */
    function roadSheet() { if (roadSheet.m) return roadSheet.m; const mR = roadSheet.m = B({ color: 0xa8a8a8 }); mR.visible = false;
      loadImageTexture('w55road', 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; mR.map = t; mR.visible = true; mR.needsUpdate = true; }).catch(() => {}); return mR; }
    /* THE ROAD'S OWN THINGS (docs/research/V33.0-STREET.md): manhole covers seated in their concrete collars, drain gratings along both kerbs, the asphalt cut and patched, on one sheet drawn
       here (a millimetre or two over the road, under its paint: depthWrite off, drawn before the lamps' pools); at each crossing a signal for each side of the road, green for the traffic,
       with the street's blue name plate on its post; and over the hotel's side of the road, ninety metres back, the green direction board on its gantry. The words on them are drawn into a picture
       here (w55road, masters/v33.0/props/road.py): plain names of real Bangkok roads, no emblem */
    function roadThings(crossings) {
      const K = hvKit(), R = rng(55610), [c, x] = wCanvas(512, 512), q = rng(55611), L = K.L;
      const at = (i, fn) => { x.save(); x.translate((i % 2) * 256, (i >> 1) * 256); x.beginPath(); x.rect(0, 0, 256, 256); x.clip(); fn(); x.restore(); };
      x.clearRect(0, 0, 512, 512);
      at(0, () => { x.fillStyle = 'rgba(96,92,86,0.9)'; x.fillRect(12, 12, 232, 232); for (let i = 0; i < 900; i++) { x.fillStyle = q() < 0.5 ? 'rgba(40,38,34,0.35)' : 'rgba(150,146,138,0.3)'; x.fillRect(12 + q() * 230, 12 + q() * 230, 2, 2); }
        x.fillStyle = '#1b1a19'; x.beginPath(); x.arc(128, 128, 92, 0, Math.PI * 2); x.fill(); x.fillStyle = '#34312e'; x.beginPath(); x.arc(128, 128, 84, 0, Math.PI * 2); x.fill(); x.save(); x.beginPath(); x.arc(128, 128, 76, 0, Math.PI * 2); x.clip(); x.fillStyle = '#565049';
        for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) x.fillRect(128 + i * 11 - 3.4 + (j % 2 ? 5.5 : 0), 128 + j * 11 - 3.4, 6.8, 6.8); x.restore(); x.strokeStyle = '#5e574f'; x.lineWidth = 3; x.beginPath(); x.arc(128, 128, 80, 0, Math.PI * 2); x.stroke();
        x.fillStyle = '#0c0b0b'; for (const a of [0.6, 3.74]) { x.beginPath(); x.arc(128 + 58 * Math.cos(a), 128 + 58 * Math.sin(a), 6, 0, Math.PI * 2); x.fill(); } });
      at(1, () => { x.fillStyle = 'rgba(100,96,90,0.95)'; x.fillRect(4, 44, 248, 168); x.fillStyle = '#4d4a46'; x.fillRect(14, 54, 228, 148); for (let i = 0; i < 10; i++) { x.fillStyle = '#070707'; x.fillRect(24 + i * 21.4, 64, 12, 128); x.fillStyle = 'rgba(170,160,148,0.45)'; x.fillRect(24 + i * 21.4 + 12, 64, 2, 128); } });
      const patch = (i, base, seam) => at(i, () => { x.fillStyle = seam; x.fillRect(10, 10, 236, 236); x.fillStyle = base; x.fillRect(17, 17, 222, 222); for (let k = 0; k < 2600; k++) { const v = q(); x.fillStyle = v < 0.55 ? 'rgba(8,8,9,0.4)' : 'rgba(150,146,140,0.18)'; x.fillRect(17 + q() * 220, 17 + q() * 220, 1 + q() * 2, 1 + q() * 2); }
        x.strokeStyle = 'rgba(4,4,5,0.55)'; x.lineWidth = 2; for (let k = 0; k < 2; k++) { let px = 20 + q() * 216, py = 18; x.beginPath(); x.moveTo(px, py); while (py < 236) { py += 14; px += (q() - 0.5) * 18; x.lineTo(px, py); } x.stroke(); } });
      patch(2, 'rgba(74,72,72,0.72)', 'rgba(10,10,11,0.95)'); patch(3, 'rgba(136,131,124,0.55)', 'rgba(16,16,17,0.9)');
      const m = M({ map: flipped(c), transparent: true, depthWrite: false, roughness: 0.55, metalness: 0.15, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), y = GY_ROAD + 0.0018, CELL = [[0, 0, 0.5, 0.5], [0.5, 0, 1, 0.5], [0, 0.5, 0.5, 1], [0.5, 0.5, 1, 1]];
      const lay = (i, xx, zz, w, d, turn = 0) => { const co = Math.cos(turn), si = Math.sin(turn), P = (u, v) => [xx + u * co + v * si, y + i * 0.0002, zz - u * si + v * co]; quadPart(m, P(-w / 2, d / 2), P(w / 2, d / 2), P(w / 2, -d / 2), P(-w / 2, -d / 2), CELL[i]); };
      const clear = (xx, r) => !crossings.some(k => Math.abs(LOB.x + k - xx) < r);
      {
        const lanes = [ST.road[0] + 2.3, ST.road[0] + 6.1, STX.medZ[1] + 2.3, STX.medZ[1] + 6.1];
        for (let xx = LOB.x - 192; xx < LOB.x + 200; xx += 9 + R() * 12) { const z = lanes[(R() * 4) | 0] + (R() - 0.5) * 1.5, w = 1.4 + R() * 3.4, d = 0.9 + R() * 1.5; if (clear(xx, 5)) lay(R() < 0.62 ? 2 : 3, xx, z, w, d); }
        for (const [z, o] of [[lanes[0] - 0.9, 0], [lanes[1] + 0.7, 13], [lanes[2] - 0.6, 6], [lanes[3] + 1.0, 21]]) for (let xx = LOB.x - 188 + o; xx < LOB.x + 200; xx += 27 + R() * 9) if (clear(xx, 4)) lay(0, xx, z, 0.95, 0.95, R() * 0.2 - 0.1);
        for (const z of [ST.road[0] + 0.36, ST.road[1] - 0.36]) for (let xx = LOB.x - 193.75; xx < LOB.x + 200; xx += 12.5) lay(1, xx, z, 0.8, 0.56);
        /* the signals */
        const mRed = M({ color: 0x3c1a0a, roughness: 0.4 }), mGo = B({ color: 0x6cffc4 }), mStop = B({ color: 0xff4a38 }), mBlk = M({ color: 0x0c0d0e, roughness: 0.6 });
        const disc = (mat, X, yy, z, r, f) => { const n = 12; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, A = [X, yy + Math.sin(a) * r, z + Math.cos(a) * r], C = [X, yy + Math.sin(b) * r, z + Math.cos(b) * r]; if (f > 0) tri(mat, [X, yy, z], C, A); else tri(mat, [X, yy, z], A, C); } };
        const head = (X, yy, z, f) => { rbox(mBlk, X, yy, z, 0.24, 1.08, 0.36, 0.03); boxW(mBlk, X - f * 0.1, yy, z, 0.02, 1.36, 0.62, 63); [[0.34, mRed], [0, mRed], [-0.34, mGo]].forEach(([d, mt]) => { disc(mt, X + f * 0.126, yy + d, z, 0.115, f); boxW(mBlk, X + f * 0.22, yy + d + 0.125, z, 0.2, 0.014, 0.26, 63); for (const s of [-1, 1]) boxW(mBlk, X + f * 0.2, yy + d + 0.06, z + s * 0.128, 0.15, 0.13, 0.012, 63); });
          L.push([X + f * 0.34, yy - 0.34, z, 0, 0, 0.42, 0, 0.42, 0, 0.08, 0.30, 0.21]); };
        for (const k of crossings) for (const [z, f, dir] of [[ST.road[0] - 0.55, -1, 1], [ST.road[1] + 0.5, 1, -1]]) { const X = LOB.x + k + dir * 2.0, zi = z + dir * 4.3, base = GY_DRIVE;      // the hotel's side runs toward +x: its driver sees the face that looks back at him
          lathe(mGalv, [[0.0, 0], [0.17, 0], [0.17, 0.04], [0.1, 0.08], [0.09, 0.5], [0.07, 6.0], [0.0, 6.02]], X, base, z, 10); bar(mGalv, [X, base + 5.65, z], [X, base + 6.05, zi], 0.045, 8); bar(mGalv, [X, base + 4.9, z], [X, base + 5.78, z + dir * 1.3], 0.03, 6);
          head(X + f * 0.02, base + 5.72, zi - dir * 0.25, f); head(X + f * 0.24, base + 3.25, z, f); boxW(mGalv, X + f * 0.12, base + 3.25, z, 0.2, 0.05, 0.05, 63);
          rbox(mBlk, X - dir * 0.0, base + 2.32, z + dir * 0.2, 0.34, 0.62, 0.2, 0.02); boxW(mStop, X, base + 2.46, z + dir * 0.302, 0.17, 0.2, 0.004, dir > 0 ? 1 : 2);
          rbox(mSteelDark, X - f * 0.1, base + 1.15, z, 0.12, 0.2, 0.14, 0.02); solidBox(0.34, 2.0, 0.34, X, base + 1.0, z);
          wetSrc(X, base + 5.4, zi, 0.28, 0x40ffb8, 0.42, [f, 0]); wetSrc(X, base + 2.9, z, 0.22, 0x40ffb8, 0.3, [f, 0]); }
        /* the direction board's gantry over the hotel's side of the road */
        { const X = LOB.x - 92, za = ST.drive[1] - 0.62, zb = STX.medZ[0] + 0.75, bz = 97.3;
          for (const z of [za, zb]) { lathe(mGalv, [[0.0, 0], [0.26, 0], [0.26, 0.05], [0.15, 0.1], [0.13, 7.9], [0.0, 7.95]], X, z === za ? GY_DRIVE : GY_ROAD + 0.18, z, 12); solidBox(0.5, 2.0, 0.5, X, 1.0, z); }
          for (const yy of [6.35, 7.35]) bar(mGalv, [X, yy, za], [X, yy, zb], 0.055, 8); for (let i = 0; i < 10; i++) { const z0 = za + (zb - za) * i / 10, z1 = za + (zb - za) * (i + 1) / 10; bar(mGalv, [X, i % 2 ? 7.35 : 6.35, z0], [X, i % 2 ? 6.35 : 7.35, z1], 0.028, 5); }
          boxW(mGalv, X - 0.12, 6.72, bz, 0.05, 2.16, 5.3, 63); for (const dz of [-1.7, 0, 1.7]) { bar(mGalv, [X - 0.1, 5.7, bz + dz], [X - 1.0, 5.55, bz + dz], 0.02, 5); boxW(mSteelDark, X - 1.02, 5.58, bz + dz, 0.16, 0.09, 0.5, 63); boxW(mTube, X - 0.98, 5.632, bz + dz, 0.1, 0.012, 0.42, 16); }
          if (have('w55road')) { const mR = roadSheet(); hvX(mR, X - 0.152, bz - 2.6, bz + 2.6, 5.67, 7.77, -1, [0, 0, 1, 0.40625]);
            crossings.forEach((k, i) => { for (const [z, dir] of [[ST.road[0] - 0.55, 1], [ST.road[1] + 0.5, -1]]) { const xx = LOB.x + k + dir * 2.0, ce = [0, 0.40625 + (i % 2) * 0.125, 1, 0.53125 + (i % 2) * 0.125], yb = GY_DRIVE + 4.12; boxW(mSteelDark, xx - dir * 0.72, yb + 0.14, z, 1.24, 0.31, 0.02, 63); fq(mR, xx - dir * 0.72 - 0.6, xx - dir * 0.72 + 0.6, yb, yb + 0.28, z + 0.0125, 1, ce); fq(mR, xx - dir * 0.72 - 0.6, xx - dir * 0.72 + 0.6, yb, yb + 0.28, z - 0.0125, -1, ce); } });
          } else waiting.add('w55road'); }
      }
      hvLight(gLs, L, "the painted light of the hotel, the railway's strip lamps, the forecourt and the signals");
    }
    /* THE COFFEE SHOP beside the lobby, shut for the night. Its window was one flat painting whose tables read as a row of letters, hung in front of a room that is really there: the hotel's
       breakfast room (ending D's morning), its tables, its bentwood chairs, its counter and the dishes on it. The painting is gone and the room is seen, most of it dark: two lamps left on over
       the counter at the back, a little of their light on the boards and the nearest tables, and over the glass a faint picture of the street outside. Two drawings, dark in the morning's looks
       ('cafe', LOOKS_ON), no light added */
    function cafeNight() {
      const cx = (BR.x0 + BR.x1) / 2, zb = BR.z0, L = [], w = (k) => [k, k * 0.66, k * 0.33];
      for (const dx of [-1.15, 1.15]) { const x = cx + dx; L.push([x, LB.h - 0.012, zb + 0.75, 0.10, 0, 0, 0, 0, 0.10, 2.2, 1.7, 1.0], [x, LB.h - 0.016, zb + 0.75, 0.75, 0, 0, 0, 0, 0.6, ...w(0.20)], [x, 1.75, zb + 0.014, 1.15, 0, 0, 0, 1.55, 0, ...w(0.62)],
          [x, 0.918, zb + 0.42, 1.0, 0, 0, 0, 0, -0.3, ...w(0.55)], [x, 0.45, zb + 0.745, 1.0, 0, 0, 0, 0.42, 0, ...w(0.16)], [x, 0.008, zb + 1.7, 1.7, 0, 0, 0, 0, -1.3, ...w(0.22)]); }
      for (const [tx, tz] of BREAKFAST) { const k = 0.05 + 0.20 / (1 + Math.pow((tz - zb - 0.75) / 3.4, 2)); L.push([tx, 0.756, tz, 0.44, 0, 0, 0, 0, -0.44, ...w(k)]); }
      for (const [X, f] of [[BR.x0 + 0.014, 1], [BR.x1 - 0.014, -1]]) L.push([X, 1.7, zb + 1.6, 0, 0, -f * 1.9, 0, 1.6, 0, ...w(0.16)]);
      hvLight(gL, L, "the coffee shop's two lamps left on", 'cafe');
      const [gc, gx] = wCanvas(256, 160); gx.fillStyle = '#000'; gx.fillRect(0, 0, 256, 160); const sk = gx.createLinearGradient(0, 0, 0, 160); sk.addColorStop(0, 'rgba(70,58,52,0.55)'); sk.addColorStop(0.5, 'rgba(24,20,20,0.3)'); sk.addColorStop(1, 'rgba(0,0,0,0)'); gx.fillStyle = sk; gx.fillRect(0, 0, 256, 160);
      for (const [px, py, r, col] of [[34, 60, 30, '190,120,255'], [74, 96, 26, '255,214,150'], [120, 52, 22, '110,220,255'], [150, 100, 34, '255,196,120'], [196, 64, 26, '255,110,90'], [232, 94, 30, '190,255,220']]) { const k = gx.createRadialGradient(px, py, 1, px, py, r); k.addColorStop(0, 'rgba(' + col + ',0.5)'); k.addColorStop(1, 'rgba(' + col + ',0)'); gx.fillStyle = k; gx.fillRect(px - r * 0.6, py - r, r * 1.2, r * 2); }
      const mr = new THREE.MeshBasicMaterial({ map: flipped(gc), transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending }), pg = new THREE.PlaneGeometry(CAFEWIN.x1 - CAFEWIN.x0, CAFEWIN.y1 - CAFEWIN.y0); mats.push(mr); owned.push(pg);
      const gm = new THREE.Mesh(pg, mr); gm.name = "the street in the coffee shop's glass"; gm.position.set((CAFEWIN.x0 + CAFEWIN.x1) / 2, (CAFEWIN.y0 + CAFEWIN.y1) / 2, ST.porch + 0.004); gm.renderOrder = 2; gL.add(gm); pools.push({ q: gm, m: mr, o0: 0.2, look: 'cafe' }); }
