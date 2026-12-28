    /* ================================================================ THE THING'S SMOKE, AND HIS BREATH (masters/v31.0/parts/b_worldx_smoke.js; v35.0, his R291; his own words for both: R14, R22, R24: "some sort of red and black smoke entity", "make the blowing effect more golden")
       Thirteen readers of the films shot again saw "ink blots on a blown-out wall, soft round blobs, like spray paint" where the thing comes at him, and of his breath "a yellow smear on the left wall, gone". Both were round puffs laid beside one another (fifty-six and sixteen of them), and a round puff stays a round puff however many there are.
       THE THING IS ONE BODY NOW: a smoke with a depth, walked through from the eye a hand's breadth at a time (two dozen steps at half the picture's size, in his Spirit Vision alone), its edge eaten away by the same smoke's own turning, so that it is torn and never round; drawn out behind it along its way as it rushes; blood red only deep in its cracks;
       and it stands IN the place: behind the door's frame while it is in the room, before it when it is out (the world's own depth, which the vision keeps). In a doorway it fills the dark; under a shut door it lies.
       HIS BREATH IS A BREATH: a gold mist that leaves his lips thin, widens as breath does, goes across in threads and in at the door, and is gone (walked through as the smoke is, over in a second); a few fine sparks go in it; and the light it gives goes with it over the walls and the door's frame (uBR, in the paint's own program: no lamp the more).
       Everything here is a sum of the clock it is handed, so a film may be sought to any second. Six drawings where there were eighty-six. */
    const SMK = { tex: null, box: null, quad: null, vols: [], sparks: [], dep: null };
    /* the smoke's grain: thirty-two points a side, the same at every side, so it can be laid on without end; three sizes of the same turning in it */
    function smokeGrain() {
      if (SMK.tex) return SMK.tex; const N = 32, out = new Uint8Array(N * N * N), r = rng(50877), O = [[4, 0.55], [8, 0.29], [16, 0.16]].map(([f, w]) => { const l = Float32Array.from({ length: f * f * f }, () => r()), i0 = [], s = []; for (let i = 0; i < N; i++) { const u = i * f / N, k = Math.floor(u), t = u - k; i0.push(k); s.push(t * t * (3 - 2 * t)); } return [f, w, l, i0, s]; });
      for (let z = 0, o = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, o++) { let v = 0; for (const [f, w, l, i0, s] of O) { const a = i0[x], b = i0[y] * f, c = i0[z] * f * f, a1 = (a + 1) % f, b1 = ((i0[y] + 1) % f) * f, c1 = ((i0[z] + 1) % f) * f * f, sx = s[x], sy = s[y], sz = s[z];
        const p = (m, n) => l[a + m + n] + (l[a1 + m + n] - l[a + m + n]) * sx, q = (n) => { const g = p(b, n); return g + (p(b1, n) - g) * sy; }, g = q(c); v += w * (g + (q(c1) - g) * sz); } out[o] = Math.max(0, Math.min(255, Math.round(255 * (0.5 + (v - 0.5) * 1.9)))); }
      const t = SMK.tex = tex(new THREE.Data3DTexture(out, N, N, N)); t.format = THREE.RedFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.generateMipmaps = false; t.unpackAlignment = 1; t.needsUpdate = true; return t;
    }
    const SMKV = 'precision highp float;\nuniform mat4 modelMatrix, viewMatrix, projectionMatrix;\nin vec3 position;\nout vec3 vW;\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
    const SMKF = 'precision highp float;\nprecision highp sampler3D;\nuniform mat4 viewMatrix, projectionMatrix;\nuniform vec3 cameraPosition;\nuniform sampler3D tN;\nuniform sampler2D uDepth;\nuniform vec2 uRes;\n'
      /* uF its foot (x, the floor, z) and how far it is drawn out (0 it stands, 1 it comes); uD the way it comes (x, z), how wide it is, its clock; uK its strength, what it is (0 itself, 1 the dark in a doorway, 2 what lies under a shut door), how far his sight has reached, whether the world's depth is known; its box, in its own measure: behind it along its way, up, across */
      + 'uniform vec4 uF, uD, uK;\nuniform float uFc;\nuniform vec3 uLo, uHi;\nin vec3 vW;\nout vec4 oC;\n'
      + 'float n3(vec3 p) { return texture(tN, p).r; }\nfloat sq(float x) { return x * x; }\n'
      /* something like a face, as a relief: how far each place of it stands out; its two hollows, its mouth, how near its rim (the smoke's own turning pulls it about, one side is larger than the other) */
      + 'float face(vec2 z, float r, float g, out float ey, out float mo, out float ov) {\n  float s = abs(z.x) / g, k = z.x > 0.0 ? 1.12 : 0.94; ov = length(vec2(z.x / (mix(0.205, 0.275, smoothstep(0.86, 1.32, z.y)) * g), (z.y - 1.30) / (0.52 + 0.07 * r)));\n'
      + '  ey = exp(-pow(sq((s - 0.108) / (0.058 * k)) + sq((z.y - 1.470 + 0.10 * (s - 0.108) * g) / (0.056 * k)), 1.5)); float my = 1.120 - 0.15 * r, mh = 0.045 + 0.235 * r;\n'
      + '  mo = exp(-pow(length(vec2(z.x / ((0.062 + 0.036 * r) * g * (1.0 - 0.22 * clamp((z.y - my) / mh, -1.2, 1.2))), (z.y - my) / mh)), 3.0) * 0.9);\n'
      + '  return 0.60 * sqrt(max(0.0, 1.0 - min(1.0, ov * ov))) - 0.36 * ey - 0.50 * mo + 0.20 * exp(-sq(z.x / (0.030 * g)) - sq((z.y - 1.375) / 0.075)) + 0.15 * exp(-sq((s - 0.095) / 0.095) - sq((z.y - 1.575 - 0.10 * (s - 0.095)) / 0.050))\n'
      + '    + 0.13 * exp(-sq((s - 0.165) / 0.060) - sq((z.y - 1.365) / 0.070)) + 0.13 * exp(-sq(z.x / (0.085 * g)) - sq((z.y - my + mh + 0.075) / 0.050)); }\n'
      + 'float body(vec3 q, out float hot, out float fr) {\n  float r = uF.w, T = uD.w, wide = uD.z, f;\n'
      + '  vec3 s = vec3(q.x * mix(1.0, 0.34, r), q.y * mix(0.80, 0.92, r), q.z), v = vec3(T * mix(0.10, 1.7, r), -T * mix(0.40, 0.10, r), T * 0.06);\n'
      + '  if (uK.y > 1.5) f = min(min((0.52 - abs(q.z)) * 3.0, 0.9 - q.y * 2.3), min(1.0 + q.x * 2.1, 1.0));\n'
      + '  else if (uK.y > 0.5) f = min(min((0.52 - abs(q.z)) * 2.6, (2.60 - q.y) * 1.8), min(0.30 + q.x * 2.0 + 0.75 * (1.0 - smoothstep(0.0, 0.7, q.y)), (1.05 - q.x) * 1.6));\n'
      + '  else {\n    float h = q.y / 1.95; vec2 w = vec2(sin(q.y * 2.3 + T * 1.25), cos(q.y * 1.9 - T * 1.05)) * 0.075 * smoothstep(0.0, 0.6, q.y);\n'
      + '    float f0 = min(1.0 - length(q.xz - w) / ((0.16 + 0.27 * sin(3.1416 * clamp(0.10 + h * 0.86, 0.0, 1.0))) * wide), (1.04 - h) * 2.6);\n'
      + '    float u = clamp(q.x / 1.9, 0.0, 1.0), e = clamp((0.34 - q.x) / 0.34, 0.0, 1.0), o = sqrt(max(1e-3, 1.0 - e * e));\n'
      + '    float f1 = min(1.0 - length(vec2((q.y - mix(1.00, 1.14, u)) / mix(1.0, 0.44, u), (q.z + sin(q.x * 2.4 - T * 5.0) * 0.08 * u) / (mix(0.46, 0.20, u) * wide))) / o, (1.0 - u) * 1.8);\n'
      + '    f = mix(f0, f1, r);\n  }\n'
      + '  fr = 0.0; if (f < -0.95) { hot = 0.0; return 0.0; }\n  float a = n3(s * 0.42 + v * 0.42), b = n3(s.zxy * 0.95 + v.zxy * 0.90 + a * 0.45), c = n3(s.yzx * 2.30 + v.yzx * 1.9 + b * 0.35), n = a * 0.44 + b * 0.32 + c * 0.24;\n'
      + '  float d = smoothstep(0.06, 0.52, f + (n - 0.5) * mix(1.9, 2.4, r));\n'
      /* (its front has something like a face in it, dimly lit from under and from one side by its own red, half eaten by the smoke: two hollows, sunk cheeks, a mouth that opens too far as it comes; no line round anything, so that one is never sure what one saw) */
      + '  if (uFc > 0.0 && uK.y < 0.5 && q.x < 0.75) { float g = mix(1.0, wide, 0.85), ey, mo, ov, e2, m2, o2; vec2 z = vec2(q.z + (n - 0.5) * 0.14 * g, q.y + (a - 0.5) * 0.15 + (b - 0.5) * 0.07); float h = face(z, r, g, ey, mo, ov), h2 = face(z + vec2(-0.030 * g, -0.045), r, g, e2, m2, o2);\n'
      + '    fr = clamp(0.14 + 3.6 * (h - h2), 0.0, 1.5) * (1.0 - smoothstep(0.55, 1.0, ov + (n - 0.5) * 0.4)) * (1.0 - 0.97 * smoothstep(0.10, 0.70, ey)) * (1.0 - 0.99 * smoothstep(0.10, 0.60, mo)) * (0.35 + 1.3 * n) * (0.35 + 0.65 * smoothstep(0.28, 0.60, 0.55 * b + 0.45 * c)) * (1.0 - smoothstep(0.15, 0.75, q.x)) * uFc; }\n'
      /* (blood red along the cracks of it, and only where it is deep) */
      + '  float m = n3(s.yxz * 0.60 + v.yxz * 0.7 + a * 0.5); hot = pow(1.0 - abs(2.0 * m - 1.0), 3.0) * smoothstep(0.20, 0.95, f + (a - 0.5) * 0.8) * (1.0 - 0.92 * uFc);\n  return d; }\n'
      + 'void main() {\n  vec3 rd = normalize(vW - cameraPosition), g = cameraPosition - uF.xyz; vec2 w = uD.xy;\n'
      + '  vec3 o = vec3(-dot(g.xz, w), g.y, g.z * w.x - g.x * w.y), d = vec3(-dot(rd.xz, w), rd.y, rd.z * w.x - rd.x * w.y); d += vec3(lessThan(abs(d), vec3(1e-5))) * 2e-5;\n'
      + '  vec3 t0 = (uLo - o) / d, t1 = (uHi - o) / d, mn = min(t0, t1), mx = max(t0, t1); float a = max(max(mn.x, mn.y), max(mn.z, 0.04)), b = min(min(mx.x, mx.y), mx.z);\n'
      /* (the world before it: a wall, a door\'s frame, a bed) */
      + '  float zb = 1e3; if (uK.w > 0.5) { float z = texture(uDepth, gl_FragCoord.xy / uRes).r * 2.0 - 1.0; zb = projectionMatrix[3][2] / (z + projectionMatrix[2][2]) / max(0.05, -(viewMatrix * vec4(rd, 0.0)).z); b = min(b, zb); }\n'
      + '  if (b <= a) discard;\n  float st = (b - a) / 28.0, j = 0.15 + 0.7 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); vec4 c = vec4(0.0);\n'
      + '  for (int i = 0; i < 28; i++) { float t = a + st * (float(i) + j), hot, fr; vec3 q = o + d * t; float k = body(q, hot, fr); if (k <= 0.002) continue;\n'
      /* (it thins out where it meets a floor, a bed, a curtain, and before its own box ends: cut there, it had a ruler's edge in endings C and D) */
      + '    k *= smoothstep(0.10, 0.42, t) * (1.0 - smoothstep(uK.z - 0.35, uK.z + 0.35, t)) * smoothstep(0.0, uK.y < 0.5 ? 0.22 : 0.05, zb - t); if (uK.y < 0.5) { vec3 e = min(q - uLo, uHi - q); k *= smoothstep(0.0, 0.20, min(min(e.x, e.z), uHi.y - q.y)); }\n'
      + '    float al = 1.0 - exp(-k * st * 8.5); vec3 col = mix(vec3(0.050, 0.012, 0.014), vec3(0.010, 0.006, 0.008), k) + vec3(0.56, 0.026, 0.020) * hot + vec3(0.30, 0.050, 0.020) * min(1.4, hot * hot * hot) + vec3(0.405, 0.063, 0.046) * fr; c.rgb += (1.0 - c.a) * al * col; c.a += (1.0 - c.a) * al; if (c.a > 0.985) break; }\n'
      + '  if (c.a < 0.003) discard; oC = c * uK.x; }';
    /* a body of smoke: 'thing', 'door' */
    function smokeVol(name) {
      if (ctx.visionLayer == null) return null;
      if (!SMK.box) { SMK.box = new THREE.BoxGeometry(1, 1, 1); SMK.box.deleteAttribute('uv'); SMK.box.deleteAttribute('normal'); owned.push(SMK.box); }
      const U = { tN: { value: smokeGrain() }, uDepth: SMK.dep ? SMK.dep.uDepth : { value: null }, uRes: SMK.dep ? SMK.dep.uRes : { value: new THREE.Vector2(1, 1) }, uF: { value: new THREE.Vector4() }, uD: { value: new THREE.Vector4(0, 1, 1, 0) }, uK: { value: new THREE.Vector4(0, 0, 0, SMK.dep ? 1 : 0) }, uFc: { value: 0 }, uLo: { value: new THREE.Vector3() }, uHi: { value: new THREE.Vector3() } };
      const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SMKV, fragmentShader: SMKF, uniforms: U, side: THREE.BackSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor });
      m.toneMapped = false; m.fog = false; mats.push(m); const q = new THREE.Mesh(SMK.box, m); q.name = name; q.frustumCulled = false; q.visible = false; q.layers.set(ctx.visionLayer); const V = { q, U }; SMK.vols.push(V); return V;
    }
    /* laid: where its foot is, the way it comes (unit), how far drawn out, how wide, how strong, its clock; `kind` as above; `reach` how far his sight has come */
    function smokeLay(V, kind, x, y, z, dx, dz, rush, wide, k, t, reach, face = 0) {
      if (!V) return; const on = k > 0.004 && reach > 0.02; V.q.visible = on; if (!on) return; const U = V.U, lo = U.uLo.value, hi = U.uHi.value;
      if (kind === 1) { lo.set(-0.55, 0.0, -0.56); hi.set(1.05, 2.54, 0.56); } else if (kind === 2) { lo.set(-0.50, 0.0, -0.56); hi.set(0.02, 0.62, 0.56); }
      else { const w = 0.62 * wide + 0.12; lo.set(-(0.30 + 0.40 * (1 - rush)) * Math.max(1, wide * 0.8) - 0.08, 0.0, -w); hi.set(rush > 0.01 ? 0.70 + 1.25 * rush : 0.62 * wide, 2.12, w); }
      U.uF.value.set(x, y, z, rush); U.uD.value.set(dx, dz, wide, t); U.uK.value.set(k, kind, reach, SMK.dep ? 1 : 0); U.uFc.value = face;
      const a = (lo.x + hi.x) / 2, sx = hi.x - lo.x, sy = hi.y - lo.y, sz = hi.z - lo.z, c = (lo.z + hi.z) / 2; V.q.position.set(x - dx * a - dz * c, y + (lo.y + hi.y) / 2, z - dz * a + dx * c); V.q.scale.set(sx, sy, sz); V.q.rotation.set(0, Math.atan2(dz, -dx), 0);
    }

    /* SPARKS: `A` where they leave and how long ago, `B` the way and how far, `C` their colour and strength, `E` how wide they spread, how long he blows, how long one lives, what they are (0 a breath, 1 what flies with the thing) */
    const SPKN = 300;
    const SPKV = 'precision highp float;\nuniform mat4 viewMatrix, projectionMatrix;\nuniform vec4 uA, uB, uC, uE;\nuniform vec2 uV;\nin vec3 position;\nin vec4 aS, aR;\nout vec3 vQ;\nout float vA;\n'
      + 'vec3 at(float t) { vec3 d = uB.xyz, s = normalize(vec3(-d.z, 0.0, d.x) + vec3(1e-5, 0.0, 0.0)), u = cross(s, d); vec2 c = vec2(aS.w, aR.z) * 2.0 - 1.0; c *= 0.40 + 0.60 * abs(c);\n'
      + '  if (uE.w > 0.5) { float a = 6.2832 * aS.y + t * (2.0 + 3.0 * aS.z), r = uE.x * (0.35 + 0.75 * aR.y); return uA.xyz + s * cos(a) * r + d * (sin(a) * r * 0.6 - uB.w * t * (0.5 + aR.z)) + vec3(0.0, 0.15 + 1.75 * aS.w + 0.35 * t, 0.0); }\n'
      + '  float e = 1.0 - exp(-t * (1.5 + 1.9 * aS.y)), w = 0.022 + uE.x * e * (0.55 + 0.45 * e); vec3 p = uA.xyz + d * uB.w * (0.42 + 0.72 * aS.z) * e + s * c.x * w + u * c.y * w * 0.72;\n'
      + '  return p + 0.075 * e * vec3(sin(t * 5.1 + 40.0 * aR.y), 0.9 * sin(t * 6.3 + 40.0 * aR.z) + 0.6 * e, sin(t * 4.7 + 40.0 * aR.w)); }\n'
      + 'void main() { float T = uA.w, life = uE.z * (0.55 + 0.75 * aR.w), t, k;\n'
      + '  if (uE.w > 0.5) { t = fract(T / life + aS.x) * life; k = aR.w > 0.34 ? 0.0 : sin(3.1416 * t / life); } else { t = T - aS.x * uE.y; k = t <= 0.0 || t >= life ? 0.0 : min(1.0, t / 0.05) * pow(1.0 - t / life, 0.9) * (0.62 + 0.38 * sin(t * 21.0 + 50.0 * aR.z)); }\n'
      + '  vQ = vec3(0.0); vA = 0.0; if (k <= 0.002) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }\n'
      + '  mat4 VP = projectionMatrix * viewMatrix; vec4 c1 = VP * vec4(at(t), 1.0), c0 = VP * vec4(at(max(0.0, t - (uE.w > 0.5 ? 0.022 : 0.0065))), 1.0); if (c1.w < 0.06 || c0.w < 0.06) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }\n'
      + '  vec2 h = uV * 0.5, a = c1.xy / c1.w * h, b = c0.xy / c0.w * h, g = a - b; float l = length(g); vec2 dir = l > 0.01 ? g / l : vec2(1.0, 0.0);\n'
      + '  float r = mix(0.0010, 0.0030, aR.x * aR.x * aR.x), px = max(0.85, 2.2 * r * projectionMatrix[1][1] * h.y / c1.w); k *= min(1.0, 1.9 * r * projectionMatrix[1][1] * h.y / c1.w + 0.30);\n'
      + '  float e = min(min(l, uV.y * 0.09) * 0.5 / px, uE.w > 0.5 ? 9.0 : 1.1); vQ = vec3(position.x * (1.0 + e), position.y, e); vA = k * uC.w * mix(1.0, 0.72, min(1.0, e * 0.12)) * smoothstep(0.10, 0.45, c1.w);\n'
      + '  vec2 p = (a + b) * 0.5 + (dir * vQ.x + vec2(-dir.y, dir.x) * vQ.y) * px; gl_Position = vec4(p / h * c1.w, c1.z, c1.w); }';
    const SPKF = 'precision highp float;\nuniform vec4 uC;\nuniform sampler2D uDepth;\nuniform vec3 uRes;\nin vec3 vQ;\nin float vA;\nout vec4 oC;\nvoid main() { if (uRes.z > 0.5 && gl_FragCoord.z > texture(uDepth, gl_FragCoord.xy / uRes.xy).r + 0.00002) discard; vec2 q = vec2(max(abs(vQ.x) - vQ.z, 0.0), vQ.y); float r = dot(q, q); if (r >= 1.0) discard; float i = (1.0 - r) * (1.0 - r), a = min(1.0, vA * i); oC = vec4(mix(uC.rgb, vec3(1.0, 0.97, 0.86), 0.55 * i * i * min(1.0, vA)) * a, a); }';
    function sparkMake(name, vis) {
      if (!SMK.quad) { const g = SMK.quad = new THREE.InstancedBufferGeometry(), r = rng(53611); owned.push(g); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = SPKN; for (const k of ['aS', 'aR']) g.setAttribute(k, new THREE.InstancedBufferAttribute(Float32Array.from({ length: SPKN * 4 }, () => r()), 4)); }
      const U = { uA: { value: new THREE.Vector4() }, uB: { value: new THREE.Vector4(0, 0, -1, 1) }, uC: { value: new THREE.Vector4(1, 0.72, 0.28, 0) }, uE: { value: new THREE.Vector4(0.3, 0.5, 1, 0) }, uV: { value: new THREE.Vector2(780, 1688) }, uDepth: vis && SMK.dep ? SMK.dep.uDepth : { value: null }, uRes: { value: new THREE.Vector3(1, 1, 0) } };
      const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SPKV, fragmentShader: SPKF, uniforms: U, transparent: true, depthTest: !vis, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: vis ? THREE.OneFactor : THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
      m.toneMapped = false; m.fog = false; mats.push(m); const q = new THREE.Mesh(SMK.quad, m); q.name = name; q.frustumCulled = false; q.visible = false; q.renderOrder = 6; if (vis) q.layers.set(ctx.visionLayer); const S = { q, U, vis }; SMK.sparks.push(S); return S;
    }
    function sparkLay(S, T, from, dir, reach, wide, blow, life, k, col, kind = 0) {
      if (!S) return; const on = k > 0.004 && (kind === 1 || (T >= 0 && T < blow + life * 1.3)); S.q.visible = on; if (!on) return; const U = S.U; U.uA.value.set(from[0], from[1], from[2], T); U.uB.value.set(dir[0], dir[1], dir[2], reach); U.uE.value.set(wide, blow, life, kind); U.uC.value.set(col[0], col[1], col[2], k);
      { const W = (typeof innerWidth === 'number' && innerWidth > 0 ? innerWidth : 390) * Math.min(2, (typeof devicePixelRatio === 'number' && devicePixelRatio) || 1) * (S.vis ? 0.5 : 1); U.uV.value.set(W, W / Math.max(0.2, camera.aspect)); if (S.vis && SMK.dep) U.uRes.value.set(SMK.dep.uRes.value.x, SMK.dep.uRes.value.y, 1); } }
    /* THE BREATH ITSELF, walked through from the eye as the smoke is: `uA` his lips and how long ago he began, `uB` the way and how far it can go, `uK` its strength, how far it hides what is behind it, whether the world's depth is known (his open sight), how gentle; `uW` the corridor's two walls and 508's open doorway (the middle, half its width; 0: no walls here): what goes in at the door is seen through the door alone */
    const BRF = 'precision highp float;\nprecision highp sampler3D;\nuniform mat4 viewMatrix, projectionMatrix;\nuniform vec3 cameraPosition;\nuniform sampler3D tN;\nuniform sampler2D uDepth;\nuniform vec2 uRes;\nuniform vec4 uA, uB, uK, uW;\nuniform vec3 uLo, uHi;\nin vec3 vW;\nout vec4 oC;\n'
      + 'float n3(vec3 p) { return texture(tN, p).r; }\nfloat sq(float x) { return x * x; }\nfloat ridge(float m) { return pow(1.0 - abs(2.0 * m - 1.0), 2.6); }\n'
      + 'float plume(vec3 p, float fr, float tl) {\n  float T = uA.w, x = max(p.x, 0.0), rad = (0.016 + mix(0.150, 0.235, uK.w) * pow(x + 1e-4, 0.85)) * (1.0 + 0.42 * exp(-sq((p.x - fr + 0.17) / 0.17)));\n'
      + '  float r = length(vec2(p.y - 0.035 * x * sin(p.x * 4.1 - T * 6.0) - 0.05 * x * x, p.z - 0.035 * x * cos(p.x * 3.3 - T * 5.0))) / rad, f = min(1.0 - r, min((p.x - tl) * 2.6 / (0.35 + x * 0.6), (fr - p.x) * 3.2)); if (f < -0.9) return 0.0;\n'
      + '  float a = n3(vec3((p.x - fr * 0.78) * 0.62, p.y * 0.93 - T * 0.14, p.z * 0.93 + 0.2)), b = n3(vec3((p.x - fr * 0.66) * 1.75 + a * 0.35, p.z * 2.45 + a * 0.5, p.y * 2.45 - T * 0.25)), n = a * 0.54 + b * 0.46;\n'
      + '  float d = smoothstep(0.02, 0.85, f + (n - 0.5) * 2.4); if (d <= 0.0) return 0.0; d *= 0.12 / (0.085 + rad) * exp(-1.9 * max(0.0, T - 0.42));\n'
      /* (threads: thin sheets of it, drawn out along the way he blows) */
      + '  return d * (0.19 + 1.57 * (0.65 * ridge(n3(vec3((p.x - fr * 0.70) * 0.50 + b * 0.22, p.y * 2.6 - T * 0.20 + a * 0.55 + p.x * 0.15, p.z * 2.6 + a * 0.35))) + 0.55 * ridge(n3(vec3((p.x - fr * 0.62) * 0.95 + a * 0.3, p.z * 4.6 + b * 0.5, p.y * 4.6 - T * 0.3))))); }\n'
      + 'void main() {\n  vec3 rd = normalize(vW - cameraPosition), g = cameraPosition - uA.xyz, dr = uB.xyz, sd = normalize(cross(dr, vec3(0.0, 1.0, 0.0))), up = cross(sd, dr);\n'
      + '  vec3 o = vec3(dot(g, dr), dot(g, up), dot(g, sd)), d = vec3(dot(rd, dr), dot(rd, up), dot(rd, sd)); d += vec3(lessThan(abs(d), vec3(1e-5))) * 2e-5;\n'
      + '  vec3 t0 = (uLo - o) / d, t1 = (uHi - o) / d, mn = min(t0, t1), mx = max(t0, t1); float a = max(max(mn.x, mn.y), max(mn.z, 0.05)), b = min(min(mx.x, mx.y), mx.z), zb = 1e3, T = uA.w;\n'
      + '  if (uK.z > 0.5) { float z = texture(uDepth, gl_FragCoord.xy / uRes).r * 2.0 - 1.0; zb = projectionMatrix[3][2] / (z + projectionMatrix[2][2]) / max(0.05, -(viewMatrix * vec4(rd, 0.0)).z); }\n'
      + '  if (uW.w > 0.0) { float x = abs(rd.x) < 1e-5 ? 1e-5 : rd.x, l = (uW.x - cameraPosition.x) / x, m = (uW.y - cameraPosition.x) / x; if (l > 0.02) zb = min(zb, l); vec3 h = cameraPosition + rd * m; if (m > 0.02 && (abs(h.z - uW.z) > uW.w || h.y > 2.06)) zb = min(zb, m); }\n'
      + '  b = min(b, zb); if (b <= a) discard;\n  float fr = uB.w * (1.0 - exp(-1.7 * T)), tl = uB.w * 0.90 * (1.0 - exp(-1.7 * max(0.0, T - 0.55))) - 0.03, st = (b - a) / 22.0, j = 0.1 + 0.8 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); vec4 c = vec4(0.0);\n'
      + '  for (int i = 0; i < 22; i++) { float t = a + st * (float(i) + j), k = plume(o + d * t, fr, tl); if (k <= 0.002) continue; k *= smoothstep(0.06, 0.30, t) * smoothstep(0.0, 0.14, zb - t); float al = 1.0 - exp(-k * st * 8.5);\n'
      + '    c.rgb += (1.0 - c.a) * al * mix(vec3(0.88, 0.55, 0.16), vec3(1.0, 0.84, 0.44), min(1.0, k * 0.9)); c.a += (1.0 - c.a) * al; if (c.a > 0.98) break; }\n'
      + '  if (c.a < 0.003) discard; oC = vec4(c.rgb, c.a * uK.y) * uK.x; }';
    function plumeMake(name, vis) {
      if (!SMK.box) { SMK.box = new THREE.BoxGeometry(1, 1, 1); SMK.box.deleteAttribute('uv'); SMK.box.deleteAttribute('normal'); owned.push(SMK.box); }
      const U = { tN: { value: smokeGrain() }, uDepth: vis && SMK.dep ? SMK.dep.uDepth : { value: null }, uRes: vis && SMK.dep ? SMK.dep.uRes : { value: new THREE.Vector2(1, 1) }, uA: { value: new THREE.Vector4() }, uB: { value: new THREE.Vector4(0, 0, -1, 1) }, uK: { value: new THREE.Vector4() }, uW: { value: new THREE.Vector4() }, uLo: { value: new THREE.Vector3() }, uHi: { value: new THREE.Vector3() } };
      const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SMKV, fragmentShader: BRF, uniforms: U, side: vis ? THREE.BackSide : THREE.FrontSide, transparent: true, depthTest: !vis, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: vis ? THREE.OneFactor : THREE.ZeroFactor, blendDstAlpha: vis ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor });
      m.toneMapped = false; m.fog = false; mats.push(m); const q = new THREE.Mesh(SMK.box, m); q.name = name; q.frustumCulled = false; q.visible = false; q.renderOrder = 5; if (vis) q.layers.set(ctx.visionLayer); const V = { q, U, vis, m4: new THREE.Matrix4(), a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3() }; SMK.vols.push(V); return V;
    }
    /* laid at its time `T` since he began, from his lips along `dir`, `reach` how far it can go, `gentle` for one he blesses, close to him: wider, slower to be seen through */
    function plumeLay(V, T, from, dir, reach, k, gentle, wall) {
      if (!V) return; const on = k > 0.004 && T > 0.01 && T < 1.5; V.q.visible = on; if (!on) return; const U = V.U, lo = U.uLo.value, hi = U.uHi.value, dr = V.a.set(dir[0], dir[1], dir[2]).normalize(), sd = V.b.set(-dr.z, 0, dr.x).normalize(), up = V.c.crossVectors(sd, dr);
      const fr = reach * (1 - Math.exp(-1.7 * T)), tl = Math.max(0, reach * 0.90 * (1 - Math.exp(-1.7 * Math.max(0, T - 0.55))) - 0.03), rm = (0.016 + (0.150 + 0.085 * gentle) * Math.pow(fr, 0.85)) * 1.75; lo.set(tl - 0.02, -rm, -rm); hi.set(fr + 0.10, rm + 0.05 * fr * fr, rm);
      U.uA.value.set(from[0], from[1], from[2], T); U.uB.value.set(dr.x, dr.y, dr.z, reach); U.uK.value.set(k, V.vis ? 0.85 : 0.45, V.vis && SMK.dep ? 1 : 0, gentle); if (wall) U.uW.value.set(wall[0], wall[1], wall[2], wall[3]); else U.uW.value.w = 0;
      const cx = (lo.x + hi.x) / 2, cy = (lo.y + hi.y) / 2; V.q.position.set(from[0] + dr.x * cx + up.x * cy, from[1] + dr.y * cx + up.y * cy, from[2] + dr.z * cx + up.z * cy); V.q.quaternion.setFromRotationMatrix(V.m4.makeBasis(dr, up, sd)); V.q.scale.set(hi.x - lo.x, hi.y - lo.y, hi.z - lo.z);
      /* (the lens inside its box, close to his face: the box's far side is drawn then, whatever stands before it) */
      if (!V.vis) { const e = camera.matrixWorld.elements, x = e[12] - from[0], y = e[13] - from[1], z = e[14] - from[2], a = x * dr.x + y * dr.y + z * dr.z, b = x * up.x + y * up.y + z * up.z, c = x * sd.x + z * sd.z, inn = a > lo.x - 0.12 && a < hi.x + 0.12 && b > lo.y - 0.12 && b < hi.y + 0.12 && Math.abs(c) < rm + 0.12; V.q.material.side = inn ? THREE.BackSide : THREE.FrontSide; V.q.material.depthTest = !inn; }
    }
    /* THE LIGHT OF HIS BREATH on what it passes (the paint's own program, uBR in b_worldl_light.js): it goes with the thick of the sparks, and is out with them */
    function breathLight(T, from, dir, reach, k) { const B = RLU.uBR.value; if (!(k > 0) || !(T >= 0 && T < 1.5)) { B.w = 0; return; } const e = 1 - Math.exp(-Math.max(0, T - 0.10) * 2.3), s = reach * 0.78 * e; B.set(from[0] + dir[0] * s, from[1] + dir[1] * s + 0.02, from[2] + dir[2] * s, 0.62 * k * Math.min(1, T / 0.14) * Math.pow(Math.max(0, 1 - T / 1.5), 1.2)); }
