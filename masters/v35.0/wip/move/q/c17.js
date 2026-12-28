/* the thing on her back as the trance ends and as the ending begins: its head, each tenth */
const out = [], v = new THREE.Vector3(), hd = (P) => { let h = null; P.model.traverse(o => { if (o.isBone && /head$/i.test(o.name)) h = o; }); return h; };
await PLAY('trance', (t) => { if (t < 16.9) return; hd(spirits.oppress).getWorldPosition(v); out.push('tr ' + t.toFixed(2) + ' ' + v.toArray().map(x => x.toFixed(2))); }, 16.8, 18);
await PLAY('endD', (t) => { hd(spirits.oppress).getWorldPosition(v); out.push('D ' + t.toFixed(2) + ' ' + v.toArray().map(x => x.toFixed(2))); }, 0, 0.8);
return out.filter((x, i) => i % 2 == 0).join('\n');
