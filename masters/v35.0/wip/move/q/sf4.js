const TT = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3));
const SHOTS = [
 { film: 'endC', name: 'c-above', eye: () => [11.2, 6.2, -13.0], at: () => [11.4, 1.4, -6.6], fov: 34, t: TT(31.6, 0.3, 9), w: 640, h: 400 } ];
