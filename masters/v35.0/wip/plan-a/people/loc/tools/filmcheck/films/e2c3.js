/* tools/filmcheck/films/e2c3.js · EPISODE 2 CHAPTER 3, ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means, and what is taken for granted where a word is left out: films/README.md) */
(K) => {
  const from = (p) => ({ from: p });
  return {
    must: ['stoop'],      // (what a whole run must have had before it to read)
    by: 'game',
    films: { intro: {}, endA: from('decide'), endB: from('decide'), endC: from('decide'), endD: from('decide') },
    rides: K.riders(() => truck)      // (the tonner to the exercise)
  };
}
