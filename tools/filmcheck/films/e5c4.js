/* tools/filmcheck/films/e5c4.js · THE THING IN THE TREE, ITS TABLE FOR THE MOTION CHECK (24 Dec 2026, v35.0: before its own upgrade; what each word means: films/README.md) */
(K) => {
  const { NAME } = K, FM = FILMSAPI.films;
  /* (this chapter's lens track tells no shot's number: counted here from its keys as it is called; a key marked `cut` begins a shot) */
  if (!window.__fcCut) { window.__fcCut = { n: 0 }; const f0 = f1Track; f1Track = function (t, K) { let n = 0; for (const k of K) if (k.cut && t >= k.t) n++; window.__fcCut.n = n; return f0(t, K); }; }
  const FILMS = { open: () => [FM.open(OP54), OP54], fence: () => [FM.fence(FN54), FN54], turn: () => [FM.turn(TN54), TN54] };
  for (const k of ['A', 'B', 'C', 'D']) FILMS['end' + k] = () => [FILMSAPI.end(k, END54[k]), END54[k]];
  /* ending A waits on his hand at @hold while he walks Ryan out (y_endings.js: eventWait): stepped past it as the film goes on once it is walked, and the walk itself as a film of its own, held from its first moment, on a clock of its own (its frames count by the wall's) */
  FILMS.endA = () => { const T = END54.A, F = FILMSAPI.end('A', T); let went = false; window.__fcCut.held = 0; return [{ keys: F.keys, begin: (a, s) => F.begin(a, s), frame: (t) => { if (!went && t >= T.hold) { went = true; window.__fcCut.held = 100; FILMSAPI.walkA.done(); } F.frame(t); }, end: () => F.end() }, T]; };
  FILMS.endAhold = () => { const T = END54.A, F = FILMSAPI.end('A', T), W = FILMSAPI.walkA.opts(), now = performance.now, from = now.call(performance);
    return [{ begin: (a, s) => { F.begin(a, s); F.frame(T.hold); }, frame: (t) => { performance.now = () => from + t * 1000; try { W.onHold(Math.min(1, t / W.fill), true); F.frame(T.hold); } finally { performance.now = now; } }, end: () => { FILMSAPI.walkA.done(); F.end(); } }, { end: W.fill }]; };
  /* ...and as a player holds it: let go in the middle of the turn and of the way, and once more just before its end, taken up again each time (the engine's own counting: up by 1/fill a second while it is held, down by `back` of the whole a second while it is not), and on into the film for as long as it runs out. Only held, it never showed his eyes thrown up, 121 to 180 degrees a second in one frame, each time the hold was let go or taken again (25 Dec 2026) */
  FILMS.endAtap = () => { const T = END54.A, F = FILMSAPI.end('A', T), W = FILMSAPI.walkA.opts(), now = performance.now, from = now.call(performance), H = [[0.4, 1.5], [2.6, 3.2], [4, 9.5], [10.4, 17.5], [17.7, 40]]; let k = 0, last = 0, over = null;
    return [{ begin: (a, s) => { F.begin(a, s); F.frame(T.hold); }, frame: (t) => { if (over !== null) { F.frame(T.hold + t - over); return; } const on = H.some(h => t >= h[0] && t < h[1]); k = Math.max(0, Math.min(1, k + Math.max(0, t - last) * (on ? 1 / W.fill : -W.back))); last = t; performance.now = () => from + t * 1000; try { W.onHold(k, on); if (k >= 1) { over = t; FILMSAPI.walkA.done(); } F.frame(T.hold); } finally { performance.now = now; } }, end: () => { if (over === null) FILMSAPI.walkA.done(); F.end(); } }, { end: 21 }]; };
  return {
    films: FILMS,
    played: (n) => ({ fence: 'in', turn: 'back' }[n] || (/^end/.test(n) ? 'turn' : null)),
    seg: () => window.__fcCut.n + (NAME === 'endA' ? window.__fcCut.held : 0),      // (his walk out is ten seconds nobody steps here: what stands after it is another shot)
    people: () => K.everyone(cast, people),
    doors: () => [['his front door', K.door(things.hisDoorPivot)], ['his bedroom door', K.door(things.bedDoorPivot)]],
    floor: (P) => P.group.position.y,
    seen: true, crowd: 0.4, seated: 'posture',
    /* a walker's 1.6; in D they run from the tree (RUN54: 3.15 to 3.85) from the scream until the village's cut */
    /* (Master Zavier, seen: he goes where the film's own eyes go, and those have always gone at 1.98 m/s to Ryan's bed in B and 1.76 to the flat in C) */
    pace: (n) => { const run = (else_) => (n === 'endD' ? (t) => t > END54.D.zv54D2 - 1 && t < END54.D.village ? 4.1 : else_ : else_); return { all: run(1.6), zavier: run(2.05) }; }
  };
}
