const E = window.__enc, out = [], f = (a) => a.map(q => +q.toFixed(2)); const OB = roadPos(RS.stair - HILLTOP.blk, XS.left - 0.4 - HILLTOP.run - 9), TB = roadAt(RS.stair - HILLTOP.blk), L3 = (u, y, v) => [OB[0] + TB.tx * u + TB.tz * v, HILLTOP.rise + y, OB[1] + TB.tz * u - TB.tx * v];
out.push('board ' + f(HILL54.at.toArray()) + ' wall mid ' + f(L3(0, 5.6, 0)) + ' windows ' + [-4.42, -2.43, 0.21, 4.17].map(u => f(L3(u + 0.44, 5.1, 0))).join(' | ') + ' top left/right ' + f(L3(-7.5, 11.2, 0)) + ' ' + f(L3(7.5, 11.2, 0)) + ' normal ' + f([-(TB.tz), 0, TB.tx]));
out.push('trees ' + ROADTREES.map(t => f([t.x, t.z])).filter(t => t[1] < -140 && t[1] > -195).join(' | ')); out.push('bush ' + ROADBUSH.map(t => f([t.x, t.z])).filter(t => t[1] < -150 && t[1] > -190).join(' | '));
out.push('road ' + [-20, -15, -10, -5, 0, 5].map(a => a + ': ' + [-3, 0, 2.8, 7, 9.8, 11.2].map(d => d + '>' + f(roadPos(RS.stair + a, d)).join(',')).join(' ')).join('\n     '));
out.push('fence at ' + Object.entries(FENCE.at).map(([n, q]) => n + ' ' + f([q.x, q.z, q.ry * 57.3])).join(' | '));
const st = STATION.fence; out.push(JSON.stringify(st).slice(0, 400)); return out.join('\n');
