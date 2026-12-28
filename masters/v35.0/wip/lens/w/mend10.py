R='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/masters/v32.0/parts/'; V=R+'b_worldv_village.js'; s=open(V,encoding='utf-8').read()
def one(a,b,n=1):
    global s; assert s.count(a)==n,(a[:110],s.count(a)); s=s.replace(a,b)
# --- a used tissue: a few big folds, squashed, never the same twice
a=s.index("k = f > 1 ? 0.60 + 0.34 * Math.abs("); b=s.index(" : 0.62 + 0.62 * Math.abs(",a); s=s[:a]+"k = f > 1 ? 0.66 + 0.40 * Math.pow(Math.abs(Math.sin(X * 78 + Y * 41 + sd + 1.9 * Math.sin(Z * 62 + sd))), 1.6) + 0.20 * Math.abs(Math.sin(Z * 128 - X * 57 + 2.3 * Math.sin(Y * 91 + sd * 2))) + 0.05 * Math.sin(X * 410 + Z * 367 + Y * 289)"+s[b:]
one("p = g.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i)","p = g.attributes.position, sd = lx * 37 + lz * 91; for (let i = 0; i < p.count; i++) { const X = p.getX(i)")
one("p.setXYZ(i, X * k, Y * k * 0.7, Z * k); }","p.setXYZ(i, X * k * 1.12, Y * k * 0.62, Z * k * 0.92); }")
# --- the taxi's number over the whole of the plate that was
one("new THREE.PlaneGeometry(0.39, 0.122)","new THREE.PlaneGeometry(0.40, 0.150)"); one("pl.position.set(0, 0.764, 2.099);","pl.position.set(0, 0.774, 2.101);"); one("const [c, x] = wCanvas(256, 80); x.fillStyle = '#d9d8d0'; x.fillRect(0, 0, 256, 80); x.strokeStyle = 'rgba(30,30,28,0.5)'; x.lineWidth = 3; x.strokeRect(4, 4, 248, 72);","const [c, x] = wCanvas(256, 96); x.fillStyle = '#d9d8d0'; x.fillRect(0, 0, 256, 96); x.strokeStyle = 'rgba(30,30,28,0.5)'; x.lineWidth = 3; x.strokeRect(4, 4, 248, 88);")
one("x.font = 'bold 50px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SHD 2714 N', 128, 43, 232); const gr = x.createLinearGradient(0, 0, 0, 80);","x.font = 'bold 54px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SHD 2714 N', 128, 51, 234); const gr = x.createLinearGradient(0, 0, 0, 96);"); one("x.fillStyle = gr; x.fillRect(0, 0, 256, 80);","x.fillStyle = gr; x.fillRect(0, 0, 256, 96);")
# --- the earth round a lamp's block: one soft stain over the lit ground, no edge of its own
a=s.index("      const r = rng(54760), PM = 256 / 1.40, HB = 0.306,"); b=s.index("      for (const s of RS.lamps) { const o = roadPos(s, 1.956)",a)
s=s[:a]+"""      const r = rng(54760), HB = 0.306, n2 = (x, y) => Math.sin(x * 11.3 + 2.1 * Math.sin(y * 7.7)) * 0.5 + Math.sin(y * 17.9 + 1.7 * Math.sin(x * 13.1)) * 0.3 + Math.sin((x + y) * 41.0 + 2 * Math.sin(x * 29)) * 0.2, [c2, y] = wCanvas(192, 192), I = y.createImageData(192, 192);
      for (let j = 0; j < 192; j++) for (let i = 0; i < 192; i++) { const a = ((i + 0.5) / 192 - 0.5) * 1.40, b = ((j + 0.5) / 192 - 0.5) * 1.40, d = Math.hypot(Math.max(0, Math.abs(a) - HB + 0.03), Math.max(0, Math.abs(b) - HB + 0.03)), w = 0.215 + 0.075 * n2(a * 1.7 + 1.2, b * 1.7), e = Math.min(1, Math.max(0, 1 - d / w)), earth = 0.66 * e * e * (3 - 2 * e) * (0.80 + 0.20 * r()), dark = Math.min(1, 0.90 * Math.exp(-d * d / 0.0060) + 0.34 * Math.exp(-d * d / 0.030)), al = 1 - (1 - earth) * (1 - dark), g = (1 - dark) * (0.75 + 0.5 * r()), k = (j * 192 + i) * 4;
        I.data[k] = 46 * g; I.data[k + 1] = 33 * g; I.data[k + 2] = 18 * g; I.data[k + 3] = 255 * al; } y.putImageData(I, 0, 0);
      const mD = B({ map: tex(done(THREE, c2, false)), transparent: true, depthWrite: false, opacity: 0.92 }), pos = [], uv = [], ix = [];
"""+s[b:]
one("        if (up) quadUV(mE, e[0], e[1], e[2], e[3]); else quadUV(mE, e[1], e[0], e[3], e[2]);\n","")
one("    function footing54v(night) {","    function footing54v() {")
open(V,'w',encoding='utf-8').write(s); p=R+'b_xroad.js'; t=open(p,encoding='utf-8').read(); assert t.count("footing54v(night);")==1; open(p,'w',encoding='utf-8').write(t.replace("footing54v(night);","footing54v();")); print('mended')
