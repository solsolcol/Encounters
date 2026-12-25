/* tools/filmcheck/films/e5c1.js · THE LOVE SPELL THAT FOLLOWED ME HOME, ITS TABLE FOR THE MOTION CHECK (24 Dec 2026, v35.0: before its own upgrade; what each word means: films/README.md) */
(K) => {
  const { NAME } = K, FM = FILMSAPI.films, E2 = FILMSAPI.ends2;
  /* (this chapter's lens track tells no shot's number: counted here from its keys as it is called; a key marked `cut` begins a shot) */
  if (!window.__fcCut) { window.__fcCut = { n: 0 }; const f0 = f1Track; f1Track = function (t, K) { let n = 0; for (const k of K) if (k.cut && t >= k.t) n++; window.__fcCut.n = n; return f0(t, K); }; }
  /* (its endings have a lens track of their own, asked three times a frame, the last of them for the frame itself; the dawn begins on a cut) */
  if (!window.__fcCut2) { window.__fcCut2 = { n: 0 }; const f0 = f2Keys; f2Keys = function (Q, t) { let n = Q === F2.dawnKeys ? 1000 : 0; for (const k of Q) if (k.cut && t >= k.t) n++; window.__fcCut2.n = n; return f0(Q, t); }; }
  const FILMS = { open: () => [FM.open, OP51], keepsake: () => [FM.keepsake, KS51], cord: () => [FM.cord, CD51], home: () => [FM.home, HM51] };
  /* an ending's clock waits on his hand at the circle (y_endings.js: eventWait, CLOSE THE CIRCLE): stepped past it as the film goes on once it is closed. Nobody but him is there */
  for (const k of ['A', 'B', 'C', 'D']) FILMS['end' + k] = () => { const E = EN2[k]; let went = false; return [{ begin: (a, s) => E2.begin(k, a, s, E), frame: (t) => { if (!went && t >= E.bar.circle) { went = true; E2.circleDone({}); } E2.frame(t); }, end: () => E2.end() }, { end: E.end }]; };
  return {
    must: ['doors', 'walls', 'stoop'],      // (what a whole run must have had before it to read)
    films: FILMS,
    api: () => ({ duck() {}, handPose() {}, handsRoot: new THREE.Group(), kit }),      // (its opening keeps no word of the engine's verbs: what its endings ask of them, answered here with nothing)
    view: (n, s) => /^end/.test(n) ? Object.assign({}, s, { yawPos: null }) : s,      // (an ending begins from where the question left him: with no view of play, its own place at his table)
    played: (n) => ({ keepsake: 'room', cord: 'room', home: 'room' }[n] || (/^end/.test(n) ? 'night' : null)),
    seg: () => /^end/.test(NAME) ? window.__fcCut2.n : window.__fcCut.n,
    people: () => K.everyone(Object.assign({}, cast, { phoStand }), people),
    doors: () => [['her front door', K.door(things.herDoorPivot)], ['the street door', K.door(things.streetDoorPivot)], ['his front door', K.door(things.hisDoorPivot)], ['his bedroom door', K.door(things.bedDoorPivot)]],
    floor: (P) => P.group.position.y,
    seen: true, crowd: 0.4, seated: 'posture',
    pace: () => ({ all: 1.6 })
  };
}
