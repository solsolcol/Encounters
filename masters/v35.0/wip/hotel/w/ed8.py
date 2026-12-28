import sys,re
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
ed(D+'b_worlds_street.js',[
 # a glow is bright in its middle and is gone before its edge; it is never cut in half by the ceiling it hangs under
 ("mvPosition.xy += (uv - 0.5) * aS; mvPosition.z += aS * 0.25; gl_Position = projectionMatrix * mvPosition;'); }; m.customProgramCacheKey = () => 'glows53';",
  "mvPosition.xyz *= 1.0 - min(0.5, aS * 0.9 / max(0.2, -mvPosition.z)); mvPosition.xy += (uv - 0.5) * aS; gl_Position = projectionMatrix * mvPosition;');\n        sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '{ float gr = max(0.0, 1.0 - 2.0 * length(vMapUv - 0.5)); diffuseColor.rgb *= gr * gr * (0.35 + 0.65 * gr * gr); }'); }; m.customProgramCacheKey = () => 'glows53b';"),
 ("glowField([[x, y - 0.04, z + 0.04, 0.62, 0xffc070, 0.42]], 'street', gL); }","glowField([[x, y - 0.04, z + 0.04, 0.95, 0xffc478, 0.62]], 'street', gL); }"),
 # the road's dressing
 ("const edge = (o, j) => {","/* (a patch is cut with a saw and sealed with a line of tar; its stone is the road's own) */\n      const edge = (o, j) => {"),
 ("patch = (i, base, seam) => at(i, () => { x.fillStyle = seam; edge(9, 7); x.fillStyle = base; edge(12, 5); for (let k = 0; k < 2600; k++) { const v = q(); x.fillStyle = v < 0.55 ? 'rgba(8,8,9,0.4)' : 'rgba(150,146,140,0.18)'; x.fillRect(17 + q() * 220, 17 + q() * 220, 1 + q() * 2, 1 + q() * 2); } x.strokeStyle = 'rgba(4,4,5,0.55)'; x.lineWidth = 2; for (let k = 0; k < 2; k++) { let a = 20 + q() * 216, b = 18; x.beginPath(); x.moveTo(a, b); while (b < 236) { b += 14; a += (q() - 0.5) * 18; x.lineTo(a, b); } x.stroke(); } });",
  "patch = (i, base, seam) => at(i, () => { x.filter = 'blur(1.2px)'; x.fillStyle = seam; edge(6, 4); x.filter = 'none'; x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; edge(11, 3); x.globalCompositeOperation = 'source-over'; x.fillStyle = base; edge(10, 3); for (let k = 0; k < 5200; k++) { const v = q(); x.fillStyle = v < 0.5 ? 'rgba(10,10,11,0.16)' : 'rgba(150,146,140,0.10)'; x.fillRect(14 + q() * 226, 14 + q() * 226, 1, 1); } x.strokeStyle = 'rgba(6,6,7,0.34)'; x.lineWidth = 1.3; { let a = 60 + q() * 136, b = 12; x.beginPath(); x.moveTo(a, b); while (b < 243) { b += 5 + q() * 6; a += (q() - 0.5) * 9; x.lineTo(a, b); } x.stroke(); } });"),
 ("patch(2, 'rgba(44,44,46,0.66)', 'rgba(12,12,13,0.55)'); patch(3, 'rgba(104,101,96,0.34)', 'rgba(16,16,17,0.42)');","patch(2, 'rgba(22,22,24,0.40)', 'rgba(8,8,9,0.72)'); patch(3, 'rgba(112,109,104,0.16)', 'rgba(8,8,9,0.60)');"),
 ("[1, X - 13.0, Z + 6.3, 1.8, 1.3, 0], [3, X + 29.0, Z + 10.2, 3.0, 1.6, 0], [0, X - 23.0, Z + 8.0, 0.92, 0.92, 0]]) lay(i, xx, zz, w, d, a); }",
  "[1, X - 13.0, Z + 6.3, 1.8, 1.3, 0], [3, X + 29.0, Z + 10.2, 3.0, 1.6, 0], [0, X - 23.0, Z + 8.0, 0.92, 0.92, 0]]) lay(i, xx, zz, w, d, a);\n      /* where the wheels run, polished and blackened, and the oil between them: the length of each lane */\n      { const [c2, y2] = wCanvas(8, 128), I = y2.createImageData(8, 128); for (let j = 0; j < 128; j++) { const u = (j + 0.5) / 128 * 3.2 - 1.6, k = 0.30 * (Math.exp(-Math.pow((Math.abs(u) - 0.74) / 0.25, 2)) + 0.55 * Math.exp(-Math.pow(u / 0.30, 2))); for (let i = 0; i < 8; i++) { const o = (j * 8 + i) * 4; I.data[o] = 6; I.data[o + 1] = 6; I.data[o + 2] = 7; I.data[o + 3] = 255 * k; } } y2.putImageData(I, 0, 0);\n        const mw = B({ map: tex(done(THREE, c2, false)), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); for (const zc of [Z + 6.78, Z + 10.24]) quadUV(mw, [X - 62, y + 0.0011, zc + 1.6], [X + 62, y + 0.0011, zc + 1.6], [X + 62, y + 0.0011, zc - 1.6], [X - 62, y + 0.0011, zc - 1.6]); } }"),
 ("function roadBits(X, y) { mAsphalt.color.setScalar(1.45);","function roadBits(X, y) { mAsphalt.color.setScalar(1.30);"),
])
s=open(D+'b_worlds_street.js',encoding='utf-8').read()
a="    /* THE ROAD, looked down on from a window:"; assert s.count(a)==1
s=s.replace(a,"""    /* THE TAR: stone and bitumen worn even, three metres a picture (it had soft pale spots laid on it for variety: from a window over it, and under a lamp, they stood on the road as lights with nothing over them) */
    function wTar(seed) { const W = 512, [c, x] = wCanvas(W, W), r = rng(seed), I = x.createImageData(W, W), D = I.data, wv = Array.from({ length: 9 }, () => [((r() * 7) | 0) - 3, 1 + ((r() * 4) | 0), r() * 6.283, 0.5 + r() * 0.9]), q = 2 * Math.PI / W;
      for (let j = 0, o = 0; j < W; j++) for (let i = 0; i < W; i++, o += 4) { let v = 57 + (r() - 0.5) * 17; for (const [a, b, p, k] of wv) v += k * Math.sin((a * i + b * j) * q + p); D[o] = v + 1; D[o + 1] = v; D[o + 2] = v; D[o + 3] = 255; } x.putImageData(I, 0, 0);
      for (let i = 0; i < 7000; i++) { const v = 74 + r() * 62; x.fillStyle = `rgba(${v + 3 | 0},${v | 0},${v - 5 | 0},${0.16 + r() * 0.34})`; x.fillRect(r() * W, r() * W, 1 + (r() < 0.3 ? 1 : 0), 1); } for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(14,14,15,${0.15 + r() * 0.3})`; x.fillRect(r() * W, r() * W, 1 + r(), 1 + r()); }
      return c; }
    /* A KERB painted red and white by hand, a metre each, four of them a picture: rubbed by tyres along its foot, chipped to the concrete at its edges, dirty where the gutter is, a joint between stone and stone (it had wore round dark clouds, the same on every white one) */
    function wKerb(seed) { const [c, x] = wCanvas(1024, 64), r = rng(seed); [[152, 40, 32], [214, 208, 194], [144, 36, 30], [204, 199, 186]].forEach(([R, G, Bl], n) => { const x0 = n * 256; x.fillStyle = `rgb(${R},${G},${Bl})`; x.fillRect(x0, 0, 256, 64);
        for (let i = 0; i < 700; i++) { x.fillStyle = r() < 0.5 ? 'rgba(255,250,240,0.06)' : 'rgba(40,34,28,0.07)'; x.fillRect(x0 + r() * 256, r() * 64, 1 + r() * 5, 1 + r()); }
        for (let i = 0; i < 26; i++) { const w = 10 + r() * 90, y = 18 + r() * r() * 44; x.fillStyle = `rgba(24,22,21,${0.05 + r() * 0.16})`; x.fillRect(x0 + r() * (256 - w), y, w, 1 + r() * 1.6); }
        for (let i = 0; i < 9; i++) { const e = r() < 0.6, w = 3 + r() * 13, h = 2 + r() * 6, px = e ? (r() < 0.5 ? 0 : 256 - w) : r() * 240, py = e ? r() * 58 : (r() < 0.6 ? 0 : 60 - h); x.fillStyle = `rgba(${118 + r() * 24 | 0},${112 + r() * 22 | 0},${102 + r() * 20 | 0},${0.55 + r() * 0.4})`; x.beginPath(); x.ellipse(x0 + px + w / 2, py + h / 2, w / 2, h / 2, r() * 3, 0, 7); x.fill(); }
        x.fillStyle = 'rgba(20,18,16,0.62)'; x.fillRect(x0, 0, 2, 64); });
      const g = x.createLinearGradient(0, 26, 0, 64); g.addColorStop(0, 'rgba(30,26,22,0)'); g.addColorStop(1, 'rgba(30,26,22,0.42)'); x.fillStyle = g; x.fillRect(0, 26, 1024, 38); return c; }

"""+a); open(D+'b_worlds_street.js','w',encoding='utf-8').write(s)
b=open(D+'b_world.js',encoding='utf-8').read()
i=b.index("    const mKerbRW = M({ map: wPic((() => {"); j=b.index("\n    const mPole = M(",i); b=b[:i]+"    const mKerbRW = M({ map: wPic(wKerb(53077), 4.0, 0.3), roughness: 0.8 });"+b[j:]
a="const mAsphalt = M({ map: wPic(wAsphalt(53022), 3.0, 3.0), roughness: 0.92 });"; assert b.count(a)==1; b=b.replace(a,"const mAsphalt = M({ map: wPic(wTar(53022), 3.0, 3.0), roughness: 0.92 });")
i=b.index("    function wAsphalt(seed) {"); j=b.index("    /* a roller shutter's slats",i); k=b.rfind('\n',0,i-1)+1; print('above wAsphalt:',b[k:i][:200]); assert b.count('wAsphalt(')==1; b=b[:i]+b[j:]
open(D+'b_world.js','w',encoding='utf-8').write(b); print('b_world',len(b))
ed(D+'b_worldh_hall.js',[
 ("cup53(C.x1 - 0.17, y1, cz + 1.04, 0.7);                          // (clear of the line from over his shoulder to her face)","cup53(C.x1 - 0.16, y1, cz - 0.58, 0.7);                          // (clear of every line to her face: from over his shoulder, and from across the hall)"),
 ("[X + dx, H - 0.02, Z + dz, 0.40, 0xffd6a0, 0.42]","[X + dx, H - 0.012, Z + dz, 0.46, 0xffd6a0, 0.55]"),
 ("for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? 'rgba(255,255,250,0.034)' : 'rgba(40,30,20,0.026)'; x.fillRect(r() * 512, r() * 512, 1 + r() * 2.2, 1 + r() * 2.2); }","for (let i = 0; i < 26000; i++) { x.fillStyle = r() < 0.5 ? 'rgba(255,255,250,0.050)' : 'rgba(40,30,20,0.036)'; x.fillRect(r() * 512, r() * 512, 1, 1); }"),
])
ed(D+'b_worldl_light.js',[
 ("rlSet(V, 'win', (p === 'r508' ? 0.16 : 1) * G.win);","rlSet(V, 'win', (p === 'r508' ? 0.22 : 1) * lightK(R.look + 'Win') * G.win);"),
 ("if (day) rlSet(V, 'street', 5.0 * G.street, 0.95, 1.0, 1.25);","if (day) rlSet(V, 'street', 3.2 * G.street, 0.95, 1.0, 1.25);"),
 ("w: [1.0, 0.82, 0.58, 0.55], k: 2.9,","w: [1.0, 0.82, 0.58, 0.55], k: 3.5,"),
 ("const RLNEAR = { room: 0.42,","const RLNEAR = { room: 0.60,"),
])
ed(D+'b_worldr_rooms.js',[
 ("const r = rng(seed), BX = [","const S = kit53().S, r = rng(seed), BX = ["),
 ("h: 0.0034 + r() * 0.0050,","h: 0.0050 + r() * 0.0072,"),
 ("for (let i = 0; i < 6; i++) F.push([-0.3 + r() * 0.6, -0.2 + r() * 0.6, r() * 6.28, 0.12 + r() * 0.16]);","for (let i = 0; i < 9; i++) F.push([-0.3 + r() * 0.6, -0.2 + r() * 0.6, r() * 6.28, 0.12 + r() * 0.20]);"),
 ("      g.computeVertexNormals(); _rm.makeTranslation(b.cx, 0, cz); geo(bedCloth.m ||","""      /* the runner's two long edges bound in the same braid as the shelf's cloth (the maker had left them ragged) */
      { const xs = [-0.4465, -0.440, -0.430, -0.420, -0.410, -0.390, -0.350, -0.250, -0.100, 0, 0.100, 0.250, 0.350, 0.390, 0.410, 0.420, 0.430, 0.440, 0.4465], [u0, v0, u1, v1] = sign53('braid'), LEN = 0.19, W = 0.0066;
        for (const [z0, sl, ys] of [[0.5635, 0.020, [0.170, 0.386, 0.409, 0.418, 0.423, 0.431, 0.437, 0.436, 0.433, 0.432, 0.431, 0.433, 0.431, 0.425, 0.417, 0.410, 0.400, 0.377, 0.170]], [0.9165, 0.075, [0.170, 0.350, 0.389, 0.400, 0.406, 0.413, 0.418, 0.421, 0.421, 0.421, 0.420, 0.420, 0.419, 0.4125, 0.405, 0.3985, 0.387, 0.336, 0.170]]]) { let ph = 0; const P = xs.map((x, i) => [x, ys[i], z0 - sl * Math.max(0, 0.38 - ys[i])]);
          for (let i = 0; i < xs.length - 1; i++) { let [ax, ay, az] = P[i]; const [bx, by, bz] = P[i + 1], tot = Math.hypot(bx - ax, by - ay, bz - az), n = Math.max(1, Math.ceil(tot / 0.095)); for (let k = 0; k < n; k++) { const p = lp3(P[i], P[i + 1], k / n), q = lp3(P[i], P[i + 1], (k + 1) / n), l = tot / n, dx = (q[0] - p[0]) / l, dy = (q[1] - p[1]) / l, ox = -dy * 0.0024, oy = dx * 0.0024; if (ph + l / LEN > 1) ph = 0; const ua = u0 + (u1 - u0) * ph, ub = u0 + (u1 - u0) * (ph + l / LEN); ph += l / LEN; const X = b.cx, Z = b.zb + 1.035;
            cellQ(S.solid, [X + p[0] + ox, p[1] + oy, Z + p[2] + W], [X + q[0] + ox, q[1] + oy, Z + q[2] + W], [X + q[0] + ox, q[1] + oy, Z + q[2] - W], [X + p[0] + ox, p[1] + oy, Z + p[2] - W], '', [ua, v0, ub, v1]); } } } }
      g.computeVertexNormals(); _rm.makeTranslation(b.cx, 0, cz); geo(bedCloth.m ||"""),
])
ed('masters/v31.0/props/signs/signs.py',[
 ("o[..., :3] = (104, 70, 34); o[..., 3] = (np.clip(k, 0, 1) * 255).astype('u1')","o[..., :3] = (120, 88, 50); o[..., 3] = (np.clip(k, 0, 1) * 150).astype('u1')"),
 ("o[..., 3] = (np.clip(k, 0, 1) * 190).astype('u1')","o[..., 3] = (np.clip(k, 0, 1) * 120).astype('u1')"),
])
