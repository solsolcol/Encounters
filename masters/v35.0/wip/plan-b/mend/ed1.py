import sys,os
H=os.path.dirname(os.path.abspath(__file__))+'/edits/'
def ed(f,prs):
    s=open(H+f,encoding='utf-8').read()
    for a,b in prs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(H+f,'w',encoding='utf-8').write(s)
ed('e5c1-glass.py',[
("      for (const m of towerMats) m.emissiveIntensity = 0.26 * (1 - 0.86 * sm);\n","      for (const m of towerMats) { m.emissiveIntensity = 0.26 * (1 - 0.9 * sm); m.color.copy(m.userData.day0 || (m.userData.day0 = m.color.clone())).multiplyScalar(1 - 0.8 * sm); }\n"),
("cityWindows(lookNameW); if (stripMesh) {","cityWindows(lookNameW); for (const m of towerMats) if (m.userData.day0) m.color.copy(m.userData.day0); if (stripMesh) {"),
("new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, depthBuffer: true, stencilBuffer: false });","new THREE.WebGLRenderTarget(640, 640, { type: THREE.HalfFloatType, depthBuffer: true, stencilBuffer: false, samples: 4 });"),
("nightGlass(k === 'D' ? 0 : 0.9 * f2smo(","nightGlass(k === 'D' ? 0 : F2GLASSK * f2smo("),
("const F2CITY = { A: 2.7,","const F2GLASSK = 0.55, F2CITY = { A: 2.7,"),
("F2SHAPE = { A: [F2HX - 0.72, -1.9],","F2SHAPE = { A: [F2HX - 0.32, -1.9],"),
("transparent: true, opacity: 0.30, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); mats.push(wm);","transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); mats.push(wm);"),
("color: 0xb4d0ff, transparent: true, opacity: 0.55,","color: 0xb4d0ff, transparent: true, opacity: 0.4,"),
])
ed('e4c5-shop.py',[
("at: () => (isNarrow() ? [1.62, 1.46, R.z0 + 1.02] : [1.55, 1.42, R.z0 + 1.30]), fp: 56, fd: 46 },","at: () => (isNarrow() ? [1.58, 1.46, R.z0 + 0.87] : [1.55, 1.42, R.z0 + 1.30]), fp: 62, fd: 46 },"),
("{ t: 1.5, name: 'jun', eye: [-0.47, 1.50, R.z0 + 0.38], at: () => (isNarrow() ? [1.62, 1.46, R.z0 + 1.00] : [1.55, 1.42, R.z0 + 1.28]), fp: 55, fd: 45 },","{ t: 1.8, name: 'jun', eye: [-0.47, 1.50, R.z0 + 0.38], at: () => (isNarrow() ? [1.58, 1.46, R.z0 + 0.86] : [1.55, 1.42, R.z0 + 1.28]), fp: 61, fd: 45 },"),
("{ t: 1.55, name: 'room',","{ t: 1.85, name: 'room',"),
])
# the room warmer, and what he throws on it
ed('e4c5-room.py',[
("const SH = [46, 42, 48],","const SH = [74, 58, 40],"),
("+ up(y) + 0.24 * (dx < 0 ? 1 : ex(dx, 0.07)) * (y < 1.56 ? ex(1.56 - y, 0.16) : 0); }","+ up(y) + 0.24 * (dx < 0 ? 1 : ex(dx, 0.07)) * (y < 1.56 ? ex(1.56 - y, 0.16) : 0); }") if False else ("return side(x, y) + 0.24 * (dx < 0 ? 1 : ex(dx, 0.07)) * (y < 1.56 ? ex(1.56 - y, 0.16) : 0); }","const px = x - (R.cx - 0.52), py = y - 0.86; return side(x, y) + 0.24 * (dx < 0 ? 1 : ex(dx, 0.07)) * (y < 1.56 ? ex(1.56 - y, 0.16) : 0) + 0.15 * g2(Math.hypot(px / 0.42, Math.max(0, Math.abs(py) - 0.22) / 0.42), 1.0); }"),
("/* the wall across from the window (west), the two beside it","/* (and on the wall behind his teacher what he himself keeps from it, the window on his left: broad and faint, he sits a step from it) */\n      /* the wall across from the window (west), the two beside it"),
])
