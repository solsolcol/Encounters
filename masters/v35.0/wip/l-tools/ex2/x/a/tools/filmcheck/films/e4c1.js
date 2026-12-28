/* tools/filmcheck/films/e4c1.js · EPISODE 4 CHAPTER 1, ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means, and what is taken for granted where a word is left out: films/README.md) */
(K) => {
  const from = (p) => ({ from: p });
  return {
    must: ['walls', 'stoop'],      // (what a whole run must have had before it to read)
    by: 'game',
    films: { intro: {}, storm: from('storm'), endA: from('decide'), endB: from('decide'), endC: from('decide'), endD: from('decide') },
    /* (Pong at the wheel of his pickup, and he beside him: measured in the car, whatever the car does) */
    rides: K.riders(() => yard.pickup)
  };
}
