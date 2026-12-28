const TT = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3)); const M = (t) => WLKP.s1 - aOut(t, FILM('endA')[1]);
const SHOTS = [
 { film: 'endA', name: 'a-before', eye: (c, t) => { const s = M(t) - 3.3, [x, z] = roadPos(s, -0.1); return [x, 1.5, z]; }, at: (c, t) => { const [x, z] = roadPos(M(t), -0.2); return [x, 1.25, z]; }, fov: 42, t: TT(13.4, 0.85, 12), w: 640, h: 300 } ];
WLK.pos = 1; WLK.at = 1; WLK.over = { at: [0, 0, 0], r: [1, 1, 1], e: [1, 1, 1], up: [0, 0, 0], pull: [0, 0, 0] };
