  /* ================================================================ THE NINE WHO WALK BEHIND HIM: THEIR ROLES (masters/v32.0/
     parts/a_roles.js; the plan's 5.3 and 7). Read before build(), so the models each role loads are in the head's `assets`
     when the engine and the build's checks read it. The people themselves are made in c_cast.js */
  /* EACH ROLE: its own body's key and takes (Meshy's own on its own rig), and who wears it until that body lands. A rig
     made at Meshy with no finger bones names its spine Spine, neck, Head (`meshy`): the head's damp reads them */
  /* (CP3.4, measured 14 Dec 2026 by tools/probes/e5c3arms.mjs CH=e5c4 RUN=lab: Jason's Listening_Gesture, bought with his
     stand and his talk, presses both forearms up to 10 cm into his loose shirt (3 cm more than his arms stand in it at
     rest), so he listens in his stand; Ryan's four standing takes stay within 2 cm of his rest. His sitting take sinks
     the hands 11 to 12 cm into the thighs, as it did on every body of the last chapter: the stool is framed above them) */
  const ROLES = {
    ryan:    { key: 'p54ryan', full: 'p54ryanh', rest: 'Idle_4', walk: 'Walking', talk: 'Stand_and_Chat', listen: 'Listening_Gesture', sit: 'Chair_Sit_Idle_M', meshy: true,
               standin: { key: 'p52darren', full: 'p52darrenh', rest: 'Idle', walk: 'Walking', talk: null, meshy: true,
                          why: "wears RYAN until his own body lands (p54ryan, the tracker's CP3.2): Darren of episode 5 chapter 2, a young man with a walk of his own" } },
    jason:   { key: 'p54jason', full: 'p54jasonh', rest: 'Long_Breathe_and_Look_Around', walk: 'Walking', talk: 'Talk_with_Hands_Open', listen: 'Long_Breathe_and_Look_Around', meshy: true,
               standin: { key: 'p51marcus', full: 'p51marcush', rest: 'Idle', walk: 'Walking', talk: 'Talk_with_Hands_Open', meshy: true,
                          why: "wears JASON until his own body lands (p54jason, CP3.3): Marcus of episode 5 chapter 1" } },
    lily:    { key: 'p53lily', full: 'p53lilyh', rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', meshy: true },
    desmond: { key: 'p53desmond', full: 'p53desmondh', rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Hands_Open', meshy: true },
    benny:   { key: 'p54benny', full: null, rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Hands_Open', meshy: true,
               standin: { key: 'p5koh', full: 'p5kohh', mid: 'p5kohm', rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Hands_Open',
                          why: "wears UNCLE BENNY until his own body lands (p54benny, CP3.5): Mr Koh of episode 4 chapter 5" } },
    rose:    { key: 'p54rose', full: null, rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', meshy: true,
               standin: { key: 'p51grace', full: 'p51graceh', rest: 'Idle', walk: 'Walking', talk: null, meshy: true,
                          why: "wears AUNTIE ROSE until her own body lands (p54rose, CP3.5): Grace of episode 5 chapter 1" } },
    meiling: { key: 'p54meiling', full: null, rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', meshy: true,
               standin: { key: 'p5jun', full: 'p5junh', mid: 'p5junm', rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open',
                          why: "wears MEI LING until her own body lands (p54meiling, CP3.5): Jun of episode 4 chapter 5" } },
    ravi:    { key: 'p4ravi', full: 'p4ravih', mid: 'p4ravim', rest: 'Idle_3', walk: 'Walking', talk: 'Stand_and_Chat' },
    mala:    { key: 'p4mala', full: 'p4malah', mid: 'p4malam', rest: 'Idle_3', walk: 'Walking', talk: 'Stand_and_Chat' }
  };
  /* what the cast takes from episodes 4 and 5, declared (v17.4), each with where the player has met it (v25.5) */
  const CAST_REUSE = {
    p4ravi: "Ravi of episode 4 chapter 4 (met there as Amma's son, and nowhere else by name), on this outing as himself: the family of his first case walk with the group, at the back of the line, with no lines",
    p4ravih: "Ravi's full body, within 2.2 m (v26.5)", p4ravim: "Ravi's lighter body, far down the road",
    p4mala: "Mala of episode 4 chapter 4 (met there as Amma's daughter, and nowhere else by name), on this outing as herself, beside her brother",
    p4malah: "Mala's full body, within 2.2 m (v26.5)", p4malam: "Mala's lighter body, far down the road"
  };
  const CAST_STANDINS = {};
  const castKeys = (R) => [R.key, R.full, R.mid].filter(Boolean);
  for (const n of Object.keys(ROLES)) { const R = ROLES[n];
    if (R.standin && !DATA.assets.includes(R.key)) { R.use = R.standin; for (const k of castKeys(R.standin)) { CAST_STANDINS[k] = R.standin.why; if (!DATA.assets.includes(k)) DATA.assets.push(k); } }
    else { R.use = R;
      /* (a body made for this chapter is in the head's list only once its file has landed: masters/v32.0/keys.py. A man
         whose remesh is not bought yet has ONE file, his full body with his takes, and no separate full skin to switch to) */
      if (R.full && /^p54/.test(R.full) && !DATA.assets.includes(R.full)) R.full = null;
      for (const k of castKeys(R)) if (!DATA.assets.includes(k) && (CAST_REUSE[k] || /^p53/.test(k))) DATA.assets.push(k); } }
  Object.assign(DATA.reuseInEpisode, CAST_REUSE, CAST_STANDINS);
  Object.assign(DATA.placeholders, CAST_STANDINS);
