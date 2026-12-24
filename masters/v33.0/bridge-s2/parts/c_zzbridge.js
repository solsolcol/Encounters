    /* ================================================================ THE BRIDGE INTO SEASON 2, ITS PICTURE: "THROUGH THE MIRROR" (masters/v33.0/parts/c_zzbridge.js; its clock, its
       cues and THE SWITCH THAT IS OFF: y_zbridge.js). Chad, 22 Dec 2026 (R121 of docs/V33.0-E5C5-PLAN.md): "I want the player to go straight into season 2 ... Think about a cool way to
       bridge into season 2 that is impressive and exciting with cool effects and sound effects and music." The design: docs/V34.0-S2-BRIDGE.md.
       ONE SHOT, never a cut: his room at first light, nobody in it; three soft knocks from inside the glass, each a ring on it as on water; the glass opens; the lens goes through it, out
       over black water where the season's twenty-five chapters hang in one line, each a pane of glass with that chapter REALLY behind it (its picture and how far each thing in it stood:
       masters/v33.0/bridge/season.py), newest first; the flight climbs and quickens to the first of them all, the fire he read the note by, and through that; then nothing, and far off in the
       dark one small cold light: a telephone. Season 2 begins at "a very low point", so that is where it lands, and nothing of what comes after is shown (v26.0).
       Nothing here runs, loads or is built until the film is asked for: picBridge makes it, end() gives all of it back. */
    /* the panes: each chapter's own numbers, written by season.py from the pictures themselves: [chapter, the nearest thing in its picture and the farthest kept (metres), the tangent of half its
       lens, its middle colour]; in the order the flight meets them, newest first */
    //@@SEASON
    const SEASON55 = [['e5c5', 1.042, 3.13, 0.3804, 0.179, 0.113, 0.082], ['e5c4', 2.506, 80.0, 0.4388, 0.104, 0.089, 0.091], ['e5c3', 1.054, 6.04, 0.494, 0.343, 0.371, 0.424], ['e5c2', 1.08, 3.24, 0.5231, 0.174, 0.146, 0.128], ['e5c1', 0.532, 1.6, 0.2902, 0.467, 0.427, 0.427], ['e4c5', 2.304, 9.39, 0.3562, 0.252, 0.204, 0.266], ['e4c4', 0.713, 2.65, 0.2862, 0.225, 0.183, 0.183], ['e4c3', 0.709, 4.89, 0.3656, 0.411, 0.337, 0.264], ['e4c2', 0.979, 2.94, 0.2547, 0.421, 0.376, 0.352], ['e4c1', 1.391, 4.17, 0.3112, 0.195, 0.23, 0.229], ['e3c5', 0.495, 8.39, 0.4711, 0.223, 0.089, 0.077], ['e3c4', 0.45, 7.22, 0.3031, 0.126, 0.116, 0.118], ['e3c3', 3.019, 24.91, 0.3409, 0.384, 0.264, 0.173], ['e3c2', 0.45, 14.52, 0.6009, 0.257, 0.145, 0.098], ['e3c1', 1.084, 4.39, 0.3443, 0.311, 0.229, 0.166], ['e2c5', 1.114, 16.64, 0.2854, 0.338, 0.296, 0.227], ['e2c4', 0.576, 80.0, 0.3226, 0.138, 0.135, 0.122], ['e2c3', 3.33, 80.0, 0.3264, 0.07, 0.069, 0.064], ['e2c2', 0.45, 5.12, 0.3725, 0.172, 0.187, 0.207], ['e2c1', 1.316, 3.95, 0.3357, 0.354, 0.386, 0.436], ['ch5', 0.476, 23.27, 0.5774, 0.204, 0.155, 0.12], ['ch4', 2.074, 6.22, 0.2971, 0.178, 0.158, 0.152], ['ch3', 2.475, 25.06, 0.2926, 0.316, 0.188, 0.174], ['ch2', 0.9, 3.32, 0.5908, 0.206, 0.162, 0.153], ['ch1', 0.476, 14.72, 0.4157, 0.178, 0.147, 0.155]];
    //@@SEASONEND
    /* a smooth curve through [time, value] points that never overshoots them (Fritsch and Carlson's slopes) */
    function brCurve(K) {
      const n = K.length, x = K.map(k => k[0]), y = K.map(k => k[1]), d = [], m = new Array(n).fill(0);
      for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
      for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
      m[0] = d[0] || 0; m[n - 1] = d[n - 2] || 0;
      return (t) => { if (t <= x[0]) return y[0]; if (t >= x[n - 1]) return y[n - 1]; let i = 0; while (t > x[i + 1]) i++;
        const h = x[i + 1] - x[i], u = (t - x[i]) / h, u2 = u * u, u3 = u2 * u;
        return (2 * u3 - 3 * u2 + 1) * y[i] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * y[i + 1] + (u3 - u2) * h * m[i + 1]; };
    }
    const brSm = (a, b, t) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
    /* THE LENS'S ROAD in the glass's own frame (x to its right, y up, z out of it into the room), all of it a function of the film's clock: how fast it goes, written once, and where it is, that
       speed summed; so nothing about it can jump, and where each pane hangs is where the lens will be when its moment comes */
    function brRoad(T) {
      const F0 = T.first, FN = T.burn, V0 = 1.9, VN = 14.0, kv = Math.log(VN / V0) / (FN - F0);
      const inS = brCurve([[0, 0.05], [2.5, 0.09], [T.k1, 0.13], [T.k3, 0.20], [T.cross - 1.9, 0.44], [T.cross - 0.6, 0.98], [T.cross, 1.28], [T.cross + 0.8, 0.92], [T.cross + 1.9, 0.78], [F0 - 0.5, 1.55], [F0, V0]]);
      const outS = brCurve([[FN, VN], [FN + 0.35, 8.2], [FN + 0.8, 3.2], [FN + 1.4, 1.35], [FN + 2.2, 0.62], [FN + 3.2, 0.30], [FN + 4.4, 0.155], [FN + 6.0, 0.075], [FN + 8.0, 0.045], [T.cut, 0.034], [T.end + 1, 0.02]]);
      const speed = (t) => (t <= F0 ? inS(t) : t < FN ? V0 * Math.exp(kv * (t - F0)) : outS(t));
      const HZ = 120, N = Math.ceil((T.end + 2) * HZ), S = new Float64Array(N + 1); for (let i = 1; i <= N; i++) S[i] = S[i - 1] + (speed((i - 1) / HZ) + speed(i / HZ)) / (2 * HZ);
      const run = (t) => { const q = Math.max(0, Math.min(N - 1e-6, t * HZ)), i = Math.floor(q); return S[i] + (S[i + 1] - S[i]) * (q - i); }, s0 = run(T.cross);
      const Z = (t) => s0 - run(t);
      const X = (t) => 0.66 * (1 - brSm(0.6, T.cross - 1.3, t)) + 0.34 * Math.sin(0.46 * (t - F0) + 0.5) * brSm(T.cross + 0.4, F0 + 1.2, t) * (1 - brSm(FN - 2.6, FN - 0.7, t));
      const Y = (t) => 0.05 * (1 - brSm(0.6, T.cross - 1.3, t)) + 0.12 * brSm(T.cross + 0.2, F0, t) + 0.09 * Math.sin(0.61 * (t - F0)) * brSm(F0, F0 + 2, t) * (1 - brSm(FN - 2.6, FN - 0.7, t)) + 2.7 * brSm(F0 + 5.5, FN - 3.0, t);
      const nar = isNarrow();
      /* (the lens goes on opening INTO the fire; the long lens of the quiet begins in the black after it, where nothing is seen: a cut) */
      const cut = FN + 0.4, lensA = nar ? brCurve([[0, 58], [T.k3, 52], [T.cross, 62], [T.cross + 1.6, 72], [F0, 68], [F0 + 9, 70], [FN - 3, 82], [FN, 96], [FN + 0.6, 100]])
                       : brCurve([[0, 45], [T.k3, 40], [T.cross, 50], [T.cross + 1.6, 58], [F0, 52], [F0 + 9, 55], [FN - 3, 70], [FN, 86], [FN + 0.6, 90]]),
            lensB = nar ? brCurve([[cut, 66], [FN + 2.4, 53], [T.line, 46], [T.line2, 41], [T.digits, 38], [T.cut, 34]]) : brCurve([[cut, 54], [FN + 2.4, 40], [T.line, 33], [T.line2, 28], [T.digits, 25], [T.cut, 20]]), lens = (t) => (t < cut ? lensA(t) : lensB(t));
      const roll = (t) => 0.045 * Math.sin(0.46 * (t - F0) + 1.9) * brSm(F0, F0 + 3, t) * (1 - brSm(FN - 3, FN - 0.8, t)) - 0.27 * brSm(FN - 10.5, FN - 4.2, t) * (1 - brSm(FN - 2.4, FN - 0.3, t));
      return { speed, X, Y, Z, lens, roll, nar, cut };
    }
    /* WHERE EACH PANE HANGS: the first chapters he meets either side of the way, turned to him; from the fifteenth on all round it, a tunnel of them; the last, the first chapter of all, across it */
    function brPanes(T, R) {
      const n = 25, r = 0.94, a0 = (T.burn - T.first) * (1 - r) / (1 - Math.pow(r, n - 1)), out = []; let t = T.first, st = a0;
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1), side = i % 2 ? 1 : -1, tun = brSm(12.5, 17, i), th = i * 2.39996 + 0.7, last = i === n - 1;
        const wx = R.nar ? 0.60 : 1.50, wy = R.nar ? 0.60 : 0.20, tx = R.nar ? 0.86 : 1.75, ty = R.nar ? 1.45 : 1.18;
        const h = last ? (R.nar ? 3.6 : 2.3) : (R.nar ? 0.80 + 0.35 * u : 1.10 + 0.45 * u);
        /* (the last of all is the first night of all: her, as he stands up with the note in his hand; hung so that the way goes into her face, which is a third of the way down her picture) */
        const ox = last ? 0 : (side * wx) * (1 - tun) + Math.cos(th) * tx * tun, oy = last ? -0.14 * h : ((i % 4 < 2 ? 1 : -1) * wy + 0.06) * (1 - tun) + (Math.sin(th) * ty) * tun, d = Math.hypot(ox, oy) || 1;
        out.push({ i, cell: i, lum: 1, t, gap: st, x: R.X(t) + ox, y: R.Y(t) + oy, z: R.Z(t), w: h * 16 / 9, h, ry: last ? 0 : -Math.atan2(ox, 2.1) * (R.nar ? 0.8 : 1.0), rx: last ? 0 : Math.atan2(oy, 3.2) * 0.8, rz: last ? 0 : tun * 0.10 * Math.sin(th * 2.0), ox, oy, d });
        t += st; st *= r; }
      out[n - 1].t = T.burn; out[n - 1].z = R.Z(T.burn);
      /* and from the tenth on, others of the season hung round each of them, more and more, so that the way closes into a tunnel of them */
      const rr = rng(55719), tx = R.nar ? 0.90 : 1.80, ty = R.nar ? 1.45 : 1.22;
      for (let i = 9; i < n - 1; i++) { const p = out[i], m = i < 11 ? 1 : i < 14 ? 2 : i < 18 ? 3 : 4, a0b = Math.atan2(p.oy, p.ox);
        for (let j = 1; j <= m; j++) { const a = a0b + j * 6.28318 / (m + 1) + (rr() - 0.5) * 0.55, k = 1.06 + 0.34 * rr(), ox = Math.cos(a) * tx * k, oy = Math.sin(a) * ty * k, h = p.h * (0.62 + 0.34 * rr());
          out.push({ i, cell: (i + 7 * j + 4) % 24, lum: 0.62, t: p.t, gap: p.gap, x: R.X(p.t) + ox, y: R.Y(p.t) + oy, z: p.z + (rr() - 0.5) * 1.6, w: h * 16 / 9, h, ry: -Math.atan2(ox, 2.1) * (R.nar ? 0.8 : 1.0), rx: Math.atan2(oy, 3.2) * 0.8, rz: 0.14 * (rr() - 0.5), ox, oy, d: 1, extra: true }); } }
      return out;
    }
    const BRNOISE = 'float bh(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }\n'
      + 'float bn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(bh(i), bh(i + vec2(1.0, 0.0)), f.x), mix(bh(i + vec2(0.0, 1.0)), bh(i + vec2(1.0, 1.0)), f.x), f.y); }\n';
    /* rings on the glass: each { where it was struck (metres from the glass's middle), how long ago, how hard }; the slope of the surface at a point */
    const BRRING = 'uniform vec4 uRing[4];\nvec2 brRings(vec2 p) { vec2 g = vec2(0.0); for (int i = 0; i < 4; i++) { vec4 R = uRing[i]; if (R.w <= 0.0 || R.z < 0.0) continue; vec2 d = p - R.xy; float r = length(d), f = R.z * 0.46, x = (r - f) / (0.05 + 0.05 * R.z);\n'
      + '  float a = R.w * exp(-x * x) * exp(-R.z * 0.85) * cos((r - f) * 62.0) / (0.55 + r * 1.6); g += d / max(r, 0.004) * a * smoothstep(0.0, 0.03, r); } return g; }\n';

    function brMake(T) {
      const V3 = THREE.Vector3, R = brRoad(T), PN = brPanes(T, R), GL = WORLD.ROOMS.r914.mirror.glass, GU = WORLD.ROOMS.r914.mirror.u, mine = [], keep = (o) => { mine.push(o); return o; };
      const gw = (GL.geometry.parameters && GL.geometry.parameters.width) || 0.86, gh = (GL.geometry.parameters && GL.geometry.parameters.height) || 1.02;
      GL.updateWorldMatrix(true, false); const G = GL.matrixWorld.clone();
      const SC = new THREE.Scene(), cam2 = new THREE.PerspectiveCamera(50, 1, 0.05, 190); SC.background = new THREE.Color(0x010204);
      const rt = keep(new THREE.WebGLRenderTarget(16, 16, { samples: R.nar ? 2 : 4, type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }));
      const U = { uT: { value: 0 }, uEye: { value: new V3() }, uWater: { value: -1.35 }, uOn: { value: 0 }, tAt: { value: null }, uHave: { value: 0 }, uStreak: { value: 0 }, uDust: { value: 0 }, uEmber: { value: 0 }, uWarp: { value: 0 },
                  uPhone: { value: 0 }, uLit: { value: 0 }, uSoft: { value: 1 }, uSwell: { value: 0 }, uSteps: { value: R.nar ? 18 : 28 } };
      /* (the season's pictures: one file, every chapter's picture and under them how far each thing in it stood. Its name put together here, not written as one word, so the build does not
         ask for it to be declared while the bridge is off; switched on, it is declared like any other: y_zbridge.js) */
      const KEY = ['w55', 'season'].join('');
      let alive2 = true; if (have(KEY)) loadImageTexture(KEY, 'image/webp').then(t => { if (!t || !alive2) { if (t) t.dispose(); return; } mine.push(t); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
        t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; U.tAt.value = t; U.uHave.value = 1; }).catch(() => {});

      /* ---- THE PANES: a slab of clear glass each, 16 mm thick, bright along its cut edges; behind its face the chapter, found by following the eye's ray into the picture's own depth, so what
         was near in it slides over what was far as the lens goes by, as through a window. `uFlip`: the same line hanging upside down under the water, plainer */
      const pane = (flip) => {
        const g = keep(new THREE.InstancedBufferGeometry()), P = [], Fa = [];
        const quad2 = (a, b, c, d, f) => { for (const p of [a, b, c, a, c, d]) { P.push(p[0], p[1], p[2]); Fa.push(f); } };
        const e = 0.5; quad2([-e, -e, 0], [e, -e, 0], [e, e, 0], [-e, e, 0], 0); quad2([e, -e, -1], [-e, -e, -1], [-e, e, -1], [e, e, -1], 2);
        quad2([-e, e, 0], [e, e, 0], [e, e, -1], [-e, e, -1], 1); quad2([-e, -e, -1], [e, -e, -1], [e, -e, 0], [-e, -e, 0], 1); quad2([e, -e, 0], [e, -e, -1], [e, e, -1], [e, e, 0], 1); quad2([-e, -e, -1], [-e, -e, 0], [-e, e, 0], [-e, e, -1], 1);
        g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aF', new THREE.Float32BufferAttribute(Fa, 1));
        const n = PN.length, A = new Float32Array(n * 4), Bz = new Float32Array(n * 4), C = new Float32Array(n * 4), D = new Float32Array(n * 4);
        PN.forEach((p, i) => { const S = SEASON55[p.cell] || ['', 1.2, 60, 0.55, 0.3, 0.3, 0.32]; A.set([p.x, p.y, p.z, p.cell], i * 4); Bz.set([p.ry, p.rx, p.rz, S[3]], i * 4); C.set([p.w, p.h, S[1], S[2]], i * 4); D.set([S[4], S[5], S[6], p.lum], i * 4); });
        g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(Bz, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(C, 4)); g.setAttribute('iD', new THREE.InstancedBufferAttribute(D, 4));
        const m = keep(new THREE.ShaderMaterial({ uniforms: Object.assign({}, U, { uFlip: { value: flip ? 1 : 0 } }), side: THREE.DoubleSide, fog: false, toneMapped: false, transparent: flip, depthWrite: true,
          vertexShader: ['attribute float aF; attribute vec4 iA, iB, iC, iD; uniform vec3 uEye; uniform float uFlip, uWater, uT; varying vec3 vP, vE, vW; varying float vF, vI, vTan, vD; varying vec4 vC, vAv;',
            'mat3 ry(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); } mat3 rx(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); } mat3 rz(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }',
            'void main() { vec3 p = vec3(position.xy * iC.xy, position.z * 0.016); float sw = sin(uT * 0.55 + iA.w * 1.7 + iA.x) * 0.012 * step(iA.w, 23.5); mat3 M = ry(iB.x + sw) * rx(iB.y) * rz(iB.z + sw * 0.6); vec3 w = iA.xyz + M * p;',
            '  vec3 e = uEye; if (uFlip > 0.5) e.y = 2.0 * uWater - e.y; vE = transpose(M) * (e - iA.xyz); vP = p; vF = aF; vI = iA.w; vTan = iB.w; vC = iC; vAv = iD; vD = distance(e, iA.xyz);',
            '  if (uFlip > 0.5) w.y = 2.0 * uWater - w.y; vW = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); if ((aF > 1.5 && vE.z > 0.0) || (aF < 0.5 && vE.z <= 0.0)) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }'].join('\n'),
          fragmentShader: ['uniform sampler2D tAt; uniform float uHave, uT, uFlip, uWater, uSteps; varying vec3 vP, vE, vW; varying float vF, vI, vTan, vD; varying vec4 vC, vAv;', BRNOISE,
            'const vec2 AT = vec2(2560.0, 2160.0);',
            'vec2 cellOf(float v) { float i = floor(v + 0.5), r = floor(i / 5.0 + 0.001); return vec2(i - 5.0 * r, r); }',
            'float depthAt(vec2 uv, vec2 c) { vec2 q = clamp(uv, 0.004, 0.996); return textureLod(tAt, (vec2(c.x * 256.0, 1440.0 + c.y * 144.0) + vec2(q.x, 1.0 - q.y) * vec2(256.0, 144.0)) / AT, 0.0).g; }',
            'vec3 colAt(vec2 uv, vec2 c, float lod) { float m = 0.6 * exp2(lod); vec2 q = clamp(uv * vec2(512.0, 288.0), vec2(m), vec2(512.0, 288.0) - m); return textureLod(tAt, (c * vec2(512.0, 288.0) + vec2(q.x, 288.0 - q.y)) / AT, lod).rgb; }',
            'vec3 behAt(vec2 uv, vec2 c, float lod) { lod = max(lod - 1.0, 0.0); float m = 0.6 * exp2(lod); vec2 q = clamp(uv * vec2(256.0, 144.0), vec2(m), vec2(256.0, 144.0) - m); return textureLod(tAt, (vec2(1280.0 + c.x * 256.0, 1440.0 + c.y * 144.0) + vec2(q.x, 144.0 - q.y)) / AT, lod).rgb; }',
            'void main() { float fogk = exp(-vD * vD / 2300.0), wake = mix(0.30, 1.0, smoothstep(30.0, 6.0, vD)); vec2 half2 = 0.5 * vC.xy, ed = half2 - abs(vP.xy); float eb = min(ed.x, ed.y);',
            '  vec3 av = vAv.rgb;',
            '  if (vF > 1.5 || (vF < 0.5 && vE.z < 0.0)) { gl_FragColor = vec4(av * 0.05 * fogk, 1.0); return; }',
            '  if (vF > 0.5) { gl_FragColor = vec4((vec3(0.30, 0.42, 0.46) * 0.55 + av * 0.9) * fogk * wake * (uFlip > 0.5 ? 0.35 : 1.0), 1.0); return; }',
            '  float D0 = 0.5 * vC.y / vTan; vec3 d = vP - vE; vec2 s0 = vP.xy / D0, ds = d.xy / max(-d.z, 0.03) - s0; ds *= mix(0.16, 0.50, smoothstep(1.0, 4.6, vD)) * (abs(vI - 3.0) < 0.5 ? 0.40 : 1.0) / (1.0 + 0.75 * length(ds)); vec2 sl = s0 + ds; float bev = 1.0 - smoothstep(0.0, 0.032, eb);',
            '  vec2 bn2 = ed.x < ed.y ? vec2(sign(vP.x), 0.0) : vec2(0.0, sign(vP.y)); sl += bn2 * bev * -0.35;',
            '  vec2 uv = vP.xy / vC.xy + 0.5; vec3 col = av;',
            '  if (uHave > 0.5) { vec2 c = cellOf(vI), fr = vec2(16.0 / 9.0, 1.0) * vTan * 2.0; float zn = vC.z, zf = vC.w, s = D0 / zn, iN = 1.0 / zn, iF = 1.0 / zf;',
            '    vec2 dx = dFdx(uv) * vec2(512.0, 288.0), dy = dFdy(uv) * vec2(512.0, 288.0); float lod = clamp(0.5 * log2(max(dot(dx, dx), dot(dy, dy))), 0.0, 3.6);',
            /* (how far the depth is pushed: half of what it really is, a sixth at arm's length, where what the picture never saw would open wide; less again in the cafe's, sheet cell 3, whose chairs stand in front of everything, thin as rods) */
            /* THE PICTURE HAS DEPTH: the ray from the eye goes into it in even steps of 1 / metres (its place in the picture is then a straight line: U0 + U1 * ip) until it is behind what the picture
               shows there; the crossing is then halved out exactly. Where the picture's depth JUMPS at that crossing (more than the surface before it was already rising: a floor rises too) it is a thing's edge and no surface: the ray has gone behind the thing, and comes out on what
               stands past it. What the picture never saw (the background right behind a thing) is on the sheet too, painted in from what stands beside it (tools: season.py behind()): never the thing's own edge drawn out
               into streaks or copies */
            '    vec2 hit = uv; bool unseen = false; if (uFlip < 0.5) { int NS = vD > 9.0 ? 12 : int(uSteps); vec2 U0 = sl / fr + 0.5, U1 = (vP.xy - sl * D0) / (s * fr); float R = iN - iF, dS = R / float(NS), a = iN, dE = iF;',
            '      vec2 sd = -U1 * dS, e = sd * (1.5 / max(length(sd * vec2(256.0, 144.0)), 0.001)); bool back = false, got = false;',
            '      for (int k = 0; k < 28; k++) { if (k >= NS) break; float ip = iN - dS * (float(k) + 1.0), g = iF + R * depthAt(U0 + U1 * ip, c) - ip;',
            '        if (back) { if (g < 0.0) back = false; else if (ip <= dE) break; }',
            '        else if (g >= 0.0) { float b = ip; for (int q = 0; q < 5; q++) { float m = 0.5 * (a + b); if (iF + R * depthAt(U0 + U1 * m, c) >= m) b = m; else a = m; } vec2 ub = U0 + U1 * b;',
            '          float d1 = depthAt(ub - e, c); if (depthAt(ub + e, c) - d1 - max(d1 - depthAt(ub - 3.0 * e, c), 0.0) < 0.085) { hit = ub; got = true; break; } back = true; dE = iF + R * depthAt(ub - 1.6 * e, c); }',
            '        a = ip; }',
            '      if (!got) { hit = U0 + U1 * (back ? dE : iF); unseen = back && iF + R * depthAt(hit, c) > dE + 0.07 * R; } }',
            '    else hit += vec2(sin(vW.y * 11.0 + vW.x * 4.0 + uT * 1.9), 0.0) * 0.010;',
            '    float o = max(abs(hit.x - 0.5), abs(hit.y - 0.5)); col = (unseen ? behAt(hit, c, lod) : colAt(hit, c, lod)) * (1.0 - 0.85 * smoothstep(0.5, 0.66, o));',
            '    float fl = 0.94 + 0.09 * bn(vec2(uT * 2.3, vI * 7.7)) - 0.03; if (vI > 23.5) fl = 0.86 + 0.34 * bn(vec2(uT * 7.0, 3.3)); col *= fl * 1.18 * vAv.a; }',
            '  float cth = clamp(normalize(-d).z, 0.0, 1.0), fr2 = pow(1.0 - cth, 4.0);',
            '  float st = abs(fract((vP.x + vP.y * 0.55 - vE.x * 0.42) * 0.36 + 0.13) - 0.5); col += vec3(0.62, 0.74, 0.86) * (0.030 * smoothstep(0.10, 0.0, st) + 0.16 * fr2);',
            '  col += (vec3(0.66, 0.80, 0.90) * 0.55 + av * 1.2) * (1.0 - smoothstep(0.0, 0.007, eb)) * 0.9 + vec3(0.5, 0.62, 0.7) * bev * 0.035;',
            '  col *= wake * fogk; if (uFlip > 0.5) { float dp = uWater - vW.y; col *= 0.80 * exp(-dp * 0.13); gl_FragColor = vec4(col, 1.0); } else gl_FragColor = vec4(col, 1.0); }'].join('\n') }));
        const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = flip ? 0 : 3; SC.add(q); return q; };
      pane(true); pane(false);
      /* ---- each pane's light in the air behind it */
      { const g = keep(new THREE.InstancedBufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
        const n = PN.length, A = new Float32Array(n * 4), C = new Float32Array(n * 4); PN.forEach((p, i) => { const S = SEASON55[p.cell] || ['', 1.2, 60, 0.55, 0.3, 0.3, 0.32]; A.set([p.x, p.y, p.z - 0.22, p.h], i * 4); C.set([S[4] * p.lum, S[5] * p.lum, S[6] * p.lum, p.w], i * 4); });
        g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(C, 4));
        for (const flip of [1, 0]) { const m = keep(new THREE.ShaderMaterial({ uniforms: Object.assign({}, U, { uFlip: { value: flip } }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
          vertexShader: 'attribute vec4 iA, iC; uniform vec3 uEye; uniform float uFlip, uWater; varying vec2 vQ; varying vec3 vC; void main() { vQ = position.xy * 2.0; float d = distance(uEye, iA.xyz); vC = iC.rgb * exp(-d * d / 2300.0) * mix(0.35, 1.0, smoothstep(30.0, 6.0, d)) * mix(1.0, 0.7, uFlip); vec3 c = iA.xyz; if (uFlip > 0.5) c.y = 2.0 * uWater - c.y; vec4 v = viewMatrix * vec4(c, 1.0); vC *= smoothstep(0.35, 3.2, -v.z); v.xy += position.xy * vec2(iC.a, iA.w) * vec2(2.3, 2.7 + 1.6 * uFlip); gl_Position = projectionMatrix * v; }',
          fragmentShader: 'varying vec2 vQ; varying vec3 vC; void main() { float r = length(vQ), a = pow(max(0.0, 1.0 - r), 2.2); gl_FragColor = vec4(vC * a * 0.36, 1.0); }' }));
          const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = flip ? 0.5 : 2; SC.add(q); } }
      /* ---- THE FIRST FIRE OF ALL, a long way off, from the moment the glass opens: one warm star low over the water where the way goes, and its road of light on the water */
      { const g = keep(new THREE.PlaneGeometry(1, 1)), L = PN[24];
        for (const flip of [1, 0]) { const m = keep(new THREE.ShaderMaterial({ uniforms: Object.assign({}, U, { uFlip: { value: flip }, uAt: { value: new V3(L.x, R.Y(T.burn), L.z - 0.5) } }), transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
          vertexShader: 'uniform vec3 uEye, uAt; uniform float uFlip, uWater; varying vec2 vQ; varying float vD; void main() { vQ = position.xy * 2.0; vD = distance(uEye, uAt); vec3 c = uAt; if (uFlip > 0.5) c.y = 2.0 * uWater - c.y; vec4 v = viewMatrix * vec4(c, 1.0); float s = 3.2 + vD * 0.085; v.xy += position.xy * s * mix(vec2(1.0), vec2(0.55, 2.6), uFlip); gl_Position = projectionMatrix * v; }',
          fragmentShader: ['uniform float uT, uFlip; varying vec2 vQ; varying float vD;', BRNOISE, 'void main() { float r = length(vQ), f = 0.82 + 0.36 * bn(vec2(uT * 6.0, 1.7)); float core = exp(-r * r * mix(26.0, 60.0, smoothstep(10.0, 90.0, vD))), halo = pow(max(0.0, 1.0 - r), 2.6); vec3 c = vec3(1.0, 0.48, 0.16) * halo * 0.30 + vec3(1.0, 0.76, 0.42) * core * 1.15; gl_FragColor = vec4(c * f * mix(1.0, 0.55, uFlip) * smoothstep(1.5, 9.0, vD), 1.0); }'].join('\n') }));
          const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = flip ? 0.6 : 2.5; SC.add(q); } }
      /* ---- THE MIRROR'S BROKEN PIECES: what fell from it that night, hung in the dark all along the way, turning; each still holds a scrap of one of the pictures and flashes as it turns */
      { const V = [], K = []; for (let i = 0; i < 5; i++) { const a = i / 5, b = (i + 1) / 5; V.push(0, 0, 0, Math.cos(a * 6.28318), Math.sin(a * 6.28318), 0, Math.cos(b * 6.28318), Math.sin(b * 6.28318), 0); K.push(-1, i, (i + 1) % 5); }
        const g = keep(new THREE.InstancedBufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(K, 1));
        const n = 700, A = new Float32Array(n * 4), Q = new Float32Array(n * 4), rr = rng(55737); for (let i = 0; i < n; i++) { const t = T.cross - 0.2 + (T.burn - T.cross - 0.1) * Math.pow(rr(), 0.86), a = rr() * 6.28318, rad = 0.62 + 2.9 * Math.pow(rr(), 1.4), y = R.Y(t) + Math.sin(a) * rad * (R.nar ? 1.0 : 0.62);
          A.set([R.X(t) + Math.cos(a) * rad * (R.nar ? 0.7 : 1.05), Math.max(-1.25, y), R.Z(t), 0.018 + 0.105 * Math.pow(rr(), 2.4)], i * 4); Q.set([Math.floor(rr() * 25), rr(), rr(), rr()], i * 4); }
        g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iR', new THREE.InstancedBufferAttribute(Q, 4)); g.instanceCount = n;
        const m = keep(new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, fog: false, toneMapped: false,
          vertexShader: ['attribute float aK; attribute vec4 iA, iR; uniform vec3 uEye; uniform float uT; varying vec2 vU; varying vec3 vL; varying float vI, vK, vD;',
            'float hh(float x) { return fract(sin(x * 91.73) * 43758.5453); }', 'void main() { float r = aK < 0.0 ? 0.0 : 0.45 + 0.75 * hh(iR.w * 13.1 + aK * 3.7); vec3 p = vec3(position.xy * vec2(1.0, 0.62) * r, 0.0) * iA.w; vK = aK < 0.0 ? 0.0 : 1.0; vU = clamp(vec2(0.18 + 0.64 * iR.y, 0.18 + 0.64 * iR.z) + p.xy * vec2(0.9, 1.6), 0.02, 0.98); vI = iR.x;',
            '  float a = iR.w * 40.0 + uT * (0.22 + iR.y * 0.75), b = iR.z * 30.0 + uT * (0.18 + iR.w * 0.6), ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b); p = vec3(p.x, p.y * cb, p.y * sb); p = vec3(p.x * ca + p.z * sa, p.y, -p.x * sa + p.z * ca); vec3 n = vec3(cb == 0.0 ? 0.0 : -sb * 0.0 + sa * cb, -sb, ca * cb);',
            '  vec3 w = iA.xyz + p + vec3(0.0, 0.03 * sin(uT * 0.7 + iR.w * 20.0), 0.0), v = normalize(uEye - w); vD = distance(uEye, w); float f = abs(dot(n, v)); vec3 h = reflect(-v, n); float g1 = pow(max(dot(h, normalize(vec3(0.25, 0.35, -0.9))), 0.0), 40.0), g2 = pow(max(dot(h, normalize(vec3(-0.6, 0.2, 0.77))), 0.0), 60.0);',
            '  vL = vec3(0.30 + 0.70 * f, g1 + g2, 0.0); vL *= exp(-vD * vD / 900.0) * smoothstep(0.22, 0.55, vD); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }'].join('\n'),
          fragmentShader: ['uniform sampler2D tAt; uniform float uHave; varying vec2 vU; varying vec3 vL; varying float vI, vK, vD;', 'void main() { vec3 c = vec3(0.10, 0.13, 0.16); if (uHave > 0.5) { vec2 ce = vec2(mod(vI + 0.01, 5.0), floor((vI + 0.01) / 5.0)); ce.x = floor(ce.x); c = textureLod(tAt, (ce * vec2(512.0, 288.0) + vec2(vU.x * 512.0, (1.0 - vU.y) * 288.0)) / vec2(2560.0, 2160.0), 1.5).rgb; }',
            '  c = c * vL.x * 0.95 + vec3(0.70, 0.84, 1.0) * vL.y * 1.5; c += vec3(0.45, 0.60, 0.70) * smoothstep(0.90, 0.99, vK) * vL.x * 0.45; gl_FragColor = vec4(c, 1.0); }'].join('\n') }));
        const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = 4; SC.add(q); }
      /* ---- THE BLACK WATER: what hangs over it seen in it, more the lower one looks along it; a breath of light where it meets the dark */
      { const g = keep(new THREE.PlaneGeometry(260, 360)); g.rotateX(-Math.PI / 2); const m = keep(new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, fog: false, toneMapped: false,
          vertexShader: 'varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
          fragmentShader: ['uniform vec3 uEye; uniform float uT; varying vec3 vW;', BRNOISE, 'void main() { vec3 v = uEye - vW; float L = length(v), ct = clamp(v.y / L, 0.0, 1.0);',
            '  float rp = bn(vW.xz * vec2(2.2, 0.9) + vec2(uT * 0.35, uT * 0.12)) + 0.5 * bn(vW.xz * vec2(6.0, 2.4) - vec2(uT * 0.5, 0.0)) - 0.75; ct = clamp(ct + rp * 0.05, 0.0, 1.0);',
            '  float re = 0.34 + 0.66 * pow(1.0 - ct, 2.2); float far = exp(-L * L / 3200.0); vec3 c = vec3(0.0035, 0.0065, 0.011) + vec3(0.010, 0.018, 0.030) * pow(1.0 - ct, 8.0) * (0.6 + 0.5 * rp);',
            '  gl_FragColor = vec4(c * (0.35 + 0.65 * far), 1.0 - re * 0.96 * (0.25 + 0.75 * far)); }'].join('\n') }));
        const q = new THREE.Mesh(g, m); q.position.set(0, -1.35, -120); q.renderOrder = 1; q.frustumCulled = false; SC.add(q); U.uWater.value = -1.35; mine.water = q; }
      { const g = keep(new THREE.PlaneGeometry(900, 330)), m = keep(new THREE.ShaderMaterial({ uniforms: U, depthWrite: false, fog: false, toneMapped: false, vertexShader: 'varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'uniform float uPhone; varying vec2 vQ; void main() { float y = vQ.y; vec3 c = vec3(0.020, 0.034, 0.055) * exp(-abs(y) / 5.5) + vec3(0.006, 0.010, 0.018) * exp(-abs(y) / 22.0); gl_FragColor = vec4(c * (1.0 - uPhone) * exp(-vQ.x * vQ.x / 20000.0), 1.0); }' }));
        const q = new THREE.Mesh(g, m); q.renderOrder = -1; q.frustumCulled = false; SC.add(q); mine.sky = q; }
      /* ---- THE DUST: motes round the lens, each drawn as the line it makes while the lens goes by it (a point when it stands, a streak when it flies); and the same thing as the last fire's embers */
      const fly = (n, box, vert, col, size0) => { const size = size0.toFixed(2); const g = keep(new THREE.InstancedBufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
        const rr = rng(55700 + n), A = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) A[i] = rr(); g.setAttribute('iR', new THREE.InstancedBufferAttribute(A, 4)); g.instanceCount = n;
        const m = keep(new THREE.ShaderMaterial({ uniforms: Object.assign({}, U, { uBox: { value: new V3(...box) }, uPx: { value: new THREE.Vector2(1, 1) }, uC: { value: new THREE.Color(...col) } }), side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
          vertexShader: ['attribute vec4 iR; uniform vec3 uEye, uBox; uniform float uT, uStreak, uDust, uEmber; uniform vec2 uPx; varying vec2 vQ; varying float vA;', 'void main() { vec3 p; float a = 1.0, L = uStreak;', vert,
            '  vec4 A = projectionMatrix * viewMatrix * vec4(p, 1.0), B = projectionMatrix * viewMatrix * vec4(p + vec3(0.0, 0.0, L), 1.0); if (A.w < 0.05 || B.w < 0.02 || a <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }',
            '  vec2 a2 = A.xy / A.w * uPx, b2 = B.xy / B.w * uPx, dr = b2 - a2; float ln = length(dr); dr = ln > 0.5 ? dr / ln : vec2(0.0, 1.0); vec2 nr = vec2(-dr.y, dr.x); float s = clamp(' + size + ' / A.w, 0.8, 26.0) * uPx.y / 720.0;',
            '  vec2 q = mix(a2, b2, position.y) + nr * position.x * s + dr * (position.y * 2.0 - 1.0) * s; vQ = vec2(position.x, position.y * 2.0 - 1.0); vA = a * clamp(6.0 * s / (6.0 * s + ln), 0.12, 1.0) * smoothstep(0.15, 0.9, A.w);',
            '  gl_Position = vec4(q / uPx * A.w, A.z, A.w); }'].join('\n'),
          fragmentShader: 'uniform vec3 uC; varying vec2 vQ; varying float vA; void main() { float r = length(vec2(vQ.x, max(0.0, abs(vQ.y) - 0.0) * 0.9)); float k = pow(max(0.0, 1.0 - r), 1.6); gl_FragColor = vec4(uC * k * vA, 1.0); }' }));
        const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = 6; SC.add(q); return m; };
      const dustM = fly(620, [7, 5, 22], '  vec3 q0 = iR.xyz * uBox + vec3(sin(uT * 0.21 + iR.w * 40.0), sin(uT * 0.17 + iR.x * 50.0), 0.0) * 0.12; vec3 o = uEye + vec3(0.0, 0.0, -uBox.z * 0.5 + 1.2); p = o + mod(q0 - o, uBox) - 0.5 * uBox; if (p.y < -1.3) a = 0.0; a *= uDust * (0.35 + 0.65 * iR.w);', [0.62, 0.74, 0.90], 4.2);
      const zB = R.Z(T.burn), xB = R.X(T.burn), yB = R.Y(T.burn);
      const embM = fly(90, [1, 1, 1], '  float age = uEmber * (0.55 + 0.9 * iR.w); p = vec3(' + xB.toFixed(3) + ', ' + yB.toFixed(3) + ', ' + zB.toFixed(3) + ') + vec3((iR.x - 0.5) * 3.4 + 0.35 * sin(age * 2.2 + iR.w * 30.0), (iR.y - 0.5) * 2.2 + 0.42 * age + 0.2 * sin(age * 3.1 + iR.x * 20.0), -5.2 - iR.z * 9.0); a = step(0.001, uEmber) * smoothstep(5.4, 0.8, age) * (0.62 + 0.38 * sin(age * 9.0 + iR.y * 40.0)); L = uStreak * 0.7;', [1.9, 0.62, 0.18], 7.0);

      /* ---- THE TELEPHONE at the end of it all, lying on a dark varnished table, its screen up: first seen low and out of focus, soft round lights and nothing more; then the lens rises over it and finds
         it, and it is his phone, its dial screen open on MY MOBILE NUMBER and eight digits hidden behind eight dots. (R173, Chad, 24 Dec 2026: "i am not sure whats on the phone at the ending shot?": until
         then it stayed out of focus to the end and nobody could have known.) As he says "my mobile number" the dots give way one by one, each to a digit that is never still: his old number turning into another,
         which is the case itself. No number can ever be read: every digit turns, each at its own pace, and the first never shows a figure a number here begins with (3, 6, 8, 9). A key glows as each of the
         eight comes on: somebody is pressing them, and nobody is there */
      const SCRW = 0.0676, SCRH = 0.1456, NUMY = -0.0452, NUMP = 0.0069, NUMG = 0.0040, NUMH = 0.0108, KEYX = 0.0205, KEYY = -0.0225, KEYD = 0.0163;
      const paint = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; f(x, w, h); const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 8; return t; };
      const FACEF = (w, px) => w + ' ' + px.toFixed(1) + 'px -apple-system, "SF Pro Display", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
      U.tScr = { value: paint(640, 1380, (x, w, h) => { const k = w / SCRW, X = (m) => w / 2 + m * k, Y = (m) => h / 2 + m * k, disc = (mx, my, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(X(mx), Y(my), r * k, 0, 6.2832); x.fill(); };
        const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0d1a33'); g.addColorStop(0.45, '#0a1326'); g.addColorStop(1, '#070c18'); x.fillStyle = g; x.fillRect(0, 0, w, h);
        x.fillStyle = '#c9d6ec'; x.font = FACEF(600, 0.0027 * k); x.textAlign = 'left'; x.fillText('22:48', X(-0.0292), Y(-0.0689)); x.textAlign = 'center';
        x.strokeStyle = '#c9d6ec'; x.lineWidth = 0.00022 * k; x.strokeRect(X(0.0248), Y(-0.0702), 0.0045 * k, 0.0023 * k); x.fillRect(X(0.0252), Y(-0.0698), 0.0026 * k, 0.0015 * k); x.fillRect(X(0.0295), Y(-0.0694), 0.0004 * k, 0.0007 * k);
        x.fillStyle = '#a9bee0'; x.font = FACEF(600, 0.0049 * k); x.fillText('My mobile number', X(0), Y(-0.0572));
        x.fillStyle = 'rgba(150,180,230,0.20)'; x.fillRect(X(-0.0275), Y(-0.0357), 0.055 * k, 0.00016 * k);
        const L = ['', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ']; for (let i = 0; i < 12; i++) { const mx = KEYX * (i % 3 - 1), my = KEYY + KEYD * Math.floor(i / 3), ch = i < 9 ? String(i + 1) : i === 9 ? '*' : i === 10 ? '0' : '#', sub = i < 9 ? L[i] : i === 10 ? '+' : '';
          disc(mx, my, 0.0070, 'rgba(132,164,220,0.15)'); x.fillStyle = '#e8effb'; x.font = FACEF(500, (ch === '*' ? 0.0098 : 0.0068) * k); x.fillText(ch, X(mx), Y(my + (ch === '*' ? 0.0021 : sub ? -0.0010 : 0.0003))); if (sub) { x.fillStyle = '#94a9cc'; x.font = FACEF(600, 0.0018 * k); x.fillText(sub, X(mx), Y(my + 0.0036)); } }
        const cy = KEYY + KEYD * 4 + 0.0018; disc(0, cy, 0.0076, '#1fae55'); x.save(); x.translate(X(0), Y(cy)); x.rotate(-2.36); x.strokeStyle = '#f2fff6'; x.lineCap = 'round'; x.lineWidth = 0.0013 * k; x.beginPath(); x.arc(0, -0.0024 * k, 0.0042 * k, 0.22 * Math.PI, 0.78 * Math.PI); x.stroke(); x.lineWidth = 0.0024 * k; for (const a of [0.20, 0.80]) { const q = a * Math.PI, px = Math.cos(q) * 0.0042 * k, py = -0.0024 * k + Math.sin(q) * 0.0042 * k; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (a < 0.5 ? -0.0004 : 0.0004) * k, py - 0.0007 * k); x.stroke(); } x.restore(); }) };
      /* (the digits themselves, two reels of ten: every figure; and the first place's, without 3, 6, 8 and 9) */
      U.tDig = { value: paint(256, 1280, (x, w) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, 1280); x.fillStyle = '#fff'; x.font = FACEF(600, 118); for (const [c, S] of [[0, '0123456789'], [1, '0124570152']]) for (let i = 0; i < 10; i++) x.fillText(S[i], 64 + 128 * c, 1280 - 128 * i - 60); }) }; U.tDig.value.wrapT = THREE.RepeatWrapping; U.uRoll = { value: 0 }; U.uTurn = { value: 0 };
      const PH = { z: R.Z(T.cut) - 0.262, x: R.X(T.cut), y: R.Y(T.cut) - 0.152 };
      { const tg = keep(new THREE.PlaneGeometry(3.2, 3.2)); tg.rotateX(-Math.PI / 2);
        const tm = keep(new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
          vertexShader: 'uniform vec3 uEye; varying vec3 vP, vV; void main() { vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vV = uEye - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
          fragmentShader: ['uniform float uPhone, uLit, uSoft, uSwell, uT, uRoll, uTurn; uniform sampler2D tScr, tDig; varying vec3 vP, vV;', BRNOISE,
            'float rb(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }',
            'const vec2 BD = vec2(0.0362, 0.0752); const float HT = 0.0082;',
            'void main() { vec2 p = vP.xz; vec3 v = normalize(vV); vec2 st = v.xz / max(v.y, 0.04); float w = 0.00022 + 0.0028 * uSoft;',
            /* the boards: long grain across the way, open pores, two joints; under lacquer, so what lights them is a cold sheen off a window somewhere behind, and the telephone */
            '  float bd = floor(p.y / 0.19 + 0.35), bs = fract(p.y / 0.19 + 0.35), sh = bh(vec2(bd, 3.0)); vec2 g = vec2(p.x * 7.0 + sh * 40.0, p.y * 150.0 + sh * 19.0);',
            '  float gr = bn(vec2(g.x + bn(p * vec2(3.0, 16.0) + sh * 9.0) * 1.8, g.y)) * 0.55 + bn(vec2(g.x * 3.1, g.y * 2.9)) * 0.45, po = smoothstep(0.66, 0.92, bn(vec2(p.x * 34.0 + sh * 7.0, p.y * 900.0)));',
            '  float jt = smoothstep(0.0, 0.012, min(bs, 1.0 - bs)); vec3 wood = mix(vec3(0.080, 0.040, 0.022), vec3(0.205, 0.112, 0.060), gr) * (1.0 - 0.5 * po) * (0.80 + 0.35 * sh) * (0.25 + 0.75 * jt);',
            '  float ds = max(rb(p, BD, 0.0085), 0.0), up = 0.5 + 0.5 * smoothstep(-0.2, 0.2, -p.y);',
            '  vec3 c = wood * vec3(0.46, 0.66, 1.0) * (0.62 * exp(-ds / 0.030) + 0.20 * exp(-ds / 0.12)) * (1.0 + 0.5 * uLit / 8.0);',
            '  float fr = pow(1.0 - clamp(v.y, 0.0, 1.0), 3.0), sheen = exp(-pow((p.x + 0.16 + 0.35 * p.y) / 0.17, 2.0)) * smoothstep(0.15, -0.9, p.y); c += vec3(0.30, 0.44, 0.66) * sheen * (0.10 + 0.55 * fr) * (0.55 + 0.45 * gr) * (1.0 - 0.6 * po) * jt * 0.42;',
            /* its light lying in the lacquer before it: what little of its lit edge the varnish gives back toward the eye */
            '  c += vec3(0.40, 0.58, 0.95) * exp(-pow(p.x / 0.045, 2.0)) * smoothstep(0.0, 0.004, p.y - BD.y) * exp(-(p.y - BD.y) / 0.045) * (0.05 + 0.03 * uLit / 8.0) * (0.6 + 0.4 * gr);',
            /* the telephone: its sides (three heights of it), its rim, its glass */
            '  vec2 pt = p + st * HT; float top = rb(pt, BD, 0.0085), side = min(rb(p + st * HT * 0.33, BD, 0.0085), min(rb(p + st * HT * 0.66, BD, 0.0085), rb(p, BD, 0.0085))); float body = 1.0 - smoothstep(-w, w, min(top, side)), face = 1.0 - smoothstep(-w, w, top);',
            '  float shd = exp(-max(side, 0.0) / 0.006) * 0.55; c *= 1.0 - shd; c = mix(c, vec3(0.010, 0.013, 0.018) + vec3(0.09, 0.12, 0.17) * smoothstep(mix(0.0011, 0.0042, uSoft), 0.0, abs(top)) * mix(1.6, 0.9, uSoft), body);',
            '  vec2 sc = BD - vec2(0.0024); float scr = rb(pt, sc, 0.0066), on = 1.0 - smoothstep(-w * 1.3, w * 1.3, scr); vec3 ui = mix(vec3(0.017, 0.030, 0.056), vec3(0.030, 0.048, 0.086), smoothstep(0.07, -0.07, pt.y)) * (1.0 + 0.25 * uLit / 8.0);',
            '  float shp = 1.0 - smoothstep(0.16, 0.80, uSoft); if (shp > 0.0) { vec2 su = vec2(pt.x / ' + SCRW.toFixed(4) + ' + 0.5, 0.5 - pt.y / ' + SCRH.toFixed(4) + '); float ld = 5.0 * uSoft * uSoft + 1.4 * uSoft; vec2 dl = 0.75 * exp2(ld) / vec2(640.0, 1380.0) * step(0.02, uSoft);',
            '    vec3 tx = uSoft > 0.02 ? 0.25 * (textureLod(tScr, su + dl, ld).rgb + textureLod(tScr, su - dl, ld).rgb + textureLod(tScr, su + vec2(dl.x, -dl.y), ld).rgb + textureLod(tScr, su + vec2(-dl.x, dl.y), ld).rgb) : texture2D(tScr, su).rgb;',
            /* the number's eight places: a dot, then a digit that turns */
            '    if (abs(pt.y - (' + NUMY.toFixed(4) + ')) < 0.0085) for (int i = 0; i < 8; i++) { float fi = float(i), cx = (fi - 3.5) * ' + NUMP.toFixed(4) + ' + (fi > 3.5 ? 0.5 : -0.5) * ' + NUMG.toFixed(4) + '; vec2 q = vec2((pt.x - cx) / ' + NUMP.toFixed(4) + ' + 0.5, (pt.y - (' + NUMY.toFixed(4) + ')) / ' + NUMH.toFixed(4) + '); if (q.x < -0.5 || q.x > 1.5) continue;',
            '      float l = uLit - fi, lit = clamp(l * 2.4, 0.0, 1.0), dt = 1.0 - smoothstep(0.00085, 0.00125 + 0.0016 * uSoft, length(vec2(pt.x - cx, pt.y - (' + NUMY.toFixed(4) + ')))); tx += vec3(0.62, 0.74, 0.95) * dt * 0.62 * (1.0 - lit);',
            '      if (lit > 0.0 && q.x > 0.0 && q.x < 1.0) { float hh2 = fract(sin(fi * 12.9898 + 4.1) * 43758.5453), sp = 0.72 + 0.56 * hh2, r = fi * 3.37 + uRoll * sp, tw = uTurn * sp, a = 0.0; for (int j = 0; j < 5; j++) { float r1 = r + tw * (float(j) - 2.0) * 0.25, v = floor(r1) + smoothstep(0.52, 0.98, fract(r1)) - q.y * 0.94; a += textureLod(tDig, vec2((fi < 0.5 ? 0.5 : 0.0) + q.x * 0.5, v / 10.0 + 0.05), ld * 0.6 + 0.35).r; }',
            '        a *= 0.2 * (1.0 - smoothstep(0.42, 0.76, abs(q.y))); tx += vec3(0.80, 0.91, 1.0) * a * lit * (1.05 + 1.5 * exp(-max(l, 0.0) * 1.5) + 2.2 * uSwell); }',
            '      tx += vec3(0.24, 0.42, 0.80) * lit * exp(-dot(vec2(pt.x - cx, pt.y - (' + NUMY.toFixed(4) + ')), vec2(pt.x - cx, pt.y - (' + NUMY.toFixed(4) + '))) / 0.00003) * (0.10 + 0.55 * exp(-max(l, 0.0) * 1.8) + 0.8 * uSwell); }',
            /* and the key that is pressed as each comes on */
            '    for (int i = 0; i < 8; i++) { float l = uLit - float(i); if (l <= 0.0 || l > 5.0) continue; int d = i == 0 ? 0 : i == 1 ? 4 : i == 2 ? 1 : i == 3 ? 7 : i == 4 ? 5 : i == 5 ? 2 : i == 6 ? 6 : 3; vec2 kc = d == 0 ? vec2(0.0, 3.0) : vec2(float((d - 1) % 3) - 1.0, float((d - 1) / 3)); vec2 e2 = pt - vec2(kc.x * ' + KEYX.toFixed(4) + ', ' + KEYY.toFixed(4) + ' + kc.y * ' + KEYD.toFixed(4) + '); float r2 = length(e2); tx += vec3(0.46, 0.66, 1.0) * exp(-l * 1.3) * (0.60 * (1.0 - smoothstep(0.0066, 0.0074, r2)) + 0.35 * exp(-r2 * r2 / 0.00009)); }',
            '    ui = mix(ui, tx * tx * 0.55 + tx * 0.45, shp); }',
            '  c = mix(c, ui, on * face);',
            '  float e = max(abs(p.x), abs(p.y)) / 1.6, fog = exp(-dot(vV, vV) * 0.05); gl_FragColor = vec4(c * uPhone * (1.0 - smoothstep(0.35, 1.0, e)) * fog, 1.0); }'].join('\n') }));
        const tq = new THREE.Mesh(tg, tm); tq.position.set(PH.x, PH.y, PH.z); tq.renderOrder = 7; tq.frustumCulled = false; SC.add(tq); mine.table = tq;
        /* the lights on its glass, each a disc as wide as the lens is open: [x, along the glass toward the eye, radius, how bright, which of the eight it is or -1, which of the eight presses it, r, g, b] */
        const DI = [], NUM = [0, 4, 1, 7, 5, 2, 6, 3], KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, -1, 0, -1]; for (let i = 0; i < 8; i++) DI.push([(i - 3.5) * NUMP + (i > 3 ? 0.5 : -0.5) * NUMG, NUMY, 0.0027, 0.55, -1, -9, 0.80, 0.90, 1.0]);
        KEYS.forEach((d, i) => DI.push([KEYX * (i % 3 - 1), KEYY + KEYD * Math.floor(i / 3), 0.0044, d < 0 ? 0.13 : 0.21, -1, NUM.indexOf(d), 0.55, 0.72, 1.0])); DI.push([0, KEYY + KEYD * 4 + 0.0018, 0.0064, 0.52, -1, -9, 0.16, 0.95, 0.50]);
        const BK = [], rb = rng(55761); for (let i = 0; i < 26; i++) { const q = rb(), w = rb(), c = w < 0.50 ? [0.62, 0.78, 1.0] : w < 0.72 ? [0.80, 0.90, 1.0] : w < 0.84 ? [0.30, 0.85, 0.80] : w < 0.93 ? [1.0, 0.30, 0.26] : [1.0, 0.72, 0.62]; BK.push([-1.15 + 2.75 * rb() * (0.6 + 0.4 * q), 0.05 + 0.80 * Math.pow(rb(), 1.5), -2.6 - 1.3 * q, 0.036 + 0.052 * rb(), (0.035 + 0.12 * Math.pow(rb(), 2)) * (R.nar ? 0.8 : 1)].concat(c)); }
        const g = keep(new THREE.InstancedBufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); const n = DI.length + BK.length, A = new Float32Array(n * 4), C = new Float32Array(n * 4), E = new Float32Array(n);
        BK.forEach((d, j) => { const i = DI.length + j; A.set([PH.x + d[0], PH.y + d[1], PH.z + d[2], d[3]], i * 4); C.set([d[5], d[6], d[7], d[4]], i * 4); E[i] = -2; });
        DI.forEach((d, i) => { A.set([PH.x + d[0], PH.y + 0.0090, PH.z + d[1], d[2]], i * 4); C.set([d[6], d[7], d[8], d[3]], i * 4); E[i] = d[4] >= 0 ? d[4] : d[5] >= 0 ? 100 + d[5] : -1; }); g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(C, 4)); g.setAttribute('iE', new THREE.InstancedBufferAttribute(E, 1));
        const m = keep(new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
          vertexShader: ['attribute vec4 iA, iC; attribute float iE; uniform float uLit, uSoft, uPhone, uSwell; varying vec2 vQ; varying vec3 vC; varying float vS;',
            'void main() { vQ = position.xy; float a = iC.a, r = iA.w * (0.72 + 0.34 * uSoft); if (iE >= 0.0 && iE < 50.0) { float l = uLit - iE, on = clamp(l * 2.2, 0.0, 1.0); a = 0.10 + on * (0.85 + 1.6 * exp(-max(l, 0.0) * 2.0)) + 1.6 * uSwell * on; r *= 1.0 + 0.30 * exp(-max(l, 0.0) * 2.2) * on + 0.9 * uSwell; } else if (iE > 50.0) { float l = uLit - (iE - 100.0); a += l > 0.0 ? 0.95 * exp(-l * 2.4) : 0.0; } else if (iE < -1.5) { a *= 1.0 - 0.7 * uSwell; r = iA.w; }',
            '  if (iE > -1.5) a *= smoothstep(0.14, 0.72, uSoft); vC = iC.rgb * a * uPhone; vec4 v = viewMatrix * vec4(iA.xyz, 1.0); vS = clamp(0.35 / uSoft, 0.2, 0.6); v.xy += position.xy * r * 1.12; gl_Position = projectionMatrix * v; }'].join('\n'),
          fragmentShader: 'varying vec2 vQ; varying vec3 vC; varying float vS; void main() { float r = length(vQ) * 1.12, d = 1.0 - smoothstep(0.86, 1.06, r), e = smoothstep(0.55, 0.92, r) * d; gl_FragColor = vec4(vC * (d * 0.80 + e * 0.38), 1.0); }' }));
        const q = new THREE.Mesh(g, m); q.renderOrder = 8; q.frustumCulled = false; SC.add(q); mine.phone = q; }

      /* ================ IN HIS ROOM: the glass as a door. Laid 4 mm before the mirror's own glass, it shows that glass's own picture of the room, bent by the rings; from where it was struck the
         picture gives way to what is behind it, a wet bright lip round the opening */
      const RINGS = [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()], BU = { uRing: { value: RINGS }, tIn: { value: rt.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uOpen: { value: 0 }, uT: U.uT };
      const pg = keep(new THREE.PlaneGeometry(gw, gh, 40, 48));
      const pq = new THREE.Mesh(pg, keep(new THREE.ShaderMaterial({ uniforms: Object.assign({ tDiffuse: GU.tDiffuse, textureMatrix: GU.textureMatrix, tint: GU.tint, dim: GU.dim, uHalf: { value: new THREE.Vector2(gw / 2, gh / 2) } }, BU), fog: false, toneMapped: true,
        vertexShader: 'uniform mat4 textureMatrix; varying vec4 vU; varying vec2 vL;\n' + BRRING + 'void main() { vL = position.xy; vec3 p = position; vU = textureMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
        fragmentShader: ['uniform sampler2D tDiffuse, tIn; uniform vec3 tint; uniform float dim, uOpen, uT; uniform vec2 uRes, uHalf; varying vec4 vU; varying vec2 vL;', BRNOISE, BRRING,
          'float ov(float b, float c) { return b < 0.5 ? 2.0 * b * c : 1.0 - 2.0 * (1.0 - b) * (1.0 - c); }',
          'void main() { vec2 g = brRings(vL); vec4 u = vU; u.xy += g * 0.034 * u.w; vec3 b = texture2DProj(tDiffuse, u).rgb, m = vec3(ov(b.r, tint.r), ov(b.g, tint.g), ov(b.b, tint.b)) * dim;',
          '#ifdef TONE_MAPPING\n  m = toneMapping(m);\n#endif',
          '  vec2 su = gl_FragCoord.xy / uRes; vec3 inn = texture2D(tIn, su + g * 0.030).rgb; inn += max(textureLod(tIn, su, 4.0).rgb - 0.03, 0.0) * 0.8;',
          '  float r = length((vL - uRing[2].xy) * vec2(1.0, 0.92)), w = 0.060 * (bn(vL * 3.6 + uT * 0.45) - 0.5) + 0.012 * (bn(vL * 9.0 - uT * 0.7) - 0.5), f = uOpen * 1.12 - r + w * smoothstep(0.0, 0.25, uOpen) - 0.04;',
          '  float o = smoothstep(0.0, 0.022, f), lip = exp(-(f - 0.008) * (f - 0.008) / 0.000075) * smoothstep(0.02, 0.12, uOpen) * (1.0 - smoothstep(0.96, 1.0, uOpen));',
          '  vec3 n = normalize(vec3(-g * 1.6, 1.0)); float sp = pow(max(dot(n, normalize(vec3(-0.35, 0.62, 0.72))), 0.0), 60.0), slope = clamp(length(g) * 0.9, 0.0, 1.0);',
          '  vec3 c = mix(m * (1.0 - 0.45 * smoothstep(0.0, 1.0, uOpen)), inn, o); c += vec3(0.62, 0.76, 0.92) * (lip * 0.85 + slope * sp * 0.75 + slope * 0.035);',
          '  gl_FragColor = vec4(c, 1.0);\n  #include <colorspace_fragment>\n}'].join('\n') })));
      pq.matrixAutoUpdate = false; pq.matrix.copy(G).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.004)); pq.matrixWorldNeedsUpdate = true; pq.renderOrder = 1; pq.name = "the bridge: the mirror's glass as a door"; pq.visible = false;
      /* the wall round it: the room goes dark as the glass opens, and what light there is on the wall is the glass's own, close round its frame. And the room's dust, drawn in through it */
      const hg = keep(new THREE.PlaneGeometry(gw * 6, gh * 4.4)), hm = keep(new THREE.ShaderMaterial({ uniforms: { uS: { value: 0 }, uG: { value: 0 }, uHalf: { value: new THREE.Vector2(gw / 2, gh / 2) } }, transparent: true, depthWrite: false, fog: false, toneMapped: false,
        blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: 'varying vec2 vL; void main() { vL = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: ['uniform float uS, uG; uniform vec2 uHalf; varying vec2 vL;', BRNOISE, 'void main() { vec2 q = max(abs(vL) - uHalf, 0.0), e = abs(vL) / (uHalf * vec2(6.0, 4.4)); float d = length(q), ed = 1.0 - smoothstep(0.7, 1.0, max(e.x, e.y));',
          '  vec3 g = vec3(0.30, 0.42, 0.58) * uG * (0.20 * exp(-d * 9.0) + 0.045 * exp(-d * 2.6)); g += (bn(gl_FragCoord.xy * 0.71) - 0.5) * 0.003 * uG; gl_FragColor = vec4(g, 1.0);\n  #include <colorspace_fragment>\n  float a = uS * ed * (0.93 - 0.30 * exp(-d * 6.0)); gl_FragColor = vec4(max(gl_FragColor.rgb, 0.0) * ed, a); }'].join('\n') }));
      const hq = new THREE.Mesh(hg, hm); hq.matrixAutoUpdate = false; hq.matrix.copy(G).multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.012)); hq.renderOrder = 0; hq.visible = false; hq.name = "the bridge: the door's light in the room";
      const NIN = 150, ig = keep(new THREE.InstancedBufferGeometry()); ig.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
      { const rr = rng(55731), A = new Float32Array(NIN * 4); for (let i = 0; i < NIN * 4; i++) A[i] = rr(); ig.setAttribute('iR', new THREE.InstancedBufferAttribute(A, 4)); ig.instanceCount = NIN; }
      const im = keep(new THREE.ShaderMaterial({ uniforms: { uK: { value: 0 }, uPx: { value: new THREE.Vector2(1, 1) }, uHalf: { value: new THREE.Vector2(gw / 2, gh / 2) } }, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
        vertexShader: ['attribute vec4 iR; uniform float uK; uniform vec2 uPx, uHalf; varying vec2 vQ; varying float vA;',
          'vec3 at(float u) { float th = iR.x * 6.2832; vec3 a = vec3(cos(th) * (0.35 + 1.15 * iR.y), sin(th) * (0.25 + 0.75 * iR.y), 0.35 + 1.7 * iR.z), b = vec3((iR.x - 0.5) * 1.5 * uHalf.x, (iR.w - 0.5) * 1.5 * uHalf.y, -0.05); float e = u * u * u; vec3 p = mix(a, b, e); float tw = (1.0 - e) * u * 1.4; p.xy = mat2(cos(tw), sin(tw), -sin(tw), cos(tw)) * p.xy; return p; }',
          'void main() { float u = clamp((uK - 0.62 * iR.w) / 0.38, 0.0, 1.0); vec4 A = projectionMatrix * modelViewMatrix * vec4(at(max(0.0, u - 0.05 * u)), 1.0), B = projectionMatrix * modelViewMatrix * vec4(at(u), 1.0); if (A.w < 0.06 || B.w < 0.06 || u <= 0.0 || u >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }',
          '  vec2 a2 = A.xy / A.w * uPx, b2 = B.xy / B.w * uPx, dr = b2 - a2; float ln = length(dr); dr = ln > 0.5 ? dr / ln : vec2(0.0, 1.0); vec2 nr = vec2(-dr.y, dr.x); float s = clamp(1.5 / A.w, 0.7, 5.0) * uPx.y / 720.0; vec2 q = mix(a2, b2, position.y) + nr * position.x * s + dr * (position.y * 2.0 - 1.0) * s;',
          '  vQ = vec2(position.x, position.y * 2.0 - 1.0); vA = smoothstep(0.0, 0.25, u) * smoothstep(0.12, 0.5, A.w); gl_Position = vec4(q / uPx * B.w, B.z, B.w); }'].join('\n'),
        fragmentShader: 'varying vec2 vQ; varying float vA; void main() { float k = pow(max(0.0, 1.0 - length(vQ)), 1.5); gl_FragColor = vec4(vec3(0.62, 0.76, 0.95) * k * vA * 0.8, 1.0); }' }));
      const iq = new THREE.Mesh(ig, im); iq.matrixAutoUpdate = false; iq.matrix.copy(G); iq.frustumCulled = false; iq.renderOrder = 4; iq.visible = false; iq.name = "the bridge: the room's dust drawn into the glass";

      /* ================ PAST THE GLASS the whole screen is that place, drawn into a picture of its own and laid over the screen by one last drawing: the glass's own wave as the lens comes
         through it, the blur of the speed (toward the point the flight goes to), the light spilling off what is bright, the fire's flash, the white at the end */
      const FU = { tIn: { value: rt.texture }, uRes: BU.uRes, uAsp: { value: 1.6 }, uBlur: { value: 0 }, uWave: { value: new THREE.Vector2(0, 0) }, uMem: { value: 0 }, uBloom: { value: 0.6 }, uGain: { value: 1 }, uFl: { value: new THREE.Vector4(1, 1, 1, 0) }, uVP: { value: new THREE.Vector2(0.5, 0.5) }, uChr: { value: 0 }, uRing: { value: RINGS },
                   uBx: { value: new V3(1, 0, 0) }, uBy: { value: new V3(0, 1, 0) }, uBz: { value: new V3(0, 0, 1) }, uE2: { value: new V3() }, uTan: { value: 0.5 }, uPane: { value: 0 }, uWhite: { value: new V3(0, 0.5, 0.5) } };
      const fs = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: FU, depthTest: false, depthWrite: false, transparent: true, fog: false, toneMapped: false,
        vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
        fragmentShader: ['uniform sampler2D tIn; uniform vec2 uRes, uVP, uWave; uniform float uAsp, uBlur, uMem, uBloom, uGain, uChr, uTan, uPane; uniform vec4 uFl; uniform vec3 uBx, uBy, uBz, uE2, uWhite;', BRRING,
          'vec3 S(vec2 u) { return texture2D(tIn, clamp(u, 0.0015, 0.9985)).rgb; }',
          'vec3 BL(vec2 u, float l) { vec2 t = 0.62 * exp2(l) / vec2(textureSize(tIn, 0)); return 0.25 * (textureLod(tIn, u + t, l).rgb + textureLod(tIn, u - t, l).rgb + textureLod(tIn, u + vec2(t.x, -t.y), l).rgb + textureLod(tIn, u + vec2(-t.x, t.y), l).rgb); }',
          'void main() { vec2 uv = gl_FragCoord.xy / uRes, q = (uv - 0.5) * vec2(uAsp, 1.0); float r = length(q); vec2 n = q / max(r, 1e-4);',
          /* (the last hand's breadth before the glass: the same rings on it, found where the eye's ray meets it, so the change of drawing is never seen) */
          '  if (uPane > 0.0) { vec2 s = (uv * 2.0 - 1.0) * vec2(uAsp, 1.0) * uTan; vec3 d = uBx * s.x + uBy * s.y - uBz; float k = uE2.z / max(-d.z, 0.05); uv += brRings(uE2.xy + d.xy * k) * 0.030 * uPane; }',
          '  float x1 = (r - uWave.x) / 0.15, x2 = (r - uWave.x * 0.70) / 0.085, x3 = (r - uWave.x * 0.45) / 0.05; float dw = -x1 * exp(-x1 * x1) - 0.6 * x2 * exp(-x2 * x2) - 0.35 * x3 * exp(-x3 * x3);',
          '  uv += n * dw * 0.13 * uWave.y / vec2(uAsp, 1.0); uv = uVP + (uv - uVP) * (1.0 - uMem * 0.42 * (1.0 - smoothstep(0.0, 0.9, r)));',
          '  float ca = uChr * (0.25 + r); vec2 cd = n * ca * 0.0062 / vec2(uAsp, 1.0); vec3 c = vec3(0.0);',
          '  if (uBlur > 0.0008) { float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453), sp = min(uChr, 1.0) * 0.85; vec3 w = vec3(0.0); for (int i = 0; i < 13; i++) { float k = (float(i) + j) / 13.0; vec3 wt = (1.0 - 0.45 * k) * max(vec3(1.0 - sp * (2.0 * k - 1.0), 1.0, 1.0 + sp * (2.0 * k - 1.0)), 0.0); c += S(uVP + (uv - uVP) * (1.0 - uBlur * k)) * wt; w += wt; } c /= w; }',
          /* (the glass parts the light as glass does, a soft spectrum along the wave, never three copies of a thing) */
          '  else if (uChr > 0.02) { float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); vec3 w = vec3(0.0); for (int i = 0; i < 9; i++) { float k = (float(i) + j) / 4.5 - 1.0; vec3 wt = max(1.25 - 1.5 * abs(vec3(k - 0.55, k, k + 0.55)), 0.0); c += S(uv + cd * k) * wt; w += wt; } c /= w; }',
          '  else c = S(uv);',
          '  vec2 bu = clamp(uv, 0.01, 0.99); vec3 bl = textureLod(tIn, bu, 2.6).rgb * 0.34 + BL(bu, 4.0) * 0.36 + BL(bu, 5.4) * 0.40; c += max(bl - 0.035, 0.0) * uBloom;',
          '  c += vec3(0.60, 0.74, 0.92) * uWave.y * (0.055 * exp(-x1 * x1 * 60.0) + 0.02 * exp(-x2 * x2 * 40.0)) * smoothstep(0.02, 0.2, uWave.x); c *= uGain; c += uFl.rgb * uFl.a * (1.0 - 0.35 * r);',
          '  if (uWhite.x > 0.0) { vec2 wd = (gl_FragCoord.xy / uRes - uWhite.yz) * vec2(uAsp, 1.0); float k = uWhite.x, wa = 1.6 * k * exp(-dot(wd, wd) / (0.012 + 1.9 * k * k * k)) + 1.05 * k * k * k * k; c = 1.0 - (1.0 - clamp(c, 0.0, 1.0)) * exp(-3.2 * wa * vec3(1.0, 0.985, 0.95)); } float mx = max(c.r, max(c.g, c.b)); c *= mx > 0.72 ? (0.72 + 0.28 * (1.0 - exp(-(mx - 0.72) / 0.28))) / mx : 1.0;',
          '  gl_FragColor = vec4(c, 1.0);\n  #include <colorspace_fragment>\n}'].join('\n') })));
      fs.frustumCulled = false; fs.renderOrder = 99999; fs.visible = false; fs.name = 'the bridge: what is behind the glass, over the whole screen';
      const sz = new THREE.Vector2(), Vw = new THREE.Vector4(); let drawn = false, seen = 0, warm = true;
      const drawIn = (renderer) => { if (drawn) return; drawn = true; renderer.getDrawingBufferSize(sz); const k = Math.min(1, 1600 / Math.max(sz.x, sz.y)), w = Math.max(64, Math.round(sz.x * k)), h = Math.max(64, Math.round(sz.y * k)); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
        BU.uRes.value.copy(sz); FU.uAsp.value = sz.x / sz.y; for (const m of [dustM, embM]) m.uniforms.uPx.value.set(w, h); im.uniforms.uPx.value.copy(sz); cam2.aspect = sz.x / sz.y; cam2.updateProjectionMatrix();
        const prevT = renderer.getRenderTarget(), auto = renderer.shadowMap.autoUpdate; renderer.getViewport(Vw); renderer.shadowMap.autoUpdate = false;
        try { renderer.setRenderTarget(rt); renderer.state.buffers.depth.setMask(true); renderer.state.buffers.color.setMask(true); renderer.clear(); renderer.render(SC, cam2); } finally { renderer.setRenderTarget(prevT); renderer.setViewport(Vw); renderer.shadowMap.autoUpdate = auto; } if (U.uHave.value) seen++; };
      /* (while the glass is shut nothing behind it is drawn at all, but for the first frames of the film, in its black, where everything of it is drawn once and the season's pictures are handed over: nothing is
         built or sent while he looks. Counted by frames really drawn, never by the clock: a slow phone's first frame may last a second) */
      pq.onBeforeRender = (r) => { if (warm || BU.uOpen.value > 0) drawIn(r); }; fs.onBeforeRender = (r) => drawIn(r);
      world.add(pq); world.add(hq); world.add(iq); world.add(fs);
      const pS = new V3(), aS = new V3(), eW = new V3(), aW = new V3(), xa = new V3(), ya = new V3(), za = new V3();
      /* THE QUIET'S OWN WAY for the lens (R173), begun in the black after the fire: low over the table and a long way back, the phone a few soft lights; then up and over it as he speaks, until it looks down on the
         dial screen; then in, slowly, to the number. Back from the phone's middle, up from the table, aside; and where along the glass it looks: each one smooth curve of the film's clock */
      const Q1 = { back: brCurve(R.nar ? [[R.cut, 0.60], [T.line - 0.4, 0.43], [T.line2, 0.305], [T.digits, 0.232], [T.cut, 0.176]] : [[R.cut, 0.86], [T.line - 0.4, 0.60], [T.line2, 0.37], [T.digits, 0.215], [T.cut, 0.150]]), up: brCurve([[R.cut, 0.120], [T.line - 0.4, 0.160], [T.line2, 0.240], [T.digits, 0.272], [T.cut, 0.222]]),
                   side: brCurve([[R.cut, 0.075], [T.line, 0.045], [T.line2, 0.012], [T.digits, 0], [T.cut + 1, 0]]), at: brCurve(R.nar ? [[R.cut, -0.05], [T.line, -0.012], [T.line2, 0.002], [T.digits, 0.006], [T.cut, -0.012]] : [[R.cut, 0], [T.line, -0.004], [T.line2, -0.010], [T.digits, -0.012], [T.cut, -0.030]]) };
      /* the lens at a moment, in the glass's frame */
      const lensAt = (t) => { if (t >= R.cut) { pS.set(PH.x + Q1.side(t), PH.y + Q1.up(t), PH.z + Q1.back(t)); aS.set(PH.x, PH.y + 0.006, PH.z + Q1.at(t)); return { v: R.speed(t) }; }
         const x = R.X(t), y = R.Y(t), z = R.Z(t), v = R.speed(t), la = Math.max(2.6, v * 0.95), th = t + 0.95, w = brSm(T.cross - 1.7, T.cross + 0.5, t);
        let ax = R.X(th), ay = R.Y(th), az = z - la; const wP = brSm(T.burn + 0.6, T.burn + 3.4, t); ax += (PH.x - ax) * wP; ay += (PH.y + 0.004 - ay) * wP; if (wP > 0) az += (PH.z - az) * wP;
        /* a glance at each of the first panes as it comes up, less and less as they come quicker */
        for (const p of PN) { if (p.i > 9 || p.extra) break; const c0 = p.t - 1.05 * p.gap, u = (t - c0) / (0.95 * p.gap), g = Math.abs(u) < 1 ? Math.pow(1 - u * u, 2) * 0.30 * (1 - p.i / 10) : 0; if (g > 0) { ax += (p.x - ax) * g; ay += (p.y - ay) * g; } }
        pS.set(x, y, z); aS.set(ax * w, ay * w, w > 0 ? az * w - 0.4 * (1 - w) : -0.4); return { v }; };
      /* the picture's colour: his room before the day, cold, its corners going; past the glass none of the room's colour at all */
      const GROOM = GR({ black: 0.012, contrast: 0.34, glow: 0.42, knee: 0.62, grain: 0.03, vignette: 0.62, sat: 0.80, split: 0.9, shadow: [0.86, 0.98, 1.20], high: [0.96, 1.0, 1.06] }), GIN = GR({ black: 0.008, contrast: 0.22, glow: 0.16, knee: 0.86, grain: 0.018, vignette: 0.26, sat: 1.06, split: 0.5, shadow: [0.97, 1.0, 1.05], high: [1.0, 1.0, 1.0] }); let gNow = null, tWas = -9;
      const colour = (t) => { const g = t < T.cross - 0.12 ? GROOM : GIN; if (g !== gNow && WORLD.gradeOver) { WORLD.gradeOver(g, gNow && Math.abs(t - tWas) < 0.5 ? 0.45 : 0); gNow = g; } tWas = t; };
      /* the moment the whole-screen drawing takes over (the lens a hand from the glass): whatever that drawing adds of its own starts from nothing there, or the picture jumps */
      let tIn = T.k3; { let b = T.cross; for (let i = 0; i < 40; i++) { const m = (tIn + b) / 2; if (R.Z(m) >= 0.30) tIn = m; else b = m; } }
      const ring = (i, t0, x, y, k, t) => RINGS[i].set(x, y, t - t0, t >= t0 && t < t0 + 6 ? k : 0);
      return { R, PN, SC, cam2, rt, U, FU, BU, pq, fs, hq, iq, G, PH, T,
        lay(t) { drawn = false; colour(t); const v = lensAt(t).v, f = R.lens(t), ro = R.roll(t), z = pS.z, inside = z < 0.30;
          /* what is behind the glass, seen from the same place by its own lens */
          cam2.fov = f; cam2.position.copy(pS); cam2.up.set(0, 1, 0); cam2.lookAt(aS); if (ro) cam2.rotateZ(ro); cam2.updateMatrixWorld(true); U.uEye.value.copy(pS); U.uT.value = t;
          U.uStreak.value = Math.min(2.4, Math.max(0, v - 1.2) * 0.085); U.uDust.value = brSm(T.k3, T.cross, t) * (1 - brSm(T.burn - 0.3, T.burn + 0.2, t)) * 0.9 + 0.25 * brSm(T.burn + 1.0, T.burn + 4, t); U.uEmber.value = Math.max(0, t - T.burn); U.uPhone.value = brSm(T.burn + 0.5, T.burn + 2.2, t); U.uSwell.value = brSm(T.white - 0.25, T.cut + 0.05, t); U.uLit.value = Math.max(0, Math.min(9.5, (t - T.digits) / T.each)); U.uSoft.value = 1 - brSm(T.line + 1.0, T.line2 + 1.3, t); { const a = Math.max(0, t - T.digits), b = Math.max(0, t - T.digits - 2.6); U.uRoll.value = 5.0 * a + 4.6 * b * b; U.uTurn.value = (5.0 + 9.2 * b) / 60; }
          mine.water.position.x = pS.x; mine.water.position.z = pS.z - 120; mine.sky.position.set(pS.x, -1.35, pS.z - 168); mine.sky.visible = t < T.burn; mine.water.visible = t < T.burn; mine.phone.visible = mine.table.visible = t > T.burn + 0.3;
          warm = seen < 2 && t < T.k1 - 0.4; if (warm) { mine.phone.visible = mine.table.visible = true; }
          ring(0, T.k1, -0.17, 0.13, 0.75, t); ring(1, T.k2, 0.15, -0.06, 0.95, t); ring(2, T.k3, -0.02, 0.04, 1.25, t); ring(3, T.k3 + 0.55, 0.0, 0.03, 0.9 * brSm(T.k3, T.k3 + 1, t), t);
          BU.uOpen.value = brSm(T.k3 + 0.15, T.cross - 0.75, t); im.uniforms.uK.value = Math.max(0, Math.min(1, (t - T.k3 - 0.2) / (T.cross + 0.2 - T.k3 - 0.2)));
          hm.uniforms.uS.value = brSm(T.k3 + 0.15, T.k3 + 2.1, t); hm.uniforms.uG.value = brSm(T.k3 + 0.2, T.cross - 1.4, t) + 0.35 * Math.max(0, 1 - Math.abs(t - T.k3 - 0.2) / 0.4);
          pq.visible = !inside; hq.visible = !inside && (warm || t > T.k3 - 0.3); iq.visible = !inside && (warm || im.uniforms.uK.value > 0); fs.visible = inside || (warm && t < 0.9); pq.matrixWorldNeedsUpdate = true;
          /* the one last drawing's numbers */
          const tw = t - T.cross + 0.10; FU.uWave.value.set(Math.max(0, tw) * 1.55, tw > 0 && tw < 1.7 ? Math.min(1, tw / 0.12) * Math.pow(1 - tw / 1.7, 1.4) : 0); const tb = t - T.burn + 0.05; if (tb > 0 && tb < 0.45) FU.uWave.value.set(tb * 2.6, Math.min(1, tb / 0.05) * Math.pow(1 - tb / 0.45, 1.5) * 1.2);
          FU.uMem.value = 0.75 * (t < T.cross ? brSm(tIn, T.cross + 0.02, t) : Math.pow(Math.max(0, 1 - (t - T.cross) / 0.55), 2)); FU.uPane.value = z > 0 ? Math.min(1, z / 0.12) : 0; FU.uE2.value.copy(pS); FU.uTan.value = Math.tan(f * Math.PI / 360); cam2.matrixWorld.extractBasis(xa, ya, za); FU.uBx.value.copy(xa); FU.uBy.value.copy(ya); FU.uBz.value.copy(za);
          FU.uBlur.value = Math.max(0, Math.min(0.15, (v - 3.0) * 0.0145)) * (t < T.burn + 0.4 ? 1 : 0.4); FU.uChr.value = Math.min(1.6, Math.max(0, v - 2.5) * 0.13) + 1.3 * FU.uMem.value;
          FU.uBloom.value = 0.62 + 0.35 * brSm(T.first + 8, T.burn - 1, t); FU.uGain.value = 1;
          { const b = t - T.burn, k = b < -0.22 ? 0 : b < 0.03 ? Math.pow((b + 0.22) / 0.25, 2.2) : Math.exp(-(b - 0.03) / 0.085); FU.uFl.value.set(1.0, 0.62, 0.30, 1.25 * k); FU.uGain.value *= 1 + 1.4 * k; }
          { const k = brSm(T.white - 0.05, T.cut - 0.04, t); aW.set(PH.x, PH.y + 0.01, PH.z - 0.0445).project(cam2); FU.uWhite.value.set(k, aW.x * 0.5 + 0.5, aW.y * 0.5 + 0.5); }
          /* the engine's own lens: in the room it goes where the road goes; past the glass it waits in the empty sky over the hotel, so nothing of the world is drawn under what covers it */
          if (!inside) { eW.copy(pS).applyMatrix4(G); aW.copy(aS).applyMatrix4(G); f1Aim([eW.x, eW.y, eW.z], [aW.x, aW.y, aW.z], ro); }
          else { eW.set(0, 0, 0).applyMatrix4(G); yaw.position.set(eW.x, 420, eW.z); yaw.rotation.y = 0; pitch.rotation.x = 1.35; camera.rotation.z = 0; }
          f1Lens(f); },
        free() { alive2 = false; for (const o of [pq, hq, iq, fs]) { world.remove(o); } SC.clear(); for (const o of mine) if (o && o.dispose) o.dispose(); } };
    }
    /* what the film asks for: begin, a frame at any second, end (as every film of this chapter answers) */
    function picBridge(T) {
      let B = null;
      return {
        begin(api, s) { F1.s = s; F1.film = 'bridge'; F1.lit = ''; F1.api = api; noHands(); if (WORLD.rlHold) WORLD.rlHold(true); if (!B) { B = brMake(T); BRG.made = B; } for (const P of people) hideF(P);
          WORLD.curtainsAt('r914', 0.72); WORLD.mirrorPose('r914', 'hang'); WORLD.mirrorAt('r914', 0); WORLD.mirrorFx('r914', null); if (WORLD.mirrorMarks) WORLD.mirrorMarks('r914', null); if (WORLD.bagOn) WORLD.bagOn(false); },
        frame(t) { camera.rotation.y = 0; camera.position.set(0, 0, 0); noHands(); for (const P of people) hideF(P); f1Look(BRG.look || 'MORNING'); if (WORLD.lookName() !== (BRG.look || 'MORNING')) WORLD.look(BRG.look || 'MORNING'); if (typeof dayOut === 'function') dayOut(false);                    // (the room's morning light, but no day outside its window yet)
         
          /* the glass knocked from inside: it trembles in its frame at each knock */
          let sh = 0; for (const k of [T.k1, T.k2, T.k3]) { const u = t - k; if (u > 0 && u < 0.7) sh = Math.max(sh, 0.34 * Math.exp(-u * 6.5)); } WORLD.mirrorAt('r914', sh, t, -1);
          const inside = t > T.cross - 0.2; bedsFilm(inside ? {} : { ac: 0.34 * (1 - brSm(T.k3, T.cross - 0.4, t)), city: 0.16 * (1 - brSm(T.k3, T.cross - 0.4, t)) });
          if (B) { B.lay(t); F1.seg = B.pq.visible ? 0 : t < B.R.cut ? 1 : 2; }      // (past the glass the engine's own lens is parked in the sky, and in the black after the fire the lens is another: two cuts, for whoever reads it)
          f1Levels(); },
        end() { F1.film = ''; if (WORLD.rlHold) WORLD.rlHold(false); if (B) { B.free(); B = null; BRG.made = null; } camera.rotation.y = 0; camera.rotation.z = 0; camera.position.set(0, 0, 0); if (kit && kit.hush) kit.hush(0, { secs: 0 }); WORLD.mirrorAt('r914', 0); WORLD.curtainsAt('r914', 0); if (WORLD.gradeOver) WORLD.gradeOver(null, 0); bedsFilm(null); WORLD.look('ROOM'); }
      };
    }
    const BRG = { made: null, look: null };
    FILMSAPI.films.bridge = picBridge;                                   // (asked for by y_zbridge.js alone, and only when its switch is on)
