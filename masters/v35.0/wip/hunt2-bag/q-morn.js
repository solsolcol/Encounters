let now = performance.now() + 100; Object.defineProperty(performance, 'now', { value: () => now, configurable: true, writable: true });
const o = []; for (const k of ['endC', 'endD', 'endA', 'endB']) { const [X, T] = FILM(k); const A = Number.isFinite(T.after) ? T.after : 1e9, L = T.link; let was = '';
  for (const c of [L - 0.05, A]) { for (let t = c - 0.5; t < c + 0.15; t += 1 / 60) { now += 1000 / 60; X.frame(t); yaw.updateMatrixWorld(true); scene.updateMatrixWorld(); worldTick(camera); if (t < c - 0.04) continue; const F = ROOMS.r916.mirror.frame.rotation; o.push(k + ' ' + t.toFixed(3) + (t < c ? ' before the cut' : ' after it') + '  day ' + dayW + ' its new light ' + mornNew + '  the table ' + (mTableTop ? mTableTop.color.r.toFixed(3) : '-') + '  the glass turned ' + (F.y * 57.2958).toFixed(3)); } }
  if (X.end) X.end(); }
return o.join('\n');
