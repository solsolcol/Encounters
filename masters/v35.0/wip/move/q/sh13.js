const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3)), fx = (e, a) => ({ eye: e, at: a });
const SHOTS = [ { name: 'F-dir', film: 'fence', t: R(46.2, 0.45, 12), w: 480, h: 300, fov: 48, ...fx([4.5, 1.5, -180.8], [-1.7, 1.4, -172.9]) },
 { name: 'F-go', film: 'fence', t: R(47.4, 0.6, 12), w: 480, h: 300, fov: 46, ...fx([5.0, 1.9, -176.5], [-2.2, 0.6, -181.5]) } ];
