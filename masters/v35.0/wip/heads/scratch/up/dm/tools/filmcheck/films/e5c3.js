/* tools/filmcheck/films/e5c3.js · THE ROOM THAT DIDN'T WANT US THERE, ITS TABLE FOR THE MOTION CHECK (24 Dec 2026, v35.0: before its own upgrade; what each word means: films/README.md) */
(K) => {
  const { NAME } = K, FM = FILMSAPI.films;
  /* (this chapter's lens track tells no shot's number: counted here from its keys as it is called; a key marked `cut` begins a shot) */
  if (!window.__fcCut) { window.__fcCut = { n: 0 }; const f0 = f1Track; f1Track = function (t, K) { let n = 0; for (const k of K) if (k.cut && t >= k.t) n++; window.__fcCut.n = n; return f0(t, K); }; }
  const FILMS = { open: () => [FM.open(OP53), OP53], door: () => [FM.door(DR53), DR53], lift: () => [FM.lift(LF53), LF53] };
  for (const k of ['A', 'B', 'C', 'D']) FILMS['end' + k] = () => [FILMSAPI.end(k, END53[k]), END53[k]];
  return {
    must: ['doors', 'walls', 'stoop'],      // (what a whole run must have had before it to read)
    films: FILMS,
    played: (n) => ({ door: 'fifth', lift: 'retreat' }[n] || (/^end/.test(n) ? 'lift' : null)),
    seg: () => window.__fcCut.n,
    people: () => K.everyone(cast, people),
    doors: () => Object.values(FLOORS).flatMap(F => Object.entries((F && F.doors) || {})),
    floor: (P) => P.group.position.y,
    seen: true, crowd: 0.4, seated: 'posture',
    /* (Master Zavier, seen: he goes where the film's own eyes go, and those have always gone up the fifth floor at 1.8 to 1.9 m/s) */
    pace: () => ({ all: 1.6, zavier: 2.05 })
  };
}
