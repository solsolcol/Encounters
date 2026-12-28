const out = { faced: FACED53, films: {} };
for (const name of ['open', 'door', 'lift', 'endA', 'endB', 'endC', 'endD']) { const [film, T] = FILM(name), end = Number.isFinite(T.end) ? T.end : Math.max(...Object.values(T).filter(Number.isFinite)), R = {}; let errs = 0;
  for (let t = 0.02; t < end - 0.05; t += 0.1) { try { film.frame(t); } catch (e) { if (!errs++) R.err = String(e.stack).slice(0, 700); if (errs > 3) break; } for (const n of FACED53) if (FACES53.near4.includes(n)) { const F = cast[n].face; const r = R[n] || (R[n] = { n: 0, laid: 0, jaw: 0, x: [9, -9], y: [9, -9] }); r.n++; if (F && F.v) { r.laid++; r.jaw = Math.max(r.jaw, F.v[1]); r.x[0] = Math.min(r.x[0], F.v[8]); r.x[1] = Math.max(r.x[1], F.v[8]); r.y[0] = Math.min(r.y[0], F.v[9]); r.y[1] = Math.max(r.y[1], F.v[9]); } } }
  out.films[name] = { end: +end.toFixed(1), errs, R: JSON.parse(JSON.stringify(R, (k, v) => typeof v === 'number' ? +v.toFixed(2) : v)) }; }
return out;
