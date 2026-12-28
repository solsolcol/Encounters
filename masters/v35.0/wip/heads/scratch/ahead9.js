const o = {}; const raw = (k) => FB54.track(k); const NG = null;
for (const [name, key] of [['endA', 'ry54A5'], ['endA', 'ly54A2'], ['endB', 'rs54B1'], ['fence', 'bn54f1'], ['fence', 'js54f1'], ['fence', 'ml54f1'], ['open', 'ds54o1']]) {
  const [film, T] = FILM(name), t0 = T[key], P = cast[NAME54[key.slice(0, 2)]], K = raw(key); if (!K) { o[key] = 'no track'; continue; } const S = []; for (let t = t0 - 0.3; t < t0 + K.secs + 0.1; t += 0.01) { film.frame(t); S.push([+(t - t0).toFixed(3), +P.face.hd.w[P.face.hd.D.jawOpen].toFixed(4)]); } o[key] = S; }
return o;
