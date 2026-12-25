/* tools/filmcheck/films/ch5.js · EPISODE 1 CHAPTER 5, ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means, and what is taken for granted where a word is left out: films/README.md) */
(K) => {
  const from = (p) => ({ from: p });
  return {
    by: 'game',
    films: { intro: {}, endA: {}, endB: {}, endC: {}, endD: {} },
    doors: () => [['his bedroom door', K.door(bedDoor)], ['the front door', K.door(doorMain)]]
  };
}
