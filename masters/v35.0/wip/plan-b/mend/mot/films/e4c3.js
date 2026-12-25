/* tools/filmcheck/films/e4c3.js · I FINALLY FOUND MY ANSWERS (the Wai Kru and Grandmaster Pho), ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means: films/README.md) */
(K) => {
  /* (this chapter has no F1, and no track of keys: each shot sets the lens itself, and nothing says "cut". So a leap is told by the lens: more than 0.3 m or 12 degrees between two pictures is a cut and begins a shot. WHAT THIS CANNOT SEE: a throw as big as that inside one shot. Everything smaller is read as ever) */
  if (typeof F1 === 'undefined') window.F1 = { seg: 0, api: null, s: null };
  const own = (n) => window.__labEval(n), FA = own('films'), FILMS_ = {}, L = { at: null, n: 0 }, of = (k, end) => () => { let api = null; L.at = null; return [{ begin: (a) => { api = a; FA.begin(k, { stings: [] }, a); }, frame: (t) => FA.frame(k, t, api), end: () => FA.end() }, { end: end() }]; };      // (the check's own words stand before some of the chapter's: `own` asks the chapter)
  const leap = () => { const p = yaw.position, cp = Math.cos(pitch.rotation.x), v = [p.x, p.y, p.z, -Math.sin(yaw.rotation.y) * cp, Math.sin(pitch.rotation.x), -Math.cos(yaw.rotation.y) * cp], a = L.at; L.at = v; if (a && (Math.hypot(v[0] - a[0], v[1] - a[1], v[2] - a[2]) > 0.3 || Math.acos(Math.max(-1, Math.min(1, v[3] * a[3] + v[4] * a[4] + v[5] * a[5]))) * 57.3 > 12)) L.n++; return (F1.seg = L.n); };
  FILMS_.open = of('open', () => own('OPENT').end); for (const [n, T] of [['festival', 'FEST'], ['between', 'BETW'], ['tell', 'TELL'], ['answers', 'ANSW']]) FILMS_[n] = of(n, () => own(T).end);
  for (const k of ['A', 'B', 'C', 'D']) FILMS_['end' + k] = of(k, () => own('ENDT')[k].close + own('CLOSE').end);
  return {
    films: FILMS_,
    api: () => ({ duck() {}, handPose() {}, handsRoot: new THREE.Group(), kit }),
    seg: leap,
    played: (n) => ({ festival: 'place', between: 'check', tell: 'knelt', answers: 'knelt' }[n] || (/^end/.test(n) ? 'decide' : null)),
    phase: (p) => applyPhase(p),
    people: () => K.everyone(cast, people),
    floor: (P) => P.group.position.y,
    seen: true, crowd: 0.4, seated: 'posture',
    pace: () => ({ all: 1.6 })
  };
}
