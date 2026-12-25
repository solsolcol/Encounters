  /* ---- the home's furniture (v35.0): the same table, chairs, console, rack and television in the same places and the same sizes, with the edges, the grain and the parts such things have */
  // a flat board lying on y 0: `w` along x, `d` along z, `h` high, its corners round by `r` and its edges by `b`; its picture runs along x at one scale (metres)
  function board(THREE, w, d, h, r = 0.01, b = 0.004, n = 2) {
    const s = new THREE.Shape(), a = w / 2, e = d / 2; r = Math.min(r, a, e); s.moveTo(-a + r, -e); s.lineTo(a - r, -e); s.quadraticCurveTo(a, -e, a, -e + r); s.lineTo(a, e - r); s.quadraticCurveTo(a, e, a - r, e); s.lineTo(-a + r, e); s.quadraticCurveTo(-a, e, -a, e - r); s.lineTo(-a, -e + r); s.quadraticCurveTo(-a, -e, -a + r, -e);
    return new THREE.ExtrudeGeometry(s, { depth: Math.max(0.0005, h - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: n, curveSegments: 3 }).rotateX(-Math.PI / 2).translate(0, b, 0);
  }
  // a stick between two points, `w` across and `d` deep at its foot, `w2` and `d2` at its head, its four long edges cut
  function stick(THREE, a, z, w, d, w2 = w, d2 = d, face = new THREE.Vector3(0, 0, 1)) {
    const A = new THREE.Vector3(...a), Z = new THREE.Vector3(...z), t = Z.clone().sub(A), L = t.length(); t.normalize(); const x = new THREE.Vector3().crossVectors(face, t).normalize(), y = new THREE.Vector3().crossVectors(t, x).normalize(), P = [], U = [], N = [], I = [];
    const ring = (w, d) => { const c = Math.min(w, d) * 0.16, p = w / 2, q = d / 2; return [[p, -q + c], [p, q - c], [p - c, q], [-p + c, q], [-p, q - c], [-p, -q + c], [-p + c, -q], [p - c, -q]]; }, R0 = ring(w, d), R1 = ring(w2, d2); let v = 0;
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, e = Math.hypot(R0[j][0] - R0[i][0], R0[j][1] - R0[i][1]), n = x.clone().multiplyScalar(R0[j][1] - R0[i][1]).addScaledVector(y, -(R0[j][0] - R0[i][0])).normalize(), k = P.length / 3;
      for (const [C, R, m, u, l] of [[A, R0, i, 0, 0], [A, R0, j, e, 0], [Z, R1, j, e, L], [Z, R1, i, 0, L]]) { P.push(C.x + x.x * R[m][0] + y.x * R[m][1], C.y + x.y * R[m][0] + y.y * R[m][1], C.z + x.z * R[m][0] + y.z * R[m][1]); N.push(n.x, n.y, n.z); U.push(l, v + u); } v += e; I.push(k, k + 1, k + 2, k, k + 2, k + 3); }
    for (const [C, R, s] of [[A, R0, -1], [Z, R1, 1]]) { const k = P.length / 3; for (let i = 0; i < 8; i++) { P.push(C.x + x.x * R[i][0] + y.x * R[i][1], C.y + x.y * R[i][0] + y.y * R[i][1], C.z + x.z * R[i][0] + y.z * R[i][1]); N.push(t.x * s, t.y * s, t.z * s); U.push(R[i][0], R[i][1]); } for (let i = 1; i < 7; i++) if (s > 0) I.push(k, k + i, k + i + 1); else I.push(k, k + i + 1, k + i); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
  }
  /* the wood: stained and varnished, its grain along the picture's length, 0.9 m of it, 0.45 across; `tone` the colour the flat ones had, kept as its middle */
  function woodOf(THREE, tone, rough, seed = 3) {
    const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), col = new THREE.Color(tone); let sd = seed * 7919 + 1; const rnd = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; }, hex = (k) => '#' + col.clone().multiplyScalar(k).getHexString();
    x.fillStyle = hex(1.06); x.fillRect(0, 0, W, H); const wave = (y, u, a) => y + Math.sin(u * 6.283 + a) * 5 + Math.sin(u * 12.566 + a * 2.1) * 2.4;      // (whole waves, so its two ends meet)
    for (let i = 0; i < 34; i++) { const y = rnd() * H, a = rnd() * 6, t = 6 + rnd() * 26; x.strokeStyle = hex(rnd() < 0.5 ? 0.82 : 1.24); x.globalAlpha = 0.10 + rnd() * 0.14; x.lineWidth = t; x.beginPath(); for (let u = 0; u <= 32; u++) x.lineTo(u / 32 * W, wave(y, u / 32, a)); x.stroke(); }
    for (let i = 0; i < 420; i++) { const y = rnd() * H, a = Math.floor(y / 40) * 0.9, u0 = rnd(), l = 0.08 + rnd() * 0.6; x.strokeStyle = hex(rnd() < 0.72 ? 0.52 : 1.42); x.globalAlpha = 0.08 + rnd() * 0.24; x.lineWidth = 0.6 + rnd() * 1.5; x.beginPath(); for (let k = 0; k <= 14; k++) { const u = u0 + l * k / 14; x.lineTo(u * W, wave(y, u, a)); } x.stroke(); if (u0 + l > 1) { x.beginPath(); for (let k = 0; k <= 14; k++) { const u = u0 + l * k / 14 - 1; x.lineTo(u * W, wave(y, u, a)); } x.stroke(); } }
    for (let i = 0; i < 1500; i++) { x.fillStyle = hex(0.42); x.globalAlpha = 0.12 + rnd() * 0.2; x.fillRect(rnd() * W, rnd() * H, 3 + rnd() * 9, 0.8); }
    x.globalAlpha = 1; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 0.9, 1 / 0.45); t.anisotropy = 4;
    return new THREE.MeshStandardMaterial({ map: t, roughness: rough, metalness: 0.02 });
  }
  const putIn = (THREE, to) => (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
  /* the dining table: 1.5 by 0.9, its top's face at y 0.7725 as it was, a rail under it, legs that taper */
  function mkTable(THREE, g, wood, dark, w = 1.5, d = 0.9, top = 0.7725, lx = 0.66, lz = 0.36) {
    const put = putIn(THREE, g); put(board(THREE, w, d, 0.030, 0.045, 0.007, 3), wood, 0, top - 0.030, 0);
    for (const s of [-1, 1]) { put(stick(THREE, [-lx, top - 0.066, s * (lz - 0.004)], [lx, top - 0.066, s * (lz - 0.004)], 0.072, 0.02, 0.072, 0.02), dark); put(stick(THREE, [s * (lx - 0.004), top - 0.066, -lz], [s * (lx - 0.004), top - 0.066, lz], 0.02, 0.072, 0.02, 0.072, new THREE.Vector3(0, 1, 0)), dark); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) put(stick(THREE, [a * lx, 0, b * lz], [a * lx, top - 0.031, b * lz], 0.040, 0.040, 0.062, 0.062), dark);
    fuse(THREE, g);
  }
  /* a dining chair, its back toward -z: the seat's underside at y 0.4375 and its back's place and height as they were; two posts that lean, a rail, four slats */
  function mkChair(THREE, g, wood, dark) {
    const put = putIn(THREE, g); put(board(THREE, 0.425, 0.42, 0.036, 0.035, 0.010, 3), wood, 0, 0.4375, 0.004);
    for (const s of [-1, 1]) {
      put(stick(THREE, [s * 0.178, 0, -0.205], [s * 0.186, 0.47, -0.188], 0.030, 0.034, 0.034, 0.038), dark); put(stick(THREE, [s * 0.186, 0.468, -0.188], [s * 0.190, 0.985, -0.232], 0.034, 0.038, 0.028, 0.026), dark);
      put(stick(THREE, [s * 0.176, 0, 0.180], [s * 0.178, 0.440, 0.176], 0.026, 0.026, 0.038, 0.038), dark); put(stick(THREE, [s * 0.180, 0.205, -0.192], [s * 0.177, 0.205, 0.176], 0.016, 0.026, 0.016, 0.026, new THREE.Vector3(0, 1, 0)), dark);
      put(stick(THREE, [s * 0.176, 0.417, -0.17], [s * 0.176, 0.417, 0.16], 0.016, 0.042, 0.016, 0.042, new THREE.Vector3(0, 1, 0)), dark);
    }
    put(stick(THREE, [-0.179, 0.205, 0.0], [0.179, 0.205, 0.0], 0.026, 0.016, 0.026, 0.016), dark);
    put(stick(THREE, [-0.196, 0.945, -0.2285], [0.196, 0.945, -0.2285], 0.078, 0.022, 0.078, 0.022, new THREE.Vector3(0, 0.085, 1).normalize()), wood); put(stick(THREE, [-0.178, 0.585, -0.198], [0.178, 0.585, -0.198], 0.036, 0.018, 0.036, 0.018, new THREE.Vector3(0, 0.085, 1).normalize()), wood);
    for (let i = 0; i < 4; i++) put(stick(THREE, [-0.111 + i * 0.074, 0.598, -0.199], [-0.114 + i * 0.076, 0.912, -0.226], 0.036, 0.009, 0.036, 0.009), wood);
    fuse(THREE, g);
  }
  /* the telephone's table: its face at y 0.7975 as it was; a drawer toward the room with a small knob, and a shelf under it with two years of directories */
  function mkPhoneTable(THREE, g, wood, dark, brass) {
    const put = putIn(THREE, g); put(board(THREE, 0.55, 0.36, 0.022, 0.02, 0.006, 3), wood, 0, 0.7755, 0);
    for (const a of [-1, 1]) for (const b of [-1, 1]) put(stick(THREE, [a * 0.24, 0, b * 0.14], [a * 0.24, 0.776, b * 0.14], 0.026, 0.026, 0.040, 0.040), dark);
    for (const s of [-1, 1]) put(stick(THREE, [s * 0.24, 0.728, -0.14], [s * 0.24, 0.728, 0.14], 0.016, 0.092, 0.016, 0.092, new THREE.Vector3(0, 1, 0)), dark); put(stick(THREE, [-0.24, 0.728, 0.142], [0.24, 0.728, 0.142], 0.092, 0.016, 0.092, 0.016), dark);
    put(stick(THREE, [-0.232, 0.728, -0.124], [0.232, 0.728, -0.124], 0.090, 0.014, 0.090, 0.014), dark);
    put(stick(THREE, [-0.216, 0.728, -0.142], [0.216, 0.728, -0.142], 0.078, 0.020, 0.078, 0.020), wood); put(new THREE.SphereGeometry(0.0115, 14, 10), brass, 0, 0.728, -0.160); put(new THREE.CylinderGeometry(0.006, 0.008, 0.012, 12).rotateX(Math.PI / 2), brass, 0, 0.728, -0.152);
    put(board(THREE, 0.46, 0.262, 0.014, 0.006, 0.003), wood, 0, 0.235, 0);
    const page = new THREE.MeshStandardMaterial({ color: 0xb9ad86, roughness: 0.95 }), y1 = new THREE.MeshStandardMaterial({ color: 0xb58f2a, roughness: 0.7 }), wh = new THREE.MeshStandardMaterial({ color: 0x9fa6a3, roughness: 0.7 });
    const book = (m, y, h, x, r) => { const b = new THREE.Group(); b.position.set(x, y, 0.004); b.rotation.y = r; g.add(b); const p = putIn(THREE, b); p(new THREE.BoxGeometry(0.292, h - 0.004, 0.206), page, 0.002, h / 2, 0); p(board(THREE, 0.300, 0.212, 0.002, 0.003, 0.0006, 1), m, 0, h - 0.002, 0); p(board(THREE, 0.300, 0.212, 0.002, 0.003, 0.0006, 1), m, 0, 0, 0); p(new THREE.CylinderGeometry(h / 2, h / 2, 0.212, 14, 1, false, Math.PI, Math.PI).rotateX(Math.PI / 2), m, -0.147, h / 2, 0).scale.x = 0.25; };
    book(y1, 0.249, 0.052, -0.05, 0.05); book(wh, 0.301, 0.040, -0.03, -0.09);
    fuse(THREE, g);
  }
  /* THE TELEVISION, a picture tube of those years: 0.66 across, 0.52 high, its glass where the flat plane was (0.54 by 0.40), the same dark plastic. `glass` is the chapter's own screen, so
     what a scene does to it shows here; snow when it is lit (`snow` is moved a frame at a time), and the window's light in it when it is not */
  function mkTelevision(THREE, g, glass) {
    const put = putIn(THREE, g), shell = new THREE.MeshStandardMaterial({ color: 0x2b2b30, roughness: 0.5 }), trim = new THREE.MeshStandardMaterial({ color: 0x17171b, roughness: 0.38 }), grey = new THREE.MeshStandardMaterial({ color: 0x55565c, roughness: 0.5 }), rod = new THREE.MeshStandardMaterial({ color: 0xb4b8bc, roughness: 0.3, metalness: 0.5 });
    const box = (w, h, r) => { const s = new THREE.Shape(), a = w / 2, e = h / 2; s.moveTo(-a + r, -e); s.lineTo(a - r, -e); s.quadraticCurveTo(a, -e, a, -e + r); s.lineTo(a, e - r); s.quadraticCurveTo(a, e, a - r, e); s.lineTo(-a + r, e); s.quadraticCurveTo(-a, e, -a, e - r); s.lineTo(-a, -e + r); s.quadraticCurveTo(-a, -e, -a + r, -e); return s; };
    const hole = new THREE.Path(); { const a = 0.268, e = 0.198, r = 0.03, y = 0.036; hole.moveTo(-a + r, y - e); hole.lineTo(a - r, y - e); hole.quadraticCurveTo(a + 0.004, y - e, a, y - e + r); hole.lineTo(a, y + e - r); hole.quadraticCurveTo(a + 0.004, y + e, a - r, y + e); hole.lineTo(-a + r, y + e); hole.quadraticCurveTo(-a - 0.004, y + e, -a, y + e - r); hole.lineTo(-a, y - e + r); hole.quadraticCurveTo(-a - 0.004, y - e, -a + r, y - e); }
    const face = box(0.66, 0.508, 0.022); face.holes.push(hole); put(new THREE.ExtrudeGeometry(face, { depth: 0.150, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelOffset: -0.008, bevelSegments: 3, curveSegments: 6 }), shell, 0, 0.262, -0.022);      // the front frame, standing on two feet
    // the back of the tube: narrower and lower with each step
    { const R = [[-0.022, 0.648, 0.496, 0.262], [-0.10, 0.640, 0.482, 0.262], [-0.20, 0.52, 0.40, 0.245], [-0.29, 0.40, 0.31, 0.225], [-0.368, 0.34, 0.26, 0.215]], P = [], I = [], m = 28; for (const [z, w, h, y] of R) for (let i = 0; i < m; i++) { const a = i / m * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), 7) + Math.pow(Math.abs(s), 7), -1 / 7); P.push(c * k * w / 2, y + s * k * h / 2, z); }
      for (let r = 0; r < R.length - 1; r++) for (let i = 0; i < m; i++) { const a = r * m + i, b = r * m + (i + 1) % m; I.push(a, b, a + m, b, b + m, a + m); } const e = P.length / 3; P.push(0, 0.215, -0.368); for (let i = 0; i < m; i++) I.push(e, (R.length - 1) * m + i, (R.length - 1) * m + (i + 1) % m); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(I); const f = q.toNonIndexed(); f.computeVertexNormals(); f.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(f.attributes.position.count * 2), 2)); put(f, shell); }
    for (const s of [-1, 1]) put(board(THREE, 0.05, 0.14, 0.012, 0.006, 0.002), trim, s * 0.24, 0, 0.02);
    // the funnel down to the glass, and the glass: round in both ways, its corners behind the frame
    { const n = 24, q = new THREE.PlaneGeometry(0.556, 0.416, n, n), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 0.278, y = p.getY(i) / 0.208; p.setZ(i, 0.019 * (1 - x * x * 0.55) * (1 - y * y * 0.55) - 0.019); } q.computeVertexNormals(); const o = put(q, glass, 0, 0.298, 0.122); o.castShadow = false;
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), a = x.createLinearGradient(20, 10, 92, 100); a.addColorStop(0, 'rgba(200,214,232,0.55)'); a.addColorStop(0.5, 'rgba(170,186,208,0.16)'); a.addColorStop(1, 'rgba(160,176,200,0)'); x.fillStyle = a; x.beginPath(); x.moveTo(18, 14); x.quadraticCurveTo(40, 9, 60, 12); x.quadraticCurveTo(56, 46, 50, 82); x.quadraticCurveTo(34, 88, 20, 92); x.quadraticCurveTo(14, 50, 18, 14); x.fill(); x.clearRect(37, 6, 3, 92); x.clearRect(10, 46, 56, 2); const r = x.createRadialGradient(64, 64, 50, 64, 64, 92); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(120,136,160,0.16)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const sh = put(q.clone(), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.34, depthWrite: false, fog: false }), 0, 0.298, 0.1235); sh.castShadow = sh.receiveShadow = false; }
    // the strip under it: the speaker's slots, five buttons, the lamp
    for (let i = 0; i < 15; i++) put(new THREE.BoxGeometry(0.0085, 0.022, 0.003), trim, -0.272 + i * 0.0145, 0.043, 0.1362); for (let i = 0; i < 5; i++) put(board(THREE, 0.017, 0.007, 0.004, 0.002, 0.0012, 1).rotateX(Math.PI / 2), grey, 0.062 + i * 0.026, 0.043, 0.1355); put(new THREE.CylinderGeometry(0.0115, 0.0115, 0.006, 20).rotateX(Math.PI / 2), grey, 0.236, 0.043, 0.138);
    put(new THREE.SphereGeometry(0.0028, 8, 6), new THREE.MeshBasicMaterial({ color: 0x5a1410 }), 0.262, 0.043, 0.1375);
    // the aerial on top: a weighted foot, two rods pulled out unevenly
    put(turned(THREE, [[0, 0], [0.052, 0], [0.052, 0], [0.054, 0.008], [0.046, 0.022], [0.022, 0.030], [0, 0.031]], 26, 2), trim, -0.05, 0.522, -0.03);
    for (const [x, y, z] of [[-0.31, 0.92, -0.06], [0.16, 0.97, -0.05]]) { const a = [-0.05 + (x + 0.05) * 0.03, 0.545, -0.03], m = [-0.05 + (x + 0.05) * 0.52, 0.545 + (y - 0.545) * 0.52, -0.03 + (z + 0.03) * 0.52]; put(stick(THREE, a, m, 0.0062, 0.0062), rod); put(stick(THREE, m, [x, y, z], 0.0040, 0.0040), rod); put(new THREE.SphereGeometry(0.005, 8, 6), rod, x, y, z); }
    // snow, for when a scene lights it
    const c = document.createElement('canvas'); c.width = 192; c.height = 144; const x = c.getContext('2d'), d = x.createImageData(192, 144); let sd = 5; for (let i = 0; i < d.data.length; i += 4) { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; const row = Math.floor(i / 4 / 192), v = Math.pow(sd / 4294967296, 0.75) * 255 * (row % 2 ? 1 : 0.74); d.data[i] = v * 0.96; d.data[i + 1] = v; d.data[i + 2] = Math.min(255, v * 1.06); d.data[i + 3] = 255; } x.putImageData(d, 0, 0);
    const snow = new THREE.CanvasTexture(c); snow.colorSpace = THREE.SRGBColorSpace; snow.wrapS = snow.wrapT = THREE.RepeatWrapping; snow.magFilter = THREE.LinearFilter; glass.map = snow; glass.needsUpdate = true; fuse(THREE, g); return snow;
  }
  /* what the television stands on: 1.1 long, 0.42 high, 0.5 deep, its doors to the room (+x here): a top that stands out, two sliding doors with their finger holes, an open place for the tape player */
  function mkConsole(THREE, g, wood, dark, brass) {
    const put = putIn(THREE, g), V = new THREE.Vector3(0, 1, 0); put(board(THREE, 1.12, 0.51, 0.024, 0.008, 0.005, 3).rotateY(Math.PI / 2), wood, 0, 0.396, 0); put(new THREE.BoxGeometry(0.44, 0.045, 1.02), dark, -0.012, 0.0225, 0);
    put(board(THREE, 1.08, 0.48, 0.018, 0.004, 0.002).rotateY(Math.PI / 2), dark, -0.004, 0.045, 0); put(new THREE.BoxGeometry(0.012, 0.335, 1.08), dark, -0.238, 0.2305, 0); for (const z of [-0.531, 0.531, 0.13]) put(new THREE.BoxGeometry(0.474, 0.334, 0.018), z === 0.13 ? dark : wood, -0.004, 0.2295, z);
    for (const [z, x] of [[-0.372, 0.226], [-0.040, 0.212]]) { put(board(THREE, 0.330, 0.322, 0.014, 0.004, 0.002).rotateX(Math.PI / 2).rotateY(Math.PI / 2), wood, x - 0.007, 0.2295, z); put(new THREE.TorusGeometry(0.014, 0.0028, 8, 22).rotateY(Math.PI / 2), brass, x + 0.0075, 0.235, z + (z < -0.2 ? 0.125 : -0.105)); put(new THREE.CircleGeometry(0.0135, 20).rotateY(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0d0906, roughness: 1 }), x + 0.0076, 0.235, z + (z < -0.2 ? 0.125 : -0.105)); }
    put(board(THREE, 0.385, 0.45, 0.014, 0.003, 0.002).rotateY(Math.PI / 2), wood, -0.008, 0.222, 0.3305); const blk = new THREE.MeshStandardMaterial({ color: 0x1b1b1f, roughness: 0.42 }); put(board(THREE, 0.345, 0.30, 0.078, 0.006, 0.004).rotateY(Math.PI / 2), blk, 0.03, 0.236, 0.3305); put(new THREE.BoxGeometry(0.002, 0.024, 0.165), new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.25 }), 0.1812, 0.288, 0.286); put(new THREE.PlaneGeometry(0.042, 0.012).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x0d3a2c }), 0.1815, 0.256, 0.418);
    for (let i = 0; i < 5; i++) put(new THREE.BoxGeometry(0.19, 0.103 - (i % 3) * 0.002, 0.0245), new THREE.MeshStandardMaterial({ color: [0x2a2a2e, 0x3b2b2a, 0x26313a, 0x2a2a2e, 0x4a4438][i], roughness: 0.7 }), 0.08, 0.1155, 0.182 + i * 0.026);
    fuse(THREE, g);
  }
  /* A PAIR OF SLIPPERS, and a pair of white canvas school shoes: what stands by every door */
  function mkSlippers(THREE, g, col, strap) {
    const sole = new THREE.Shape(); sole.moveTo(-0.030, -0.110); sole.bezierCurveTo(-0.041, -0.06, -0.030, 0.0, -0.041, 0.052); sole.bezierCurveTo(-0.046, 0.092, -0.026, 0.126, 0.010, 0.127); sole.bezierCurveTo(0.040, 0.125, 0.047, 0.086, 0.042, 0.046); sole.bezierCurveTo(0.036, 0.0, 0.034, -0.05, 0.031, -0.106); sole.bezierCurveTo(0.024, -0.134, -0.022, -0.135, -0.030, -0.110);
    const mS = new THREE.MeshStandardMaterial({ color: col, roughness: 0.86 }), mT = new THREE.MeshStandardMaterial({ color: strap, roughness: 0.6 }), S = new THREE.ExtrudeGeometry(sole, { depth: 0.009, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelOffset: -0.003, bevelSegments: 2, curveSegments: 8 }).rotateX(-Math.PI / 2).translate(0, 0.003, 0);
    for (const s of [-1, 1]) { const f = new THREE.Group(); f.position.set(s * 0.058, 0, s * 0.012); f.scale.x = s; f.rotation.y = s * 0.05; g.add(f); const put = putIn(THREE, f); put(S, mS); for (const [x, m] of [[-0.040, -0.030], [0.040, 0.034]]) put(sweep(THREE, [[-0.004, 0.012, -0.074], [m * 0.42, 0.036, -0.045], [m * 1.02, 0.036, -0.004], [x, 0.012, 0.030]], u => 0.0032 + 0.0042 * u, 12, 8, 0.42, new THREE.Vector3(0, 1, 0)), mT); }
  }
  function mkShoes(THREE, g) {
    const cloth = new THREE.MeshStandardMaterial({ color: 0xcfccc2, roughness: 0.92 }), rub = new THREE.MeshStandardMaterial({ color: 0xb9b5aa, roughness: 0.6 }), dark = new THREE.MeshStandardMaterial({ color: 0x2a2824, roughness: 1 }), lace = new THREE.MeshStandardMaterial({ color: 0xe2dfd6, roughness: 0.8 });
    const K = [[-0.118, 0.012, 0.046], [-0.112, 0.026, 0.062], [-0.09, 0.033, 0.068], [-0.05, 0.034, 0.066], [-0.018, 0.035, 0.068], [0.012, 0.038, 0.060], [0.045, 0.042, 0.048], [0.078, 0.042, 0.038], [0.104, 0.034, 0.030], [0.119, 0.019, 0.022], [0.124, 0.006, 0.016]], m = 14, P = [], I = [];
    K.forEach(([z, w, h]) => { for (let i = 0; i <= m; i++) { const a = Math.PI * i / m, c = Math.cos(a), s = Math.sin(a); P.push(w * Math.sign(c) * Math.pow(Math.abs(c), 0.62), 0.010 + (h - 0.010) * Math.pow(s, 0.72), z); } }); for (let r = 0; r < K.length - 1; r++) for (let i = 0; i < m; i++) { const a = r * (m + 1) + i; I.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1); }
    const up = new THREE.BufferGeometry(); up.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); up.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); up.setIndex(I); up.computeVertexNormals();
    const o = new THREE.Shape(); K.forEach(([z, w], i) => (i ? o.lineTo(w + 0.002, z) : o.moveTo(w + 0.002, z))); [...K].reverse().forEach(([z, w]) => o.lineTo(-w - 0.002, z)); o.closePath(); const sole = new THREE.ExtrudeGeometry(o, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelOffset: 0, bevelSegments: 1 }).rotateX(-Math.PI / 2).translate(0, 0.002, 0).scale(1, 1, -1); { const x = sole.index; const q = sole.attributes.position; if (!x) { const a = q.array; for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) { const t = a[i + 3 + k]; a[i + 3 + k] = a[i + 6 + k]; a[i + 6 + k] = t; } } sole.computeVertexNormals(); }
    for (const s of [-1, 1]) { const f = new THREE.Group(); f.position.set(s * 0.055, 0, s * 0.01); f.rotation.y = s * 0.06; g.add(f); const put = putIn(THREE, f); put(up, cloth); put(sole, rub); const mouth = put(new THREE.SphereGeometry(1, 20, 10), dark, 0, 0.0635, -0.062); mouth.scale.set(0.0225, 0.0075, 0.043); const rim = put(new THREE.TorusGeometry(1, 0.10, 6, 28).rotateX(Math.PI / 2), cloth, 0, 0.0655, -0.062); rim.scale.set(0.0245, 0.020, 0.0455); const cap = put(new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), rub, 0, 0.012, 0.093); cap.scale.set(0.0385, 0.0225, 0.032);
      for (let i = 0; i < 4; i++) put(stick(THREE, [-0.017, 0.0655 - i * 0.0052, -0.004 + i * 0.0145], [0.017, 0.0655 - i * 0.0052, 0.002 + i * 0.0145], 0.0046, 0.0016, 0.0046, 0.0016, new THREE.Vector3(0, 1, 0)), lace); }
  }
  /* the rack by the door: 0.7 long, 0.34 high, 0.26 deep as the block was: two sides, two shelves of slats, and what a boy and his mother take off when they come in */
  function mkRack(THREE, g, wood, dark) {
    const put = putIn(THREE, g), V = new THREE.Vector3(0, 1, 0); for (const s of [-1, 1]) { put(board(THREE, 0.34, 0.26, 0.018, 0.012, 0.003).rotateZ(Math.PI / 2), dark, s * 0.35 - (s > 0 ? 0 : -0.018), 0.17, 0); }
    for (const y of [0.075, 0.262]) for (let i = 0; i < 5; i++) put(stick(THREE, [-0.334, y, -0.102 + i * 0.051], [0.334, y, -0.102 + i * 0.051], 0.012, 0.034, 0.012, 0.034), wood);
    const at = (x, y, z, r, f) => { const q = new THREE.Group(); q.position.set(x, y, z); q.rotation.y = r; g.add(q); f(q); };
    at(-0.205, 0.268, -0.004, Math.PI + 0.04, q => mkShoes(THREE, q)); at(0.02, 0.268, 0.002, Math.PI - 0.06, q => mkSlippers(THREE, q, 0x3a4658, 0x1f2a3c)); at(0.235, 0.268, -0.004, Math.PI + 0.08, q => mkSlippers(THREE, q, 0x8a4a44, 0x5c2b2a));
    at(-0.16, 0.081, 0.0, Math.PI - 0.05, q => mkSlippers(THREE, q, 0x6b6a5e, 0x33322c)); at(0.12, 0.081, 0.004, Math.PI + 0.07, q => mkShoes(THREE, q));
    fuse(THREE, g);
  }
