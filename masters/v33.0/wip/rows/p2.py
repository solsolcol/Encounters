# ROWS: the shophouse rows from the ground, second cut (over the first: scratch b168/p1.py). Works on this fork's own copy of the parts.
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'
p=S+'ag/rows/parts/b_world.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
def cut(a,z,b):          # the text from a (kept out) up to z (kept in) replaced by b: both ends unique
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); i=s.index(a); j=s.index(z,i); s=s[:i]+b+s[j:]

# ---------------------------------------------------------------- 1 · the wall's light and weather: one small noise picture, the signs' light by their own falloff, a plain form for shutters, awnings, grilles, machines, and one for dark glass
cut("    const WALLGLSL = ['varying vec3 vWlP;", "    for (const m of PAINTS) wallHook(m);\n", r'''    /* (its noise is one small picture made here, 256 by 128 and mipmapped, two fetches a pixel where sixteen hashes were: red the big patches, green the middling, blue the rain's runs; far off it averages, so a far wall does not crawl) */
    { const W = 256, H = 128, [c, x] = wCanvas(W, H), im = x.createImageData(W, H), R = rng(55340);
      const grid = (nx, ny) => { const g = new Float32Array(nx * ny); for (let i = 0; i < g.length; i++) g[i] = R();
        return (u, v) => { const X = u * nx, Y = v * ny, ix = Math.floor(X), iy = Math.floor(Y), a = X - ix, b = Y - iy, fx = a * a * (3 - 2 * a), fy = b * b * (3 - 2 * b), i1 = (ix + 1) % nx, j0 = (iy % ny) * nx, j1 = ((iy + 1) % ny) * nx;
          return (g[j0 + ix] * (1 - fx) + g[j0 + i1] * fx) * (1 - fy) + (g[j1 + ix] * (1 - fx) + g[j1 + i1] * fx) * fy; }; };
      const b1 = grid(4, 5), b2 = grid(9, 11), m1 = grid(32, 14), m2 = grid(71, 31), r1 = grid(58, 4), r2 = grid(121, 9);
      for (let j = 0, k = 0; j < H; j++) for (let i = 0; i < W; i++, k += 4) { const u = (i + 0.5) / W, v = (j + 0.5) / H;
        im.data[k] = 255 * (0.68 * b1(u, v) + 0.32 * b2(u, v)); im.data[k + 1] = 255 * (0.62 * m1(u, v) + 0.38 * m2(u, v)); im.data[k + 2] = 255 * (0.68 * r1(u, v) + 0.32 * r2(u, v)); im.data[k + 3] = 255; }
      x.putImageData(im, 0, 0); const t = tex(done(THREE, c, true)); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; WALL55.nz = { value: t }; }
    const WALLGLSL = ['varying vec3 vWlP; varying vec3 vWlN; uniform vec4 uWlK; uniform vec4 uWlLamp; uniform vec4 uWlFl; uniform sampler2D uWlGlow; uniform sampler2D uWlNz;',
      'vec3 wlPaint(vec3 c) {',
      '  float s = abs(vWlN.x) > 0.5 ? vWlP.z + 0.7 * vWlP.x : vWlP.x, y = vWlP.y, up = step(abs(vWlN.y), 0.5), row = step(103.0, vWlP.z);',
      '  float below = uWlFl.y - mod(y - uWlFl.x, uWlFl.y);',                                    // metres under the ledge above
      '  vec3 a = texture2D(uWlNz, vec2(s * 0.0525 + 0.37 * row, y * 0.066)).rgb, b = texture2D(uWlNz, vec2(s * 0.083, y * 0.041 + 0.43 * row)).rgb;',
      '  float g = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(vec3(g), c, 0.62) * 0.92;',
      '  c *= 0.78 + 0.34 * a.r + 0.12 * a.g;',
      '  float run = smoothstep(0.50, 0.78, b.b) * (0.2 + 0.8 * smoothstep(2.7, 0.0, below)) * (0.35 + 1.1 * a.r);',
      '  float foot = smoothstep(1.5, 0.0, y - uWlFl.z) * (0.4 + 0.6 * b.g);',
      '  c = mix(c, c * vec3(0.30, 0.29, 0.27), uWlK.x * up * min(1.0, 0.7 * run + 0.42 * foot));',
      '  return c * mix(1.0, 1.0 - 0.42 * smoothstep(0.55, 0.0, below), up); }',
      'vec3 wlLight(vec3 lit, vec3 alb) {',
      '  float y = vWlP.y - uWlFl.z, far = step((uWlLamp.z + uWlLamp.w) * 0.5, vWlP.z);',
      '  vec3 n = normalize(vWlN);',
      '#ifdef DOUBLE_SIDED',
      '  n *= gl_FrontFacing ? 1.0 : -1.0;',
      '#endif',
      '  vec3 L = vec3(12.5 - mod(vWlP.x - uWlLamp.x + 12.5, 25.0), uWlLamp.y - vWlP.y, mix(uWlLamp.z, uWlLamp.w, far) - vWlP.z);',
      '  float d2 = dot(L, L), e = 30.0 * max(dot(n, L) * inversesqrt(d2), 0.0) * smoothstep(-3.0, 1.0, L.y) / (d2 + 8.0);',
      '  float gx = (vWlP.x - uWlFl.w) / 410.0, vy = (y - 6.2) / 2.5;',
      '  vec3 sg = texture2D(uWlGlow, vec2(gx, mix(0.625, 0.125, far))).rgb * exp(-vy * vy);',
      '  vec3 sp = texture2D(uWlGlow, vec2(gx, mix(0.875, 0.375, far))).rgb * (1.0 - smoothstep(2.2, 4.4, y));',
      '  return lit * mix(1.0, uWlK.z, smoothstep(4.0, 14.0, y)) + alb * (vec3(1.0, 0.6, 0.27) * e * uWlK.y + (sg * 1.25 + sp * 0.6) * uWlK.w * (0.3 + 0.7 * abs(n.z))); }',
      /* dark glass by night: the hazy sky and the lit street in it, more the more it is seen aslant; only where the picture is glass (dark), never its frame */
      'vec3 wlGlass(vec3 o, vec3 alb) { float gl = 1.0 - smoothstep(0.02, 0.09, dot(alb, vec3(0.333))), k = 1.0 - abs(dot(normalize(cameraPosition - vWlP), normalize(vWlN))); return o + gl * vec3(0.30, 0.205, 0.155) * (0.03 + 0.42 * k * k * k); }'].join('\n');
    /* (kind 0: a paint, its weather and its light; 1: a thing on the front, its light alone; 2: dark glass in its frame, its light and what the glass gives back) */
    function wallHook(m, kind = 0) { const prev = m.onBeforeCompile, key = m.customProgramCacheKey();
      m.onBeforeCompile = function (sh, r) { prev.call(this, sh, r);
        sh.uniforms.uWlK = { value: WALL55.k }; sh.uniforms.uWlLamp = { value: WALL55.lamp }; sh.uniforms.uWlFl = { value: WALL55.fl }; sh.uniforms.uWlGlow = WALL55.glow; sh.uniforms.uWlNz = WALL55.nz;
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWlP; varying vec3 vWlN;')
          .replace('#include <fog_vertex>', '#include <fog_vertex>\n{ vec4 wq = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n wq = instanceMatrix * wq;\n#endif\n vWlP = (modelMatrix * wq).xyz; vWlN = normalize(mat3(modelMatrix) * normal); }');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + WALLGLSL);
        if (!kind) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = wlPaint(diffuseColor.rgb);');
        sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = wlLight(outgoingLight, diffuseColor.rgb);\n' + (kind === 2 ? 'outgoingLight = wlGlass(outgoingLight, diffuseColor.rgb);\n' : '') + '#include <opaque_fragment>'); };
      m.customProgramCacheKey = () => 'wall55' + kind + '|' + key; m.needsUpdate = true; return m; }
''')
cut("    function wallGlowDraw() {", "    /* THE LIT WINDOWS ARE ROOMS", r'''    function wallGlowDraw() { const [, x] = WALL55.cv, W = 2048, im = x.createImageData(W, 16), A = [0, 1, 2, 3].map(() => new Float32Array(W * 3)), at = (X) => (X - WALL55.fl.w) / 410 * W, M1 = 410 / W;
      /* (a sign's light on the wall beside it falls off within two metres, by distance; a lit shop's lies along its own front) */
      const lay = (row, X, reach, fn, c, k) => { for (let i = Math.max(0, Math.floor(at(X - reach))), e = Math.min(W - 1, Math.ceil(at(X + reach))); i <= e; i++) { const q = k * fn(Math.abs((i + 0.5) * M1 + WALL55.fl.w - X)); for (let j = 0; j < 3; j++) A[row][i * 3 + j] += c[j] * q; } };
      for (const g of WALL55.signs) lay(g.f < 0 ? 3 : 1, g.x, 9, (d) => Math.pow(1 + d * d / 1.7, -1.6), g.c, 1.0);
      for (const g of WALL55.shops) lay(g.f < 0 ? 2 : 0, g.x, g.w + 3, (d) => d < g.w ? 1 : Math.max(0, 1 - (d - g.w) / 1.8) ** 2, g.c, 0.55);
      for (let y = 0; y < 16; y++) for (let i = 0; i < W; i++) { const a = A[y >> 2], k = (y * W + i) * 4; for (let j = 0; j < 3; j++) im.data[k + j] = Math.round(255 * Math.pow(Math.min(1, a[i * 3 + j]), 1 / 2.2)); im.data[k + 3] = 255; }
      x.putImageData(im, 0, 0); WALL55.glow.value.needsUpdate = true; }
''')
rep("cv: wCanvas(1024, 16), glow: { value: null }, signs: [], shops: [] };\n    { const [c, x] = WALL55.cv; x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 16);", "cv: wCanvas(2048, 16), glow: { value: null }, nz: null, m: null, signs: [], shops: [], cols: [] };\n    { const [c, x] = WALL55.cv; x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 16);")

