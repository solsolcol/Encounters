/* tools/filmcheck/films/e4c4.js · THE FAMILY DIDN'T BELIEVE (the woman in the wheelchair), ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means: films/README.md) */
(K) => {
  /* (this chapter has no F1: the check asks it which shot stands. Counted here from the keys of its one lens track as it is called: the last key marked `cut` that has come, and which row of keys it is of: the endings' close has a row, and a clock, of its own) */
  if (typeof F1 === 'undefined') window.F1 = { seg: '', api: null, s: null };
  if (!window.__fcCut) { window.__fcCut = 1; const f0 = track; track = function (t, Q) { let s = 0; for (const k of Q) if (k.cut && t >= k.t) s = k.t; F1.seg = Q.length + ' ' + Q[0].name + ' ' + s.toFixed(2); return f0(t, Q); }; }
  const own = (n) => window.__labEval(n), A4 = filmsApi, FILMS_ = { open: () => [A4.open, OP], trance: () => [A4.trance, TR], lost: () => [A4.lost, LO] };      // (the check has a FILMS and a CL of its own, which stand before the chapter's: the first is reached as the engine reaches it, the second asked for by `own`)
  for (const k of ['A', 'B', 'C', 'D']) FILMS_['end' + k] = () => { const E = EN[k]; let api = null; return [{ begin: (a) => { api = a; A4.begin(k, null, a); }, frame: (t) => A4.frame(k, t, api), end: () => A4.end() }, { end: E.close + own('CL').end }]; };
  return {
    films: FILMS_,
    api: () => ({ duck() {}, handPose() {}, handsRoot: new THREE.Group(), kit }),
    played: (n) => ({ trance: 'bless', lost: 'bless' }[n] || (/^end/.test(n) ? 'kept' : null)),
    phase: (p) => applyPhase(p),
    people: () => K.everyone(cast, people),
    floor: (P) => P.group.position.y,
    seen: true, crowd: 0.4, seated: 'posture',
    pace: () => ({ all: 1.6 })
  };
}
