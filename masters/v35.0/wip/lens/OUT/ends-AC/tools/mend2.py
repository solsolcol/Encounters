p='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/masters/v32.0/parts/b_worldv_village.js'; s=open(p,encoding='utf-8').read()
def one(a,b,n=1):
    global s; assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
# --- the hedge: its own night, and the hall's light on the side that looks at it
one("      { const was = mL.onBeforeCompile, key","      mL.userData.lmd54.x = 0.80; mL.userData.wlc54.set(0.046, 0.100, 0.028, 0.45);      // (no street lamp reaches it: the road's hedge lives by its lamps and his torch, this one by the sky and the hall over the way)\n      { const was = mL.onBeforeCompile, key")
one("* mix(0.42, 1.12, smoothstep(0.05, 0.75, vLw.y)); }","* mix(0.34, 1.12, smoothstep(0.05, 0.75, vLw.y)) * (1.0 + 1.5 * smoothstep(26.0, 9.0, distance(vLw.xz, vec2(-3.0, 105.0))) * smoothstep(12.75, 12.2, vLw.x)); }")
one("mS.color.multiplyScalar(0.34);","mS.color.multiplyScalar(0.62);")
one("{ k: 0.9, thin: 0.5, olive: 0.2, night: 0.15 }); mS.color","{ k: 0.9, thin: 0.5, olive: 0.2, night: 0.6 }); mS.color")
one("{ k: 0.8, thin: 0.4, night: 0.3 }); mF.color.multiplyScalar(0.42);","{ k: 0.8, thin: 0.4, night: 0.8 }); mF.color.multiplyScalar(0.62);")
# --- the far shore's glow stands behind whatever is nearer than it
one("transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false }); mG.fog","transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false }); mG.fog")
one("(one drawing). `far` the band","(one drawing; it is a hundred and twenty-eight metres off, and stands behind whatever is nearer). `far` the band")
# --- the clouds low down: wide and thin, as far ones are
one("vec2 q = vec2(vMapUv.x * 5.0 + 0.13, 0.64 - 1.15 * max(d.y, 0.0)); q = 1.0 - abs(1.0 - mod(q, 2.0)); vec2 gx = dFdx(vMapUv) * vec2(5.0, 1.5), gy = dFdy(vMapUv) * vec2(5.0, 1.5);","vec2 q = vec2(1.0 - abs(1.0 - mod(vMapUv.x * 2.6 + 0.13, 2.0)), 0.28 + abs(mod(3.4 * max(d.y, 0.0) + 0.30, 0.76) - 0.38)); vec2 gx = vec2(dFdx(vMapUv.x) * 2.6, 3.4 * dFdx(d.y)), gy = vec2(dFdy(vMapUv.x) * 2.6, 3.4 * dFdy(d.y));")
# --- the taxi's lamps: on, not braking
one("uTxL: { value: 1.35 }","uTxL: { value: 0.62 }"); one("0.85, 0xff2a14, 0.42, 'lamps', gR","0.55, 0xff2412, 0.26, 'lamps', gR"); one("3.4, 2.6, 0xff2c16, 0.10,","3.0, 2.2, 0xff2412, 0.07,")
# --- ships: fewer lamps in a row, none at one height
one("for (const u of [0.10, 0.22, 0.31, 0.44, 0.58, 0.66, 0.74]) if (r() < k) L.push([u + (r() - 0.5) * 0.04, 0.44 + r() * 0.26, r() < 0.7 ? WARM : PALE, 0.2 + r() * 0.5]);","for (let i = 0, u = 0.06 + r() * 0.1; u < 0.76; i++, u += 0.05 + r() * r() * 0.26) if (r() < k) L.push([u, 0.40 + r() * r() * 0.42, r() < 0.62 ? WARM : r() < 0.7 ? PALE : COOL, 0.08 + r() * r() * 0.55]);")
# --- inland: what a long lens sees there is its lowest six metres
a=s.index("    function inland54v(parent) {"); b=s.index("      x.globalCompositeOperation = 'source-over'; const t = tex(done(THREE, c, false)); t.anisotropy = 4; const m = B({ map: t, alphaTest: 0.5",a)
s=s[:a]+"""    function inland54v(parent) {
      const W = 2048, HH = 256, LM = 128, [c, x] = wCanvas(W, HH), r = rng(54740), pm = W / LM, Yp = (h) => HH - h * pm, box = (m, y, w, h, col) => { x.fillStyle = col; x.fillRect(m * pm, Yp(y + h), w * pm, h * pm); }; x.clearRect(0, 0, W, HH);
      const spot = (m, h, col, s, a = 1) => { const px = m * pm, py = Yp(h), R = 30 * s, g = x.createRadialGradient(px, py, 0, px, py, R); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.16, `rgba(${col},${0.9 * a})`); g.addColorStop(0.3, `rgba(${col},${0.26 * a})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(px - R, py - R, R * 2, R * 2); };
      const blob = (m, h, a, col) => { x.fillStyle = col; x.beginPath(); x.ellipse(m * pm, Yp(h), a * pm, a * pm * (0.6 + r() * 0.3), 0, 0, 6.2832); x.fill(); };
      /* TWO BLOCKS OF FLATS on their open ground floors, as every block here stands: columns, tubes under the slab, a lift lobby brighter than the rest, somebody's notice board; over it a corridor a floor, its parapet, a lamp every other door, a window with somebody still up */
      for (const [m0, w, fl] of [[8, 26, 5], [45, 58, 5]]) { box(m0, 0, w, 3 + fl * 2.7, '#15191d');
        for (let m = m0, i = 0; m < m0 + w - 1; m += 3.6, i++) { const k = 0.35 + r() * 0.65, lob = i % 7 === 3; box(m, 0.1, 3.6, 2.75, lob ? '#8d8a70' : `rgb(${40 + 48 * k | 0},${44 + 50 * k | 0},${38 + 40 * k | 0})`); const g = x.createLinearGradient(0, Yp(2.8), 0, Yp(0.1)); g.addColorStop(0, 'rgba(255,255,240,0.16)'); g.addColorStop(1, 'rgba(0,0,0,0.5)'); x.fillStyle = g; x.fillRect(m * pm, Yp(2.85), 3.6 * pm, 2.75 * pm);
          if (r() < 0.8 || lob) { spot(m + 1.8, 2.62, lob ? '255,240,205' : '226,240,214', lob ? 1.0 : 0.62, 0.9); box(m + 1.0, 2.58, 1.6, 0.11, lob ? '#fff6dc' : '#eef8e4'); } if (r() < 0.3) box(m + 0.7 + r(), 0.9, 1.3, 0.9, r() < 0.5 ? '#7c3b2c' : '#355a6a'); box(m, 0, 0.42, 2.9, '#1b1e20'); }
        for (let f = 0; f < fl; f++) { const y = 3.0 + f * 2.7; box(m0, y, w, 1.05, '#2b2f31'); box(m0, y + 1.05, w, 1.65, '#1a1e21'); for (let m = m0 + 0.6; m < m0 + w - 1.2; m += 3.1) { const a = r(); if (a < 0.55) { spot(m + 0.5, y + 2.45, '224,236,214', 0.36, 0.8); box(m, y + 2.4, 1.0, 0.09, '#e6efdc'); } if (r() < 0.3) box(m + 1.3, y + 1.15, 1.15, 1.1, r() < 0.62 ? '#d69c50' : r() < 0.5 ? '#9fb6c8' : '#3a4a52'); } } }
      /* the dark of trees: round the blocks and between them whole; before them only their crowns, hanging into the top, and a trunk here and there */
      const D = ['#080b08', '#0a0e0a'], crown = (m) => 9.4 + 2.0 * Math.sin(m * 0.13 + 0.9) + 1.5 * Math.sin(m * 0.29 + 2.0) + 0.8 * Math.sin(m * 0.71);
      for (let m = 0; m < LM; m += 0.25) { const open = (m > 9 && m < 32) || (m > 47 && m < 101), h = crown(m), lo = open ? 4.7 + 0.9 * Math.sin(m * 0.41) + 0.6 * Math.sin(m * 1.07 + 1.0) : 0; box(m, lo, 0.3, h - lo, D[0]); if (!open) continue; }
      for (let i = 0; i < 420; i++) { const m = r() * LM, open = (m > 9 && m < 32) || (m > 47 && m < 101); if (open && r() < 0.5) blob(m, 4.7 + 0.9 * Math.sin(m * 0.41) + 0.6 * Math.sin(m * 1.07 + 1.0) + (r() - 0.6) * 1.1, 0.25 + r() * 0.7, D[i & 1]); else blob(m, crown(m) + (r() - 0.62) * 1.5, 0.5 + r() * 1.1, D[i & 1]); }
      for (const [m, w] of [[14.5, 0.34], [27, 0.42], [52, 0.36], [63.4, 0.5], [77.5, 0.38], [90.6, 0.44], [98, 0.3]]) box(m, 0, w, 6, D[0]);
      /* what grows along its foot, never a line; two cars standing before it */
      for (const [m, col] of [[57.5, '#14181c'], [71.2, '#191c20'], [84.8, '#121519'], [22, '#15181c']]) { x.fillStyle = col; x.beginPath(); x.ellipse((m + 2.1) * pm, Yp(0.66), 2.15 * pm, 0.62 * pm, 0, 0, 6.2832); x.fill(); x.beginPath(); x.ellipse((m + 2.2) * pm, Yp(1.05), 1.25 * pm, 0.55 * pm, 0, 0, 6.2832); x.fill(); } spot(57.7, 0.75, '255,56,36', 0.32, 0.8); spot(61.4, 0.75, '255,56,36', 0.32, 0.8);
      for (let i = 0; i < 520; i++) { const m = r() * LM; blob(m, 0.05 + r() * (0.62 + 0.42 * Math.sin(m * 0.33) + 0.25 * Math.sin(m * 1.3)), 0.22 + r() * 0.42, D[i & 1]); } box(0, 0, LM, 0.5, D[0]);
      leafEdge54(x, W, HH, 54741, false); x.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 700; i++) { const m = r() * LM; x.fillStyle = `rgba(${34 + r() * 24},${46 + r() * 26},${34 + r() * 16},${0.04 + r() * 0.08})`; x.beginPath(); x.ellipse(m * pm, Yp(5 + r() * (crown(m) - 5)), 4 + r() * 9, 2 + r() * 5, 0, 0, 6.2832); x.fill(); }
      /* the lamps of the road between, sodium, at their own height */
      for (const [m, h, s] of [[4.5, 6.6, 0.9], [38.5, 6.9, 1], [55, 7.0, 0.9], [74, 6.8, 1], [93, 7.0, 0.95], [106, 6.7, 0.9], [120, 6.8, 0.9]]) spot(m, h, '255,170,88', s); for (const [m, h, s] of [[36.6, 1.2, 0.4], [40.1, 3.3, 0.45], [104.2, 1.3, 0.5], [105.5, 1.3, 0.5], [111, 3.4, 0.4]]) spot(m, h, '255,214,150', s);
"""+s[b:]
one("const u = i / N, z = 182 - 160 * u, px = -106 + 16 * Math.pow(Math.abs(u - 0.5) * 2, 2); for (const [y, v] of [[-0.4, 0], [19.6, 1]])","const u = i / N, z = 166 - 128 * u, px = -104 + 13 * Math.pow(Math.abs(u - 0.5) * 2, 2); for (const [y, v] of [[-0.3, 0], [15.7, 1]])")
one("One picture, 160 m of it, never repeated */","One picture, 128 m of it, never repeated */")
open(p,'w',encoding='utf-8').write(s); print('mended')
