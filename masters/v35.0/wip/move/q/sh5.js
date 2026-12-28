const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3)), from = (dx, dz, h = 1.2, ay = 0.8) => ({ eye: (c) => [c.x + dx, h, c.z + dz], at: (c) => [c.x, ay, c.z] });
const SHOTS = [
 { name: 'b1-mala-turns', film: 'endA', t: R(20.7, 0.12, 15), w: 380, h: 420, fov: 30, who: ['mala'], ...from(-4.2, 0) },
 { name: 'b2-jason-turns', film: 'endA', t: R(20.9, 0.12, 15), w: 380, h: 420, fov: 30, who: ['jason'], ...from(-4.2, 0) },
 { name: 'b3-lily-stops-B', film: 'endB', t: R(18.0, 0.12, 15), w: 380, h: 420, fov: 30, who: ['lily'], ...from(-4.2, 0) },
 { name: 'b4-meiling-stops-D', film: 'endD', t: R(25.6, 0.14, 15), w: 380, h: 420, fov: 30, who: ['meiling'], ...from(-4.2, 0) }
];
