(() => { const OUT = [], v = new THREE.Vector3(); const G = FILMSAPI.end('D', END54.D), T = END54.D; G.begin(F1.api || {}, F1.s);
  OUT.push('T ' + Object.entries(T).filter(e => typeof e[1] === 'number' && e[1] > 19 && e[1] < 60).map(e => e[0] + ' ' + e[1].toFixed(2)).join('  '));
  const last = {}; let t0 = null;
  for (let t = 24.4; t < 48.4; t += (t < 32 ? 0.4 : 2)) { G.frame(t); yaw.updateMatrixWorld(true); camera.updateMatrixWorld(true); camera.updateProjectionMatrix();
    const row = ['desmond', 'ravi', 'mala', 'meiling', 'lily', 'rose', 'ryan', 'jason', 'benny'].map(n => { const P = cast[n], g = P.group.position; v.set(g.x, n === 'benny' ? 0.3 : 1.25, g.z).project(camera); const sp = last[n] && t0 != null ? Math.hypot(g.x - last[n][0], g.z - last[n][1]) / (t - t0) : 0; last[n] = [g.x, g.z];
      const f = v.z < 1 && Math.abs(v.x) < 1.0 && Math.abs(v.y) < 1; return n.slice(0, 5) + ' ' + (f ? '' : 'x') + v.x.toFixed(2) + (sp > 0.15 ? '~' + sp.toFixed(1) : ''); });
    t0 = t; const R = roadNear(yaw.position.x, yaw.position.z); OUT.push(t.toFixed(1) + '  eye s ' + R.s.toFixed(2) + '  ' + row.join('  ')); }
  const rs = (n) => { const g = cast[n].group.position, R = roadNear(g.x, g.z); return n + ' s ' + R.s.toFixed(2) + ' d ' + R.d.toFixed(2); }; OUT.push('at the end: ' + ['benny', 'jason', 'desmond', 'ravi', 'mala', 'ryan', 'meiling', 'lily', 'rose'].map(rs).join('  '));
  G.end(); return OUT.join('\n'); })()
