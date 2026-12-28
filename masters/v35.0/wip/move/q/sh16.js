const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3)), fx = (e, a) => ({ eye: e, at: a });
const bz = (s, d, y) => { const [x, z] = roadPos(s, d); return [x, y, z]; };
const SHOTS = [ { name: 'O-road', film: 'open', t: [37.6, 38.2, 38.7, 39.2, 39.8, 40.6, 41.4, 42, 42.6, 43.4, 44.4, 45.4], w: 480, h: 320, fov: 42, ...fx([1.6, 2.3, 104.2], [0.2, 0.75, 97.2]) },
 { name: 'O-him', film: 'open', t: [58.0, 58.8, 59.3, 59.8, 60.4, 61, 61.8, 63, 66, 74, 76, 79], w: 480, h: 320, fov: 52, ...fx([0.6, 1.9, 91.6], [0.0, 0.8, 98.2]) },
 { name: 'T-stop', film: 'turn', t: R(0.02, 0.2, 12), w: 480, h: 320, fov: 40, eye: bz(108.4, 5.6, 1.7), at: bz(113, 0, 0.8) } ];
