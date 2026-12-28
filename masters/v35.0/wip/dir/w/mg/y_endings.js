  /* ================================================================ THE FOUR ENDINGS: THEIR CLOCKS AND CUES (masters/v32.0/
     parts/y_endings.js: the plan's 11). Their pictures are c_yfilm.js's (stage.films.end). The registration that names scEndA
     to scEndD stays in z_tail.js. Each a whole story (v21.30), none past the next day; in all four they get out, Ryan is
     ill by morning, and he is bathed with holy water and sent to a doctor:
       A  "Don't look. Just walk."                        a word to the boy, and everyone leaves; the walk out; the village;
          the morning at his door, the bowl, the balcony and the water; "I don't know. I didn't look."; the case's last lines
       B  "Stop everyone. Chant over him right here."     he brings Ryan back, and looks up to find the other eight under the
          tree looking up; out fast; Auntie Rose ill too; "I should have got all of you out first."
       C  "Ask him what he sees."                          every word makes them look harder, him too: six tenths of a second;
          two who saw nothing can describe it by the village; a longer bath; "I should not have asked."
       D  "Torches up. Show them it's nothing."            ten beams; "It's not sitting anymore."; they run; four with a fever
          by morning; "I was the one who told ten people to point their lights at it."
     Then the engine's line under the card (zv54A to zv54D: the plan's 10) and the lesson card (DATA.core: the plan's 12).
     EVERY CLOCK is built by tl() from SECS (v5.15): each line in the plan's order, a named moment (@walk, @village, @morning,
     @altar, @balcony, @later, @black) where the place changes. Until a take lands, each line is SHOWN as a caption on its
     provisional length (capAt); once voiced, its literal cue takes the caption's place (v10.2), none past the film's last
     track (v12.3). THE M1 SKELETON: the lines and the places; the music, the sounds and the direction are M7's and M8's */
  /* a line shown where captions go, on its own length (a step: a seek, a skip and a slow phone land on the same words) */
  function capAt(api, t, name) {
    const L = LINES[name]; if (!L) { console.warn('e5c4: no line ' + name); return; }
    api.step(t, () => { const K = api.kit; if (K && K.captions) K.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.3, text: L[2], sub: WHO[L[0]] || '' }]); });
  }
  const END54 = {
    /* (A: he walks back to Ryan (@go, the 4.3 s walk and a breath), says it to his face, and the film WAITS at @hold while
       the player walks him out: c_yfilm.js picEndA) */
    A: (() => { const T = tl(0.8, [['zv54A1', 0.5], ['ry54A1', 0.3], ['@go'], [4.5], ['zv54A2', 0.5], ['@hold'], [0.3], ['ds54A1', 0.8], ['js54A1', 0.3], ['zv54A3', 0.8],
                                   ['@walk'], [1.0], ['zv54A4', 3.0], ['@village'], [0.8], ['ly54A1', 0.3], ['ry54A2', 0.5], ['zv54A5', 1.2],
                                   ['@morning'], [1.6], ['zv54A6', 0.8], ['ly54A2', 0.4], ['zv54A7', 0.3], ['ry54A3', 0.3], ['zv54A8', 1.0],
                                   ['@altar'], [1.4], ['zv54A9', 2.2], ['@balcony'], [3.0], ['ry54A4', 0.5], ['zv54A10', 0.6], ['ry54A5', 0.4], ['zv54A11', 0.7],
                                   ['ry54A6', 0.5], ['zv54A12', 1.4], ['@later'], [1.2], ['ry54A7', 0.3], ['ly54A3', 1.0], ['zv54A13', 0.9], ['zv54A14', 1.0], ['@black']]);
                /* (28 Dec 2026, a stranger of nine pictures of it: "people standing": "Just walk" is what this ending is called. They set off as Desmond says "Come, come." (`sets`), he and the boy two seconds after them (`walk`); the light of the road from the picture's own cut (`light`); every word where it was) */
                T.sets = T.ds54A1 + 0.15; T.walk = T.ds54A1 + 2.3; T.light = T.ds54A1 - 0.12;
                T.end = T.black + 1.8; return T; })(),
    /* (B: he goes round Ryan (@go), the chant (@chant), the breath (@blow), the ring of the others round them (@ring):
       c_yfilm.js picEndB) */
    B: (() => { const T = tl(0.8, [['zv54B1', 0.4], ['@go'], [4.8], ['@chant'], [2.4], ['@blow'], [1.0], ['ry54B1', 0.5], ['zv54B2', 0.8], ['@ring'], [1.4], ['rs54B1', 0.3], ['ml54B1', 0.2], ['js54B1', 0.5], ['zv54B3', 0.6], ['zv54B4', 0.8],
                                   ['@walk'], [3.6], ['@village'], [0.8], ['rs54B2', 0.4], ['bn54B1', 0.4], ['zv54B5', 1.2],
                                   ['@morning'], [1.6], ['ly54B1', 0.3], ['rs54B3', 0.4], ['zv54B6', 1.0], ['@altar'], [3.4],
                                   ['@balcony'], [1.6], ['ly54B2', 0.5], ['zv54B7', 0.8], ['zv54B8', 1.2], ['@later'], [1.4], ['zv54B9', 0.6], ['zv54B10', 1.0], ['@black']]);
                T.end = T.black + 1.8; return T; })(),
    /* (C: he goes up beside Ryan first (@go); his own eyes rise into the branches at @up: c_yfilm.js picEndC) */
    C: (() => { const T = tl(0.8, [['@go'], [4.2], ['zv54C1', 0.5], ['ry54C1', 0.5], ['js54C1', 0.2], ['ly54C1', 0.3], ['zv54C2', 0.5], ['ry54C2', 0.8], ['@up'], [1.6], ['ry54C3', 0.7],
                                   ['zv54C3', 0.8], ['zv54C4', 0.8], ['@walk'], [3.4], ['@village'], [0.8], ['js54C2', 0.4], ['ml54C1', 0.3], ['rs54C1', 0.7], ['zv54C5', 1.2],
                                   ['@morning'], [1.6], ['ly54C2', 0.5], ['zv54C6', 1.0], ['@altar'], [3.8], ['@balcony'], [2.4], ['zv54C7', 0.6], ['ry54C4', 1.2],
                                   ['@later'], [1.2], ['zv54C8', 0.7], ['zv54C9', 1.0], ['@black']]);
                T.end = T.black + 1.8; return T; })(),
    D: (() => { const T = tl(0.8, [['zv54D1', 0.4], ['@beams'], [1.6], ['js54D1', 0.3], ['bn54D1', 0.6], ['ry54D1', 0.9], ['ry54D2', 0.5], ['rs54D1', 0.2], ['zv54D2', 0.4],
                                   ['@walk'], [1.0], ['js54D2', 0.6], ['zv54D3', 1.2], ['@village'], [1.2], ['ly54D1', 0.6], ['zv54D4', 0.5], ['ly54D2', 1.4],
                                   ['@morning'], [2.4], ['zv54D5', 0.8], ['zv54D6', 1.0], ['@altar'], [3.0], ['@balcony'], [2.0], ['ry54D3', 0.6], ['zv54D7', 1.4],
                                   ['@later'], [1.0], ['zv54D8', 0.7], ['zv54D9', 1.0], ['@black']]);
                T.end = T.black + 1.8; return T; })()
  };
  const END_LINES = { A: SAID.endA, B: SAID.endB, C: SAID.endC, D: SAID.endD };
  function endBegin(k, api, s) { const F = api.stage.films.end(k, END54[k]); F.begin(api, s); return F; }
  function endScene(k) {
    return function (c, s, api) {
      const { tr, step, fade, rawK } = api, T = END54[k]; let F = null;
      step(0, () => { F = endBegin(k, api, s); });
      tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
      fade(0, 0.6, 1, 0);
      /* (A's walk out is played: the film's clock waits at @hold until it is walked, c_yfilm.js picEndA) */
      if (k === 'A' && T.hold != null) { const WA = api.stage.films.walkA; api.eventWait(T.hold, WA.opts(), (r) => WA.done(r)); }
      /* (B's sounds: the chant coming back under him, his breath, the hair drawn up off Ryan, the cold as their faces tip up) */
      /* (C's: a limb creaks as his eyes rise; the heavy fall as he pulls them down; the picture pressed in from its edges, and let
         go as they walk) */
      /* (D's: its tone as Ryan says it is no longer sitting; the group's cry with her scream; the panic's sting; Uncle Benny
         going down on the road ahead) */
      if (k === 'D') { api.sfx(T.ry54D2 + 0.3, 'u54far', 0.8); api.sfx(T.rs54D1 + 0.1, 'u54cry', 0.9); api.sfx(T.rs54D1 + 0.3, 'u54msting', 0.8); api.sfx(T.js54D2 - 2.25, 'u54pocland', 0.7); }
      if (k === 'C') { api.sfx(T.up + 0.45, 'u54creak', 0.75); api.sfx(T.up + 1.35, 'u54seen', 0.95);      // (28 Dec 2026: 0.6 and 0.8 stood 7 and 8 dB under the music: R58, within 6)
        api.sfx(T.ry54C3, 'u54cold', 0.6);
        api.step(T.up + 1.35, () => { const K = api.kit; if (K && K.press) K.press(0.5, { secs: 0.35, cine: true }); });       // (v35.0: with the cut that tears his eyes away, c_yfilm.js picEndC)
        api.step(T.walk, () => { const K = api.kit; if (K && K.press) K.press(0, { secs: 1.2 }); }); }
      if (k === 'B') { api.sfx(T.chant, 'u54mchantup', 0.85); api.sfx(T.blow, 'u54blow', 0.95); api.sfx(T.blow + 0.35, 'u54hair', 0.8); api.sfx(T.ring + 0.7, 'u54cold', 0.55); }
      for (const n of END_LINES[k]) { if (T[n] == null) { console.warn('e5c4: ending ' + k + ' has no time for ' + n); continue; } capAt(api, T[n], n); }
      /* (each voiced line's take on its own start: the literal cues the assembler writes, CUE) */
      { const sfx = api.sfx;
        if (k === 'A') {
//@@CUE endA
        } else if (k === 'B') {
//@@CUE endB
        } else if (k === 'C') {
//@@CUE endC
        } else {
//@@CUE endD
        } }
      /* THE MUSIC (15 Dec 2026: voicescan found every ending with stretches under the beds alone; the plan's M6A to M6D, M7).
         Each night has its own piece from the first frame; it goes down through the second of black and the morning's piece
         (M7, the motif resolved, water in it) comes up under the birds, until the last black. A: the tree's held note to
         the walk; while the walk out is PLAYED (the film's clock waits at @hold for as long as he takes) the score holds that
         note (c_zscore.js scWants); the walk out's piece begins as the film goes on, its warm close at the street light (its
         first 15 s were cut for that: music.sh). C: the tree's tone that will not let go, carried into the morning */
      if (k === 'A') { api.sfx(0, 'u54mheld', 0.9); api.sfxFade(T.hold - 0.25, T.hold + 0.9, 'u54mheld');
        api.sfx(T.hold + 0.05, 'u54mendA', 0.9); api.sfxFade(T.morning - 0.9, T.morning + 0.6, 'u54mendA'); }
      if (k === 'B') { api.sfx(0.2, 'u54mendB', 0.9); api.sfxFade(T.morning - 0.9, T.morning + 0.6, 'u54mendB'); }
      if (k === 'C') { api.sfx(0.2, 'u54mendC', 0.9); api.sfx(53.0, 'u54mheld', 0.7); api.sfxFade(T.morning + 1.0, T.morning + 2.3, 'u54mheld'); }
      if (k === 'D') { api.sfx(0.2, 'u54mendD', 0.9); api.sfxFade(T.morning - 0.9, T.morning + 0.6, 'u54mendD'); }
      api.sfx(T.morning - 0.6, 'u54mmorn', 0.85); api.sfxFade(T.black, T.end - 0.2, 'u54mmorn');
      /* (R102) the holy water heard as it is poured over Ryan's head on the balcony, in every ending: the pour, its splash off him
         and the drips, from the moment the stream begins (c_ymorning.js morningPour: POUR.at into the balcony's beat) */
      /* (its time held in a name first: the warm scan reads only a cue whose time has no call in it) */
      { const tp = T.balcony + api.stage.films.pourAt() - 0.05; api.sfx(tp, 'u54pour', 0.8); }
      /* (the night's end and the morning's start pass through a second of black, the birds already under it: the plan's 11) */
      fade(T.morning - 0.7, T.morning, 0, 1); fade(T.morning, T.morning + 1.0, 1, 0);
      fade(T.black, T.end - 0.2, 0, 1);
      step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); if (F) F.end(); });
      c.keepFade = true; c.endFade = 1;
    };
  }
  const scEndA = endScene('A'), scEndB = endScene('B'), scEndC = endScene('C'), scEndD = endScene('D');
