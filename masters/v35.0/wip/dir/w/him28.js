/* him28.js: where he is, frame by frame: TRY={"film":"open","from":27.8,"to":28.4} */
const Q = JSON.parse(window.__TRY || '{}'), FN = FILM(Q.film), film = FN[0], T = FN[1], out = []; const st = Q.step || 1 / 30;
for (let t = Math.max(0, Q.from - 6); t < Q.from; t += st) film.frame(t);
for (let t = Q.from; t <= Q.to + 1e-6; t += st) { film.frame(t); const s = HIM54.state, g = cast.zavier.group.position; out.push(t.toFixed(3) + ' g ' + g.x.toFixed(3) + ',' + g.z.toFixed(3) + (cast.zavier.group.visible ? '' : '~') + (s ? ' S ' + s.x.toFixed(3) + ',' + s.z.toFixed(3) + ' w' + s.w.toFixed(2) + ' v' + s.v.toFixed(2) + ' B' + (s.B * 57.3).toFixed(0) + ' dr' + s.drift.toFixed(2) + ' o' + s.ox.toFixed(3) + ',' + s.oz.toFixed(3) + ' e' + s.e[0].toFixed(3) + ',' + s.e[2].toFixed(3) + ' m' + JSON.stringify(s.m && s.m.go ? 'go' : s.m).slice(0, 60) : '')); }
return out.join('\n');
