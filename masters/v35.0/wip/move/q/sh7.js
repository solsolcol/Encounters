const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3));
const mid = () => { const L = people(); let x = 0, z = 0; for (const [, P] of L) { x += P.group.position.x; z += P.group.position.z; } return [x / (L.length || 1), z / (L.length || 1)]; }, gy = () => { const L = people(); return L.length ? Math.min(...L.map(q => q[1].group.position.y)) : 0; };
const all = (dx, dz, h = 1.9) => ({ lead: 1.2, eye: () => { const m = mid(); return [m[0] + dx, gy() + h, m[1] + dz]; }, at: () => { const m = mid(); return [m[0], gy() + 0.75, m[1]]; } });
const SHOTS = [
 { name: 'B1-come', film: 'endB', t: R(3.5, 1.0, 18), w: 620, h: 270, fov: 46, ...all(-8, 1.0) },
 { name: 'B2-look-go', film: 'endB', t: R(21, 1.6, 18), w: 620, h: 270, fov: 46, ...all(-8, 1.0) },
 { name: 'C1', film: 'endC', t: R(4, 3.4, 18), w: 620, h: 270, fov: 46, ...all(-8, 1.0) },
 { name: 'D1', film: 'endD', t: [2, 6, 10, 14, 18, 21.5, 23, 24.5, 26, 27.5, 29, 31, 33, 35, 37, 40, 43, 46], w: 620, h: 270, fov: 56, ...all(-9, 1.0) }
];
