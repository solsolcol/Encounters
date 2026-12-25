/* adopt.mjs · SOMEBODY ELSE'S BODY, READ (24 Dec 2026, R238 to R242). The game's people were made four ways: episode 1's groups with a mixer beside them, episode 2's rigs (mkRig), episode 3's people (the early mkPerson: `idle` and `talk`), and everybody since episode 4 chapter 3 (the late mkPerson: `acts`, `w`, `bone`). This finds in any of
   them the same few things, once: their bones by the names every one of our rigs has (Meshy's own, Mixamo's with whatever a converter hung on them), the head, the hips, what hangs between the hips and the group (each take stands a little elsewhere), their takes and how much of each is playing, and their two legs. Nothing of theirs is written to */
const SIT = /sit|seat|kneel|squat|crouch|wai\b|pray|prostrat|seiza/i, WALK = /walk|run\b|running|jog|stride|flee|hurr|march/i, DOWN = /fall|lying|lies|sleep|faint|collaps|float|hang|push_?up/i;
const KIND = new Map(); export const kindOf = (n) => { let k = KIND.get(n); if (k === undefined) KIND.set(n, k = DOWN.test(n) ? 'down' : SIT.test(n) ? 'sit' : WALK.test(n) ? 'walk' : 'stand'); return k; };
/* a bone's plain name: 'mixamorigLeftUpLeg_056', 'mixamorig9:LeftUpLeg', 'LeftUpLeg' are one */
export const plain = (n) => String(n).replace(/^mixamorig\d*[:_]?/i, '').replace(/_\d+$/, '').toLowerCase();
export function adopt(THREE, X, P, own) {
  const group = own || (P.isObject3D ? P : P.group); if (!group || P.ready === false) return false; let main = null; const bones = [], by = new Map();
  group.traverse(o => { if (o.isSkinnedMesh && o.skeleton && (!main || o.skeleton.bones.length > main.skeleton.bones.length)) main = o; }); if (!main) return false;
  for (const b of main.skeleton.bones) if (b && b.isBone && !bones.includes(b)) { bones.push(b); const n = plain(b.name); if (!by.has(n)) by.set(n, b); }
  const b = (n) => by.get(n.toLowerCase()) || null, hips = b('Hips') || b('Pelvis'), head = P.head && P.head.isBone ? P.head : b('Head'); if (!hips || !head) return false;
  const over = []; for (let o = hips.parent; o && o !== group; o = o.parent) over.unshift(o);      // (from the group down to the hips: what a take may shift a body by)
  const spine = []; for (let q = head.parent && head.parent.parent; q && q !== hips; q = q.parent) if (q.isBone) spine.unshift(q);
  const leg = ['Left', 'Right'].map((s, i) => { const up = b(s + 'UpLeg'), fore = b(s + 'Leg'), foot = b(s + 'Foot'), toe = b(s + 'ToeBase'); return up && fore && foot ? { i, up, fore, foot, toe, tip: (toe || foot.children[0] || { position: new THREE.Vector3(0, 1, 0) }).position.clone().normalize() } : null; });
  const arm = ['Left', 'Right'].map((s, i) => { const col = b(s + 'Shoulder'), up = b(s + 'Arm'), fore = b(s + 'ForeArm'), hand = b(s + 'Hand'); return up && fore && hand ? { i, sg: i ? -1 : 1, col, up, fore, hand, thigh: b(s + 'UpLeg'), knee: b(s + 'Leg') } : null; });
  const mixer = P.mixer && typeof P.mixer.update === 'function' ? P.mixer : null, root = mixer && mixer.getRoot ? mixer.getRoot() : null, ups = []; if (root && root.isObject3D && root !== group) for (let o = root.parent; o && o !== group; o = o.parent) ups.unshift(o);      // (what stands between the group given and the body the takes play on: usually nothing)
  const L = leg.every(Boolean) ? leg : null, A = arm.every(Boolean) ? arm : null; Object.assign(X, { P, group, bones, head, hips, over, spine: spine.slice(-3), leg: L, arm: A, ends: [hips, head, ...(L || []).map(l => l.foot), ...(A || []).map(q => q.hand)], main, mixer, ups, b,
    /* the finale's own words, for what was lifted from it */
    bone: Object.fromEntries(bones.map((q, i) => [i + ':' + q.name, q])), eb: null });
  return true;
}
/* their takes as they stand this moment: X.acts by name, X.w how much of each (0 to 1), X.cur the one that is most of them, X.how = { stand, sit, walk, down } */
export function takesOf(X) {
  const P = X.P, how = X.how || (X.how = { stand: 0, sit: 0, walk: 0, down: 0 }); how.stand = how.sit = how.walk = how.down = 0;
  let A = P.acts && Object.keys(P.acts).length ? P.acts : null; if (!A) { A = X.acts2 || (X.acts2 = {}); const L = (X.mixer && X.mixer._actions) || []; if (X.nActs !== L.length) { X.nActs = L.length; for (const k in A) delete A[k]; for (const a of L) A[a.getClip().name] = a; } }
  X.acts = A; const W = X.w || (X.w = {}); let all = 0, best = 0, cur = null;
  for (const k in A) { const a = A[k], w = a && a.enabled && (!X.mixer || !X.mixer._isActiveAction || X.mixer._isActiveAction(a)) ? a.getEffectiveWeight() : 0; W[k] = w; if (w > 0) { all += w; how[kindOf(k)] += w; if (w > best) { best = w; cur = k; } } }
  for (const k in W) if (!(k in A)) delete W[k];
  if (X.steps) for (const k in W) if (W[k] > 0 && kindOf(k) === 'stand' && X.steps(k)) how.stand -= W[k];      // (a take with steps of its own: neither standing nor walking, its feet and its sway its own)
  if (all > 1e-3) { for (const k in how) how[k] = Math.max(0, how[k]) / all; for (const k in W) W[k] /= all; } else how.stand = 1; X.cur = cur; return how;
}
