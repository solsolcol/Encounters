/* tools/filmcheck/films/e5c2.js · THE LANGUAGE I COULDN'T UNDERSTAND, ITS TABLE FOR THE MOTION CHECK (24 Dec 2026, v35.0: before its own upgrade; what each word means: films/README.md) */
(K) => {
  const { NAME } = K, FM = FILMSAPI.films;
  /* (this chapter's lens track tells no shot's number: counted here from its keys as it is called; a key marked `cut` begins a shot) */
  if (!window.__fcCut) { window.__fcCut = { n: 0 }; const f0 = f1Track; f1Track = function (t, K) { let n = 0; for (const k of K) if (k.cut && t >= k.t) n++; window.__fcCut.n = n; return f0(t, K); }; }
  const FILMS = { open: () => [FM.open, OP52], turn: () => [FM.turn, TN52], call: () => [FM.call, CL52], teach: () => [FM.teach, TC52] };
  for (const k of ['A', 'B', 'C', 'D']) FILMS['end' + k] = () => [FILMSAPI.end(k, END52[k]), END52[k]];
  return {
    must: ['doors', 'walls', 'stoop'],      // (what a whole run must have had before it to read)
    films: FILMS,
    played: (n) => ({ turn: 'close', call: 'tug', teach: 'tug' }[n] || (/^end/.test(n) ? 'ask' : null)),
    seg: () => window.__fcCut.n,
    people: () => K.everyone(cast, people),
    doors: () => [['the front door', K.door(things.frontDoorPivot)], ['the store\'s door', K.door(things.storeDoorPivot)], ['the back door', K.door(things.backDoorPivot)]],
    floor: (P) => P.group.position.y,
    seen: true, crowd: 0.4, seated: 'posture',
    pace: () => ({ all: 1.6 })
  };
}
