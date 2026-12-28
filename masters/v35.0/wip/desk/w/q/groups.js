const E = window.__enc, plain = (n) => n && !/^(Scene|AuxScene|RootNode|Object_\d+|mesh_?\d*|Node_?\d*|Group|)$/i.test(n) ? n.slice(0, 40) : '';
const L = []; let i = 0;
E.scene.traverse(o => { if (o.geometry || o.isLight || o.isSprite || plain(o.name)) return; for (let p = o.parent; p && p !== E.scene; p = p.parent) if (plain(p.name)) return; i++; if (i > 12) return;
  const kids = []; o.traverse(q => { if (q !== o && kids.length < 6) kids.push((plain(q.name) || q.type) + (q.geometry && q.geometry.attributes.position ? ' ' + q.geometry.attributes.position.count : '')); });
  const up = []; for (let p = o.parent; p; p = p.parent) up.push(p === E.scene ? 'SCENE' : p === E.yaw ? 'YAW' : p === E.camera ? 'CAMERA' : p.type);
  L.push('#' + i + ' ' + o.type + (o === E.yaw ? ' (THE LENS PIVOT, yaw)' : '') + (o === E.pitch ? ' (pitch)' : '') + (o === E.handsRoot ? ' (his hands)' : '') + (o === E.camera ? ' (camera)' : '') + ' < ' + up.join(' < ') + ' : ' + kids.join(', ') + ' | at ' + o.position.toArray().map(v => v.toFixed(2)) + ' turn ' + [o.rotation.x, o.rotation.y, o.rotation.z].map(v => (v * 57.3).toFixed(0))); });
return L.join('\n');
