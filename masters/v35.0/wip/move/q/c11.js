const out = [], v = new THREE.Vector3(); let hd = null;
await PLAY('lost', (t) => { if (Math.round(t * 30) % 15) return; const A = cast.amma, B = (P) => { let h = null; P.model.traverse(o => { if (o.isBone && /head$/i.test(o.name)) h = o; }); return h; };
  const r = ['t ' + t.toFixed(2) + ' amma head ' + NDC(B(A))]; spirits.wander.forEach((P, i) => { if (LOST_RING[i] && P.ready) { const h = B(P); h.getWorldPosition(v); r.push((i + 1) + ': ' + NDC(h).slice(0, 2) + ' h ' + v.y.toFixed(2) + ' d ' + v.distanceTo(camera.getWorldPosition(new THREE.Vector3())).toFixed(2)); } }); out.push(r.join(' | ')); }, 0, 7);
out.push('CHAIR ' + JSON.stringify(CHAIR) + ' CLOSE_EYE ' + JSON.stringify(CLOSE_EYE)); return out.join('\n');