# ---------------------------------------------------------------- 2 · the rooms: an office's (its seed 4000 and up): deep, cool, no curtain, tubes in rows
rep("'  float h1 = rmH(id), h2 = rmH(id + 17.0), h3 = rmH(id + 31.0), h4 = rmH(id + 47.0), h5 = rmH(id + 59.0), h6 = rmH(id + 73.0), ct = rmH(id + 89.0);',", "'  float of = step(3999.5, id), h1 = rmH(id), h2 = rmH(id + 17.0), h3 = rmH(id + 31.0), h4 = rmH(id + 47.0), h5 = rmH(id + 59.0), h6 = rmH(id + 73.0), ct = rmH(id + 89.0) * (1.0 - of);',")
rep("'  float hw = W * 0.5 + 0.25 + 0.55 * h1, sill =", "'  float hw = W * 0.5 + 0.25 + 0.55 * h1 + 2.4 * of, sill =")
rep("yc = yf + 2.85, dp = 3.0 + 2.2 * h2;',", "yc = yf + 2.85, dp = 3.0 + 2.2 * h2 + 3.5 * of;',")
rep("'  float tv = step(0.88, h4); vec3 lampc =", "'  float tv = step(0.88, h4) * (1.0 - of); vec3 lampc = of > 0.5 ? vec3(0.84, 0.95, 1.0) :")
rep("e = dim * (0.16 + 1.5 * max(dot(sn, tl2) * inversesqrt(l2), 0.0) / (0.55 + l2));',", "e = of > 0.5 ? 0.44 + 0.14 * sn.y : dim * (0.16 + 1.5 * max(dot(sn, tl2) * inversesqrt(l2), 0.0) / (0.55 + l2));',")
rep("'  if (th == ty && d.y > 0.0 && tv < 0.5) {", "'  if (of > 0.5 && th == ty && d.y > 0.0) { vec2 lo = abs(fract(q.xz / vec2(1.9, 2.3)) - 0.5) * vec2(1.9, 2.3); col = mix(col, lampc * 2.2, step(lo.x, 0.6) * step(lo.y, 0.08)); }',\n      '  else if (th == ty && d.y > 0.0 && tv < 0.5) {")
a="    /* (what a unit's front has beside what the seed deals it"
rep(a, "    const officeCell = (xa, xb, h, sy) => { const [k0, j0, k1, j1] = roomCell(xa, xb, h, sy); return [k0 + 4000, j0, k1 + 4000, j1]; };\n"+a)

