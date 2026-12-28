const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3));
const near = (who, dx, dz, h = 1.35, ay = 0.85) => ({ eye: (c) => { const g = cast[who].group.position; return [g.x + dx, h, g.z + dz]; }, at: () => { const g = cast[who].group.position; return [g.x, ay, g.z]; } });
const fix = (e, a) => ({ eye: e, at: a });
const SHOTS = [
 { name: 'a1-jason-desmond-go', film: 'endA', t: R(20.7, 0.15, 16), w: 480, h: 320, fov: 40, who: ['jason', 'desmond'], ...fix([6.0, 1.4, -5.2], [11.4, 0.85, -5.2]) },
 { name: 'a2-lily-rose-go', film: 'endA', t: R(20.5, 0.15, 16), w: 480, h: 320, fov: 40, who: ['lily', 'rose'], ...fix([5.2, 1.4, 0.4], [10.8, 0.85, 0.2]) },
 { name: 'a3-benny-ravi-mala-go', film: 'endA', t: R(20.7, 0.15, 16), w: 480, h: 320, fov: 46, who: ['benny', 'ravi', 'mala', 'meiling'], ...fix([5.4, 1.4, -2.6], [11.2, 0.85, -2.8]) }
];
