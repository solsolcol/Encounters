import sys
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
# ------------------------------------------------ the hall: the car, the glass door, the row of floors
s=open(D+'b_worldh_hall.js',encoding='utf-8').read()
s+=r'''
    /* ================================================================ THE LIFT'S CAR IS ANOTHER PLACE THAN THE HALL (a reader of the opening on a phone, 28 Dec 2026: "in the lift, or in the lobby watching it leave? Same steel, same sign"): over its steel a wainscot's worth of old wood-grain laminate in three panels a side, steel strips between them, a rail
       round three sides, a rubbed vinyl floor, a cream ceiling with its fan's slots, the house's floors by the door, a framed notice; its lamp tired: one of its two tubes going brown. And over its doors no red figure as in the hall, but the row of floors with the one it stands at lit.
       `zd` the plane of its doors, f the way in (1: toward +z), `side` the wall its buttons are on (1: the +x wall) */
    function carDress(X, zd, f, side) {
      const K = kit53(), S = K.S, x0 = CAR.x0, x1 = CAR.x1, D = 1.6, H = CAR.h, W = x1 - x0, z = (d) => zd + f * d, lam = K.lam || (K.lam = M({ map: wPic(wVeneer(53501, [158, 118, 76], true), 1.1, 1.1), roughness: 0.34, emissive: 0x080604 })), strip = mSteel, y0 = 1.00, y1 = 2.16;
      /* (each piece on its wall, proud of the steel by its own thickness) */
      const wall = (s, d0, d1, ya, yb, t, m, r = 0.002) => rbox(m, X + s * (x1 - t / 2), (ya + yb) / 2, z((d0 + d1) / 2), t, yb - ya, d1 - d0, r), back = (a, b, ya, yb, t, m, r = 0.002) => rbox(m, X + (a + b) / 2, (ya + yb) / 2, z(D - t / 2), b - a, yb - ya, t, r);
      for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) wall(s, 0.03 + i * 0.52, 0.03 + i * 0.52 + 0.50, y0 + 0.02, y1 - 0.02, 0.008, lam); for (const y of [y0, y1]) wall(s, 0, D, y - 0.018, y + 0.018, 0.012, strip); wall(s, 0, D, 0, 0.11, 0.010, mSteelDark); for (const d of [0.54, 1.06]) wall(s, d - 0.010, d + 0.010, y0, y1, 0.0095, strip, 0.001); }
      for (let i = 0; i < 3; i++) back(x0 + 0.03 + i * 0.5167, x0 + 0.03 + i * 0.5167 + 0.507, y0 + 0.02, y1 - 0.02, 0.008, lam); for (const y of [y0, y1]) back(x0, x1, y - 0.018, y + 0.018, 0.012, strip); back(x0, x1, 0, 0.11, 0.010, mSteelDark);
      /* the rails of the two sides (the back's own was there), what trolleys have scraped under them */
      for (const s of [-1, 1]) { const a = s === side ? 0.66 : 0.20, xr = X + s * (x1 - 0.05); bar(K.chrome, [xr, 0.92, z(a)], [xr, 0.92, z(D - 0.13)], 0.015, 10); for (const d of [a + 0.08, D - 0.21]) bar(K.chrome, [xr, 0.92, z(d)], [X + s * (x1 - 0.002), 0.92, z(d)], 0.010, 7); }
      const over = (s, d0, d1, ya, yb, n, r = null) => { const xx = X + s * (x1 - 0.0016); if (-s * f > 0) cellQ(S.over, [xx, ya, z(d1)], [xx, ya, z(d0)], [xx, yb, z(d0)], [xx, yb, z(d1)], n, r); else cellQ(S.over, [xx, ya, z(d0)], [xx, ya, z(d1)], [xx, yb, z(d1)], [xx, yb, z(d0)], n, r); };
      over(-1, 0.05, D - 0.05, 0.12, 0.96, 'wear', [0.02, 0.80, 0.28, 0.99]); over(1, 0.05, D - 0.05, 0.12, 0.96, 'wear', [0.34, 0.80, 0.60, 0.99]); { const zz = z(D - 0.0016), a = f > 0 ? X + x1 : X + x0, b = f > 0 ? X + x0 : X + x1; cellQ(S.over, [a, 0.12, zz], [b, 0.12, zz], [b, 0.96, zz], [a, 0.96, zz], 'wear', [0.60, 0.80, 0.90, 0.99]); }
      /* the floor: speckled vinyl worn pale where people stand; its steel edge */
      const vin = carDress.v || (carDress.v = M({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(512, 512), r = rng(53503); x.fillStyle = '#4a4d47'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 15000; i++) { const v = r(); x.fillStyle = v < 0.45 ? 'rgba(24,26,24,0.55)' : v < 0.9 ? 'rgba(132,132,120,0.42)' : 'rgba(150,84,60,0.45)'; x.fillRect(r() * 512, r() * 512, 1 + r() * 2.4, 1 + r() * 2.4); }
        const g = x.createRadialGradient(256, 300, 20, 256, 290, 250); g.addColorStop(0, 'rgba(168,164,148,0.34)'); g.addColorStop(1, 'rgba(168,164,148,0)'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 46; i++) { const a = r() * 6.3, L = 20 + r() * 120, px = r() * 512, py = r() * 512; x.strokeStyle = r() < 0.6 ? `rgba(14,14,13,${0.16 + r() * 0.3})` : `rgba(196,190,174,${0.12 + r() * 0.2})`; x.lineWidth = 1 + r() * 1.6; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(a) * L * 0.5 + 8, py + Math.sin(a) * L * 0.5, px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke(); }
        const e = x.createLinearGradient(0, 0, 0, 512); e.addColorStop(0, 'rgba(10,9,8,0.55)'); e.addColorStop(0.09, 'rgba(10,9,8,0)'); e.addColorStop(0.9, 'rgba(10,9,8,0)'); e.addColorStop(1, 'rgba(10,9,8,0.6)'); x.fillStyle = e; x.fillRect(0, 0, 512, 512); return c; })(), false)), roughness: 0.55, emissive: 0x040404 }));
      { const a = [X + x0, 0.004, z(f > 0 ? D : 0)], b = [X + x1, 0.004, z(f > 0 ? D : 0)], c = [X + x1, 0.004, z(f > 0 ? 0 : D)], d = [X + x0, 0.004, z(f > 0 ? 0 : D)]; quadUV(vin, a, b, c, d); }
      /* the ceiling: a cream sheet round the lamp, a dark joint, the fan's slots; over the lamp's pane the brown of the tube that is going, and what has died in it */
      { const y = H - 0.004, w = 0.47, m = K.cream; for (const s of [-1, 1]) { boxW(m, X + s * (x1 + w) / 2, y - 0.004, z(D / 2), x1 - w, 0.008, D, 32); boxW(m, X, y - 0.004, z(D / 2 + s * (D / 2 + w) / 2), 2 * w, 0.008, D / 2 - w, 32); } for (const s of [-1, 1]) { rbox(mAlu, X + s * 0.46, H - 0.014, z(D / 2), 0.022, 0.018, 0.94, 0.003); rbox(mAlu, X, H - 0.014, z(D / 2) + s * 0.46, 0.94, 0.018, 0.022, 0.003); } for (let i = 0; i < 7; i++) boxW(K.ink, X - 0.12 + i * 0.04, H - 0.0135, z(D - 0.16), 0.014, 0.001, 0.13, 32);
        const dirt = carDress.d || (carDress.d = B({ transparent: true, depthWrite: false, map: tex(done(THREE, (() => { const [c, x] = wCanvas(128, 128), r = rng(53504), I = x.createImageData(128, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const u = (i + 0.5) / 128, v = (j + 0.5) / 128, t = Math.exp(-Math.pow((u - 0.29) / 0.17, 2)), e = Math.min(u, 1 - u, v, 1 - v), a = 0.42 * t + 0.34 * Math.max(0, 1 - e / 0.07) + 0.10 * t * Math.abs(Math.sin(v * 3.1)), o = (j * 128 + i) * 4; I.data[o] = 74; I.data[o + 1] = 44; I.data[o + 2] = 18; I.data[o + 3] = Math.round(255 * Math.min(0.85, a)); } x.putImageData(I, 0, 0); for (let i = 0; i < 16; i++) { x.fillStyle = 'rgba(24,16,8,0.75)'; x.beginPath(); x.ellipse(8 + r() * 112, 8 + r() * 112, 1 + r() * 1.2, 0.7 + r() * 0.8, r() * 3, 0, 7); x.fill(); } return c; })(), false)) })); quadUV(dirt, [X - 0.45, H - 0.0195, z(D / 2) - 0.45], [X + 0.45, H - 0.0195, z(D / 2) - 0.45], [X + 0.45, H - 0.0195, z(D / 2) + 0.45], [X - 0.45, H - 0.0195, z(D / 2) + 0.45]); }
      /* by the doors the house's floors; on the wall across from the buttons a framed notice; over the buttons that nobody smokes here */
      { const zz = z(0.0012), wx = -side * 0.625; if (f > 0) { boxW(K.gold, X + wx, 1.60, z(0.0005), 0.212, 0.262, 0.001, 1); cellQ(S.solid, [X + wx - 0.10, 1.475, zz], [X + wx + 0.10, 1.475, zz], [X + wx + 0.10, 1.725, zz], [X + wx - 0.10, 1.725, zz], 'dir'); } else { boxW(K.gold, X + wx, 1.60, z(0.0005), 0.212, 0.262, 0.001, 2); cellQ(S.solid, [X + wx + 0.10, 1.475, zz], [X + wx - 0.10, 1.475, zz], [X + wx - 0.10, 1.725, zz], [X + wx + 0.10, 1.725, zz], 'dir'); } }
      frameX('notice', X - side * (x1 - 0.0085), 1.58, z(0.80), 0.236, 0.344, side, mAlu, 0.016, 0); { const xx = X + side * (x1 - 0.0092), zc = z(0.35); cellX(S.solid, 'nosmoke', xx, 1.55, zc, 0.10, 0.10, -side); }
      /* the row of floors over its doors */
      const m = liftRow(null), zr = z(0.024), w = 0.30, ya = 2.196, yb = 2.292; rbox(mSteelDark, X, (ya + yb) / 2, z(0.011), 0.64, 0.122, 0.022, 0.004); if (f > 0) quadUV(m, [X - w, ya, zr], [X + w, ya, zr], [X + w, yb, zr], [X - w, yb, zr]); else quadUV(m, [X + w, ya, zr], [X - w, ya, zr], [X - w, yb, zr], [X + w, yb, zr]);
    }
    /* the row of floors, one picture for every car, drawn again when the number changes (liftNum) */
    function liftRow(text, dir = 0) { let R = liftRow.r; if (!R) { const [c, x] = wCanvas(512, 82); R = liftRow.r = { x, tx: tex(new THREE.CanvasTexture(c)), m: null, now: '3|0' }; R.tx.colorSpace = THREE.SRGBColorSpace; R.m = B({ map: R.tx }); liftRow('3', 0); } if (text === null) return R.m;
      const x = R.x; x.fillStyle = '#0c0a09'; x.fillRect(0, 0, 512, 82); for (const s of [1, -1]) { const on = dir === s, cx = 36, cy = 41 - s * 17; x.fillStyle = on ? '#ffb648' : '#35291c'; x.beginPath(); x.moveTo(cx - 13, cy + s * 8); x.lineTo(cx + 13, cy + s * 8); x.lineTo(cx, cy - s * 10); x.closePath(); x.fill(); }
      ['G', '1', '2', '3', '4', '5'].forEach((n, i) => { const cx = 104 + i * 74, on = n === text; if (on) { const g = x.createRadialGradient(cx, 41, 4, cx, 41, 40); g.addColorStop(0, 'rgba(255,190,90,0.95)'); g.addColorStop(0.55, 'rgba(255,150,40,0.75)'); g.addColorStop(1, 'rgba(255,120,20,0)'); x.fillStyle = g; x.fillRect(cx - 40, 0, 80, 82); } x.strokeStyle = on ? '#ffd28a' : '#3a2e20'; x.lineWidth = 2.5; x.beginPath(); x.arc(cx, 41, 27, 0, 7); x.stroke(); x.fillStyle = on ? '#2a1204' : '#8a7354'; x.font = 'bold 37px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, cx, 43); });
      R.tx.needsUpdate = true; return R.m; }

    /* ================================================================ THE GLASS FRONT'S DOOR, seen from inside the hall square to it: he pushes it, the little shrine glowing behind him in the dark. Two leaves on their own hinges (WORLD.doorGlass(k): 0 shut, 1 a leaf swung in by 78 degrees; `which` 'r' the leaf at +x, 'l' the other, 'both'), each its stiles, its deep foot, its
       bars; the panes either side and the light over them as they stood */
    const GLASSDOOR = 0;
    function glassFront(LB, X) {
      const K = kit53(), S = K.S, z = LB.z1, HD = 2.24, H = 2.6;
      vquadZ(mGlass, z, LB.x0, X - 1.0, 0.12, H, -1); vquadZ(mGlass, z, X + 1.0, LB.x1, 0.12, H, -1); vquadZ(mGlass, z, X - 1.0, X + 1.0, HD + 0.05, H, -1);
      for (const xx of [LB.x0 + 0.04, X - 2.6, X - 1.0, X + 1.0, X + 2.6, LB.x1 - 0.04]) rbox(mAlu, xx, 1.3, z, 0.06, 2.6, 0.08, 0.004);
      rbox(mAlu, X, 2.62, z, LB.x1 - LB.x0, 0.06, 0.1, 0.004); for (const [a, b] of [[LB.x0, X - 1.0], [X + 1.0, LB.x1]]) rbox(mAlu, (a + b) / 2, 0.06, z, b - a, 0.12, 0.08, 0.004); rbox(mAlu, X, HD + 0.03, z, 2.0, 0.045, 0.08, 0.004); rbox(mAlu, X, 0.005, z, 1.96, 0.010, 0.10, 0.003);
      /* what lies and stands inside it: a coir mat worn in its middle, wet umbrellas in their stand, yesterday's papers on a rack; over it the way out, lit */
      { const mat = M({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(512, 256), r = rng(53511); x.fillStyle = '#3b2c1e'; x.fillRect(0, 0, 512, 256); for (let i = 0; i < 26000; i++) { const v = r(); x.strokeStyle = v < 0.5 ? 'rgba(20,14,9,0.5)' : `rgba(${104 + r() * 50 | 0},${78 + r() * 36 | 0},${50 + r() * 26 | 0},0.38)`; const px = r() * 512, py = r() * 256; x.lineWidth = 1; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - 0.5) * 5, py + (r() - 0.5) * 5); x.stroke(); } x.strokeStyle = 'rgba(16,11,8,0.85)'; x.lineWidth = 9; x.strokeRect(16, 16, 480, 224);
          const g = x.createRadialGradient(256, 128, 10, 256, 128, 200); g.addColorStop(0, 'rgba(150,128,100,0.30)'); g.addColorStop(1, 'rgba(150,128,100,0)'); x.fillStyle = g; x.fillRect(24, 24, 464, 208); return c; })(), false)), roughness: 0.98 }), y = 0.013, a = 0.78, zc = z - 0.72; quadUV(mat, [X - a, y, zc + 0.40], [X + a, y, zc + 0.40], [X + a, y, zc - 0.40], [X - a, y, zc - 0.40]); boxW(K.rubber, X, y / 2, zc, 2 * a, y, 0.80, 1 | 2 | 4 | 8); }
      { const ux = X + 2.92, uz = z - 0.30; lathe(mSteelDark, [[0.0, 0.004], [0.12, 0.004], [0.125, 0.012], [0.118, 0.46], [0.124, 0.47]], ux, 0, uz, 24); lathe(mSteelDark, [[0.121, 0.47], [0.115, 0.46], [0.121, 0.02]], ux, 0, uz, 24); for (const [dx, dz, tx, tz, col, h] of [[-0.03, 0.02, -0.10, 0.03, 0x1c2438, 0.90], [0.04, -0.03, 0.07, -0.05, 0x5a1c1c, 0.86], [0.0, 0.05, 0.02, 0.10, 0x20201f, 0.94]]) { const cl = M({ color: col, roughness: 0.7 }), a = [ux + dx, 0.05, uz + dz], b = [ux + tx, h - 0.16, uz + tz], c0 = lp3(a, b, 1.0), top = [b[0] + (b[0] - a[0]) * 0.12, h - 0.06, b[2] + (b[2] - a[2]) * 0.12]; bar(cl, a, lp3(a, b, 0.5), 0.022, 9); bar(cl, lp3(a, b, 0.5), lp3(a, b, 0.96), 0.030, 9); bar(K.ink, c0, top, 0.009, 7); bar(K.ink, top, [top[0] + 0.035, top[1] + 0.025, top[2]], 0.009, 7); bar(K.ink, [top[0] + 0.035, top[1] + 0.025, top[2]], [top[0] + 0.06, top[1] - 0.01, top[2]], 0.009, 7); } }
      { const nx = X - 3.05, nz = z - 0.26; for (const s of [-1, 1]) { bar(K.chrome, [nx + s * 0.24, 0.01, nz + 0.10], [nx + s * 0.24, 1.02, nz + 0.02], 0.009, 7); bar(K.chrome, [nx + s * 0.24, 0.01, nz - 0.14], [nx + s * 0.24, 0.62, nz - 0.02], 0.009, 7); } for (const [y, d] of [[0.34, -0.10], [0.66, -0.05]]) { rbox(K.ven, nx, y, nz + d + 0.03, 0.50, 0.014, 0.20, 0.003); for (let i = 0; i < 3; i++) { const xx = nx - 0.155 + i * 0.155; for (let k = 0; k < 3; k++) cellQ(S.solid, [xx + 0.07, y + 0.012, nz + d - 0.055 - k * 0.004], [xx - 0.07, y + 0.012, nz + d - 0.055 - k * 0.004], [xx - 0.07, y + 0.205, nz + d + 0.030 - k * 0.004], [xx + 0.07, y + 0.205, nz + d + 0.030 - k * 0.004], (i + k) % 3 === 1 ? 'leaf2' : 'news'); } bar(K.chrome, [nx - 0.24, y + 0.06, nz + d - 0.09], [nx + 0.24, y + 0.06, nz + d - 0.09], 0.005, 6); } }
      rbox(mWhite, X, 2.83, z - 0.081, 0.47, 0.19, 0.020, 0.004); quadUV(mExit, [X + 0.22, 2.75, z - 0.0925], [X - 0.22, 2.75, z - 0.0925], [X - 0.22, 2.91, z - 0.0925], [X + 0.22, 2.91, z - 0.0925]);
      flush(gL);
      /* THE LEAVES */
      const GD = things.glassDoor = {}; for (const [n, s] of [['l', -1], ['r', 1]]) { const g = new THREE.Group(); g.name = "a leaf of the hotel's glass door"; g.position.set(X + s * 0.965, 0, z); gL.add(g); GD[n] = { g, s }; const w = 0.955, x0 = -s * 0.002, x1 = -s * w, cx = (x0 + x1) / 2, at = (a) => -s * a, y0 = 0.014, y1 = HD;
        for (const a of [0.027, w - 0.027]) rbox(mAlu, at(a), (y0 + y1) / 2, 0, 0.054, y1 - y0, 0.042, 0.005); rbox(mAlu, cx, y1 - 0.030, 0, w - 0.10, 0.060, 0.040, 0.005); rbox(mAlu, cx, y0 + 0.115, 0, w - 0.10, 0.230, 0.040, 0.005); boxW(mSteel, cx, y0 + 0.115, 0, w - 0.13, 0.19, 0.043, 1 | 2);
        vquadZ(mGlass, 0, Math.min(at(0.05), at(w - 0.05)), Math.max(at(0.05), at(w - 0.05)), y0 + 0.23, y1 - 0.06, -1);
        for (const f of [-1, 1]) { bar(K.chrome, [at(0.075), 1.06, f * 0.052], [at(w - 0.075), 1.06, f * 0.052], 0.0125, 10); for (const a of [0.09, w - 0.09]) bar(K.chrome, [at(a), 1.06, f * 0.052], [at(a), 1.06, f * 0.018], 0.0085, 7); }
        /* (its closer on the rail inside; its lock; what is stuck to the glass: the word that says which way, on each face its own, no fruit that smells, no smoke) */
        rbox(K.cream, at(0.20), y1 - 0.032, -0.044, 0.24, 0.050, 0.048, 0.005); bar(mSteelDark, [at(0.27), y1 - 0.004, -0.050], [at(0.46), y1 + 0.018, -0.085], 0.006, 6); latheZ53(K.chrome, [[0.013, 0], [0.013, 0.004], [0.0001, 0.005]], at(w - 0.027), 0.98, 0.021, 1, 14); latheZ53(K.chrome, [[0.013, 0], [0.013, 0.004], [0.0001, 0.005]], at(w - 0.027), 0.98, -0.021, -1, 14);
        const st = (nm, a, y, ww, hh, f) => { const e = f * 0.0016, c = at(a); if (f > 0) cellQ(S.solid, [c - ww / 2, y - hh / 2, e], [c + ww / 2, y - hh / 2, e], [c + ww / 2, y + hh / 2, e], [c - ww / 2, y + hh / 2, e], nm); else cellQ(S.solid, [c + ww / 2, y - hh / 2, e], [c - ww / 2, y - hh / 2, e], [c - ww / 2, y + hh / 2, e], [c + ww / 2, y + hh / 2, e], nm); };
        st('push', w - 0.17, 1.20, 0.13, 0.065, 1); st('pull', w - 0.17, 1.20, 0.13, 0.065, -1); if (s > 0) { st('nosmoke', w - 0.15, 1.42, 0.10, 0.10, 1); st('nosmoke', w - 0.15, 1.42, 0.10, 0.10, -1); } else { st('nodurian', w - 0.15, 1.42, 0.10, 0.10, 1); st('nodurian', w - 0.15, 1.42, 0.10, 0.10, -1); }
        /* its half of the word on the glass, read from the street (from inside it is the wrong way round, as such words are) */
        { const [u0, v0, u1, v1] = sign53('welcome'), um = (u0 + u1) / 2, xe = -s * 0.965, xa = s < 0 ? -0.81 + 0.965 : 0 - 0.965 + 0.0, xb = s < 0 ? 0.965 : 0.81 - 0.965, a = Math.max(Math.min(xa, xb), Math.min(at(0.055), at(w - 0.055))), b = Math.min(Math.max(xa, xb), Math.max(at(0.055), at(w - 0.055))), uu = (x) => { const wx = x + s * 0.965; return um + (wx / 1.62) * (u1 - u0); }; cellQ(S.glass, [a, 1.86 - 0.262, 0.004], [b, 1.86 - 0.262, 0.004], [b, 1.86 + 0.262, 0.004], [a, 1.86 + 0.262, 0.004], '', [uu(a), v0, uu(b), v1]); }
        flush(g); }
    }
    function doorGlass(k, which = 'r') { const G = things.glassDoor; if (!G) return; const a = c01(k) * 78 * DEG; for (const n of ['l', 'r']) { const on = which === 'both' || which === n; G[n].g.rotation.y = on ? -G[n].s * a : 0; } }
'''
s=s.replace("    const GLASSDOOR = 0;\n","")
s=s.replace("      { const m = S.glass; cellZ(m, 'welcome', X, 1.86, LB.z1 + 0.004, 1.62, 0.524, 1); }\n","")
open(D+'b_worldh_hall.js','w',encoding='utf-8').write(s); print('hall',len(s))
ed(D+'b_world.js',[
 ("      if (LIFTNUM.lit) { LIFTNUM.lit[0].visible","      liftRow(text, dir);                                              // (v35.0: and the row of floors in the car: b_worldh_hall.js)\n      if (LIFTNUM.lit) { LIFTNUM.lit[0].visible"),
 ("""      rbox(mSteelDark, X, 2.25, zl + wd + 0.01, 0.30, 0.15, 0.02, 0.004);
      quadUV(mLiftNum, [X - 0.12, 2.19, zl + wd + 0.023], [X + 0.12, 2.19, zl + wd + 0.023], [X + 0.12, 2.31, zl + wd + 0.023], [X - 0.12, 2.31, zl + wd + 0.023]);
""","""      carDress(X, zl + wd, 1, 1);                                      // (v35.0: its laminate, its rails, its worn floor, its tired lamp and, where the red figure was, the row of floors with its own lit: b_worldh_hall.js)
"""),
 ("""      rbox(mSteelDark, X, 2.25, cz1 - 0.01, 0.30, 0.15, 0.02, 0.004);
      quadUV(mLiftNum, [X + 0.12, 2.19, cz1 - 0.023], [X - 0.12, 2.19, cz1 - 0.023], [X - 0.12, 2.31, cz1 - 0.023], [X + 0.12, 2.31, cz1 - 0.023]);
""","""      carDress(X, cz1, -1, -1);                                        // (v35.0: as the floors' own)
"""),
 ("""      vquadZ(mGlass, LB.z1, LB.x0, LB.x1, 0.12, 2.6, -1);
      for (const xx of [LB.x0 + 0.04, X - 2.6, X - 1.0, X, X + 1.0, X + 2.6, LB.x1 - 0.04]) boxW(mAlu, xx, 1.3, LB.z1, 0.06, 2.6, 0.08, 63);
      boxW(mAlu, X, 2.62, LB.z1, LB.x1 - LB.x0, 0.06, 0.1, 63); boxW(mAlu, X, 0.06, LB.z1, LB.x1 - LB.x0, 0.12, 0.08, 63);
      boxW(mLobbyWall, X, 2.9, LB.z1, LB.x1 - LB.x0, 0.6, 0.14, 1 | 2);
      for (const s of [-1, 1]) bar(mAlu, [X + s * 0.12, 0.85, LB.z1 + 0.05], [X + s * 0.12, 1.45, LB.z1 + 0.05], 0.012, 8);
""","""      boxW(mLobbyWall, X, 2.9, LB.z1, LB.x1 - LB.x0, 0.6, 0.14, 1 | 2);
      glassFront(LB, X);                                               // (v35.0: the same panes and frames, its two doors on their hinges: b_worldh_hall.js)
"""),
 ("curtainsAt, key: keyOn,","curtainsAt, key: keyOn, doorGlass,"),
 ("      liftNum('3'); wallClockAt('11:40'); fanAt(0);\n","      liftNum('3'); wallClockAt('11:40'); fanAt(0); doorGlass(0, 'both');\n"),
])