# ---------------------------------------------------------------- 3 · the lit shops and signs held under white; everything on the front under the same lamps
rep("const mShopIn = B({ color: 0xececec }), mSignLit = B({ color: 0xf2f2f2 }), mSignDim =", "const mShopIn = B({ color: 0xd6d6d6 }), mShopInB = B({ color: 0x979797 }), mSignLit = B({ color: 0xa8a8a8 }), mSignDim =")
rep("for (const m of [mShopIn, mSignLit, mSignDim, mCross]) m.visible = false;", "for (const m of [mShopIn, mShopInB, mSignLit, mSignDim, mCross]) m.visible = false;\n    /* (R156: mShopInB, the mini mart's and the pharmacy's insides: those two pictures are near white all over, and at the noodle shop's strength they burned out: their shelves are read now)\n       THE FRONT'S THINGS under the same lamps and signs as its walls: shutters, gate, awnings, air conditioners and their brackets, the unlit boards, the grilles, the dark windows' frames (and what their glass gives back) */\n    for (const m of [mRollGrey, mRollGold, mGate, mACBody, mACFront, mBracket, mSignDim, mGrille, ...AWNS]) wallHook(m, 1); wallHook(mWinDark, 2);")
rep("for (const [key, ms] of [['w55shopfronts', [mShopIn]],", "for (const [key, ms] of [['w55shopfronts', [mShopIn, mShopInB]],")
rep("        fq(mShopIn, a0, a1, base, sh, rec, f, SHOPIN[k]);\n", "        fq(k === 'mart' || k === 'pharm' ? mShopInB : mShopIn, a0, a1, base, sh, rec, f, SHOPIN[k]);\n")

