B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/'
p=B+'parts/c_zzbridge.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
# ---- the panes: a cell of their own, and the tunnel's others
rep("""        out.push({ i, t, gap: st,""","""        out.push({ i, cell: i, lum: 1, t, gap: st,""")
rep("""      out[n - 1].t = T.burn; out[n - 1].z = R.Z(T.burn);
      return out;""","""      out[n - 1].t = T.burn; out[n - 1].z = R.Z(T.burn);
      /* and from the tenth on, others of the season hung round each of them, more and more, so that the way closes into a tunnel of them */
      const rr = rng(55719), tx = R.nar ? 0.90 : 1.80, ty = R.nar ? 1.45 : 1.22;
      for (let i = 9; i < n - 1; i++) { const p = out[i], m = i < 11 ? 1 : i < 14 ? 2 : i < 18 ? 3 : 4, a0b = Math.atan2(p.oy, p.ox);
        for (let j = 1; j <= m; j++) { const a = a0b + j * 6.28318 / (m + 1) + (rr() - 0.5) * 0.55, k = 1.06 + 0.34 * rr(), ox = Math.cos(a) * tx * k, oy = Math.sin(a) * ty * k, h = p.h * (0.62 + 0.34 * rr());
          out.push({ i, cell: (i + 7 * j + 4) % 24, lum: 0.62, t: p.t, gap: p.gap, x: R.X(p.t) + ox, y: R.Y(p.t) + oy, z: p.z + (rr() - 0.5) * 1.6, w: h * 16 / 9, h, ry: -Math.atan2(ox, 2.1) * (R.nar ? 0.8 : 1.0), rx: Math.atan2(oy, 3.2) * 0.8, rz: 0.14 * (rr() - 0.5), ox, oy, d: 1, extra: true }); } }
      return out;""")
rep("""PN.forEach((p, i) => { const S = SEASON55[i] || ['', 1.2, 60, 0.55, 0.3, 0.3, 0.32]; A.set([p.x, p.y, p.z, i], i * 4); Bz.set([p.ry, p.rx, p.rz, S[3]], i * 4); C.set([p.w, p.h, S[1], S[2]], i * 4); D.set([S[4], S[5], S[6], i === n - 1 ? 1 : 0], i * 4); });""",
"""PN.forEach((p, i) => { const S = SEASON55[p.cell] || ['', 1.2, 60, 0.55, 0.3, 0.3, 0.32]; A.set([p.x, p.y, p.z, p.cell], i * 4); Bz.set([p.ry, p.rx, p.rz, S[3]], i * 4); C.set([p.w, p.h, S[1], S[2]], i * 4); D.set([S[4], S[5], S[6], p.lum], i * 4); });""")
rep("sin(uT * 0.55 + iA.w * 1.7) * 0.012 * (1.0 - iD.w)","sin(uT * 0.55 + iA.w * 1.7 + iA.x) * 0.012 * step(iA.w, 23.5)")
# ---- the picture behind the glass: half way between a picture and a window, found by steps and then by halving
rep("""            '  vec3 d = vP - vE; vec2 sl = d.xy / max(-d.z, 0.03); float bev = 1.0 - smoothstep(0.0, 0.032, eb);',
            '  vec2 bn2 = ed.x < ed.y ? vec2(sign(vP.x), 0.0) : vec2(0.0, sign(vP.y)); sl += bn2 * bev * -0.5;',""",
"""            '  float D0 = 0.5 * vC.y / vTan; vec3 d = vP - vE; vec2 s0 = vP.xy / D0, ds = d.xy / max(-d.z, 0.03) - s0; ds *= 0.66 / (1.0 + 0.75 * length(ds)); vec2 sl = s0 + ds; float bev = 1.0 - smoothstep(0.0, 0.032, eb);',
            '  vec2 bn2 = ed.x < ed.y ? vec2(sign(vP.x), 0.0) : vec2(0.0, sign(vP.y)); sl += bn2 * bev * -0.35;',""")
rep("float D0 = 0.5 * vC.y / vTan, zn = vC.z, zf = vC.w,","float zn = vC.z, zf = vC.w,")
rep("""            '    vec2 hit = uv; if (uFlip < 0.5) { float pi = iN, pg = -1.0; vec2 pu = uv; bool done = false;',
            '      for (int k = 0; k < 14; k++) { float f = (float(k) + 1.0) / 14.0, ip = mix(iN, iF, f), zp = 1.0 / ip; vec2 xy = vP.xy + sl * (zp * s - D0), u = xy / (s * zp * fr) + 0.5; float is = mix(iF, iN, depthAt(u, c)), g = is - ip;',
            '        if (g >= 0.0 && !done) { float w = clamp(-pg / max(g - pg, 1e-5), 0.0, 1.0); hit = mix(pu, u, k == 0 ? 1.0 : w); done = true; } if (!done) { pg = g; pu = u; pi = ip; hit = u; } } }',""",
"""            '    vec2 hit = uv; if (uFlip < 0.5) { float a = iN, b = iF; int NS = vD > 9.0 ? 8 : 18; for (int k = 0; k < 18; k++) { if (k >= NS) break; float ip = mix(iN, iF, (float(k) + 1.0) / float(NS)), zp = 1.0 / ip; vec2 u = (vP.xy + sl * (zp * s - D0)) / (s * zp * fr) + 0.5; if (mix(iF, iN, depthAt(u, c)) >= ip) { b = ip; break; } a = ip; }',
            '      for (int k = 0; k < 6; k++) { float ip = 0.5 * (a + b), zp = 1.0 / ip; vec2 u = (vP.xy + sl * (zp * s - D0)) / (s * zp * fr) + 0.5; if (mix(iF, iN, depthAt(u, c)) >= ip) b = ip; else a = ip; } float zp = 1.0 / b; hit = (vP.xy + sl * (zp * s - D0)) / (s * zp * fr) + 0.5; }',""")
