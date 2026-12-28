/* tools/filmcheck/films/ch2.js · EPISODE 1 CHAPTER 2, ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means, and what is taken for granted where a word is left out: films/README.md) */
(K) => {
  const from = (p) => ({ from: p });
  return {
    must: ['doors', 'stoop'],      // (what a whole run must have had before it to read)
    by: 'game',
    films: { intro: {}, endA: {}, endB: {}, endC: {}, endD: {} },
    doors: () => [['the bedroom door', K.door(door)]]
  };
}
