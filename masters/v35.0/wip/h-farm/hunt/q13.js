(() => { /* the suitcase as she sets off from the lift: how it goes, picture by picture: its step, the car's walls, her legs, the lens */
  const out = [], G = []; world.traverse(o => { if (o.name === 'her suitcase on the way in') G.push(o); }); const g = G[0]; if (!g) return 'no case: ' + G.length;
  const P = cast.cheryl, B = {}; P.group.traverse(o => { if (o.isBone && /^(Left|Right)(UpLeg|Leg|Foot|ToeBase)$/.test(o.name) && !B[o.name]) B[o.name] = o; });
  /* its body's own box, in its own frame */
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), bb = new THREE.Box3(), v = new THREE.Vector3(), M = new THREE.Matrix4(); const pts = [];
  g.traverse(o => { if (o.isMesh && o.geometry.attributes.position) { const a = o.geometry.attributes.position; M.multiplyMatrices(inv, o.matrixWorld); for (let i = 0; i < a.count; i += Math.max(1, a.count / 1500 | 0)) { v.fromBufferAttribute(a, i).applyMatrix4(M); pts.push([v.x, v.y, v.z]); } } });
  const low = pts.filter(p => p[1] < 0.62), ext = [0, 1, 2].map(k => [Math.min(...low.map(p => p[k])), Math.max(...low.map(p => p[k]))]);
  out.push('its box (below 62 cm), in its own frame: ' + ext.map(e => e.map(x => x.toFixed(2)).join('..')).join('  '));
  let was = null; const V = (o) => o.getWorldPosition(new THREE.Vector3()), H1 = OP55.hall;
  H.run('open', { from: 0, dt: 0.5, to: H1 - 1, end: false });
  H.run('open', { from: H1 - 1, dt: 1 / 30, to: H1 + 4.4, end: true, each: (t) => { world.updateMatrixWorld(true); camera.updateMatrixWorld(true); const p = V(g), st = was ? Math.hypot(p.x - was.x, p.y - was.y, p.z - was.z) : 0; was = p; if (t < H1 + 2.1 || t > H1 + 4.3) return;
    /* how far past the car's walls (0.8 either side of x 0, its back at z 4.8) its low points come */
    const e = g.matrixWorld; let back = -9, side = -9, leg = 9; const L = []; for (const s of ['Left', 'Right']) { const a = V(B[s + 'Leg']), b = V(B[s + 'Foot']), c = V(B[s + 'ToeBase'] || B[s + 'Foot']); L.push([a, b, 0.055], [b, c, 0.045]); }
    for (const q of low) { v.set(q[0], q[1], q[2]).applyMatrix4(e); if (v.z > 3.2) { back = Math.max(back, v.z - (FL9.z + 4.8)); side = Math.max(side, Math.abs(v.x - FL9.x) - 0.8); }
      for (const [a, b, r] of L) { const ab = b.clone().sub(a), k = Math.max(0, Math.min(1, v.clone().sub(a).dot(ab) / ab.lengthSq())), d = v.distanceTo(a.clone().addScaledVector(ab, k)) - r; if (d < leg) leg = d; } }
    const s = p.clone().project(camera); out.push('  ' + (t - H1).toFixed(2) + ' (' + t.toFixed(2) + '): at ' + p.x.toFixed(2) + ',' + p.z.toFixed(2) + ' step ' + (st * 100).toFixed(1) + ' cm, turned ' + (g.rotation.y * 180 / Math.PI).toFixed(0) + '; past the back wall ' + (back * 100).toFixed(0) + ' cm, past the side ' + (side * 100).toFixed(0) + ' cm; her legs ' + (leg * 100).toFixed(1) + ' cm; she ' + P.group.position.x.toFixed(2) + ',' + P.group.position.z.toFixed(2) + '; in the picture ' + s.x.toFixed(2) + ',' + s.y.toFixed(2)); } });
  return out.filter((l, i) => i === 0 || i % 2 === 1).join('\n'); })()
