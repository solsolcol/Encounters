import os,sys
# (run after ed8) the mirror film: its first picture
R=sys.argv[1]+'/'
def w(p,s): open(p+'.t','w',encoding='utf-8').write(s); os.replace(p+'.t',p)
def go(p,L):
    s=open(R+p,encoding='utf-8').read()
    for a,b in L: assert s.count(a)==1,(p,s.count(a),a[:90]); s=s.replace(a,b)
    w(R+p,s)
go('masters/v33.0/parts/b_world.js',[("      const K = 0.62;\n","      let K = 0.62; const kAt = new THREE.Vector3(0, -999, 0), kV = new THREE.Vector3(), glassK = (v, th) => { if (kAt.distanceToSquared(v) > 0.04 || !F1.film) { let big = 0; if (F1.film) for (const w of ['cheryl', 'zavier']) { const P = cast[w]; if (P && P.ready && P.head && P.group.visible && !P.hidden) { P.head.getWorldPosition(kV); const d = kV.distanceTo(v); if (d < 6) big = Math.max(big, 0.25 / (2 * d * th)); } } K = big > 0.083 ? 1 : 0.62; } kAt.copy(v); };\n"),
("        const w = Math.max(64, Math.round(MIR.sz.x * K)), h = Math.max(64, Math.round(MIR.sz.y * K));\n        if (rt.width !== w || rt.height !== h) rt.setSize(w, h);\n",""),
("        MIR.busy = true; glass.visible = false;\n        const prevT","        glassK(cam.position, Math.tan((camera.fov || 60) * Math.PI / 360)); const w = Math.max(64, Math.round(MIR.sz.x * K)), h = Math.max(64, Math.round(MIR.sz.y * K)); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);\n        MIR.busy = true; glass.visible = false;\n        const prevT")])
go('src/faces/cast.mjs',[("F.yw = yw; F.ek = k; return [Math.max(-1, Math.min(1, yw / 0.32)) * (1 - 0.4 * smo(c01((aw - 0.9) / 0.6))) * k,","F.yw = yw; F.ek = k;\n    const cl = K.camera ? (() => { const E = K.camera.matrixWorld.elements; _fcD.set(E[12], E[13], E[14]).sub(_fcV).normalize().applyQuaternion(_fcQ); return Math.atan2(_fcD.x, _fcD.z); })() : 0, away = yw * cl < 0 ? 1 - 0.67 * smo(c01((Math.abs(cl) - 0.44) / 0.60)) : 1;\n    return [Math.max(-1, Math.min(1, yw / 0.32)) * (1 - 0.4 * smo(c01((aw - 0.9) / 0.6))) * k * away,")])
print('ed8 laid')
