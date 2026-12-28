import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
put("    function keyOn(no, on) { const g = KEYS53.look[no]; if (g) g.visible = !!on; }\n","""    function keyOn(no, on) { const g = KEYS53.look[no]; if (g) g.visible = !!on; }
    /* ANOTHER KEY, NEAR: 214 laid on the counter's ledge as she gives it, for a picture of nothing else (the sixth second of ending A: a lens two hands away). The board's own, at the size of a picture: a thick tag of old amber plastic cut round at its corners, its number cut into it by a router and filled with a cream paint, thirty years of pockets on it; a split ring;
       a flat key resting on the tag's corner with its tip on the ledge; the soft shade they lie in. Its number's head lies away from whoever stands before the counter. WORLD.keyNear([x, y of the ledge, z], how far it is turned); keyNear(null) takes it away */
    const KEYNEAR = { g: null };
    function keyNearMake() {
      const K = kit53(), g = KEYNEAR.g = new THREE.Group(), r = rng(21453); g.name = "214's key, near"; g.visible = false; gL.add(g);
      const [c, x] = wCanvas(640, 512), T = [0, 0, 406, 512], KY = [414, 0, 220, 512];
      /* the tag's face */
      x.fillStyle = '#9c6418'; x.fillRect(...T); { const q = x.createRadialGradient(203, 270, 40, 203, 256, 330); q.addColorStop(0, 'rgba(206,150,66,0.42)'); q.addColorStop(0.55, 'rgba(160,100,30,0.05)'); q.addColorStop(1, 'rgba(52,26,6,0.62)'); x.fillStyle = q; x.fillRect(...T); }
      for (let i = 0; i < 240; i++) { const a = r() * 406, b = r() * 512, l = 6 + 70 * r() * r(), w = (r() - 0.5) * 0.7 + (r() < 0.3 ? 1.5 : 0); x.strokeStyle = r() < 0.62 ? 'rgba(244,206,140,' + (0.05 + 0.20 * r() * r()).toFixed(3) + ')' : 'rgba(40,18,4,' + (0.06 + 0.16 * r()).toFixed(3) + ')'; x.lineWidth = 0.5 + 1.1 * r() * r(); x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(w) * l, b + Math.sin(w) * l); x.stroke(); }
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 206px Arial, Helvetica, sans-serif'; x.lineJoin = 'round'; const no = (dx, dy, col, lw) => { x.save(); x.translate(203 + dx, 306 + dy); x.scale(0.96, 1.08); if (lw) { x.strokeStyle = col; x.lineWidth = lw; x.strokeText('214', 0, 0); } else { x.fillStyle = col; x.fillText('214', 0, 0); } x.restore(); };
      no(4, 5, 'rgba(255,214,140,0.55)', 15); no(-2, -3, 'rgba(34,14,2,0.90)', 15); no(0, 0, '#5a3208', 10); no(1.5, 2, '#cdbf9c', 0); no(2.5, 3.5, 'rgba(236,226,196,0.80)', 0);
      for (let i = 0; i < 420; i++) { const a = 40 + r() * 326, b = 205 + r() * 200; x.fillStyle = 'rgba(' + (r() < 0.5 ? '120,74,22' : '70,40,10') + ',' + (0.10 + 0.34 * r() * r()).toFixed(3) + ')'; x.fillRect(a, b, 0.8 + 2.6 * r() * r(), 0.8 + 2.0 * r() * r()); }
      x.strokeStyle = 'rgba(232,176,96,0.30)'; x.lineWidth = 7; x.strokeRect(3, 3, 400, 506); { const q = x.createRadialGradient(203, 62, 24, 203, 62, 60); q.addColorStop(0, 'rgba(30,14,2,0.85)'); q.addColorStop(0.35, 'rgba(60,32,6,0.45)'); q.addColorStop(1, 'rgba(60,32,6,0)'); x.fillStyle = q; x.fillRect(130, 0, 150, 130); }
      /* the key's: nickel worn to its brass, the two milled grooves of its blade */
      { const q = x.createLinearGradient(KY[0], 0, KY[0] + KY[2], 0); q.addColorStop(0, '#8d7a4a'); q.addColorStop(0.2, '#b9ae8c'); q.addColorStop(0.75, '#c4bb9e'); q.addColorStop(1, '#8a7443'); x.fillStyle = q; x.fillRect(...KY); }
      for (let i = 0; i < 260; i++) { const a = KY[0] + r() * KY[2], b = r() * 512, l = 5 + 60 * r() * r(), w = Math.PI / 2 + (r() - 0.5) * 1.1; x.strokeStyle = r() < 0.5 ? 'rgba(255,246,214,' + (0.05 + 0.25 * r() * r()).toFixed(3) + ')' : 'rgba(58,44,16,' + (0.05 + 0.24 * r() * r()).toFixed(3) + ')'; x.lineWidth = 0.5 + r(); x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(w) * l, b + Math.sin(w) * l); x.stroke(); }
      for (const [u, w] of [[0.43, 9], [0.56, 6]]) { const a = KY[0] + KY[2] * u; x.fillStyle = 'rgba(44,32,12,0.88)'; x.fillRect(a, 232, w, 270); x.fillStyle = 'rgba(250,236,196,0.55)'; x.fillRect(a + w, 232, 2, 270); }
      const map = tex(done(THREE, c, false)); map.anisotropy = 8; const mTagN = M({ map, roughness: 0.36, emissive: 0x040201 }), mKeyN = M({ map, roughness: 0.33, metalness: 0.75, emissive: 0x060504 });
      const cap = (sh, d, bv, m, R, w0, w1, h0, h1) => { const e = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelOffset: -bv, bevelSegments: 3, curveSegments: 14 }), P = e.attributes.position, U = e.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, (R[0] + R[2] * Math.max(0.006, Math.min(0.994, (P.getX(i) - w0) / (w1 - w0)))) / 640, (R[1] + R[3] * Math.max(0.004, Math.min(0.996, 1 - (P.getY(i) - h0) / (h1 - h0)))) / 512); owned.push(e); const q = new THREE.Mesh(e, m); g.add(q); return q; };
      /* (everything here in metres, as one looks down on it: x to the right, y toward the number's head, z up off the ledge) */
      { const a = 0.023, b = 0.029, k = 0.0075, sh = new THREE.Shape(); sh.moveTo(-a + k, -b); sh.lineTo(a - k, -b); sh.absarc(a - k, -b + k, k, -Math.PI / 2, 0); sh.lineTo(a, b - k); sh.absarc(a - k, b - k, k, 0, Math.PI / 2); sh.lineTo(-a + k, b); sh.absarc(-a + k, b - k, k, Math.PI / 2, Math.PI); sh.lineTo(-a, -b + k); sh.absarc(-a + k, -b + k, k, Math.PI, Math.PI * 1.5); const h = new THREE.Path(); h.absarc(0, 0.022, 0.0031, 0, Math.PI * 2, true); sh.holes.push(h); const q = cap(sh, 0.0032, 0.0012, mTagN, T, -a, a, -b, b); q.position.z = 0.0014; q.rotation.x = 0.014; }
      { const sh = new THREE.Shape(), w = 0.0040; sh.absarc(0, 0, 0.0122, -Math.PI / 2 + 0.36, Math.PI * 1.5 - 0.36); sh.lineTo(-0.0047, -0.0150); sh.lineTo(-w, -0.0160); sh.lineTo(-w, -0.0425); sh.lineTo(-w + 0.0022, -0.0452); const Y = [-0.0436, -0.0412, -0.0388, -0.0362, -0.0338, -0.0312, -0.0288, -0.0262, -0.0238, -0.0214, -0.0190], X = [0.0006, 0.0030, 0.0012, 0.0034, 0.0004, 0.0026, 0.0016, 0.0036, 0.0010, 0.0038, 0.0038]; for (let i = 0; i < Y.length; i++) sh.lineTo(X[i], Y[i]); sh.lineTo(w, -0.0160); sh.lineTo(0.0047, -0.0150); const h = new THREE.Path(); h.absarc(0, 0.0066, 0.0033, 0, Math.PI * 2, true); sh.holes.push(h);
        const q = cap(sh, 0.0010, 0.0005, mKeyN, KY, -0.0125, 0.0125, -0.0455, 0.0125), o = new THREE.Group(); g.remove(q); o.add(q); g.add(o); o.position.set(0.0262, 0.0236, 0.0070); o.rotation.set(-0.108, 0, 0.24, 'ZYX'); }
      for (const [dz, t] of [[0, 0], [0.0017, 0.05]]) { const e = new THREE.TorusGeometry(0.0150, 0.0009, 9, 56); owned.push(e); const q = new THREE.Mesh(e, K.chrome); q.position.set(0.0106, 0.0332, 0.0046 + dz); q.rotation.set(0.10 + t, -0.10, 0); g.add(q); }
      /* the shade they lie in, and the ledge as it is seen from so near: fine scratches, half a ring of somebody's glass */
      { const [c2, y] = wCanvas(512, 512), S5 = 512 / 0.17, X5 = (u) => 256 + (u - 0.008) * S5, Y5 = (v) => 256 - (v - 0.008) * S5; y.clearRect(0, 0, 512, 512);
        for (let i = 0; i < 150; i++) { const a = r() * 512, b = r() * 512, l = 10 + 120 * r() * r(), w = r() * 6.283; y.strokeStyle = 'rgba(214,196,168,' + (0.03 + 0.12 * r() * r()).toFixed(3) + ')'; y.lineWidth = 0.5 + 0.7 * r(); y.beginPath(); y.moveTo(a, b); y.lineTo(a + Math.cos(w) * l, b + Math.sin(w) * l); y.stroke(); }
        y.strokeStyle = 'rgba(206,190,160,0.10)'; y.lineWidth = 5; y.beginPath(); y.arc(70, 420, 118, -1.5, 0.9); y.stroke(); y.lineWidth = 2; y.beginPath(); y.arc(70, 420, 109, -1.2, 0.5); y.stroke();
        const sh = (f, bl, a, dx, dy) => { y.save(); y.shadowColor = 'rgba(0,0,0,' + a + ')'; y.shadowBlur = bl; y.shadowOffsetX = 2000 + dx; y.shadowOffsetY = dy; y.fillStyle = '#000'; y.strokeStyle = '#000'; y.translate(-2000, 0); f(); y.restore(); };
        const tag = () => y.fillRect(X5(-0.0225), Y5(0.0285), 0.045 * S5, 0.057 * S5), key = () => { y.save(); y.translate(X5(0.0262), Y5(0.0236)); y.rotate(-0.24); y.beginPath(); y.arc(0, 0, 0.012 * S5, 0, 6.283); y.fill(); y.fillRect(-0.004 * S5, 0.010 * S5, 0.0078 * S5, 0.035 * S5); y.restore(); }, ring = () => { y.lineWidth = 0.0024 * S5; y.beginPath(); y.arc(X5(0.0106), Y5(0.0332), 0.015 * S5, 0, 6.283); y.stroke(); };
        for (const f of [tag, ring, key]) { sh(f, 26, 0.62, -20, 9); sh(f, 7, 0.75, -5, 3); }
        const t2 = tex(done(THREE, c2, false)), m2 = M({ map: t2, roughness: 0.6, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), e = new THREE.PlaneGeometry(0.17, 0.17); owned.push(e); const q = new THREE.Mesh(e, m2); q.position.set(0.008, 0.008, 0.0004); q.renderOrder = 1; g.add(q); }
      /* laid: its right hand along the counter toward the lift, its head away from who stands before it */
      g.matrixAutoUpdate = true; KEYNEAR.q0 = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1, 0)));
    }
    function keyNear(at, turn = 0.16) { const g = KEYNEAR.g; if (!g) return; g.visible = !!at; if (!at) return; g.position.set(at[0], at[1], at[2]); g.quaternion.setFromAxisAngle(_rv.set(0, 1, 0), turn).multiply(KEYNEAR.q0); }
""")
put("doorGlass, plantAside,","doorGlass, keyNear, plantAside,")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
