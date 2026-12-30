const head = (n) => { const P = cast[n]; P.group.updateWorldMatrix(true, true); return P.group.position; };
const by = (n, a, d, h, up) => ({ eye: () => { const p = head(n), r = cast[n].group.rotation.y + a; return [p.x + Math.sin(r) * d, h, p.z + Math.cos(r) * d]; }, at: () => { const p = head(n); return [p.x, up, p.z]; } });
const mk = (n) => [['front', 0.5, 1.9, 1.5, 1.2], ['side', -1.45, 1.9, 1.45, 1.2], ['back', 2.9, 1.9, 1.6, 1.2]].map(([w, a, d, h, up]) => Object.assign({ name: n + '-' + w, film: 'fence', t: [11.2, 14.6], w: 460, h: 620, fov: 44, who: [n] }, by(n, a, d, h, up)));
const SHOTS = ['jason', 'meiling', 'desmond'].flatMap(mk);
