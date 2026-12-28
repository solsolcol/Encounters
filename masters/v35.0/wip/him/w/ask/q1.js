const out = []; const v = new THREE.Vector3(), q = new THREE.Quaternion(), P = cast.zavier; if (!P) return 'no zavier'; const dg = (r) => Math.round(Math.atan2(Math.sin(r), Math.cos(r)) * 57.3);
out.push(['ready', P.ready, 'faces', !!FC54, 'lv', P.lv && P.lv.map(l => !!l), 'acts', Object.keys(P.acts || {}).length, 'pace', P.pace]);
const headY = () => { P.head.updateWorldMatrix(true, false); P.head.getWorldQuaternion(q); const f = new THREE.Vector3(0, 0, 1); if (P.headRest) f.applyQuaternion(P.headRest); f.applyQuaternion(q); return [Math.atan2(f.x, f.z), Math.asin(f.y)]; };
for (const [fn, from, to, dt, every] of (globalThis.__W || [['open', 0, 85, 1 / 15, 30], ['fence', 0, 65, 1 / 15, 30]])) { const [film, T] = FILM(fn); let last = null, worst = { turn: 0, slip: 0, neck: 0, step: 0 }, n = 0;
  for (let t = from; t <= to; t += dt) { film.frame(t); HIM54.filmHim(true, t); if (!P.group.visible) { HIM54.filmHim(false, t); last = null; continue; } P.group.updateWorldMatrix(true, true); const h = headY(), g = P.group, S = HIM54.state, e = yaw.position; P.head.getWorldPosition(v);
    const r = { x: g.position.x, z: g.position.z, ry: g.rotation.y, h: h[0], hp: h[1] }; const nk = Math.abs(dg(h[0] - r.ry)); worst.neck = Math.max(worst.neck, nk);
    if (last) { worst.turn = Math.max(worst.turn, Math.abs(dg(r.ry - last.ry)) / dt); worst.step = Math.max(worst.step, Math.hypot(r.x - last.x, r.z - last.z) / dt); worst.head = Math.max(worst.head || 0, Math.abs(dg(h[0] - last.h)) / dt); }
    if (n++ % every === 0) out.push(fn + ' ' + t.toFixed(1) + ' eye ' + [e.x, e.y, e.z].map(a => a.toFixed(2)) + ' lens ' + dg(yaw.rotation.y + Math.PI) + '/' + dg(pitch.rotation.x) + ' him ' + r.x.toFixed(2) + ',' + r.z.toFixed(2) + ' ry ' + dg(r.ry) + ' head ' + dg(h[0]) + '/' + dg(h[1]) + ' eyeY ' + v.y.toFixed(2) + ' w' + S.w.toFixed(2) + ' s' + S.sit.toFixed(2) + ' l' + S.low.toFixed(2) + ' at ' + HIM54.on(t));
    last = r; HIM54.filmHim(false, t); if (P.group.visible) out.push('STILL THERE ' + t); }
  out.push([fn, JSON.stringify(worst)]); }
return out.map(a => typeof a === 'string' ? a : JSON.stringify(a)).join('\n');
