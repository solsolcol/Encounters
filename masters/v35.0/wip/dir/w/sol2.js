const o={v:[],near:[]}; const W=[-7,9,74,92];
for (const b of blockers()) { const c=[(b.min.x+b.max.x)/2,(b.min.z+b.max.z)/2,(b.max.x-b.min.x)/2,(b.max.z-b.min.z)/2,b.max.y]; if (c[2]>0&&c[0]>W[0]&&c[0]<W[1]&&c[1]>W[2]&&c[1]<W[3]) o.v.push(c.map(v=>+v.toFixed(2))); }
// what stands near the opening's lenses: every mesh with a box near the lines
const V=new THREE.Box3(), seen=[]; world.updateMatrixWorld(true);
world.traverse(m=>{ if(!m.isMesh||!m.visible) return; V.setFromObject(m); const s=[V.max.x-V.min.x,V.max.z-V.min.z]; if (V.isEmpty()||s[0]>14||s[1]>14) return; const cx=(V.min.x+V.max.x)/2, cz=(V.min.z+V.max.z)/2; if (cx>-6&&cx<11&&cz>76&&cz<104&&V.max.y>0.5) seen.push([m.name||m.parent&&m.parent.name||'?',+cx.toFixed(1),+cz.toFixed(1),+s[0].toFixed(1),+s[1].toFixed(1),+V.min.y.toFixed(1),+V.max.y.toFixed(1)]); });
o.near=seen; return JSON.stringify(o);
