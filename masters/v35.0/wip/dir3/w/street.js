const f=(n)=>+n.toFixed(2), L=[];
for (const b of blockers()) { const c=b.min, d=b.max; if (c.z>61.5 && c.x<16 && d.x>-16 && d.z<90) L.push([f(c.x),f(d.x),f(c.y),f(d.y),f(c.z),f(d.z)].join(' ')); }
const g=(x,z)=>typeof flatGround==='function'?flatGround(x,z):null;
const o=['solids x0 x1 y0 y1 z0 z1', ...L, 'ground at his place '+[g(3.35,64.85),g(3.35,64.95),g(3.35,64.5),g(3.35,65.05),g(3.35,65.3),g(1.97,67.5),g(0.75,62.0)].join(' ')];
const b=new THREE.Box3(); for (const n of ['truck','spirit','bikes','bike','sedan']) if (things[n]) { b.setFromObject(things[n]); o.push(n+' '+[b.min.x,b.max.x,b.min.y,b.max.y,b.min.z,b.max.z].map(f).join(' ')); }
return o.join('\n');
