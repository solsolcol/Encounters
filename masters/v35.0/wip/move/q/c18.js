/* the joints: the thing's head and hers as the film gives way to play and play to an ending, whenever he chooses */
const out = [], v = new THREE.Vector3(), hd = (P) => { let h = null; P.model.traverse(o => { if (o.isBone && /head$/i.test(o.name)) h = o; }); return h; }, at = (P) => { hd(P).getWorldPosition(v); return v.clone(); };
for (const k of ['endA', 'endB', 'endC', 'endD']) { let o = null, a = null, mo = 0, ma = 0, wo = 0, wa = 0; const o0 = at(spirits.oppress), a0 = at(cast.amma); await PLAY(k, (t) => { const O = at(spirits.oppress), A = at(cast.amma); if (o) { const d = O.distanceTo(o) * 100, e = A.distanceTo(a) * 100; if (d > mo) { mo = d; wo = t; } if (e > ma) { ma = e; wa = t; } } o = O; a = A; }, 0, 3.4);
  out.push(k + ': the thing\'s head most in one picture ' + mo.toFixed(1) + ' cm at ' + wo.toFixed(2) + ', hers ' + ma.toFixed(1) + ' cm at ' + wa.toFixed(2) + ' | left at ' + FM.onO.toFixed(2) + ' ' + FM.onA.toFixed(2)); }
return out.join('\n');
