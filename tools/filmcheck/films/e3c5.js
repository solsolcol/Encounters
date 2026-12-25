/* tools/filmcheck/films/e3c5.js · EPISODE 3 CHAPTER 5, ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means, and what is taken for granted where a word is left out: films/README.md) */
(K) => {
  const from = (p) => ({ from: p });
  return {
    must: ['walls', 'stoop'],      // (what a whole run must have had before it to read)
    by: 'game',
    films: { intro: {}, made: from('counter'), card: from('counter:yin,m.red,m.shy,m.little,give'), home: from('counter:yin,m.red,m.shy,m.little,give,card,vow'), red: { from: 'open1', hand: 'tap' }, shy: from('open2'), little: from('open3'), endA: from('decide'), endB: from('decide'), endC: from('decide'), endD: from('decide') },
    doors: () => SH.doorLeaves.map(l => [l.s < 0 ? "the shop door's left leaf" : "the shop door's right leaf", K.door(l.hinge)])
  };
}
