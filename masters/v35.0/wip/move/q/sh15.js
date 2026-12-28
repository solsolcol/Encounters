const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3));
const bz = (s, d, y) => { const [x, z] = roadPos(s, d); return [x, y, z]; };
const SHOTS = [ { name: 'fall-side', film: 'endD', t: R(24.44, 0.12, 12), w: 480, h: 420, fov: 30, who: ['benny'], eye: bz(106.4, 4.6, 1.1), at: bz(106.9, 0.2, 0.75) },
 { name: 'fall-front', film: 'endD', t: R(24.44, 0.12, 12), w: 480, h: 420, fov: 30, who: ['benny'], eye: bz(102.6, 1.6, 1.2), at: bz(106.9, 0.2, 0.7) } ];
