/* lamps.js: the lamps that hang on the lens, second by second: TRY={"film":"fence","at":[..]} */
const Q = JSON.parse(window.__TRY || '{}'), FN = FILM(Q.film), film = FN[0], out = [];
for (const t of Q.at) { film.frame(t); const L = []; for (const c of camera.children) if (c.isLight) L.push(c.type.replace('Light', '') + (c.visible ? '' : ' HIDDEN') + ' ' + c.intensity.toFixed(1)); let s = 0; const P = cast.zavier; out.push(t.toFixed(2) + ' | ' + L.join(', ')); }
return out.join('\n');
