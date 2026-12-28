# outcam.py <chapter.js> <out.js> <dx,dz> [fov]: the same films seen from OUTSIDE: a lens that stands to one side of everybody who is in the scene (dx,dz: which side, in the world), far enough for all of them whole, whatever stands between them and it cut away by its near plane
import sys,re
src,out,d=sys.argv[1:4]; fov=float(sys.argv[4]) if len(sys.argv)>4 else 40; dx,dz=[float(x) for x in d.split(',')]; n=(dx*dx+dz*dz)**.5; dx/=n; dz/=n
s=open(src,encoding='utf-8').read(); a='    function f1Track(t, K) {\n'; assert s.count(a)==1, s.count(a)
b='''    const OUTC = { n: 0, c: new THREE.Vector3(), r: 1, last: -9, key: '' };
    function outCam(t) { const L = []; for (const k in cast) { const P = cast[k]; if (!P || !P.ready || !P.group) continue; let on = true; for (let o = P.group; o; o = o.parent) if (!o.visible) on = false; if (on) L.push(P.group.position); } if (!L.length) return;
      const e = yaw.position; let M = L.filter(p => Math.hypot(p.x - e.x, p.z - e.z) < 24); if (!M.length) M = L; const c = new THREE.Vector3(); for (const p of M) c.add(p); c.multiplyScalar(1 / M.length); let r = 0.6; for (const p of M) r = Math.max(r, Math.hypot(p.x - c.x, p.z - c.z)); r = Math.min(r, 9);
      if (Math.abs(t - OUTC.last) > 0.5 || c.distanceTo(OUTC.c) > 3) { OUTC.c.copy(c); OUTC.r = r; } else { OUTC.c.lerp(c, 0.12); OUTC.r += (r - OUTC.r) * 0.05; } OUTC.last = t;
      const fv = %g, asp = camera.aspect, h = Math.atan(Math.tan(fv * Math.PI / 360) * asp), dist = Math.max(3.0, (OUTC.r + 0.7) / Math.sin(Math.min(h, 1.2)) , 1.25 / Math.tan(fv * Math.PI / 360) + OUTC.r * 0.4);
      const g = OUTC.c.y; yaw.position.set(OUTC.c.x + %g * dist, g + 1.5, OUTC.c.z + %g * dist); const qx = OUTC.c.x - yaw.position.x, qz = OUTC.c.z - yaw.position.z; yaw.rotation.y = Math.atan2(-qx, -qz); pitch.rotation.x = Math.atan2(0.92 - 1.5, dist); camera.rotation.z = 0; camera.fov = fv; camera.near = Math.max(0.05, dist - OUTC.r - 1.1); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }
    function f1Track(t, K) { f1Track0(t, K); outCam(t); }
    function f1Track0(t, K) {
''' % (fov,dx,dz)
s=s.replace(', shots: SHOTS54.',', shotsOff: SHOTS54.').replace('{ shots: SHOTS54.','{ shotsOff: SHOTS54.')      # (a film shot again: its own lenses off, the outside one alone)
open(out,'w',encoding='utf-8').write(s.replace(a,b)); print('laid',out)