rep("if (vAv.a > 0.5) fl = 0.86 + 0.34 * bn(vec2(uT * 7.0, 3.3)); col *= fl * 1.22; }","if (vI > 23.5) fl = 0.86 + 0.34 * bn(vec2(uT * 7.0, 3.3)); col *= fl * 1.18 * vAv.a; }")
rep("col *= 0.62 * exp(-dp * 0.20); gl_FragColor = vec4(col, 1.0); } else","col *= 0.80 * exp(-dp * 0.13); gl_FragColor = vec4(col, 1.0); } else")
# ---- the panes' light in the air, and the same light lying in the water
rep("""PN.forEach((p, i) => { const S = SEASON55[i] || ['', 1.2, 60, 0.55, 0.3, 0.3, 0.32]; A.set([p.x, p.y, p.z - 0.22, p.h], i * 4); C.set([S[4], S[5], S[6], p.w], i * 4); });""",
"""PN.forEach((p, i) => { const S = SEASON55[p.cell] || ['', 1.2, 60, 0.55, 0.3, 0.3, 0.32]; A.set([p.x, p.y, p.z - 0.22, p.h], i * 4); C.set([S[4] * p.lum, S[5] * p.lum, S[6] * p.lum, p.w], i * 4); });""")
rep("""        const m = keep(new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
          vertexShader: 'attribute vec4 iA, iC; uniform vec3 uEye; varying vec2 vQ; varying vec3 vC; void main() { vQ = position.xy * 2.0; float d = distance(uEye, iA.xyz); vC = iC.rgb * exp(-d * d / 2300.0) * mix(0.35, 1.0, smoothstep(30.0, 6.0, d)); vec4 v = viewMatrix * vec4(iA.xyz, 1.0); v.xy += position.xy * vec2(iC.a, iA.w) * vec2(2.3, 2.7); gl_Position = projectionMatrix * v; }',
          fragmentShader: 'varying vec2 vQ; varying vec3 vC; void main() { float r = length(vQ), a = pow(max(0.0, 1.0 - r), 2.2); gl_FragColor = vec4(vC * a * 0.55, 1.0); }' }));
        const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = 2; SC.add(q); }""",
"""        for (const flip of [1, 0]) { const m = keep(new THREE.ShaderMaterial({ uniforms: Object.assign({}, U, { uFlip: { value: flip } }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
          vertexShader: 'attribute vec4 iA, iC; uniform vec3 uEye; uniform float uFlip, uWater; varying vec2 vQ; varying vec3 vC; void main() { vQ = position.xy * 2.0; float d = distance(uEye, iA.xyz); vC = iC.rgb * exp(-d * d / 2300.0) * mix(0.35, 1.0, smoothstep(30.0, 6.0, d)) * mix(1.0, 0.7, uFlip); vec3 c = iA.xyz; if (uFlip > 0.5) c.y = 2.0 * uWater - c.y; vec4 v = viewMatrix * vec4(c, 1.0); v.xy += position.xy * vec2(iC.a, iA.w) * vec2(2.3, 2.7 + 1.6 * uFlip); gl_Position = projectionMatrix * v; }',
          fragmentShader: 'varying vec2 vQ; varying vec3 vC; void main() { float r = length(vQ), a = pow(max(0.0, 1.0 - r), 2.2); gl_FragColor = vec4(vC * a * 0.50, 1.0); }' }));
          const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = flip ? 0.5 : 2; SC.add(q); } }
      /* ---- THE FIRST FIRE OF ALL, a long way off, from the moment the glass opens: one warm star low over the water where the way goes, and its road of light on the water */
      { const g = keep(new THREE.PlaneGeometry(1, 1)), L = PN[24];
        for (const flip of [1, 0]) { const m = keep(new THREE.ShaderMaterial({ uniforms: Object.assign({}, U, { uFlip: { value: flip }, uAt: { value: new V3(L.x, L.y, L.z - 0.5) } }), transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
          vertexShader: 'uniform vec3 uEye, uAt; uniform float uFlip, uWater; varying vec2 vQ; varying float vD; void main() { vQ = position.xy * 2.0; vD = distance(uEye, uAt); vec3 c = uAt; if (uFlip > 0.5) c.y = 2.0 * uWater - c.y; vec4 v = viewMatrix * vec4(c, 1.0); float s = 3.2 + vD * 0.085; v.xy += position.xy * s * mix(vec2(1.0), vec2(0.55, 2.6), uFlip); gl_Position = projectionMatrix * v; }',
          fragmentShader: ['uniform float uT, uFlip; varying vec2 vQ; varying float vD;', BRNOISE, 'void main() { float r = length(vQ), f = 0.82 + 0.36 * bn(vec2(uT * 6.0, 1.7)); float core = exp(-r * r * mix(26.0, 60.0, smoothstep(10.0, 90.0, vD))), halo = pow(max(0.0, 1.0 - r), 2.6); vec3 c = vec3(1.0, 0.50, 0.17) * halo * 0.34 + vec3(1.0, 0.78, 0.46) * core * 0.95; gl_FragColor = vec4(c * f * mix(1.0, 0.55, uFlip) * smoothstep(1.5, 9.0, vD), 1.0); }'].join('\\n') }));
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
            '  vL = vec3(0.30 + 0.70 * f, g1 + g2, 0.0); vL *= exp(-vD * vD / 900.0) * smoothstep(0.22, 0.55, vD); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }'].join('\\n'),
          fragmentShader: ['uniform sampler2D tAt; uniform float uHave; varying vec2 vU; varying vec3 vL; varying float vI, vK, vD;', 'void main() { vec3 c = vec3(0.10, 0.13, 0.16); if (uHave > 0.5) { vec2 ce = vec2(mod(vI + 0.01, 5.0), floor((vI + 0.01) / 5.0)); ce.x = floor(ce.x); c = textureLod(tAt, (ce * vec2(512.0, 288.0) + vec2(vU.x * 512.0, (1.0 - vU.y) * 288.0)) / vec2(2560.0, 2160.0), 1.5).rgb; }',
            '  c = c * vL.x * 0.95 + vec3(0.70, 0.84, 1.0) * vL.y * 1.5; c += vec3(0.45, 0.60, 0.70) * smoothstep(0.90, 0.99, vK) * vL.x * 0.45; gl_FragColor = vec4(c, 1.0); }'].join('\\n') }));
        const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = 4; SC.add(q); }""")