# ---------------------------------------------------------------- 4 · the unit: the ledge's painted runs go (the wall's own program draws them), the parapet has a back and a top, the plain unit has rooms, hoods and lit frames
rep("        fq(mStreak, u0 + 0.25, u0 + 0.25 + 0.5 + R() * 0.6, y0 - 1.2 - R() * 1.2, y0, Z(0.011), f);\n        fq(mStreak, u1 - 0.75 - R() * 0.6, u1 - 0.25, y0 - 1.0 - R() * 1.4, y0, Z(0.011), f);\n", "")
rep("      vquadZ(P, Z(0), a0, a1, top, top + par, f);\n", "      vquadZ(P, Z(0), a0, a1, top, top + par, f);\n      boxW(P, cx, top + par / 2, Z(-0.09), w, par, 0.18, f > 0 ? 2 | 4 | 8 | 16 : 1 | 4 | 8 | 16);   // (R156) its back and its two ends: from above it was an open frame\n")
cut("        for (let k = 0; k < o.storeys; k++) { const y0 = base + gf + (k - 1) * st;\n", "        vquadZ(R() < 0.25 ? mRollGold : mRollGrey, Z(0.012), a0, a1, base, base + 2.9, f);\n", r'''        for (let k = 1; k < o.storeys; k++) { const y0 = base + gf + (k - 1) * st, on = R() < 0.24, tw = R() < 0.4;
          boxW(P, cx, y0 + 0.06, Z(0.18), w, 0.12, 0.36, f > 0 ? 1 | 16 | 32 : 2 | 16 | 32);
          if (o.hood) boxW(P, cx, y0 + 2.555, Z(0.33), w - 0.1, 0.07, 0.66, f > 0 ? 1 | 16 | 32 : 2 | 16 | 32);
          for (const [xa, xb] of tw ? [[u0 + 0.55, cx - 0.25], [cx + 0.25, u1 - 0.55]] : [[u0 + 0.6, u1 - 0.6]]) { const l = on && R() < 0.75;
            if (l) fq(mRoom, xa, xb, y0 + 0.95, y0 + 2.35, Z(0.012), f, roomCell(xa, xb, 1.4, y0)); else fq(mWinDark, xa, xb, y0 + 0.95, y0 + 2.35, Z(0.012), f, WINCELL([0, 1, 4, 7][(R() * 4) | 0])); }
          if (R() < 0.45) boxW(mACBody, R() < 0.5 ? u0 + 0.75 : u1 - 0.75, y0 + 0.42, Z(0.2), 0.78, 0.52, 0.28, f > 0 ? 61 : 62); }
''')

