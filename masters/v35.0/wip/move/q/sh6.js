const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3));
const mid = () => { const L = people(); let x = 0, z = 0; for (const [, P] of L) { x += P.group.position.x; z += P.group.position.z; } return [x / L.length, z / L.length]; };
const all = (dx, dz, h = 1.9) => ({ lead: 1.2, eye: () => { const m = mid(); return [m[0] + dx, h, m[1] + dz]; }, at: () => { const m = mid(); return [m[0], 0.75, m[1]]; } });
const SHOTS = [
 { name: 'o1-open-side', film: 'open', t: [2, 8, 14, 18, 22, 26, 32, 38, 43, 48, 53, 58, 62, 68, 73, 78, 82, 85], w: 620, h: 270, fov: 42, ...all(-7.5, 2.5) },
 { name: 'o2-open-behind', film: 'open', t: [2, 8, 14, 18, 22, 26, 32, 38, 43, 48, 53, 58, 62, 68, 73, 78, 82, 85], w: 620, h: 270, fov: 42, ...all(1.5, 8) },
 { name: 'f1-fence-side', film: 'fence', t: [2, 8, 14, 21, 26, 31, 37, 42, 47, 52, 58, 64], w: 620, h: 270, fov: 46, ...all(-8, 1.5) },
 { name: 'f2-fence-behind', film: 'fence', t: [2, 14, 26, 37, 47, 58], w: 620, h: 270, fov: 46, ...all(8, -1.5) },
 { name: 't1-turn', film: 'turn', t: [1, 5, 9, 12, 15, 16.8], w: 620, h: 270, fov: 46, ...all(-8, 0) }
];
