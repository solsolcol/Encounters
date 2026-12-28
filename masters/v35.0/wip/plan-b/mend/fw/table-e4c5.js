/* tools/filmcheck/films/e4c5.js · THE SMELL NOBODY ELSE COULD SMELL and the collector, ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means: films/README.md) */
(K) => {
  /* (this chapter has no F1: the check asks it which shot stands. Counted here from the keys of its one lens track as it is called: the last key marked `cut` that has come, and which row of keys it is of) */
  if (typeof F1 === 'undefined') window.F1 = { seg: '', api: null, s: null };
  if (!window.__fcCut) { window.__fcCut = 1; const f0 = fmTrack; fmTrack = function (t, Q) { let s = 0; for (const k of Q) if (k && k.cut && t >= k.t) s = k.t; const a = Q.find(Boolean); F1.seg = Q.length + ' ' + (a ? a.name : '') + ' ' + s.toFixed(2); return f0(t, Q); }; }
  const own = (n) => window.__labEval(n), A5 = FILMS5API, FILMS_ = {}, of = (F, T) => () => { let api = null; return [{ begin: (a, s) => { api = a; F.begin(a, s); }, frame: (t) => F.frame(t, api), end: () => F.end && F.end() }, T()]; };      // (the check's own words stand before some of the chapter's: `own` asks the chapter)
  for (const [n, T] of [['open', 'OP5'], ['devotee', 'DV5'], ['prepare', 'PR5'], ['bagtied', 'BT5'], ['collector', 'CO5']]) FILMS_[n] = of(A5[n], () => ({ end: own(T).end }));
  FILMS_.together = of(A5.together, () => ({ end: A5.together.real(A5.together.tl().end) }));      // (the fight's last film has a clock of its own, slowed where it strikes)
  for (const k of ['A', 'B', 'C', 'D']) FILMS_['end' + k] = of({ begin: (a, s) => A5.ending.begin(k, a, s), frame: (t, a) => A5.ending.frame(k, t, a), end: () => A5.ending.end() }, () => ({ end: own('EN5')[k].end }));
  return {
    films: FILMS_,
    api: () => ({ duck() {}, handPose() {}, handsRoot: new THREE.Group(), kit }),
    view: () => ({ yawPos: yaw.position.clone(), yawRot: yaw.rotation.y, pitchX: pitch.rotation.x }),
    played: (n) => ({ devotee: 'walk', prepare: 'hunt', together: 'fight', bagtied: 'fight', collector: 'table' }[n] || (/^end/.test(n) ? 'ask' : null)),
    people: () => K.everyone(cast, people),
    floor: (P) => P.group.position.y,
    seen: true, crowd: 0.4, seated: 'posture',
    pace: () => ({ all: 1.6 })
  };
}
