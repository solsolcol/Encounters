const out = [];
await PLAY('FILM', (t, W) => { const p = W.WHO, B = p.B2 || (p.B2 = (() => { const b = {}; p.group.traverse(o => { if (o.isBone || o.type === 'Bone') b[o.name.replace(/^.*[:|]/, '').replace(/^mixamorig/, '').replace(/_\d+$/, '')] = o; }); return b; })()); const f = (o) => { const q = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld); return q.x.toFixed(2) + ',' + q.y.toFixed(2) + ',' + q.z.toFixed(2); }; out.push(t.toFixed(2) + ' hips ' + f(B.Hips) + ' L ' + f(B.LeftFoot) + ' R ' + f(B.RightFoot)); }, FROM, TO);
return out.join('\n');
