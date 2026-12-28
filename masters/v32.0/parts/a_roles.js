  /* ================================================================ THE NINE WHO WALK BEHIND HIM: THEIR ROLES (masters/v32.0/
     parts/a_roles.js; the plan's 5.3 and 7). Read before build(), so the models each role loads are in the head's `assets`
     when the engine and the build's checks read it. The people themselves are made in c_cast.js */
  /* EACH ROLE: its own body's key and takes (Meshy's own on its own rig), and who wears it until that body lands. A rig
     made at Meshy with no finger bones names its spine Spine, neck, Head (`meshy`): the head's damp reads them */
  /* (CP3.4, measured 14 Dec 2026 by tools/probes/e5c3arms.mjs CH=e5c4 RUN=lab: Jason's Listening_Gesture, bought with his
     stand and his talk, presses both forearms up to 10 cm into his loose shirt (3 cm more than his arms stand in it at
     rest), so he listens in his stand; Ryan's four standing takes stay within 2 cm of his rest. His sitting take sinks
     the hands 11 to 12 cm into the thighs, as it did on every body of the last chapter: the stool is framed above them) */
  /* (v35.0, 24 Dec 2026) EACH ONE'S FULL BODY IS THE SAME BODY WITH A FACE THAT MOVES: `<key>hf`, made from the file it takes the place of (masters/v32.0/people/heads.sh; R200: at rest the same person, not a point of
     the paint changed). Who wears it when: c_zzface.js */
  const ROLES = {
    /* (Ryan's sit: Meshy's own Sit_and_Doze_Off on his rig, 15 Dec 2026: Chair_Sit_Idle_M held a hand up at his belly on the
       stool, build 73's picture; a feverish man on a stool dozes) */
    /* (15 Dec 2026: THE REST TAKES. Meshy's relaxed stands, Relax_Stand and Relax_Open, held each hand where a slim body's hip
       is: on these bodies every forearm went into the hip under the shirt, seen from the side (ppl81, ppl82). Three stances
       were made by Meshy's text-to-motion and laid on the rigs, and read full size (ppl83): hands behind the back threw the
       uncle's and Desmond's arms out behind them like wings; arms folded sank the women's forearms into their bellies; hands
       in the pockets read as a man with his hands in his back pockets, from the front and the side. All seven rest so now;
       Relax_Stand stays in the files, the other three were taken out of them) */
    /* (R66, 16 Dec 2026: "why does every person have their arms behind their back, they all look like soldiers standing like
       that? Have some variations, some have arms behind their back, some are just standing normally ... throughout". Seven
       of nine stood in the same hands-in-back-pockets take. Now three keep it (Desmond, Uncle Benny, Mei Ling), five stand
       with their arms down (Ryan in his Idle_4, Auntie Lily and Auntie Rose in Idle_3, as Ravi and Mala always have), and
       Jason looks about him in his own Long_Breathe_and_Look_Around (the take he listens in, its arms within 2 cm of his own: people/RECORD.md). Each
       one's arms in its take read again against its own body before this went live (tools/probes/e5c3arms.mjs RUN=lab)) */
    ryan:    { key: 'p54ryan', full: 'p54ryanhf', rest: 'Idle_4', walk: 'Walking', talk: 'Stand_and_Chat', listen: 'Listening_Gesture', sit: 'Sit_and_Doze_Off', meshy: true,
               standin: { key: 'p52darren', full: 'p52darrenhf', rest: 'Idle', walk: 'Walking', talk: null, meshy: true,
                          why: "wears RYAN until his own body lands (p54ryan, the tracker's CP3.2): Darren of episode 5 chapter 2, a young man with a walk of his own" } },
    jason:   { key: 'p54jason', full: 'p54jasonhf', rest: 'Long_Breathe_and_Look_Around', walk: 'Walking', talk: 'Talk_with_Hands_Open', listen: 'Long_Breathe_and_Look_Around', meshy: true,
               standin: { key: 'p51marcus', full: 'p51marcush', rest: 'Idle', walk: 'Walking', talk: 'Talk_with_Hands_Open', meshy: true,
                          why: "wears JASON until his own body lands (p54jason, CP3.3): Marcus of episode 5 chapter 1" } },
    lily:    { key: 'p54lily', full: 'p53lilyhf', rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', meshy: true },
    desmond: { key: 'p54desmond', full: 'p53desmondhf', rest: 'Hands_Pockets', walk: 'Walking', talk: 'Talk_with_Hands_Open', meshy: true },
    /* (15 Dec 2026, CP3.5, his R56: the three made new, each Meshy's model once with Meshy's own takes on its own rig; their
       stand-ins (Mr Koh, Grace, Jun of other chapters) gone the day they landed. Each stand picked from four by how far the
       arms hang from the body, people/RECORD.md §8) */
    benny:   { key: 'p54benny', full: 'p54bennyhf', rest: 'Hands_Pockets', walk: 'Walking', talk: 'Talk_with_Hands_Open', meshy: true },
    rose:    { key: 'p54rose', full: 'p54rosehf', rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', meshy: true },
    meiling: { key: 'p54meiling', full: 'p54meilinghf', rest: 'Hands_Pockets', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', meshy: true },
    /* (R81/R86, 16 Dec 2026: Ravi's and Mala's NEAR bodies are this chapter's own copies of theirs, p54ravi and p54mala, each the
       same file with one take more, Running (the light jog behind him, the run in ending D: tools/rigmove.mjs), so episode 4
       chapter 4's files are not touched; their full and middle bodies are episode 4's, bound to these bones by name) */
    ravi:    { key: 'p54ravi', full: 'p4ravihf', mid: 'p4ravim', rest: 'Idle_3', walk: 'Walking', talk: 'Stand_and_Chat', slippers: 0x1e2533 },
    mala:    { key: 'p54mala', full: 'p4malahf', mid: 'p4malam', rest: 'Idle_3', walk: 'Walking', talk: 'Stand_and_Chat', slippers: 0x4a2f24 }
  };
  /* what the cast takes from episodes 4 and 5, declared (v17.4), each with where the player has met it (v25.5) */
  const CAST_REUSE = {
    p4ravihf: "Ravi of episode 4 chapter 4 (met there as Amma's son, and nowhere else by name), on this outing as himself: the family of his first case walk with the group, at the back of the line, with no lines. His full body, within 2.2 m (v26.5); his near body is this chapter's copy of his (p54ravi, his run added)", p4ravim: "Ravi's lighter body, far down the road",
    p4malahf: "Mala of episode 4 chapter 4 (met there as Amma's daughter, and nowhere else by name), on this outing as herself, beside her brother. Her full body, within 2.2 m (v26.5); her near body is this chapter's copy of hers (p54mala, her run added)", p4malam: "Mala's lighter body, far down the road"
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
