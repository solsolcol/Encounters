  /* ================================================================ THE FOUR ENDINGS: THEIR CLOCKS AND CUES (masters/v30.0/
     parts/y_endings.js: FILMS', M7; begun by WORDS as the skeleton's stubs, directed and voiced since build 3). Their pictures are c_yfilm.js's
     (stage.films.end). The registration that names scEndA to scEndD stays in z_tail.js.
     THE FOUR ENDINGS (the plan's 8), each a whole story (v21.30), none past that night (A, the latest, at first light):
       A  "Keep it safe. When Grandmaster Pho is back, go settle it with him."  the napkin, the top shelf, his message to
          Pho, Pho's voice note, Darren asleep on the bench, the window toward first light; the case's own last words
       B  "Go back to the one who made it and settle it yourself."  the maker on speaker, kind; Pho's call; the master
          called back; his thought
       C  "Just throw it away."  the back lane's bin, the pressure, the amulet up out of the bin, Pho on the phone, the top
          shelf, Darren shaking until he sleeps
       D  "Leave it to me. I'll challenge it myself, right now." (R75, 7 Dec 2026)  his challenge to the amulet on the table,
          the café pressing in and the lamp over the counter catching, then still; Darren not sure it is gone; it hung back
          by the till; the walk to the bus stop; Darren's call; back through the glass; Pho murmuring it away through the phone
     Then the engine's line under the card (zv52A to zv52D: the plan's 7) and the lesson card (DATA.core: the plan's 9).
     EVERY CLOCK is built by tl() from SECS (v5.15: a measured take moves what follows it). TODAY each line is SHOWN as a
     caption on its provisional length over its place's held picture (no take has landed); FILMS cues each take by its
     literal name once it lands (v10.2: every cue a literal call of the film language's sound verb, which the engine's
     warm scan and chaptertest read), none written past the film's last track (v12.3). */

  /* (R55, 7 Dec 2026: the Phi's words are no longer captioned in the films; capTrack, which laid them where captions go, is gone
     with its last use) */
  /* the message he sends Grandmaster Pho in ending A: WRITTEN on his phone's screen (the plan's 8 A), art in the world, never
     said (drawn on his phone: c_yfilm.js phone2Screen 'message') */
  const MSG_A = 'He’ll go and settle it. With you, when you’re back.';
  /* EACH ENDING'S CLOCK (built by tl() from SECS: v5.15) and its marks, which its pictures read (c_yfilm.js END_PICS) */
  const END52 = {
    /* A: the napkin; the top shelf; his message and Pho's voice note; Darren's two lines and his; asleep; the window at first light */
    A: (() => { const T = tl(0.6, [['@wrap'], [2.6], ['@shelf'], [2.8], ['@msg'], [3.2], ['ph52ea1', 0.9], ['dr52ea1', 0.9], ['dr52ea2', 0.7], ['zv52ea1', 1.4],
                                   ['@sleep'], [3.2], ['@window'], [2.4], ['zv52ea2', 2.2], ['@black']]); T.end = T.black + 1.6; return T; })(),
    /* B: Darren on speaker to the maker; Pho calls him; Darren calls the maker back; his thought */
    B: (() => { const T = tl(0.6, [['@dial'], [2.6], ['am52eb1', 0.9], ['@pho'], [2.2], ['ph52eb1', 0.6], ['zv52eb1', 1.0], ['@back'], [2.4], ['dr52eb1', 0.6],
                                   ['am52eb2', 1.2], ['@after'], [0.6], ['zv52eb2', 2.2], ['@black']]); T.end = T.black + 1.6; return T; })(),
    /* C: the back lane, the bin; the pressure; it comes back up out of the bin; Pho on the phone; the top shelf; asleep */
    C: (() => { const T = tl(0.6, [['@lane'], [2.8], ['@drop'], [1.4], ['@press'], [3.6], ['@fetch'], [2.6], ['@call'], [1.0], ['ph52ec1', 1.0], ['@shelf'], [2.8],
                                   ['@sleep'], [2.2], ['zv52ec1', 2.2], ['@black']]); T.end = T.black + 1.6; return T; })(),
    /* D: kept by the till; the empty street; the bus stop and the cold; Darren's call; running back; through the glass; Pho's
       murmur through the phone until it lets go; his thought */
    /* (build 13, R44 to R46: back inside, IT speaks through Darren on the floor by the till, and Pho WHISPERS BACK IN ITS
       LANGUAGE through the phone, twice, until it lets go: the hum is gone; every phrase's words where captions go)
       (R58, 7 Dec 2026: no spirit's voice after Pho is done: Pho on the phone held to him, quiet, until his eyes are his own
       at @free; the exchange in its language is the call's alone) */
    /* (R75: it opens on his challenge: his words to it, the push (the café pressing in, the lamp catching, the glass
       trembling), the snap and the stillness; then Darren, not sure it is gone, and the rest as it was) */
    D: (() => { const T = tl(0.6, [['@chal'], [0.5], ['zv52ed0', 0.4], ['@push'], [3.4], ['@hit'], [1.4], ['dr52ed1', 0.6], ['@hang'], [2.4], ['@leave'], [2.6], ['@stop'], [2.6], ['@cold'], [2.6], ['@ring'], [2.2], ['dr52ed2', 0.4],
                                   ['@run'], [3.6], ['@glass'], [2.8], ['@inside'], [1.0], ['@murmur'], [2.6], ['@free'], [1.0], ['ph52ed1', 0.8], ['ph52ed2', 1.2], ['zv52ed1', 2.2], ['@black']]);
                T.end = T.black + 1.6; return T; })()
  };
  function endBegin(k, api, s) { const F = api.stage.films.end(k, END52[k]); F.begin(api, s); return F; }
  function scEndA(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK } = api, T = END52.A; let F = null;
    step(0, () => { F = endBegin('A', api, s); });
    tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
    fade(0, 0.6, 1, 0);
    sfx(0.0, 'u52fridge', 0.35);
    sfx(0.6, 'u52m7endA', 0.55);
    /* (R62, 7 Dec 2026: "if he is typing on the phone there needs to be the mobile keyboard input sound": his phone's keyboard
       as he types it, its fourteen taps from T.msg to 2.5 s on, the letters on the screen keeping time: c_yfilm.js) */
    sfx(T.msg - 0.05, 'u52ptype', 0.5);
    sfx(T.msg + 2.6, 'u52vjoin', 0.5);                                         // (the message sent)
    sfx(T.ph52ea1, 'ph52ea1tel', 1);                                           // Pho's voice note: "Okay. Good. Keep it up there. ..."
    sfx(T.dr52ea1, 'dr52ea1', 1);                                              // "Three years I just pretended it wasn't there."
    sfx(T.dr52ea2, 'dr52ea2', 1);                                              // "Sorry ah, for tonight."
    sfx(T.zv52ea1, 'zv52ea1', 1);                                              // "Don't be sorry. Go and sleep."
    sfx(T.sleep + 0.6, 'u52clock', 0.4);
    sfxFade(T.window - 0.6, T.window, 'u52fridge');
    sfx(T.window, 'u52koel', 0.55);
    sfx(T.window + 0.8, 'u52hawker', 0.4);                                    // (R52) down the row, the coffee shop opening up
    sfx(T.window + 2.2, 'u52mynah', 0.45);
    sfx(T.window + 0.4, 'u52mrtin', 0.35);                                     // (build 13, R41; R52) the first train sliding into Aljunied station
    sfx(T.zv52ea2 - 0.4, 'u52bus', 0.3);
    sfx(T.zv52ea2, 'zv52ea2', 1);                                              // "I had the connection. I could receive the signal. ..."
    fade(T.black, T.end - 0.2, 0, 1);
    sfxFade(T.black, T.end - 0.2, 'u52m7endA');
    step(T.end, () => { if (F) F.end(); });
    c.endFade = 1; c.keepFade = true;
  }
  function scEndB(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK } = api, T = END52.B; let F = null;
    step(0, () => { F = endBegin('B', api, s); });
    tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
    fade(0, 0.6, 1, 0);
    sfx(0.0, 'u52fridge', 0.35);
    sfx(0.6, 'u52m7endB', 0.5);
    sfx(T.dial + 0.4, 'u52vcall', 0.55);                                       // Darren's phone on the table, on speaker, ringing out
    sfx(T.dial + 1.6, 'u52vcall', 0.55);
    sfx(T.am52eb1, 'am52eb1tel', 1);                                           // the maker: "Hello? ... Ah, it's you. Long time. ..."
    sfx(T.pho, 'u52phonering', 0.8);                                           // his own phone: Pho
    sfx(T.pho + 1.1, 'u52phonering', 0.8);
    sfx(T.ph52eb1, 'ph52eb1tel', 1);                                           // "He called the master already? ..."
    sfx(T.zv52eb1, 'zv52eb1', 1);                                              // "Okay. I'll tell him."
    sfx(T.back + 0.5, 'u52vcall', 0.55);                                       // Darren calls the maker back
    sfx(T.dr52eb1, 'dr52eb1', 1);                                              // "Sorry uncle, can I come a bit later? ..."
    sfx(T.am52eb2, 'am52eb2tel', 1);                                           // "No problem. Come when you're ready."
    sfx(T.zv52eb2, 'zv52eb2', 1);                                              // "I'd asked Pho to step in, and then I tried to go around him. ..."
    fade(T.black, T.end - 0.2, 0, 1);
    sfxFade(T.black, T.end - 0.2, 'u52m7endB');
    sfxFade(T.black, T.end - 0.2, 'u52fridge');
    step(T.end, () => { if (F) F.end(); });
    c.endFade = 1; c.keepFade = true;
  }
  function scEndC(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK } = api, T = END52.C; let F = null;
    step(0, () => { F = endBegin('C', api, s); });
    tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
    fade(0, 0.6, 1, 0);
    sfx(0.0, 'u52blane', 0.5);
    sfx(0.6, 'u52m7endC', 0.5);
    sfx(T.drop + 0.35, 'u52bin', 0.9);                                         // the lid comes down on it
    sfx(T.drop + 0.5, 'u52stbin', 0.45);                                       // (a sting as it shuts: build 13)
    /* (R58, 7 Dec 2026: no spirit's voice once Pho is done: the murmur and its voice from the bin are gone; the pressure is
       the drone and his heart) */
    sfx(T.press + 0.2, 'u52drone', 0.5);
    sfx(T.press + 0.4, 'u52heart', 0.6);
    sfx(T.press + 1.4, 'u52heart', 0.6);
    sfx(T.press + 2.4, 'u52heart', 0.6);
    sfxFade(T.fetch + 0.6, T.call + 1.0, 'u52drone');
    sfx(T.call, 'u52vjoin', 0.6);
    sfx(T.ph52ec1, 'ph52ec1tel', 1);                                           // "Don't throw it. Throwing doesn't settle anything, ..."
    sfxFade(T.shelf - 0.4, T.shelf + 0.4, 'u52blane');
    sfx(T.shelf, 'u52fridge', 0.3);
    sfx(T.sleep + 0.4, 'u52clock', 0.4);
    sfx(T.zv52ec1, 'zv52ec1', 1);                                              // "I should never have told him to throw it away."
    fade(T.black, T.end - 0.2, 0, 1);
    sfxFade(T.black, T.end - 0.2, 'u52m7endC');
    sfxFade(T.black, T.end - 0.2, 'u52fridge');
    step(T.end, () => { if (F) F.end(); });
    c.endFade = 1; c.keepFade = true;
  }
  function scEndD(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK } = api, T = END52.D; let F = null;
    step(0, () => { F = endBegin('D', api, s); });
    tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
    fade(0, 0.6, 1, 0);
    sfx(0.0, 'u52fridge', 0.35);
    /* (R61, 7 Dec 2026: its music from 0.6 as the other three endings', under his line at the table, not from the shelf) */
    sfx(0.6, 'u52m7endD', 0.5);
    /* (R75: HIS CHALLENGE. His words to it; the push: the drone and his heart, the lamp over the counter catching, the cups
       and the glass trembling; the snap as it seems to let go; Darren not sure) */
    sfx(T.zv52ed0, 'zv52ed0', 1);                                              // "Whatever you are, leave him alone. Go back to wherever you came from."
    sfx(T.push, 'u52drone', 0.55);
    sfx(T.push + 0.3, 'u52heart', 0.6);
    sfx(T.push + 1.3, 'u52heart', 0.65);
    sfx(T.push + 2.3, 'u52heart', 0.7);
    sfx(T.push + 0.9, 'u52flicker', 0.45);
    sfx(T.push + 1.7, 'u52rattle', 0.5);
    sfx(T.hit, 'u52stcold', 0.6);
    sfxFade(T.hit, T.hit + 0.6, 'u52drone');
    sfx(T.dr52ed1, 'dr52ed1', 1);                                              // "Eh... is it gone? Feels lighter already."
    sfx(T.leave, 'u52door', 0.7);
    sfxFade(T.leave, T.leave + 0.8, 'u52fridge');
    sfx(T.leave + 0.3, 'u52bstop', 0.45);
    sfx(T.leave + 1.6, 'u52moto', 0.3);
    sfx(T.cold + 0.2, 'u52breath', 0.5);
    sfx(T.ring, 'u52phonering', 0.85);
    sfx(T.ring + 1.1, 'u52phonering', 0.85);
    sfx(T.dr52ed2, 'dr52ed2tel', 1);                                           // "Bro, I don't feel so good. I think it's..."
    sfx(T.run, 'u52run', 0.85);
    sfxFade(T.glass - 0.4, T.glass + 0.4, 'u52bstop');
    sfx(T.inside, 'u52door', 0.6);
    sfx(T.inside + 0.4, 'u52fridge', 0.3);
    sfx(T.murmur, 'u52vjoin', 0.6);
    /* (R58, 7 Dec 2026: "There should be no more spirit voices after pho is done", above all its "Ruunga": no voice of it
       through Darren and no whisper of Pho's; Pho on the phone held to him, his eyes his own again at T.free, as in the call) */
    sfx(T.free, 'u52stback', 0.4);
    sfx(T.free + 0.1, 'u52breath', 0.7);
    /* (build 13's R48 debug: the night's music, 50 s from 4 s in, ran out under Pho's second line and left his thought and the
       black to the room alone; once it has let go, the tired calm comes in under Pho's lines as the night's music goes) */
    sfx(T.ph52ed1 - 1.0, 'u52m6after', 0.42);
    sfxFade(T.ph52ed1 - 1.0, T.ph52ed1 + 4.0, 'u52m7endD');
    sfx(T.ph52ed1, 'ph52ed1tel', 1);                                           // "You fought it? It was only waiting for what he promised. ..."
    sfx(T.ph52ed2, 'ph52ed2tel', 1);                                           // "Stay with him tonight. When I come back, we settle it properly."
    sfx(T.zv52ed1, 'zv52ed1', 1);                                              // "I had the ability, and no understanding. I took on something I was not ready for, ..."
    fade(T.black, T.end - 0.2, 0, 1);
    sfxFade(T.black, T.end - 0.2, 'u52m6after');
    sfxFade(T.black, T.end - 0.2, 'u52fridge');
    step(T.end, () => { if (F) F.end(); });
    c.endFade = 1; c.keepFade = true;
  }
