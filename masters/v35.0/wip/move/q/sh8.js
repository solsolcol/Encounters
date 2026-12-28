const R = (a, st, n) => Array.from({ length: n }, (_, i) => +(a + i * st).toFixed(3)), him = (dx, dz, h = 1.4) => ({ eye: () => { const g = cast.zavier.group.position; return [g.x + dx, h, g.z + dz]; }, at: () => { const g = cast.zavier.group.position; return [g.x, 0.85, g.z]; } });
const SHOTS = [
 { name: 'z1-A-walks-to-ryan', film: 'endA', t: R(4.0, 0.25, 15), w: 380, h: 360, fov: 38, who: ['zavier', 'ryan', 'desmond', 'jason'], ...him(-5, 0) },
 { name: 'z2-A-walks-home', film: 'endA', t: R(16.6, 0.3, 20), w: 380, h: 300, fov: 50, who: ['zavier', 'ryan', 'jason', 'desmond', 'benny', 'ravi', 'lily', 'rose', 'mala', 'meiling'], ...him(-6.5, 0) },
 { name: 'z3-fence-goes', film: 'fence', t: R(48.5, 0.6, 28), w: 380, h: 270, fov: 50, who: ['zavier', 'ryan', 'jason', 'desmond', 'benny', 'ravi', 'lily', 'rose', 'mala', 'meiling'], ...him(-6.5, 1) }
];
