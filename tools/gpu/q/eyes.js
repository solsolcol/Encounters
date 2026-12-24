/* the eyes, picture by picture, round given moments: [film, who, from, to] */
const out = []; for (const [k, who, a, b] of [['open', 'zavier', 103.70, 104.02], ['endA', 'zavier', 129.83, 130.10], ['endAp', 'cheryl', 30.27, 30.57], ['endAp', 'zavier', 134.07, 134.34]]) { const [X] = FILM(k), P = cast[who]; out.push('== ' + k + ' ' + who);
  for (let t = a - 1.5; t <= b; t += 1 / 30) { X.frame(t); const v = P.face && P.face.v, G = P.eyeG || {}; if (t < a || !v) continue; const L = F1.looks && F1.looks[who]; let n = '-'; if (L) { let i = 0; while (i < L.seq.length - 1 && t >= L.seq[i + 1][0]) i++; n = L.seq[i][1]; }
    out.push([t.toFixed(3), n, 'eye', (v[8] * 18).toFixed(1), (v[9] * 18).toFixed(1), 'blink', v[0].toFixed(2), 'asked', ((G.ax || 0) * 18).toFixed(1), ((G.ay || 0) * 18).toFixed(1), 'off', ((G.ox || 0) * 18).toFixed(1), 'yaw to it', ((P.face.yw || 0) * 57.3).toFixed(0), 'k', P.faceGaze, P.cur, F1.seg].join(' ')); } }
return out.join('\n');
