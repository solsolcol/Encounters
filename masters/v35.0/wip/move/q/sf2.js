const TT = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3));
const SHOTS = [
 { film: 'endD', name: 'g-low', eye: () => [9.3, 0.22, 1.6], at: () => [11.1, 0.42, -0.8], fov: 46, t: TT(22.6, 0.1, 18), w: 480, h: 230 },
 { film: 'endD', name: 'g-front', eye: () => [10.4, 1.35, 2.6], at: () => [11.0, 1.2, -5.0], fov: 46, t: TT(21.2, 0.16, 18), w: 480, h: 230 } ];
