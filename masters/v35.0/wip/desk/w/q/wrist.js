const V = () => new THREE.Vector3(), out = [];
const bones = (P) => { const B = {}; P.group.traverse(o => { if (o.isBone) { const n = o.name.replace(/^.*mixamorig\d*:?/i, '').replace(/[_.\s-]/g, '').toLowerCase(); if (/^left(fore)?arm$|^lefthand$|^lefthandmiddle1$|^righthand$|^rightforearm$|^righthandmiddle1$|^leftarm$/.test(n) && !B[n]) B[n] = o; } }); return B; };
let B = null, names = null;
const R = await PLAY('endD', (t, W) => { const P = cast.phoS; if (!P) return null; if (!B) { B = bones(P); names = Object.keys(B); } const p = (n) => { const v = V(); B[n].updateWorldMatrix(true, false); v.setFromMatrixPosition(B[n].matrixWorld); return v; };
  const bend = (s) => { if (!B[s + 'forearm'] || !B[s + 'hand'] || !B[s + 'handmiddle1']) return null; const a = p(s + 'forearm'), b = p(s + 'hand'), c = p(s + 'handmiddle1'); return +(Math.acos(Math.max(-1, Math.min(1, b.clone().sub(a).normalize().dot(c.clone().sub(b).normalize())))) * 57.3).toFixed(0); };
  const h = p('lefthand'), q = NDC(h.x, h.y, h.z); return [t.toFixed(2), bend('left'), bend('right'), h.y.toFixed(2), q[0], q[1]]; }, 5, 46);
const L = R.filter(Boolean), pick = L.filter((r, i) => i % 6 === 0); return names.join(' ') + '\n' + 'seconds, left wrist bend, right wrist bend, left hand height, where in the picture\n' + pick.map(r => r.join(' ')).join('\n');
