const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3));
const mid = (W) => { const L = people().filter(q => !W || W.includes(q[0])); let x = 0, z = 0, y = 1e9; for (const [, P] of L) { x += P.group.position.x; z += P.group.position.z; y = Math.min(y, P.group.position.y); } return [x / (L.length || 1), z / (L.length || 1), L.length ? y : 0]; };
const all = (dx, dz, W, h = 1.7) => ({ lead: 1.0, eye: () => { const m = mid(W); return [m[0] + dx, m[2] + h, m[1] + dz]; }, at: () => { const m = mid(W); return [m[0], m[2] + 0.8, m[1]]; } });
const SHOTS = [
 { name: 'r1-A-door', film: 'endA', t: R(54, 1.2, 15), w: 380, h: 270, fov: 46, ...all(-4.6, 2.0) },
 { name: 'r2-A-balcony', film: 'endA', t: R(84, 2.4, 20), w: 380, h: 270, fov: 46, ...all(-4.2, 2.6) },
 { name: 'r3-B-door', film: 'endB', t: R(50, 1.1, 15), w: 380, h: 270, fov: 46, ...all(-4.6, 2.0) },
 { name: 'r4-D-door', film: 'endD', t: R(47.5, 0.9, 15), w: 380, h: 270, fov: 52, ...all(-4.6, 2.0) }
];
