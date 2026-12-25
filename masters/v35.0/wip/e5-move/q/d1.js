const P = cast.darren, f = (v) => +v.toFixed(3), R = []; for (const k in P.acts) R.push(k + ' ' + f(P.acts[k].getClip().duration));
R.push('pace ' + JSON.stringify(P.pace) + ' travel ' + JSON.stringify(P.travel));
/* the doze: his head's height, how far forward it hangs, and how fast it goes, each half second of the take */
const h = new THREE.Vector3(), hp = new THREE.Vector3(), D = P.acts.Sit_and_Doze_Off.getClip().duration; put(P, 0, 0, 0, 0); const row = [];
for (let t = 0; t <= D; t += 0.5) { pose(P, 'Sit_and_Doze_Off', t, false); P.group.updateMatrixWorld(true); P.head.getWorldPosition(h); P.hips.getWorldPosition(hp); row.push(t.toFixed(1) + ': ' + [h.x - hp.x, h.y, h.z - hp.z].map(v => (v * 100).toFixed(0)).join(' ')); }
R.push(row.join(' | '));
/* how far apart the first and last pictures of his takes are, at the hips and the head */
for (const k of ['Idle', 'Walking', 'Sit_and_Doze_Off', 'Sitting_Answering_Questions']) { if (!P.acts[k]) continue; const L = P.acts[k].getClip().duration, a = []; for (const t of [0, 1 / 30, L - 1 / 30, L]) { pose(P, k, t, false); P.group.updateMatrixWorld(true); P.hips.getWorldPosition(hp); P.head.getWorldPosition(h); a.push([hp.clone(), h.clone()]); } R.push(k + ': end to start, hips ' + f(a[3][0].distanceTo(a[0][0]) * 1000) + ' mm, head ' + f(a[3][1].distanceTo(a[0][1]) * 1000) + ' mm; first frame to second, hips ' + f(a[0][0].distanceTo(a[1][0]) * 1000) + ', head ' + f(a[0][1].distanceTo(a[1][1]) * 1000)); }
return R.join('\n');
