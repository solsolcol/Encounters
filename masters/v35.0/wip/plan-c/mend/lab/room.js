  /* (v35.0) THE HOME'S SMALL THINGS, MADE. They stood as a white ball, white pegs and a red box since chapter 4 was built; these are the same things in the same places with
     a shape of their own. All of it is turned, swept and drawn here: nothing is downloaded. Chapters 4 and 5 carry the same words (one flat, two days). */
  // a tube along a curve, as thick at each place as `r(u)` says and `flat` times as deep as it is wide; its two ends closed
  function sweep(THREE, pts, r, n, m, flat = 1, up = new THREE.Vector3(0, 0, 1)) {
    const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'centripetal'), P = [], U = [], I = [], a = new THREE.Vector3(), t = new THREE.Vector3(), s = new THREE.Vector3(), b = new THREE.Vector3();
    for (let i = 0; i <= n; i++) {
      const u = i / n; c.getPointAt(u, a); c.getTangentAt(u, t); s.crossVectors(up, t).normalize(); b.crossVectors(t, s).normalize(); const q = r(u);
      for (let j = 0; j <= m; j++) { const w = j / m * Math.PI * 2, x = Math.cos(w) * q, y = Math.sin(w) * q * flat; P.push(a.x + s.x * x + b.x * y, a.y + s.y * x + b.y * y, a.z + s.z * x + b.z * y); U.push(u, j / m); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = i * (m + 1) + j; I.push(k, k + m + 1, k + 1, k + 1, k + m + 1, k + m + 2); }
    for (const [i, turn] of [[0, 1], [n, -1]]) { const o = P.length / 3; c.getPointAt(i / n, a); P.push(a.x, a.y, a.z); U.push(0, 0); for (let j = 0; j < m; j++) { const k = i * (m + 1) + j; if (turn > 0) I.push(o, k, k + 1); else I.push(o, k + 1, k); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
    // the seam's two rows share one normal, or a line runs down it
    const N = g.attributes.normal; for (let i = 0; i <= n; i++) { const k = i * (m + 1), l = k + m, x = N.getX(k) + N.getX(l), y = N.getY(k) + N.getY(l), z = N.getZ(k) + N.getZ(l), L = Math.hypot(x, y, z) || 1; N.setXYZ(k, x / L, y / L, z / L); N.setXYZ(l, x / L, y / L, z / L); }
    return g;
  }
  /* ALL OF A THING'S PIECES OF ONE MATERIAL BECOME ONE: a chair is seventeen sticks and boards to make and two draws to show. What is hidden, instanced or named in `keep` is left as it is */
  function fuse(THREE, g, keep = []) {
    g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), by = new Map(), v = new THREE.Vector3(), N = new THREE.Matrix3(), gone = [];
    const walk = (o) => { if (keep.includes(o) || !o.visible) return; if (o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material)) { if (!by.has(o.material)) by.set(o.material, []); by.get(o.material).push(o); gone.push(o); } for (const c of o.children) walk(c); }; for (const c of g.children) walk(c);
    for (const [mat, list] of by) { let nv = 0, ni = 0; for (const o of list) { nv += o.geometry.attributes.position.count; ni += o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count; }
      const P = new Float32Array(nv * 3), M = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let a = 0, b = 0;
      for (const o of list) { const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), q = o.geometry, p = q.attributes.position, n = q.attributes.normal, u = q.attributes.uv, x = q.index, flip = m.determinant() < 0; N.getNormalMatrix(m);
        for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m).toArray(P, (a + i) * 3); v.fromBufferAttribute(n, i).applyMatrix3(N).normalize().toArray(M, (a + i) * 3); if (u) { U[(a + i) * 2] = u.getX(i); U[(a + i) * 2 + 1] = u.getY(i); } }
        const c = x ? x.count : p.count; for (let i = 0; i < c; i += 3) { const e = [i, flip ? i + 2 : i + 1, flip ? i + 1 : i + 2]; for (let k = 0; k < 3; k++) I[b + i + k] = a + (x ? x.getX(e[k]) : e[k]); } a += p.count; b += c; }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(M, 3)); G.setAttribute('uv', new THREE.BufferAttribute(U, 2)); G.setIndex(new THREE.BufferAttribute(I, 1)); const one = new THREE.Mesh(G, mat); one.castShadow = list[0].castShadow; one.receiveShadow = list[0].receiveShadow; g.add(one); }
    for (const o of gone) { o.parent.remove(o); } for (const o of new Set(gone.map(o => o.geometry))) o.dispose(); return g;
  }
  // a turned thing from its outline, [radius, height] up the outside: a smooth curve through the points, broken only at a corner given twice
  function turned(THREE, line, n, k = 3) {
    const out = [], run = [[]]; line.forEach((p, i) => { run[run.length - 1].push(new THREE.Vector2(Math.max(p[0], 0.00001), p[1])); if (line[i + 1] && line[i + 1][0] === p[0] && line[i + 1][1] === p[1]) run.push([]); });
    for (const r of run) { const q = r.length > 2 ? new THREE.SplineCurve(r).getPoints((r.length - 1) * k) : r; for (const p of q) out.push(new THREE.Vector2(Math.max(p.x, 0.00001), p.y)); }
    return new THREE.LatheGeometry(out, n);
  }
  /* the glaze: warm white, two blue lines round it and a spray of plum blossom on each side, drawn with a brush that is never quite even (its own numbers, the same every time) */
  function blueWhite(THREE, w, h, lines, spray) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); let sd = 7; const rnd = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    x.fillStyle = '#ece7db'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${150 + rnd() * 40},${140 + rnd() * 30},${110 + rnd() * 30},${0.02 + rnd() * 0.05})`; x.beginPath(); x.arc(rnd() * w, rnd() * h, 0.6 + rnd() * 1.6, 0, 7); x.fill(); }
    const ink = (a) => `rgba(${34 + rnd() * 14},${58 + rnd() * 16},${120 + rnd() * 22},${a})`;
    for (const [v, t] of lines) for (let i = 0, d = 0, e = 1; i < w; i += 2) { d += (rnd() - 0.5) * 0.16 - d * 0.04; e += (rnd() - 0.5) * 0.05 - (e - 1) * 0.05; x.fillStyle = `rgba(40,66,132,${0.78 + 0.12 * Math.sin(i * 0.031)})`; x.fillRect(i, h * v - t / 2 + d, 2.4, t * e); }
    if (spray) {
      const ox = w * 0.5, oy = h * spray.y, k = h * spray.k, bez = (P, e) => { const f = 1 - e, a = f * f * f, b = 3 * f * f * e, d = 3 * f * e * e, g = e * e * e; return [ox + k * (P[0] * a + P[2] * b + P[4] * d + P[6] * g), oy + k * (P[1] * a + P[3] * b + P[5] * d + P[7] * g)]; };
      /* one stroke of a loaded brush: `P` its four points, `a` and `z` how thick it begins and ends. Its hairs run side by side; where it goes fast some of them lift and leave the glaze bare; where it is set down
         and taken up the blue stands in a pool */
      const stroke = (P, a, z, dry = 0.35) => {
        const n = 150, hairs = 11, off = [], q0 = bez(P, 0), q1 = bez(P, 1); for (let i = 0; i < hairs; i++) off.push([rnd() * 6.3, 3 + rnd() * 5, rnd()]);
        for (let i = 0; i < n; i++) {
          const u = i / n, [x0, y0] = bez(P, u), [x1, y1] = bez(P, u + 1.4 / n), L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L, wd = k * (a + (z - a) * Math.pow(u, 0.8)) * (1 + 0.16 * Math.sin(u * 9 + a * 90) + 0.10 * Math.sin(u * 23));
          for (let j = 0; j < hairs; j++) { const o = (j / (hairs - 1) - 0.5), lift = dry * Math.max(0, Math.sin(u * off[j][1] * 2.4 + off[j][0])) * (0.35 + 0.65 * u) + (off[j][2] < dry * 0.5 && u > 0.35 && u < 0.85 ? 0.75 : 0); if (lift > 0.62) continue; const edge = Math.abs(o) * 2; x.strokeStyle = `rgba(${Math.round(30 + 34 * (1 - edge) * u)},${Math.round(50 + 40 * (1 - edge) * u)},${Math.round(116 + 34 * (1 - edge) * u)},${(0.86 - 0.5 * lift) * (0.72 + 0.28 * edge)})`; x.lineWidth = wd / hairs * 1.7; x.beginPath(); x.moveTo(x0 + nx * o * wd, y0 + ny * o * wd); x.lineTo(x1 + nx * o * wd, y1 + ny * o * wd); x.stroke(); }
        }
        for (const [q, r] of [[q0, a * 0.62], [q1, z * 0.75]]) { const R = k * r, g = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], R); g.addColorStop(0, 'rgba(18,32,88,0.95)'); g.addColorStop(0.7, 'rgba(26,44,106,0.8)'); g.addColorStop(1, 'rgba(34,56,120,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(q[0], q[1], R, R * 0.86, 0.6, 0, 7); x.fill(); }
      };
      // a leaf: two sides of the brush pressed and lifted, dark where it was pressed, a line of bare glaze for its vein
      const leaf = (px, py, ang, len, fat) => { x.save(); x.translate(ox + k * px, oy + k * py); x.rotate(ang); const l = k * len, f = l * fat, g = x.createLinearGradient(0, 0, l, 0); g.addColorStop(0, 'rgba(24,42,102,0.95)'); g.addColorStop(0.5, 'rgba(46,76,146,0.8)'); g.addColorStop(1, 'rgba(70,104,168,0.55)'); x.fillStyle = g;
        for (const s of [-1, 1]) { x.beginPath(); x.moveTo(0, s * l * 0.012); x.bezierCurveTo(l * 0.25, s * f * (1 + 0.1 * s), l * 0.72, s * f * 0.82, l, 0); x.bezierCurveTo(l * 0.7, s * f * 0.12, l * 0.3, s * f * 0.1, 0, s * l * 0.012); x.fill(); } x.restore(); };
      stroke([-1.05, 0.60, -0.62, 0.62, -0.30, 0.34, 0.06, 0.14], 0.085, 0.052, 0.22); stroke([0.04, 0.15, 0.36, -0.02, 0.62, -0.20, 1.02, -0.52], 0.055, 0.016, 0.5);
      stroke([-0.34, 0.33, -0.36, 0.02, -0.20, -0.26, 0.08, -0.66], 0.05, 0.014, 0.45); stroke([0.40, -0.05, 0.60, 0.10, 0.74, 0.24, 1.0, 0.30], 0.038, 0.012, 0.4); stroke([-0.72, 0.60, -0.80, 0.42, -0.84, 0.30, -0.94, 0.16], 0.034, 0.012, 0.3);
      leaf(-0.16, 0.24, 1.05, 0.40, 0.17); leaf(0.52, 0.02, 1.25, 0.30, 0.19); leaf(-0.60, 0.50, -2.05, 0.30, 0.18);
      // the blossom: five petals, a wash that pools at their edge, one drawn line round each, the threads at the heart
      for (const [fx, fy, s] of [[-0.30, -0.02, 0.20], [0.10, -0.52, 0.23], [0.55, -0.24, 0.18], [0.84, 0.22, 0.15], [-0.93, 0.12, 0.13]]) {
        const px = ox + k * fx, py = oy + k * fy, R = k * s, turn = rnd() * 6; x.fillStyle = '#ece7db'; x.beginPath(); x.arc(px, py, R * 0.7, 0, 7); x.fill();
        for (let p = 0; p < 5; p++) { const a = turn + p * 1.2566, m = 0.9 + rnd() * 0.2, qx = px + Math.cos(a) * R * 0.55, qy = py + Math.sin(a) * R * 0.55, g = x.createRadialGradient(px, py, R * 0.12, qx, qy, R * 0.6); g.addColorStop(0, 'rgba(96,128,186,0.10)'); g.addColorStop(0.6, 'rgba(78,110,174,0.30)'); g.addColorStop(1, 'rgba(48,78,148,0.62)');
          x.fillStyle = g; x.beginPath(); x.ellipse(qx, qy, R * 0.47 * m, R * 0.42 * m, a, 0, 7); x.fill(); x.strokeStyle = 'rgba(30,50,114,0.82)'; x.lineCap = 'round'; for (let v = 0, l = null; v <= 30; v++) { const b = v / 30 * 6.283, ex = Math.cos(b) * R * 0.47 * m, ey = Math.sin(b) * R * 0.42 * m, at = [qx + ex * Math.cos(a) - ey * Math.sin(a), qy + ex * Math.sin(a) + ey * Math.cos(a)]; if (l) { x.lineWidth = R * (0.030 + 0.050 * Math.max(0, Math.cos(b))); x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(at[0], at[1]); x.stroke(); } l = at; } }
        x.lineCap = 'round'; for (let p = 0; p < 9; p++) { const a = turn + 0.3 + p * 0.698, r = R * (0.24 + rnd() * 0.12); x.strokeStyle = 'rgba(26,44,106,0.8)'; x.lineWidth = R * 0.028; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r); x.stroke(); x.fillStyle = 'rgba(20,36,96,0.95)'; x.beginPath(); x.arc(px + Math.cos(a) * r, py + Math.sin(a) * r, R * 0.045, 0, 7); x.fill(); }
      }
      for (const [bx, by, r] of [[1.03, -0.53, 0.05], [0.93, -0.40, 0.036], [0.09, -0.80, 0.045], [1.03, 0.36, 0.034], [-1.0, 0.03, 0.036]]) { const g = x.createRadialGradient(ox + k * bx, oy + k * by, 0, ox + k * bx, oy + k * by, k * r); g.addColorStop(0, 'rgba(66,98,164,0.75)'); g.addColorStop(1, 'rgba(28,48,112,0.9)'); x.fillStyle = g; x.beginPath(); x.ellipse(ox + k * bx, oy + k * by, k * r, k * r * 0.8, 0.8, 0, 7); x.fill(); }
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1); t.anisotropy = 4; return t;      // (the picture goes round twice: one spray to the front, one to the back, each as sharp as the whole sheet)
  }
  /* the teapot: 15 cm across as the ball was, on its own foot, a lid with a knob, a spout with a mouth, a handle a finger goes through. Its foot stands on y = 0 */
  function mkTeapot(THREE) {
    const g = new THREE.Group(), glaze = new THREE.MeshStandardMaterial({ map: blueWhite(THREE, 1024, 1024, [[0.235, 9], [0.262, 4], [0.885, 9]], { y: 0.50, k: 0.235 }), roughness: 0.2, metalness: 0 });
    const plain = new THREE.MeshStandardMaterial({ color: 0xece7db, roughness: 0.2 }), blue = new THREE.MeshStandardMaterial({ color: 0x2f4d8c, roughness: 0.22 }), dark = new THREE.MeshStandardMaterial({ color: 0x1b1712, roughness: 0.9 });
    const add = (geo, m, y = 0) => { const o = new THREE.Mesh(geo, m); o.position.y = y; o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const outline = [[0, 0.004], [0.036, 0.004], [0.0365, 0], [0.041, 0], [0.041, 0], [0.0405, 0.006], [0.046, 0.0105], [0.058, 0.0185], [0.0685, 0.031], [0.0742, 0.0465], [0.075, 0.058], [0.0722, 0.072], [0.0648, 0.0845], [0.053, 0.0935], [0.0425, 0.0978], [0.0405, 0.0995], [0.0405, 0.0995], [0.0385, 0.1005], [0.0365, 0.099], [0.0365, 0.094]];
    add(turned(THREE, outline, 56, 2), glaze).rotation.y = Math.PI / 2;      // (the blossom to the front and the back, the handle and the spout between them)
    add(turned(THREE, [[0.0362, 0.097], [0.0382, 0.1005], [0.039, 0.1022], [0.0385, 0.104], [0.034, 0.1068], [0.024, 0.1105], [0.0125, 0.1128], [0.0075, 0.1134], [0.0062, 0.1152], [0.0068, 0.1178], [0.0112, 0.1205], [0.0128, 0.124], [0.0116, 0.1278], [0.0072, 0.1302], [0, 0.1308]], 44), plain);
    add(new THREE.TorusGeometry(0.0305, 0.0009, 6, 48).rotateX(Math.PI / 2), blue, 0.1085);
    const SP = [[0.058, 0.034, 0], [0.083, 0.046, 0], [0.1, 0.066, 0], [0.112, 0.088, 0], [0.1235, 0.1015, 0]], out = new THREE.Vector3(0.0115, 0.0135, 0).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), out);
    add(sweep(THREE, SP, u => 0.0165 - 0.0098 * Math.pow(u, 0.75) + 0.0011 * Math.max(0, (u - 0.9) / 0.1), 24, 20, 0.92), plain);
    { const mouth = add(new THREE.CircleGeometry(0.0058, 20), dark); mouth.quaternion.copy(q); mouth.position.set(0.1235, 0.1015, 0).addScaledVector(out, 0.0004); }
    { const ring = add(new THREE.TorusGeometry(0.0072, 0.0009, 6, 24), blue); ring.quaternion.copy(q); ring.position.set(0.1235, 0.1015, 0).addScaledVector(out, -0.0035); }
    add(sweep(THREE, [[-0.048, 0.083, 0], [-0.072, 0.0925, 0], [-0.1025, 0.0895, 0], [-0.1135, 0.068, 0], [-0.1045, 0.0455, 0], [-0.085, 0.034, 0], [-0.058, 0.0315, 0]], u => 0.0047 + 0.0016 * Math.pow(Math.abs(u - 0.5) * 2, 3), 40, 14, 1.45), plain);
    return fuse(THREE, g);
  }
  /* a tea cup: 6.4 cm across the lip as the peg was, 5 cm high, thin, on a foot; `tea` how full (0 empty) */
  function mkTeacup(THREE, tea = 0) {
    const g = new THREE.Group(), M = mkTeacup.m || (mkTeacup.m = [new THREE.MeshStandardMaterial({ map: blueWhite(THREE, 512, 512, [[0.79, 7], [0.29, 5]], { y: 0.53, k: 0.145 }), roughness: 0.2 }), new THREE.MeshStandardMaterial({ color: 0x8a4f1c, roughness: 0.12 })]);
    const cup = new THREE.Mesh(turned(THREE, [[0, 0.004], [0.0148, 0.004], [0.0152, 0], [0.0178, 0], [0.0178, 0], [0.0182, 0.0052], [0.0225, 0.0095], [0.0268, 0.0175], [0.0292, 0.0285], [0.0306, 0.0405], [0.0321, 0.0495], [0.0317, 0.0504], [0.0308, 0.0496], [0.0293, 0.0405], [0.0278, 0.0285], [0.0254, 0.0185], [0.0205, 0.0108], [0.012, 0.0078], [0, 0.0072]], 36), M[0]); cup.castShadow = cup.receiveShadow = true; g.add(cup);
    if (tea) { const t = new THREE.Mesh(new THREE.CircleGeometry(0.0262 + 0.0035 * (tea - 0.6), 30), M[1]); t.rotation.x = -Math.PI / 2; t.position.y = 0.0075 + 0.041 * tea; g.add(t); }
    return g;
  }

  /* THE TELEPHONE: red, push-button, the receiver lying along its left. Its plug and its hook are where the scenes put the receiver down; `phone` gets the body, `handset` the
     receiver (its long axis its own z, its cups toward -y, as the hand holds it) */
  function mkTelephone(THREE, phone, handset) {
    const red = new THREE.MeshStandardMaterial({ color: 0x8c2f2a, roughness: 0.32 }), black = new THREE.MeshStandardMaterial({ color: 0x1d1a1a, roughness: 0.5 }), ivory = new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.46 }), seam = new THREE.MeshStandardMaterial({ color: 0x43120f, roughness: 0.7 });
    const put = (to, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
    const pull = (S, w, b, n = 4, c = 10) => new THREE.ExtrudeGeometry(S, { depth: w - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: n, curveSegments: c });
    const slab = (w, d, r) => { const s = new THREE.Shape(), a = w / 2, b = d / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s; };
    const flat = (S, h, b) => pull(S, h, b, 2, 4).rotateX(-Math.PI / 2).translate(0, b, 0);                     // a slab lying on y 0, `h` high
    const body = new THREE.Group(); phone.add(body);
    // the body: its side, drawn once and pulled out to the width, every edge round
    const S = new THREE.Shape(); S.moveTo(-0.112, 0); S.lineTo(-0.1155, 0.018); S.quadraticCurveTo(-0.1185, 0.034, -0.104, 0.0385); S.lineTo(0.03, 0.0575); S.quadraticCurveTo(0.042, 0.0592, 0.054, 0.0592); S.lineTo(0.093, 0.0592); S.quadraticCurveTo(0.112, 0.0592, 0.1135, 0.041); S.lineTo(0.1135, 0); S.closePath();
    put(body, pull(S, 0.205, 0.006).rotateY(-Math.PI / 2).translate(0.1025 - 0.006, 0, 0), red);
    { const rim = new THREE.Shape(); rim.moveTo(-0.1147, 0.0125); rim.lineTo(0.1141, 0.0125); rim.lineTo(0.1141, 0.0137); rim.lineTo(-0.1149, 0.0137); rim.closePath(); put(body, new THREE.ExtrudeGeometry(rim, { depth: 0.2056, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.1028, 0, 0), seam); }
    // the keys on their black plate, on the slope to the player's right
    const pad = new THREE.Group(); pad.position.set(-0.0435, 0.0477, -0.034); pad.rotation.x = -0.1408; body.add(pad);
    put(pad, flat(slab(0.098, 0.128, 0.006), 0.0024, 0.0008), black, 0, -0.0008, 0);
    const key = flat(slab(0.0192, 0.0142, 0.003), 0.0062, 0.0013), keys = new THREE.InstancedMesh(key, ivory, 12), M4 = new THREE.Matrix4(); keys.castShadow = keys.receiveShadow = true; pad.add(keys);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) keys.setMatrixAt(r * 3 + c, M4.makeTranslation((1 - c) * 0.0278, 0.0016, 0.044 - r * 0.0235));
    for (let c = 0; c < 3; c++) put(pad, flat(slab(0.0182, 0.0072, 0.0018), 0.0044, 0.0009), c === 2 ? red : new THREE.MeshStandardMaterial({ color: 0x8d8a82, roughness: 0.5 }), (1 - c) * 0.0278, 0.0016, -0.0522);
    { const c = document.createElement('canvas'); c.width = 384; c.height = 432; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#2b2622';
      '1,2,3,4,5,6,7,8,9,*,0,#'.split(',').forEach((d, i) => { const cx = 64 + (i % 3) * 128, cy = 54 + Math.floor(i / 3) * 108, l = ['', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PRS', 'TUV', 'WXY', '', 'OPER', ''][i]; x.font = 'bold 46px Arial, Helvetica, sans-serif'; x.fillText(d, l ? cx - 14 : cx, cy + (d === '*' ? 9 : 2)); if (l) { x.font = 'bold 15px Arial, Helvetica, sans-serif'; x.fillText(l, cx + 24, cy - 6); } });
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      const n = put(pad, new THREE.PlaneGeometry(0.0834, 0.094), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 0, 0.00785, 0.00875); n.castShadow = false; n.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0))); }
    // the cradle: two wells the receiver lies in, their horns, and the hook it holds down
    for (const z of [-0.082, 0.082]) {
      put(body, turned(THREE, [[0.0335, 0.030], [0.0335, 0.057], [0.0326, 0.0602], [0.0306, 0.0608], [0.0286, 0.0598], [0.0274, 0.057], [0, 0.0566]], 36, 2), red, 0.054, 0, z);
      for (const s of [-1, 1]) { const h = put(body, flat(slab(0.0052, 0.022, 0.0022), 0.014, 0.0016), red, 0.054 + s * 0.0355, 0.0565, z); h.rotation.z = -s * 0.10; }
    }
    for (const s of [-1, 1]) put(body, new THREE.CylinderGeometry(0.0036, 0.0036, 0.012, 12), ivory, 0.054 + s * 0.009, 0.0615, 0.040);
    put(body, flat(slab(0.034, 0.012, 0.003), 0.006, 0.0014), red, 0.054, 0.0575, 0.040);
    // the receiver
    put(handset, sweep(THREE, [[0, -0.003, 0.094], [0, 0.0078, 0.068], [0, 0.0132, 0.032], [0, 0.0145, 0], [0, 0.0132, -0.032], [0, 0.0078, -0.068], [0, -0.003, -0.094]], u => 0.0192 + 0.0068 * Math.pow(Math.abs(u - 0.5) * 2, 2.2), 30, 20, 0.56, new THREE.Vector3(0, 1, 0)), red);
    const holes = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#7d2925'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#120808'; for (const [n, r] of [[1, 0], [7, 19], [13, 38]]) for (let i = 0; i < n; i++) { x.beginPath(); x.arc(64 + Math.cos(i / n * 6.2832) * r, 64 + Math.sin(i / n * 6.2832) * r, 4.4, 0, 7); x.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.42 }); })();
    for (const z of [-0.082, 0.082]) {
      put(handset, turned(THREE, [[0, -0.0272], [0.0235, -0.0272], [0.0235, -0.0272], [0.0276, -0.0262], [0.03, -0.0232], [0.0306, -0.018], [0.03, -0.006], [0.0272, 0.0035], [0.0195, 0.0098], [0, 0.0125]], 36, 2), red, 0, 0, z);
      put(handset, new THREE.TorusGeometry(0.0304, 0.0006, 6, 40).rotateX(Math.PI / 2), seam, 0, -0.0168, z);
      const f = put(handset, new THREE.CircleGeometry(0.0225, 32), holes, 0, -0.0275, z); f.rotation.x = Math.PI / 2;
    }
    put(handset, new THREE.CylinderGeometry(0.0044, 0.0038, 0.016, 12).rotateX(Math.PI / 2), black, 0, -0.008, -0.116);
    put(body, new THREE.CylinderGeometry(0.0046, 0.0046, 0.01, 12).rotateZ(Math.PI / 2), black, 0.1055, 0.017, -0.062);
    fuse(THREE, body); fuse(THREE, handset);
    return { home: new THREE.Vector3(0.054, 0.0880, 0), plug: new THREE.Vector3(0.110, 0.017, -0.062), end: new THREE.Vector3(0, -0.008, -0.124), cordMat: new THREE.MeshStandardMaterial({ color: 0x6b201c, roughness: 0.45 }) };
  }
  /* A COILED CORD, laid along any path: `lay(points, drop)` winds it again. One buffer, written in place */
  function mkCoil(THREE, mat, turns = 44, wire = 0.0017, coil = 0.0056) {
    const n = turns * 9, m = 5, V = (n + 1) * (m + 1), pos = new Float32Array(V * 3), nor = new Float32Array(V * 3), I = [], g = new THREE.BufferGeometry();
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = i * (m + 1) + j; I.push(k, k + 1, k + m + 1, k + 1, k + m + 2, k + m + 1); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setIndex(I);
    const mesh = new THREE.Mesh(g, mat); mesh.castShadow = true; mesh.frustumCulled = false; const a = new THREE.Vector3(), t = new THREE.Vector3(), x = new THREE.Vector3(), y = new THREE.Vector3(), c = new THREE.Vector3(), d = new THREE.Vector3(), p = new THREE.Vector3(), q = new THREE.Vector3();
    mesh.lay = (points) => {
      const path = new THREE.CatmullRomCurve3(points, false, 'centripetal'); path.arcLengthDivisions = 60; path.getTangentAt(0, t); x.set(t.y, -t.x, 0.2).cross(t).normalize();
      for (let i = 0; i <= n; i++) {
        const u = i / n, w = u * turns * Math.PI * 2, e = coil * Math.min(1, u * 14, (1 - u) * 14); path.getPointAt(u, a); path.getTangentAt(u, t); x.addScaledVector(t, -x.dot(t)).normalize(); y.crossVectors(t, x);
        d.copy(x).multiplyScalar(Math.cos(w)).addScaledVector(y, Math.sin(w)); c.copy(a).addScaledVector(d, e);                                     // the wire's own middle, and the way out from the coil's
        p.copy(x).multiplyScalar(-Math.sin(w)).addScaledVector(y, Math.cos(w)).multiplyScalar(e * turns * 6.2832 / Math.max(0.05, path.getLength())).add(t).normalize(); q.crossVectors(p, d).normalize();      // along the wire, and across it
        for (let j = 0; j <= m; j++) { const v = j / m * Math.PI * 2, co = Math.cos(v), si = Math.sin(v), k = (i * (m + 1) + j) * 3; for (let h = 0; h < 3; h++) { const o = d.getComponent(h) * co + q.getComponent(h) * si; nor[k + h] = o; pos[k + h] = c.getComponent(h) + o * wire; } }
      }
      g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; return mesh;
    };
    return mesh;
  }
  /* THE CORD FOLLOWS THE RECEIVER, wherever a scene has put it: on its hook it lies in a loop on the table; hanging, it goes over the table's front edge; in his hand (the hands'
     own scene, whose lens is 52 degrees) it rises to where the receiver is seen. Wound again only when the receiver has moved. Gives the frame's own call. */
  function cordFor(THREE, phone, handset, T, camera, turns) {
    const V = (x, y, z) => new THREE.Vector3(x, y, z), cord = mkCoil(THREE, T.cordMat, turns), end = V(0, 0, 0), last = V(9, 9, 9); phone.add(cord);
    const home = [T.plug, V(0.132, 0.012, -0.070), V(0.152, 0.0085, -0.105), V(0.142, 0.0085, -0.150), V(0.105, 0.0085, -0.168), V(0.068, 0.016, -0.160), V(0.054, 0.052, -0.142), T.end.clone().add(T.home)];
    return () => {
      const here = handset.parent === phone, rest = here && handset.position.distanceToSquared(T.home) < 1e-6;
      if (rest) end.copy(home[7]);
      else if (here) { handset.updateMatrix(); end.copy(T.end).applyMatrix4(handset.matrix); }
      else { handset.updateWorldMatrix(true, false); camera.updateWorldMatrix(true, false); phone.updateWorldMatrix(true, false); end.copy(T.end).applyMatrix4(handset.matrixWorld); end.z *= Math.tan(Math.PI * 26 / 180) / Math.tan(camera.fov * Math.PI / 360); camera.localToWorld(end); phone.worldToLocal(end); }
      if (end.distanceToSquared(last) < 1e-7) return; last.copy(end);
      if (rest) cord.lay(home);
      else if (here) cord.lay([T.plug, V(0.128, 0.012, -0.085), V(0.122, 0.0095, -0.150), V(0.112, 0.006, -0.199), V(0.104, -0.028, -0.214), V(0.1 + (end.x - 0.1) * 0.35, -0.12, -0.226), end]);
      else { const a = V(0.134, 0.02, -0.120), at = (k, d) => a.clone().lerp(end, k).add(V(0, -d, 0)); cord.lay([T.plug, V(0.128, 0.015, -0.080), a, at(0.33, 0.05), at(0.66, 0.045), end]); }
    };
  }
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

export async function make(THREE, kit) {
  const root = new THREE.Group(), fl = new THREE.Mesh(new THREE.PlaneGeometry(9, 6), new THREE.MeshStandardMaterial({ color: 0x7d766b, roughness: 0.7 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; root.add(fl); const wood = woodOf(THREE, 0x5d4023, 0.52), dark = woodOf(THREE, 0x33241a, 0.62, 5), brass = new THREE.MeshStandardMaterial({ color: 0x9a7a3c, roughness: 0.35, metalness: 0.4 });
  const oldW = new THREE.MeshStandardMaterial({ color: 0x5d4023, roughness: 0.7 }), oldD = new THREE.MeshStandardMaterial({ color: 0x33241a, roughness: 0.8 }), B = (w, h, d, x, y, z, m, g = root) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; }, G = (x, z, r = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; root.add(g); return g; };
  // the table and a chair: new at x -2.2, today's at x -3.9
  { const g = G(-2.2, 0); mkTable(THREE, g, wood, dark); const c = G(-2.0, 0.75, Math.PI); mkChair(THREE, c, wood, dark); const c2 = G(-1.15, 0.35, -2.3); mkChair(THREE, c2, wood, dark); const p = mkTeapot(THREE); p.position.set(-2.45, 0.7725, 0.1); p.rotation.y = 0.6; root.add(p); const u = mkTeacup(THREE, 0.7); u.position.set(-2.2, 0.7725, 0.16); root.add(u);
    B(1.5, 0.045, 0.9, -3.95, 0.75, 0, oldW); for (const a of [-1, 1]) for (const b of [-1, 1]) B(0.06, 0.75, 0.06, -3.95 + a * 0.66, 0.375, b * 0.36, oldD); const o = G(-3.75, 0.75, Math.PI); B(0.42, 0.045, 0.42, 0, 0.46, 0, oldW, o); B(0.42, 0.5, 0.04, 0, 0.73, -0.19, oldW, o); for (const a of [-1, 1]) for (const b of [-1, 1]) B(0.04, 0.46, 0.04, a * 0.18, 0.23, b * 0.18, oldD, o); }
  // the television on its console, and today's
  { const glass = new THREE.MeshBasicMaterial({ color: 0x0a0c0e }), g = G(0.6, 0, -Math.PI / 2), t = new THREE.Group(); mkConsole(THREE, g, wood, dark, brass); t.position.set(0.6, 0.42, 0.03); root.add(t); mkTelevision(THREE, t, glass); root.userData.glass = glass;
    B(1.1, 0.42, 0.5, 2.0, 0.21, 0, oldD); B(0.66, 0.52, 0.5, 2.0, 0.68, -0.09, new THREE.MeshStandardMaterial({ color: 0x2b2b30, roughness: 0.55 })); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.40), new THREE.MeshBasicMaterial({ color: 0x0a0c0e })); s.position.set(2.0, 0.69, 0.162); root.add(s); }
  // the rack, the telephone's table, and today's
  { const g = G(3.3, 0, Math.PI); mkRack(THREE, g, wood, dark); B(0.7, 0.34, 0.26, 4.2, 0.17, 0, oldD); const p = G(3.3, -1.4, Math.PI); mkPhoneTable(THREE, p, wood, dark, brass); const ph = new THREE.Group(), hs = new THREE.Group(); ph.position.set(0, 0.7975, 0.02); p.add(ph); ph.add(hs); const T = mkTelephone(THREE, ph, hs); hs.position.copy(T.home); cordFor(THREE, ph, hs, T, new THREE.PerspectiveCamera(72, 1, 0.1, 10), 44)(); }
  return { root, tick: (n) => { root.userData.glass.color.set(n === 'snow' ? 0xb0b0b0 : 0x0a0c0e); }, light: (s) => { s.add(new THREE.HemisphereLight(0xfff4e0, 0x5a5044, 1.3)); const k = new THREE.DirectionalLight(0xfff0d8, 2.4); k.position.set(1.4, 3.4, 3.2); k.castShadow = true; k.shadow.mapSize.set(4096, 4096); Object.assign(k.shadow.camera, { left: -5, right: 5, top: 4, bottom: -4, near: 0.1, far: 12 }); k.shadow.bias = -0.0004; s.add(k); },
    views: { dining: { eye: [-2.7, 1.62, 2.5], at: [-2.85, 0.6, 0.1], fov: 52 }, chair: { eye: [-1.5, 1.35, 1.9], at: [-1.95, 0.62, 0.6], fov: 34 }, tv: { eye: [1.2, 1.25, 2.3], at: [1.25, 0.52, 0], fov: 46 }, tvclose: { eye: [0.95, 1.0, 1.15], at: [0.6, 0.66, 0.05], fov: 42 }, snow: { eye: [0.95, 1.0, 1.15], at: [0.6, 0.66, 0.05], fov: 42 }, rack: { eye: [3.55, 1.0, 1.25], at: [3.6, 0.2, 0], fov: 42 }, rackclose: { eye: [3.1, 0.62, 0.62], at: [3.25, 0.24, 0], fov: 46 }, phonetable: { eye: [3.55, 1.45, -0.15], at: [3.3, 0.55, -1.4], fov: 40 } } };
}
