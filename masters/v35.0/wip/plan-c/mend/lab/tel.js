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

export async function make(THREE, kit) {
  const root = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: 0x5d4023, roughness: 0.7, metalness: 0.03 }); const top = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.035, 0.36), wood); top.position.set(0, -0.0175, -0.02); top.receiveShadow = true; root.add(top);
  const phone = new THREE.Group(), handset = new THREE.Group(); root.add(phone); phone.add(handset); const T = mkTelephone(THREE, phone, handset); handset.position.copy(T.home); const cam = new THREE.PerspectiveCamera(72, 1, 0.1, 10); const tick = cordFor(THREE, phone, handset, T, cam, 44); tick();
  return { root, tick: (n) => { handset.visible = true; if (n === 'hanging' || n === 'under') { handset.position.set(0.10, -0.36, -0.235); handset.rotation.set(Math.PI / 2 - 0.05, 0.05, 0.5); } else { handset.position.copy(T.home); handset.rotation.set(0, 0, 0); } tick(); }, views: { hanging: { eye: [0.35, 0.35, -0.95], at: [0.05, -0.2, -0.12], fov: 50 }, under: { eye: [0.3, -0.05, -0.65], at: [0.1, -0.33, -0.23], fov: 34 } } };
}
