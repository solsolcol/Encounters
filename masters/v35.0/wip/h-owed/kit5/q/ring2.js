const W = innerWidth, H = innerHeight, out = { page: [W, H] }, QM = 86, v = new THREE.Vector3(), S = 0.25;
for (const k of ['endB', 'endC', 'endD']) { const [X, T] = FILM(k), tc = k === 'endC' ? T.dm + 2.9 : T.catch, at = FILMSAPI.films.hookAt(), P = []; let worst = 0, moved = 0;
  for (let i = 0; i <= 23; i++) { const e = i / 20, R = 30 * (1 + (1 - Math.min(1, e / 1.15)) * 1.8); X.frame(tc + e * S); camera.updateMatrixWorld(true); v.set(at.x, at.y, at.z).project(camera); const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H, mx = Math.min(W / 2, Math.max(0.06 * W, QM)), my = Math.min(H / 2, Math.max(0.08 * H, QM)), hx = Math.max(mx, Math.min(W - mx, x)), hy = Math.max(my, Math.min(H - Math.max(0.1 * H, my), y));
    worst = Math.max(worst, R - hx, hx + R - W, R - hy, hy + R - H, 0); moved = Math.max(moved, Math.hypot(hx - x, hy - y)); if (i % 11 === 0) P.push([Math.round(x), Math.round(y)]); }
  out[k] = { ringPast: +worst.toFixed(1), heldMovesIt: +moved.toFixed(1), stands: P }; }
return out;
