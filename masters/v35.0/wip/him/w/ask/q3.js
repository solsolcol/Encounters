/* how the film's own eyes go: speed and height, a line a stretch */
const out = []; for (const fn of ['fence', 'turn', 'endA', 'endB', 'endC', 'endD']) { let r; try { r = FILM(fn); } catch (e) { out.push(fn + ' ' + e.message); continue; } const [film, T] = r, X = film.keys ? film : null; out.push('== ' + fn + ' end ' + (T.end || 0).toFixed(1) + ' keys ' + !!film.keys);
  let L = null, line = [], v0 = 0, shot = null; const end = T.end || 90; for (let t = 0; t < end; t += 0.1) { film.frame(t); const y = yaw.position, g = flatGround(y.x, y.z), d = L ? Math.hypot(y.x - L[0], y.z - L[1]) / 0.1 : 0; if (F1.shot !== shot) { shot = F1.shot; line.push('[' + t.toFixed(1) + ' ' + shot + ' h' + (y.y - g).toFixed(2) + ']'); } if (Math.abs(d - v0) > 0.45 || (t % 4 < 0.1 && d > 0.05)) line.push(t.toFixed(1) + ':' + d.toFixed(1)); v0 = d; L = [y.x, y.z]; }
  out.push(line.join(' ')); }
return out.join('\n');
