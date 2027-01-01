/* tools/filmcheck/films/e3c3.js · EPISODE 3 CHAPTER 3, ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means, and what is taken for granted where a word is left out: films/README.md) */
(K) => {
  const from = (p) => ({ from: p });
  return {
    must: ['walls', 'stoop'],      // (what a whole run must have had before it to read)
    by: 'game',
    own: (f) => f === 'intro' ? null : true,      // (the opening he had shot again on 1 Jan 2027, R398: Master Zavier is in its picture, and the lens flies over Beach Road: it is nobody's eyes)
    rides: (who, p, film) => film === 'intro' && who === 'p55zav' && HIM3.r && HIM3.r.cur === 'Sit_Up' ? mallBusG : who === 'eyes' ? null : K.riders(() => mallBusG)(who, p, film),      // (his seat on the bus; the lens is measured against the street all the way, in the bus and out of it)
    films: { intro: {}, trance: from('trance'), roar: from('called'), endA: from('decide'), endB: from('decide'), endC: from('decide'), endD: from('decide') }
  };
}
