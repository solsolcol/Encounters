(() => {
  const H = window.H = {}, FM = FILMSAPI.films, S0 = new Set(), LX = new Set(['X']), LP = new Set(['P']);
  const at = (x, z, ry) => { yaw.position.set(x, EYE, z); yaw.rotation.y = ry; pitch.rotation.x = 0; yaw.updateMatrixWorld(true); };
  const fallClock = (T, held) => { const FS = FILMSAPI.FALLSLOW, win = QUICK55.fall, t1 = T.trip + Math.min(FS.w, FS.k * win); return (t) => { if (t >= t1 && FILMSAPI.FALL55 && FILMSAPI.FALL55.res === null) FILMSAPI.FALL55.res = held; return t >= T.trip && t < t1 ? FS.k : 1; }; };
  H.F = {
    open: () => [FM.open(OP55), OP55],
    knock: () => { at(2.3, -24.4, 3.1); const T = knockClock(S0, FM.knockLead()); return [FM.knock(T), T]; },
    knockH: () => { at(5.2, -26.2, 1.5); const T = knockClock(new Set(['H']), FM.knockLead()); return [FM.knock(T), T]; },
    knockB: () => { const T = knockClockB(S0); return [FM.knockB(T), T]; }, knockBP: () => { const T = knockClockB(LP); return [FM.knockB(T), T]; },
    glimpse1: () => { at(5.4, -29.4, 0); return [FM.glimpse(1, GL55), GL55]; }, glimpse2: () => { at(5.4, -29.4, 1.5); return [FM.glimpse(2, GL55), GL55]; }, glimpse3: () => { at(5.4, -29.4, 3.1); return [FM.glimpse(3, GL55), GL55]; },
    mirror: () => { at(5.4, -29.4, 1.5); return [FM.mirror(MR55), MR55, fallClock(MR55, false)]; }, mirrorHeld: () => { at(5.4, -29.4, 1.5); return [FM.mirror(MR55), MR55, fallClock(MR55, true)]; },
    mirrorB: () => { const T = mirrorClockB(S0); return [FM.mirrorB(T, false), T]; }, mirrorBx: () => { const T = mirrorClockB(LX); return [FM.mirrorB(T, true), T]; } };
  for (const k of ['A', 'B', 'C', 'D']) { H.F['end' + k] = () => { const T = endClock(k, S0); return [FILMSAPI.end(k, T, S0), T]; }; H.F['end' + k + 'x'] = () => { const T = endClock(k, LX); return [FILMSAPI.end(k, T, LX), T]; }; H.F['end' + k + 'p'] = () => { const T = endClock(k, LP); return [FILMSAPI.end(k, T, LP), T]; }; }
  const PH = { knock: 'room', knockH: 'room', knockB: 'door', knockBP: 'door', glimpse1: 'room', glimpse2: 'hers', glimpse3: 'hers', mirror: 'hers', mirrorHeld: 'hers', mirrorB: 'hers', mirrorBx: 'hers' };
  const A0 = [F1.api, F1.s]; H.api = A0;
  H.phase = (n) => PH[n] || (/^end/.test(n) ? 'ask' : null);
  H.begin = (n, setPhase = true) => { const p = H.phase(n); if (setPhase && p) worldPhase(p, false); if (n !== 'open') { WORLD.cabAt(null); WORLD.taxiAt(null); } camera.position.set(0, 0, 0); const r = H.F[n](); r[0].begin(A0[0], A0[1]); return r; };
  /* step a film: dt seconds a frame, `each(t)` after each; `to` where it is left */
  H.run = (n, { dt = 1 / 30, to = 1e9, each = null, end = true, from = 0, setPhase = true } = {}) => { const [X, T, CL] = H.begin(n, setPhase), E = T.end != null ? T.end : T.stop; let t = from, k = 0; for (; t < Math.min(E, to); t += dt * (CL ? CL(t) : 1)) { X.frame(t); if (each) each(t, T, k++); } if (end) X.end(); return T; };
  H.lens = () => { camera.updateMatrixWorld(true); const e = camera.matrixWorld.elements; return [e[12], e[13], e[14], -e[8], -e[9], -e[10], camera.fov, Math.atan2(e[1], e[5])]; };
  H.names = Object.keys(H.F);
  return 'lib: ' + H.names.join(' ');
})()
