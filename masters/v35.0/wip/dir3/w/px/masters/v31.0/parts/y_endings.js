  /* ================================================================ THE FOUR ENDINGS: THEIR CLOCKS AND CUES (masters/v31.0/
     parts/y_endings.js: the plan's 8). Their pictures are c_yfilm.js's (stage.films.end). The registration that names scEndA
     to scEndD stays in z_tail.js. Each a whole story (v21.30), none past the next morning:
       A  "Tell the front desk. Get Desmond another room."  the counter, Pim's quiet change of room, 214, his window, dawn at
          the spirit house, the question on the way to the van
       B  "Get him another room. Then tell everyone to wear their amulets tonight."  the change; his message to the group and
          its replies; Auntie Lily at his door; the lobby at one in the morning, the Itipiso; dawn
       C  "Go back up and talk to it. Maybe it wants something."  up again; his words in the doorway; it comes harder; back
          into the lift; the lobby, Pim
       D  "Go back up and clear it. I pushed it back once already."  up again; into 508; the light on, an ordinary room; the
          lobby; the breakfast corner and the group's messages
     Then the engine's line under the card (zv53A to zv53D: the plan's 7) and the lesson card (DATA.core: the plan's 9).
     EVERY CLOCK is built by tl() from SECS (v5.15); every line a literal cue the warm scan can read (v10.2), none past the
     film's last track (v12.3). */
  /* A CHANT'S WORDS where captions go, the Pali as said over its meaning (v21.31), from the line's own start, each line of
     it at the second its breath begins in the take (CHANTS' third value, voices/chantcaps.py), else sharing the take by
     length; on wall time from the call, as the voice runs (the thirtieth seam) */
  function chantCaps(kit, name) {
    const C = CHANTS[name]; if (!C || !kit || !kit.captions) return;
    const L = SECS[name] || 2.5, n = C.reduce((a, c) => a + c[0].length, 0) || 1; let acc = 0;
    const at = C.map(c => { const a = Number.isFinite(c[2]) ? c[2] : L * acc / n; acc += c[0].length; return a; });
    kit.captions(C.map((c, i) => ({ at: at[i], end: i + 1 < C.length ? at[i + 1] : L + 0.4, text: c[0], sub: c[1] })));
  }
  const END53 = {
    A: (() => { const T = tl(0.6, [['zv53A1', 0.4], ['pm53A1', 0.4], ['pm53A2', 0.5], ['ds53A1', 0.3], ['zv53A2', 0.6], ['@r214'], [1.2], ['ds53A2', 0.4],
                                   ['zv53A3', 0.8], ['@window'], [1.0], ['zv53A4', 0.8], ['@dawn'], [2.4], ['ds53A4', 0.4], ['zv53A5', 0.3],
                                   ['ds53A5', 0.4], ['zv53A6', 0.6], ['@walk'], [2.4], ['@black']]); T.end = T.black + 1.6; return T; })(),
    /* (R29, Chad, 11 Dec 2026: "there is no need to have the itipiso chant here, just make the player do the whisper thing and
       blow the golden effect on those devotees, and they say thank you before continuing with the rest of the cutscene.
       Retime it properly with these changes": the Itipiso's 17 s go; his whisper over the two on the sofa (3.4 s), his gold
       breath over them (1.3 s), Lily's thanks and Desmond's, then dawn as before) */
    /* (R47, Chad, 12 Dec 2026: "Option b cutscene, why does it start with the hotel receptionist but no one says anything? There
       should be a voiceline right?": B opened on Pim at the counter for 2.4 s in silence; the plan gave B the room change's own
       two lines, A's (zv53A1 "Sorry, miss. Room five oh eight. Can we change his room?", pm53A1 "Two one four. Second
       floor.": their registry rows say "also B's"), never cued. Said here, the card put down on hers) */
    B: (() => { const T = tl(0.6, [['@change'], [0.4], ['zv53A1', 0.4], ['pm53A1', 0.6], ['@phone'], [4.4], ['ly53B1', 0.5], ['vn53B1', 0.6], ['ly53B2', 0.6], ['@lobby'], [1.0], ['pm53B1', 0.8],
                                   ['@whisper'], [3.4], ['@blow'], [2.0], ['ly53B4', 0.35], ['ds53B1', 0.9], ['@dawn'], [1.6], ['ly53B3', 0.8], ['zv53B2', 0.8], ['@black']]); T.end = T.black + 1.6; return T; })(),
    /* (R45, Chad, 12 Dec 2026: "show him walking out of the kift with camera bobbing naturally etc, different panning shots
       around in the room, dramatic camera shots and movements": the fifth floor's doors opening (1.7 s), his walk out and
       down the corridor (2.3 s, then its last stretch, 2.9 s, slowing at 508's open door), so C is 4.2 s longer than it was
       and D 6.0 s: the walk the ride up used to cut over) */
    /* (R53, R55: C directed again, one take from the car to the blow; the room's creak, whisper and wail; "Okay... okay. I'm
       going."; thrown out against the wall, down it to the floor, his groan, the door slammed on him; the lobby; his thoughts
       to the end, R52's rule for an ending: what he understood) */
    C: (() => { const T = tl(0.6, [['ds53C1', 0.3], ['zv53C1', 0.6], ['@up'], [1.7], ['@out'], [7.7], ['@near'], [4.2], ['@door'], [0.9], ['zv53C2', 0.8], ['@creak'], [1.8], ['@wail'], [0.9], ['zv53C5', 0.2], ['@hit'], [0.45], ['@wall'], [1.1], ['@sit'], [0.5], ['@groan'], [2.7], ['@slam'], [2.4],
                                   ['@lobby'], [0.8], ['pm53C1', 0.4], ['zv53C3', 0.7], ['@after'], [0.8], ['zv53C6', 0.7], ['zv53C4', 0.7], ['zv53C7', 1.4], ['@black']]); T.end = T.black + 1.6; return T; })(),
    /* (R36, Chad, 11 Dec 2026: "Option 4 cutscene is also horribly done. And i don't understand the point of it. Why end with the
       auntie asking to bless her office? It makes no sense when it should be a bad ending instead." Made again as the bad
       ending it is: he goes into its room to clear it, it seems to give way, he says so, and it strikes him from behind and
       throws him out into the corridor's wall; the lobby, shaking, Desmond's room changed all the same; a pale morning) */
    /* (R52 to R54: D directed again: after "It's quiet." its television on by itself; his shout, "Where are you!"; the
       whisper behind him; the strike; the fall, down the wall and over onto the tiles; the lobby; the morning, his answer to
       Desmond; his thoughts over the hotel to the end: what he learnt) */
    D: (() => { const T = tl(0.6, [['ds53D1', 0.3], ['zv53D1', 0.6], ['@up'], [1.7], ['@out'], [8.05], ['@near'], [2.1], ['@room'], [3.4], ['@still'], [2.0], ['@lit'], [1.4], ['zv53D2', 0.6],
                                   ['@tv'], [2.3], ['@tvoff'], [1.0], ['zv53D9', 1.2], ['@whisp'], [1.5], ['@strike'], [0.55], ['@thrown'], [0.45], ['@wall'], [1.25], ['@floor'], [3.4], ['@slam'], [2.6],
                                   ['@lobby'], [0.6], ['ds53D4', 0.3], ['zv53D4', 0.6], ['pm53D1', 0.9],
                                   ['@morning'], [1.6], ['ds53D5', 0.5], ['zv53D5', 0.9], ['@street'], [0.5], ['zv53D6', 0.7], ['zv53D3', 0.7], ['zv53D7', 0.8], ['zv53D8', 1.4], ['@black']]); T.end = T.black + 1.6; return T; })()
  };
  function endBegin(k, api, s) { const F = api.stage.films.end(k, END53[k]); F.begin(api, s); return F; }
  /* (R46, Chad, 12 Dec 2026: "Room should be dark and lights flickering with flickering sound") THE ROOM'S FLICKERS, one list
     for the picture (c_yfilm.js flickOn: lit in these windows a few frames at a time, [a, b, p] lit p of the time) and for the
     sound (its buzz as each begins): C, the bedside lamp stuttering as the room answers him, from 1.2 s into his line until
     it comes at him; D, the ceiling tube stuttering on by itself after the room falls still, then holding, dipping, until it
     dies as it strikes */
  function flickWins(E, T) {
    if (E === 'C') { const a = T.zv53C2 + 1.2, z = T.hit - 0.3;
      return [[0, 0.35], [0.85, 1.15], [1.7, 2.35], [3.05, 3.3], [3.8, 4.55], [5.0, 5.35]].map(([x, y]) => [a + x, Math.min(a + y, z)]).filter(([x, y]) => y > x); }
    if (E === 'D') { const a = T.lit;
      return [[a + 0.05, a + 0.6], [a + 0.85, a + 1.05], [a + 1.3, T.tv - 0.08, 0.5]]; }
    return [];
  }
  /* every ending's run (its world, its picture's clock, its fades, the chant's words in B): the four scenes below call it,
     each with its own lines and sounds as LITERAL cues in its own source, which is what the engine reads to warm a scene's
     sounds before the decision (v10.2) */
  function endRun(k, c, s, api) {
      const { tr, step, sfx, sfxFade, fade, rawK } = api, T = END53[k]; let F = null;
      step(0, () => { F = endBegin(k, api, s); });
      tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
      fade(0, 0.6, 1, 0);
      fade(T.black, T.end - 0.2, 0, 1);
      step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); if (F) F.end(); });
      c.keepFade = true; c.endFade = 1;
  }
  function scEndA(c, s, api) {
    const { sfx, sfxFade } = api, T = END53.A, fadeOut = sfxFade;
    endRun('A', c, s, api);
    sfx(0.1, 'u53blobby', 0.35);                                             // the lobby after midnight
    sfx(0.3, 'u53mendA', 0.8);                                               // M5: relief, by dawn (R58: the music up where it is heard, about -19 dBFS on a phone with nobody speaking: tools/probes/mixrender.mjs)
    sfx(T.zv53A1 - 0.7, 'u53bell', 0.5);                                     // the desk bell
    sfx(T.zv53A1, 'zv53A1', 1);                                              // "Sorry, miss. Room five oh eight. Can we change his room?"
    sfx(T.pm53A1, 'pm53A1', 1);                                              // "Two one four. Second floor."
    sfx(T.pm53A2, 'pm53A2', 1);                                              // "Five oh eight I close tonight. ..."
    sfx(T.ds53A1 - 0.4, 'u53cardput', 0.5);                                  // the new key card on the counter (R20)
    sfx(T.ds53A1, 'ds53A1', 1);                                              // "Brother, you're not going back up there, right?"
    sfx(T.zv53A2, 'zv53A2', 1);                                              // "No. No need."
    sfx(T.r214 - 0.2, 'u53latch', 1);                                        // room 214's door
    fadeOut(T.r214, T.r214 + 1.2, 'u53blobby');
    sfx(T.r214 + 0.3, 'u53broom', 0.35);
    sfx(T.ds53A2, 'ds53A2', 1);                                              // "Thank you, brother. Really."
    sfx(T.zv53A3, 'zv53A3', 1);                                              // "Go and sleep. Van is at six thirty."
    sfx(T.window + 0.5, 'u53gecko', 0.35);                                   // the gecko outside his window
    sfx(T.zv53A4, 'zv53A4', 1);                                              // "There was no reason to challenge whatever was in there. ..."
    fadeOut(T.dawn - 0.6, T.dawn + 0.8, 'u53broom');
    sfx(T.dawn - 0.4, 'u53bdawn', 0.4);                                      // dawn: mynahs, a broom, the van idling
    sfx(T.dawn + 0.6, 'u53mynah', 0.4);
    sfx(T.dawn + 2.0, 'u53tbell', 0.35);                                     // a temple bell far off
    sfx(T.ds53A4, 'ds53A4', 1);                                              // "Brother. Last night. The chanting. That was you?"
    sfx(T.zv53A5, 'zv53A5', 1);                                              // "Not really."
    sfx(T.ds53A5, 'ds53A5', 1);                                              // "Then who?"
    sfx(T.zv53A6, 'zv53A6', 1);                                              // "Some things stay between me and my teacher."
    sfx(T.walk + 0.6, 'u53horn', 0.5);                                       // the van, waiting
    fadeOut(T.black - 0.8, T.end - 0.1, 'u53mendA');
    fadeOut(T.black, T.end - 0.1, 'u53bdawn');
  }
  function scEndB(c, s, api) {
    const { sfx, sfxFade } = api, T = END53.B, fadeOut = sfxFade;
    endRun('B', c, s, api);
    sfx(0.1, 'u53blobby', 0.35);                                             // the lobby: his room changed
    sfx(0.3, 'u53mendB', 1);                                                 // M6: tender, tired (R58: the music up where it is heard, about -19 dBFS on a phone with nobody speaking: tools/probes/mixrender.mjs)
    sfx(T.zv53A1, 'zv53A1', 1);                                              // "Sorry, miss. Room five oh eight. Can we change his room?" (R47)
    sfx(T.pm53A1, 'pm53A1', 1);                                              // "Two one four. Second floor."
    sfx(T.pm53A1 + 1.3, 'u53cardput', 0.5);                                 // the new room's key card (R20), as she says it
    fadeOut(T.phone - 0.5, T.phone + 0.8, 'u53blobby');
    sfx(T.phone - 0.3, 'u53broom', 0.3);                                     // his new room
    sfx(T.phone + 0.25, 'u53tap', 0.55);                                     // his message to the group (R31: his phone's own keyboard)
    sfx(T.ly53B1 - 0.6, 'u53ping', 0.45);                                    // the replies come in
    sfx(T.ly53B1, 'ly53B1', 1);                                              // "Brother ah, what happened? ..."
    sfx(T.vn53B1 - 0.5, 'u53ping', 0.45);
    sfx(T.vn53B1, 'vn53B1', 1);                                              // "My amulet I leave in Singapore leh. How?"
    sfx(T.ly53B2 - 0.45, 'u53latch', 0.9);                                   // Auntie Lily at his door (his door heard opening as the picture cuts to her)
    sfx(T.ly53B2, 'ly53B2', 1);                                              // "Brother, sorry. Can I sit with you downstairs? ..."
    fadeOut(T.lobby - 0.5, T.lobby + 0.8, 'u53broom');
    sfx(T.lobby - 0.3, 'u53blobby', 0.3);                                    // the lobby at one in the morning
    sfx(T.pm53B1, 'pm53B1', 1);                                              // "I make Milo for the aunties."
    /* (R29) his whisper (the chant through him, as in the door film: soft, never captioned) over the two on the sofa, his gold
       breath over them and a warm bell as it settles; their thanks */
    sfx(T.whisper, 'u53chant', 1);
    sfxFade(T.blow - 0.2, T.blow + 0.5, 'u53chant');
    sfx(T.blow, 'u53blow', 0.8);                                             // over Desmond
    sfx(T.blow + 0.7, 'u53blow', 0.72);                                      // over Lily
    sfx(T.blow + 1.4, 'u53amulet', 0.5);
    sfx(T.ly53B4, 'ly53B4', 1);                                              // "Thank you, brother."
    sfx(T.ds53B1, 'ds53B1', 1);                                              // "Thanks ah, brother. Feel better already."
    fadeOut(T.dawn - 0.6, T.dawn + 1.0, 'u53blobby');
    sfx(T.dawn - 0.4, 'u53bdawn', 0.4);                                      // dawn
    sfx(T.dawn + 0.8, 'u53mynah', 0.4);
    sfx(T.ly53B3, 'ly53B3', 1);                                              // "Next time you tell us earlier, okay? Then everybody bring."
    sfx(T.zv53B2, 'zv53B2', 1);                                              // "Protection is not about going looking for encounters; ..."
    fadeOut(T.black - 0.8, T.end - 0.1, 'u53mendB');
    fadeOut(T.black, T.end - 0.1, 'u53bdawn');
  }
  function scEndC(c, s, api) {
    const { sfx, sfxFade, fade } = api, T = END53.C, fadeOut = sfxFade;
    endRun('C', c, s, api);
    sfx(0.1, 'u53blobby', 0.3);                                              // the lobby
    sfx(0.3, 'u53mendC', 1);                                                 // M7: cold, shaken (R55: lengthened from its own body) (R58: the music up where it is heard, about -19 dBFS on a phone with nobody speaking: tools/probes/mixrender.mjs)
    sfx(T.ds53C1, 'ds53C1', 1);                                              // "Brother, you're going back?"
    sfx(T.zv53C1, 'zv53C1', 1);                                              // "Wait for me here."
    sfx(T.up - 0.2, 'u53lshut', 0.5);                                        // up again
    fadeOut(T.up, T.up + 1.0, 'u53blobby');
    /* (R45) the fifth floor: the car's ding and its doors opening on the corridor; (R55) his steps out, slower; the tube he
       stops under, failing; 508's door, left ajar, pushed wide */
    sfx(T.up + 0.1, 'u53ding', 0.45);                                        // the fifth floor
    sfx(T.up + 0.3, 'u53lopen', 0.45);
    sfx(T.up + 0.5, 'u53bhall', 0.35);
    sfx(T.out, 'u53step', 0.45);                                             // his steps
    sfx(T.out + 4.0, 'u53step', 0.45);                                       // (R59) on down the corridor at a brisk walk
    sfx(T.out + 8.0, 'u53step', 0.45);
    sfxFade(T.near + 1.0, T.near + 1.3, 'u53step');                          // he stops under the failing tube
    sfx(T.near + 2.1, 'u53step', 0.4);                                       // and on to 508's open door
    sfx(T.near + 0.6, 'u53tube', 0.34);                                      // the tube by 508 he stops under, failing
    sfx(T.near + 1.6, 'u53tube', 0.26);
    sfx(T.door - 0.3, 'u53latch', 0.4);                                      // 508's door pushed wide
    /* (R53) inside: the room's own dread under everything, held */
    sfx(T.door - 0.2, 'u53dread', 1);                                        // (R58: raised with the music, 8 dB under it as build 33 had it)
    sfx(T.door + 9.6, 'u53dread', 1);
    sfx(T.zv53C2, 'zv53C2', 1);                                              // "Whoever is in here. We didn't come to disturb you. ..."
    /* (R53) the room answers him: the nearer bed creaks as if someone sat down on it; his heart; a woman's whisper; the
       lamp's stutter with its buzz (R46); the whisper turning to its wail */
    sfx(T.creak, 'u53creak', 0.8);
    sfx(T.creak + 0.4, 'u53heart', 0.5);
    sfx(T.creak + 0.7, 'u53whisp', 0.85);
    for (const w of flickWins('C', T)) sfx(w[0], 'u53tube', 0.6);
    sfx(T.wail, 'u53wail', 0.55);
    sfx(T.zv53C5, 'zv53C5', 1);                                              // (R55) "Okay... okay. I'm going."
    /* and it strikes all the same: his sight forced open on it coming from the window */
    sfx(T.hit - 0.3, 'u53vison', 0.7);
    sfx(T.hit - 0.25, 'u53wail', 0.9);
    sfx(T.hit + 0.75, 'u53visoff', 0.5);
    sfx(T.hit - 0.2, 'u53rush', 0.85);                                       // it comes harder
    sfx(T.hit, 'u53roar', 0.7);
    sfx(T.hit + 0.15, 'u53hit', 0.85);
    sfx(T.hit + 0.15, 'zv53g7', 1);                                          // (R55) his cry of pain as it strikes
    fadeOut(T.hit, T.hit + 0.6, 'u53dread');
    sfx(T.wall - 0.68, 'u53slide', 0.8);                                     // against the wall and down it (its hit on the wall)
    sfx(T.wall - 0.02, 'u53thud', 0.95);                                     // into the corridor's wall
    sfx(T.wall + 0.1, 'u53ring', 0.6);                                       // his ears ringing
    sfx(T.groan, 'zv53g8', 1);                                               // (R55) his groan on the floor, with pain
    sfx(T.slam + 0.3, 'u53slam', 0.95);                                      // 508's door slams shut on him by itself
    fadeOut(T.slam, T.slam + 1.4, 'u53roar');
    sfx(T.slam + 1.0, 'u53breath', 0.6);
    fadeOut(T.lobby - 0.8, T.lobby, 'u53bhall');
    sfx(T.lobby, 'u53blobby', 0.3);                                          // the lobby, later
    sfx(T.pm53C1, 'pm53C1', 1);                                              // "Your room also want to change?"
    sfx(T.zv53C3, 'zv53C3', 1);                                              // "No. I'm okay."
    sfx(T.zv53C6, 'zv53C6', 1);                                              // (R55) "The way a person died can leave behind anger, ..."
    sfx(T.zv53C4, 'zv53C4', 1);                                              // "Some presences may be hostile. ..."
    sfx(T.zv53C7, 'zv53C7', 1);                                              // (R55) "I should have just walked away."
    sfx(T.zv53C4 + 0.9, 'u53motor', 0.3);                                    // (R53) the lift going back up by itself, its motor in the shaft
    /* (R55) the wall's white as he hits it; his eyes closing on the floor, opening on the lobby */
    fade(T.wall, T.wall + 0.03, 0, 0.5, '#ffffff');                          // (v35.0: seen from outside: a blow, not a veil)
    fade(T.wall + 0.03, T.wall + 0.13, 0.5, 0, '#ffffff');
    /* (v35.0: a man's lids, no more: they had been a second and a half of black in the middle of the film) */
    fade(T.lobby - 0.62, T.lobby - 0.12, 0, 1);
    fade(T.lobby - 0.02, T.lobby + 0.03, 1, 0);
    fadeOut(T.black - 0.8, T.end - 0.1, 'u53mendC');
    fadeOut(T.black, T.end - 0.1, 'u53blobby');
  }
  function scEndD(c, s, api) {
    const { sfx, sfxFade, fade } = api, T = END53.D, fadeOut = sfxFade;
    endRun('D', c, s, api);
    sfx(0.1, 'u53blobby', 0.3);                                              // the lobby
    sfx(0.3, 'u53mendD', 1);                                                 // M8 (R36): resolve, a false calm, the blow, a hollow morning (R52: lengthened from its own body) (R58: the music up where it is heard, about -19 dBFS on a phone with nobody speaking: tools/probes/mixrender.mjs)
    sfx(T.ds53D1, 'ds53D1', 1);                                              // "Brother, please, don't..."
    sfx(T.zv53D1, 'zv53D1', 1);                                              // "Wait here. I'll be quick."
    sfx(T.up - 0.2, 'u53lshut', 0.5);                                        // up again
    fadeOut(T.up, T.up + 1.0, 'u53blobby');
    /* (R45) the fifth floor: the car's ding and its doors; his steps out and down the corridor, a tube by 508 failing; 508's
       door pushed wide; (R46) the switch by its door, clicked, and nothing: the room stays dark */
    sfx(T.up + 0.1, 'u53ding', 0.45);
    sfx(T.up + 0.3, 'u53lopen', 0.45);
    sfx(T.up + 0.5, 'u53bhall', 0.35);
    sfx(T.out, 'u53step', 0.55);                                             // his steps
    sfx(T.out + 4.0, 'u53step', 0.55);                                       // (R60) on down the corridor
    sfx(T.out + 8.0, 'u53step', 0.55);
    sfx(T.near + 0.3, 'u53tube', 0.3);                                       // a tube by 508 failing
    sfx(T.room - 0.3, 'u53latch', 0.9);                                      // into 508
    sfx(T.room + 0.15, 'u53flick', 0.4);                                     // the switch: nothing
    /* (R36: into its room to clear it: it presses, the chant through him, he blows and steps in, blows and steps in, and the
       curtains fall still) */
    sfx(T.room + 0.4, 'u53rush', 0.8);                                       // it comes
    sfx(T.room + 0.5, 'u53roar', 0.6);
    sfx(T.room + 0.8, 'u53chant', 0.5);                                      // the chant through him again
    sfx(T.room + 1.5, 'u53blow', 0.85);                                      // blow, a step
    sfx(T.room + 1.8, 'u53push', 0.6);
    sfx(T.room + 2.5, 'u53blow', 0.85);                                      // and again
    fadeOut(T.still - 0.8, T.still + 0.2, 'u53roar');
    fadeOut(T.still - 0.6, T.still + 0.2, 'u53chant');
    sfx(T.still, 'u53breath', 0.6);                                          // still; his breath
    /* (R53) the room's own dread from the moment it falls still, under all of it (no ordinary room's rattle now) */
    sfx(T.still + 0.2, 'u53dread', 1);                                       // (R58: raised with the music, 8 dB under it as build 33 had it)
    sfx(T.still + 9.8, 'u53dread', 1);
    for (const w of flickWins('D', T)) sfx(w[0], 'u53tube', 0.32);           // (R46) its ceiling tube stuttering on by itself, buzzing
    sfx(T.zv53D2, 'zv53D2', 1);                                              // "It's quiet." (his pride)
    /* (R53) its television on by itself: its click and the static's hiss, and the click as it dies; a sting; his heart */
    sfx(T.tv - 0.03, 'u53static', 0.85);
    sfx(T.tv + 0.08, 'u53ssee', 0.45);
    sfx(T.tv + 0.5, 'u53heart', 0.55);
    /* (R54) his shout into the dark; (R53) a woman's whisper close behind him; its wail from the window behind him */
    sfx(T.zv53D9, 'zv53D9', 1);                                              // "Where are you!"
    sfx(T.whisp, 'u53whisp', 1);
    sfx(T.strike - 0.4, 'u53wail', 0.45);
    /* (R36, Chad, "it should be a bad ending instead": it strikes: the light dies, his sight is forced open on it coming at
       him from the window, it throws him out of the room into the corridor's wall; on the floor, his ears ringing, 508's
       door slams shut by itself) */
    sfx(T.strike - 0.1, 'u53flick', 0.55);                                   // the light dies
    fadeOut(T.strike - 0.2, T.strike + 0.4, 'u53dread');
    sfx(T.strike, 'u53vison', 0.75);                                         // his sight forced open on it
    sfx(T.strike + 0.05, 'u53wail', 0.95);                                   // its wail, close
    sfx(T.strike + 0.1, 'u53rush', 0.9);
    sfx(T.strike + 0.15, 'u53roar', 0.75);
    sfx(T.thrown, 'u53hit', 0.95);                                           // it hits him
    sfx(T.thrown + 0.02, 'zv53g6', 1);                                       // (R52) his cry of pain as it throws him
    sfx(T.wall - 0.68, 'u53slide', 0.9);                                     // against the wall and down it (its hit on the wall)
    sfx(T.wall - 0.02, 'u53thud', 1);                                        // into the corridor's far wall
    sfx(T.thrown + 0.6, 'u53visoff', 0.55);
    sfx(T.wall + 0.08, 'u53ring', 0.8);                                      // his ears ringing
    sfx(T.floor + 0.38, 'u53thud', 0.5);                                     // his head on the tiles
    sfx(T.floor + 0.6, 'zv53g5', 1);                                         // (R44, R52) his groan on the floor, with pain
    fadeOut(T.thrown + 0.6, T.slam + 1.2, 'u53roar');
    sfx(T.slam + 0.3, 'u53slam', 0.95);                                      // 508 slams shut by itself
    sfx(T.slam + 0.6, 'u53tube', 0.45);                                      // the corridor's tubes flickering out
    sfx(T.slam + 1.1, 'u53breath', 0.55);
    fadeOut(T.lobby - 0.8, T.lobby, 'u53bhall');
    sfx(T.lobby - 0.3, 'u53ding', 0.9);                                      // the lobby, later
    sfx(T.lobby, 'u53lopen', 0.7);
    sfx(T.lobby + 0.3, 'u53blobby', 0.3);
    sfx(T.ds53D4, 'ds53D4', 1);                                              // "Brother? What happened up there? You're shaking."
    sfx(T.zv53D4, 'zv53D4', 1);                                              // "It threw me out. Straight into the wall."
    sfx(T.pm53D1, 'pm53D1', 1);                                              // "Five oh eight I lock already. Your friend, I give two one four."
    fadeOut(T.morning - 0.6, T.morning + 1.0, 'u53blobby');
    sfx(T.morning - 0.4, 'u53bdawn', 0.4);                                   // the street at dawn, the van waiting
    sfx(T.morning + 0.6, 'u53mynah', 0.35);
    sfx(T.ds53D5, 'ds53D5', 1);                                              // "Brother, you sure you can go today? You look very pale."
    sfx(T.zv53D5, 'zv53D5', 1);                                              // (R52) "I'm okay. Let's go."
    sfx(T.zv53D6, 'zv53D6', 1);                                              // (R52) "There was no reason to challenge whatever was in there."
    sfx(T.zv53D3, 'zv53D3', 1);                                              // "Cultivation is not about proving how powerful you are."
    sfx(T.zv53D7, 'zv53D7', 1);                                              // (R52) "It is about developing the wisdom and the control ..."
    sfx(T.zv53D8, 'zv53D8', 1);                                              // (R52) "Last night, I learnt that the hard way."
    /* (R52) the wall's white as he hits it; his eyes closing and opening on the floor; closing for the lobby */
    fade(T.wall, T.wall + 0.03, 0, 0.6, '#ffffff');                          // (v35.0: as in C)
    fade(T.wall + 0.03, T.wall + 0.13, 0.6, 0, '#ffffff');
    fade(T.floor + 1.3, T.floor + 1.55, 0, 0.85);
    fade(T.floor + 1.55, T.floor + 1.95, 0.85, 0);
    fade(T.floor + 2.75, T.floor + 3.0, 0, 0.9);
    fade(T.floor + 3.0, T.floor + 3.4, 0.9, 0);
    fade(T.lobby - 0.62, T.lobby - 0.12, 0, 1);                              // (v35.0: his lids, as in C)
    fade(T.lobby - 0.02, T.lobby + 0.03, 1, 0);
    fadeOut(T.black - 0.8, T.end - 0.1, 'u53mendD');
    fadeOut(T.black, T.end - 0.1, 'u53bdawn');
  }