# ---- the black water: a black mirror
rep("float re = 0.05 + 0.95 * pow(1.0 - ct, 3.2);","float re = 0.34 + 0.66 * pow(1.0 - ct, 2.2);")
rep("1.0 - re * 0.92 * far); }'","1.0 - re * 0.96 * (0.25 + 0.75 * far)); }'")
# ---- the dust seen
rep("[0.42, 0.50, 0.60], 2.1);","[0.62, 0.74, 0.90], 3.0);")
# ---- the opening's lip: wet, thin, even
rep("w = 0.055 * (bn(vL * 7.0 + uT * 0.5) - 0.5) + 0.030 * (bn(vL * 19.0 - uT * 0.8) - 0.5)","w = 0.060 * (bn(vL * 3.6 + uT * 0.45) - 0.5) + 0.012 * (bn(vL * 9.0 - uT * 0.7) - 0.5)")
rep("float o = smoothstep(0.0, 0.05, f), lip = exp(-(f - 0.012) * (f - 0.012) / 0.00042)","float o = smoothstep(0.0, 0.022, f), lip = exp(-(f - 0.008) * (f - 0.008) / 0.000075)")
rep("(lip * 0.55 + slope * sp * 0.75 + slope * 0.035)","(lip * 0.85 + slope * sp * 0.75 + slope * 0.035)")
# ---- the wave as the lens comes through: bent light, one thin bright line, no fog
rep("uWave.y * (0.30 * exp(-x1 * x1) + 0.12 * exp(-x2 * x2)) * smoothstep(0.02, 0.2, uWave.x);","uWave.y * (0.16 * exp(-x1 * x1 * 22.0) + 0.07 * exp(-x2 * x2 * 14.0)) * smoothstep(0.02, 0.2, uWave.x);")
# ---- the door's light: on the wall round it, behind its frame, never over the glass
rep("makeTranslation(0, 0, 0.055)); hq.renderOrder = 3;","makeTranslation(0, 0, -0.012)); hq.renderOrder = 0;")
# ---- every drawing of the film made once while the screen is still black, so no shader is built while it is watched
rep("ring(0, T.k1, -0.17,","const warm = t < 0.3; if (warm) { mine.phone.visible = mine.table.visible = true; }\n          ring(0, T.k1, -0.17,")
rep("fs.visible = inside; pq.matrixWorldNeedsUpdate = true;","fs.visible = inside || warm; pq.matrixWorldNeedsUpdate = true;")
rep("for (const p of PN) { if (p.i > 9) break;","for (const p of PN) { if (p.i > 9 || p.extra) break;")
open(p,'w',encoding='utf-8').write(s); print('ok', len(s))
