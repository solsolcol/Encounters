const out = [], P = cast.zavier, I = FACE54.I; const v = () => (P.face && P.face.v) || null;
for (const [fn, a, b] of [['open', 0, 85], ['fence', 0, 65]]) { const [film] = FILM(fn); let shut = 0, n = 0, runs = [], on = null, least = 1, jaw = 0, still = 0, one = 0, k = 0;
  for (let t = a; t < b; t += 1 / 30) { film.frame(t); HIM54.filmHim(true, t); const V = v(); if (!V) { HIM54.filmHim(false, t); k++; continue; } n++; if (V[0] > 0.5) { shut++; if (on == null) on = t; } else if (on != null) { runs.push(on.toFixed(1) + '+' + (t - on).toFixed(2)); on = null; }
    const f = P.fv; if (f) { jaw = Math.max(jaw, f[I.jawOpen]); one = Math.max(one, Math.abs(f[I.mouthSmileLeft] - f[I.mouthSmileRight])); } HIM54.filmHim(false, t); }
  out.push(fn + ' seen ' + n + ' (none laid ' + k + ') shut ' + (100 * shut / n).toFixed(1) + ' % of the time, ' + runs.length + ' blinks: ' + runs.join(' ') + ' | jaw at most ' + jaw.toFixed(2) + ', one side of a smile ' + one.toFixed(2)); }
return out.join('\n');
