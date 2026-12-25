/* tools/filmcheck/films/e3c4.js · EPISODE 3 CHAPTER 4, ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means, and what is taken for granted where a word is left out: films/README.md) */
(K) => {
  const from = (p) => ({ from: p });
  return {
    must: ['doors', 'walls', 'stoop'],      // (what a whole run must have had before it to read)
    by: 'game',
    films: { intro: {}, merit: from('yinDone'), runout: from('hanHold:done'), endA: from('decide'), endB: from('decide'), endC: from('decide'), endD: from('decide') },
    doors: () => H.doorLeaves.map(l => [l.s < 0 ? "the shop door's left leaf" : "the shop door's right leaf", K.door(l.hinge)])
  };
}
