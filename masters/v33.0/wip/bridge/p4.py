B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/'
p=B+'parts/c_zzbridge.js'; s=open(p,encoding='utf-8').read()
a=s.index("      /* ---- THE TELEPHONE at the end of it all"); b=s.index("      /* ================ IN HIS ROOM: the glass as a door.")
NEW = r"""      /* ---- THE TELEPHONE at the end of it all, lying on a dark varnished table, its screen up, seen low and out of focus as a lens sees a thing it has not found yet: so its number is eight soft
         round lights and never a number (no digit is drawn anywhere), and its keys twelve more, and a key glows as each of the eight comes on: somebody is pressing them, and nobody is there */
      const PH = { z: R.Z(T.cut) - 0.262, x: R.X(T.cut), y: R.Y(T.cut) - 0.152 };
      { const tg = keep(new THREE.PlaneGeometry(3.2, 3.2)); tg.rotateX(-Math.PI / 2);
        const tm = keep(new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
          vertexShader: 'uniform vec3 uEye; varying vec3 vP, vV; void main() { vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vV = uEye - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
          fragmentShader: ['uniform float uPhone, uLit, uSoft, uT; varying vec3 vP, vV;', BRNOISE,
            'float rb(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }',
            'const vec2 BD = vec2(0.0362, 0.0752); const float HT = 0.0082;',
            'void main() { vec2 p = vP.xz; vec3 v = normalize(vV); vec2 st = v.xz / max(v.y, 0.04); float w = 0.0014 + 0.0016 * uSoft;',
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
            '  float shd = exp(-max(side, 0.0) / 0.006) * 0.55; c *= 1.0 - shd; c = mix(c, vec3(0.010, 0.013, 0.018) + vec3(0.09, 0.12, 0.17) * smoothstep(0.004, 0.0, abs(top)) * 0.9, body);',
            '  vec2 sc = BD - vec2(0.0024); float scr = rb(pt, sc, 0.0066), on = 1.0 - smoothstep(-w * 1.3, w * 1.3, scr); vec3 ui = mix(vec3(0.040, 0.066, 0.115), vec3(0.066, 0.100, 0.165), smoothstep(0.07, -0.07, pt.y)) * (1.0 + 0.25 * uLit / 8.0);',
            '  float bar = 1.0 - smoothstep(0.0, 0.004 + w, rb(pt - vec2(0.0, -0.0445), vec2(0.0290, 0.0058), 0.004)); ui += vec3(0.10, 0.15, 0.24) * bar * 0.55; c = mix(c, ui, on * face);',
            '  float e = max(abs(p.x), abs(p.y)) / 1.6, fog = exp(-dot(vV, vV) * 0.05); gl_FragColor = vec4(c * uPhone * (1.0 - smoothstep(0.35, 1.0, e)) * fog, 1.0); }'].join('\n') }));
        const tq = new THREE.Mesh(tg, tm); tq.position.set(PH.x, PH.y, PH.z); tq.renderOrder = 7; tq.frustumCulled = false; SC.add(tq); mine.table = tq;
        /* the lights on its glass, each a disc as wide as the lens is open: [x, along the glass toward the eye, radius, how bright, which of the eight it is or -1, which of the eight presses it, r, g, b] */
        const DI = [], NUM = [0, 4, 1, 7, 5, 2, 6, 3], KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, -1, 0, -1]; for (let i = 0; i < 8; i++) DI.push([-0.0263 + 0.00752 * i, -0.0445, 0.0040, 1.0, i, -9, 1.0, 0.97, 0.92]);
        KEYS.forEach((d, i) => DI.push([-0.0205 + 0.0205 * (i % 3), -0.0240 + 0.0162 * Math.floor(i / 3), 0.0060, d < 0 ? 0.10 : 0.17, -1, NUM.indexOf(d), 0.55, 0.72, 1.0])); DI.push([0, 0.0452, 0.0078, 0.52, -1, -9, 0.16, 0.95, 0.50]);
        const g = keep(new THREE.InstancedBufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); const n = DI.length, A = new Float32Array(n * 4), C = new Float32Array(n * 4), E = new Float32Array(n);
        DI.forEach((d, i) => { A.set([PH.x + d[0], PH.y + 0.0090, PH.z + d[1], d[2]], i * 4); C.set([d[6], d[7], d[8], d[3]], i * 4); E[i] = d[4] >= 0 ? d[4] : d[5] >= 0 ? 100 + d[5] : -1; }); g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(C, 4)); g.setAttribute('iE', new THREE.InstancedBufferAttribute(E, 1));
        const m = keep(new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
          vertexShader: ['attribute vec4 iA, iC; attribute float iE; uniform float uLit, uSoft, uPhone, uSwell; varying vec2 vQ; varying vec3 vC; varying float vS;',
            'void main() { vQ = position.xy; float a = iC.a, r = iA.w * (0.72 + 0.34 * uSoft); if (iE >= 0.0 && iE < 50.0) { float l = uLit - iE, on = clamp(l * 2.2, 0.0, 1.0); a = 0.10 + on * (0.85 + 1.6 * exp(-max(l, 0.0) * 2.0)) + 2.4 * uSwell * on; r *= 1.0 + 0.30 * exp(-max(l, 0.0) * 2.2) * on + 9.0 * uSwell * uSwell; } else if (iE > 50.0) { float l = uLit - (iE - 100.0); a += l > 0.0 ? 0.95 * exp(-l * 2.4) : 0.0; }',
            '  vC = iC.rgb * a * uPhone; vec4 v = viewMatrix * vec4(iA.xyz, 1.0); vS = clamp(0.35 / uSoft, 0.2, 0.6); v.xy += position.xy * r * 1.12; gl_Position = projectionMatrix * v; }'].join('\n'),
          fragmentShader: 'varying vec2 vQ; varying vec3 vC; varying float vS; void main() { float r = length(vQ) * 1.12, d = 1.0 - smoothstep(0.86, 1.06, r), e = smoothstep(0.55, 0.92, r) * d; gl_FragColor = vec4(vC * (d * 0.80 + e * 0.38), 1.0); }' }));
        const q = new THREE.Mesh(g, m); q.renderOrder = 8; q.frustumCulled = false; SC.add(q); mine.phone = q; }

"""
s=s[:a]+NEW+s[b:]
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("uPhone: { value: 0 }, uLit: { value: 0 }, uSoft: { value: 1 }, uAspN: { value: R.nar ? 1 : 0 } };","uPhone: { value: 0 }, uLit: { value: 0 }, uSoft: { value: 1 }, uSwell: { value: 0 } };")
rep("ay += (PH.y + 0.062 - ay) * wP;","ay += (PH.y + 0.004 - ay) * wP;")
rep("U.uPhone.value = brSm(T.burn + 0.9, T.burn + 2.6, t);","U.uPhone.value = brSm(T.burn + 0.5, T.burn + 2.2, t); U.uSwell.value = brSm(T.white - 0.2, T.cut, t);")
rep("Math.min(8, (t - T.digits) / T.each)","Math.min(9.5, (t - T.digits) / T.each)")
# the last fire's sparks hang where the lens slows, not behind it
rep("-0.6 - iR.z * 6.5)","-5.2 - iR.z * 9.0)")
rep("smoothstep(4.6, 0.6, age) * (0.55 + 0.45 * sin(age * 11.0 + iR.y * 40.0))","smoothstep(5.4, 0.8, age) * (0.62 + 0.38 * sin(age * 9.0 + iR.y * 40.0))")
rep("mine.phone.visible = mine.table.visible = t > T.burn + 0.5;","mine.phone.visible = mine.table.visible = t > T.burn + 0.3;")
open(p,'w',encoding='utf-8').write(s); print('phone ok')
q=B+'parts/y_zbridge.js'; s=open(q,encoding='utf-8').read()
rep("fade(T.burn + 1.05, T.burn + 2.3, 1, 0);","fade(T.burn + 0.55, T.burn + 1.5, 1, 0);")
open(q,'w',encoding='utf-8').write(s)
