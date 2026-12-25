/* tools/filmcheck/films/e4c4.js · EPISODE 4 CHAPTER 4, ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means, and what is taken for granted where a word is left out: films/README.md) */
(K) => {
  const from = (p) => ({ from: p });
  return {
    must: ['doors', 'walls', 'stoop'],      // (what a whole run must have had before it to read)
    by: 'game',
    films: { intro: {}, trance: from('bless'), lost: from('bless'), endA: from('kept'), endB: from('kept'), endC: from('kept'), endD: from('kept') },
    doors: () => doorLeaves.map((d, i) => [['her front door', 'the master bedroom', 'bedroom 2', 'the bathroom', 'the store', 'bedroom 3'][i] || "a neighbour's door " + (i - 5), K.door(d.pivot)]),
    spirit: /^p4(oppress|appa|wander|large)/      // (what only Spirit Vision shows)
  };
}
