# flash.py · the motion check's reading of one-picture flashes laid in the private copy's tools/filmcheck/page.js
p='tools/filmcheck/page.js'; s=open(p,encoding='utf-8').read()
a="  const one = (t) => { X.frame(t); if (LAY)"
assert s.count(a)==1
new='''  /* (v35.0, 25 Dec 2026) A FLASH: a thing that stands at one value, is another for ONE picture, and stands at the first again: the room's light, its fog, something shown or hidden, a paint's strength, a place. A film lays every track it has passed again on every picture, so what a `step` sets under a
     passed track is undone on the next one: ending B of chapter 5 let the morning back into the room for a single picture ("the window flashes dark green", a judge's words) and never again, from v5.0 to build 245, passed by everything. Read to the last digit: before and after it is the very same number, and that is no flicker */
  let FSC = yaw; while (FSC.parent) FSC = FSC.parent; const FLV = new Map(), FNAME = (o) => { const L = []; for (let q = o; q && q !== FSC && L.length < 3; q = q.parent) if (q.name) L.unshift(q.name); return (L.join('/') || o.type) + (o.isLight ? ' (a light)' : ''); };
  const flashSee = (o, who, k, v, t) => { let m = FLV.get(o); if (!m) FLV.set(o, m = {}); const a = m[k] || (m[k] = []); if (a.length && t - a.t > 1.6 * dt) a.length = 0; a.t = t; a.push(v); if (a.length > 5) a.shift(); if (a.length === 5 && a[2] !== a[1] && a[0] === a[1] && a[3] === a[1] && a[4] === a[1]) fault('flash', typeof who === 'string' ? who : FNAME(who), t - 2 * dt, 1, k + ' ' + a[1] + ', and ' + a[2] + ' for one picture'); };
  const flashAt = (t) => { const f = FSC.fog; if (f) { flashSee(f, 'the fog', 'thick', f.density != null ? f.density : f.near + ' to ' + f.far, t); flashSee(f, 'the fog', 'colour', f.color.getHex(), t); } if (FSC.background && FSC.background.isColor) flashSee(FSC, 'the sky', 'colour', FSC.background.getHex(), t); flashSee(FSC, 'the room', 'light', FSC.environmentIntensity, t);
    flashSee(camera, 'the camera', 'lens', camera.fov, t); flashSee(camera, 'the camera', 'roll', camera.rotation.z, t);
    const go = (o) => { if (o.isBone || o === yaw) return; flashSee(o, o, 'shown', o.visible, t); if (!o.visible) return; if (o.isLight) { flashSee(o, o, 'strength', o.intensity, t); flashSee(o, o, 'colour', o.color.getHex(), t); } flashSee(o, o, 'place', o.position.x + ' ' + o.position.y + ' ' + o.position.z, t); flashSee(o, o, 'turn', o.quaternion.x + ' ' + o.quaternion.y + ' ' + o.quaternion.z, t);
      const M = o.material; if (M && !Array.isArray(M)) { flashSee(M, o, 'paint', M.opacity, t); if (M.emissiveIntensity != null) flashSee(M, o, 'glow', M.emissiveIntensity, t); if (M.color) flashSee(M, o, 'colour', M.color.getHex(), t); } for (const c of o.children) go(c); }; for (const c of FSC.children) go(c); };
'''
s=s.replace(a,new+"  const one = (t) => { X.frame(t); flashAt(t); if (LAY)")
open(p,'w',encoding='utf-8').write(s); print('laid')
