const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3)), fx = (e, a) => ({ eye: e, at: a });
const bz = (s, d, y) => { const [x, z] = roadPos(s, d); return [x, y, z]; };
const SHOTS = [ { name: 'D-start', film: 'endD', t: R(19.9, 0.2, 12), w: 480, h: 300, fov: 46, eye: bz(109.5, 6.5, 1.8), at: bz(111.5, 0, 0.8) },
 { name: 'D-run', film: 'endD', t: R(21.4, 0.35, 12), w: 480, h: 300, fov: 50, eye: bz(99.5, 6.0, 1.7), at: bz(107.5, 0, 0.7) },
 { name: 'D-fall', film: 'endD', t: R(24.4, 0.14, 12), w: 480, h: 300, fov: 30, eye: bz(103.3, 3.6, 1.2), at: bz(106.6, 0.2, 0.6) },
 { name: 'D-back', film: 'endD', t: [26.2, 26.6, 27, 27.4, 27.8, 28.2, 28.6, 29.2, 30, 31.5, 33, 35], w: 480, h: 300, fov: 40, eye: bz(101.8, 1.6, 1.3), at: bz(107.0, -0.2, 0.7) } ];
