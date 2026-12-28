    /* THE PALM'S OWN SKIN (v35.0, R240). The engine's hand is one flat colour, made to be seen from its back; seen from its palm, close, it was a glove. What a palm has is laid on this copy of it alone, in the hand's own measures (its bones as the file binds them, so it stays on the skin however the hand is
       turned): the three lines and the folds at each finger's joints and the wrist, soft, dying away at their ends; the blood under the two mounds and the finger ends; a palm a little lighter and warmer than the back. Nothing of the file is touched, and no other chapter's hand */
    function palmSkin(P, a, sm) {
      const O = { line: 1, tone: [1.10, 1.015, 0.985] };
      const hi = sm.skeleton.bones.indexOf(a.hand), inv = sm.skeleton.boneInverses[hi].clone().multiply(sm.bindMatrix), V = (b) => { const i = sm.skeleton.bones.indexOf(b); return new THREE.Vector3().setFromMatrixPosition(sm.skeleton.boneInverses[i].clone().invert()).applyMatrix4(sm.skeleton.boneInverses[hi]); };
      const B = (n) => P.bone['RightHand' + n], mid = V(B('Middle1')), k = 0.111 / mid.length(), ac = new THREE.Vector3().crossVectors(a.fL, a.nL).normalize();
      const M = new THREE.Matrix4().makeBasis(ac, a.nL.clone().normalize(), a.fL.clone().normalize()).transpose().multiply(inv); M.premultiply(new THREE.Matrix4().makeScale(k, k, k));
      const J = (n) => { const v = V(B(n)); return [v.dot(ac) * k * 1000, v.dot(a.fL) * k * 1000]; };
      /* 130 mm across (the thumb's side to the right), 240 mm along; four dots a millimetre */
      const S = 4, X0 = -62, W = 130, Hh = 240, Z0 = -14, [c, x] = cnv(Hh * S), px = (u) => (u - X0) * S, pz = (v) => (Hh - (v - Z0)) * S;
      c.width = W * S; x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height);
      let sd = 7; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      /* the blood under it: the pads and the two mounds a little redder, the hollow paler */
      const blot = (u, v, q, col, al) => { const g = x.createRadialGradient(px(u), pz(v), 0, px(u), pz(v), q * S); g.addColorStop(0, col.replace('A', al)); g.addColorStop(1, col.replace('A', 0)); x.fillStyle = g; x.fillRect(px(u) - q * S, pz(v) - q * S, 2 * q * S, 2 * q * S); };
      blot(24, 38, 26, 'rgba(236,158,138,A)', 0.18); blot(-32, 40, 24, 'rgba(236,158,138,A)', 0.14); for (const n of ['Index', 'Middle', 'Ring', 'Pinky']) { const p1 = J(n + '1'), p3 = J(n + '3'); blot(p1[0], p1[1] - 2, 12, 'rgba(238,156,138,A)', 0.16); blot(p3[0] + (p3[0] - p1[0]) * 0.22, p3[1] + (p3[1] - p1[1]) * 0.22, 12, 'rgba(240,152,134,A)', 0.22); }
      { const t2 = J('Thumb2'), t3 = J('Thumb3'); blot(t3[0] + (t3[0] - t2[0]) * 0.6, t3[1] + (t3[1] - t2[1]) * 0.6, 13, 'rgba(240,152,134,A)', 0.22); }
      for (let i = 0; i < 420; i++) blot(X0 + r() * W, Z0 + r() * Hh, 2 + r() * 5, r() < 0.5 ? 'rgba(206,128,106,A)' : 'rgba(255,246,226,A)', 0.05 + r() * 0.05);
      /* the lines: a soft fold and, in it, the thin dark of the crease, dying away at both ends. Each laid as a few shapes one in another, wide and faint to narrow and dark (a canvas blurs nothing in Safari) */
      const curve = (Q, w, d) => { const pt = []; for (let i = 0; i + 3 < Q.length; i += 3) for (let k = i ? 1 : 0; k <= 14; k++) { const u = k / 14, v = 1 - u, c0 = v * v * v, c1 = 3 * v * v * u, c2 = 3 * v * u * u, c3 = u * u * u; pt.push([px(c0 * Q[i][0] + c1 * Q[i + 1][0] + c2 * Q[i + 2][0] + c3 * Q[i + 3][0]), pz(c0 * Q[i][1] + c1 * Q[i + 1][1] + c2 * Q[i + 2][1] + c3 * Q[i + 3][1])]); }
        const n = pt.length - 1; for (const [lw, al] of [[6.4, 0.035], [4.6, 0.045], [3.2, 0.06], [2.2, 0.08], [1.4, 0.10], [0.85, 0.13], [0.5, 0.12]]) { const L = [], R2 = []; for (let i = 0; i <= n; i++) { const p = pt[Math.max(0, i - 1)], q = pt[Math.min(n, i + 1)], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, u = i / n, t = Math.pow(Math.min(1, u / 0.22, (1 - u) / 0.26), 0.7) * lw * w * S * 0.5; L.push([pt[i][0] - dy / l * t, pt[i][1] + dx / l * t]); R2.push([pt[i][0] + dy / l * t, pt[i][1] - dx / l * t]); }
          x.fillStyle = 'rgba(122,58,40,' + (al * d * O.line).toFixed(3) + ')'; x.beginPath(); L.concat(R2.reverse()).forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]))); x.closePath(); x.fill(); } };
      curve([[37, 84], [20, 84], [5, 66], [3, 46], [2, 32], [6, 20], [12, 10]], 1.5, 1);                      // (life: round the thumb's mound)
      curve([[36, 87], [18, 86], [-8, 76], [-33, 54]], 1.3, 0.9);   // (head)
      curve([[-49, 76], [-30, 80], [-8, 88], [4, 97], [9, 101], [11, 105], [12, 109]], 1.4, 0.95);   // (heart)
      curve([[-4, 22], [-7, 40], [-8, 56], [-6, 72]], 0.7, 0.45); curve([[-40, 28], [-34, 33], [-28, 36], [-22, 37]], 0.6, 0.35);
      const across = (p, q, half, w, d, off = 0) => { const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1, ux = dx / l, uz = dz / l, cx = p[0] + ux * off, cz = p[1] + uz * off; curve([[cx - uz * half, cz + ux * half], [cx - uz * half * 0.4 - ux * 0.8, cz + ux * half * 0.4 - uz * 0.8], [cx + uz * half * 0.4 - ux * 0.8, cz - ux * half * 0.4 - uz * 0.8], [cx + uz * half, cz - ux * half]], w, d); };
      for (const n of ['Index', 'Middle', 'Ring', 'Pinky']) { const p1 = J(n + '1'), p2 = J(n + '2'), p3 = J(n + '3'), h = n === 'Pinky' ? 6.5 : 8; across(p1, p2, h, 1.0, 0.6, 17); across(p2, p3, h, 1.1, 0.62, -1.2); across(p2, p3, h, 0.8, 0.42, 1.4); across(p3, [p3[0] * 2 - p2[0], p3[1] * 2 - p2[1]], h - 0.8, 1.0, 0.55); }
      { const t2 = J('Thumb2'), t3 = J('Thumb3'); across(t2, t3, 9, 1.0, 0.52); across(t3, [t3[0] * 2 - t2[0], t3[1] * 2 - t2[1]], 9, 1.0, 0.6); }
      curve([[-30, 2], [-12, 6], [10, 6], [28, 2]], 1.0, 0.6); curve([[-28, -4], [-12, -1], [10, -1], [26, -4]], 0.8, 0.45);
      const T = tex(done(THREE, c, false)); T.anisotropy = 8;
      const U = { uPalmM: { value: M }, uPalmT: { value: T }, uPalmC: { value: new THREE.Vector3(...O.tone) }, uPalmB: { value: new THREE.Vector4(X0 / 1000, Z0 / 1000, W / 1000, Hh / 1000) } };
      for (const m of [].concat(sm.material)) { const was = m.onBeforeCompile; m.onBeforeCompile = function (sh, rr) { if (was) was.call(this, sh, rr); Object.assign(sh.uniforms, U);
          const put = (s, at, add) => { if (!s.includes(at)) console.warn('e4c3: the palm\'s skin has no place in this shader', at); return s.replace(at, add); };
          sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\nuniform mat4 uPalmM;\nvarying vec3 vPalm;\nvarying float vPalmN;'), '#include <begin_vertex>', '#include <begin_vertex>\nvPalm = (uPalmM * vec4(position, 1.0)).xyz; vPalmN = normalize(mat3(uPalmM) * normal).y;');
          sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\nuniform sampler2D uPalmT;\nuniform vec3 uPalmC;\nuniform vec4 uPalmB;\nvarying vec3 vPalm;\nvarying float vPalmN;'), '#include <color_fragment>', '#include <color_fragment>\n{ vec2 pq = (vPalm.xz - uPalmB.xy) / uPalmB.zw; float pk = smoothstep(-0.05, 0.45, vPalmN) * step(0.0, pq.x) * step(pq.x, 1.0) * step(0.0, pq.y) * step(pq.y, 1.0) * smoothstep(-0.010, 0.012, vPalm.z);\n  diffuseColor.rgb *= mix(vec3(1.0), texture2D(uPalmT, pq).rgb * uPalmC, pk); }'); };
        m.customProgramCacheKey = () => 'palmSkin'; m.palmT = T; m.needsUpdate = true; }
    }
