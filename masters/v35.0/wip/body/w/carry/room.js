/* room.js (said in a lab once): a person of the chapter by himself, in a take of his own at a moment, seen from any side, near or whole; the game's own light, bodies and shaders */
if (!window.__room) { const W2 = {}; window.__room = W2; const R = E.renderer, V = (x, y, z) => new T.Vector3(x, y, z);
  const cam = new T.PerspectiveCamera(30, 1, 0.05, 160); E.scene.add(cam);
  const bone = (P, nm) => { for (const k in P.bone) if (k.replace(/^mixamorig:?/i, '').toLowerCase() === nm.toLowerCase()) return P.bone[k]; return null; };
  W2.bone = bone;
  W2.shoot = (q) => { const C = D.cast || D.WORLD.cast, P = C[q.who]; if (!P || !P.ready) return 'nobody: ' + q.who; const was = new Map(); for (const X of (D.people || Object.values(C))) { if (!X || !X.group) continue; was.set(X, X.group.visible); if (!q.all || X === P) X.group.visible = X === P; }
    const flash = []; try { if (q.take) { D.fn.pose(P, q.take, q.t || 0, !!q.loop); } if (q.pre) (0, eval)('(' + q.pre + ')')(P, T, E, D); P.group.updateMatrixWorld(true);
      const lv = q.lvl == null ? 0 : q.lvl, L = P.lv[lv] ? lv : 1, vis = []; for (let i = 0; i < 4; i++) if (P.lv[i]) for (const m of P.lv[i]) { vis.push([m, m.visible]); m.visible = i === L; }
      if (P.f54 || P.face) { /* (a moving head's own mesh, if there is one) */ }
      const fr = V(0, 0, 1).applyQuaternion(P.group.getWorldQuaternion(new T.Quaternion())), yaw = Math.atan2(fr.x, fr.z), az = yaw + (q.az || 0) * Math.PI / 180, el = (q.el || 0) * Math.PI / 180;
      let at; if (!q.at || q.at === 'whole') { const h = bone(P, 'Hips').getWorldPosition(V()); at = V(h.x, P.group.position.y + (q.y == null ? 0.86 : q.y), h.z); } else if (Array.isArray(q.at)) at = V(...q.at).applyAxisAngle(V(0, 1, 0), yaw).add(P.group.getWorldPosition(V())); else { at = bone(P, q.at).getWorldPosition(V()); if (q.off) at.add(V(...q.off).applyAxisAngle(V(0, 1, 0), yaw)); }
      const fov = q.fov || 24, dist = q.span ? q.span / 2 / Math.tan(fov * Math.PI / 360) : (q.dist || 2), dir = V(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); cam.fov = fov; cam.aspect = R.domElement.width / R.domElement.height; cam.updateProjectionMatrix(); cam.position.copy(at).addScaledVector(dir, dist); cam.lookAt(at); cam.updateMatrixWorld(true);
      const rt = R.getRenderTarget(); R.setRenderTarget(null); const sm = []; if (q.mode) for (const m of (P.lv[L] || [])) { sm.push([m, m.material]); m.material = q.mode === 'grey' ? (W2.grey = W2.grey || new T.MeshStandardMaterial({ color: 0x9a9a9a, roughness: 0.9, metalness: 0 })) : q.mode === 'back' ? (W2.back = W2.back || new T.MeshBasicMaterial({ color: 0xff2020, side: T.BackSide })) : m.material; }
      R.render(E.scene, cam); const u = R.domElement.toDataURL('image/jpeg', 0.93); for (const [m, x] of sm) m.material = x; for (const [m, v] of vis) m.visible = v; R.setRenderTarget(rt); return u; }
    finally { for (const [X, v] of was) X.group.visible = v; } }; }
return window.__room.shoot(Q);
