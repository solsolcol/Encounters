// geo.mjs: the supper's geometry by numbers: for a lens, a point it looks at and a fov, where each one stands in the picture (degrees from the middle, + right; metres; half width of the head and the shoulders in degrees), phone's and desktop's half width
const P = { zavT:[-1.6,99.5,1.75], benny:[-1.24,98.9,1.24], rose:[-1.96,98.9,1.2], lily:[1.49,96.71,1.52], ryan:[2.34,96.58,1.70], jason:[0.68,100.89,1.72], meiling:[-0.12,100.75,1.60], desmond:[1.11,98.89,1.72], ravi:[-0.95,102.2,1.70], mala:[-0.62,101.55,1.55], zavZ:[1.30,95.95,1.75], ...(globalThis.EX||{}) };
export function see(name, eye, at, fov, who) {
  const hd = Math.atan2(at[0]-eye[0], at[1]-eye[1])*180/Math.PI, hw = (ar) => Math.atan(Math.tan(fov/2*Math.PI/180)*ar)*180/Math.PI;
  const L = Object.entries(P).filter(([n]) => !who || who.includes(n)).map(([n,q]) => { const dx=q[0]-eye[0], dz=q[1]-eye[1], d=Math.hypot(dx,dz); let a=hd-Math.atan2(dx,dz)*180/Math.PI; a=((a+540)%360)-180; return { n, a, d, h: Math.atan(0.085/d)*180/Math.PI, s: Math.atan(0.23/d)*180/Math.PI, y: (Math.atan2(q[2]-0.12-eye[2], d)*180/Math.PI) }; }).filter(q => Math.abs(q.a)<75).sort((a,b)=>a.a-b.a);
  console.log(name, 'fov', fov, 'half: phone', hw(0.462).toFixed(1), 'desk', hw(1.778).toFixed(1)); console.log('  ' + L.map(q => `${q.n} ${q.a.toFixed(1)} (${q.d.toFixed(1)}m h${q.h.toFixed(1)} s${q.s.toFixed(1)})`).join(' · '));
}
