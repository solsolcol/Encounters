    /* ================================================================ WHAT A PLAIN SURFACE HAS (v35.0, 25 Dec 2026; docs/V35.0-SETS.md)
       Chad, R238: the older chapters "to be fully applied at the same level ... so that the older episodes don't look out of place compared to
       this latest chapter"; R241, R242: added, never taken away. Beside the finale an older room is painted boxes: one flat colour a wall, nothing
       where a wall meets its ceiling, no switch, no joint, no mark of a hand. THE SAME PIECE IN EVERY CHAPTER THAT USES IT (written in
       masters/up/sets/setskit.js and copied by tools/sets.mjs, never edited here). Four things, all made in code, no light, nothing to download:
         sheets  a wall, a tile, a board, brushed steel, tarmac, at their true size: what is drawn is a small change of the chapter's OWN colour
                 (its mean is that colour), so nothing he picked is repainted
         shades  the soft dark where two faces meet and under what stands on a floor: one mesh a place, its strength in its corners
         marks   what water, hands, shoes and smoke leave: one small sheet of ten marks, one mesh a place
         bits    the small real things of a wall (a switch, a socket, a rail, a trunk): coloured boxes with their edges broken, one mesh a place */
    const SETK = (() => {
      const keep = (x) => { owned.push(x); return x; }, keepM = (x) => { mats.push(x); return x; }, keepT = (x) => { madeTex.push(x); return x; };
      const chance = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const pic = (W, H) => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
      const rgbOf = (c) => typeof c === 'number' ? [c >> 16 & 255, c >> 8 & 255, c & 255] : typeof c === 'string' ? [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)) : c;
      const texture = (c, mu, mv) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (mu) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / mu, 1 / (mv || mu)); } t.anisotropy = 8; return keepT(t); };
      /* a soft noise laid over a field, `nu` by `nv` cells, running on over the sheet's edges */
      function cloud(D, W, H, nu, nv, k, r) {
        const G = new Float32Array(nu * nv), P = new Uint16Array(W), Q = new Uint16Array(W), U = new Float32Array(W); for (let i = 0; i < G.length; i++) G[i] = r() * 2 - 1;
        for (let x = 0; x < W; x++) { const f = x / W * nu, a = f | 0, t = f - a; P[x] = a; Q[x] = (a + 1) % nu; U[x] = t * t * (3 - 2 * t); }
        for (let y = 0, i = 0; y < H; y++) { const f = y / H * nv, a = f | 0, t = f - a, s = t * t * (3 - 2 * t), A = a * nu, B = ((a + 1) % nv) * nu;
          for (let x = 0; x < W; x++, i++) { const p = P[x], q = Q[x], u = U[x], m = G[A + p] + (G[A + q] - G[A + p]) * u, n = G[B + p] + (G[B + q] - G[B + p]) * u; D[i] += k * (m + (n - m) * s); } }
      }
      /* the field laid on the colour: darker is a little warmer, as dirt and shade are */
      function lay(x, W, H, D, base, warm = 0.3, of = null) {
        const im = x.createImageData(W, H), d = im.data; let [R, G, B] = base;
        for (let i = 0, j = 0; i < D.length; i++, j += 4) { const v = D[i], w = v < 0 ? v * warm : 0; if (of) { const c = of(i); R = c[0]; G = c[1]; B = c[2]; } d[j] = R * (1 + v); d[j + 1] = G * (1 + v + w * 0.35); d[j + 2] = B * (1 + v + w); d[j + 3] = 255; }
        x.putImageData(im, 0, 0);
      }
      const wrapped = (W, H, fn) => { for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) fn(ox, oy); };
      /* A PAINTED WALL, `m` metres of it a sheet: slow clouds, the roller's stipple lit from above, its laps, a few filled holes, a hair crack */
      function wall({ base, m = 1.6, px = 512, seed = 1, tone = 0.012, grain = 0.012, relief = 0.016, laps = 0.004, holes = 2, cracks = 0, warm = 0.3 }) {
        const W = px, H = px, r = chance(seed), D = new Float32Array(W * H), R = new Float32Array(W * H), n = (q) => Math.max(2, Math.round(m / q)), C = rgbOf(base), [c, x] = pic(W, H);
        cloud(D, W, H, n(0.55), n(0.5), tone, r); cloud(D, W, H, n(0.19), n(0.24), tone * 0.75, r); cloud(D, W, H, n(0.06), n(0.08), tone * 0.5, r);
        cloud(R, W, H, n(0.016), n(0.013), 1, r); cloud(R, W, H, n(0.0075), n(0.007), 0.9, r);
        const L = Math.round(m / 0.23) * Math.PI * 2 / W; for (let y = 0, i = 0; y < H; y++) { const b = ((y + 1) % H) * W; for (let u = 0; u < W; u++, i++) D[i] += relief * (R[i] - R[b + u]) + grain * (r() - 0.5) + laps * Math.sin(u * L + Math.sin(y / H * Math.PI * 4) * 0.5); }
        lay(x, W, H, D, C, warm); const q = W / m, dk = (a) => `rgba(${C.map(v => v * 0.45 | 0).join(',')},${a})`, lt = (a) => `rgba(255,255,255,${a})`;
        for (let i = 0; i < holes; i++) { const cx = r() * W, cy = r() * H, s = (0.002 + r() * 0.0025) * q; x.fillStyle = dk(0.22); x.beginPath(); x.arc(cx, cy, s, 0, 7); x.fill(); x.fillStyle = lt(0.16); x.beginPath(); x.arc(cx, cy + s * 0.9, s * 0.8, 0, 7); x.fill(); }
        x.lineCap = 'round'; for (let i = 0; i < cracks; i++) { let px0 = r() * W, py = r() * H, a = Math.PI * (0.35 + r() * 0.3); const P = [[px0, py]]; for (let k = 0; k < 16; k++) { a += (r() - 0.5) * 0.7; px0 += Math.cos(a) * 0.018 * q; py += Math.sin(a) * 0.018 * q; P.push([px0, py]); }
          wrapped(W, H, (ox, oy) => { x.strokeStyle = dk(0.2); x.lineWidth = Math.max(0.7, 0.0011 * q); x.beginPath(); P.forEach(([u, v], k) => k ? x.lineTo(u + ox, v + oy) : x.moveTo(u + ox, v + oy)); x.stroke(); }); }
        return texture(c, m, m);
      }
      /* TILES, `nu` by `nv` of them a sheet, each `tu` by `tv` metres: each its own tone, its edge broken to the light, the grout lower and dirtier.
         `bond` the shift of every second row; `vein` the stone's clouds; `gloss` a tile's own light, stronger at its top */
      function tiles({ base, grout, nu = 4, nv = 4, tu = 0.6, tv = 0.6, px = 512, seed = 1, bond = 0, gw = 0.003, vary = 0.05, vein = 0.02, gloss = 0, bevel = 0.05, speck = 0, warm = 0.25, wear = 0 }) {
        const W = px, H = Math.round(px * nv * tv / (nu * tu)), r = chance(seed), D = new Float32Array(W * H), V = new Float32Array(W * H), C = rgbOf(base), Gc = rgbOf(grout), T = Array.from({ length: nu * nv }, () => (r() - 0.5) * vary), O = Array.from({ length: nu * nv }, () => (r() * 97 | 0) * 13 + (r() * 89 | 0) * W), [c, x] = pic(W, H), N = new Uint8Array(W * H);
        const n = (q, s) => Math.max(2, Math.round(s / q)), mu = nu * tu, mv = nv * tv; cloud(V, W, H, n(tu * 0.5, mu), n(tu * 0.32, mv), 1, r); cloud(V, W, H, n(tu * 0.13, mu), n(tu * 0.1, mv), 0.6, r); cloud(V, W, H, n(tu * 0.03, mu), n(tu * 0.03, mv), 0.35, r);
        const q = W / mu, g = Math.max(0.6, gw * q / 2), e = Math.max(1.2, 0.004 * q);
        for (let y = 0, i = 0; y < H; y++) { const fv = y / H * nv, j = fv | 0, v = (fv - j) * tv * q; for (let u0 = 0; u0 < W; u0++, i++) { const fu = (u0 / W * nu + (j % 2 ? bond : 0)) % nu, k = fu | 0, u = (fu - k) * tu * q, a = Math.min(u, tu * q - u), b = Math.min(v, tv * q - v), t = j * nu + k;
          if (Math.min(a, b) < g) { N[i] = 1; D[i] = V[i] * 0.05 - 0.02 + (r() - 0.5) * 0.05; continue; }
          let d = T[t] + vein * V[(i + O[t]) % V.length] + (r() - 0.5) * 0.012 + gloss * (0.5 - v / (tv * q)); if (v - g < e) d += bevel; else if (tv * q - v - g < e) d -= bevel; if (u - g < e) d += bevel * 0.4; else if (tu * q - u - g < e) d -= bevel * 0.4; if (speck && r() < speck) d -= 0.08 + r() * 0.2; if (wear) d -= wear * Math.max(0, 1 - Math.min(a, b) / (0.05 * q)); D[i] = d; } }
        lay(x, W, H, D, C, warm, (i) => N[i] ? Gc : C); return texture(c, mu, mv);
      }
      /* A BOARD'S FACE: wood's grain running up the sheet (`along` false: across it), `m` metres wide and high */
      function wood({ base, m = 0.8, mv = 1.6, px = 256, seed = 1, k = 0.12, along = true, boards = 0, joint = 0.35 }) {
        const W = along ? px : Math.round(px * mv / m), H = along ? Math.round(px * mv / m) : px, S = along ? W : H, L = along ? H : W, r = chance(seed), F = new Float32Array(S * L), C = rgbOf(base), [c, x] = pic(W, H); cloud(F, S, L, Math.max(3, S / 26 | 0), 2, k * 0.5, r); cloud(F, S, L, S / 7 | 0, 3, k * 0.42, r); cloud(F, S, L, S / 2.2 | 0, 9, k * 0.4, r);
        const B = boards ? Array.from({ length: boards }, () => (r() - 0.5) * k * 0.9) : null; if (B) for (let l = 0, i = 0; l < L; l++) for (let s = 0; s < S; s++, i++) { const f = s / S * boards, b = f | 0, e = Math.min(f - b, b + 1 - f) * S / boards; F[i] += B[b] - (e < 1.1 ? joint : e < 2.4 ? joint * 0.25 : 0); }
        const D = along ? F : (() => { const o = new Float32Array(W * H); for (let y = 0; y < H; y++) for (let u = 0; u < W; u++) o[y * W + u] = F[u * S + y]; return o; })();
        for (let i = 0; i < D.length; i++) D[i] += (r() - 0.5) * k * 0.12; lay(x, W, H, D, C, 0.2); return texture(c, along ? m : mv, along ? mv : m);
      }
      /* THE SHADE WHERE TWO FACES MEET: `line(p, q, u, n, w, k)`: from p to q, going away along u over w metres, k dark at the line, standing off along n;
         `room` all of a room's at once (`doors`: [wall, from, to] left open at the floor); `foot` the dark under a thing that stands on a floor */
      function shades(parent, name) {
        const P = [], A = [], I = [], S = [[0, 1], [0.16, 0.62], [0.42, 0.24], [1, 0]], OFF = 0.0018; let nV = 0;
        const v = (p, a) => { P.push(p[0], p[1], p[2]); A.push(0.055, 0.045, 0.035, a); return nV++; }, on = (p, u, s, n) => [p[0] + u[0] * s + n[0] * OFF, p[1] + u[1] * s + n[1] * OFF, p[2] + u[2] * s + n[2] * OFF];
        const o = { line(p, q, u, n, w, k, k2 = k) { let a = -1, b = -1; for (const [s, f] of S) { const c = v(on(p, u, s * w, n), k * f), d = v(on(q, u, s * w, n), k2 * f); if (a >= 0) I.push(a, c, d, a, d, b); a = c; b = d; } return o; },
          room({ x0, x1, z0, z1, y0 = 0, y1, doors = [], top = 0.2, side = 0.15, floor = 0.2, wt = 0.34, ws = 0.3, wf = 0.22, walls = 'nswe', ceil = true, ground = true }) {
            const W = { n: [[x0, z0], [x1, z0], [0, 0, 1]], s: [[x1, z1], [x0, z1], [0, 0, -1]], w: [[x0, z1], [x0, z0], [1, 0, 0]], e: [[x1, z0], [x1, z1], [-1, 0, 0]] };
            for (const f of walls) { const [a, b, n] = W[f], al = n[2] ? 0 : 1, at = (y, t) => al ? [a[0], y, t] : [t, y, a[1]], [t0, t1] = [Math.min(a[al], b[al]), Math.max(a[al], b[al])];
              o.line(at(y1, t0), at(y1, t1), [0, -1, 0], n, wt, top); if (ceil) o.line(at(y1, t0), at(y1, t1), n, [0, -1, 0], wt * 1.2, top * 0.75);
              for (const [t, s] of [[t0, 1], [t1, -1]]) o.line(at(y0, t), at(y1, t), al ? [0, 0, s] : [s, 0, 0], n, ws, side);
              let t = t0; for (const [, d0, d1] of [...doors.filter(d => d[0] === f).sort((p, q) => p[1] - q[1]), [f, t1, t1]]) { if (d0 - t > 0.02) { o.line(at(y0, t), at(y0, d0), [0, 1, 0], n, wf, floor * 0.7); if (ground) o.line(at(y0, t), at(y0, d0), n, [0, 1, 0], wf * 1.3, floor); } t = d1; } }
            return o; },
          foot(x, y, z, w, d, k = 0.4, e = 0.12, ry = 0) { const c = Math.cos(ry), s = Math.sin(ry), X = [-w / 2 - e, -w / 2 + e * 0.35, w / 2 - e * 0.35, w / 2 + e], Z = [-d / 2 - e, -d / 2 + e * 0.35, d / 2 - e * 0.35, d / 2 + e], id = [];
            for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) id.push(v([x + X[j] * c + Z[i] * s, y + 0.0022, z - X[j] * s + Z[i] * c], (i === 1 || i === 2) && (j === 1 || j === 2) ? k : 0));
            for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const a = id[i * 4 + j], b = id[i * 4 + j + 1], e2 = id[(i + 1) * 4 + j + 1], f = id[(i + 1) * 4 + j]; if ((i + j) % 2) I.push(a, f, b, b, f, e2); else I.push(a, f, e2, a, e2, b); } return o; },
          done() { if (!I.length) return null; const g = keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(A, 4)); g.setIndex(I); g.computeBoundingSphere();
            const m = keepM(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })), q = new THREE.Mesh(g, m); q.name = name; q.renderOrder = -2; parent.add(q); return q; } };
        return o;
      }
      /* WHAT WATER, HANDS, SHOES AND SMOKE LEAVE: ten marks on one sheet, laid where they belong. `on(plane, at, side, x, y, kind, w, h, k)`: plane 'x' or 'z' a wall at that
         x or z, facing `side` (1 or -1), x along it; plane 'y' a floor or a ceiling (x, y then its x and z); w by h metres about (x, y); k how dark (1: as painted) */
      const CELL = { mDrip: [0, 0, 128, 256], mDrips: [128, 0, 128, 256], mSoot: [256, 0, 256, 256], mScuff: [0, 256, 256, 128], mHand: [256, 256, 128, 128], mCrack: [384, 256, 128, 128], mRing: [0, 384, 128, 128], mDamp: [128, 384, 384, 128] }; let markT = null;
      function markSheet() {
        if (markT) return markT; const [c, x] = pic(512, 512), r = chance(88), ink = (a) => `rgba(46,36,26,${a.toFixed(3)})`, inCell = (k, fn) => { const [cx, cy, w, h] = CELL[k]; x.save(); x.beginPath(); x.rect(cx + 1, cy + 1, w - 2, h - 2); x.clip(); x.translate(cx, cy); fn(w, h); x.restore(); };
        const blot = (cx, cy, q, a, sx = 1, sy = 1) => { x.save(); x.translate(cx, cy); x.scale(sx, sy); const g = x.createRadialGradient(0, 0, 0, 0, 0, q); g.addColorStop(0, ink(a)); g.addColorStop(0.55, ink(a * 0.42)); g.addColorStop(1, ink(0)); x.fillStyle = g; x.fillRect(-q, -q, q * 2, q * 2); x.restore(); };
        const run = (px, y0, len, w, a) => { for (let y = 0; y < len; y += 2) { px += (r() - 0.5) * 0.9; const k = 1 - y / len; x.fillStyle = ink(a * Math.pow(k, 1.3)); const ww = w * (0.7 + 0.3 * k); x.fillRect(px - ww / 2, y0 + y, ww, 2); x.fillStyle = ink(a * 0.35 * k); x.fillRect(px - ww * 1.6, y0 + y, ww * 3.2, 2); } };
        inCell('mDrip', (w, h) => { for (let i = 0; i < 5; i++) run(w * (0.2 + 0.6 * r()), 0, h * (0.35 + 0.6 * r()), 2 + r() * 5, 0.16 + r() * 0.2); }); inCell('mDrips', (w, h) => { for (let i = 0; i < 13; i++) run(w * (0.08 + 0.84 * r()), 0, h * (0.2 + 0.72 * r()), 1.4 + r() * 5, 0.1 + r() * 0.2); });
        inCell('mSoot', (w, h) => { for (let i = 0; i < 70; i++) { const t = Math.pow(r(), 0.8), y = h * (0.94 - 0.8 * t), s = w * (0.05 + 0.24 * t); blot(w / 2 + (r() - 0.5) * s * 1.5, y, s * (0.5 + r() * 0.5), 0.085 * (1 - 0.72 * t), 1, 1.25); } });
        inCell('mScuff', (w, h) => { x.lineCap = 'round'; for (let i = 0; i < 26; i++) { const px = w * (0.08 + r() * 0.8), py = h * (0.14 + r() * 0.72), L = 6 + r() * 40, b = (r() - 0.5) * 10; x.strokeStyle = ink(0.1 + r() * 0.26); x.lineWidth = 0.7 + r() * 2.6; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + L / 2, py + b, px + L, py + (r() - 0.5) * 5); x.stroke(); } for (let i = 0; i < 9; i++) blot(w * (0.15 + r() * 0.7), h * (0.25 + r() * 0.5), 10 + r() * 24, 0.07, 1.8, 0.7); });
        inCell('mHand', (w, h) => { for (let i = 0; i < 34; i++) { const a = r() * 6.28, d = Math.pow(r(), 0.7) * w * 0.32; blot(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d * 1.1, 5 + r() * 15, 0.055 + r() * 0.05, 0.8 + r() * 0.5, 1); } });
        inCell('mCrack', (w, h) => { x.lineJoin = 'round'; const go = (px, py, a, n, lw) => { x.strokeStyle = ink(0.5); x.lineWidth = lw; x.beginPath(); x.moveTo(px, py); for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.9; px += Math.cos(a) * 6; py += Math.sin(a) * 6; x.lineTo(px, py); if (lw > 0.9 && r() < 0.12) { x.stroke(); go(px, py, a + (r() < 0.5 ? 0.8 : -0.8), 6, 0.7); x.strokeStyle = ink(0.5); x.lineWidth = lw; x.beginPath(); x.moveTo(px, py); } } x.stroke(); }; go(12, 10, 0.9, 20, 1.1); });
        inCell('mRing', (w, h) => { for (const [q, a, l] of [[0.36, 0.2, 5], [0.33, 0.1, 12], [0.27, 0.07, 4]]) { x.strokeStyle = ink(a); x.lineWidth = l; x.beginPath(); for (let i = 0; i <= 48; i++) { const t = i / 48 * 6.283, d = w * q * (1 + 0.09 * Math.sin(t * 3 + 1) + 0.05 * Math.sin(t * 7 + 2)); if (i) x.lineTo(w / 2 + Math.cos(t) * d, h / 2 + Math.sin(t) * d * 0.86); else x.moveTo(w / 2 + d, h / 2); } x.stroke(); } blot(w / 2, h / 2, w * 0.34, 0.09); });
        inCell('mDamp', (w, h) => { for (let i = 0; i < 150; i++) { const px = r() * w, q = 8 + r() * 26, y = h - Math.pow(r(), 1.8) * h * 0.62; for (const o of [-w, 0, w]) blot(px + o, y, q, 0.05 + 0.06 * (y / h), 1.4, 1); } const g = x.createLinearGradient(0, h * 0.72, 0, h); g.addColorStop(0, ink(0)); g.addColorStop(1, ink(0.26)); x.fillStyle = g; x.fillRect(0, 0, w, h); });
        markT = texture(c, 0); return markT;
      }
      function marks(parent, name) {
        const P = [], U = [], A = [], I = []; const o = { on(plane, at, side, x, y, kind, w, h, k = 1, { flip = false, up = false, tint = [1, 1, 1] } = {}) {
          const [cx, cy, cw, ch] = CELL[kind], u0 = (cx + 1.5) / 512, u1 = (cx + cw - 1.5) / 512, v0 = 1 - (cy + ch - 1.5) / 512, v1 = 1 - (cy + 1.5) / 512, n = P.length / 3, e = 0.0024 * side; const X = [-w / 2, w / 2, w / 2, -w / 2], Y = [-h / 2, -h / 2, h / 2, h / 2], Us = flip ? [u1, u0, u0, u1] : [u0, u1, u1, u0], Vs = up ? [v1, v1, v0, v0] : [v0, v0, v1, v1];
          for (let i = 0; i < 4; i++) { if (plane === 'z') P.push(x + X[i], y + Y[i], at + e); else if (plane === 'x') P.push(at + e, y + Y[i], x + X[i]); else P.push(x + X[i], at + e, y + Y[i]); U.push(Us[i], Vs[i]); A.push(tint[0], tint[1], tint[2], k); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); return o; },
          done() { if (!I.length) return null; const g = keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(A, 4)); g.setIndex(I); g.computeBoundingSphere();
            const q = new THREE.Mesh(g, keepM(new THREE.MeshBasicMaterial({ map: markSheet(), vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }))); q.name = name; q.renderOrder = -1; parent.add(q); return q; } }; return o;
      }
      /* THE SMALL THINGS OF A WALL: boxes, discs and faces of one plain colour each, their edges broken, all one mesh. `at(x, y, z, ry)`: a wall's own frame, its picture's right along x, out of
         the wall along z (ry turns it), in which everything after it is given (`lie(x, y, z, up)`: a floor's, up 1, or a ceiling's, up -1): box(colour, x, y, out, w, h, d, edge), disc(colour, x, y, out, r, d), and what every wall has: switches, socket, trunk */
      function bits(parent, name, { rough = 0.5 } = {}) {
        const P = [], N = [], K = [], I = [], col = new THREE.Color(); let F = [0, 0, 0, 0, 0]; const world = (x, y, z) => { if (F[4]) return [F[0] + x, F[1] + z * F[4], F[2] - y * F[4]]; const c = Math.cos(F[3]), s = Math.sin(F[3]); return [F[0] + x * c + z * s, F[1] + y, F[2] - x * s + z * c]; };
        const face = (c, L) => { const W = L.map(q => world(q[0], q[1], q[2])), a = W[0], b = W[1], d = W[2], ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1, i0 = P.length / 3; col.set(c); for (const q of W) { P.push(...q); N.push(nx / l, ny / l, nz / l); K.push(col.r, col.g, col.b); } for (let i = 1; i + 1 < W.length; i++) I.push(i0, i0 + i, i0 + i + 1); };
        const o = { at(x, y, z, ry = 0) { F = [x, y, z, ry, 0]; return o; }, lie(x, y, z, up = 1) { F = [x, y, z, 0, up]; return o; },
          box(c, x, y, z, w, h, d, e = 0.0015) { const X = w / 2, Y = h / 2, Z = d / 2, q = Math.min(e, X * 0.45, Y * 0.45, Z * 0.45), p = (sx, sy, sz, ax) => [x + sx * (X - (ax === 0 ? 0 : q)), y + sy * (Y - (ax === 1 ? 0 : q)), z + sz * (Z - (ax === 2 ? 0 : q))];
            for (const s of [1, -1]) { const t = (L) => face(c, s > 0 ? L : L.reverse()); t([p(-1, -1, s, 2), p(1, -1, s, 2), p(1, 1, s, 2), p(-1, 1, s, 2)]); t([p(s, -1, 1, 0), p(s, -1, -1, 0), p(s, 1, -1, 0), p(s, 1, 1, 0)]); t([p(-1, s, 1, 1), p(1, s, 1, 1), p(1, s, -1, 1), p(-1, s, -1, 1)]); }
            for (const a of [1, -1]) for (const b of [1, -1]) { const t = (L) => face(c, a * b > 0 ? L : L.reverse()); t([p(-1, a, b, 1), p(-1, a, b, 2), p(1, a, b, 2), p(1, a, b, 1)]); t([p(a, -1, b, 2), p(a, -1, b, 0), p(a, 1, b, 0), p(a, 1, b, 2)]); t([p(a, b, -1, 0), p(a, b, -1, 1), p(a, b, 1, 1), p(a, b, 1, 0)]); } return o; },
          disc(c, x, y, z, r, d, n = 20) { const R = (i, zz, k = 1) => { const a = i / n * Math.PI * 2; return [x + Math.cos(a) * r * k, y + Math.sin(a) * r * k, zz]; }, e = Math.min(d * 0.4, r * 0.12), z1 = z + d / 2, z0 = z - d / 2; const T = []; for (let i = 0; i < n; i++) T.push(R(i, z1, 1 - e / r)); face(c, T); for (let i = 0; i < n; i++) { face(c, [R(i, z0), R(i + 1, z0), R(i + 1, z1 - e), R(i, z1 - e)]); face(c, [R(i, z1 - e), R(i + 1, z1 - e), R(i + 1, z1, 1 - e / r), R(i, z1, 1 - e / r)]); } return o; },
          quad(c, L) { face(c, L); return o; },
          switches(x, y, n = 1, c = '#efeeea', w = 0.086) { o.box(c, x, y, 0.004, w, 0.086, 0.008, 0.002); const s = w * 0.72 / n; for (let i = 0; i < n; i++) { const u = x + (i - (n - 1) / 2) * s; o.box('#c9c7c0', u, y, 0.0082, s * 0.94, 0.056, 0.001, 0.0002); o.box(c, u, y + 0.001, 0.0098, s * 0.86, 0.052, 0.0046, 0.0014); } return o; },
          socket(x, y, n = 2, c = '#efeeea') { const w = n === 2 ? 0.146 : 0.086; o.box(c, x, y, 0.004, w, 0.086, 0.008, 0.002); for (let i = 0; i < n; i++) { const u = x + (n === 2 ? (i ? 0.036 : -0.036) : 0); o.box('#24221f', u, y + 0.006, 0.0081, 0.0042, 0.009, 0.0008, 0.0001); for (const s of [-1, 1]) o.box('#24221f', u + s * 0.011, y - 0.017, 0.0081, 0.007, 0.0042, 0.0008, 0.0001); o.box(c, u + (n === 2 ? 0 : 0.026), y + 0.028, 0.0096, 0.013, 0.02, 0.004, 0.001); } return o; },
          trunk(x0, y0, x1, y1, w = 0.025, d = 0.014, c = '#e6e4de') { const up = Math.abs(y1 - y0) > Math.abs(x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 1.2)); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, l = L / n - 0.0012; o.box(c, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, d / 2, up ? w : l, up ? l : w, d, 0.0018); } return o; },
          done(mat = null) { if (!I.length) return null; const g = keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); g.computeBoundingSphere(); const q = new THREE.Mesh(g, mat || keepM(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough }))); q.name = name; parent.add(q); return q; } };
        return o;
      }
      /* A CURTAIN DRAWN ASIDE, or across: cloth in folds from a rail, w wide between u0 and u1 along x (ry turns it), its folds tighter at the head, a little of each one's own */
      function curtain(parent, name, mat, { x = 0, z = 0, ry = 0, w = 0.4, y0 = 0.03, y1 = 2.5, folds = 6, deep = 0.045, seed = 1, flare = 0.12 }) {
        const r = chance(seed), nu = folds * 8, nv = 10, P = [], U = [], I = [], a = Array.from({ length: folds + 1 }, () => 0.7 + r() * 0.6), b = Array.from({ length: folds + 1 }, () => (r() - 0.5) * 0.5), ln = w * (1 + 5 * deep * folds / w * 0.5);
        for (let j = 0; j <= nv; j++) { const v = j / nv, d = deep * (0.55 + 0.45 * Math.sqrt(1 - v) + 0.1 * Math.sin(v * 9 + seed)); for (let i = 0; i <= nu; i++) { const u = i / nu, f = u * folds, k = f | 0, t = f - k, s = (q) => q * q * (3 - 2 * q), m = a[k] + ((a[k + 1] ?? a[k]) - a[k]) * s(t), o = b[k] + ((b[k + 1] ?? b[k]) - b[k]) * s(t); P.push((u - 0.5) * w * (1 + flare * (1 - v)) + o * 0.02 * (1 - v), y0 + (y1 - y0) * v, Math.sin(f * Math.PI * 2 + o * (1 - v)) * d * m); U.push(u * ln, y0 + (y1 - y0) * v); } }
        for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = j * (nu + 1) + i, q = p + nu + 1; I.push(p, p + 1, q + 1, p, q + 1, q); }
        const g = keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const q = new THREE.Mesh(g, mat); q.position.set(x, 0, z); q.rotation.y = ry; q.name = name; parent.add(q); return q;
      }
      return { chance, pic, rgbOf, texture, cloud, lay, wall, tiles, wood, shades, marks, markSheet, bits, curtain };
    })();
