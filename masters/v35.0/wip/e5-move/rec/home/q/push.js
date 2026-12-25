/* push.js : where a person's place comes from, picture by picture, round a moment: what put() was told, and what stands in the end */
const [F, A = '0', Z = '999', WHO = 'pho'] = String(window.__TRY).split(' '); const o = []; const p0 = navPut0; let L = [];
const R = await PLAY(F, (t, W) => { const P = W[WHO]; const g = P.group.position; return t.toFixed(2) + ' ' + g.x.toFixed(3) + ' ' + g.z.toFixed(3) + ' ' + (P.group.rotation.y * 57.3).toFixed(0) + ' | ' + Object.keys(W).filter(n => n !== WHO && W[n].group.visible && !/prai/.test(n) && Math.hypot(W[n].group.position.x - g.x, W[n].group.position.z - g.z) < 1.2).map(n => n + ' ' + W[n].group.position.x.toFixed(2) + ',' + W[n].group.position.z.toFixed(2)).join(' '); }, +A, +Z);
return F + ' ' + WHO + '\n' + R.join('\n');
