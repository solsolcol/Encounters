const SHOTS = []; const FROM = { a: 0, b: 1, c: 2, d: 3 };
const P0 = cast.benny; const laid = (t) => { for (const n in cast) if (cast[n] && cast[n].group && n !== 'benny') cast[n].group.visible = false; const P = cast.benny; P.hidden = false; put(P, 0, 0, 0, 0); P.group.visible = true; pose(P, 'Sit_Road', t % 4.8, false); };
for (const [k, e] of [['front', [0.35, 1.0, 2.1]], ['side', [2.2, 0.7, 0.2]], ['back', [-1.3, 1.0, -1.7]], ['near', [0.9, 0.55, 0.9]]]) SHOTS.push({ name: 'sit-' + k, lab: laid, t: [0.1], w: 900, h: 760, fov: 30, eye: e, at: [0, 0.42, 0.12], who: ['benny'], floor: 0 });