# ---------------------------------------------------------------- 5 · the row: what else stands in it (by position), and every side wall that shows
rep("        units.push([x, x + w, o]); prev = o; x += w;\n      }\n", r'''        units.push([x, x + w, o]); prev = o; x += w;
      }
      /* (R156, 23 Dec 2026) NOT ONE KIND OF BUILDING FOR 400 M: SPEC55 (part b_worldr_rows.js) names what else stands in this row and where; it takes the place of the houses that stood there, wall to
         wall with its neighbours (so the street's module and its floor lines hold). WALL55.cols keeps what stands along each row, in order: [from, to, its roof, its paint, its kind, the face] */
      const cols = [], row55 = specsOf(f);
      for (const q of row55) { let i0 = 0; units.forEach(([a], i) => { if (Math.abs(a - (LOB.x + q.c - q.n * 2.125)) < Math.abs(units[i0][0] - (LOB.x + q.c - q.n * 2.125))) i0 = i; });
        if (i0 + q.n > units.length || Math.abs(units[i0][0] - (LOB.x + q.c - q.n * 2.125)) > 3) continue;
        const run = units.slice(i0, i0 + q.n), a = run[0][0], b = run[q.n - 1][1]; for (const U of run) U[2].spec = q; q.at = [a, b]; }
''')
rep("      units.forEach(([u0, u1, o], i) => { const cx = (u0 + u1) / 2, full = cx - LOB.x > -182 && cx - LOB.x < SHOPH.detail; shopUnit(R, u0, u1, zf, f, base, o, full); if (!full) return;\n", r'''      units.forEach(([u0, u1, o], i) => { const cx = (u0 + u1) / 2, full = cx - LOB.x > -182 && cx - LOB.x < SHOPH.detail;
        if (o.spec) { if (o.spec.at[0] === u0) cols.push(specBuild(o.spec, o.spec.at[0], o.spec.at[1], zf, f, base)); return; }
        cols.push([u0, u1, base + SHOPH.gf + (o.storeys - 1) * SHOPH.st, PAINTS[o.paint], o.kind, zf, f]);
        shopUnit(R, u0, u1, zf, f, base, o, full); if (!full) return;
''')
rep("hung, h1c(i * 9.1 + seed) < 0.3 ? 0.78 : 1); } });\n      return units;\n", "hung, h1c(i * 9.1 + seed) < 0.3 ? 0.78 : 1); } });\n      rowSides(cols, zf, f, base); WALL55.cols.push(...cols);\n      return units;\n")
open(p,'w',encoding='utf-8').write(s); print('b_world patched')
