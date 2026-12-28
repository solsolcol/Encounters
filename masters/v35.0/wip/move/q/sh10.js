const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3)), from = (dx, dz, h = 1.2, ay = 0.8) => ({ eye: (c) => [c.x + dx, h, c.z + dz], at: (c) => [c.x, ay, c.z] });
const SHOTS = [
 { name: 'n1-rose-turns', film: 'endA', t: R(20.55, 0.13, 16), w: 300, h: 340, fov: 30, who: ['rose'], ...from(-4.2, 0) },
 { name: 'n2-jason-turns', film: 'endA', t: R(21.35, 0.13, 16), w: 300, h: 340, fov: 30, who: ['jason'], ...from(-4.2, 0) },
 { name: 'n3-mala-turns', film: 'endA', t: R(22.3, 0.13, 16), w: 300, h: 340, fov: 30, who: ['mala'], ...from(-4.2, 0) },
 { name: 'n4-lily-stops-B', film: 'endB', t: R(17.6, 0.14, 16), w: 300, h: 340, fov: 30, who: ['lily'], ...from(-4.2, 0) },
 { name: 'n5-jason-stops-B', film: 'endB', t: R(18.4, 0.14, 16), w: 300, h: 340, fov: 30, who: ['jason'], ...from(-4.2, 0) }
];
