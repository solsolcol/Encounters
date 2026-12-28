const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3)), side = (dx, dz, h = 1.4) => ({ eye: (c) => [c.x + dx, h, c.z + dz], at: (c) => [c.x, 0.82, c.z] });
const near = (who, dx, dz, h = 1.35, ay = 0.85) => ({ eye: (c) => { const g = cast[who].group.position; return [g.x + dx, h, g.z + dz]; }, at: () => { const g = cast[who].group.position; return [g.x, ay, g.z]; } });
const SHOTS = [
 { name: '5-D-fright', film: 'endD', t: R(20.0, 0.12, 12), w: 640, h: 240, fov: 24, ...side(-11, 0) },
 { name: '6-D-benny-fall', film: 'endD', t: R(24.2, 0.15, 16), w: 400, h: 320, fov: 30, who: ['benny'], ...near('benny', -4.6, 0.6, 1.3, 0.6) },
 { name: '7-D-jason-kneels', film: 'endD', t: R(25.6, 0.3, 16), w: 400, h: 320, fov: 34, who: ['benny', 'jason'], ...near('benny', -4.6, 0.6, 1.4, 0.5) },
 { name: '8-A-ryan-goes', film: 'endA', t: R(67.8, 0.17, 12), w: 480, h: 320, fov: 34, who: ['ryan', 'lily'], ...near('ryan', -4.2, 0.4, 1.4, 0.8) }
];
