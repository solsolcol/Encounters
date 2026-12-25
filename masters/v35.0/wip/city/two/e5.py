import sys
T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tree/masters/v33.0/parts/'
def ed(f,pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: raise SystemExit(f'{f}: {n} times: {a[:110]}')
        s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s); print(f,len(pairs),'edits')
ed('b_worldy_near.js',[
 ("man: { at: [0.36, 0.47, -0.17], lean: -0.27, feet: [0.12, 0.30, -0.80], cut: 0.60 }","man: { at: [0.36, 0.44, -0.17], s: 0.9, top: 1.29, lean: -0.34, feet: [0.12, 0.30, -0.76], cut: 0.60 }"),
 ("man: { at: [0.38, 0.80, -0.30], lean: -0.2, feet: [0.12, 0.52, -0.92], cut: 0.94 }","man: { at: [0.38, 0.78, -0.30], s: 0.95, top: 1.68, lean: -0.24, feet: [0.12, 0.52, -0.92], cut: 0.94 }"),
 ("man: { at: [0.6, 1.33, -4.55], lean: 0.02,","man: { at: [0.6, 1.33, -4.55], s: 0.96, top: 2.45, lean: 0.02,"),
 ("man: { at: [0, 0.865, -0.20], lean: 0.16, feet: [0.19, 0.42, -0.62], hands: [0.37, 1.172, -0.655, 0.62, 0.95, -0.25], cut: 0 }","man: { at: [0, 0.80, -0.13], s: 0.86, top: 1.70, lean: 0.33, feet: [0.19, 0.42, -0.56], hands: [0.365, 1.165, -0.645, 0.62, 0.95, -0.2], cut: 0 }"),
 ("bd: [0.16, 0.30, 0.66, 0.80]","bd: [0.27, 0.38, 0.60, 0.68]"),
 ("m = cloneSkinned(body.scene), b = {}, V = (x, y, z)","m = cloneSkinned(body.scene), b = {}; m.scale.multiplyScalar(M0.s || 1); const V = (x, y, z)"),
 ("for (let i = 0; i < n; i++) { mesh.getVertexPosition(i, v); mesh.localToWorld(v); pos.set([-v.x, v.y, -v.z], i * 3); }\n","let hi = 0; for (let i = 0; i < n; i++) { mesh.getVertexPosition(i, v); mesh.localToWorld(v); pos.set([-v.x, v.y, -v.z], i * 3); hi = Math.max(hi, v.y); } if (hi > M0.top) for (let i = 0; i < n; i++) pos[i * 3 + 1] -= hi - M0.top;      // (his head under its roof: a small car, a tall man; what is let down is under the sill)\n"),
 ("const J = mesh.geometry.attributes.skinIndex, K = mesh.geometry.attributes.skinWeight, hd = ['Left', 'Right'].map(s => mesh.skeleton.bones.indexOf(b[s + 'Hand'])), glove = (i) => { if (!S.open) return false; let w = 0; for (let c = 0; c < 4; c++) if (hd.includes(J.getComponent(i, c))) w += K.getComponent(i, c); return w > 0.45; };",
  "const wr = ['Left', 'Right'].map(s => { const h = b[s + 'Hand'].getWorldPosition(new THREE.Vector3()), f = b[s + 'ForeArm'].getWorldPosition(new THREE.Vector3()); return { h: [-h.x, h.y, -h.z], d: new THREE.Vector3(f.x - h.x, h.y - f.y, f.z - h.z).normalize() }; }), glove = (i) => S.open && wr.some(({ h, d }) => { const x = pos[i * 3] - h[0], y = pos[i * 3 + 1] - h[1], z = pos[i * 3 + 2] - h[2]; return x * d.x + y * d.y + z * d.z > -0.015 && Math.hypot(x, y, z) < 0.24; });"),
 ("lathe(mACBody, [[r + 0.002, 0.0], [r + 0.022, 0.0], [r + 0.022, 0.035], [r + 0.004, 0.06]], x, y, z, 14); hvX(mStreak, x - f * (d - 0.014), z - 0.2, z + 0.2, y + 0.02, y + 1.1, f); }","lathe(mACBody, [[r + 0.002, 0.0], [r + 0.022, 0.0], [r + 0.022, 0.035], [r + 0.004, 0.06]], x, y, z, 14); }"),
 ("    function drainFoot(x, y, z, r, f, d) {","    function drainFoot(x, y, z, r) {"),
 ("    /* THE FOOT OF A DRAINPIPE: down to the paving, in a collar, the damp it leaves round it */","    /* THE FOOT OF A DRAINPIPE: down to the paving, in its collar */"),
 ("cover: M({ color: 0x34353a, roughness: 0.7 }) }; }","cover: M({ color: 0x34353a, roughness: 0.7 }), board: M({ map: wPic(wPaint('#7c7a72', 55376, 260, 0.03), 0.7, 0.7), roughness: 0.85, emissive: 0x040404 }) }; }"),
 ("const mPorc = M({ color: 0xb9b5ad, roughness: 0.2 })","const mPorc = M({ color: 0xd0ccc4, roughness: 0.2 })"),
 ("lay([[0.007, 0.85, 0], [0.022, 0.5, 0.005], [0.05, 0.25, 0.012]], rect(-0.07, 0.08, 0.071, 0.156, 0.12));","lay([[0.010, 0.95, 0.002], [0.026, 0.65, 0.008], [0.055, 0.35, 0.016]], rect(-0.07, 0.08, 0.072, 0.157, 0.12));"),
 ("transparent: true, opacity: 0.72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), g = new THREE.PlaneGeometry(W, W);","transparent: true, opacity: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), g = new THREE.PlaneGeometry(W, W);"),
 ("      carPaint(me.material, U, S, false);","      if (R.key === 'w55bus') busBoard(R.g);\n      carPaint(me.material, U, S, false);"),
 ("    /* WHAT OF IT THE LENS IS NEAR ENOUGH TO SEE,","    /* the bus's route over its windscreen, black on its cream roller blind (the model's was blank), and its number plate */\n    function busBoard(g) { const [c, x] = wCanvas(512, 192); x.fillStyle = '#d8d2bf'; x.fillRect(0, 0, 512, 192); x.fillStyle = '#15140f'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 92px Arial, Helvetica, sans-serif'; x.fillText('511', 256, 58); x.fillStyle = '#e2ded2'; x.fillRect(0, 112, 256, 80); x.fillStyle = '#17191d'; x.font = 'bold 54px Arial, Helvetica, sans-serif'; x.fillText('11-8263', 128, 154);\n      const q = new THREE.BufferGeometry(), P = [], U = [], add = (w, h, y, z, u1, v0, v1) => { P.push(w, y - h, z, -w, y - h, z, -w, y + h, z, w, y - h, z, -w, y + h, z, w, y + h, z); U.push(0, v0, u1, v0, u1, v1, 0, v0, u1, v1, 0, v1); }; add(0.63, 0.115, 2.685, -5.362, 1, 0.417, 1); add(0.165, 0.048, 0.60, -5.545, 0.5, 0, 0.417);\n      q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); q.computeVertexNormals(); owned.push(q); const t = tex(done(THREE, c, false)), m = new THREE.Mesh(q, M({ map: t, roughness: 0.6, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.12 })); m.name = \"the bus's route and its plate\"; g.add(m); }\n    /* WHAT OF IT THE LENS IS NEAR ENOUGH TO SEE,"),
])
ed('b_world.js',[
 ("drainFoot(X - sx * 0.08, y0, pz, 0.05, -sx, 0.08);","drainFoot(X - sx * 0.08, y0, pz, 0.05);"),
 ("        vquadX(PAINTS[o.paint], X, ST.porch, SHOPH.near, y0, y1, -sx);\n        const Xo","        vquadX(PAINTS[o.paint], X, ST.porch, SHOPH.near + 0.06, y0, y1, -sx);      // (6 cm on, behind the front's own corner: it stops a centimetre behind that, and the street showed through as a line of light)\n        const Xo"),
 ("wVeneer(55372, [188, 168, 140], 1024)","(() => { const c = wVeneer(55372, [188, 168, 140], 1024), x = c.getContext('2d'); x.globalAlpha = 0.45; x.fillStyle = 'rgb(188,168,140)'; x.fillRect(0, 0, 1024, 1024); return c; })()"),
])
ed('b_worldh_hotel.js',[
 ("drainFoot(xo(0.09), GY_DRIVE, ST.porch + 6.1, 0.055, f, 0.09);","drainFoot(xo(0.09), GY_DRIVE, ST.porch + 6.1, 0.055);"),
 ("          boxW(mBracket, xo(0.03), 1.72, ST.porch + 2.05, 0.06, 1.05, 1.5, 63);","          rbox(meterFaces().board, xo(0.03), 1.72, ST.porch + 2.05, 0.06, 1.05, 1.5, 0.008);"),
])
ed('b_worldx_life.js',[
 ("      const sg = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.15, 0.17), lifeCab.sg); owned.push(sg.geometry);","      const sg = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.15, 0.17), lifeCab.sg); owned.push(sg.geometry); { const uv = sg.geometry.attributes.uv; for (let i = 0; i < 16; i++) uv.setXY(i, 0.012, 0.94); }      // (its words on its two faces, front and back; its ends plain)\n     "),
 ("v.position.set(0.42, 1.075, -1.0); v.rotation.set(0.95, Math.PI, 0, 'YXZ'); v.name = 'its vacant light'; g.add(v); glow(0.42, 1.09, -1.04, 0.9, 0xff2a1c, 0.55, 'street', g);","v.position.set(-0.36, 0.985, -0.9); v.rotation.set(0.25, Math.PI, 0, 'YXZ'); v.name = 'its vacant light'; g.add(v); glow(-0.36, 1.03, -1.06, 0.9, 0xff2a1c, 0.55, 'street', g);      // (it stands on the dashboard's far side from the driver, behind the glass: carDress)\n     "),
])
s=open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/v.py').read()
s=s.replace("at('cross','endD',T,[2.0,2.2,108.5],[0.6,3.8,117.0],40)","at('cross','endD',T,[-1.5,2.0,108.5],[-6.0,4.4,117.0],40)")
open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/v.py','w').write(s)
