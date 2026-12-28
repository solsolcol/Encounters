/* tools/filmcheck/films/e4c5.js · EPISODE 4 CHAPTER 5, ITS TABLE FOR THE MOTION CHECK (25 Dec 2026, v35.0: before its own upgrade; what each word means: films/README.md) */
(K) => {
  const from = (p) => ({ from: p });
  return {
    must: ['doors', 'walls', 'stoop'],      // (what a whole run must have had before it to read)
    by: 'game',
    films: { intro: {}, devotee: from('walk'), prepare: from('hunt'), together: from('fight'), bagtied: from('fight'), collector: from('table'), endA: from('ask'), endB: from('ask'), endC: from('ask'), endD: from('ask') },
    people: () => K.everyone(cast, people),
    solids: () => window.__play.real(solids),
    solidOn: (s) => { const b = S && S.blockers && S.blockers[solids.indexOf(s)]; return NAV5.shut.has(s) || (!NAV5.open.has(s) && !!b && !b.isEmpty()); },      // (a gate, a door or the lift the chapter or its film has open is no wall)
    doors: () => [["Mr Koh's gate", K.door(gateHinge)], ["Mr Koh's front door", K.door(doorHinge)]],
    floor: (P) => P.group.position.y,
    seen: true, crowd: 0.4, seated: 'posture', near: 15,
    moves: /mage_soell|Hit_Reaction|Electrocution|Block|Dying|Knock/i,      // (a spell's lunge and a blow taken are no way of standing)
    spirit: /^p5prai/,      // (the nine)
    pace: () => ({ all: 1.7 }),
    /* his own eyes: everything but the crane over the estate, the fight seen from behind him, and the staff's rising with it */
    own: (n) => ({ intro: [[OP5.estate, OP5.end]], prepare: [[0, PR5.leave]], together: null, bagtied: [[BT5.eyes, BT5.end]] })[n] ?? (n === 'together' ? null : true)
  };
}
