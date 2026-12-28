/* Episode 5 · Chapter 3 · "The Room That Didn't Want Us There"
   ---------------------------------------------------------------------------
   THE THIRD CHAPTER OF CASE FILE 5, "The Signal And The Translator": S1·18, case six, TEN YEARS into his cultivation. He
   has taken a group of devotees on a temple trip; some are on a tight budget, so they stay at a simple two-star hotel in a
   small town in Thailand. Late at night a devotee, Desmond, bangs on his door: something feels weird in his room. Zavier
   opens that room's door and a force gushes at him, pushing him away; his mouth starts chanting on its own; he blows at it
   and it gives way. They back down the corridor to the lift, "Chant. Blow. Retreat.", and the moment the lift doors close
   the pressure is gone. "There was no reason to challenge whatever was in there."

   THIS FILE IS GENERATED (masters/v31.0/assemble.py, from masters/v31.0/parts/*.js and the script,
   masters/v31.0/script/lines.json): edit the parts and the script and assemble again, never this file.
   docs/V31.0-E5C3-PLAN.md is the design (its 0 Chad's words, the contract; its 5 the story beat by beat and every line,
   its 6 BACK AWAY, its 7 the decision, its 8 the four endings, its 9 the lesson card, its 10 the films, its 11 the
   sound); docs/V31.0-E5C3-BUILD.md is where the build stands (read it first).

   CHAD'S DIRECTION (10 Dec 2026, the plan's R3, his four taps): "Build it as written"; the four answers kept; the lesson
   card PARIVAJJANA (MN 2); the hotel in a small town in Thailand. The plan approved whole: built end to end without
   stopping for approvals (R5 with R2: "dont stop halfway to ask me things, just do it entirely").

   FAIRNESS (the standing rule: no practice and no practitioner is ever the villain; nor a person of the place): Pim at the
   desk is kind in every ending; the hotel is never named (its sign says only HOTEL and โรงแรม). The presence is never a
   body or a face, only a force (wind, the tubes going out, the pressure in his ears) and, in Spirit Vision, dark smoke
   edged in the Pee's violet. WHAT COMES THROUGH HIM is a chant in his own voice that he does not choose (a Thevada's, the
   case's word), never captioned (its words are not his to tell), and a breath, pale white-blue in Spirit Vision (gold is
   Grandmaster Pho's alone, v25.5; he is not in this chapter).

   THE ENDINGS STOP BY THE NEXT MORNING (A and B at dawn, D at breakfast): the rest of the temple trip is never shown. */

(() => {
  'use strict';

  let S = null;

  /* ---------------------------------------------------- the light (painted, never a lamp added on screen: v15.1)
     The looks of the plan's 3 and 10, each the sky, the fog and the three global lights; the places' own light is painted
     (b_world.js: the tubes, the lamps, the signs). A Thai provincial town at night: warm sodium and a minimart's white
     outside, cool tube light inside, the lobby's television; dawn grey and gold */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  /* HIS ROOM, 304, at night: the bedside lamp's warm pool, the town's light through a gap in the curtain */
  const ROOM = sky({
    stops: [[0.00, '#1e2230'], [0.46, '#262838'], [0.50, '#3e3648'], [0.53, '#342f44'], [0.60, '#22253a'], [0.80, '#151a2e'], [1.00, '#0e1224']],
    bg: 0x10131f, fog: [0x14141c, 0.006],
    hemi: [0xffd8b0, 0x3a2e28, 0.6], key: [0xffc890, 0.52, 1.6, 2.2, -0.8], fill: [0x8088a8, 0.18],
    vmHemi: [0xffd8b0, 0x3a2e28, 0.6], vmKey: [0xffc890, 0.46] });
  /* THE CORRIDORS (third and fifth floors) and the lift: tube light, cool and a little green, the tiles pale */
  const HALL = sky({
    stops: [[0.00, '#1e2230'], [0.50, '#262a38'], [1.00, '#0e1224']],
    bg: 0x101218, fog: [0x141619, 0.0075],
    hemi: [0xe6f0ff, 0x3a3a3c, 0.62], key: [0xf0f6ff, 0.5, 0.2, 3.0, 0.1], fill: [0x90a0a8, 0.22],
    vmHemi: [0xe6f0ff, 0x3a3a3c, 0.62], vmKey: [0xf0f6ff, 0.44] });
  /* THE LOBBY at night: the counter's lights, the television's blue, the street's sodium through the glass */
  const LOBBY = sky({
    stops: [[0.00, '#262838'], [0.46, '#302c40'], [0.50, '#4e4054'], [0.53, '#423a52'], [0.60, '#2a2a40'], [0.80, '#181c32'], [1.00, '#101426']],
    bg: 0x14161f, fog: [0x1a1a24, 0.005],
    hemi: [0xffe6c8, 0x3c3430, 0.64], key: [0xffe0b8, 0.5, -0.6, 2.6, 1.2], fill: [0x7a88b0, 0.22],
    vmHemi: [0xffe6c8, 0x3c3430, 0.64], vmKey: [0xffe0b8, 0.44] });
  /* THE STREET AT NIGHT (the opening): sodium lamps, the minimart's white, a warm sky over a small town */
  const STREET = sky({
    stops: [[0.00, '#2a2a3a'], [0.44, '#34303e'], [0.50, '#5a4652'], [0.53, '#4a3e4e'], [0.60, '#302e44'], [0.75, '#1e2238'], [1.00, '#10142a']],
    bg: 0x161826, fog: [0x221f2c, 0.011],                 // (R10: a humid night's haze, the street fading into it far off)
    hemi: [0xe8c49a, 0x2e2a28, 0.5], key: [0xffb468, 0.44, 0.6, 2.6, 2.2], fill: [0x6a78a8, 0.22],
    stars: 0, moon: 0,                                    // (R11: the stars are the sky's own photograph's now)
    vmHemi: [0xe8c49a, 0x2e2a28, 0.5], vmKey: [0xffb468, 0.4] });
  /* DAWN (endings A and B: 6.20 am; D's breakfast a little later): grey turning gold, the street's lamps still on */
  const DAWN = sky({
    stops: [[0.00, '#d8b08a'], [0.10, '#c8a69a'], [0.30, '#8e94ac'], [0.60, '#5e6c92'], [1.00, '#3e4c78']],
    bg: 0x6e7490, fog: [0x80808e, 0.0042],
    hemi: [0xdcd8e2, 0x5c4e46, 0.72], key: [0xffcc9e, 0.52, 1.2, 1.4, 3.0], fill: [0x8494c2, 0.24],
    sun: 0.2,
    vmHemi: [0xdcd8e2, 0x5c4e46, 0.72], vmKey: [0xffcc9e, 0.46] });
  /* (R10) THE CORRIDOR WITH ITS TUBES OUT: the same light at a quarter, for the moments the tubes fail as the lift's doors
     open (the opening's third floor, play's fifth): a film or the play flickers between this and HALL as the tubes do */
  const HALLOUT = sky({
    stops: [[0.00, '#0e1018'], [0.50, '#12141c'], [1.00, '#080a12']],
    bg: 0x08090d, fog: [0x0a0b0e, 0.011],
    hemi: [0xc8d4e8, 0x1c1c1e, 0.16], key: [0xd8e0f0, 0.1, 0.2, 3.0, 0.1], fill: [0x6a7884, 0.06],
    vmHemi: [0xc8d4e8, 0x1c1c1e, 0.16], vmKey: [0xd8e0f0, 0.1] });
  /* (R46, Chad, 12 Dec 2026: "when he goes back to the room in option 3 and 4 cutscenes, the room should remain dark and eerie
     and creepy right? Why does it have all lights turned on? ... Room should be dark and lights flickering with flickering
     sound") 508 WITH ITS LIGHTS OFF, seen from inside: the world's light at a fifth, cold, only the town's glow through the
     curtains; and its two flickers, the bedside lamp's warm stutter (C) and the ceiling tube's cold one (D), each a few
     frames at a time over the dark */
  const DARK508 = sky({
    stops: [[0.00, '#1a1e2c'], [0.50, '#20232f'], [1.00, '#0c1020']],
    bg: 0x090a0f, fog: [0x0b0c10, 0.012],
    hemi: [0x98a4c4, 0x101012, 0.085], key: [0xb0bcd8, 0.05, 1.6, 2.2, -0.8], fill: [0x4a5468, 0.03],
    vmHemi: [0x98a4c4, 0x101012, 0.085], vmKey: [0xb0bcd8, 0.05] });
  const LAMP508 = sky({
    stops: [[0.00, '#1a1e2c'], [0.50, '#20232f'], [1.00, '#0c1020']],
    bg: 0x0c0b0d, fog: [0x100d0c, 0.01],
    hemi: [0xffc890, 0x221a14, 0.24], key: [0xffb470, 0.2, 2.6, 1.2, -1.6], fill: [0x6a6070, 0.05],
    vmHemi: [0xffc890, 0x221a14, 0.24], vmKey: [0xffb470, 0.18] });
  const FLICK508 = sky({
    stops: [[0.00, '#1a1e2c'], [0.50, '#20232f'], [1.00, '#0c1020']],
    bg: 0x0e1014, fog: [0x111317, 0.008],
    hemi: [0xd4e2ff, 0x1c1e22, 0.2], key: [0xe0ecff, 0.14, 0.0, 3.0, 0.0], fill: [0x6a7a88, 0.07],
    vmHemi: [0xd4e2ff, 0x1c1e22, 0.2], vmKey: [0xe0ecff, 0.13] });
  /* (R53, Chad, 12 Dec 2026: "the room looks so lame when you went back up to it. I thought i said to make it feel creepy and
     scary?") 508's television switched on by itself in the dark: the static's cold blue-grey light thrown across the room
     from the desk's wall, a few frames at a time (c_yfilm.js picks it frame by frame while the screen is lit) */
  const TV508 = sky({
    stops: [[0.00, '#1a1e2c'], [0.50, '#20232f'], [1.00, '#0c1020']],
    bg: 0x0b0d13, fog: [0x0c0e12, 0.01],
    hemi: [0xb8c8ff, 0x0e1016, 0.15], key: [0xc8d6ff, 0.14, 0.0, 1.0, 2.2], fill: [0x5a6a88, 0.05],
    vmHemi: [0xb8c8ff, 0x0e1016, 0.15], vmKey: [0xc8d6ff, 0.12] });
  const PRESETS = { ROOM, HALL, LOBBY, STREET, DAWN, HALLOUT, DARK508, LAMP508, FLICK508, TV508 };

  /* LINES BEGIN: written by masters/v31.0/assemble.py from masters/v31.0/script/lines.json (edit that file and
     assemble again: never this block). EVERY LINE THE CHAPTER SPEAKS: its length, its speaker, its place, its words. */
  /* every line's length. PROVISIONAL unless its row in lines.json carries a measured `secs`: a provisional length is
     the line's words / 2.3 a second (a chant's at its own pace), and is REPLACED by the take's measured length when the
     line is voiced (the queue books its window by it and every film's times are built from it, so a measured take moves
     what follows it: v5.15). The names are QUOTED on purpose: build.py gives a sound to a chapter's own pack only when the
     chapter names it in quotes (v21.1). */
  const SECS = {      // 84 of 84 MEASURED from their takes; the other 0 PROVISIONAL (words / 2.3 s)
    /* Master Zavier (the player) */
    'zv53o1': 3.37, 'zv53o2': 7.37, 'zv53o3': 2.41, 'zv53r1': 5.55, 'zv53k1': 2.41, 'zv53u1': 1.59, 'zv53d1': 3.29,
    'zv53d2': 3.13, 'zv53e1': 4.49, 'zv53g1': 1.58, 'zv53g2': 1.55, 'zv53g3': 1.37, 'zv53g4': 1.85, 'zv53h1': 2.81,
    'zv53h2': 3.13, 'zv53h3': 2.49, 'zv53b1': 2.49, 'zv53b2': 1.77, 'zv53b3': 3.61, 'zv53b4': 1.93, 'zv53b5': 2.49,
    'zv53b6': 1.53, 'zv53l1': 3.61, 'zv53l2': 4.97, 'zv53A1': 3.69, 'zv53A2': 1.53, 'zv53A3': 2.89, 'zv53A4': 7.61,
    'zv53A5': 0.65, 'zv53A6': 3.19, 'zv53B2': 7.29, 'zv53C1': 1.29, 'zv53C2': 6.65, 'zv53C3': 1.61, 'zv53C4': 5.77,
    'zv53D1': 1.37, 'zv53D2': 1.11, 'zv53D4': 2.73, 'zv53D3': 3.61, 'zv53g5': 2.49, 'zv53A': 3.29, 'zv53B': 2.01,
    'zv53C': 1.85, 'zv53D': 2.09, 'zv53D9': 1.21, 'zv53D5': 2.25, 'zv53D6': 4.09, 'zv53D7': 6.73, 'zv53D8': 3.37,
    'zv53C5': 2.41, 'zv53C6': 6.77, 'zv53C7': 2.01, 'zv53g6': 1.53, 'zv53g7': 1.77, 'zv53g8': 2.17,
    /* Desmond */
    'ds53k1': 5.69, 'ds53u1': 13.36, 'ds53u2': 3.92, 'ds53f1': 3.41, 'ds53d1': 1.13, 'ds53b1': 2.41, 'ds53b2': 1.82,
    'ds53b3': 1.98, 'ds53b4': 3.8, 'ds53l1': 2.23, 'ds53A1': 2.74, 'ds53A2': 2.32, 'ds53A4': 3.98, 'ds53A5': 1.3,
    'ds53B1': 2.89, 'ds53C1': 2.04, 'ds53D1': 2.36, 'ds53D4': 3.21, 'ds53D5': 4.06,
    /* Pim */
    'pm53A1': 3.21, 'pm53A2': 8.65, 'pm53B1': 2.09, 'pm53C1': 2.01, 'pm53D1': 5.29,
    /* Auntie Lily */
    'ly53B1': 6.11, 'ly53B2': 5.54, 'ly53B4': 1.51, 'ly53B3': 4.36,
    /* A devotee (a voice note) */
    'vn53B1': 3.29
  };
  /* every line's words: key: [who, where in the chapter, the words exactly as said] */
  const LINES = {
    'zv53o1': ['zv', 'open', "By then I had been cultivating for ten years."],
    'zv53o2': ['zv', 'open', "We had organised a temple trip with devotees. Some were on a tight budget, so we stayed at a simple two-star hotel."],
    'zv53o3': ['zv', 'open', "Everyone got their rooms and settled in."],
    'ds53k1': ['ds', 'knock', "Brother! Sorry, sorry, so late. Can you come? Something feels weird in my room."],
    'zv53r1': ['zv', 'room', "Finally back in my room, time to take a shower and turn in early tonight.."],
    'zv53k1': ['zv', 'knock', "Okay. Okay, let's go and see."],
    'zv53u1': ['zv', 'up', "When did it start?"],
    'ds53u1': ['ds', 'up', "The moment I opened the door. I put my bag down, sat on the bed, and then... I cannot explain. Like I'm not supposed to be in there. Aircon is on, but my whole body is hot. Then cold."],
    'ds53u2': ['ds', 'up', "I didn't even take my bag. I just came to find you."],
    'ds53f1': ['ds', 'fifth', "You open, brother. I don't want to go in already."],
    'zv53d1': ['zv', 'door', "It did not welcome me. It was chasing me away."],
    'zv53d2': ['zv', 'door', "I was not choosing the words; they simply came out."],
    'ds53d1': ['ds', 'door', "Brother...!"],
    'zv53e1': ['zv', 'back', "For the first time, I'm not able to make out fully what it is."],
    'ds53b1': ['ds', 'back', "Brother, it's coming! It's on two!"],
    'ds53b2': ['ds', 'back', "Three... four..."],
    'ds53b3': ['ds', 'back', "Come, come! It's here!"],
    'ds53b4': ['ds', 'back', "Namo tassa bhagavato arahato sammā-sambuddhassa."],
    'zv53g1': ['zv', 'back', "Ugh!"],
    'zv53g2': ['zv', 'back', "Ughh..."],
    'zv53g3': ['zv', 'back', "Agh!"],
    'zv53g4': ['zv', 'back', "Uhhh..."],
    'zv53h1': ['zv', 'back', "This entity has very strong vengeance in it.."],
    'zv53h2': ['zv', 'back', "So much anger in it. I can feel it."],
    'zv53h3': ['zv', 'back', "One more like that and I'll pass out."],
    'zv53b1': ['zv', 'back', "Chant. Blow. Retreat."],
    'zv53b2': ['zv', 'back', "It keeps coming after us."],
    'zv53b3': ['zv', 'back', "Don't turn your back on it. Keep backing away."],
    'zv53b4': ['zv', 'back', "Don't just stand here. Move."],
    'zv53b5': ['zv', 'back', "Almost there. Don't stop."],
    'zv53b6': ['zv', 'back', "Keep pressing, Desmond!"],
    'zv53l1': ['zv', 'lift', "The moment the doors closed, the pressure was gone."],
    'ds53l1': ['ds', 'lift', "Brother... what was that?"],
    'zv53l2': ['zv', 'lift', "I don't know. But whatever it is, it doesn't want us there."],
    'zv53A1': ['zv', 'endA', "Sorry, miss. Room five oh eight. Can we change his room?"],
    'pm53A1': ['pm', 'endA', "Two one four. Second floor."],
    'pm53A2': ['pm', 'endA', "Five oh eight I close tonight. Your bag, tomorrow morning I ask the boy bring down for you."],
    'ds53A1': ['ds', 'endA', "Brother, you're not going back up there, right?"],
    'zv53A2': ['zv', 'endA', "No. No need."],
    'ds53A2': ['ds', 'endA', "Thank you, brother. Really."],
    'zv53A3': ['zv', 'endA', "Go and sleep. Van is at six thirty."],
    'zv53A4': ['zv', 'endA', "There was no reason to challenge whatever was in there. We informed the hotel, changed rooms, and that was the end of it."],
    'ds53A4': ['ds', 'endA', "Brother. Last night. The chanting. That was you?"],
    'zv53A5': ['zv', 'endA', "Not really."],
    'ds53A5': ['ds', 'endA', "Then who?"],
    'zv53A6': ['zv', 'endA', "Some things stay between me and my teacher."],
    'ly53B1': ['ly', 'endB', "Brother ah, what happened? Got something in the hotel is it? Now I cannot sleep already."],
    'vn53B1': ['vn', 'endB', "My amulet I leave in Singapore leh. How?"],
    'ly53B2': ['ly', 'endB', "Brother, sorry. Can I sit with you downstairs? I scared to sleep alone."],
    'pm53B1': ['pm', 'endB', "I make Milo for the aunties."],
    'ly53B4': ['ly', 'endB', "Thank you, brother."],
    'ds53B1': ['ds', 'endB', "Thanks ah, brother. Feel better already."],
    'ly53B3': ['ly', 'endB', "Next time you tell us earlier, okay? Then everybody bring."],
    'zv53B2': ['zv', 'endB', "Protection is not about going looking for encounters; it is about being ready for one you never intended to have."],
    'ds53C1': ['ds', 'endC', "Brother, you're going back?"],
    'zv53C1': ['zv', 'endC', "Wait for me here."],
    'zv53C2': ['zv', 'endC', "Whoever is in here. We didn't come to disturb you. If you need something, tell me."],
    'pm53C1': ['pm', 'endC', "Your room also want to change?"],
    'zv53C3': ['zv', 'endC', "No. I'm okay."],
    'zv53C4': ['zv', 'endC', "Some presences may be hostile. You cannot assume every presence can be reasoned with."],
    'ds53D1': ['ds', 'endD', "Brother, please, don't..."],
    'zv53D1': ['zv', 'endD', "Wait here. I'll be quick."],
    'zv53D2': ['zv', 'endD', "It's quiet."],
    'ds53D4': ['ds', 'endD', "Brother? What happened up there? You’re shaking."],
    'zv53D4': ['zv', 'endD', "It threw me out. Straight into the wall."],
    'pm53D1': ['pm', 'endD', "Five oh eight I lock already. Your friend, I give two one four."],
    'ds53D5': ['ds', 'endD', "Brother, you sure you can go today? You look very pale."],
    'zv53D3': ['zv', 'endD', "Cultivation is not about proving how powerful you are."],
    'zv53g5': ['zv', 'endD', "Aaaghh... nnnghh..."],
    'zv53A': ['zv', 'card', "We changed rooms. That was the right answer."],
    'zv53B': ['zv', 'card', "I should have told them before we left."],
    'zv53C': ['zv', 'card', "It was never going to listen."],
    'zv53D': ['zv', 'card', "I went back up to see if I could."],
    'zv53D9': ['zv', 'endD', "Where are you!"],
    'zv53D5': ['zv', 'endD', "I'm okay. Let's go."],
    'zv53D6': ['zv', 'endD', "There was no reason to challenge whatever was in there."],
    'zv53D7': ['zv', 'endD', "It is about developing the wisdom and the control to know when an ability should, and should not, be used."],
    'zv53D8': ['zv', 'endD', "Last night, I learnt that the hard way."],
    'zv53C5': ['zv', 'endC', "Okay... okay. I'm going."],
    'zv53C6': ['zv', 'endC', "The way a person died can leave behind anger, resentment, confusion or attachment."],
    'zv53C7': ['zv', 'endC', "I should have just walked away."],
    'zv53g6': ['zv', 'endD', "Aaargh!"],
    'zv53g7': ['zv', 'endC', "Agh!"],
    'zv53g8': ['zv', 'endC', "Ohh... ugh..."]
  };
  /* which lines each place says, in the script's order (a film's builder reads its lines from here) */
  const SAID = {
    open: ['zv53o1', 'zv53o2', 'zv53o3'],
    room: ['zv53r1'],
    knock: ['ds53k1', 'zv53k1'],
    up: ['zv53u1', 'ds53u1', 'ds53u2'],
    fifth: ['ds53f1'],
    door: ['zv53d1', 'zv53d2', 'ds53d1'],
    back: ['zv53e1', 'ds53b1', 'ds53b2', 'ds53b3', 'ds53b4', 'zv53g1', 'zv53g2', 'zv53g3', 'zv53g4', 'zv53h1', 'zv53h2', 'zv53h3', 'zv53b1', 'zv53b2', 'zv53b3', 'zv53b4', 'zv53b5', 'zv53b6'],
    lift: ['zv53l1', 'ds53l1', 'zv53l2'],
    endA: ['zv53A1', 'pm53A1', 'pm53A2', 'ds53A1', 'zv53A2', 'ds53A2', 'zv53A3', 'zv53A4', 'ds53A4', 'zv53A5', 'ds53A5', 'zv53A6'],
    endB: ['ly53B1', 'vn53B1', 'ly53B2', 'pm53B1', 'ly53B4', 'ds53B1', 'ly53B3', 'zv53B2'],
    endC: ['ds53C1', 'zv53C1', 'zv53C2', 'pm53C1', 'zv53C3', 'zv53C4', 'zv53C5', 'zv53C6', 'zv53C7', 'zv53g7', 'zv53g8'],
    endD: ['ds53D1', 'zv53D1', 'zv53D2', 'ds53D4', 'zv53D4', 'pm53D1', 'ds53D5', 'zv53D3', 'zv53g5', 'zv53D9', 'zv53D5', 'zv53D6', 'zv53D7', 'zv53D8', 'zv53g6'],
    card: ['zv53A', 'zv53B', 'zv53C', 'zv53D']
  };
  /* THE CHANTS' CAPTIONS (the plan's 11.6; v21.31): each chant's lines as [the Pali as chanted, its meaning], in order.
     Timed on the take's breaths from the line's own start once it is voiced (kit.captions, the thirtieth seam) */
  const CHANTS = {
    'ds53b4': [
      ["Namo tassa bhagavato arahato sammā-sambuddhassa.", "Homage to the Blessed One, the Worthy One, the Rightly Self-awakened One.", 0.1]
    ]
  };
  /* the lines whose takes have landed and been measured (their rows carry `secs`): a line not in it has no take yet,
     and the play shows its words at once rather than wait for a sound that will not come (c_play.js sayLine) */
  const VOICED = new Set(['zv53o1', 'zv53o2', 'zv53o3', 'ds53k1', 'zv53r1', 'zv53k1', 'zv53u1', 'ds53u1', 'ds53u2', 'ds53f1', 'zv53d1', 'zv53d2', 'ds53d1', 'zv53e1', 'ds53b1', 'ds53b2', 'ds53b3', 'ds53b4', 'zv53g1', 'zv53g2', 'zv53g3', 'zv53g4', 'zv53h1', 'zv53h2', 'zv53h3', 'zv53b1', 'zv53b2', 'zv53b3', 'zv53b4', 'zv53b5', 'zv53b6', 'zv53l1', 'ds53l1', 'zv53l2', 'zv53A1', 'pm53A1', 'pm53A2', 'ds53A1', 'zv53A2', 'ds53A2', 'zv53A3', 'zv53A4', 'ds53A4', 'zv53A5', 'ds53A5', 'zv53A6', 'ly53B1', 'vn53B1', 'ly53B2', 'pm53B1', 'ly53B4', 'ds53B1', 'ly53B3', 'zv53B2', 'ds53C1', 'zv53C1', 'zv53C2', 'pm53C1', 'zv53C3', 'zv53C4', 'ds53D1', 'zv53D1', 'zv53D2', 'ds53D4', 'zv53D4', 'pm53D1', 'ds53D5', 'zv53D3', 'zv53g5', 'zv53A', 'zv53B', 'zv53C', 'zv53D', 'zv53D9', 'zv53D5', 'zv53D6', 'zv53D7', 'zv53D8', 'zv53C5', 'zv53C6', 'zv53C7', 'zv53g6', 'zv53g7', 'zv53g8']);
  /* who speaks, as a caption names them (a line whose take has not landed is shown, not lost) */
  const WHO = { zv: "Master Zavier", ds: "Desmond", pm: "Pim", ly: "Auntie Lily", vn: "A devotee" };
  /* LINES END */

  /* A FILM'S TIMES are built from SECS (chapter 3's tl, as episode 4 and episode 5's chapters have it): a list of ['line',
     gap], [secs] (a pause) and ['@mark'] (a named moment); the answer maps every line and mark to its start on the film's
     own clock, and `end` to where the list ends, so the cues and the pictures read the same numbers, and a measured take
     moves everything after it (v5.15) */
  function tl(start, list) {
    const T = {}; let t = start;
    for (const it of list) {
      if (typeof it[0] === 'number') { t += it[0]; continue; }
      if (it[0][0] === '@') { T[it[0].slice(1)] = t; continue; }
      T[it[0]] = t; t += (SECS[it[0]] || 2.5) + (it[1] || 0);
    }
    T.end = t;
    return T;
  }

  const DATA = {
    id: 3,
    episode: 5,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    /* (the casebook's own title: v23.3) */
    title: 'The Room That Didn’t Want Us There',
    cardLabel: 'Chapter 3',
    cardTitle: 'The Room That Didn’t Want Us There',
    /* (mine: the plan writes none; plain words, the opening's own situation) */
    brief: 'You are taking a group of devotees on a temple trip. It is late, and everyone has gone to their rooms.',
    /* THE DECISION (the plan's 7, Chad's R3: "Keep these four"), at the turning point, the lift's doors opening on the lobby.
       Its question and its four answers word for word; ranks A best, B good, C bad, D worst; not timed. Four KINDS of
       answer (walk away and tell; walk away and protect everyone; try to reason with it; go back and fight it) and four
       roads to the same place: in all four the room is changed in the end. Checked against all 22 earlier decisions in the
       plan's 7.
       THE DELTAS are the plan's own (its 7: sanity / awareness / wisdom), D critical.
       EACH `say` is the plan's own line under the card (its 7; held to the script's zv53A to zv53D by the assembler).
       EACH `teach` (the case file's own sentence first, then what he did) is MINE: the plan writes none. */
    prompt: 'The pressure is gone. The room is still up there. What now?',
    choices: [
      { k: 'A', text: 'Tell the front desk. Get Desmond another room.',
        d: { sanity: 6, awareness: 6, wisdom: 18 }, verdict: 'best',
        say: 'We changed rooms. That was the right answer.',
        teach: 'Having an ability does not mean you need to challenge everything you meet. He told the people who look after the place, they gave Desmond another room, and that was the end of it.' },
      { k: 'B', text: 'Get him another room. Then tell everyone to wear their amulets tonight.',
        d: { sanity: 3, awareness: 6, wisdom: 9 }, verdict: 'good',
        say: 'I should have told them before we left.',
        /* (R30, Chad: "the option2 outcome learning make no sense at all": its second sentence, "Asking for it at midnight only
           frightened everyone.", named no "it". Now it says what happened in the scene: his message came after the danger
           had passed, frightened the group, and one of them had left his amulet at home (Uncle Benny's voice note)) */
        teach: 'Protection is not about going looking for encounters; it is about being ready for one you never intended to have. His message came at midnight, after the danger had passed. It frightened the group, and one of them had left his amulet at home. The time to tell them was before the trip.' },
      { k: 'C', text: 'Go back up and talk to it. Maybe it wants something.',
        d: { sanity: -6, awareness: 3, wisdom: -9 }, verdict: 'bad',
        say: 'It was never going to listen.',
        teach: 'You cannot assume every presence can be reasoned with. This one only wanted them out, and going back to talk to it only brought it down on him again.' },
      /* (R36: ending D made again as the bad ending it is: it threw him out of its room into the corridor's wall. Its cost to
         Sanity is the fall's (-12, was -3); its lesson says what the scene now shows) */
      { k: 'D', text: 'Go back up and clear it. I pushed it back once already.',
        d: { sanity: -12, awareness: 0, wisdom: -18 }, verdict: 'worst', critical: true,
        say: 'I went back up to see if I could.',
        teach: 'Cultivation is not about proving how powerful you are. He went back into its room to clear it, it threw him out into the wall, and Desmond still had to change rooms.' }
    ],
    /* THE LESSON CARD (the plan's 9, Chad's R3: "Parivajjana, MN 2"): the case file's own words first, then the Pali naming
       what every player did (backed away from it to the lift) and what the best answer is (leave it and change the room),
       with its sutta (MN 2, the Sabbāsava Sutta, mn2:19.2 to 19.4, read at the source on 9 Dec 2026) */
    core: 'Having an ability does not mean you need to challenge everything you meet. Know when to simply walk away: we changed rooms, and that was the right answer.<br><i>Parivajjana: avoiding, on wise reflection; keeping away from a wild elephant or the edge of a cliff, so the distress that would come never comes (MN 2).</i>',

    /* THE WORLD (masters/v31.0/parts/b_world.js; the plan's 3 and 10): units metres, y up. The hotel's places as pocket
       worlds, each drawn only while the lens stands in it (b_world.js worldTick): the third floor at the origin, the fifth
       floor 60 m along -z, the street and the lobby 60 m along +z, room 214 200 m along +x. b_world.js sets the spawn, the
       decision's anchor and the bounds from its places (the numbers below are overwritten there: R14's code read found this
       note still describing an early layout) */
    spawn:     { x: 203.2, y: 1.62, z: -4.0, rot: 1.57 },
    shrine:    { x: 0.0, z: -8.6 },               // the engine's anchor (ghost: null): the lift's doors in the lobby, where the question opens
    ghostHome: { x: 0.0, z: -8.6 },
    bounds:    { minX: -220.0, maxX: 420.0, minZ: -40.0, maxZ: 40.0 },

    ghost: null,
    fireLight: null,
    daylight: ROOM,
    render: { freePictures: true },
    /* SPIRIT VISION (chapter 4's fiftieth seam, as episode 4 chapters 4 and 5 and episode 5 chapters 1 and 2 tuned it):
       offered from the fifth floor (the plan's 6); the force a wall of dark smoke edged in the Pee's violet, his breath a pale
       white-blue mist. Its own two sounds: chapter 4's, copied under this chapter's names (u53vison, u53visoff: v7.1), as
       episode 5's chapters copy them */
    vision: { rmax: 60, sky: 60, outSecs: 2.2, inSecs: 1.6, band: 0.27, line: 0.24,
              front: 0x3a96ff, glow: 0.32, burn: 3.2, laid: 0.55, linger: 0.7, detail: 1,
              /* (R31 of docs/V33.0-E5C5-PLAN.md, 20 Dec 2026, "do every chapter have the proper and complete spirit vision with
                 all of its effects?": what Spirit Vision has where it began, his words of 17 Nov, "its own sounds, ambience and
                 music, the heart rate and its beat rising": its bed, its music and its heart, episode 4 chapter 4's at its levels
                 under this chapter's names (the strain ring's steps still set the rate as the eye stays open)) */
              heart: { bpm: 112, rest: 76, sound: 'u53heart', vol: 0.55, secs: 2.2, restSecs: 4.5 },
              sound: { on: 'u53vison', off: 'u53visoff', vol: 0.85, bed: ['u53visbed', 0.56], music: ['u53vismus', 0.32], duck: 0.6 } },
    /* (in the run from its first build: Chad's rule of v27.0, every build a full release; never a preview chapter) */

    assets: [
      /* >>> this chapter's own keys: written by masters/v31.0/keys.py (edit its table, not this list) >>> */
      'p53desmond', 'p53desmondh', 'p53pim', 'p53pimh', 'p53lily', 'p53lilyh', 'w53spirit', 'w53trolley', 'w53plant',
      'w53bag', 'w53bed', 'w53fhotel', 'w53frow3a', 'w53frow3b', 'w53frow2a', 'w53frow2b', 'w53fmart', 'w53ftown',
      'w53fsign', 'w53ffascia', 'w53fsky',
      /* <<< this chapter's own keys <<< */
      /* the models of episode 4 the places stand, declared in `reuseInEpisode` (b_world.js WORLD_REUSE adds its own) */
      'e4dog', 'e4buddha', 'w4garland'
    ],
    /* FRESH (chaptertest): what this chapter takes from episodes 1 to 3, declared (Chad, v17.4): nothing */
    reuse: {},
    /* what it takes from episode 4, declared all the same (v17.4: any reuse is declared) */
    reuseInEpisode: {
      e4dog: "the soi dog asleep on the pavement outside the hotel (the opening): episode 4 chapter 1's dog in its street (Chad's, \"Animated Dog, Shiba Inu\" by quander, CC-BY, credited)",
      e4buddha: "the small seated Buddha on the shelf high behind the reception counter: episode 4 chapter 1's altar Buddha (Chad's, \"Yoga - Buddha\" by T.Koeniger, CC-BY, credited), seen small and far",
      w4garland: "the jasmine and marigold garlands on the reception shelf's Buddha and on the spirit house: episode 4 chapter 4's garland" },
    placeholders: {},
    /* (R34: his LP Phiboon, given in his room where he has none: the curtain warms its model) */
    items: ['amulet'],

    musicVol: 0,
    /* (R58, Chad, 12 Dec 2026: "The background music is all too soft") THE CHAPTER'S OWN MIX (the engine's 87th seam,
       main.js mixSync): its music raised to about -19 dBFS where a phone plays (with nobody speaking), the background dips
       11 dB under a line instead of the game's 8, so every line stays 10 dB or more over what is under it, and a limiter
       holds the sum under full scale (every film of build 33 went over it for a few milliseconds). Measured, film by film,
       as the game plays it: tools/probes/mixrender.mjs */
    mix: { duck: 0.28, limit: true },
    /* THE BEDS (the plan's 11) and the play's loops, each declared at 0 and eased by the play's mixer by place and beat
       (c_play.js bedsTick): his room, the corridor's tubes and drip, the lobby, the lift's motor; the walk up's dread; BACK
       AWAY's pulse, the force's roar and the chant through him. A film's own are its sfx cues (z_tail.js, y_endings.js) */
    /* (R26: his room's own music, u53mroom, a bed like the corridors' (M10)) */
    ambience: { beds: [['u53broom', 0], ['u53bhall', 0], ['u53blobby', 0], ['u53blift', 0], ['u53mwalk', 0], ['u53mback', 0],
                       ['u53roar', 0], ['u53chant', 0], ['u53mroom', 0]] },
    voiceLine: null,

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to answer',
      interactTouch: 'Tap to answer',
      actLine: 'Press E to answer',
      actLineTouch: 'Tap to answer',
      /* EVERY WORD THE PLAYER READS IS PLAIN, DIRECT, EVERYDAY ENGLISH (Chad, R112 of episode 4 chapter 5). The orders are the
         plan's own (its 5 and 6), word for word; the marks' words are mine (each names the thing by what the player sees) */
      objDoor: 'Open the door.',
      hotDoor: 'Open the door',
      objLift: 'Go with Desmond to his room.',
      hotLift: 'Get in the lift',
      objOpen508: 'Open Desmond’s door.',
      hotOpen508: 'Open the door',
      // BACK AWAY (the plan's 6; made again at his word, R21 and R22: look, blow, back away): its window's words, START first
      // (v8.7); the input named for the device (v18.5); a blow that fails says why (blowBlind, blowFar, blowFace)
      /* (R32, Chad: "the instructions are so badly written. Can't you write it in very concise, direct, easy to read
         manner?"; R33: "it should say spirit vision not eye, why did it imvent new words?"; R34: the amulet first, then BLOW,
         and four hits a faint. Short steps, one action each, the buttons by the names on them: Inventory, Spirit Vision,
         BLOW. The window keeps line breaks: #event.brief #evPrompt is pre-line) */
      evBackTitle: 'BACK AWAY',
      evBackBrief: 'It’s coming after you. Get to the lift.',
      evBackTouch: '1. Tap Inventory. Put on your LP Phiboon amulet.\n2. Tap Spirit Vision to see it.\n3. When it’s close, face it and tap BLOW.\n4. Pull the stick back to back away.\nIf it hits you 4 times, you faint.',
      evBackKey: '1. Press I. Put on your LP Phiboon amulet.\n2. Press V to open Spirit Vision and see it.\n3. When it’s close, face it and press Space to BLOW.\n4. Press S to back away.\nIf it hits you 4 times, you faint.',
      blowBlind: 'You can’t see it. Open your Spirit Vision.',
      blowFar: 'Not yet. Let it come closer.',
      blowFace: 'Turn and face it.',
      objBack: 'Back away to the lift.',
      objWear: 'Open Inventory and put on your LP Phiboon amulet.',
      objBackHits: 'Back away to the lift. Hits: {n} of {of}.',
      hitCount: 'HIT {n} OF {of}',
      blowReady: 'Now you can BLOW.',
      lostSay: 'It hit you four times, and you fainted in the corridor.',
      lostTeach: 'Know when to respond, know how to protect yourself, and know when to simply walk away.',
      objInLift: 'Get in the lift.',
      blowLabel: 'BLOW',
      hotInLift: 'Get in the lift',
      /* (the decision's thing to press, the lift's buttons, if he steps back from the question: mine) */
      hotPanel: 'Decide'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'zv53'
  };
  /* ================================================================ THE CHAPTER'S SOUNDS, CLAIMED (v31.0)
     Every one of the chapter's effects, beds and music cues (masters/v31.0/sound) named here once, so build.py gives each to
     this chapter's own pack: a sound no chapter names falls into the SHARED pack, every player's boot download. The films and
     the play cue each by its literal name. A sound not made yet is not in this list, and the play's own cue of it plays
     nothing (c_play.js sfx53: SND53), so a beat never waits on a sound that is not there */
  const U53_SOUNDS = ['u53amulet', 'u53appear', 'u53bang', 'u53bdawn', 'u53bell', 'u53bhall', 'u53blift', 'u53blobby', 'u53blow', 'u53breath', 'u53broom', 'u53bstreet', 'u53btn', 'u53card', 'u53cardput', 'u53chant', 'u53click', 'u53creak', 'u53ding', 'u53dog', 'u53dread', 'u53flick', 'u53gecko', 'u53heart', 'u53hit', 'u53horn', 'u53latch', 'u53lopen', 'u53lshut', 'u53m1open', 'u53mback', 'u53mdoor', 'u53mendA', 'u53mendB', 'u53mendC', 'u53mendD', 'u53mlift', 'u53moto', 'u53motor', 'u53mroom', 'u53mwalk', 'u53mynah', 'u53ping', 'u53push', 'u53ring', 'u53roar', 'u53rush', 'u53shriek', 'u53sknock', 'u53slam', 'u53slide', 'u53ssee', 'u53static', 'u53step', 'u53tap', 'u53tbell', 'u53thud', 'u53tube', 'u53visbed', 'u53vismus', 'u53visoff', 'u53vison', 'u53wail', 'u53whisp'];
  const SND53 = new Set(U53_SOUNDS);
    /* ================================================================ THE SEAMS' TWINS, FOUND ONCE WHEN A BODY'S FILE IS MADE (25 Dec 2026, H-LOAD's measure of the wait before each chapter; the finale's own piece, masters/v33.0/parts/a_twins.js, which says it whole)
       mendTwins (a seam's copies of one point must move as one) searched every point of every body for its twins at every loading, on every phone. Here is what it found, written by tools/twins.mjs: for each body's file, for each of its skins in the file's own order, a print of the very numbers the search reads,
       the box round it, and after them the points it mended, two by two (this point takes that one's weights). mendTwins takes the print again and believes the row only where it is the same: a file made again without its row is searched as it always was, never wrong, only slower. MADE AGAIN BY THE ASSEMBLING ITSELF
       THE FILES IT WAS MADE FROM, the first twelve of each one's sha1: e4dog 24bdf76fd1d1, p53desmond 410755053b57, p53desmondh 84fc0ee54ef1, p53lily e1c47cd95f0b, p53lilyh 1805e9d41f3f, p53pim 5d170ba45b96, p53pimh 68ce7fa72433 */
    const TWINS53 = {
      e4dog: { 0: [3990346950, [-0.29984435560167244, -0.7234717856379894, -1, 0.29984435560167244, 0.7234717856379894, 1], 2726, 2725, 3727, 3731, 17726, 8750, 17731, 8691, 17737, 8526, 17738, 8514, 17739, 8695, 17860, 8476, 17865, 8636, 17868, 8435, 18015, 8435, 18016, 8634] },
      p53desmond: { 0: [1135343255, [-0.575518051698355, -1, -0.18640705587939085, 0.575518051698355, 1, 0.18640705587939085]] },
      p53desmondh: { 0: [3664413896, [-0.575273903622547, -1, -0.18628498184148687, 0.575273903622547, 1, 0.18628498184148687]] },
      p53lily: { 0: [2785932401, [-0.5825983458967864, -1, -0.21936704611346783, 0.5825983458967864, 1, 0.21936704611346783]] },
      p53lilyh: { 0: [3736010093, [-0.5824762718588824, -1, -0.21936704611346783, 0.5824762718588824, 1, 0.21936704611346783]] },
      p53pim: { 0: [919599561, [-0.5304727317117832, -1, -0.18079165013580736, 0.5304727317117832, 1, 0.18079165013580736]] },
      p53pimh: { 0: [1689916072, [-0.5304727317117832, -1, -0.18091372417371135, 0.5304727317117832, 1, 0.18091372417371135]] }
    };

  /* ================================================================ THE WORLD'S PLAN (the tracker's M5; the plan's 3, 5, 8
     and 10). Read before build(): the numbers the chapter's data and every other part take from the places. Units metres,
     y up; a Mixamo body at a turn of 0 faces +z; the lens at a yaw of 0 looks -z.
     A SIMPLE TWO-STAR HOTEL IN A SMALL TOWN IN THAILAND (Chad's tap, R3: "Thailand, a small town"), never named (its sign
     says only HOTEL and its Thai word, drawn into a picture). FOUR POCKET WORLDS, each drawn only while the lens is in it
     (worldTick: each place's group shown by where the lens stands), the three where he stands in play 60 m apart along z
     (so the walk test's flood stays small), room 214, which only films see, 200 m out along x:
       THE THIRD FLOOR at the origin: a long tiled corridor (x -0.95..0.95, z 3.2 at the lift's end down to -17.0 at the
                 fire stairs' door), the rooms' doors on both sides (odd on the left, even on the right), the lift at its +z
                 end (its car behind its doors, z 3.26..4.86), tube lights down its middle; HIS ROOM 304 behind the second
                 door on the right (the bay z -6.4..-2.4, x 1.07..6.0): two narrow beds, the lamp between them, the desk and
                 the television, the air conditioner, the window and the town through a gap in its curtains, the far chedi
       THE FIFTH FLOOR 60 m along -z (z0 -60): the same corridor (real hotels' floors are the same: the plan's 13), its doors
                 501 to 508, 508 the last on the right beside the fire stairs' door, the housekeeping trolley left outside
                 506, the water dispenser by the lift; 508 itself the same room as 304, dark
       THE STREET AND THE LOBBY 60 m along +z: the hotel's narrow face of six storeys, its sign, the spirit house at its
                 door, the forecourt, the road, the minimart across it, the power lines; the lobby behind its glass (the
                 counter and Pim's stool, the Buddha's shelf high behind it, the clock, the key board, the television and its
                 sofas, the ceiling fan), the lift in its back wall
       ROOM 214 200 m along +x: the same room, its light on (ending A and B)
     WHAT b_world.js SETS IN THE HEAD'S DATA (the places decide it): the spawn (in 304, looking at the window), the decision's
     anchor (the lobby's lift, where the question opens as its doors do), the bounds of what he walks (the two floors he
     walks), and the models of the game the places stand, declared with their reasons (v17.4) */
  const FL3 = { x: 0, z: 0 }, FL5 = { x: 0, z: -60 }, LOB = { x: 0, z: 60 }, R214 = { x: 200, z: 0 };
  const COR = { x0: -0.95, x1: 0.95, zl: 3.2, ze: -17.0, h: 2.55, wall: 0.12 };   // a floor's corridor, in its own frame (z from the floor's z0)
  const BAYS = [[1.6, -2.4], [-2.4, -6.4], [-6.4, -10.4], [-10.4, -14.4]];            // the rooms' bays along the corridor (z top, z bottom)
  const DOOR_W = 0.9, DOOR_H = 2.1;
  const doorZ = (i) => BAYS[i][1] + 0.8;                                             // each room's door near its bay's far end (the bathroom by the entry)
  const CAR = { x0: -0.8, x1: 0.8, z0: COR.zl + COR.wall, z1: COR.zl + COR.wall + 1.6, h: 2.35 };   // the lift's car behind its doors, in the floor's frame
  const RIN = { x0: COR.x1 + COR.wall, x1: 6.0, h: 2.6 };                            // a room's inside across x (its bay's z inside the walls)
  const WORLD_AT = {
    /* his first place in 304: between the beds' feet and the desk, looking at the window (the town and the far chedi) */
    spawn: { x: 4.0, z: -3.7, ry: -Math.PI / 2 },
    /* the question opens in the lobby's lift as its doors open (the plan's 7): the engine's anchor */
    ask: { x: LOB.x, z: LOB.z - 8.6 }
  };
  Object.assign(DATA.spawn, { x: FL3.x + WORLD_AT.spawn.x, z: FL3.z + WORLD_AT.spawn.z, rot: WORLD_AT.spawn.ry });
  Object.assign(DATA.shrine, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z });
  Object.assign(DATA.ghostHome, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z });
  /* (the two floors he walks and the lobby's lift, where the question opens: the lobby itself and the films' places stand
     outside them, where nothing walks; its back wall is the bounds' edge, so the decision's anchor is just inside) */
  Object.assign(DATA.bounds, { minX: COR.x0 - 0.3, maxX: RIN.x1 + 0.3, minZ: FL5.z + COR.ze - 0.3, maxZ: LOB.z - 9.0 + 0.6 });
  /* the models of the game the places stand (each of episode 4; none of episodes 1 to 3: `reuse` stays empty), and why each
     is the thing itself */
  const WORLD_REUSE = {
    /* (R10: the street made real: a parked pickup and a sedan at the kerbs, a mango tree on the far pavement, a palm over
       the roofs, each a real model the game has, never one built in code: v24.20) */
    e4truck: "a white double-cab pickup parked at the far kerb by the minimart (every small Thai town's car): episode 4 chapter 1's yard pickup, red dust to its sills, the same model",
    e4sedanfar: "a sedan parked at the near kerb past the hotel's neighbours: episode 4 chapter 1's taxi street sedan, its far level, in a dark paint of its own here",
    e4mango: "a mango tree on the far pavement between the minimart and the next row: episode 4 chapter 1's mango",
    e4palm1: "a coconut palm behind the two-storey row, its crown over the roofs: Chad's palm of episode 4 chapter 1",
    e4moto: "the motorbikes parked along the hotel's forecourt and outside the minimart (a Thai town's street at night): episode 4 chapter 1's underbone with its front basket, its own paint each",
    /* (R6, Chad: "I think inside the spirit house, the statue should not look like the buddha, it should look more like a
       nang kwak or something similar") */
    e4nangkwak: "Chad's own Nang Kwak, seated in the spirit house's niche in place of the figure Meshy made there, which looked like a seated Buddha (a spirit house does not hold one); met before on the first master's altar in episode 4 chapter 1, 12 cm on her base there, 24 cm here"
  };
  for (const k of Object.keys(WORLD_REUSE)) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  Object.assign(DATA.reuseInEpisode, WORLD_REUSE);
  /* THE HOTEL'S THINGS made at Meshy (M4), by the keys THINGS lands them under (masters/v31.0/props/keys.json; keys.py adds a
     landed one to `assets`): each stood now at its place with an invisible stand-in for its collision, drawn the moment its
     file is in the build, so nothing moves when it lands (v4.7). A key not made yet is simply never drawn (v21.16) */
  /* (the two bags are one model, his navy duffel; Desmond's is drawn a dark slate by its own tint in place(): one file, never
     seen together; the key tag is not made: a key not made is never drawn) */
  const WK = { spirit: 'w53spirit', trolley: 'w53trolley', plant: 'w53plant', bag: 'w53bag', dbag: 'w53bag', keytag: 'w53key', bed: 'w53bed' };
  /* (R10) the bed made at Meshy: turned so its headboard is against the beds' far wall (zb), by its photograph */
  const BED_RY = 0;

  function build(ctx) {
    /* ================================================================ THE MACHINERY, COPIED (masters/v31.0/assemble.py
       pins episode 5 chapter 1's file by its sha1; chapters are copied, not bundled: v6.11). Its build's head: the engine's
       kit taken from ctx, the TDZ law's declarations, the speed-ups' switches (v26.11), the small helpers */
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,
            assetBytes, rescueTextures, getState, startDecision, worldSfx, warmSounds, soundOff, unifySkeletons,
            makeHellNote, HEAD_RE } = ctx;

    /* (the v21.1 TDZ law: everything a builder or a frame asks for is declared up here, before anything is built) */
    const owned = [];
    let alive = true;
    const parsedGlb = new Map();
    let parsePend = 0;                                   // (R51: models being unpacked now: stage.ready waits for none)
    const madeTex = [];
    const tex = (t) => { madeTex.push(t); return t; };
    const noteTex = tex(makeHellNote());                  // the contract wants one (the engine's note prop reads it at boot)
    const mats = [];
    const M = (o) => { const m = new THREE.MeshStandardMaterial(o); mats.push(m); return m; };
    const B = (o) => { const m = new THREE.MeshBasicMaterial(o); mats.push(m); return m; };   // unlit: a glow, a painted layer
    /* ONE PASS FOR A FLAT CARD (v26.11, the speed-ups' first: no memory made and thrown away each frame). three draws a
       see-through two-sided material in two passes, its back faces and then its front faces, and looks its program up
       again before each (renderObject sets material.needsUpdate both times: two look-ups a card a frame, each a
       hundred-field object built and thrown away, and a draw that paints nothing). A card that is ONE FLAT FACE is wholly
       front or wholly back to any eye, so of the two passes one draws nothing and the other draws every triangle in the
       geometry's own order; one pass (forceSinglePass) draws the same triangles in the same order, and an unlit material
       that reads no normal (MeshBasicMaterial with no envMap) shades them the same. Only such cards are given it, where
       they are made (the sun's rays, the taper's flame, the place to kneel), and each is checked when the world is built
       (onePassCheck): a material given it whose every user is not one flat plain card is drawn as three draws it, and the
       console says so. `?opt=onePass:0` draws all of them as three does: the proof compares the two pixel for pixel. */
    const ONEPASS = !ctx.opt || ctx.opt('onePass');
    /* NO LIST MADE AND THROWN AWAY EACH FRAME (v26.11): where a frame made a new list or a new turn to hold numbers it had
       (a hand's resting finger turns, two lists joined to walk them), it keeps one and fills it again: the same numbers
       copied into it in the same order, so every turn laid after it is the same to the bit. `?opt=noGarbage:0` makes
       them anew as before (the proof compares every bone of every body, the two ways) */
    let NOGARB = !ctx.opt || ctx.opt('noGarbage');                   // (a probe turns it over in one page: stage.garb)
    /* A BONE'S ANGLES WORKED OUT WHEN THEY ARE READ (v26.11, the speed-ups' second: the bones' arithmetic without the
       machinery's overhead). three keeps every object's turn twice, as a quaternion and as three angles, and each time the
       quaternion changes it works the angles out again at once (Object3D's onQuaternionChange: a rotation matrix and an
       arcsine and two arctangents). A body's bones turn thousands of times a frame (every take writes each one, every pose
       laid after it turns it again) and nothing ever reads their angles: the matrices are made from the quaternion. So a
       bone's quaternion only marks its angles stale, and they are worked out, by three's own setFromQuaternion on the same
       quaternion, the moment anything reads or writes any of them: every read gives the very numbers the old way held, and
       a write to one angle finds the others as the old way had them. Proved by every angle read both ways after the same
       turns (stage.lazyProof) and every bone compared. `?opt=lazyRot:0` leaves three's way */
    const LAZYROT = !ctx.opt || ctx.opt('lazyRot');
    const FASTTWINS = !ctx.opt || ctx.opt('fastTwins');               // (the seams' twins found by whole-number cells: twinsFast)
    const FASTSKIN = !ctx.opt || ctx.opt('fastSkin');                 // (a posed vertex with each bone's matrix made once a pose: skinVertex)
    const SHEETONCE = !ctx.opt || ctx.opt('sheetOnce');               // (a body's sheet set up once, never uploaded again for nothing: c_cast.js sheetOf)
    const KEEPSHARED = !ctx.opt || ctx.opt('keepShared');             // (a film's full body gives back only what no other body draws: c_cast.js fullOff)
    function lazyRot(o) { if (LAZYROT) lazyInstall(o); }
    const LAZY = new WeakSet();
    function lazyInstall(o) {
      const q = o.quaternion, e = o.rotation;
      if (!q || !e || LAZY.has(e)) return;
      let dirty = false, x = e._x, y = e._y, z = e._z, order = e._order;
      const sync = () => { dirty = false; e.setFromQuaternion(q, undefined, false); };
      Object.defineProperty(e, '_x', { get() { if (dirty) sync(); return x; }, set(v) { if (dirty) sync(); x = v; }, configurable: true });
      Object.defineProperty(e, '_y', { get() { if (dirty) sync(); return y; }, set(v) { if (dirty) sync(); y = v; }, configurable: true });
      Object.defineProperty(e, '_z', { get() { if (dirty) sync(); return z; }, set(v) { if (dirty) sync(); z = v; }, configurable: true });
      Object.defineProperty(e, '_order', { get() { if (dirty) sync(); return order; }, set(v) { if (dirty) sync(); order = v; }, configurable: true });
      LAZY.add(e);
      q._onChange(() => { dirty = true; });
    }
    /* (a probe's: the angles back to three's own way on this object, the numbers as they stand) */
    function lazyUninstall(o) {
      const q = o.quaternion, e = o.rotation;
      if (!q || !e || !LAZY.has(e)) return;
      const x = e._x, y = e._y, z = e._z, order = e._order;
      delete e._x; delete e._y; delete e._z; delete e._order;
      e._x = x; e._y = y; e._z = z; e._order = order;
      LAZY.delete(e);
      q._onChange(() => { e.setFromQuaternion(q, undefined, false); });
    }
    /* (the proof, for a probe: pairs of objects, one turned the old way and one the new, put through the same long string
       of turns and reads, every read and every quaternion compared bit for bit; then every bone of every body read
       against its angles worked out afresh from its quaternion. Answers the count of numbers compared and of those
       that differed) */
    function lazyProof(seed = 1, steps = 4000) {
      let r = seed >>> 0; const rnd = () => ((r = (r * 1664525 + 1013904223) >>> 0) / 4294967296);
      const same = (a, b) => Object.is(a, b);
      let n = 0, bad = 0; const chk = (a, b) => { n++; if (!same(a, b)) bad++; };
      const A = [], Bq = [];
      for (let i = 0; i < 6; i++) { const a = new THREE.Object3D(), b = new THREE.Object3D(); lazyInstall(b); A.push(a); Bq.push(b); }
      const tq = new THREE.Quaternion(), te = new THREE.Euler(), ax = new THREE.Vector3(), arr = [0, 0, 0, 0], orders = ['XYZ', 'YXZ', 'ZXY', 'ZYX', 'YZX', 'XZY'];
      for (let k = 0; k < steps; k++) {
        const i = Math.floor(rnd() * A.length), a = A[i], b = Bq[i], op = Math.floor(rnd() * 12);
        const v = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1], ang = (rnd() * 2 - 1) * 3.2;
        tq.set(v[0], v[1], v[2], v[3]).normalize();
        for (const o of [a, b]) {
          if (op === 0) o.quaternion.copy(tq);
          else if (op === 1) o.quaternion.slerp(tq, 0.37);
          else if (op === 2) o.quaternion.premultiply(tq);
          else if (op === 3) { arr[0] = tq.x; arr[1] = tq.y; arr[2] = tq.z; arr[3] = tq.w; o.quaternion.fromArray(arr); }
          else if (op === 4) o.rotation.x = ang;
          else if (op === 5) o.rotation.y = ang;
          else if (op === 6) o.rotation.set(ang, -ang * 0.5, ang * 0.25, orders[k % 6]);
          else if (op === 7) o.rotation.reorder(orders[(k + 3) % 6]);
          else if (op === 8) o.quaternion.setFromAxisAngle(ax.set(v[0], v[1], v[2]).normalize(), ang);
          else if (op === 9) o.rotateY(ang);
          else if (op === 10) o.quaternion.invert();
          else o.lookAt(v[0] * 5, v[1] * 5, v[2] * 5);
        }
        if (rnd() < 0.5) { chk(a.rotation.x, b.rotation.x); chk(a.rotation.y, b.rotation.y); chk(a.rotation.z, b.rotation.z); chk(a.rotation.order, b.rotation.order); }
        chk(a.quaternion.x, b.quaternion.x); chk(a.quaternion.y, b.quaternion.y); chk(a.quaternion.z, b.quaternion.z); chk(a.quaternion.w, b.quaternion.w);
      }
      for (let i = 0; i < A.length; i++) { const a = A[i], b = Bq[i]; const ea = a.rotation.toArray(), eb = b.rotation.toArray(); for (let j = 0; j < 4; j++) chk(ea[j], eb[j]);
        a.updateMatrix(); b.updateMatrix(); for (let j = 0; j < 16; j++) chk(a.matrix.elements[j], b.matrix.elements[j]); }
      let bones = 0, boneBad = 0;
      world.traverse(o => { if (!o.isBone || !LAZY.has(o.rotation)) return; bones++; te.setFromQuaternion(o.quaternion, o.rotation.order, false);
        if (!same(te.x, o.rotation.x) || !same(te.y, o.rotation.y) || !same(te.z, o.rotation.z)) boneBad++; });
      return { compared: n, differed: bad, lazyBones: bones, bonesDiffering: boneBad };
    }
    function flatCard(g) {
      const p = g && g.attributes && g.attributes.position; if (!p || (g.morphAttributes && g.morphAttributes.position)) return false;
      const ix = g.index ? g.index.array : null, n = ix ? ix.length : p.count;
      let have = false, nx = 0, ny = 0, nz = 0, ax = 0, ay = 0, az = 0, off = 0, size = 0;
      for (let t = 0; t + 2 < n; t += 3) {
        const a = ix ? ix[t] : t, b = ix ? ix[t + 1] : t + 1, c = ix ? ix[t + 2] : t + 2;
        const Ax = p.getX(a), Ay = p.getY(a), Az = p.getZ(a), ux = p.getX(b) - Ax, uy = p.getY(b) - Ay, uz = p.getZ(b) - Az, wx = p.getX(c) - Ax, wy = p.getY(c) - Ay, wz = p.getZ(c) - Az;
        const cx = uy * wz - uz * wy, cy = uz * wx - ux * wz, cz = ux * wy - uy * wx, L = Math.hypot(cx, cy, cz);
        if (!(L > 1e-12)) continue;
        if (!have) { nx = cx / L; ny = cy / L; nz = cz / L; ax = Ax; ay = Ay; az = Az; have = true; }
        if ((cx * nx + cy * ny + cz * nz) / L < 0.999999) return false;                    // (a triangle facing another way)
        for (let k = 0; k < 3; k++) { const X = Ax + (k === 1 ? ux : k === 2 ? wx : 0), Y = Ay + (k === 1 ? uy : k === 2 ? wy : 0), Z = Az + (k === 1 ? uz : k === 2 ? wz : 0);
          off = Math.max(off, Math.abs((X - ax) * nx + (Y - ay) * ny + (Z - az) * nz)); size = Math.max(size, Math.hypot(X - ax, Y - ay, Z - az)); }
      }
      return have && off <= 1e-6 * Math.max(size, 1e-6);
    }
    function onePassCheck() {
      const users = new Map();
      world.traverse(o => { if (!o.material) return; for (const m of [].concat(o.material)) if (m && m.forceSinglePass) { if (!users.has(m)) users.set(m, []); users.get(m).push(o); } });
      for (const [m, os] of users) {
        const bad = !m.isMeshBasicMaterial || !!m.envMap ? m.type : (os.find(o => !o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.isBatchedMesh || !flatCard(o.geometry)) || null);
        if (!bad) continue;
        m.forceSinglePass = false;
        console.warn('onePass: a material given one pass is drawn in two (' + (typeof bad === 'string' ? bad : (bad.name || bad.type) + ' is not one flat plain card') + ')');
      }
      return users.size;
    }
    const wallNow = () => performance.now() / 1000;
    const have = (key) => DATA.assets.includes(key);      // a thing is asked for only once its file is in the build
    const waiting = new Set();                            // the keys the world names that have not landed yet (stage.info)
    const c01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), smo = (k) => k * k * (3 - 2 * k), sgk = (t, a, b) => c01((t - a) / (b - a));
    const lp = (a, b, k) => a + (b - a) * k, lp3 = (a, b, k) => [lp(a[0], b[0], k), lp(a[1], b[1], k), lp(a[2], b[2], k)];
    const angTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
    const isNarrow = () => camera.aspect < 1;
    const TOUCHY = !!((window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window);   // (the engine's HAS_TOUCH: which words a brief gives)

    const EYE = 1.62;
    const DEG = Math.PI / 180;
    const world = new THREE.Group(); world.name = 'e5c3'; scene.add(world);
    const solids = [];
    const matProxy = M({ color: 0x8d7a66, roughness: 0.9 });
    /* a thing he cannot walk through: a box, never drawn (collision is a column from the floor: v5.03) */
    const solidBox = (w, h, d, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matProxy);
      m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; world.add(m); solids.push(m); return m;
    };
    /* a solid by its two corners on the floor */
    const solidXZ = (x0, z0, x1, z1, h = 2.2) => solidBox(Math.abs(x1 - x0), h, Math.abs(z1 - z0), (x0 + x1) / 2, h / 2, (z0 + z1) / 2);

    /* ------------------------------------------------- one parse per asset, many of one, a model stood (chapter 3's own,
       as episode 4 and episode 5's chapters copied them), and the merged pieces of what never moves */
    function parseOnce(key) {
      if (!parsedGlb.has(key)) {
        parsedGlb.set(key, assetBytes(key).then(BUF => new Promise((res, rej) =>
          new GLTFLoader().parse(BUF, '', (gltf) => {
            rescueTextures(gltf, BUF);
            if (unifySkeletons) unifySkeletons(gltf.scene);
            mendTwins(key, gltf.scene);
            res({ scene: gltf.scene, animations: gltf.animations });
          }, rej))));
      }
      const pr = parsedGlb.get(key); parsePend++;
      pr.then(() => setTimeout(() => { parsePend--; }, 0), () => { parsePend--; });
      return pr;
    }
    /* (v24.17) Chad's Nang Kwak is bronze, about 0.8 metal by its own metal-roughness sheet, and a metal shows only what
       it reflects: under the scene's environment at 0.05 she drew as a black silhouette on the tray and the altar
       (photographed), where the bag's own view shows her warm bronze. The pickup's lift (v24.16), held to her metal: the
       material is shared by her two copies, so both read as the same piece */
    /* (v24.29) THE LIFT IS DRAWN NOW (tools/patchthree.mjs: three ignored a material's envMapIntensity under the scene's
       environment, so the 10 written here never reached a pixel and she stayed the black silhouette above). Drawn as
       written, 10 x 0.05 = 0.5 of the room washed the shop's bronze and gold to pale silver; photographed on a phone at
       0.05 / 0.08 / 0.12 / 0.18 / 0.25 the images read bronze-gold at 0.12-0.18 and pale from 0.25 — episode 3's own
       bracket for its Buddha images (BUDDHA_ENV 0.15) — so a piece takes 3 (0.15). A vehicle's paint and chrome take k 2
       (0.1: silver reads silver and red red, where 0.18 up washed the sedan white) */
    function bronzeLift(o, k = 3) { for (const mt of [].concat(o.material)) if (mt && mt.metalnessMap && 'envMapIntensity' in mt) mt.envMapIntensity = k; }
    /* (v24.22) MANY OF ONE MODEL: a real model stood at many places as InstancedMeshes — one per mesh of the file, the
       file's own node transform folded into every instance — so a shop full of stock costs a draw a kind a place, never a
       draw a piece. `list`: [{ x, y, z, ry, rx, rz, s }] in `parent`'s frame, turned ry about y, then rx about its own x
       (a lean back, a lying down), then rz about its own z. Its gold, bronze and copper are metal and show only what they
       reflect: the pickup's lift (bronzeLift). The instances are `owned`, so dispose frees their buffers */
    const _mq = new THREE.Quaternion(), _me = new THREE.Euler(0, 0, 0, 'YXZ'), _mp = new THREE.Vector3(), _ms = new THREE.Vector3(), _mm = new THREE.Matrix4();
    /* (v24.22) NEAR AND FAR. A stock file carries its piece twice: `<key>_near` as it was made, `<key>_far` a light level
       of the same surface (a cased piece's front baked onto its own geometry, tools/planarfar.mjs; a statue cut by
       tools/lodpair.mjs). Each place stands both and draws the near level only while its nearest piece would fill more
       than STOCK_NEAR of the frame's height (`stockLod`, every frame World S is shown): measured on the first build, the
       phone's widest look into the shop drew 406k triangles, three quarters of them pieces a few pixels tall at their
       full 2–12k. A file with no levels stands as it is, always */
    const stockLods = [], STOCK_NEAR = 0.04;
    /* (v24.36) `done`, if given, is handed every InstancedMesh made, once they stand (the samnak's cabinets shake theirs
       with the room and put their stand-ins away); without it, as before */
    function manyOf(key, list, parent, size = 0.06, done = null) {
      if (!list.length) return;
      parseOnce(key).then(({ scene: src }) => {
        if (!alive) return;
        src.updateMatrixWorld(true);
        const lv = { near: [], far: [] }, made = [];
        src.traverse(o => {
          if (!o.isMesh) return;
          const mat = o.material.clone(); mats.push(mat); bronzeLift({ material: mat });
          const im = new THREE.InstancedMesh(o.geometry, mat, list.length);
          list.forEach((it, i) => {
            _me.set(it.rx || 0, it.ry || 0, it.rz || 0, 'YXZ'); _mq.setFromEuler(_me);
            _mm.compose(_mp.set(it.x, it.y, it.z), _mq, _ms.setScalar(it.s || 1)).multiply(o.matrixWorld);
            im.setMatrixAt(i, _mm);
          });
          im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere();
          im.castShadow = false; im.receiveShadow = true; im.name = 'stock:' + key;
          parent.add(im); owned.push(im); made.push(im);
          if (/_far$/.test(o.name)) lv.far.push(im); else if (/_near$/.test(o.name)) lv.near.push(im);
        });
        if (lv.near.length && lv.far.length) {
          /* the place's sphere in the world: the middle of its pieces and the farthest of them from it; and the size of
             its pieces on the shelf (the file's own height times their largest scale) */
          const c = new THREE.Vector3(); for (const it of list) c.add(_mp.set(it.x, it.y, it.z)); c.divideScalar(list.length);
          let r = 0; for (const it of list) r = Math.max(r, c.distanceTo(_mp.set(it.x, it.y, it.z)));
          parent.updateMatrixWorld(true); parent.localToWorld(c);
          const sMax = list.reduce((a, it) => Math.max(a, it.s || 1), 0);
          for (const im of lv.near) im.visible = false;                  // the far level until the first frame asks
          stockLods.push({ near: lv.near, far: lv.far, c, r: r + 0.05, size: size * sMax, on: false });
        }
        if (done) done(made);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
    }
    const _sl = new THREE.Vector3();
    function stockLod() {
      if (!stockLods.length) return;
      camera.getWorldPosition(_sl);
      const span = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      for (const L of stockLods) {
        const d = Math.max(0.05, _sl.distanceTo(L.c) - L.r), on = L.size / (d * span) > STOCK_NEAR;
        if (on === L.on) continue;
        L.on = on;
        for (const im of L.near) im.visible = on;
        for (const im of L.far) im.visible = !on;
      }
    }
    /* A SEAM'S TWINS MOVE AS ONE (v24.5, found by the photographs of Pong's head: a hair-thin dark line ran across the
       room's floor from behind his arm to the far wall). One vertex of his trousers, at his right hip, is weighted wholly
       to his LEFT KNEE while its two twins at the same place (a seam's copies) follow his hips — sat cross-legged, his
       knee carries it a metre off and three triangles of a 2 cm cap stretch into a needle across the floor. Twins at one
       place must deform as one: a vertex whose twins agree on a bone it carries no weight on at all takes their weights.
       Once a file, on the parse every clone shares; how many each file needed is kept (`stage.mends`) */
    const twinMends = {}, twinFound = {}; let twinLog = null;      // (twinFound: what the search had to find in this session, for tools/twins.mjs: nothing, while the table holds every file)
    const twinPrint = (m, ...L) => { let h = 2166136261; const on = (x) => { h = Math.imul(h ^ x, 16777619); }; for (const a of L) { const A = a.array, b = new Uint8Array(A.buffer, A.byteOffset, A.byteLength), N = b.length & ~3; if (A.byteOffset & 3) for (let i = 0; i < N; i += 4) on(b[i] | b[i + 1] << 8 | b[i + 2] << 16 | b[i + 3] << 24); else { const w = new Uint32Array(A.buffer, A.byteOffset, N >> 2); for (let i = 0; i < w.length; i++) h = Math.imul(h ^ w[i], 16777619); } for (let i = N; i < b.length; i++) on(b[i]); on(a.count); } const B = m.skeleton ? m.skeleton.bones : []; for (const o of B) on(B.indexOf(o && o.parent)); return h >>> 0; };
    function mendTwins(key, root) {
      let n = 0, mk = -1;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return; mk++;
        const g = m.geometry, pa = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
        if (!pa || !si || !sw) return;
        let mine = 0;
        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS53[key] && TWINS53[key][mk];
        if (row && row[0] === print) { const b = row[1]; if (g.boundingBox === null) g.boundingBox = new THREE.Box3(); g.boundingBox.min.set(b[0], b[1], b[2]); g.boundingBox.max.set(b[3], b[4], b[5]);
          for (let a = 2; a < row.length; a += 2) for (let q = 0; q < 4; q++) { si.setComponent(row[a], q, si.getComponent(row[a + 1], q)); sw.setComponent(row[a], q, sw.getComponent(row[a + 1], q)); } const k = (row.length - 2) / 2; n += k; if (k) { si.needsUpdate = true; sw.needsUpdate = true; } return; }
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3 * Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z);   // ~2.5 mm on a body
        const bones = m.skeleton ? m.skeleton.bones : [], near = (a, b2) => { const A = bones[a], B = bones[b2];
          return !A || !B || A === B || A.parent === B || B.parent === A; };   // a joint's own boundary is never mended
        if (!(tol > 0)) return;
        twinLog = [print, [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z]]; const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1; if (fast >= 0) (twinFound[key] = twinFound[key] || {})[mk] = twinLog;
        if (fast >= 0) { n += fast; mine += fast; }
        else {
          const cell = (v) => Math.floor(v / tol), cells = new Map(), K = (a, b2, c) => a + ',' + b2 + ',' + c;
          for (let i = 0; i < pa.count; i++) {
            const k = K(cell(pa.getX(i)), cell(pa.getY(i)), cell(pa.getZ(i)));
            let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(i);
          }
          const dom = (i) => { let k = 0; for (let q = 1; q < 4; q++) if (sw.getComponent(i, q) > sw.getComponent(i, k)) k = q; return si.getComponent(i, k); };
          const weightOn = (i, bone) => { let w = 0; for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bone) w += sw.getComponent(i, q); return w; };
          for (let i = 0; i < pa.count; i++) {
            const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), cx = cell(x), cy = cell(y), cz = cell(z), tw = [];
            for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) for (let c = -1; c <= 1; c++) {
              const l = cells.get(K(cx + a, cy + b2, cz + c)); if (!l) continue;
              for (const j of l) if (j !== i && Math.hypot(pa.getX(j) - x, pa.getY(j) - y, pa.getZ(j) - z) <= tol) tw.push(j);
            }
            if (tw.length < 2) continue;
            const d0 = dom(tw[0]);
            if (!tw.every(j => dom(j) === d0) || weightOn(i, d0) > 0 || near(dom(i), d0)) continue;
            for (let q = 0; q < 4; q++) { si.setComponent(i, q, si.getComponent(tw[0], q)); sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
            n++; mine++;
          }
        }
        if (mine) { si.needsUpdate = true; sw.needsUpdate = true; }
      });
      if (n) twinMends[key] = n;
    }

    /* (v26.11, FASTTWINS: the speed-ups' third, the load's own work. The search above built a text key for every vertex and
       twenty-seven more for its neighbours' cells, on every vertex of every body file: 31 of the 96 seconds this box took
       to reach play. Here the same cells, of the same Math.floor(v / tol), are keyed by one exact whole number (the three
       cell numbers in mixed radix over the file's own range of cells, -0 the same as 0 as the text was), each cell's list
       in the vertices' own order, the neighbours visited in the same order, each position read once (the same doubles
       getX gives), the same distance test: so every vertex finds the same twins in the same order and is mended with the
       same weights. A file with a coordinate that is not a finite number takes the search above. `?opt=fastTwins:0`
       takes it always; the proof hashes every mended skin both ways (stage.twinHash)) */
    function twinsFast(pa, si, sw, tol, near) {
      const N = pa.count, X = new Float64Array(N), Y = new Float64Array(N), Z = new Float64Array(N), C = new Float64Array(3 * N);
      let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
      for (let i = 0; i < N; i++) {
        const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return -1;
        X[i] = x; Y[i] = y; Z[i] = z;
        const cx = Math.floor(x / tol), cy = Math.floor(y / tol), cz = Math.floor(z / tol);
        C[3 * i] = cx; C[3 * i + 1] = cy; C[3 * i + 2] = cz;
        if (cx < x0) x0 = cx; if (cx > x1) x1 = cx; if (cy < y0) y0 = cy; if (cy > y1) y1 = cy; if (cz < z0) z0 = cz; if (cz > z1) z1 = cz;
      }
      if (!(N > 0)) return 0;
      const sy = y1 - y0 + 3, sz = z1 - z0 + 3;
      if (!((x1 - x0 + 3) * sy * sz < 4503599627370496)) return -1;          // (2^52: every key an exact whole number)
      const key = (a, b2, c) => ((a - x0 + 1) * sy + (b2 - y0 + 1)) * sz + (c - z0 + 1);
      const cells = new Map();
      for (let i = 0; i < N; i++) { const k = key(C[3 * i], C[3 * i + 1], C[3 * i + 2]); let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(i); }
      const dom = (i) => { let k = 0; for (let q = 1; q < 4; q++) if (sw.getComponent(i, q) > sw.getComponent(i, k)) k = q; return si.getComponent(i, k); };
      const weightOn = (i, bone) => { let w = 0; for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bone) w += sw.getComponent(i, q); return w; };
      /* (a neighbour's key is the vertex's own plus a fixed whole number, in the old order: a, then b2, then c, each -1 to
         1; and the distance test is decided by the squares where they are clear of tol by a millionth of a millionth,
         Math.hypot only in between, so every decision is Math.hypot's own) */
      const syz = sy * sz, OFF = [], t2 = tol * tol, t2lo = t2 * (1 - 1e-9), t2hi = t2 * (1 + 1e-9);
      for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) for (let c = -1; c <= 1; c++) OFF.push(a * syz + b2 * sz + c);
      let mine = 0; const tw = [];
      for (let i = 0; i < N; i++) {
        const x = X[i], y = Y[i], z = Z[i], kc = key(C[3 * i], C[3 * i + 1], C[3 * i + 2]); tw.length = 0;
        for (let o = 0; o < 27; o++) {
          const l = cells.get(kc + OFF[o]); if (!l) continue;
          for (const j of l) { if (j === i) continue; const dx = X[j] - x, dy = Y[j] - y, dz = Z[j] - z, q = dx * dx + dy * dy + dz * dz;
            if (q > t2hi) continue; if (q < t2lo || Math.hypot(dx, dy, dz) <= tol) tw.push(j); }
        }
        if (tw.length < 2) continue;
        const d0 = dom(tw[0]);
        if (!tw.every(j => dom(j) === d0) || weightOn(i, d0) > 0 || near(dom(i), d0)) continue;
        for (let q = 0; q < 4; q++) { si.setComponent(i, q, si.getComponent(tw[0], q)); sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        twinLog.push(i, tw[0]); mine++;
      }
      return mine;
    }

    /* ------------------------------------------------- the flat's surfaces (none from a picture yet: every one is
       painted below; the table stays so the copied loaders read their own) */
    const SURF = {};
    const surfTex = new Map();
    function surfLoad(name) {
      if (!surfTex.has(name)) {
        const key = 'w4t_' + name;
        if (!have(key)) { waiting.add(key); surfTex.set(name, Promise.resolve(null)); }
        else surfTex.set(name, loadImageTexture(key, SURF[name][1]).then(t => { if (t && alive) madeTex.push(t); return alive ? t : null; }).catch(() => null));
      }
      return surfTex.get(name);
    }
    /* a material of a surface. o: tile [u, v] metres (or one number), mirror 'u' | 'v' | 'uv', clamp (one picture, laid
       once: its piece is drawn with tile = its own size), tint, basic (unlit), cut (its holes cut out), and whatever else
       a material takes */
    function surf(name, o = {}) {
      const { tile = 1, mirror = '', tint = null, gain = null, basic = false, cut = false, clampV = false, clamp = false, ...rest } = o;
      const lift = (c) => { if (gain != null) { const k = Array.isArray(gain) ? gain : [gain, gain, gain]; c.r *= k[0]; c.g *= k[1]; c.b *= k[2]; } return c; };
      const avg = lift(new THREE.Color(SURF[name][0])); if (tint != null) avg.multiply(new THREE.Color(tint));
      const base = { color: avg, ...rest };
      if (!basic) { if (base.roughness == null) base.roughness = 0.9; if (base.metalness == null) base.metalness = 0; }
      if (cut) { base.alphaTest = 0.5; base.side = THREE.DoubleSide; }
      const m = basic ? B(base) : M(base);
      surfLoad(name).then(t0 => {
        if (!t0 || !alive) return;
        const t = t0.clone(); t.needsUpdate = true; madeTex.push(t);
        const tu = Array.isArray(tile) ? tile[0] : tile, tv = Array.isArray(tile) ? tile[1] : tile;
        t.wrapS = clamp ? THREE.ClampToEdgeWrapping : /u/.test(mirror) ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
        t.wrapT = clamp || clampV ? THREE.ClampToEdgeWrapping : /v/.test(mirror) ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
        t.repeat.set(1 / tu, -1 / tv); t.offset.set(0, 1);
        m.map = t; lift(m.color.set(tint != null ? tint : 0xffffff)); m.needsUpdate = true;
      });
      return m;
    }
    /* a surface's picture with its own holes and ONE flat colour (a fretwork painted pale grey: the cut-out is the
       picture's, the paint is not). The picture is drawn once onto a canvas and filled through its own alpha */
    function surfFlat(name, css, o = {}) {
      const { tile = 1, clampV = false, clamp = false, ...rest } = o;
      const m = M({ color: css, roughness: 0.85, metalness: 0, alphaTest: 0.5, side: THREE.DoubleSide, ...rest });
      surfLoad(name).then(t0 => {
        if (!t0 || !alive || !t0.image) return;
        const im = t0.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
        const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height);
        const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false;
        const tu = Array.isArray(tile) ? tile[0] : tile, tv = Array.isArray(tile) ? tile[1] : tile;
        t.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.wrapT = clamp || clampV ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
        t.repeat.set(1 / tu, -1 / tv); t.offset.set(0, 1); m.map = t; m.needsUpdate = true;
      });
      return m;
    }

    /* ------------------------------------------------- what never moves is merged, one mesh a material
       quad(): a flat four-cornered piece, a → b its u and a → d its v, both in metres (front: a, b, c, d anticlockwise).
       box(): six of them. geo(): any three geometry, its own UVs scaled. flush() makes the meshes. */
    const batches = new Map();
    const batchOf = (mat) => { let b = batches.get(mat); if (!b) batches.set(mat, b = { mat, p: [], n: [], u: [] }); return b; };
    function quad(mat, a, b, c, d, u0 = 0, v0 = 0) {
      const Bt = batchOf(mat);
      const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], dx = d[0] - a[0], dy = d[1] - a[1], dz = d[2] - a[2];
      const lu = Math.hypot(ax, ay, az), lv = Math.hypot(dx, dy, dz);
      let nx = ay * dz - az * dy, ny = az * dx - ax * dz, nz = ax * dy - ay * dx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const P = [a, b, c, a, c, d], U = [[u0, v0], [u0 + lu, v0], [u0 + lu, v0 + lv], [u0, v0], [u0 + lu, v0 + lv], [u0, v0 + lv]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx, ny, nz); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* a triangle (a gable's end), its UVs the wall's own metres from a */
    function tri(mat, a, b, c, u0 = 0, v0 = 0) {
      const Bt = batchOf(mat);
      const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], dx = c[0] - a[0], dy = c[1] - a[1], dz = c[2] - a[2];
      let nx = ay * dz - az * dy, ny = az * dx - ax * dz, nz = ax * dy - ay * dx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const lu = Math.hypot(ax, az) || Math.hypot(ax, ay, az), hu = Math.hypot(dx, dz);
      const U = [[u0, v0], [u0 + lu, v0 + ay], [u0 + hu, v0 + dy]];
      [a, b, c].forEach((p, i) => { Bt.p.push(p[0], p[1], p[2]); Bt.n.push(nx, ny, nz); Bt.u.push(U[i][0], U[i][1]); });
    }
    /* a flat piece of any number of corners (anticlockwise from its front), its UVs true metres: u along its first edge,
       v up the piece. A hip roof's trapezoid drawn as a quad() would squeeze its tiles toward the hip. */
    function planar(mat, pts, u0 = 0, v0 = 0) {
      const Bt = batchOf(mat), a = pts[0], b = pts[1], c = pts[2];
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], ul = Math.hypot(ux, uy, uz) || 1, ex = ux / ul, ey = uy / ul, ez = uz / ul;
      let nx = uy * (c[2] - a[2]) - uz * (c[1] - a[1]), ny = uz * (c[0] - a[0]) - ux * (c[2] - a[2]), nz = ux * (c[1] - a[1]) - uy * (c[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const vx = ny * ez - nz * ey, vy = nz * ex - nx * ez, vz = nx * ey - ny * ex;
      for (let i = 1; i < pts.length - 1; i++) for (const q of [pts[0], pts[i], pts[i + 1]]) {
        const dx = q[0] - a[0], dy = q[1] - a[1], dz = q[2] - a[2];
        Bt.p.push(q[0], q[1], q[2]); Bt.n.push(nx, ny, nz); Bt.u.push(u0 + dx * ex + dy * ey + dz * ez, v0 + dx * vx + dy * vy + dz * vz);
      }
    }
    const floor = (mat, x0, z0, x1, z1, y = 0) => quad(mat, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], x0, -z1);
    /* an upright piece from (x0, z0) to (x1, z1): it faces the left of that way (west to east faces south) */
    const wall = (mat, x0, z0, x1, z1, y0, y1, u0 = 0) => quad(mat, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u0, y0);
    function box(mat, cx, cy, cz, w, h, d, ry = 0, top = mat, skipBottom = true) {
      const c = Math.cos(ry), s = Math.sin(ry), hw = w / 2, hh = h / 2, hd = d / 2;
      const P = (lx, ly, lz) => [cx + lx * c + lz * s, cy + ly, cz - lx * s + lz * c];
      const a = P(-hw, -hh, hd), b = P(hw, -hh, hd), e = P(hw, -hh, -hd), f = P(-hw, -hh, -hd);
      const a1 = P(-hw, hh, hd), b1 = P(hw, hh, hd), e1 = P(hw, hh, -hd), f1 = P(-hw, hh, -hd);
      quad(mat, a, b, b1, a1, 0, cy - hh); quad(mat, b, e, e1, b1, 0, cy - hh); quad(mat, e, f, f1, e1, 0, cy - hh); quad(mat, f, a, a1, f1, 0, cy - hh);
      quad(top, a1, b1, e1, f1);
      if (!skipBottom) quad(mat, f, e, b, a);
    }
    const _gm = new THREE.Matrix4(), _gv = new THREE.Vector3(), _gn = new THREE.Matrix3();
    function geo(mat, g0, m4, su = 1, sv = 1) {
      const g = g0.index ? g0.toNonIndexed() : g0, Bt = batchOf(mat);
      const pa = g.attributes.position, na = g.attributes.normal, ua = g.attributes.uv;
      _gn.getNormalMatrix(m4);
      for (let i = 0; i < pa.count; i++) {
        _gv.fromBufferAttribute(pa, i).applyMatrix4(m4); Bt.p.push(_gv.x, _gv.y, _gv.z);
        _gv.fromBufferAttribute(na, i).applyMatrix3(_gn).normalize(); Bt.n.push(_gv.x, _gv.y, _gv.z);
        Bt.u.push(ua ? ua.getX(i) * su : 0, ua ? ua.getY(i) * sv : 0);
      }
      if (g !== g0) g.dispose(); g0.dispose();
    }
    /* an upright round post from the ground (or y0) to y1 */
    function post(mat, x, z, r, y0, y1, sides = 8, r1 = r) {
      geo(mat, new THREE.CylinderGeometry(r1, r, y1 - y0, sides, 1, true), _gm.makeTranslation(x, (y0 + y1) / 2, z), 2 * Math.PI * r, y1 - y0);
    }
    /* a straight round bar between two points */
    const _ba = new THREE.Vector3(), _bb = new THREE.Vector3(), _bq = new THREE.Quaternion(), _bu = new THREE.Vector3(0, 1, 0), _bs = new THREE.Vector3(1, 1, 1);
    function bar(mat, a, b, r, sides = 6) {
      _ba.set(a[0], a[1], a[2]); _bb.set(b[0], b[1], b[2]);
      const len = _ba.distanceTo(_bb); if (len < 1e-4) return;
      _bq.setFromUnitVectors(_bu, _bb.clone().sub(_ba).normalize());
      _gm.compose(_ba.clone().add(_bb).multiplyScalar(0.5), _bq, _bs);
      geo(mat, new THREE.CylinderGeometry(r, r, len, sides, 1, true), _gm, 2 * Math.PI * r, len);
    }
    function flush(parent = world) {
      for (const Bt of batches.values()) {
        if (!Bt.p.length) continue;
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(Bt.p, 3));
        g.setAttribute('normal', new THREE.Float32BufferAttribute(Bt.n, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(Bt.u, 2));
        g.computeBoundingSphere(); g.computeBoundingBox();
        const m = new THREE.Mesh(g, Bt.mat); m.receiveShadow = false; m.castShadow = false; m.matrixAutoUpdate = false; m.updateMatrix();
        parent.add(m); owned.push(m);
      }
      batches.clear();
    }

    /* (a seeded stream, v6.15: every scatter in this chapter is the same scatter on every run. `rng` is at the file's
       foot, beside the drawn surfaces that also use it) */

    /* ------------------------------------------------- a model stood once (a tree, a seat, the parasol)
       Prepped in real metres with its origin on its base's middle (v13.1), so a place is a place; `h` fits one that
       was not (a tree from an earlier chapter) to a height. Answers the group at once; the model lands in it. */
    function stand(key, x, y, z, ry = 0, o = {}) {
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; (o.parent || world).add(g);
      if (!have(key)) { waiting.add(key); return g; }
      parseOnce(key).then(({ scene: src }) => {
        if (!alive) return;
        const m = src.clone(true);
        m.traverse(q => { if (q.isMesh) { q.castShadow = false; q.receiveShadow = false; q.material = q.material.clone(); mats.push(q.material); bronzeLift(q, o.lift || 3); } });
        if (o.h) { m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m); const k = o.h / Math.max(1e-3, bb.max.y - bb.min.y);
          m.scale.multiplyScalar(k); m.position.y -= bb.min.y * k; m.position.x -= (bb.min.x + bb.max.x) / 2 * k; m.position.z -= (bb.min.z + bb.max.z) / 2 * k; }
        if (o.s) m.scale.multiplyScalar(o.s);
        g.add(m); g.userData.model = m;
        if (o.done) o.done(m, g);
        /* a file of TWO LEVELS (props/lods.sh: nodes <key>_near and <key>_far over the same vertices): the far one is
           drawn until the piece stands taller than a twenty-fifth of the screen (lodTick, the measure many() uses) */
        const near = [], far = []; m.traverse(q => { if (q.isMesh) { if (/_far$/.test(q.name)) far.push(q); else if (/_near$/.test(q.name)) near.push(q); } });
        /* (o.near: a copy that is only ever seen close, in his hands: its full level always, and no place in the world
           for lodTick to measure) */
        if (near.length && far.length && o.near) { for (const q of far) q.visible = false; }
        else if (near.length && far.length) { g.updateWorldMatrix(true, true); const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3());
          for (const q of near) q.visible = false;
          standLods.push({ near, far, c, r: 0, size: Math.max(0.05, bb.max.y - bb.min.y), on: false, g, moves: !!o.moves }); }
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      return g;
    }
    /* every two-level thing's level, from the lens: called every frame of play, and by a film on its own clock (a cut
       chooses from the cut's own lens: v24.22). stockLod is many()'s (the copied one); this is stand()'s, the same rule */
    const standLods = [], _sl2 = new THREE.Vector3();
    function lodTick() {
      stockLod();
      if (!standLods.length) return;
      camera.getWorldPosition(_sl2);
      const span = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      for (const L of standLods) { if (L.g && L.moves) L.g.getWorldPosition(L.c).y += L.size / 2;                // (a thing the play carries about is measured where it is now)
        const d = Math.max(0.05, _sl2.distanceTo(L.c)), on = L.size / (d * span) > STOCK_NEAR;
        if (on === L.on) continue; L.on = on;
        for (const q of L.near) q.visible = on; for (const q of L.far) q.visible = !on; }
    }
    /* A HUE TURNED in a material (one soda bottle in red, orange and green; one small candle in pink and blue): the
       picture's own colour is turned about the grey axis before the light falls on it, so whites, blacks and greys
       stay as they are. A program of its own for each angle (compiled under the curtain with the rest: v14.15) */
    function hueTurn(mat, deg) {
      const a = deg * Math.PI / 180, uHue = { value: new THREE.Vector2(Math.cos(a), Math.sin(a)) };
      mat.onBeforeCompile = (sh) => { sh.uniforms.uHue = uHue;
        sh.fragmentShader = 'uniform vec2 uHue;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ vec3 hk = vec3(0.57735); vec3 hv = diffuseColor.rgb; diffuseColor.rgb = hv * uHue.x + cross(hk, hv) * uHue.y + hk * dot(hk, hv) * (1.0 - uHue.x); }'); };
      mat.customProgramCacheKey = () => 'hueTurn';
      mat.needsUpdate = true;
    }
    /* many of one thing (the copied manyOf), asked for only once its file is in the build */
    function many(key, list, parent = world, size = 0.3, done = null) {
      if (!list.length) return;
      if (!have(key)) { waiting.add(key); return; }
      manyOf(key, list, parent, size, done);
    }

    /* ================================================================ THE PEOPLE: chapter 3's machinery, as episode 4 copied
       it and mended it and episode 5's chapters carry it (one skeleton and several skins a person, the takes at weights, the
       films' poses by the clock, the feet set down by their own lowest contact, the head's and the shoulders' restraint, the
       levels by the lens, a Meshy rig's spine read as a Mixamo rig's), and its posture laws for a body sat or stood up
       straight. Every one of its laws was learned on those chapters' bodies; see its own notes. The one change
       (assemble.py EDITS): the bodies drawn without mipmaps are this chapter's (p53) and the stand-ins' as their own
       chapters drew them. */
    /* ================================================================ THE PEOPLE (the plan's §3.3, §6.1; the tracker's §5)
       Every body here was made for this chapter end to end (a reference on white in an A pose, Meshy at its highest
       settings, its rig with fingers, the library's takes and written ones: masters/v26.0/make.sh §1 to §3), prepped in
       real metres with its feet on the origin and its face along +z. Nobody is a block figure: a person is not drawn at
       all until its model has landed (v21.16).

       A PERSON is a group with the rig cloned into it and one mixer. Its takes all run, each at a weight; `take()` names
       the one that should be full and the rest ease out. A take may hold the body off its own origin (v25.5: measured
       per take, at its first moment), so each is brought back onto the person's spot as its weight rises. In a film a
       person is posed by the film's clock (`pose()`: the take and the moment, absolute, so a seek lands on the same
       picture: v6.4); in play the wall clock runs them.

       ONE SKELETON, SEVERAL SKINS (the tracker's §5 "The levels"). A person's file holds the body drawn from near by;
       `<key>m` and `<key>f` are the same body rebuilt lighter (Meshy's own remesh at 8,000 and 2,500 triangles, the
       rig laid on each by tools/riglod.mjs), and `<key>h` is the generator's own model with every triangle: for the two
       he speaks to face to face, and since v26.4 for the four seated masters and the woman lighting the candles (Chad, 13
       Nov 2026, of the brown hermit drawn from his 30,665-triangle body where he stood over him: "Why is the brown lersi
       so blocky here"; "30k triangles up close should never have been allowed"; and, told what a full body costs a
       phone: "Only the important people like ton, candle lighter female, seated masters, pho, and those that already are
       built this way can retain."). A crowd's driver takes none: its members never draw one.
       Each lighter or fuller skin is bound to the near body's own bones by name, so it
       wears every take and costs no skeleton; which one is drawn is chosen every frame from the lens (and so at a cut
       from the cut's own lens: v24.22), with a little slack so a person standing on a boundary does not flicker. */
    const people = [];
    /* NO SHRUNKEN COPIES OF A GENERATED BODY'S PAINT (v5.11's law, found again on 12 Nov: photographed on a phone's frame,
       every dark head on the turf was speckled white, a child's most of all). A generated body's sheet is hundreds of
       small patches packed edge to edge, each padded into its neighbours: black hair lies flush against white cloth.
       Every shrunken copy of the sheet averages one patch with the next, so a head drawn small is sampled from white
       and black mixed, along every seam of its hair. Plain sampling of the sheet itself never reaches past a texel,
       and the padding makes that texel the patch's own colour. Every body this chapter made (keys e4...), at every
       level; Chad's own models (Grandmaster Pho, the monk) are as he gave them and are not touched. */
    const NOMIP = /^p(53|51|5|4)/;
    /* v26.1 · A SHEET LAID OUT AGAIN WITH ROOM BETWEEN ITS CHARTS IS DRAWN WITH MIPMAPS (Chad, 12 Nov 2026: the faces
       "absolutely butchered", "really bad" on a 720p phone, "absolutely horrendous" on his own phone). Drawn without them, a
       face with more texels than the phone has pixels was SAMPLED: it sparkled and crawled as anything moved, and a still
       picture hides that. Every level of every body this chapter made is now baked into a sheet with a margin round each
       chart (masters/v26.0/people.sh REPAINT, tools/repaint.py), named `repainted`: such a sheet takes mipmaps and a
       little anisotropy, because averaging it can no longer bleed one chart into the next (v5.11's own answer). A sheet of
       any other name is drawn as it was. */
    /* (and A FACE BAKED ON A SHEET OF ITS OWN, `detail` (v26.3, Ton's: Chad, 13 Nov 2026, "the male character that the player
       keeps talking to, his face is too low res and compressed and blocky looking, improve it"). His full model kept the
       generator's flush charts (the repaint overlapped on its 310,000 triangles), so it was drawn without mipmaps, and from
       where he is talked to his face had three texels a pixel, sampled. His head's charts are baked by Blender into a 2048
       sheet of their own with a gutter round each (tools/rebake.py DETHANDS=0, masters/v26.3/make.sh), 1.6 times the
       texels, so it takes mipmaps as a repainted sheet does. Grandmaster Pho's own `detail` is his and is not touched) */
    /* A POSED VERTEX WITH EACH BONE'S MATRIX MADE ONCE A POSE (v26.11, FASTSKIN: the speed-ups' third, the load's own
       work). three's getVertexPosition multiplies a bone's world matrix by its inverse bind for every weight of every
       vertex it is asked for, and the chapter asks for every vertex of every body, at every moment it measures (the
       feet on the ground, the seats, the shins, the room round a body: several seconds of the load on this box). The
       product is the same sixteen numbers for every vertex of one pose, so it is made once a pose and a bone, by the
       same multiplyMatrices, and every vertex then takes three's own steps with it in the same order: the same base
       position (Mesh's, morphs and all), the same bind, the same weighted sum, the same inverse. `?opt=fastSkin:0` asks
       three every time; the proof reads every vertex of every body both ways (stage.skinProof) */
    const _svI = new THREE.Vector4(), _svW = new THREE.Vector4(), _svB = new THREE.Vector4(), _sv4 = new THREE.Vector4(), _svMats = new WeakMap();
    /* (25 Dec 2026, the older chapters' wait: THE POINT'S NUMBERS READ WHERE THEY LIE. Each of a point's eleven was fetched through three calls and written into a vector to be read out of it again: most of what a landing cost. They are read from the file's own lists now, by the library's own rule for each kind of
       number (skP a point's place, skI its bones, skW their weights), and every sum is the same sum in the same order: the same to the last bit (stage.skinProof; tools/probes/posesame.mjs). A body whose lists are of another kind is asked for as before) */
    const _svK = new WeakMap(); let _svQ = null, _svR = null;
    const skRow = (a, n) => { const D = a && a.isInterleavedBufferAttribute ? a.data : null, A = D ? D.array : a && a.array; if (!A || a.itemSize < n || a.isFloat16BufferAttribute) return null; const m = !a.normalized || A instanceof Float32Array ? 0 : A instanceof Uint8Array ? 255 : A instanceof Uint16Array ? 65535 : A instanceof Int16Array ? 32767 : A instanceof Int8Array ? 127 : -1; return m < 0 ? null : { A, st: D ? D.stride : a.itemSize, at: D ? a.offset : 0, m }; };
    function skRows(q) { const g = q.geometry, t = g.attributes, K = _svK.get(q); if (K && K.p === t.position && K.i === t.skinIndex && K.w === t.skinWeight) return K;
      const P = skRow(t.position, 3), I = skRow(t.skinIndex, 4), W = skRow(t.skinWeight, 4), N = { p: t.position, i: t.skinIndex, w: t.skinWeight, P, I, W, ok: !!(P && I && W && !I.m && W.m !== 32767 && W.m !== 127 && !(g.morphAttributes.position && q.morphTargetInfluences)) }; _svK.set(q, N); return N; }
    const skP = (K, i, c) => { if (!K.ok) return K.p.getComponent(i, c); const P = K.P, v = P.A[P.at + i * P.st + c]; return P.m ? Math.max(v / P.m, -1) : v; }, skI = (K, i, c) => K.ok ? K.I.A[K.I.at + i * K.I.st + c] : K.i.getComponent(i, c), skW = (K, i, c) => { if (!K.ok) return K.w.getComponent(i, c); const W = K.W, v = W.A[W.at + i * W.st + c]; return W.m ? v / W.m : v; };
    function skinMats(q) { _svQ = null;
      const S = q.skeleton, bones = S.bones, inv = S.boneInverses;
      let L = _svMats.get(q); if (!L || L.length !== bones.length) { L = bones.map(() => new THREE.Matrix4()); _svMats.set(q, L); }
      for (let b = 0; b < bones.length; b++) L[b].multiplyMatrices(bones[b].matrixWorld, inv[b]);
      return L;
    }
    function skinVertex(q, i, target, L) {
      if (_svQ !== q) { _svR = skRows(q); _svQ = q; } if (!_svR.ok) return skinAsked(q, i, target, L);
      const K = _svR, P = K.P, W = K.W, PA = P.A, WA = W.A, IA = K.I.A, p = P.at + i * P.st, a = W.at + i * W.st, b = K.I.at + i * K.I.st, B = q.bindMatrix.elements, V = q.bindMatrixInverse.elements; let x = PA[p], y = PA[p + 1], z = PA[p + 2]; if (P.m) { x = Math.max(x / P.m, -1); y = Math.max(y / P.m, -1); z = Math.max(z / P.m, -1); }
      const bx = B[0] * x + B[4] * y + B[8] * z + B[12], by = B[1] * x + B[5] * y + B[9] * z + B[13], bz = B[2] * x + B[6] * y + B[10] * z + B[14], bw = B[3] * x + B[7] * y + B[11] * z + B[15]; let tx = 0, ty = 0, tz = 0;
      for (let k = 0; k < 4; k++) { let w = WA[a + k]; if (w === 0) continue; if (W.m) w /= W.m; const M = L[IA[b + k]].elements; tx += (M[0] * bx + M[4] * by + M[8] * bz + M[12] * bw) * w; ty += (M[1] * bx + M[5] * by + M[9] * bz + M[13] * bw) * w; tz += (M[2] * bx + M[6] * by + M[10] * bz + M[14] * bw) * w; }
      const d = 1 / (V[3] * tx + V[7] * ty + V[11] * tz + V[15]); target.x = (V[0] * tx + V[4] * ty + V[8] * tz + V[12]) * d; target.y = (V[1] * tx + V[5] * ty + V[9] * tz + V[13]) * d; target.z = (V[2] * tx + V[6] * ty + V[10] * tz + V[14]) * d; return target;
    }
    function skinAsked(q, i, target, L) {
      THREE.Mesh.prototype.getVertexPosition.call(q, i, target);
      const g = q.geometry;
      _svI.fromBufferAttribute(g.attributes.skinIndex, i); _svW.fromBufferAttribute(g.attributes.skinWeight, i);
      _svB.set(target.x, target.y, target.z, 1); target.set(0, 0, 0);
      _svB.applyMatrix4(q.bindMatrix);
      for (let k = 0; k < 4; k++) { const w = _svW.getComponent(k); if (w !== 0) { const b = _svI.getComponent(k); target.addScaledVector(_sv4.copy(_svB).applyMatrix4(L[b]), w); } }
      return target.applyMatrix4(q.bindMatrixInverse);
    }
    /* (v26.11: ONCE. A body made for one film borrows the near body's sheet (addLevel), and setting it up again asked the
       chip for a second upload of the same picture with the same settings, at the film's start. A sheet this has already
       set, whose settings are still the ones it set, is left as it is: what is on the chip is what that upload would have
       put there. `?opt=sheetOnce:0` sets it again as before) */
    const SHEETED = new WeakSet();
    function sheetOf(key, t) {
      if (t.name === 'repainted' || (t.name === 'detail' && NOMIP.test(key))) {
        if (SHEETONCE && SHEETED.has(t) && t.generateMipmaps === true && t.minFilter === THREE.LinearMipmapLinearFilter && t.anisotropy === 4) return t;
        t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; SHEETED.add(t); return t; }
      if (!NOMIP.test(key)) return t;
      if (SHEETONCE && SHEETED.has(t) && t.generateMipmaps === false && t.minFilter === THREE.LinearFilter) return t;
      SHEETED.add(t);
      return noMip(THREE, t);
    }
    /* (the children's runs and their skip too: c_crowd.js) */
    const WALKS = /^(walkdance|Run_02|Run_03|Walking)$/;                                 // (the takes that travel: the dancers' walk-dance, the children's two runs)
    /* (the full model's reach was 2.7 m until 12 Nov. Photographed at 2.55 m at both levels, on a phone's frame and a
       desktop's, magnified: no difference to be seen at that distance, and the full model is 310,000 triangles. At
       2.2 m (taken up inside 2.05, let go past 2.35, measured from the lens) it is drawn where he has walked up to
       talk, which is what it was made for: the view from his place in the line, where the woman at the bench stood
       inside the old reach, went from 832,000 triangles to 563,000. It was NOT the spawn's weight, as I first wrote:
       from the spawn Ton was already outside the old reach's own taking-up (2.51 m from the lens). That was the
       sandals behind him: c_zfx.js) */
    /* (v26.1: the near body drawn to 7 m, where it was 5.4, and the mid to 14, where it was 11.5: Chad, 12 Nov 2026, "even on
       the phone, i want a higher rendering budget". Each body's paint is laid out with margins and drawn with mipmaps
       now (sheetOf, above), and the face has three times the robe's share of each sheet: where the near body hands over,
       its face is drawn at about the mid body's own detail, so nothing pops; measured on the brown hermit, 1,091 texels a
       metre on the near face and 186 on the mid's, against a phone's 166 pixels a metre of a face at 7 m) */
    const LEVELS = [['h', 2.2], ['', 7.0], ['m', 14], ['f', Infinity]];         // each skin's suffix and how far it is drawn to
    const _pv = new THREE.Vector3(), _pq = new THREE.Quaternion(), _lens = new THREE.Vector3();
    /* the soft dark under a body (a phone draws no shadows, so a contact shadow is painted: v9.3) */
    const blobTex = (() => { const [c, x] = cnv(64); const g = x.createRadialGradient(32, 32, 2, 32, 32, 31);
      x.clearRect(0, 0, 64, 64);
      g.addColorStop(0, 'rgba(0,0,0,0.62)'); g.addColorStop(0.55, 'rgba(0,0,0,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();
    const blobGeo = new THREE.PlaneGeometry(1, 1); blobGeo.rotateX(-Math.PI / 2);        // (dispose() finds it through the world, as it finds every geometry)
    const blobMat = B({ map: blobTex, transparent: true, depthWrite: false, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const blob = (parent, w = 0.85, d = 0.7) => { const m = new THREE.Mesh(blobGeo, blobMat); m.position.y = 0.014; m.scale.set(w, 1, d); m.renderOrder = 2; parent.add(m); return m; };

    /* A WALK THAT IS NOT A LOOP, MADE ONE (o.loops: { take: [from, to, blend] }). A written take (text-to-motion) starts
       from standing and stops in mid-stride: played round, it jumps at its end. So one whole cycle of it is cut out, from
       a heel's strike to the same heel's next (tools/probes/gait.mjs reads the strikes), where the pace has settled; the
       hips' travel over that cycle is taken out evenly (the group travels: WALKS, below), and over the last `blend`
       seconds every joint is eased onto what it was doing one cycle earlier, so the end IS the start. v5.20: what is
       missing is made from what the file has. */
    const _lqa = new THREE.Quaternion(), _lqb = new THREE.Quaternion();
    function loopOf(clip, t0, t1, blend) {
      const L = t1 - t0, N = Math.max(8, Math.round(L * 30)), times = new Float32Array(N + 1); let travel = null;
      for (let i = 0; i <= N; i++) times[i] = L * i / N;
      const tracks = clip.tracks.map(tr => { const n = tr.getValueSize(), it = tr.createInterpolant(new Float32Array(n)), isQ = /\.quaternion$/.test(tr.name), hip = /Hips\.position$/.test(tr.name);
        const at = (t) => Array.from(it.evaluate(Math.max(0, Math.min(clip.duration, t))));
        const a0 = hip ? at(t0) : null, a1 = hip ? at(t1) : null;
        if (hip) travel = [a1[0] - a0[0], a1[2] - a0[2]];
        const val = (t) => { const v = at(t); if (hip) { const k = (t - t0) / L; v[0] -= (a1[0] - a0[0]) * k; v[2] -= (a1[2] - a0[2]) * k; } return v; };
        const out = new Float32Array((N + 1) * n);
        for (let i = 0; i <= N; i++) { const a = val(t0 + times[i]), w = blend > 0 ? smo(c01((times[i] - (L - blend)) / blend)) : 0;
          if (w > 0) { const b = val(t0 + times[i] - L);
            if (isQ) { _lqa.fromArray(a).slerp(_lqb.fromArray(b), w).toArray(a); } else for (let k = 0; k < n; k++) a[k] += (b[k] - a[k]) * w; }
          out.set(a, i * n); }
        return new tr.constructor(tr.name, times, out); });
      const made = new THREE.AnimationClip(clip.name, L, tracks); made.travel = travel;
      return made;
    }
    /* THE CROSS-LEGGED SEAT (v26.18: Chad, 16 Nov 2026, the morning's meeting moved inside the main hall: "Grandmaster pho
       is seated inside the main hall, waiting for the player", its inside "exactly the same as the photos"; in his
       photographs 2 to 4 of it the master sits cross-legged on the dais, in white, his lower cloth smooth over both
       knees, his right hand over the front of his lap, his left in it). o.cross seats a body so, from what its own
       file has (v5.20), and it is asked for by one person only, the hall's Grandmaster Pho: the bench's is a person of
       his own and is exactly as he was. Every step was photographed in the pose lab before the next was built, and
       three first tries were refused by photograph (the tracker's log, docs/V26.18-E4C3-HALL.md):
       1. THE TAKES ARE MIXED (crossTakes). His own floor take cannot be drawn close: its robe below the waist is a
          slab with a torn notch (one tube of cloth cannot wrap two crossed legs: v24.47), and it leans back 23
          degrees. So his hips, his legs and the bones of his robe below the waist are HELD at one moment of it
          (K.low at K.at), and everything above comes from a bench take, as it moves. His spine is given the turn that
          keeps his trunk as the bench take has it IN THE WORLD (the two takes hold his hips 27 degrees apart), and
          then his trunk is stood upright and square: over the stretch named (t0 to t1) its own frame is read (his
          left, his spine's line, his front) and turned onto a trunk leaning `lean` degrees forward (measured: his
          bench rest leans 16.5 degrees forward, 5.5 to his left and is turned 8; his bench talk leans back 6).
       2. HIS ROBE IS ENDED IN A LEVEL HEM, K.hem over the cushion (crossHem): his robe below the waist is a skin of its
          own and is not drawn; of his main skin, his legs are not drawn, nor any triangle wholly under the hem (his
          arms aside); a low point of a triangle that crosses the hem is brought up onto it, where the pose has it,
          and set back through its own skinning (a point his robe's waist bone carried is given to his spine: the hem
          is of one piece with his trunk, and NO point of him is his hip bone's). An ARM is what an arm's bones carry
          AND stands within a hand's breadth of the arm's own line: the cloth that hangs from his left arm is carried
          by it too, and is cloth. Hidden by "any point the robe carries", icicles 8 cm long hung from him.
       3. THE CLOTH OVER HIS LEGS IS MADE (masters/v26.18/pho/lapcloth.py, in Blender, on his skin as the game poses
          it; K.lap its key): laid taut on a ring under the hem and on his legs, then let settle. Its top leans with
          his trunk: it is bound here to his spine and his hips, each point's share of his spine read off its height
          under the ring and its way out from his waist's middle (so nothing rides on an attribute a pack might
          drop). It takes his robe's own look (o.look, after this), so the two are one white.
       4. HIS HANDS REST ON THE CLOTH (crossHands), by numbers read off photograph 3: where each palm's middle lies,
          the way its fingers run, how far down the cloth's fall they may follow it, where its elbow stands.
       His hip joint rides K.hips over the cushion's top (the lowest of his legs 6 mm over it), and the person's
       group stands ON the cushion's top: put() him there with its height. */
    const CROSS_LOW = /^(mixamorig:?)?(Hips|(Left|Right)(UpLeg|Leg|Foot|Toe\w*)|(Left|Right)LegGraft\w*|Skirt\w*|Cloth\w*)\./;
    const _cxA = new THREE.Vector3(), _cxB = new THREE.Vector3();
    function crossTakes(P, animations, K) {
      const Lw = animations.find(c => c.name === K.low); if (!Lw) { console.warn(P.key + ': no take ' + K.low + ' to sit cross-legged in'); return; }
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const held = [], hipQ = new THREE.Quaternion();
      for (const t of Lw.tracks) { if (!CROSS_LOW.test(t.name)) continue; const v = Array.from(t.createInterpolant(new Float32Array(t.getValueSize())).evaluate(K.at)); held.push([t, v]); if (/Hips\.quaternion$/.test(t.name)) hipQ.fromArray(v); }
      const nk = bone('Neck'), sp = bone('Spine'), la = bone('LeftArm'), ra = bone('RightArm');
      P.group.updateWorldMatrix(true, false);
      for (const name in K.takes) { const U = animations.find(c => c.name === name), A0 = P.acts[name], F = K.takes[name];
        if (!U || !A0) { console.warn(P.key + ': no take ' + name + ' to sit cross-legged with'); continue; }
        const fix = new THREE.Quaternion();
        if (nk && sp && la && ra && P.hips && P.hips.parent) { const u = new THREE.Vector3(), s = new THREE.Vector3(), N = 9, t0 = F.t0 || 0, t1 = F.t1 != null ? F.t1 : U.duration;
          for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
          for (let i = 0; i < N; i++) { A0.time = t0 + (t1 - t0) * i / (N - 1); P.mixer.update(0); P.group.updateWorldMatrix(false, true);
            nk.getWorldPosition(_cxA); P.group.worldToLocal(_cxA); sp.getWorldPosition(_cxB); P.group.worldToLocal(_cxB); u.add(_cxA.sub(_cxB).normalize());
            la.getWorldPosition(_cxA); P.group.worldToLocal(_cxA); ra.getWorldPosition(_cxB); P.group.worldToLocal(_cxB); s.add(_cxA.sub(_cxB).normalize()); }
          A0.setEffectiveWeight(0);
          u.normalize(); s.addScaledVector(u, -s.dot(u)).normalize(); const f = new THREE.Vector3().crossVectors(s, u).normalize(), Ln = (F.lean || 0) * Math.PI / 180;
          const M0 = new THREE.Matrix4().makeBasis(s, u, f), M1 = new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, Math.cos(Ln), Math.sin(Ln)), new THREE.Vector3(0, -Math.sin(Ln), Math.cos(Ln)));
          const Rg = new THREE.Quaternion().setFromRotationMatrix(M1.multiply(M0.transpose())), aw = new THREE.Quaternion(), gw = new THREE.Quaternion();
          P.hips.parent.getWorldQuaternion(aw); P.group.getWorldQuaternion(gw); const c = aw.invert().multiply(gw); fix.copy(c).multiply(Rg).multiply(c.clone().invert()); }
        const tracks = U.tracks.filter(t => !CROSS_LOW.test(t.name)).map(t => t.clone());
        for (const [t, v] of held) tracks.push(new t.constructor(t.name, [0, U.duration], v.concat(v)));
        const hT = U.tracks.find(t => /Hips\.quaternion$/.test(t.name)), sT = tracks.find(t => /Spine\.quaternion$/.test(t.name));
        if (hT && sT) { const it = hT.createInterpolant(new Float32Array(4)), inv = hipQ.clone().invert(), a = new THREE.Quaternion(), b = new THREE.Quaternion(), vals = sT.values;
          /* (F.sway: on a bench his hips rock as he talks and all of him goes with them; cross-legged his seat is planted, and
             the whole of that rocking, given to his spine, swayed his trunk 15 degrees each way: so his hips' turn is taken
             only `sway` of the way from its middle over the take) */
          const mid = new THREE.Quaternion(), sway = F.sway != null ? F.sway : 1;
          if (sway < 1) { const acc = [0, 0, 0, 0], M = 24; for (let i = 0; i < M; i++) { a.fromArray(it.evaluate(U.duration * i / (M - 1))); if (i && a.x * acc[0] + a.y * acc[1] + a.z * acc[2] + a.w * acc[3] < 0) a.set(-a.x, -a.y, -a.z, -a.w); acc[0] += a.x; acc[1] += a.y; acc[2] += a.z; acc[3] += a.w; } mid.fromArray(acc).normalize(); }
          for (let i = 0; i < sT.times.length; i++) { a.fromArray(it.evaluate(sT.times[i])); if (sway < 1) a.copy(b.copy(mid).slerp(a, sway)); b.fromArray(vals, i * 4); a.multiply(b).premultiply(fix).premultiply(inv).normalize();
            if (i && (a.x * vals[i * 4 - 4] + a.y * vals[i * 4 - 3] + a.z * vals[i * 4 - 2] + a.w * vals[i * 4 - 1]) < 0) a.set(-a.x, -a.y, -a.z, -a.w);
            a.toArray(vals, i * 4); } }
        A0.stop(); P.mixer.uncacheAction(A0.getClip());
        const clip = new THREE.AnimationClip(name, U.duration, tracks), A = P.mixer.clipAction(clip); A.enabled = true; A.setEffectiveWeight(0); A.play(); P.acts[name] = A; P.w[name] = 0; }
    }
    /* (his hands on the cloth: `top` is the cloth's height under a point of his own frame) */
    function crossHands(P, spec, top) {
      const A = armsOf(P), R = {}, rep = {}; P.restHands = null; if (!A) return null;
      const loc = (b, out) => { b.getWorldPosition(out); return P.group.worldToLocal(out); };
      for (const [sd, sg] of [['L', 1], ['R', -1]]) { const a = A[sd], sp = spec[sd]; if (!sp) continue;
        hingeOf(a, sg);
        const d = new THREE.Vector3(Math.sin(sp.yaw), 0, Math.cos(sp.yaw)), e = 0.03, x = sp.x, z = sp.z, y = top(x, z);
        if (!(y > -1)) { console.warn(P.key + ': no cloth under his ' + sd + ' hand at ' + x + ', ' + z); continue; }
        const sl = Math.max(-(sp.slope != null ? sp.slope : 0.4), Math.min(0.2, (top(x + d.x * e, z + d.z * e) - top(x - d.x * e, z - d.z * e)) / (2 * e)));
        const gx = (top(x + 0.03, z) - top(x - 0.03, z)) / 0.06, gz = (top(x, z + 0.03) - top(x, z - 0.03)) / 0.06;
        if (!isFinite(sl) || !isFinite(gx) || !isFinite(gz)) { console.warn(P.key + ': the cloth ends under his ' + sd + ' hand'); continue; }
        const f = new THREE.Vector3(d.x, sl, d.z).normalize(), n = sp.level ? new THREE.Vector3(0, -1, 0) : new THREE.Vector3(gx, -1, gz).normalize(); n.addScaledVector(f, -n.dot(f)).normalize();
        const HM = a.fingers ? null : handAxes(P, A, sd), PALM = sp.palm != null ? sp.palm : (HM ? HM.len * 0.45 : a.palm), OFF = sp.off != null ? sp.off : (HM ? Math.max(0.015, HM.depth) : 0.022);
        const Cp = new THREE.Vector3(x, y + (sp.lift || 0), z), W = Cp.clone().addScaledVector(f, -PALM).addScaledVector(n, -OFF);
        const Sh = loc(a.up, new THREE.Vector3()), lu = loc(a.fore, new THREE.Vector3()).distanceTo(Sh), lf = loc(a.hand, new THREE.Vector3()).distanceTo(loc(a.fore, new THREE.Vector3()));
        R[sd] = { W, pdir: new THREE.Vector3().fromArray(sp.pole).normalize(), f, n, fing: [] };
        if (sp.follow) { const fl = sp.follow.map(nm => P.bone[nm]).filter(b => b && b.parent === a.up.parent).map(b => ({ b, q: new THREE.Quaternion(), on: false })); if (fl.length) R[sd].fol = fl; }
        if (HM) { R[sd].fL = HM.fL; R[sd].nL = HM.nL; R[sd].aL = HM.aL; }
        rep[sd] = { palm: [x, +y.toFixed(3), z], wrist: W.toArray().map(q => +q.toFixed(3)), reach: +(W.distanceTo(Sh) / (lu + lf)).toFixed(3), slope: +sl.toFixed(2) }; }
      P.restHands = { how: 'lap', R, hold: spec.hold || null }; return rep;
    }
    /* (his robe's hem, cut in the pose he stands in now) */
    function crossHem(P, q, HEM) {
      const g = q.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, idx = g.index, n = pos.count, v = new THREE.Vector3(), bones = q.skeleton.bones;
      if (!pos || !si || !sw || !idx) return null;
      const sideB = bones.map(b => /^(mixamorig:?)?Left(Arm|ForeArm|Hand)/.test(b.name) ? 1 : (/^(mixamorig:?)?Right(Arm|ForeArm|Hand)/.test(b.name) ? 2 : 0));
      const legB = bones.map(b => /(UpLeg|Leg|Foot|Toe)/.test(b.name)), robeB = bones.map(b => /^(Skirt|Cloth)/.test(b.name)), spineI = bones.findIndex(b => /^(mixamorig:?)?Spine$/.test(b.name));
      P.group.updateWorldMatrix(true, true); P.group.updateMatrixWorld(true);
      const SM = skinMats(q), toG = new THREE.Matrix4().copy(P.group.matrixWorld).invert().multiply(q.matrixWorld), A = armsOf(P), w3 = new THREE.Vector3(), w4 = new THREE.Vector3(), w5 = new THREE.Vector3();
      const line = (sd) => { const a = A && A[sd]; if (!a) return null; const pts = [a.up, a.fore, a.hand].map(b => P.group.worldToLocal(b.getWorldPosition(new THREE.Vector3()))), tip = a.hand.children.find(c => c.isBone);
        if (tip) pts.push(P.group.worldToLocal(tip.getWorldPosition(new THREE.Vector3()))); return pts; };
      const LN = [null, line('L'), line('R')], RAD = [0.085, 0.085, 0.1];
      const near = (p, pts) => { if (!pts) return true; for (let k = 0; k < pts.length - 1; k++) { const a = pts[k], ab = w3.copy(pts[k + 1]).sub(a), t = c01(ab.dot(w4.copy(p).sub(a)) / ab.lengthSq()); if (w5.copy(a).addScaledVector(ab, t).distanceTo(p) < RAD[k]) return true; } return false; };
      const V = new Float32Array(n * 3), Y = new Float32Array(n), arm = new Uint8Array(n), leg = new Uint8Array(n), robe = new Uint8Array(n), below = new Uint8Array(n);
      for (let i = 0; i < n; i++) { skinVertex(q, i, v, SM); V[i * 3] = v.x; V[i * 3 + 1] = v.y; V[i * 3 + 2] = v.z; v.applyMatrix4(toG); Y[i] = v.y; const aw = [0, 0, 0]; let lw = 0, rw = 0;
        for (let c = 0; c < 4; c++) { const j = si.getComponent(i, c), w = sw.getComponent(i, c); if (sideB[j]) aw[sideB[j]] += w; else if (legB[j]) lw += w; else if (robeB[j]) rw += w; }
        const sd = aw[1] >= aw[2] ? 1 : 2; arm[i] = aw[sd] > 0.5 && near(v, LN[sd]) ? 1 : 0; leg[i] = lw > 0.5 ? 1 : 0; robe[i] = rw > 0.5 ? 1 : 0; below[i] = !arm[i] && (leg[i] || robe[i] || Y[i] < HEM) ? 1 : 0; }
      const a = idx.array, out = new a.constructor(a.length), acc = new Float64Array(n * 5); let m = 0, cut = 0;
      for (let i = 0; i < a.length; i += 3) { const T = [a[i], a[i + 1], a[i + 2]], nb = below[T[0]] + below[T[1]] + below[T[2]];
        if (nb === 3 || (leg[T[0]] && leg[T[1]] && leg[T[2]])) continue;
        out[m++] = T[0]; out[m++] = T[1]; out[m++] = T[2]; if (!nb) continue; cut++;
        for (const p of T) if (below[p]) for (const u of T) if (!below[u] && Y[u] >= HEM) { acc[p * 5] += V[u * 3]; acc[p * 5 + 1] += V[u * 3 + 1]; acc[p * 5 + 2] += V[u * 3 + 2]; acc[p * 5 + 3] += Y[u]; acc[p * 5 + 4] += 1; } }
      /* (a triangle with a low point that nothing it keeps can bring up is not drawn either: the cloth that ran from his sleeve to his robe below the waist) */
      let m2 = 0, dropped = 0; for (let i = 0; i < m; i += 3) { const T0 = out[i], T1 = out[i + 1], T2 = out[i + 2];
        if ((below[T0] && !acc[T0 * 5 + 4]) || (below[T1] && !acc[T1 * 5 + 4]) || (below[T2] && !acc[T2 * 5 + 4])) { dropped++; continue; } out[m2++] = T0; out[m2++] = T1; out[m2++] = T2; }
      const copyOf = (at) => { const c2 = new THREE.BufferAttribute(new at.array.constructor(n * at.itemSize), at.itemSize, at.normalized); for (let i = 0; i < n; i++) for (let k = 0; k < at.itemSize; k++) c2.setComponent(i, k, at.getComponent(i, k)); return c2; };
      const p2 = copyOf(pos), si2 = copyOf(si), sw2 = copyOf(sw), Mq = new THREE.Matrix4(), Mb = new THREE.Matrix4(), e = new Float64Array(16); let moved = 0, given = 0;
      for (let p = 0; p < n; p++) { const c = acc[p * 5 + 4]; if (!c) continue; const my = acc[p * 5 + 3] / c, k = c01((HEM - Y[p]) / Math.max(1e-6, my - Y[p]));
        v.set(V[p * 3] + (acc[p * 5] / c - V[p * 3]) * k, V[p * 3 + 1] + (acc[p * 5 + 1] / c - V[p * 3 + 1]) * k, V[p * 3 + 2] + (acc[p * 5 + 2] / c - V[p * 3 + 2]) * k);
        e.fill(0);
        if (robe[p] && spineI >= 0) { const E0 = SM[spineI].elements; for (let x = 0; x < 16; x++) e[x] = E0[x]; si2.setXYZW(p, spineI, 0, 0, 0); sw2.setXYZW(p, 1, 0, 0, 0); given++; }
        else for (let c2 = 0; c2 < 4; c2++) { const w = sw.getComponent(p, c2); if (!w) continue; const E0 = SM[si.getComponent(p, c2)].elements; for (let x = 0; x < 16; x++) e[x] += E0[x] * w; }
        Mb.fromArray(e); Mq.copy(q.bindMatrixInverse).multiply(Mb).multiply(q.bindMatrix).invert(); v.applyMatrix4(Mq); p2.setXYZ(p, v.x, v.y, v.z); moved++; }
      const g2 = new THREE.BufferGeometry(); for (const k in g.attributes) g2.setAttribute(k, k === 'position' ? p2 : (k === 'skinIndex' ? si2 : (k === 'skinWeight' ? sw2 : g.attributes[k])));
      g2.setIndex(new THREE.BufferAttribute(out.slice(0, m2), 1)); g2.boundingSphere = g.boundingSphere; g2.boundingBox = g.boundingBox; q.geometry = g2;
      return { drawn: m2 / 3, of: a.length / 3, crossing: cut, moved, given, dropped };
    }
    function crossDress(P, K, lap) {
      const skins = P.lv[1], bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const spine = bone('Spine'), rest = K.ref[0]; if (!skins || !spine || !P.hips || !P.acts[rest]) { console.warn(P.key + ': cannot be seated cross-legged (no skin, spine, hips or rest)'); return; }
      const rep = P.crossRep = {};
      /* (his rest, as he will sit in it) */
      for (const k in P.acts) { P.w[k] = k === rest ? 1 : 0; P.acts[k].setEffectiveWeight(P.w[k]); }
      P.acts[rest].time = K.ref[1]; personSettle(P); P.mixer.update(0); P.group.updateWorldMatrix(true, true); P.group.updateMatrixWorld(true);
      const robe = skins.find(q => /\(both sides\)$/.test([].concat(q.material)[0].name)), main = skins.find(q => !/\)$/.test([].concat(q.material)[0].name));
      if (robe) { if (robe.parent) robe.parent.remove(robe); skins.splice(skins.indexOf(robe), 1); }
      /* (the cloth: its points in his own frame, in metres, whatever the pack did to the file's numbers) */
      let top = () => -Infinity;
      /* (HIS BEADS: Chad, 16 Nov 2026, of this seat: "The beads get cut off". His two black strands close in a V on his
         robe below the waist, which is not drawn here: so the cloth's file carries them on again from the hem, his own
         beads laid over the cloth in a hanging loop (masters/v26.18/pho/beadtail.py: a mesh named 'beads', its points
         in his own frame, its coordinates his body sheet's). It is drawn with his body's own material and bound as the
         cloth is; a hand rests on the cloth, so the beads are not part of `top`.) */
      if (lap) { let src = null, beads = null; lap.scene.updateMatrixWorld(true);
        lap.scene.traverse(q => { if (!q.isMesh) return; if (/beads/i.test(q.name) || (q.parent && /beads/i.test(q.parent.name))) beads = beads || q; else src = src || q; });
        const C = 0.015, cells = new Map(), gI = new THREE.Matrix4().copy(P.group.matrixWorld).invert(), inv = [spine, P.hips].map(b => new THREE.Matrix4().multiplyMatrices(gI, b.matrixWorld).invert());
        for (const [from, material, name] of [[src, src && src.material, 'lap'], [beads, main && [].concat(main.material)[0], 'beads']]) { if (!from || !material || (name === 'beads' && !P.lap)) continue;
          const g0 = from.geometry, p0 = g0.attributes.position, n0 = g0.attributes.normal, n = p0.count, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4);
          const v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(from.matrixWorld);
          for (let i = 0; i < n; i++) { v.fromBufferAttribute(p0, i).applyMatrix4(from.matrixWorld); pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z;
            if (name === 'lap') { const ck = Math.round(v.x / C) * 4096 + Math.round(v.z / C), cy = cells.get(ck); if (cy === undefined || v.y > cy) cells.set(ck, v.y); }
            const w = smo(c01((v.y - (K.ringY - K.reach)) / K.reach)) * (1 - smo(c01((Math.hypot(v.x - K.middle[0], v.z - K.middle[1]) - 0.2) / 0.1)));
            si[i * 4 + 1] = 1; sw[i * 4] = w; sw[i * 4 + 1] = 1 - w;
            if (n0) { v.fromBufferAttribute(n0, i).applyMatrix3(nm).normalize(); nor[i * 3] = v.x; nor[i * 3 + 1] = v.y; nor[i * 3 + 2] = v.z; } }
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); if (n0) g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
          if (g0.attributes.uv) g.setAttribute('uv', g0.attributes.uv); g.setIndex(g0.index); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
          if (!n0) g.computeVertexNormals();
          const mesh = new THREE.SkinnedMesh(g, material); mesh.castShadow = false; mesh.receiveShadow = false; mesh.frustumCulled = false; mesh.name = name;
          P.model.add(mesh); mesh.bind(new THREE.Skeleton([spine, P.hips], inv.map(m4 => m4.clone())), new THREE.Matrix4()); skins.push(mesh); P[name] = mesh;
          rep[name] = { points: n, triangles: g0.index ? g0.index.count / 3 : n / 3 }; }
        if (P.lap) top = (x, z) => { const a = Math.round(x / C), b = Math.round(z / C); let best = -Infinity; for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) { const y = cells.get((a + dx) * 4096 + (b + dz)); if (y !== undefined && y > best) best = y; } return best; }; }
      else console.warn(P.key + ': the cloth over his legs has not landed: he is drawn without it');
      P.crossTop = top;
      if (K.hands && P.lap) { rep.hands = crossHands(P, K.hands, top); if (P.restHands) restHandsLay(P); P.group.updateWorldMatrix(true, true); }
      if (main && K.hem != null) rep.hem = crossHem(P, main, K.hem);
      armsBack(P); P.cross = K;
    }
    function mkPerson(key, x, z, ry, o = {}) {
      const P = { key, o, group: new THREE.Group(), ready: false, acts: {}, w: {}, off: {}, offY: {}, cur: o.take || 'Idle_3', fade: 0.4, win: o.win || null,
                  mixer: null, model: null, head: null, hips: null, bone: {}, lv: [null, null, null, null], lvNow: -1, force: null, members: [],
                  hidden: !!o.hidden, driver: !!o.driver, filmT: null, rate: o.rate || 1, phase: o.phase || 0, clock: (o.phase || 0) * 10, then: [],
                  span: null, gaze: null, gazeK: 0, rest: { take: o.take || 'Idle_3', win: o.win ? Object.assign({}, o.win) : null }, talkTake: o.talk || null, actN: 0 };
      P.group.position.set(x, o.y || 0, z); P.group.rotation.y = ry; P.group.visible = false; (o.parent || world).add(P.group);
      people.push(P);
      if (!have(key)) { waiting.add(key); return P; }
      if (o.cross && o.cross.lap && !have(o.cross.lap)) waiting.add(o.cross.lap);
      (o.cross && o.cross.lap && have(o.cross.lap) ? Promise.all([parseOnce(key), parseOnce(o.cross.lap)]).then(([body, lap]) => { P.lapSrc = lap; return body; }) : parseOnce(key)).then(({ scene: src, animations }) => {
        if (!alive) return;
        const m = cloneSkinned(src), skins = [];
        m.traverse(q => {
          if (q.isSkinnedMesh) { q.castShadow = false; q.receiveShadow = false; q.frustumCulled = false; skins.push(q); }
          if (q.isBone) { P.bone[q.name] = q; lazyRot(q); if (/^(mixamorig:?)?Head$/.test(q.name)) P.head = q; if (/^(mixamorig:?)?Hips$/.test(q.name)) P.hips = q; }
        });
        if (o.s) m.scale.multiplyScalar(o.s);
        for (const q of skins) for (const mm of [].concat(q.material)) if (mm && mm.map) sheetOf(key, mm.map);
        P.group.add(m); P.model = m; P.lv[1] = skins;
        P.mixer = new THREE.AnimationMixer(m);
        for (const clip0 of animations) {
          let clip = clip0;
          if (o.loops && o.loops[clip0.name]) clip = loopOf(clip0, o.loops[clip0.name][0], o.loops[clip0.name][1], o.loops[clip0.name][2]);
          /* a walk is walked ON THE SPOT here: the group is what travels (so a path is a path), and the take's own
             travel over the ground is taken out of its hips (their sway and their rise kept) */
          if (WALKS.test(clip.name)) { if (clip === clip0) clip = clip0.clone(); const tr0 = clip.tracks.find(t => /Hips\.position$/.test(t.name));
            if (tr0) { const v = tr0.values, n = v.length / 3, x0 = v[0], z0 = v[2], x1 = v[(n - 1) * 3], z1 = v[(n - 1) * 3 + 2];
              for (let i = 0; i < n; i++) { const k = n > 1 ? i / (n - 1) : 0; v[i * 3] -= (x1 - x0) * k; v[i * 3 + 2] -= (z1 - z0) * k; }
              /* (what was taken out, over the take's length, in the hips' own frame: a loop cut from a longer take has
                 handed on its share. A take that really travels is paced by this, exactly: `pace`, below) */
              (P.travel = P.travel || {})[clip.name] = [(clip.travel ? clip.travel[0] : 0) + (x1 - x0), (clip.travel ? clip.travel[1] : 0) + (z1 - z0)]; } }
          const a = P.mixer.clipAction(clip); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[clip.name] = a; P.w[clip.name] = 0;
        }
        /* A TAKE MADE FROM TWO (o.mix: [[name, upper, lower, at]]): the upper body of one take on the legs of another, held
           at one of its moments. Two of the written takes are right above the waist and wrong below it (the arms rising
           wide of photograph 12 kneel with the shins in the air: the tracker's §5), and a body's own grounded kneel is
           already in its file (v5.20: what is missing is made from what the file has). Hips and legs from `lower` at
           `at` seconds, held; everything above from `upper`, as it moves */
        if (o.mix) for (const [name, up, low, at] of o.mix) { const U = animations.find(c => c.name === up), L = animations.find(c => c.name === low);
          if (!U || !L) { console.warn(key + ': no take to mix ' + name + ' from (' + up + ', ' + low + ')'); continue; }
          const LOWER = /^(Hips|(Left|Right)(UpLeg|Leg|Foot|Toe\w*))\./, tracks = U.tracks.filter(t => !LOWER.test(t.name)).map(t => t.clone());
          for (const t of L.tracks) { if (!LOWER.test(t.name)) continue; const n = t.getValueSize(), T = t.times; let i = 0; while (i < T.length - 1 && T[i + 1] <= (at || 0)) i++;
            const v = Array.from(t.values.slice(i * n, i * n + n)); tracks.push(new t.constructor(t.name, [0, U.duration], v.concat(v))); }
          const clip = new THREE.AnimationClip(name, U.duration, tracks), a = P.mixer.clipAction(clip); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[name] = a; P.w[name] = 0; }
        if (o.cross) crossTakes(P, animations, o.cross);
        /* where each take holds the hips at its first moment (or at its window's start), from the person's own spot */
        if (P.hips) { const base = {};
          for (const name in P.acts) { for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
            P.acts[name].time = P.win && P.win[name] ? P.win[name][0] : 0; P.mixer.update(0); P.group.updateWorldMatrix(true, true);
            P.hips.getWorldPosition(_pv); P.group.worldToLocal(_pv); base[name] = [_pv.x, _pv.z, _pv.y]; }
          const ref = o.centre ? [0, 0] : (base[o.ref || 'Idle_3'] || [0, 0]);    // centre: the hips themselves on the spot (a sitter on his seat)
          for (const name in base) P.off[name] = (o.keepOff && o.keepOff.test(name)) ? [0, 0] : [base[name][0] - ref[0], base[name][1] - ref[1]];
          /* A SITTER'S SEAT (o.seat: { y: the seat's top, over: how far the hips ride above it, takes: which takes sit }):
             every sitting take holds the hips at its own height (measured: Grandmaster Pho's talk sits 3 cm lower than
             his rest), so each is brought to the one height the seat asks for, and changing take never lifts him off
             it or sinks him through it (v16.8) */
          if (o.seat) for (const name in base) if (!o.seat.takes || o.seat.takes.test(name)) P.offY[name] = base[name][2] - (o.seat.y + (o.seat.over != null ? o.seat.over : 0.1)); }
        /* SEATED BY HIS OWN BODY (Chad, 12 Nov 2026, of the monks: "their body is clipping through the seats"; v16.8: a
           sitter is seated on his posed skin). A hip joint held a fixed way over a seat seats nobody: where a rig's hip
           joints ride in its body is the rig's own (Chad's monk's sit 17 cm over his knees in every seated take he
           has, Grandmaster Pho's 6: tools/probes/sitread.mjs), and so is how long its legs are. The three monks sat
           with their hips at the middle of a chair 0.93 m deep, their shins coming down through its seat and their
           soles a hand's length under the ground. Two ways, each read from the take posed at its window's start:
           o.seat.legs ({ edge, r, apron, sole }): a man on a CHAIR. He is set down by his SOLES (the lowest of what
             rides his feet stands `sole` from the ground: a seated man's feet reach the floor, whatever the seat),
             and brought forward until his SHINS (knee joint to ankle joint, read at the seat's top and at the foot of
             its apron) stand a calf's half-thickness `r` past the seat's front face, `edge` ahead of his spot. What
             is drawn of a robe below his thighs lies in the seat, as cloth does.
           o.seat.floor ({ sink }): a man sitting CROSS-LEGGED on a seat's top, in a take made for the floor: the
             lowest of all his skin (its second hundredth: the crossed ankles go under, as episode 3's cushion has
             them) is set `sink` into the seat's top.
           (updateMatrixWorld, not updateWorldMatrix: only the former is a skinned mesh's own, and it is there that
           the matrix a posed point is brought back through is made again. Without it every point came back in the
           world's frame and was moved by the group once more: a first build of this seated the monks metres from their
           chairs, caught by the boot check's printed numbers) */
        if (P.hips && o.seat && (o.seat.legs || o.seat.floor || o.seat.down) && skins[0] && skins[0].skeleton) for (const name in P.acts) { if (o.seat.takes && !o.seat.takes.test(name)) continue;
          for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
          P.acts[name].time = P.win && P.win[name] ? P.win[name][0] : 0; P.mixer.update(0); P.model.position.set(0, 0, 0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
          const ys = [], feet = []; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();      // (25 Dec 2026: his own place turned round once, not once a point: the same each time)
          for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
            const foot = q.skeleton.bones.map(b => /^(mixamorig:?)?(Left|Right)(Foot|Toe\w*)$/.test(b.name));
            const SM = FASTSKIN ? skinMats(q) : null;
            if (o.seat.down && !o.seat.floor) { ys.length += pos.count; continue; } const K9 = skRows(q);      // (set down on his seat by seatDown, who reads him himself: here only how many points he has is asked)
            for (let i = 0; i < pos.count; i++) { if (SM) skinVertex(q, i, _pv, SM); else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld).applyMatrix4(gInv); ys.push(_pv.y);
              let fw = 0; for (let c = 0; c < 4; c++) if (foot[skI(K9, i, c)]) fw += skW(K9, i, c); if (fw >= 0.5) feet.push(_pv.y); } }
          if (ys.length < 30) { console.warn(key + ': too little skin to seat him by'); continue; }
          /* (his spot in the model's own frame: what `centre` or `ref` set for this take) */
          const oz = P.off[name] ? P.off[name][1] : 0, rec = {}; let lift = 0, fwd = 0;
          if (o.seat.floor) { ys.sort((u, v2) => u - v2); const low = ys[Math.floor(ys.length * 0.02)]; lift = (o.seat.y - (o.seat.floor.sink != null ? o.seat.floor.sink : 0.01)) - low; rec.low = +low.toFixed(3); }
          else if (o.seat.down) { const keepLegs = P.restLegs, r = seatDown(P, name, o.seat, skins); if (!r) { P.restLegs = keepLegs; continue; }
            P.restLegs = keepLegs && name !== (o.take || 'Idle_3') ? keepLegs : r.legs; P.offY[name] = -r.lift; P.off[name] = [P.off[name] ? P.off[name][0] : 0, oz - r.fwd];
            (P.seated = P.seated || {})[name] = r.rep; continue; }
          else { const K = o.seat.legs, bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
            if (!feet.length) { console.warn(key + ': nothing rides his feet to set him down by'); continue; }
            let sole = Infinity; for (const y of feet) if (y < sole) sole = y;
            lift = (K.sole != null ? K.sole : -0.005) - sole;
            let back = Infinity, thigh = Infinity;
            for (const sd of ['Left', 'Right']) { const kn = bone(sd + 'Leg'), an = bone(sd + 'Foot'); if (!kn || !an) continue;
              kn.getWorldPosition(_pv); P.group.worldToLocal(_pv); const ky = _pv.y + lift, kz = _pv.z - oz;
              an.getWorldPosition(_pv); P.group.worldToLocal(_pv); const ay = _pv.y + lift, az = _pv.z - oz;
              P.hips.getWorldPosition(_pv); P.group.worldToLocal(_pv); thigh = Math.min(thigh, (ky + _pv.y + lift) / 2 - o.seat.y);
              for (const h of [o.seat.y, o.seat.y - (K.apron != null ? K.apron : 0.14)]) { const t = ky > ay ? Math.max(0, Math.min(1, (ky - h) / (ky - ay))) : 0; back = Math.min(back, kz + t * (az - kz)); } }
            if (!(back < Infinity)) { console.warn(key + ': no knees and ankles to seat him by'); continue; }
            fwd = Math.max(0, K.edge + (K.r != null ? K.r : 0.055) - back);
            rec.sole = +sole.toFixed(3); rec.back = +back.toFixed(3); rec.thigh = +thigh.toFixed(3);
            /* (a thigh's own half-thickness is some 8 cm: an axis nearer the seat than 4 is a body in the wood) */
            if (thigh < 0.04) console.warn(key + ': set down by his soles, his thighs lie in the seat (their axis ' + (thigh * 100).toFixed(0) + ' cm over it): this seat is too high for this take'); }
          if (!(Math.abs(lift) < 0.8) || fwd > 0.45) { console.warn(key + ': the seat read from his body is not a seat (up ' + lift.toFixed(2) + ' m, forward ' + fwd.toFixed(2) + ' m): left on his hips'); continue; }
          P.offY[name] = -lift; P.off[name] = [P.off[name] ? P.off[name][0] : 0, oz - fwd];
          rec.lift = +lift.toFixed(3); rec.fwd = +fwd.toFixed(3); (P.seated = P.seated || {})[name] = rec; }
        /* FEET ON THE GROUND (Chad, 13 Nov 2026: "You didn't notice many masters have their feet sunk clipping into the
           ground?"). A take holds a body at its own height, and a take made on another body (the library's, a written
           one) keeps that body's hips: on legs of another length the soles go under the ground. Measured by
           tools/probes/feetscan.mjs at the morning's start: 57 of 67 people had a foot more than a centimetre under
           the turf, the standing cast 3 to 6 cm, the crowd to 6. So every take that does not sit is set down by the
           body's own lowest contact over the part of it that is played (its window, or the whole take): a STANDING
           take by its soles (what rides the feet), a LOW one (a kneel, a bow to the ground: the hips at under 0.75 of
           their standing height, so a man kneeling upright counts) by the lowest of all its skin. It is set GROUND_SOLE into the ground under the
           person's spot (a body sinks a little into what it rests on, v9.3). This is the measure SINK and the dancers'
           o.sink took by hand, each once on one body, and it replaces them where it is made (groundTakes, below) */
        if (P.hips && o.seat && o.seat.rise && skins[0] && skins[0].skeleton) riseCurve(P, o.seat.rise, skins);
        if (P.hips && skins[0] && skins[0].skeleton) groundTakes(P, skins);
        if (o.headDamp) headDampInit(P);
        if (o.shoulders !== null) shouldersInit(P);
        if (o.upright) uprightInit(P);
        if (o.armRest) armRestInit(P);
        if (o.knees) kneesInit(P);
        if (o.armOut) armOutInit(P);
        /* THE GROUND A WALK OR A RUN COVERS IN A SECOND (o.pace: asked for by whoever moves the group, who drives the take's
           rate from the ground covered: v7.1). The library's walks and runs come on the spot (their hips travel nowhere:
           measured, a few millimetres a second), so the pace is read from the foot that is down: under a body that stays
           where it is, a planted foot goes back at the pace the body would go forward. Each foot at thirty-two moments of
           the take, in the person's own frame; a foot is down while it is within 3.5 cm of the lowest either reaches.
           A TAKE THAT TRAVELS (the dancers' written walk: nine tenths of a metre in the two seconds kept of it) is not read that way: its pace is the
           travel taken out of its hips over its length, exactly, and `heading` the way that travel went from the body's
           own front (this walk goes 21 degrees to her left). Moved at that pace along that line, the hips do over the
           ground just what the take had them do, and a planted foot stays where it was planted. Read from the foot
           that is down, this slow walk gave half its pace (0.21 m a second for 0.46: the foot is flat while the body
           waits over it, and the body's advance comes as the heel lifts), and the file crossed with every foot
           sliding back a hand's length a step: measured in the game on 12 Nov, a planted foot 17 cm in one stance */
        if (o.pace) { const LF = P.bone.LeftFoot || P.bone['mixamorig:LeftFoot'], RF = P.bone.RightFoot || P.bone['mixamorig:RightFoot'];
          if (LF && RF) for (const name in P.acts) { if (!WALKS.test(name)) continue;
            const A = P.acts[name], d = A.getClip().duration, N = 32, F = [[], []];
            const tv = P.travel && P.travel[name];
            if (tv && P.hips && P.hips.parent) { const par = P.hips.parent; P.group.updateWorldMatrix(true, true);
              _pv.set(tv[0], 0, tv[1]); par.localToWorld(_pv); P.group.worldToLocal(_pv); const ax = _pv.x, az = _pv.z;
              _pv.set(0, 0, 0); par.localToWorld(_pv); P.group.worldToLocal(_pv);
              const dx = ax - _pv.x, dz = az - _pv.z, sp = Math.hypot(dx, dz) / d;
              if (sp > 0.05) { (P.pace = P.pace || {})[name] = sp; (P.heading = P.heading || {})[name] = Math.atan2(dx, dz); continue; } }
            for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
            for (let i = 0; i <= N; i++) { A.time = Math.min(d - 1e-4, d * i / N); P.mixer.update(0); P.group.updateWorldMatrix(true, true);
              [LF, RF].forEach((b, j) => { b.getWorldPosition(_pv); P.group.worldToLocal(_pv); F[j].push([_pv.y, _pv.z]); }); }
            let lo = Infinity; for (const f of F) for (const q of f) lo = Math.min(lo, q[0]);
            let back = 0, n = 0; for (const f of F) for (let i = 0; i < N; i++) if (f[i][0] < lo + 0.035 && f[i + 1][0] < lo + 0.035) { back += f[i][1] - f[i + 1][1]; n++; }
            if (n > 2 && back > 0) (P.pace = P.pace || {})[name] = back / (n * d / N); } }
        if (!P.acts[P.cur]) { console.warn(key + ' has no take ' + P.cur + ' (it has: ' + Object.keys(P.acts).join(', ') + ')'); P.cur = Object.keys(P.acts)[0]; }
        for (const k in P.acts) { P.w[k] = k === P.cur ? 1 : 0; P.acts[k].setEffectiveWeight(P.w[k]); P.acts[k].time = (P.phase * P.acts[k].getClip().duration) % P.acts[k].getClip().duration; }
        /* (for a look: which way the face looks, from the head's BIND turn, never from the bone's own axes: v6.8. Every
           body here is prepped with its face along +z in its bind pose, so the head's turn since its bind, applied to
           +z, is the face's direction now) */
        if (P.head && skins[0] && skins[0].skeleton) { const sk = skins[0].skeleton, bi = sk.bones.indexOf(P.head);
          if (bi >= 0) { const bm = new THREE.Matrix4().copy(sk.boneInverses[bi]).invert().premultiply(skins[0].bindMatrix);
            P.headRest = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(bm)).invert(); } }
        P.ready = true; P.group.visible = !P.hidden && !P.driver;
        if (!P.driver && !o.noBlob) P.blob = blob(P.group, o.blobW || 0.85, o.blobD || 0.7);
        personSettle(P); windowTime(P); P.mixer.update(0);
        if (o.cross) { crossDress(P, o.cross, P.lapSrc || null); personSettle(P); windowTime(P); P.mixer.update(0); }
        if (o.handsOn) restHands(P, o.handsOn);
        if (ctx.cullBySphere && !P.driver) ctx.cullBySphere(P.group, 0, 0.9, 0, 1.9);
        for (const M0 of P.members) memberSkin(M0, 1);
        if (o.look) o.look(m);
        if (o.skins !== false) for (const i of [0, 2, 3]) if (i || (!P.driver && !o.fullFilm)) addLevel(P, i);
        if (o.fullFilm && have(P.key + LEVELS[0][0])) parseOnce(P.key + LEVELS[0][0]).catch(() => {});
        const L = P.then; P.then = []; for (const f of L) f(P);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      return P;
    }
    /* one more skin of a person, bound to the bones the near body already has */
    function addLevel(P, i) {
      const named = P.o.skins && P.o.skins[i], key = named || (P.o.skins ? null : P.key + LEVELS[i][0]);
      if (!key) return;
      if (!have(key)) { if (i !== 0 || named) waiting.add(key); return; }
      parseOnce(key).then(({ scene: src }) => {
        if (!alive || !P.model) return;
        const made = [];
        src.traverse(sm => { if (!sm.isSkinnedMesh) return;
          const bones = sm.skeleton.bones.map(b => P.bone[b.name]);
          if (bones.some(b => !b)) { console.warn(key + ': a bone of it is not on ' + P.key); return; }
          let mat = sm.material;
          if (!mat.map) { let near = null; for (const q of P.lv[1]) for (const nm of [].concat(q.material)) if (nm.name === mat.name) near = nm; if (near) mat = near; }
          if (mat.map) sheetOf(P.key, mat.map);
          const mesh = new THREE.SkinnedMesh(sm.geometry, mat);
          mesh.castShadow = false; mesh.receiveShadow = false; mesh.frustumCulled = false; mesh.visible = false;
          P.model.add(mesh); mesh.bind(new THREE.Skeleton(bones, sm.skeleton.boneInverses), sm.bindMatrix); made.push(mesh); });
        if (!made.length) return;
        P.lv[i] = made; P.lvNow = -1;
        if (ctx.cullBySphere && !P.driver) ctx.cullBySphere(P.group, 0, 0.9, 0, 1.9);
        for (const M0 of P.members) memberSkin(M0, i);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
    }
    /* (v26.8, Chad, 13 Nov 2026, of the woman raising her bai sri to the brown hermit, with my picture of it: "look at how
       bad and blocky the arms look , are these the full res models?"; they were not, and his answer to the two who go up:
       "Yes, full models", for those close film shots only) A FULL BODY FOR ONE FILM (o.fullFilm): read with the chapter, so
       nothing is decoded while the world is on screen, but laid on the bones only when the film that brings it close
       begins, and given back when it ends (its buffers and its own sheets out of the phone's graphics memory: about 50 MB
       each, v26.5's measure). The film first shows it after a black (the festival's second half begins under the cut's
       black), so its upload is never on screen. A sheet the full body borrows from the near one is not given back */
    function fullOn(P) { if (P && P.o.fullFilm && !P.lv[0]) whenReady(P, () => { if (!P.lv[0]) addLevel(P, 0); }); }
    /* (v26.11: AND NOTHING ANOTHER BODY DRAWS. A full body is read once a file and shared (parseOnce), so the film's two
       share their shapes and sheets with whoever else wears the same body at full detail all chapter (a man of the
       waiting line wears the second one's, e4devc): given back as the film ended, they were taken off the chip under him
       too, and put back on it, on screen, the next time the player walked up to him. What any other body draws, at any
       level, is kept now, as the near body's own always was; what is this body's alone is given back as before. Nothing
       drawn changes. `?opt=keepShared:0` gives everything back as before) */
    function fullOff(P) {
      if (!P || !P.o.fullFilm || !P.lv[0]) return;
      const near = new Set(); for (const q of P.lv[1] || []) for (const mt of [].concat(q.material)) near.add(mt);
      const keep = new Set();
      if (KEEPSHARED) for (const Q of people) if (Q !== P) for (const L of Q.lv) if (L) for (const q of L) {
        keep.add(q.geometry); for (const mt of [].concat(q.material)) { keep.add(mt); for (const k in mt) { const v = mt[k]; if (v && v.isTexture) keep.add(v); } } }
      for (const m of P.lv[0]) { P.model.remove(m); if (!keep.has(m.geometry)) m.geometry.dispose();
        for (const mt of [].concat(m.material)) if (!near.has(mt) && !keep.has(mt)) for (const k in mt) { const v = mt[k]; if (v && v.isTexture && !keep.has(v)) v.dispose(); } }
      P.lv[0] = null; P.lvNow = -1;
      /* (and the cull's list of the body's meshes read again without them: v26.8, the engine gives a re-registered
         body its own masks back first) */
      if (ctx.cullBySphere && !P.driver) ctx.cullBySphere(P.group, 0, 0.9, 0, 1.9);
    }
    const whenReady = (P, fn) => { if (!P) return; if (P.ready) fn(P); else P.then.push(fn); };
    /* the model slid so the body stands on the person's spot whatever its takes' own offsets, by their weights */
    /* (and set down: two written takes hold the whole body a few centimetres over the ground, measured on a devotee) */
    const SINK = { prostrate: 0.046, offer: 0.049 };
    /* FEET ON THE GROUND, read (mkPerson, above). For each take a body has that does not sit: the lowest of what touches
       the ground over the part of it that is played, and the height that sets that GROUND_SOLE under the person's spot
       (P.offY, with P.grounded saying it was read; P.groundRep keeps what was read, for a probe: feet, all, hips as a
       share of their standing height, low, off). The skin is read where it stands furthest out: of each bone's share of
       it, the points furthest along 64 ways (the feet's) or 14 (the rest's), because the lowest point of a posed body is
       one of its outermost, so a body is read at a thousand points and not at its tens of thousands, each exactly posed
       (getVertexPosition), at GROUND_N moments of a window or GROUND_NW of a whole take. Bodies of one file wearing a
       take in one window share a reading (groundMemo): a crowd of drivers costs it once */
    const GROUND_SOLE = -0.003, GROUND_N = 8, GROUND_NW = 12, GROUND_LOW = 0.75, groundMemo = new Map(), groundPts = new Map();
    const _grV = new THREE.Vector3(), _grI = new THREE.Matrix4(), _grM = new THREE.Matrix4();
    function sphereDirs(n) { const out = [], g = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = g * i; out.push([Math.cos(a) * r, y, Math.sin(a) * r]); } return out; }
    const DIRS_FOOT = sphereDirs(64), DIRS_BODY = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat([-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x / Math.sqrt(3), y / Math.sqrt(3), z / Math.sqrt(3)])))), DIRS_F = Float64Array.from(DIRS_FOOT.flat()), DIRS_B = Float64Array.from(DIRS_BODY.flat());      // (the same ways, one number after another)
    function groundPoints(P, skins) {
      if (groundPts.has(P.key)) return groundPts.get(P.key);
      /* (each point is kept as WHICH skin and which of its vertices, never the skin itself: every person of one file shares
         this list, and read through the first one's mesh, a crowd's driver was read in somebody else's pose: v26.2) */
      const out = { foot: [], body: [] };
      for (let si0 = 0; si0 < skins.length; si0++) { const q = skins[si0], pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const foot = q.skeleton.bones.map(b => /^(mixamorig:?)?(Left|Right)(Foot|Toe\w*)$/.test(b.name)), best = new Map(), K = skRows(q); let lk = -9, B = null;
        for (let i = 0; i < pos.count; i++) { let bj = -1, bw = -1, fw = 0;
          for (let c = 0; c < 4; c++) { const w = skW(K, i, c), j = skI(K, i, c); if (w > bw) { bw = w; bj = j; } if (foot[j]) fw += w; }
          const isF = fw >= 0.5, key2 = bj * 2 + (isF ? 1 : 0), D = isF ? DIRS_F : DIRS_B;
          if (key2 !== lk) { lk = key2; B = best.get(key2); if (!B) best.set(key2, B = { f: isF, v: new Float64Array(D.length / 3).fill(-Infinity), i: new Int32Array(D.length / 3).fill(-1) }); }
          const x = skP(K, i, 0), y = skP(K, i, 1), z = skP(K, i, 2), Bv = B.v, Bi = B.i;
          for (let d = 0, e = 0; d < Bv.length; d++, e += 3) { const u = x * D[e] + y * D[e + 1] + z * D[e + 2]; if (u > Bv[d]) { Bv[d] = u; Bi[d] = i; } } }
        for (const B of best.values()) { const seen = new Set(); for (const i of B.i) if (i >= 0 && !seen.has(i)) { seen.add(i); (B.f ? out.foot : out.body).push([si0, i]); } } }
      groundPts.set(P.key, out); return out;
    }
    function groundTakes(P, skins) {
      const o = P.o, seatT = (nm) => !!o.seat && (!o.seat.takes || o.seat.takes.test(nm));
      const sk = skins[0].skeleton, hi = sk.bones.indexOf(P.hips); if (hi < 0) return;
      P.model.position.set(0, 0, 0);
      const poseAt = (A, t) => { A.time = t; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true); _grI.copy(P.group.matrixWorld).invert(); };
      const only = (name) => { for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0); };
      const momentsOf = (name) => { const A = P.acts[name], d = A.getClip().duration, W = P.win && P.win[name], N = W ? GROUND_N : GROUND_NW, ts = [];
        for (let i = 0; i < N; i++) ts.push(W ? ((W[0] + W[1] * i / (N - 1)) % d + d) % d : Math.min(d - 1e-3, d * i / (N - 1)));
        return ts; };
      /* (the hips' standing height: the highest they stand in any of this body's takes that do not sit. Read from the
         bind pose it came out at 2 to 15 cm on these files, and every take was left as it was: v26.2's first build) */
      let standH = groundPts.has(P.key + '|H') ? groundPts.get(P.key + '|H') : -Infinity;
      if (!(standH > -Infinity)) { for (const name in P.acts) { if (seatT(name)) continue; only(name);
          for (const t of momentsOf(name)) { poseAt(P.acts[name], t); standH = Math.max(standH, P.hips.getWorldPosition(_grV).applyMatrix4(_grI).y); } }
        groundPts.set(P.key + '|H', standH); }
      if (!(standH > 0.3)) { if (standH > -Infinity) console.warn(P.key + ': no standing height to read its takes against (' + standH.toFixed(2) + ')'); return; }
      const PTS = groundPoints(P, skins);
      const lowOf = (list) => { let m = Infinity; const mats = new Map(), sms = new Map();
        for (const [k, i] of list) { const q = skins[k]; if (!q) continue; let M = mats.get(q); if (!M) { M = new THREE.Matrix4().multiplyMatrices(_grI, q.matrixWorld); mats.set(q, M); }
          if (FASTSKIN) { let SM = sms.get(q); if (!SM) { SM = skinMats(q).map(x => x.clone()); sms.set(q, SM); } skinVertex(q, i, _grV, SM); } else q.getVertexPosition(i, _grV);
          _grV.applyMatrix4(M); if (_grV.y < m) m = _grV.y; } return m; };
      for (const name in P.acts) { if (seatT(name)) continue;
        const A = P.acts[name], d = A.getClip().duration, W = P.win && P.win[name], memo = P.key + '|' + name + '|' + (W ? W[0] + ',' + W[1] : '');
        let R = groundMemo.get(memo);
        if (!R) { const ts = momentsOf(name); only(name);
          let hipsLo = Infinity; for (const t of ts) { poseAt(A, t); hipsLo = Math.min(hipsLo, P.hips.getWorldPosition(_grV).applyMatrix4(_grI).y); }
          const low = hipsLo < GROUND_LOW * standH; let feet = Infinity, all = Infinity;
          for (let n = 0; n < ts.length; n++) { poseAt(A, ts[n]); feet = Math.min(feet, lowOf(PTS.foot));
            if (low || n === 0) all = Math.min(all, feet, lowOf(PTS.body)); }
          const contact = low ? all : feet;
          R = { feet: +feet.toFixed(4), all: +all.toFixed(4), hips: +(hipsLo / standH).toFixed(2), low, off: +(contact - GROUND_SOLE).toFixed(4) };
          if (!(Math.abs(R.off) < 0.2)) { console.warn(P.key + ': ' + name + ' read as standing ' + R.off.toFixed(3) + ' m off the ground: left as it was'); R.skip = true; }
          groundMemo.set(memo, R); }
        (P.groundRep = P.groundRep || {})[name] = R;
        if (R.skip) continue;
        P.offY[name] = R.off; (P.grounded = P.grounded || {})[name] = true; }
    }
    /* A RISE FROM A SEAT, on the ground (o.seat.rise: the name of the take he stands up in). Seated he is set on his seat
       by his bottom and his legs are laid down to the ground (seatDown); stood up he is set down by his soles, as any
       standing take is. Between, the take's own hips say how far he has risen: at each of 25 moments of it the height his
       hips have climbed from where he sits to the highest they reach, eased, takes him from the one height to the other
       (P.rise[name], read in personSettle at the take's own moment). Grandmaster Pho rises from his bench in play and in
       the films: on his seat's height his soles stood 7 cm under the ground the whole way up */
    function riseCurve(P, name, skins) {
      const A = P.acts[name]; if (!A || !(P.offY[name] != null)) return;
      const PTS = groundPoints(P, skins), d = A.getClip().duration, N = 25, ts = [], hs = [], fs = [];
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
      P.model.position.set(0, 0, 0);
      for (let i = 0; i < N; i++) { const t = Math.min(d - 1e-3, d * i / (N - 1)); A.time = t; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
        _grI.copy(P.group.matrixWorld).invert(); let m = Infinity;
        const sms = FASTSKIN ? new Map() : null;
        for (const [k, j] of PTS.foot) { const q = skins[k]; if (!q) continue; _grM.multiplyMatrices(_grI, q.matrixWorld);
          if (sms) { let SM = sms.get(q); if (!SM) { SM = skinMats(q).map(x => x.clone()); sms.set(q, SM); } skinVertex(q, j, _grV, SM); } else q.getVertexPosition(j, _grV);
          _grV.applyMatrix4(_grM); if (_grV.y < m) m = _grV.y; }
        ts.push(t); hs.push(P.hips.getWorldPosition(_grV).applyMatrix4(_grI).y); fs.push(m); }
      const W = P.win && P.win[name], t0 = W ? W[0] : 0; let h0 = hs[0]; for (let i = 0; i < N; i++) if (ts[i] <= t0) h0 = hs[i];
      const h1 = Math.max(...hs), seat = P.offY[name], off = [];
      if (!(h1 - h0 > 0.15)) { console.warn(P.key + ': ' + name + ' does not rise (' + (h1 - h0).toFixed(2) + ' m): left on its seat'); return; }
      const ks = [];
      for (let i = 0; i < N; i++) { const u = Math.max(0, Math.min(1, ((hs[i] - h0) / (h1 - h0) - 0.15) / 0.7)), k = u * u * (3 - 2 * u);
        off.push(seat + k * ((fs[i] - GROUND_SOLE) - seat)); ks.push(k); }
      (P.rise = P.rise || {})[name] = { ts, off, k: ks };
      (P.groundRep = P.groundRep || {})[name] = { seat: +seat.toFixed(4), stood: +(fs[N - 1] - GROUND_SOLE).toFixed(4), rise: +(h1 - h0).toFixed(3) };
    }
    /* HEAD TURNS RESTRAINED (o.headDamp: { take: [k, reference take] }; Chad, 13 Nov 2026: "for the audience looking left
       and right, i think the angle to left and right is too extreme, and can be slightly restrained", and "When
       grandmaster pho talks, his head also moves too much to the right, i think the head movement can be greatly
       restrained"). Measured (tools/probes/headturn.mjs): the kneel's look round swept the face from 54 degrees to one
       side to 61 to the other, and Grandmaster Pho's talk turned his face up to 56 degrees to his right. So while a take
       named here is worn, the turns of the upper chest, the neck and the head are laid `k` of the way from a reference to
       where the take puts them: the reference is that take's own middle (the mean of those turns over its window: the look
       round about its centre) or another take's (his talk about his rest, which faces his front). The motion is the
       take's, smaller, and nothing else moves. Laid after the mixer has posed the body every frame (the mixer writes those
       turns again each frame), in play and in a film's pose alike, before a look (gaze) is laid over it */
    const _hdQ = new THREE.Quaternion();
    function headDampInit(P) {
      const D = P.o.headDamp, bones = [];
      for (const nm of (P.o.hdBones || ['Spine2', 'Neck', 'Head'])) { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) { bones.push(P.bone[n]); break; } }
      if (!D || !bones.length) return;
      const meanOf = (name) => { const A = P.acts[name]; if (!A) return null; const d = A.getClip().duration, W = P.win && P.win[name], N = 24, acc = bones.map(() => [0, 0, 0, 0]), first = [];
        for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
        for (let i = 0; i < N; i++) { A.time = W ? ((W[0] + W[1] * i / (N - 1)) % d + d) % d : d * i / N; P.mixer.update(0);
          bones.forEach((b, j) => { const q = b.quaternion; if (i === 0) first[j] = q.clone();
            const s = q.x * first[j].x + q.y * first[j].y + q.z * first[j].z + q.w * first[j].w < 0 ? -1 : 1; acc[j][0] += q.x * s; acc[j][1] += q.y * s; acc[j][2] += q.z * s; acc[j][3] += q.w * s; }); }
        return acc.map(v => new THREE.Quaternion(v[0], v[1], v[2], v[3]).normalize()); };
      P.hd = { bones, take: {} };
      for (const name in D) { const spec = [].concat(D[name]), M = P.acts[name] ? meanOf(spec[1] || name) : null; if (M) P.hd.take[name] = { k: +spec[0], M }; }
    }
    function headDampLay(P) {
      const H = P.hd; if (!H) return;
      let best = null, bw = 0, cut = 0;
      for (const n in H.take) { const w = P.w[n] || 0; if (w > 0) { cut += w * (1 - H.take[n].k); if (w > bw) { bw = w; best = n; } } }
      if (!best || !(cut > 1e-4)) return;
      const M = H.take[best].M, kk = 1 - Math.min(1, cut);
      if (NOGARB) { const L = H.bones; for (let j = 0; j < L.length; j++) { const b = L[j]; _hdQ.copy(b.quaternion); b.quaternion.copy(M[j]).slerp(_hdQ, kk); } }
      else H.bones.forEach((b, j) => { _hdQ.copy(b.quaternion); b.quaternion.copy(M[j]).slerp(_hdQ, kk); });
      H.bones[0].updateWorldMatrix(false, true);
    }
    /* THE SHOULDERS LET DOWN (o.shoulders: { take: k }; v26.8, Chad, 13 Nov 2026: "ton's natural resting posture while
       standing, has his shoulders very raised and tensed up, make it look more natural"). Measured (tools/probes/
       jointscan.mjs: the collar bone's rise from its root at the neck out to the shoulder joint, against the body's own A
       pose, its neutral): the library's stand, laid on these bodies, holds both collar bones 27 to 49 degrees over their
       neutral, a full shrug (Ton 37 and 49), on everyone who wears it: it was made on a body whose arms begin level, and
       its collar bones came over raised. So while a take named here is worn, each collar bone is laid `k` of the way from
       where the take holds it to its bind pose with the take's own motion about its middle kept (the mean of its turn over
       the take's window: a breath that lifts the shoulders still lifts them), and the upper arm is given back its turn
       against the collar bone's parent, so the arm hangs and swings exactly as the take has it and only the shoulder
       comes down. Laid after the mixer and before any hand is laid (a hand on a thing reaches from the shoulder as it now
       is), taken off by armsBack() before the mixer runs again (v11.5) */
    /* (v26.8, Chad, the same evening, when the same shrug had been measured on everyone else who stands and left for his
       word: "there are also many other standing audience models all with the same raised shoulder problem, fix all of
       them the way you fixed Ton. All of them." So it is every body's: the stand and the talk let down wherever a body has
       them, unless it says `shoulders: null`) */
    const STAND_SH = { Idle_3: 1, Stand_and_Chat: 1 };
    const _sdq = new THREE.Quaternion(), _sdq2 = new THREE.Quaternion();
    function shouldersInit(P) {
      const asked = P.o.shoulders !== undefined, D = asked ? P.o.shoulders : STAND_SH; if (!D) return;
      if (!Object.keys(D).some(n => P.acts[n])) return;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const S = [];
      for (const S0 of ['Left', 'Right']) { const cl = bone(S0 + 'Shoulder'), up = bone(S0 + 'Arm'); if (!cl || !up || up.parent !== cl) continue;
        const qb = bindLocal(P, cl); if (qb) S.push({ cl, up, qb, scl: new THREE.Quaternion(), sup: new THREE.Quaternion(), M: {}, fol: cl.children.filter(c => c.isBone && c !== up && /^Drape/.test(c.name)).map(b => ({ b, sv: new THREE.Quaternion() })) }); }
      if (!S.length) { if (asked) console.warn(P.key + ': o.shoulders asked, and no collar bone with its upper arm under it'); return; }
      /* (each take's middle turn of each collar bone, over the window the take is worn in: headDampInit's measure) */
      for (const name in D) { const A = P.acts[name]; if (!A) continue; const d = A.getClip().duration, W = (P.o.shWin && P.o.shWin[name]) || (P.win && P.win[name]), N = 24, acc = S.map(() => [0, 0, 0, 0]), first = [];
        for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
        for (let i = 0; i < N; i++) { A.time = W ? ((W[0] + W[1] * i / (N - 1)) % d + d) % d : d * i / N; P.mixer.update(0);
          S.forEach((R, j) => { const q = R.cl.quaternion; if (i === 0) first[j] = q.clone();
            const sg = q.x * first[j].x + q.y * first[j].y + q.z * first[j].z + q.w * first[j].w < 0 ? -1 : 1; acc[j][0] += q.x * sg; acc[j][1] += q.y * sg; acc[j][2] += q.z * sg; acc[j][3] += q.w * sg; }); }
        S.forEach((R, j) => { R.M[name] = new THREE.Quaternion(acc[j][0], acc[j][1], acc[j][2], acc[j][3]).normalize(); }); }
      P.shd = { S, take: Object.assign({}, D), on: false };
    }
    function shouldersLay(P) {
      const H = P.shd; if (!H) return;
      let best = null, bw = 0, k = 0;
      for (const n in H.take) { const w = P.w[n] || 0; if (w > 0 && H.S[0].M[n]) { k += w * H.take[n]; if (w > bw) { bw = w; best = n; } } }
      if (!best || !(k > 1e-4)) return;
      k = Math.min(1, k);
      for (const R of H.S) {
        R.scl.copy(R.cl.quaternion); R.sup.copy(R.up.quaternion);
        /* the collar bone: its bind pose, with the take's motion about its middle laid on it; k of the way there */
        _sdq.copy(R.M[best]).invert().premultiply(R.cl.quaternion); _sdq2.copy(R.qb).multiply(_sdq);
        R.cl.quaternion.slerp(_sdq2, k);
        /* the upper arm: the same turn against the collar bone's parent as before (old collar * old arm = new collar * new arm) */
        R.up.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(R.sup);
        for (const F of R.fol || []) { F.sv.copy(F.b.quaternion); F.b.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(F.sv); }
        R.cl.updateWorldMatrix(false, true);
      }
      H.on = true;
    }
    function riseOff(R, t, which = 'off') {
      const ts = R.ts, V = R[which], n = ts.length; if (t <= ts[0]) return V[0]; if (t >= ts[n - 1]) return V[n - 1];
      let i = 1; while (i < n - 1 && ts[i] < t) i++; const u = (t - ts[i - 1]) / (ts[i] - ts[i - 1]); return V[i - 1] + (V[i] - V[i - 1]) * u;
    }
    function personSettle(P) {
      if (!P.model) return; let ox = 0, oz = 0, oy = 0, rk = 0;
      /* (o.sink: a body's own measure for a take: the same written walk lays one dancer's feet 2.5 cm under the turf and
         the other's 1 cm over it: gait.mjs, each ankle against where it stands at rest) */
      const SK = P.o.sink;
      for (const k in P.w) { const w = P.w[k], f = P.off[k]; if (w > 0 && f) { ox += f[0] * w; oz += f[1] * w; }
        const sk = P.grounded && P.grounded[k] ? 0 : (SK && SK[k] != null ? SK[k] : SINK[k]); if (w > 0 && sk) oy += sk * w;
        const oyk = P.rise && P.rise[k] ? riseOff(P.rise[k], P.acts[k].time) : P.offY[k]; if (w > 0 && oyk) oy += oyk * w;
        if (w > 0 && P.rise && P.rise[k]) rk += w * riseOff(P.rise[k], P.acts[k].time, 'k'); }
      P.riseK = rk;
      P.model.position.x = -ox; P.model.position.z = -oz; P.model.position.y = -oy;
    }
    /* A WINDOW of a take (o.win: { take: [from, length, seconds] }): a take that is right only for part of its length is
       played back and forth inside that part, eased at both ends (the seated idle leans far forward for five of its ten
       seconds: only its upright ends are a master's rest). The window may run past the take's end: it wraps.
       THERE AND BACK TAKES `seconds` (Chad, 12 Nov 2026: "grandmaster pho is bobbing and bouncing too much in his
       passive pose, slow down the bobbing significantly"). Unsaid, it is twice the window's own length, the take's own
       pace: and a SHORT window at the take's own pace is a bob (his rest was 0.3 s of a take there and back every
       0.6 s: his head at 15 cm a second, measured by tools/probes/windowread.mjs; held half risen on 0.28 s of the rise
       it went 16 cm there and back every 0.56 s). A window that is a REST says its seconds. */
    function windowTime(P) {
      if (!P.win) return;
      for (const name in P.win) { const A = P.acts[name]; if (!A || !(P.w[name] > 0)) continue;
        const W = P.win[name], [from, len] = W, d = A.getClip().duration, u = (P.clock / (W[2] > 0 ? W[2] : len * 2)) % 1, k = 0.5 - 0.5 * Math.cos(u * 2 * Math.PI);
        A.time = (((from + k * len) % d) + d) % d; A.timeScale = 0; }
    }
    /* which take a person wears from now on (eased over `fade` seconds); `restart` begins it at its start */
    function take(P, name, fade = 0.4, restart = false) {
      if (!P) return false;
      if (!P.ready) { P.cur = name; P.then.push(() => take(P, name, 0, restart)); return true; }
      if (!P.acts[name]) { console.warn(P.key + ' has no take ' + name); return false; }
      if (restart || P.cur !== name) { if (restart || P.w[name] < 0.01) P.acts[name].time = 0; }
      if (P.span && P.span.name !== name) P.span = null;
      if (!(P.win && P.win[name]) && !(P.span && P.span.name === name)) P.acts[name].timeScale = 1;       // (a take once windowed runs again when its window is gone)
      P.cur = name; P.fade = fade; P.filmT = null;
      if (!(fade > 0)) { for (const k in P.acts) { P.w[k] = k === name ? 1 : 0; P.acts[k].setEffectiveWeight(P.w[k]); } personSettle(P); }
      return true;
    }
    /* a film's pose: this take at this moment of its own length (held at its end, or wrapped if `loop`), absolutely */
    /* (a take a body does not have fails silently and the man stands as he was: v11.2. A film that asks for one is
       told so once, in the console, where every probe of this chapter reads it) */
    const _noTake = new Set();
    function noTake(P, name) { const k = P.key + ':' + name; if (_noTake.has(k)) return; _noTake.add(k); console.warn(P.key + ' has no take ' + name + ' (a film asked for it; it has: ' + Object.keys(P.acts).join(', ') + ')'); }
    /* (v26.8: an optional THIRD take, name3 at k3 from t3, so a body blended between two takes can go on into a third
       from exactly where it stands: the brown hermit sits up at 0.42 of his laying-on take, and at the petals the
       film switched to the whole of it in one frame, his lean jumping from about ten degrees to twenty-five. Absent,
       every weight is what it was) */
    function pose(P, name, t, loop = false, name2 = null, k2 = 0, t2 = 0, name3 = null, k3 = 0, t3 = 0) {
      if (!P || !P.ready) return;
      if (!P.acts[name]) { noTake(P, name); return; }
      if (name2 && !P.acts[name2]) noTake(P, name2);
      if (name3 && !P.acts[name3]) noTake(P, name3);
      for (const k in P.acts) { const w = k === name ? 1 - (name2 ? k2 : 0) - (name3 ? k3 : 0) : (k === name2 ? k2 : (k === name3 ? k3 : 0)); P.w[k] = w; P.acts[k].setEffectiveWeight(w); }
      const A = P.acts[name], d = A.getClip().duration; A.time = loop ? ((t % d) + d) % d : Math.max(0, Math.min(d - 1e-3, t));
      if (name2 && P.acts[name2]) { const A2 = P.acts[name2], d2 = A2.getClip().duration; A2.time = Math.max(0, Math.min(d2 - 1e-3, t2)); }
      if (name3 && P.acts[name3]) { const A3 = P.acts[name3], d3 = A3.getClip().duration; A3.time = Math.max(0, Math.min(d3 - 1e-3, t3)); }
      P.cur = name; P.filmT = t; armsBack(P); personSettle(P); P.mixer.update(0);
      if (P.hd) headDampLay(P);
      if (P.upr) uprightLay(P);
      if (P.arst) armRestLay(P);
      if (P.upr) uprightArmsLay(P);
      if (P.knees) kneesLay(P);
      if (P.aout) armOutLay(P);
      if (P.shd) shouldersLay(P);
      if (P.lift5) liftLay5(P);
      if (P.restLegs) seatLegsLay(P);
      if (P.restHands && !(P.layK > 0)) restHandsLay(P);
      if (!P.htLate) handsTrue(P);
    }
    /* (v26.18: a person put somewhere stands on the floor that is there: the hall's is 0.48 m up, its steps between; on the
       ground of the Wai Kru that is 0, as it was) */
    function put(P, x, z, ry, y = flatGround(x, z)) { if (!P) return; P.group.position.set(x, y, z); if (ry != null) P.group.rotation.y = ry; }
    const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);                 // the turn that faces a +z-facing body at a point
    /* every frame of play: weights eased on the wall clock, takes run, bodies settled */
    function peopleTick(wdt, live) {
      for (const P of people) {
        if (!P.ready || (!P.group.visible && !P.driver) || (P.driver && P.idle)) continue;
        if (P.filmT != null && !live) continue;                                  // a film holds its people where it posed them
        if (P.filmT != null) { P.filmT = null; }
        let moved = false;
        for (const k in P.acts) { const to = k === P.cur ? 1 : 0, w = P.w[k];
          if (w !== to) { const st = P.fade > 0 ? wdt / P.fade : 1; P.w[k] = to > w ? Math.min(to, w + st) : Math.max(to, w - st); P.acts[k].setEffectiveWeight(P.w[k]); moved = true; } }
        if (moved) personSettle(P);
        P.clock += wdt * P.rate; windowTime(P);
        if (P.span) spanTick(P, wdt);
        if (P.rise) personSettle(P);
        armsBack(P);
        P.mixer.update(wdt * P.rate);
        if (P.hd) headDampLay(P);
        if (P.upr) uprightLay(P);
        if (P.arst) armRestLay(P);
        if (P.upr) uprightArmsLay(P);
        if (P.knees) kneesLay(P);
        if (P.aout) armOutLay(P);
        if (P.shd) shouldersLay(P);
        if (P.lift5) liftLay5(P);
        if (P.gaze || P.gazeK > 0) gazeTick(P, wdt);
        if (P.lay || P.layK > 0) layTick(P, wdt);
        if (P.restLegs) seatLegsLay(P);
        if (P.restHands && !(P.layK > 0)) restHandsLay(P);
        if (!P.htLate) handsTrue(P);
      }
    }
    /* A TAKE PLAYED ONCE between two of its own moments, over `secs` seconds, eased at both ends (t1 may be before t0:
       a rise played backwards is a sitting down), then HELD on a small window at its end (o.hold: seconds of the take,
       back and forth from where it stopped; negative runs back; o.holdSecs: how long that takes there and back, where
       the hold is a stillness and not a beat) or handed on (o.then). A rise from a seat, a throw, a
       bow. Its window and its end are the person's own state, so reset() need only name a take again. */
    function span(P, name, t0, t1, secs, o = {}) {
      if (!P) return;
      whenReady(P, () => { if (!P.acts[name]) { console.warn(P.key + ' has no take ' + name); return; }
        if (P.win && P.win[name]) delete P.win[name];
        P.span = { name, t0, t1, secs: Math.max(0.05, secs), u: 0, hold: o.hold != null ? o.hold : 0, holdSecs: o.holdSecs > 0 ? o.holdSecs : 0, then: o.then || null, n: ++P.actN };
        take(P, name, o.fade != null ? o.fade : 0.4); P.acts[name].time = t0; P.acts[name].timeScale = 0; });
    }
    function spanTick(P, wdt) {
      const Sp = P.span, A = P.acts[Sp.name]; if (!A) { P.span = null; return; }
      Sp.u = Math.min(1, Sp.u + wdt / Sp.secs);                                 // (wall seconds, whatever the person's own rate: a bow is in time with the ground)
      const d = A.getClip().duration; A.time = Math.max(0, Math.min(d - 1e-3, Sp.t0 + (Sp.t1 - Sp.t0) * smo(Sp.u))); A.timeScale = 0;
      if (Sp.u < 1) return;
      P.span = null;
      if (Sp.hold) { (P.win = P.win || {})[Sp.name] = Sp.holdSecs > 0 ? [Sp.t1, Sp.hold, Sp.holdSecs] : [Sp.t1, Sp.hold]; P.clock = 0; }
      if (Sp.then) Sp.then(P);
    }
    /* a take with a window of its own from now on (a pose held: both hands laid forward), or with none (it runs whole);
       `secs`, where said, is how long the window takes there and back (windowTime) */
    function hold(P, name, from, len, fade = 0.5, secs = 0) {
      if (!P) return;
      whenReady(P, () => { if (!P.acts[name]) return; P.span = null; ++P.actN;
        if (len == null) { if (P.win) delete P.win[name]; } else { (P.win = P.win || {})[name] = secs > 0 ? [from, len, secs] : [from, len]; P.clock = 0; }
        take(P, name, fade); if (len == null) P.acts[name].timeScale = 1; });
    }
    /* back to the take a person was built in, and its window */
    function rest(P, fade = 0.6) {
      if (!P) return;
      whenReady(P, () => { P.span = null; ++P.actN; const R = P.rest;
        if (R.win && R.win[R.take]) { (P.win = P.win || {})[R.take] = R.win[R.take]; P.clock = 0; }
        take(P, R.take, fade); });
    }
    /* a person who speaks plays his talking take from the line's own start, and goes back to rest after it (v11.4);
       whatever he is given to do meanwhile wins (the act's number has moved on) */
    function talk(P, secs, name) {
      if (!P) return;
      whenReady(P, () => { const tk = name || P.talkTake; if (!tk || !P.acts[tk]) return;
        if (P.win && P.win[tk]) delete P.win[tk];
        P.span = null; const n = ++P.actN; take(P, tk, 0.35); P.acts[tk].timeScale = 1;
        after(Math.max(0.4, secs - 0.15), () => { if (P.actN === n) rest(P, 0.5); }); });
    }
    /* A LOOK (v6.9): the head eased onto a point (or the lens) within a neck's reach, laid on after the mixer has
       written the take and so never stacked (the take writes the head again before the next look is laid). The face's
       own direction is the head's turn since its bind (headRest), not the bone's axes. */
    const _lkq = new THREE.Quaternion(), _lkq2 = new THREE.Quaternion(), _lkq3 = new THREE.Quaternion(), _lkv = new THREE.Vector3(), _lkv2 = new THREE.Vector3(), _lkz = new THREE.Vector3();
    function gaze(P, target, o = {}) { if (!P) return; P.gaze = target ? { target, reach: o.reach != null ? o.reach : 0.75, secs: o.secs || 0.9, down: o.down != null ? o.down : 0.03 } : null; if (!target) P.gazeOut = o.secs || 0.9; }
    function gazeTick(P, wdt) {
      const G = P.gaze, secs = G ? G.secs : (P.gazeOut || 0.9);
      P.gazeK = G ? Math.min(1, P.gazeK + wdt / secs) : Math.max(0, P.gazeK - wdt / secs);
      const L = G || P.gazeLast; if (G) P.gazeLast = G;
      if (!L || !(P.gazeK > 0) || !P.head || !P.headRest) return;
      lookSave(P);
      const tg = L.target === 'lens' ? camera.getWorldPosition(_lkv2) : _lkv2.set(L.target[0], L.target[1], L.target[2]);
      P.group.updateWorldMatrix(true, true);
      P.head.getWorldPosition(_lkv); P.head.getWorldQuaternion(_lkq);
      /* the face's direction now, in the world: the head's turn since its bind, applied to +z */
      _lkz.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_lkq).normalize();
      _lkv2.sub(_lkv); _lkv2.y -= L.down * _lkv2.length(); _lkv2.normalize();
      const ang = Math.acos(Math.max(-1, Math.min(1, _lkz.dot(_lkv2)))); if (ang < 1e-3) return;
      natLook(P, _lkz, _lkv2, smo(P.gazeK), L.reach, _lkq);
    }
    /* a film's look: the head turned onto a point (or the lens) by k, now, with no clock of its own (after pose()) */
    function lookNow(P, target, k = 1, reach = 0.75, down = 0.03) {
      if (!P || !P.ready || !P.head || !P.headRest || !(k > 0)) return;
      lookSave(P);
      const tg = target === 'lens' ? camera.getWorldPosition(_lkv2) : _lkv2.set(target[0], target[1], target[2]);
      P.group.updateWorldMatrix(true, true);
      P.head.getWorldPosition(_lkv); P.head.getWorldQuaternion(_lkq);
      _lkz.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_lkq).normalize();
      tg.sub(_lkv); tg.y -= down * tg.length(); tg.normalize();
      const ang = Math.acos(Math.max(-1, Math.min(1, _lkz.dot(tg)))); if (ang < 1e-3) return;
      natLook(P, _lkz, tg, smo(c01(k)), reach, _lkq);
    }
    /* HANDS LAID ON A THING (photograph 5: the kneeling man raises his bai sri in both hands and the seated master "has
       both his hands on it too": that is the empowerment, Chad's §0). A take holds a body's hands where that body's own
       motion puts them, and no two takes of two bodies put four hands on one bowl. So the BOWL is the truth and the
       hands go to it: each arm solved as two bones onto its wrist's place, the elbow down and out (v24.21's solver,
       below), and the hand turned so its palm lies on the thing with its fingers along it. Laid on after the take has
       posed the body, and UNDONE before the mixer runs again (the v11.5 law: the mixer writes a bone only when its
       take's value changes, so a turn left in a bone would be turned again from itself).
       A hand's own axes are MEASURED on the body, once (v25.3: "each hand's own surface and thumb side"), from its
       bind pose: armsOf. */
    const _ia = new THREE.Vector3(), _ib = new THREE.Vector3(), _ic = new THREE.Vector3(), _it = new THREE.Vector3(), _ie = new THREE.Vector3(),
          _ipo = new THREE.Vector3(), _iu = new THREE.Vector3(), _iv = new THREE.Vector3(), _ig = new THREE.Vector3(),
          _iqa = new THREE.Quaternion(), _iqb = new THREE.Quaternion(), _iqp = new THREE.Quaternion();
    function armTo(a, target, pole) {
      a.up.updateWorldMatrix(true, true);
      a.up.getWorldPosition(_ia); a.fore.getWorldPosition(_ib); a.hand.getWorldPosition(_ic);
      const la = _ia.distanceTo(_ib), lb = _ib.distanceTo(_ic);
      _it.copy(target).sub(_ia); let d = _it.length(); if (d < 1e-5 || la < 1e-5 || lb < 1e-5) return;
      _it.divideScalar(d); d = THREE.MathUtils.clamp(d, Math.abs(la - lb) + 1e-3, la + lb - 1e-3);
      _ipo.copy(pole).sub(_ia); _ipo.addScaledVector(_it, -_ipo.dot(_it)); if (_ipo.lengthSq() < 1e-10) return; _ipo.normalize();
      const ca = THREE.MathUtils.clamp((la * la + d * d - lb * lb) / (2 * la * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
      _ie.copy(_ia).addScaledVector(_it, la * ca).addScaledVector(_ipo, la * sa);
      _iu.copy(_ib).sub(_ia).normalize(); _iv.copy(_ie).sub(_ia).normalize();
      _iqa.setFromUnitVectors(_iu, _iv); a.up.getWorldQuaternion(_iqb); _iqa.multiply(_iqb);
      a.up.parent.getWorldQuaternion(_iqp); a.up.quaternion.copy(_iqa.premultiply(_iqp.invert()));
      a.up.updateWorldMatrix(false, true);
      a.fore.getWorldPosition(_ib); a.hand.getWorldPosition(_ic);
      _iu.copy(_ic).sub(_ib).normalize(); _iv.copy(target).sub(_ib).normalize();
      _iqa.setFromUnitVectors(_iu, _iv); a.fore.getWorldQuaternion(_iqb); _iqa.multiply(_iqb);
      a.fore.parent.getWorldQuaternion(_iqp); a.fore.quaternion.copy(_iqa.premultiply(_iqp.invert()));
      a.fore.updateWorldMatrix(false, true);
    }
    const ARMS = { L: ['LeftArm', 'LeftForeArm', 'LeftHand'], R: ['RightArm', 'RightForeArm', 'RightHand'] };
    const _hb = new THREE.Vector3(), _hf = new THREE.Vector3(), _hn = new THREE.Vector3(), _ha = new THREE.Vector3(), _hW = new THREE.Vector3(), _hP = new THREE.Vector3(),
          _hL = new THREE.Vector3(), _hm = new THREE.Matrix4(), _hm2 = new THREE.Matrix4(), _hq = new THREE.Quaternion(), _hq2 = new THREE.Quaternion();
    function armsOf(P) {
      if (P.arms !== undefined) return P.arms;
      P.arms = null;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const skins = P.lv[1]; if (!skins || !skins.length) return null;
      /* (a bone's place and turn in the bind pose, from whichever skin is bound to it) */
      const bindOf = (b) => { if (!b) return null; for (const sm of skins) { const i = sm.skeleton.bones.indexOf(b); if (i >= 0) return new THREE.Matrix4().copy(sm.skeleton.boneInverses[i]).invert(); } return null; };
      const at = (b) => { const m = bindOf(b); return m ? new THREE.Vector3().setFromMatrixPosition(m) : null; };
      const out = {}, v = new THREE.Vector3();
      for (const sd of ['L', 'R']) {
        const S0 = sd === 'L' ? 'Left' : 'Right', side = sd === 'L' ? 1 : -1;
        const up = bone(S0 + 'Arm'), fore = bone(S0 + 'ForeArm'), hand = bone(S0 + 'Hand'); if (!up || !fore || !hand) return null;
        const mh = bindOf(hand), ph = at(hand), pf = at(fore); if (!mh || !ph || !pf) return null;
        let f, nrm, palm;
        const pMid = at(bone(S0 + 'HandMiddle1')), pOut = at(bone(S0 + 'HandPinky1')) || at(bone(S0 + 'HandRing1')), pIn = at(bone(S0 + 'HandIndex1')) || pMid;
        if (pMid && pOut && pIn) {
          /* A RIG WITH FINGERS: the fingers' line runs from the wrist to the middle finger's root; across the palm runs
             from the little finger's root to the first finger's; the palm faces their cross (a left hand held out flat,
             fingers along +x and thumb to +z, faces down: +x cross +z; a right hand is its mirror) */
          f = pMid.clone().sub(ph); palm = 0.55 * f.length(); f.normalize();
          const ac = pIn.clone().sub(pOut); ac.addScaledVector(f, -ac.dot(f)).normalize();
          nrm = new THREE.Vector3().crossVectors(f, ac).multiplyScalar(side).normalize();
        } else {
          /* A RIG WITH NONE: the forearm's line carried on; the palm's normal is the thin axis of the skin the hand bone
             carries, about that line, signed to face down and in (as an A pose or a T pose holds a palm) */
          f = ph.clone().sub(pf).normalize();
          const u = new THREE.Vector3(0, 1, 0); if (Math.abs(f.y) > 0.9) u.set(0, 0, 1); u.addScaledVector(f, -u.dot(f)).normalize(); const w = new THREE.Vector3().crossVectors(f, u);
          let n = 0, su = 0, sw = 0, suu = 0, sww = 0, suw = 0, len = 0;
          for (const sm of skins) { const hi = sm.skeleton.bones.indexOf(hand), g = sm.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sk = g.attributes.skinWeight; if (hi < 0 || !si || !sk) continue;
            for (let i = 0; i < pos.count; i++) { let wt = 0; for (let j = 0; j < 4; j++) if (si.getComponent(i, j) === hi) wt += sk.getComponent(i, j);
              if (wt < 0.6) continue;
              v.fromBufferAttribute(pos, i).applyMatrix4(sm.bindMatrix).sub(ph); const a = v.dot(u), b = v.dot(w); len = Math.max(len, v.dot(f));
              n++; su += a; sw += b; suu += a * a; sww += b * b; suw += a * b; } }
          if (n < 12) { console.warn(P.key + ': the ' + sd + ' hand has no fingers and no skin of its own to measure'); return null; }
          const cuu = suu / n - (su / n) * (su / n), cww = sww / n - (sw / n) * (sw / n), cuw = suw / n - (su / n) * (sw / n), th = 0.5 * Math.atan2(2 * cuw, cuu - cww) + Math.PI / 2;
          nrm = u.clone().multiplyScalar(Math.cos(th)).addScaledVector(w, Math.sin(th)).normalize();
          const ref = nrm.x * -side - nrm.y;                                     // (down and in: the left hand is at +x of a body that faces +z)
          if (Math.abs(ref) < 0.2) console.warn(P.key + ': the ' + sd + ' palm faces neither down nor in at rest (' + ref.toFixed(2) + '): its side is a guess');
          if (ref < 0) nrm.negate();
          palm = 0.3 * Math.max(0.12, Math.min(0.24, len));
        }
        const ri = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(mh)).invert();
        const fL = f.clone().applyQuaternion(ri), nL = nrm.clone().applyQuaternion(ri), aL = new THREE.Vector3().crossVectors(nL, fL);
        out[sd] = { up, fore, hand, fL, nL, aL, palm, side, fingers: !!(pMid && pOut && pIn), wrote: false, qUp: new THREE.Quaternion(), qFore: new THREE.Quaternion(), qHand: new THREE.Quaternion() };
      }
      P.arms = out; return out;
    }
    /* (before a body's mixer runs: what was laid on its arms is taken off) */
    function armsBack(P) { lookBack(P); if (P.lift5) liftBack5(P); const HT0 = P.ht; if (HT0 && HT0.on) { for (const R of HT0.W) if (R.on) { R.fore.quaternion.copy(R.sf); R.hand.quaternion.copy(R.sh); R.on = false; }
        for (const R of HT0.J) if (R.on) { R.b.quaternion.copy(R.sv); R.on = false; }
        for (const R of HT0.K) if (R.on) { R.b.quaternion.copy(R.sv); R.on = false; } HT0.on = false; }
      const LG = P.restLegs; if (LG && LG.wrote) { for (const sd in LG.R) { const r = LG.R[sd]; r.up.quaternion.copy(r.qUp); r.fore.quaternion.copy(r.qFore); r.foot.quaternion.copy(r.qFoot);
        if (r.gUp) r.gUp.quaternion.copy(r.qGUp); if (r.gLow) r.gLow.quaternion.copy(r.qGLow); } LG.wrote = false; }
      const A = P.arms; if (A) for (const sd in A) { const a = A[sd];
      if (a.curled) { for (const F of a.fing) F.b.quaternion.copy(F.q); if (a.fingRest) { for (const F of a.fingRest) F.b.quaternion.copy(F.q); a.fingRest = null; } a.curled = false; }
      if (!a.wrote) continue; a.up.quaternion.copy(a.qUp); a.fore.quaternion.copy(a.qFore); a.hand.quaternion.copy(a.qHand); a.wrote = false; }
      const RH0 = P.restHands; if (RH0) for (const sd in RH0.R) { const fl = RH0.R[sd].fol; if (fl) for (const F of fl) if (F.on) { F.b.quaternion.copy(F.q); F.on = false; } }
      /* (the shoulders let down were laid first, under every hand: so they are taken off last) */
      const SH = P.shd; if (SH && SH.on) { for (const R of SH.S) { R.cl.quaternion.copy(R.scl); R.up.quaternion.copy(R.sup); if (R.fol) for (const F of R.fol) F.b.quaternion.copy(F.sv); } SH.on = false; }
      const AO = P.aout; if (AO && AO.on) { for (const R of AO.B) R.b.quaternion.copy(R.sv); AO.on = false; }
      const KN = P.knees; if (KN && KN.on) { KN.hips.position.copy(KN.hp); for (const R of KN.B) R.b.quaternion.copy(R.sv); KN.on = false; }
      const UP = P.upr; if (UP && UP.armsOn) { for (const A of UP.arms) A.b.quaternion.copy(A.sv); UP.armsOn = false; }
      const AR = P.arst; if (AR && AR.on) { for (const R of AR.B) R.b.quaternion.copy(R.sv); AR.on = false; }
      if (UP && UP.on) { for (const R of UP.B) R.b.quaternion.copy(R.sv); UP.on = false; } }
    /* A HAND CLOSED ROUND A THING (the woman with the taper): each finger's three joints turned by `th` radians toward
       the palm's own facing, about the hand's own measured across-axis as it lies in the world now. Laid on after
       handTo() and taken off by armsBack() before the mixer runs again, as every laid pose is (v11.5). A rig with no
       finger bones is left as it is. */
    function curlFingers(P, sd, th) {
      const As = P && P.ready ? armsOf(P) : null, a = As && As[sd]; if (!a) return;
      if (!a.fing) { a.fing = []; const S0 = sd === 'L' ? 'Left' : 'Right';
        for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) for (let i = 1; i <= 3; i++) { const b = P.bone[S0 + 'Hand' + f + i] || P.bone['mixamorig:' + S0 + 'Hand' + f + i]; if (b) a.fing.push({ b, q: new THREE.Quaternion(), i }); } }
      if (!a.fing.length) return;
      if (!a.curled) { for (const F of a.fing) F.q.copy(F.b.quaternion); a.curled = true; }
      a.hand.getWorldQuaternion(_hq); _hf.copy(a.fL).applyQuaternion(_hq); _hn.copy(a.nL).applyQuaternion(_hq); _ha.crossVectors(_hf, _hn).normalize();
      for (const F of a.fing) { _hq.setFromAxisAngle(_ha, th * (F.i === 3 ? 0.7 : 1)); F.b.parent.getWorldQuaternion(_hq2);
        /* world' = turn * world, so local' = parentWorld^-1 * turn * parentWorld * local */
        F.b.quaternion.premultiply(_hq2).premultiply(_hq).premultiply(_hq2.invert()); }
    }
    /* (v26.11, NOGARB) a hand's resting turns, kept before a pose is laid on them: ONE list a hand and a caller (`key`),
       its turns copied in again each time (the same numbers a new list held: q copied from the bone as clone() made it;
       `i` the joint's own, or the one given), where a new list and a new turn for each joint were made every frame */
    function restList(a, key, from, i1) {
      let L = a[key];
      if (!L || L.length !== from.length) { L = a[key] = from.map(F => ({ b: F.b, q: new THREE.Quaternion(), i: 0 })); }
      for (let j = 0; j < from.length; j++) { const F = from[j], R = L[j]; R.b = F.b; R.q.copy(F.b.quaternion); R.i = i1 > 0 ? i1 : F.i; }
      return L;
    }
    /* (v26.8) A HAND OPENED ROUND A THING HELD FROM BELOW (photograph 5: the kneeling man's fingers spread up the bowl's
       sides, straight and a little bent, where the woman's take left hers closed in fists against it, Chad: "the arms of
       the female ... dont look very natural and abit awkward while holding the bai sri"): each finger's and the thumb's
       joints laid at the body's own A pose (open, relaxed: the generated people were made in it), then the four fingers
       bent toward the palm by `curl` radians at their three joints (the bowl's curve), about the hand's own across-axis.
       Laid after handTo() and taken off by armsBack() before the mixer runs again (the same bookkeeping curlFingers
       keeps). A rig with no finger bones is left as it is */
    function fingersOpen(P, sd, k = 1, curl = [0.18, 0.22, 0.12]) {
      const As = P && P.ready ? armsOf(P) : null, a = As && As[sd]; if (!a || !(k > 0)) return;
      if (!a.fing) { a.fing = []; const S0 = sd === 'L' ? 'Left' : 'Right';
        for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) for (let i = 1; i <= 3; i++) { const b = P.bone[S0 + 'Hand' + f + i] || P.bone['mixamorig:' + S0 + 'Hand' + f + i]; if (b) a.fing.push({ b, q: new THREE.Quaternion(), i }); } }
      if (!a.thumb) { a.thumb = []; const S0 = sd === 'L' ? 'Left' : 'Right';
        for (let i = 1; i <= 3; i++) { const b = P.bone[S0 + 'HandThumb' + i] || P.bone['mixamorig:' + S0 + 'HandThumb' + i]; if (b) a.thumb.push({ b, q: new THREE.Quaternion(), i }); } }
      if (!a.fing.length) return;
      if (!a.curled) { for (const F of a.fing) F.q.copy(F.b.quaternion); a.fingRest = NOGARB ? restList(a, 'frT', a.thumb, 0) : a.thumb.map(F => ({ b: F.b, q: F.b.quaternion.clone(), i: F.i })); a.curled = true; }
      if (NOGARB) { for (const F of a.fing) { if (!F.qb) F.qb = bindLocal(P, F.b) || F.b.quaternion.clone(); F.b.quaternion.copy(F.qb); }
        for (const F of a.thumb) { if (!F.qb) F.qb = bindLocal(P, F.b) || F.b.quaternion.clone(); F.b.quaternion.copy(F.qb); } }
      else for (const F of a.fing.concat(a.thumb)) { if (!F.qb) F.qb = bindLocal(P, F.b) || F.b.quaternion.clone(); F.b.quaternion.copy(F.qb); }
      a.hand.updateWorldMatrix(true, true);
      a.hand.getWorldQuaternion(_hq); _hf.copy(a.fL).applyQuaternion(_hq); _hn.copy(a.nL).applyQuaternion(_hq); _ha.crossVectors(_hf, _hn).normalize();
      for (const F of a.fing) { _hq.setFromAxisAngle(_ha, curl[F.i - 1] || 0); F.b.parent.getWorldQuaternion(_hq2);
        F.b.quaternion.premultiply(_hq2).premultiply(_hq).premultiply(_hq2.invert()); F.b.updateWorldMatrix(false, true); }
      /* (part of the way, while the hold begins or ends: each joint eased from the take's own) */
      if (k < 0.999) { for (const F of a.fing) { _hq.copy(F.b.quaternion); F.b.quaternion.copy(F.q).slerp(_hq, k); }
        for (const F of a.fingRest) { _hq.copy(F.b.quaternion); F.b.quaternion.copy(F.q).slerp(_hq, k); }
        a.hand.updateWorldMatrix(false, true); }
    }
    /* ONE HAND onto a thing, by k: its palm's middle at `at` (a point of the thing's surface), its fingers along `f`,
       its palm facing `n` (into the thing). o: { back: how far behind the palm's middle the wrist is, in metres (the
       hand's own measure unless said); off: how far the wrist stands off the surface; out, down: the elbow's side,
       from the shoulder } */
    function handTo(P, sd, at, f, n, k = 1, o = {}) {
      const As = P && P.ready ? armsOf(P) : null, a = As && As[sd]; if (!a || !(k > 0)) return false;
      if (!a.wrote) { a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
      P.group.updateWorldMatrix(true, true);
      const ks = smo(c01(k));
      _hf.set(f[0], f[1], f[2]).normalize(); _hn.set(n[0], n[1], n[2]); _hn.addScaledVector(_hf, -_hn.dot(_hf)).normalize();
      _hW.set(at[0], at[1], at[2]).addScaledVector(_hf, -(o.back != null ? o.back : a.palm)).addScaledVector(_hn, -(o.off != null ? o.off : 0.022));
      a.hand.getWorldPosition(_hb); _hW.set(lp(_hb.x, _hW.x, ks), lp(_hb.y, _hW.y, ks), lp(_hb.z, _hW.z, ks));
      a.up.getWorldPosition(_hP); P.group.getWorldQuaternion(_hq); _hL.set(1, 0, 0).applyQuaternion(_hq);
      _hP.addScaledVector(_hL, a.side * (o.out != null ? o.out : 0.3)); _hP.y -= (o.down != null ? o.down : 0.32);
      /* (o.aft: the elbow drawn behind the body too, for a hand held at the hip: the woman with the taper. Absent, nothing moves) */
      if (o.aft) { _hL.set(0, 0, 1).applyQuaternion(_hq); _hP.addScaledVector(_hL, -o.aft); }
      armTo(a, _hW, _hP);
      _ha.crossVectors(_hn, _hf); _hm.makeBasis(_ha, _hn, _hf); _hm2.makeBasis(a.aL, a.nL, a.fL).transpose(); _hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);
      a.hand.parent.getWorldQuaternion(_hq2); _hq.premultiply(_hq2.invert());
      if (ks < 0.999) a.hand.quaternion.slerp(_hq, ks); else a.hand.quaternion.copy(_hq);
      a.hand.updateWorldMatrix(false, true);
      return true;
    }
    /* both hands, from a grip (baiGrip below) */
    function handsTo(P, grip, k = 1) { if (!grip) return; for (const sd of ['L', 'R']) if (grip[sd]) handTo(P, sd, grip[sd].at, grip[sd].f, grip[sd].n, k, grip[sd]); }
    /* WHERE TWO HANDS LIE ON A BAI SRI that stands at `c` (the middle of its foot, in the world) drawn at size s, for a
       body at `from` (so "forward" is from the body to the bowl). ON it (a master's: the palms down and in on the tiers
       of marigold above the bowl's rim, the fingers forward and a little down) or UNDER it (the one who offers it: the
       palms up and in under the bowl's swell, the fingers forward and up). The bowl's measures are the model's own
       (tools/probes/bands.mjs: the foot 0.09 m wide, the swell 0.13 at 0.15 m, the rim 0.19 at 0.21, tiers above) */
    function baiGrip(c, s, from, how = 'on') {
      const fx = c[0] - from[0], fz = c[2] - from[1], d = Math.hypot(fx, fz) || 1, F = [fx / d, fz / d], Lf = [F[1], -F[0]], out = {};
      for (const [sd, sg] of [['L', 1], ['R', -1]]) {
        if (how === 'on') { const r = 0.128 * s, y = 0.285 * s;
          out[sd] = { at: [c[0] + Lf[0] * sg * r - F[0] * 0.035, c[1] + y, c[2] + Lf[1] * sg * r - F[1] * 0.035],
                      f: [F[0] * 0.9 - Lf[0] * sg * 0.32, -0.3, F[1] * 0.9 - Lf[1] * sg * 0.32], n: [-Lf[0] * sg * 0.62, -0.78, -Lf[1] * sg * 0.62], out: 0.3, down: 0.3 }; }
        else { const r = 0.112 * s, y = 0.105 * s;
          out[sd] = { at: [c[0] + Lf[0] * sg * r - F[0] * 0.03, c[1] + y, c[2] + Lf[1] * sg * r - F[1] * 0.03],
                      f: [F[0] * 0.85 - Lf[0] * sg * 0.22, 0.48, F[1] * 0.85 - Lf[1] * sg * 0.22], n: [-Lf[0] * sg * 0.8, 0.55, -Lf[1] * sg * 0.8], out: 0.22, down: 0.4 }; }
      }
      return out;
    }
    /* WHERE TWO HANDS CARRY A TRAY that stands at `c` (the middle of its foot, in the world), its foot r in radius, for a
       body at `from`: the palms up under its foot at either side, the fingers forward and a little in */
    function trayGrip(c, r, from) {
      const fx = c[0] - from[0], fz = c[2] - from[1], d = Math.hypot(fx, fz) || 1, F = [fx / d, fz / d], Lf = [F[1], -F[0]], out = {};
      for (const [sd, sg] of [['L', 1], ['R', -1]])
        out[sd] = { at: [c[0] + Lf[0] * sg * r * 0.84 - F[0] * 0.03, c[1] - 0.004, c[2] + Lf[1] * sg * r * 0.84 - F[1] * 0.03],
                    f: [F[0] * 0.92 - Lf[0] * sg * 0.3, 0.1, F[1] * 0.92 - Lf[1] * sg * 0.3], n: [-Lf[0] * sg * 0.25, 0.95, -Lf[1] * sg * 0.25], out: 0.2, down: 0.42 };
      return out;
    }
    /* in play: a body's hands eased onto a grip and off it again (a grip may be a function, answering where the thing
       is now); in a film handsTo() is called by the film's own clock */
    function lay(P, grip, o = {}) { if (!P) return; if (grip) { P.lay = { grip, secs: o.secs || 0.8 }; P.layLast = P.lay; } else { P.lay = null; P.layOut = o.secs || 0.8; } }
    function layTick(P, wdt) {
      const G = P.lay, secs = G ? G.secs : (P.layOut || 0.8);
      P.layK = G ? Math.min(1, (P.layK || 0) + wdt / secs) : Math.max(0, (P.layK || 0) - wdt / secs);
      const L = G || P.layLast; if (!L || !(P.layK > 0)) return;
      handsTo(P, typeof L.grip === 'function' ? L.grip() : L.grip, P.layK);
    }
    /* HIS HANDS AT REST (o.handsOn; Chad, 12 Nov 2026, of the three monks as they first went live: "Look at the arms
       and hands of those monks, its completely unacceptable, how did that pass your review?"). MINE, both times: a
       seated take lays a body's hands where the body it was made on had its thighs, and on these robed bodies they went
       into the cloth; my first fix sent each palm flat onto the lap whatever the arm had to do (the wrists broke back,
       the elbows flared, the fingers stood stiff: claws), and my second moved the take's own arm as little as it could
       (the take's fingers closed into fists on the robe; Chad's monk's hands hung in the air before his knees). Both
       went past me in small pictures; and my third, the first laid as below, sent both elbows back and IN, inside his
       flank, the forearms out through the roll of his robe at the waist (an elbow bent toward a point behind the wrist,
       and by the shortest arc), seen only when the pictures were opened full size. So a rest is now DESIGNED as a body
       rests, and every one is photographed full size, high res, from before him, from each side and close on each
       hand, before it is built on (tracker §15.5).
       how 'lap': THE PALMS ON THE THIGHS, THE ELBOWS AT HIS SIDES. Each palm's middle on what is drawn of his lap (his
         body without his arms, read as heights up to 30 cm over his hip joints: `top`), wherever along the thigh leaves
         the reach from shoulder to wrist `ratio` of the arm's length (0.87, an elbow bent as an arm at rest bends it),
         the thigh's middle preferred where it cannot be had (or at `at`, if given); `out` to its outer side. The elbow
         behind the line from shoulder to wrist and below it, turned out from his side a step at a time until the upper
         arm and the forearm, each swept at its own thickness, clear what is drawn of him; the arm solved about its own
         elbow's hinge, read off his take (armHinge). The fingers carried on along the forearm's own line seen from
         above, a quarter of the way toward the thigh's, following the cloth's slope, the palm facing the cloth; the
         wrist `off` above it. Fingers with bones are his file's own at rest (the bind pose: a relaxed open hand), each
         joint curled by `curl` toward the palm, the little finger most. Measured once, on the take he rests in at its
         window's start, and reported (P.restRep: where, the reach, how far turned out, the wrist's bend).
       A HAND OF ONE PIECE (Chad's monk: no finger bones; each hand is his scan's, open, the fingers spread and a little
         cupped: tools/probes/handaxes.mjs, and photographed) is laid the same way by its own measured axes (handAxes).
         Palms joined before his chest were tried first, episode 3's solve and then one of mine, and refused by
         photograph: open spread fingers cannot press flat, and from in front the two hands showed as two open palms
         side by side.
       Laid every frame after the mixer has posed him, and taken off before it runs again (armsBack: the v11.5 law) */
    const _rhA = new THREE.Vector3(), _rhB = new THREE.Vector3(), _rhC = new THREE.Vector3(), _rhD = new THREE.Vector3(), _rhQ = new THREE.Quaternion(), _rhQ2 = new THREE.Quaternion();
    const FINGERS = ['Index', 'Middle', 'Ring', 'Pinky'];
    /* (a bone's turn in its parent in the bind pose, from the skin's own inverse binds) */
    function bindLocal(P, b) {
      for (const sm of P.lv[1] || []) { const sk = sm.skeleton, i = sk.bones.indexOf(b), ip = b.parent ? sk.bones.indexOf(b.parent) : -1; if (i < 0 || ip < 0) continue;
        const m = new THREE.Matrix4().copy(sk.boneInverses[ip]).multiply(new THREE.Matrix4().copy(sk.boneInverses[i]).invert());     // (the parent's bind inverted, times this bone's bind)
        const q = new THREE.Quaternion(); m.decompose(new THREE.Vector3(), q, new THREE.Vector3()); return q; }
      return null;
    }
    /* A MAN SITTING ON A CHAIR AS PHOTOGRAPH 2'S MONKS SIT (o.seat.down: { y, sink, edge, r, apron, sole }): his bottom
       on the seat, his feet flat on the ground below his knees, whatever take he sits in. Chad's monk's chair-sits
       perch, made for a seat some 8 cm higher than this chair's (his hip joints 17 cm over his knees, his thighs sloping
       thirty-three degrees: sitread.mjs), so set down by his soles his bottom hung over the seat, and set on the seat his
       feet went under the ground. So his bottom is set on the seat (the second hundredth of the skin his hips and
       thighs carry, `sink` into it), and each LEG is solved as two bones (armTo, the arms' own solver) from his hip
       joint to where the take puts that ankle, on the ground (its sole `sole` from it), the knee forward; each foot
       keeps the turn the take gives it in the world. Then he is brought forward until his shins, between the seat's
       top and the foot of its apron, stand `r` past its front face (`edge` ahead of his spot), feet and all. Laid every
       frame after the mixer has posed him and taken off before it runs again (armsBack), as a hand's grip is */
    function seatDown(P, name, SE, skins) {
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const v = new THREE.Vector3(), loc = (b) => { b.getWorldPosition(v); return P.group.worldToLocal(v.clone()); };
      const feet = { Left: [], Right: [] }; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();
      for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const role = q.skeleton.bones.map(b => /^(mixamorig:?)?(Hips|(Left|Right)UpLeg)$/.test(b.name) ? 'U' : /^(mixamorig:?)?Left(Foot|Toe\w*)$/.test(b.name) ? 'Left' : /^(mixamorig:?)?Right(Foot|Toe\w*)$/.test(b.name) ? 'Right' : '');
        const SM = FASTSKIN ? skinMats(q) : null;
        const K9 = skRows(q); for (let i = 0; i < pos.count; i++) { let wU = 0, wL = 0, wR = 0; for (let c = 0; c < 4; c++) { const r = role[skI(K9, i, c)]; if (r) { const w = skW(K9, i, c); if (r === 'U') wU += w; else if (r === 'Left') wL += w; else wR += w; } }
          if (wU >= 0.5 || wL < 0.5 && wR < 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);      // (his feet alone are asked for below; what hangs under his hips was read and used by nobody)
          feet[wL >= 0.5 ? 'Left' : 'Right'].push([v.x, v.y, v.z]); } }
      const H = loc(P.hips), K = SE.down, legs = { R: {}, wrote: false, keepKnee: K.knees === 'keep', tuck: K.tuck !== false };
      /* (his bottom: `hipOver` under his hip joints. Read from his skin it cannot be: his scan is his robe, and what
         hangs lowest under his hips in a seated take is the robe's skirt, 24 to 31 cm down (measured twice, and lifted
         off the chair both times: photographed). A seated man's hip joints stand some 12 to 15 cm over the seat
         (measured on the two new monks in the library's chair-sit: 15, in thick robes) */
      const bottom = H.y - (K.hipOver != null ? K.hipOver : 0.13), drop = bottom - (SE.y - (K.sink != null ? K.sink : 0.01));
      for (const S0 of ['Left', 'Right']) { const up = bone(S0 + 'UpLeg'), fore = bone(S0 + 'Leg'), foot = bone(S0 + 'Foot'); if (!up || !fore || !foot || !feet[S0].length) { console.warn(P.key + ': no ' + S0 + ' leg to seat'); return null; }
        const A0 = loc(foot), K0 = loc(fore);
        let sole = Infinity; for (const q of feet[S0]) if (q[1] < sole) sole = q[1];
        let footQ = P.group.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(foot.getWorldQuaternion(new THREE.Quaternion()));
        /* A FOOT LAID FLAT (K.flat: v26.2 debug, the masters' feet on the ground). A chair-sit made for a higher seat
           holds the foot toe down; set on the ground as the take has it, the foot stood on its toes. So the foot is turned
           about its own breadth until the lowest of its heel and the lowest of its toes are level (the sole flat on the
           ground), the turn taken at the ankle, and the ankle set by the sole so turned */
        if (K.flat) { const toe = bone(S0 + 'ToeBase'), T0 = toe ? loc(toe) : null;
          if (T0) { const fd = new THREE.Vector3(T0.x - A0.x, 0, T0.z - A0.z); if (fd.lengthSq() > 1e-6) { fd.normalize();
            let s0 = Infinity, s1 = -Infinity; for (const q of feet[S0]) { const u = (q[0] - A0.x) * fd.x + (q[2] - A0.z) * fd.z; if (u < s0) s0 = u; if (u > s1) s1 = u; }
            const span = s1 - s0, heel = [0, Infinity], toes = [0, Infinity];
            for (const q of feet[S0]) { const u = (q[0] - A0.x) * fd.x + (q[2] - A0.z) * fd.z;
              if (u < s0 + 0.3 * span && q[1] < heel[1]) { heel[0] = u; heel[1] = q[1]; } if (u > s1 - 0.3 * span && q[1] < toes[1]) { toes[0] = u; toes[1] = q[1]; } }
            if (span > 0.08 && heel[1] < Infinity && toes[1] < Infinity && toes[0] - heel[0] > 0.05) {
              const d3 = new THREE.Vector3().copy(fd).multiplyScalar(toes[0] - heel[0]); d3.y = toes[1] - heel[1]; d3.normalize();
              const qF = new THREE.Quaternion().setFromUnitVectors(d3, fd); footQ = qF.clone().multiply(footQ);
              sole = Infinity; const pv = new THREE.Vector3();
              for (const q of feet[S0]) { pv.set(q[0] - A0.x, q[1] - A0.y, q[2] - A0.z).applyQuaternion(qF); if (pv.y + A0.y < sole) sole = pv.y + A0.y; }
              (legs.flat = legs.flat || {})[S0] = +(Math.atan2(d3.y, Math.hypot(d3.x, d3.z)) * 180 / Math.PI).toFixed(1); } } } }
        /* (the ankle where the take has it across the ground, its sole on it; the knee's pole well ahead of the take's knee) */
        legs.R[S0] = { up, fore, foot, ank: new THREE.Vector3(A0.x, A0.y - sole + (K.sole != null ? K.sole : -0.005), A0.z), pole: new THREE.Vector3(K0.x * 1.15, K0.y + 0.1, K0.z + 0.6),
          footQ, qUp: new THREE.Quaternion(), qFore: new THREE.Quaternion(), qFoot: new THREE.Quaternion(),
          /* (a body whose legs are a graft on bones of their own beside its own legs: Grandmaster Pho's, leggraft.mjs,
             thigh and shin hung from his hips. They are turned as his own legs are turned, or his shins would stay
             where the take has them while his feet went where the seat lays them) */
          gUp: bone(S0 + 'LegGraftUp'), gLow: bone(S0 + 'LegGraftLow'), qGUp: new THREE.Quaternion(), qGLow: new THREE.Quaternion() }; }
      /* lowered by `drop`: the targets in the group's frame are where the ground is, so they do not move with him */
      P.restLegs = legs; P.model.position.set(0, -drop, 0); P.group.updateMatrixWorld(true); seatLegsLay(P);
      /* forward until the shins clear the seat's front face */
      let back = Infinity; const apron = K.apron != null ? K.apron : 0.14;
      for (const S0 in legs.R) { const r = legs.R[S0], Kn = loc(r.fore), An = loc(r.foot);
        for (const h of [SE.y, SE.y - apron]) { const t = Kn.y > An.y ? Math.max(0, Math.min(1, (Kn.y - h) / (Kn.y - An.y))) : 0; back = Math.min(back, Kn.z + t * (An.z - Kn.z) - H.z); } }
      const fwd = Math.max(0, K.edge + (K.r != null ? K.r : 0.055) - back);
      /* (measured with his model at the group's origin; played, it stands where `centre` puts his hips, `off`, and
         `fwd` further forward: the feet go with him) */
      const off = P.off[name] || [0, 0];
      for (const S0 in legs.R) { const r = legs.R[S0]; r.ank.x -= off[0]; r.ank.z += fwd - off[1]; r.pole.x -= off[0]; r.pole.z += fwd - off[1]; }
      armsBack(P); P.model.position.set(0, 0, 0); P.group.updateMatrixWorld(true);
      return { legs, lift: -drop, fwd, rep: { bottom: +bottom.toFixed(3), drop: +drop.toFixed(3), fwd: +fwd.toFixed(3), shins: +back.toFixed(3), flat: legs.flat || null } };
    }
    /* A KNEEL LAID ON THE FLOOR (v26.18). The kneel the woman who serves him and Ton wear in the hall was made on
       another body, and on theirs it knelt with the shins in the air: measured in the lab, her knees 13 and 16 cm over
       the tile, her ankles 15 and 17, the whole body held up on the tips of her toes behind her (the lowest of her skin),
       and the same on Ton. A real kneel sits back on the heels: the knees on the floor in front, the shins flat along it,
       the tops of the feet flat behind, the hips a little over the heels. So the body is let down (`drop`), the take's
       thigh kept to its own heading in plan and brought down until the knee is on the floor, the shin laid flat back
       along its own heading, and the foot turned to point back along the floor: the legs laid by the seated legs' own
       layer (seatLegsLay, armTo), only while the kneel is worn (P.kneelTakes, seatShare). Measured at the window's middle
       of the take; its own legs barely move across the window (the knees 2 cm) */
    function kneelLegs(P, name = 'seiza', K = {}) {
      if (!P || !P.ready || !P.acts[name] || !P.hips || P.kneelTakes) return null;
      const drop = K.drop != null ? K.drop : 0.09, kneeY = K.knee != null ? K.knee : 0.065, ankY = K.ankle != null ? K.ankle : 0.065, toeY = K.toe != null ? K.toe : 0.055;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      armsBack(P);
      const W = P.win && P.win[name], A = P.acts[name], d = A.getClip().duration, w0 = {};
      for (const k in P.acts) { w0[k] = P.acts[k].getEffectiveWeight(); P.acts[k].setEffectiveWeight(k === name ? 1 : 0); }
      const t0 = A.time; A.time = W ? (((W[0] + W[1] / 2) % d) + d) % d : d / 2; P.mixer.update(0);
      const m0 = P.model.position.clone(); P.model.position.set(0, 0, 0); P.group.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(P.group.matrixWorld).invert(), gq = P.group.getWorldQuaternion(new THREE.Quaternion()).invert();
      const loc = (b) => b.getWorldPosition(new THREE.Vector3()).applyMatrix4(inv);
      const legs = { R: {}, kneel: true }, rep = {};
      for (const S0 of ['Left', 'Right']) {
        const up = bone(S0 + 'UpLeg'), fore = bone(S0 + 'Leg'), foot = bone(S0 + 'Foot'), toe = bone(S0 + 'ToeBase');
        if (!up || !fore || !foot || !toe) { console.warn(P.key + ': no ' + S0 + ' leg to kneel'); legs.R = null; break; }
        const H = loc(up), Kn = loc(fore), An = loc(foot), Tn = loc(toe);
        const L1 = H.distanceTo(Kn), L2 = Kn.distanceTo(An), L3 = An.distanceTo(Tn);
        H.y -= drop;
        const th = new THREE.Vector2(Kn.x - H.x, Kn.z - H.z).normalize(), dy1 = H.y - kneeY, r1 = Math.sqrt(Math.max(0, L1 * L1 - dy1 * dy1));
        const knee = new THREE.Vector3(H.x + th.x * r1, kneeY, H.z + th.y * r1);
        const sh = new THREE.Vector2(An.x - Kn.x, An.z - Kn.z).normalize(), dy2 = kneeY - ankY, r2 = Math.sqrt(Math.max(0, L2 * L2 - dy2 * dy2));
        const ank = new THREE.Vector3(knee.x + sh.x * r2, ankY, knee.z + sh.y * r2);
        const ft = new THREE.Vector2(Tn.x - An.x, Tn.z - An.z).normalize(), dy3 = ankY - toeY, r3 = Math.sqrt(Math.max(0, L3 * L3 - dy3 * dy3));
        const vNow = new THREE.Vector3().subVectors(Tn, An).normalize(), vNew = new THREE.Vector3(ft.x * r3, toeY - ankY, ft.y * r3).normalize();
        const footQ = new THREE.Quaternion().setFromUnitVectors(vNow, vNew).multiply(gq.clone().multiply(foot.getWorldQuaternion(new THREE.Quaternion())));
        /* (the pole points out from the hip-to-ankle line through the knee wanted, so the solve puts the knee there and
           nowhere lower: a pole set under and before it drew the knees 2 cm into the tile, measured in the hall) */
        const ax = new THREE.Vector3().subVectors(ank, H).normalize(), foot0 = H.clone().addScaledVector(ax, new THREE.Vector3().subVectors(knee, H).dot(ax));
        const pole = knee.clone().addScaledVector(new THREE.Vector3().subVectors(knee, foot0).normalize(), 0.5);
        legs.R[S0] = { up, fore, foot, ank, pole, footQ,
          qUp: new THREE.Quaternion(), qFore: new THREE.Quaternion(), qFoot: new THREE.Quaternion(), gUp: null, gLow: null, qGUp: new THREE.Quaternion(), qGLow: new THREE.Quaternion() };
        rep[S0] = { kneeWas: +Kn.y.toFixed(3), ankleWas: +An.y.toFixed(3), toeWas: +Tn.y.toFixed(3), knee: [knee.x, knee.z].map(v => +v.toFixed(3)), ankle: [ank.x, ank.z].map(v => +v.toFixed(3)) };
      }
      A.time = t0; for (const k in P.acts) P.acts[k].setEffectiveWeight(w0[k]); P.model.position.copy(m0); P.mixer.update(0); P.group.updateMatrixWorld(true);
      if (!legs.R) return null;
      P.offY[name] = (P.offY[name] || 0) + drop; P.restLegs = legs; P.kneelTakes = new RegExp('^' + name + '$');
      personSettle(P); P.kneelRep = rep; return rep;
    }
    /* THE KNEELERS' HANDS ON THEIR THIGHS (v26.18). Laid on the floor, the kneel's own arms hung straight down past the
       thighs to the tile, photographed from her side and front in the hall: a woman kneeling to serve, and Ton kneeling
       beside the mat, rest their hands on their thighs. The seated people's own layer lays them (restHands, 'lap': the
       hands on what the body offers under them), solved in the kneel at its window's middle and drawn only while the
       kneel is worn (`only`), with the kneeling crowd's own options (c_crowd.js KNEEL_HANDS: the wrist solved against
       its forearm; the monks' options left her wrists 35 degrees toward the thumb, jointscan) */
    function kneelHands(P, name = 'seiza', K = { how: 'lap', out: 0.035, inner: 0, turn: 0.2 }) {
      if (!P || !P.ready || !P.acts[name] || !P.kneelTakes) return null;
      const W = P.win && P.win[name], A = P.acts[name], d = A.getClip().duration, w0 = {}, pw0 = Object.assign({}, P.w);
      for (const k in P.acts) { w0[k] = P.acts[k].getEffectiveWeight(); P.acts[k].setEffectiveWeight(k === name ? 1 : 0); }
      for (const k in P.w) P.w[k] = 0; P.w[name] = 1;
      const t0 = A.time; A.time = W ? (((W[0] + W[1] / 2) % d) + d) % d : d / 2; P.mixer.update(0); personSettle(P); P.group.updateMatrixWorld(true);
      const r = restHands(P, K);
      if (P.restHands) P.restHands.only = new RegExp('^' + name + '$');
      armsBack(P); A.time = t0; for (const k in P.acts) P.acts[k].setEffectiveWeight(w0[k]);
      for (const k in P.w) delete P.w[k]; Object.assign(P.w, pw0); P.mixer.update(0); personSettle(P); P.group.updateMatrixWorld(true);
      return r;
    }
    const _slA = new THREE.Vector3(), _slB = new THREE.Vector3(), _slQ = new THREE.Quaternion();
    const _slQ1 = new THREE.Quaternion(), _slQ2 = new THREE.Quaternion(), _slQ3 = new THREE.Quaternion(), _slQ4 = new THREE.Quaternion(), _slQd = new THREE.Quaternion(), _slQp = new THREE.Quaternion();
    /* (how far he wears a take that SITS, by the takes' weights: a seated man's legs are laid only while he sits. In the
       late afternoon's photograph the masters stand in Idle_3, and laid there their feet were pinned to where they
       sit: v26.2 debug. A fade between a seat and a stand lays them that share of the way) */
    const _slT = new THREE.Quaternion();
    function seatShare(P) { if (P.kneelTakes) { let k = 0; for (const n in P.w) if (P.kneelTakes.test(n)) k += P.w[n]; return Math.min(1, k); }
      const so = P.o.seat; if (!so || !so.takes) return 1 - (P.riseK || 0); let k = 0; for (const n in P.w) if (so.takes.test(n)) k += P.w[n]; return Math.min(1, k) * (1 - (P.riseK || 0)); }
    /* THE SHIN SWUNG, THE KNEE KEPT (o.seat.down.knees 'keep': Grandmaster Pho). His robe below the waist is cloth baked
       round each take's own thighs (robesim, robeshell: v24.47), so legs laid from the hip (armTo) lifted his knees
       through it: skin through the white, photographed (v26.2 debug). So his thigh stays as the take has it and only the
       shin turns about the knee, the ankle brought to the height the seat lays it at, kept to the take's own reach
       aside, the rest of its reach forward or (`tuck`) back under the seat: a man sitting with his feet drawn in */
    const _skK = new THREE.Vector3(), _skA = new THREE.Vector3(), _skF = new THREE.Vector3(), _skL = new THREE.Vector3(), _skN = new THREE.Vector3(), _skQ = new THREE.Quaternion(), _skP = new THREE.Quaternion();
    function shinTo(r, yT, tuck) {
      r.fore.getWorldPosition(_skK); r.foot.getWorldPosition(_skA);
      const L = _skK.distanceTo(_skA); if (!(L > 1e-4)) return;
      const dy = Math.max(-L + 1e-4, Math.min(L - 1e-4, yT - _skK.y));
      _skF.set(0, 0, 1).applyQuaternion(_slQ); _skF.y = 0; _skF.normalize();            // (the body's front, flat)
      const ax = _skA.x - _skK.x, az = _skA.z - _skK.z, along = ax * _skF.x + az * _skF.z;
      _skL.set(ax - along * _skF.x, 0, az - along * _skF.z);                            // (the take's reach aside, kept)
      const room = L * L - dy * dy - _skL.lengthSq(), c = room > 0 ? Math.sqrt(room) * (tuck ? -1 : Math.sign(along) || 1) : 0;
      _skN.set(_skK.x + _skL.x + _skF.x * c, _skK.y + dy, _skK.z + _skL.z + _skF.z * c);
      _skA.sub(_skK).normalize(); _skN.sub(_skK).normalize();
      _skQ.setFromUnitVectors(_skA, _skN); r.fore.getWorldQuaternion(_skP); _skQ.multiply(_skP);
      r.fore.parent.getWorldQuaternion(_skP); r.fore.quaternion.copy(_skP.invert().multiply(_skQ)); r.fore.updateWorldMatrix(false, true);
    }
    function seatLegsLay(P) {
      const LG = P.restLegs; if (!LG) return;
      const share = seatShare(P); if (!(share > 0.001)) return;
      P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_slQ);
      for (const S0 in LG.R) { const r = LG.R[S0];
        if (!LG.wrote) { r.qUp.copy(r.up.quaternion); r.qFore.copy(r.fore.quaternion); r.qFoot.copy(r.foot.quaternion);
          if (r.gUp) r.qGUp.copy(r.gUp.quaternion); if (r.gLow) r.qGLow.copy(r.gLow.quaternion); }
        if (r.gUp) { r.up.getWorldQuaternion(_slQ1); r.fore.getWorldQuaternion(_slQ2); r.gUp.getWorldQuaternion(_slQ3); if (r.gLow) r.gLow.getWorldQuaternion(_slQ4); }
        _slA.copy(r.ank); P.group.localToWorld(_slA); _slB.copy(r.pole); P.group.localToWorld(_slB);
        if (LG.keepKnee) shinTo(r, _slA.y, LG.tuck); else armTo({ up: r.up, fore: r.fore, hand: r.foot }, _slA, _slB);
        r.foot.parent.getWorldQuaternion(_hq2); _hq.copy(_slQ).multiply(r.footQ); r.foot.quaternion.copy(_hq2.invert().multiply(_hq)); r.foot.updateWorldMatrix(false, true);
        /* (a graft's thigh turned in the world as his own thigh was, and its shin as his own shin: D = after x before^-1) */
        if (r.gUp) { r.up.getWorldQuaternion(_slQd).multiply(_slQ1.invert()); _slQ3.premultiply(_slQd);
          r.gUp.parent.getWorldQuaternion(_slQp); r.gUp.quaternion.copy(_slQp.invert().multiply(_slQ3)); r.gUp.updateWorldMatrix(false, true);
          if (r.gLow) { r.fore.getWorldQuaternion(_slQd).multiply(_slQ2.invert()); _slQ4.premultiply(_slQd);
            r.gLow.parent.getWorldQuaternion(_slQp); r.gLow.quaternion.copy(_slQp.invert().multiply(_slQ4)); r.gLow.updateWorldMatrix(false, true); } }
        /* (part of the way, while he goes from sitting to standing or back: each turn eased from the take's own) */
        if (share < 0.999) { for (const [b, q0] of [[r.up, r.qUp], [r.fore, r.qFore], [r.foot, r.qFoot], [r.gUp, r.qGUp], [r.gLow, r.qGLow]]) { if (!b) continue;
            _slT.copy(b.quaternion); b.quaternion.copy(q0).slerp(_slT, share); }
          r.up.updateWorldMatrix(false, true); if (r.gUp) r.gUp.updateWorldMatrix(false, true); } }
      LG.wrote = true;
    }
    /* A HAND OF ONE PIECE, MEASURED (tools/probes/handaxes.mjs reads the same from the file): its skin in the hand bone's
       own bind frame, and its three axes (the longest is the fingers' line, signed toward the tip bone; the shortest, the
       palm's facing, signed toward his middle as his arms hang at his sides in the bind pose); how long the hand is
       along its fingers and how far the palm's skin stands from the bone. Chad's monk's tip bone lies 27 to 31 degrees
       off his fingers' line: laid by it, his two hands met only at the heels, in a V */
    function handAxes(P, A, sd) {
      const a = A[sd], hand = a.hand, tip = hand.children.find(ch => ch.isBone), pts = [], S0 = sd === 'L' ? 'Left' : 'Right', v = new THREE.Vector3(); let ri = null;
      for (const o of P.lv[1] || []) { if (!o.skeleton) continue; const bi = o.skeleton.bones.indexOf(hand), ti = tip ? o.skeleton.bones.indexOf(tip) : -1, sI = o.geometry.attributes.skinIndex, sW = o.geometry.attributes.skinWeight; if (bi < 0 || !sI || !sW) continue;
        const bw = new THREE.Matrix4().copy(o.skeleton.boneInverses[bi]).invert(); if (!ri) ri = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(bw)).invert();
        const pos = o.geometry.attributes.position, bwI = o.skeleton.boneInverses[bi];
        for (let i = 0; i < pos.count; i++) { let w = 0; for (let k = 0; k < 4; k++) { const j = sI.getComponent(i, k); if (j === bi || (ti >= 0 && j === ti)) w += sW.getComponent(i, k); } if (w < 0.6) continue;
          v.fromBufferAttribute(pos, i).applyMatrix4(o.bindMatrix).applyMatrix4(bwI); pts.push(v.clone()); } }
      if (pts.length < 30 || !ri) { console.warn(P.key + ': too little skin on his ' + S0 + ' hand to measure'); return null; }
      const mean = new THREE.Vector3(); for (const q of pts) mean.add(q); mean.multiplyScalar(1 / pts.length);
      const Cv = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (const q of pts) { const d = [q.x - mean.x, q.y - mean.y, q.z - mean.z]; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) Cv[r][c] += d[r] * d[c]; }
      const axes = []; for (let e = 0; e < 3; e++) { let x = [0.3 + e, 0.7, 0.2 - e];
        for (let it = 0; it < 300; it++) { x = [0, 1, 2].map(r => Cv[r][0] * x[0] + Cv[r][1] * x[1] + Cv[r][2] * x[2]); const l = Math.hypot(x[0], x[1], x[2]) || 1; x = x.map(u => u / l); }
        const lam = [0, 1, 2].reduce((sm, r) => sm + (Cv[r][0] * x[0] + Cv[r][1] * x[1] + Cv[r][2] * x[2]) * x[r], 0); axes.push(new THREE.Vector3(x[0], x[1], x[2]));
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) Cv[r][c] -= lam * x[r] * x[c]; }
      const fL = axes[0].clone(); if (tip ? fL.dot(tip.position) < 0 : fL.dot(a.fL) < 0) fL.negate();
      let len = 0; for (const q of pts) len = Math.max(len, q.dot(fL));
      const nL = axes[2].clone().addScaledVector(fL, -axes[2].dot(fL)).normalize();
      { const bw = nL.clone().applyQuaternion(ri.clone().invert()); if (bw.x * (S0 === 'Left' ? 1 : -1) > 0) nL.negate(); }
      const ds = pts.map(q => q.dot(nL)).sort((x, y) => x - y);
      return { fL, nL, aL: new THREE.Vector3().crossVectors(nL, fL).normalize(), len, depth: ds[Math.floor(ds.length * 0.97)] };
    }
    function restHands(P, K = {}) {
      const A = P && P.ready ? armsOf(P) : null, skins = P.lv[1]; P.restHands = null; P.restRep = null;
      if (!A || !skins || !skins.length) return null;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      armsBack(P); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
      if (P.upr) { uprightLay(P); P.group.updateMatrixWorld(true); }
      /* (his legs where his seat lays them: the lap the hands lie on is theirs) */
      if (P.restLegs) { seatLegsLay(P); P.group.updateMatrixWorld(true); }
      /* (the take's own turns kept, so that what is solved here is taken off again: armsBack) */
      for (const sd in A) { const a = A[sd]; a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
      const loc = (b, out) => { b.getWorldPosition(out); return P.group.worldToLocal(out); };
      const R = {}, rep = {};
      /* how 'lap': his body without his arms, as heights over the ground on a grid in his own frame */
      const CELL = 0.012, X0 = -0.6, Z0 = -0.6, NX = 100, NZ = 112, H = new Float32Array(NX * NZ).fill(-Infinity), v = new THREE.Vector3();
      /* (and the same points in cells of 3 cm, so an arm can be swept through him at its own thickness: clearSeg) */
      const VC = 0.03, near = [];
      /* (the heights are his LAP's: nothing over his hip joints by more than 30 cm is read into them. Sought nearer his
         hips, a palm's place came under his face, and the highest thing drawn there was his nose) */
      const hipB = bone('Hips'), LAPTOP = hipB ? loc(hipB, new THREE.Vector3()).y + 0.3 : Infinity; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();
      for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const arm = q.skeleton.bones.map(b => /(Shoulder|Arm|Hand)|^Drape/.test(b.name));
        const SM = FASTSKIN ? skinMats(q) : null;
        const K9 = skRows(q); for (let i = 0; i < pos.count; i++) { let a = 0; for (let c = 0; c < 4; c++) if (arm[skI(K9, i, c)]) a += skW(K9, i, c); if (a > 0.3) continue;
          if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);
          near.push(v.x, v.y, v.z);
          if (v.y > LAPTOP) continue;
          const cx = Math.round((v.x - X0) / CELL), cz = Math.round((v.z - Z0) / CELL); if (cx < 0 || cz < 0 || cx >= NX || cz >= NZ) continue; if (v.y > H[cz * NX + cx]) H[cz * NX + cx] = v.y; } }
      const H2 = new Float32Array(NX * NZ); for (let cz = 0; cz < NZ; cz++) for (let cx = 0; cx < NX; cx++) { let m = -Infinity; for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const x = cx + dx, z = cz + dz; if (x >= 0 && z >= 0 && x < NX && z < NZ && H[z * NX + x] > m) m = H[z * NX + x]; } H2[cz * NX + cx] = m; }
      const top = (x, z) => { const cx = Math.round((x - X0) / CELL), cz = Math.round((z - Z0) / CELL); return cx < 0 || cz < 0 || cx >= NX || cz >= NZ ? -Infinity : H2[cz * NX + cx]; };
      const OUT = K.out != null ? K.out : 0.01, TURN = K.turn != null ? K.turn : 0.2, OFF0 = K.off != null ? K.off : 0.022, RATIO = K.ratio != null ? K.ratio : 0.87;
      const CURL = K.curl || [0.22, 0.38, 0.22], SPREAD = [1.0, 1.06, 1.14, 1.24];
      /* (is anything drawn of him within r of p? and is a segment clear of him at that thickness, from `from` of its
         length on, a ball of radius skipR about skipC aside: the cloth a palm lies on) */
      /* (25 Dec 2026: the cells laid out as one block and their points one cell after another, where each cell had been looked up by its number among thousands, at each of a hundred and twenty-five round every place tried; a cell no part of which is within r is not opened. The answer is the same: whether any point is nearer than r) */
      let GR = null; const cells = () => { const n = near.length / 3, C = new Int32Array(near.length), lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]; for (let i = 0; i < near.length; i++) { const c = C[i] = Math.floor(near[i] / VC), a = i % 3; if (c < lo[a]) lo[a] = c; if (c > hi[a]) hi[a] = c; }
        if (!n) return { n: 0 }; const ny = hi[1] - lo[1] + 1, nz = hi[2] - lo[2] + 1, at = new Int32Array((hi[0] - lo[0] + 1) * ny * nz + 1), k = new Int32Array(n), P = new Float64Array(near.length);
        for (let i = 0; i < n; i++) { k[i] = ((C[i * 3] - lo[0]) * ny + C[i * 3 + 1] - lo[1]) * nz + C[i * 3 + 2] - lo[2]; at[k[i] + 1]++; } for (let i = 1; i < at.length; i++) at[i] += at[i - 1]; const to = at.slice(); for (let i = 0; i < n; i++) { const j = to[k[i]]++ * 3; P[j] = near[i * 3]; P[j + 1] = near[i * 3 + 1]; P[j + 2] = near[i * 3 + 2]; }
        return { n, lo, hi, ny, nz, at, P }; };
      const nearBody = (p, r) => { if (!GR) GR = cells(); if (!GR.n) return false; const { lo, hi, ny, nz, at, P } = GR, n = Math.ceil(r / VC), px = p.x, py = p.y, pz = p.z, cx = Math.floor(px / VC), cy = Math.floor(py / VC), cz = Math.floor(pz / VC), r2 = r * r, far = r2 + 1e-9, x1 = Math.min(hi[0], cx + n), y1 = Math.min(hi[1], cy + n), z1 = Math.min(hi[2], cz + n);
        for (let ix = Math.max(lo[0], cx - n); ix <= x1; ix++) { const gx = ix < cx ? px - (ix + 1) * VC : ix > cx ? ix * VC - px : 0, hx = gx * gx; if (hx > far) continue;
          for (let iy = Math.max(lo[1], cy - n); iy <= y1; iy++) { const gy = iy < cy ? py - (iy + 1) * VC : iy > cy ? iy * VC - py : 0, hy = hx + gy * gy; if (hy > far) continue;
            for (let iz = Math.max(lo[2], cz - n); iz <= z1; iz++) { const gz = iz < cz ? pz - (iz + 1) * VC : iz > cz ? iz * VC - pz : 0; if (hy + gz * gz > far) continue; const k = ((ix - lo[0]) * ny + iy - lo[1]) * nz + iz - lo[2];
              for (let i = at[k] * 3, e = at[k + 1] * 3; i < e; i += 3) { const x = P[i] - px, y = P[i + 1] - py, z = P[i + 2] - pz; if (x * x + y * y + z * z < r2) return true; } } } }
        return false; };
      const clearSeg = (A0, B0, r, from, skipC, skipR) => { const p = new THREE.Vector3();
        for (let s = 0; s <= 12; s++) { const u = from + (1 - from) * s / 12; p.lerpVectors(A0, B0, u); if (skipC && p.distanceTo(skipC) < skipR) continue; if (nearBody(p, r)) return false; }
        return true; };
      for (const [sd, S0, sg] of [['L', 'Left', 1], ['R', 'Right', -1]]) {
        const a = A[sd], bu = bone(S0 + 'UpLeg'), bk = bone(S0 + 'Leg'); if (!bu || !bk) continue;
        const U = loc(bu, new THREE.Vector3()), Kn = loc(bk, new THREE.Vector3()), Sh = loc(a.up, new THREE.Vector3()), E0 = loc(a.fore, new THREE.Vector3()), W0 = loc(a.hand, new THREE.Vector3());
        const la = Sh.distanceTo(E0), lb = E0.distanceTo(W0), th = new THREE.Vector3(Kn.x - U.x, 0, Kn.z - U.z).normalize(), across = new THREE.Vector3(th.z, 0, -th.x); if (across.x * sg < 0) across.negate();
        const HM = a.fingers ? null : handAxes(P, A, sd), PALM = HM ? HM.len * 0.45 : a.palm, OFF = HM ? Math.max(0.015, HM.depth) : OFF0;
        const phi = -sg * TURN, fh = new THREE.Vector3(th.x * Math.cos(phi) + th.z * Math.sin(phi), 0, -th.x * Math.sin(phi) + th.z * Math.cos(phi));
        let best = null;
        /* (WHERE ON THE THIGH. With `at`, the palm there or as near it as his arm reaches. Without, wherever along the
           thigh leaves his elbow bent as a resting arm is bent: the reach from his shoulder to his wrist `ratio` of the
           arm's whole length (0.87: about 120 degrees inside the elbow). At a fixed share of the thigh, the long arms of
           the two monks made here reached their knees all but straight: photographed full size, 12 Nov) */
        /* (the hand's frame with its palm's middle at Cp and its fingers toward d seen from above: the fingers following
           the cloth's slope along d, the palm facing the cloth. A hand at rest lies within twenty degrees of level along
           its fingers, and its palm within twenty-five of facing straight down: the cloth's slope is followed only that far) */
        const frameAt = (Cp, d) => { const e = 0.03, cx = Cp.x, cz = Cp.z, sl = (top(cx + d.x * e, cz + d.z * e) - top(cx - d.x * e, cz - d.z * e)) / (2 * e), gx = (top(cx + 0.025, cz) - top(cx - 0.025, cz)) / 0.05, gz = (top(cx, cz + 0.025) - top(cx, cz - 0.025)) / 0.05;
          if (!isFinite(sl) || !isFinite(gx) || !isFinite(gz)) return null;
          const f = new THREE.Vector3(d.x, Math.max(-0.36, Math.min(0.15, sl)), d.z).normalize(), nS = new THREE.Vector3(-gx, 1, -gz).normalize();
          if (nS.y < Math.cos(0.44)) { const hz = Math.hypot(nS.x, nS.z) || 1; nS.set(nS.x / hz * Math.sin(0.44), Math.cos(0.44), nS.z / hz * Math.sin(0.44)); }
          /* (K.palmUp, v26.6: THE PALM TURNED UP, the hand's back on the cloth, for a body whose take holds its forearms
             rolled palm up: the hermit in the pale yellow shawl's wrists stood wrung 56 to 77 degrees at every setting of
             a palm laid down. A seated sage's hands rest so on his knees as often as palm down. Absent, all as it was) */
          const n = K.palmUp ? nS.clone() : nS.clone().negate(); n.addScaledVector(f, -n.dot(f)).normalize();
          /* (K.palmTilt, v26.6: { L, R } radians, the palm turned about the fingers' line toward his middle, the hand on its
             little finger's edge that much: a resting hand lies so as often as flat, and the forearm turns that much less.
             Absent, flat as before) */
          const tilt = K.palmTilt && K.palmTilt[sd]; if (tilt) n.applyAxisAngle(f, sg * (K.palmUp ? -tilt : tilt)).normalize();
          return { f, n, W: Cp.clone().addScaledVector(f, -PALM).addScaledVector(n, K.palmUp ? OFF : -OFF) }; };
        const ts = K.at != null ? Array.from({ length: 13 }, (_, k) => K.at - 0.04 * k) : Array.from({ length: 15 }, (_, k) => 0.28 + 0.04 * k);
        for (const t of ts) {
          /* (on the CREST of what is drawn over the thigh: the highest point across its line within six centimetres of
             `out`, the inner one where two are within 4 mm. Laid where the robe falls away down the thigh's outer side,
             a hand followed that slope and hung down it, fingers to the floor: photographed on monk B's left, 12 Nov) */
          /* (`inner`: how far toward his middle the crest may be sought. On a robe that drapes one lap over both knees the
             crest is between them, and both hands went to it, one on the other: photographed on Chad's monk) */
          let cx = 0, cz = 0, cy = -Infinity;
          for (let o = -(K.inner != null ? K.inner : 0.06); o <= 0.0601; o += 0.01) { const x = U.x + (Kn.x - U.x) * t + across.x * (OUT + o), z = U.z + (Kn.z - U.z) * t + across.z * (OUT + o), y = top(x, z); if (y > cy + 0.004) { cx = x; cz = z; cy = y; } }
          if (!(cy > 0.05)) continue;
          const Cp = new THREE.Vector3(cx, cy, cz), fr = frameAt(Cp, fh); if (!fr) continue;
          const { f, n, W } = fr, dS = W.distanceTo(Sh);
          if (dS > la + lb - 0.012 || dS < Math.abs(la - lb) + 0.03) continue;
          /* (and nearer the thigh's middle where the reach cannot be had: where every place on it left his arm straighter
             than that, the nearest to his shoulder was his hip crease, and his elbow went out to his side as a hand on a
             hip does: Chad's monk's right, photographed full size, 12 Nov) */
          const score = K.at != null ? 0 : Math.abs(dS / (la + lb) - RATIO) + 0.25 * Math.abs(t - 0.55);
          if (!best || score < best.score) best = { t, Cp, W, f, n, score, ratio: dS / (la + lb) };
          if (K.at != null) break; }
        if (!best) { console.warn(P.key + ': his ' + S0 + ' hand cannot reach his thigh: left as the take has it'); continue; }
        /* (his elbow's HINGE, read off the take he rests in. The takes on these rigs keep the forearm in one plane of the
           upper arm's frame, 0.0 degrees out of it at every key (masters/v25.3/measure/hinge.cjs, run on each monk's
           file: the tracker's §15.3), so one flexed moment names it; and the forearm's turn about its own line is kept as
           the take has it, as theirs never roll it) */
        if (!a.hinge) { const uL = a.fore.position.clone().normalize(), dL = a.hand.position.clone().normalize().applyQuaternion(a.fore.quaternion);
          const h = new THREE.Vector3().crossVectors(uL, dL); if (h.length() < 0.08) h.set(0.8, 0, sg > 0 ? -0.6 : 0.6); h.normalize();
          const flex = Math.atan2(new THREE.Vector3().crossVectors(uL, dL).dot(h), uL.dot(dL));
          a.hinge = { uL, h, rest: new THREE.Quaternion().setFromAxisAngle(h, -flex).multiply(a.fore.quaternion) }; }
        /* THE ELBOW (12 Nov, the first pictures of it seen full size: both elbows had gone back and IN, inside his flank,
           and each forearm came out through the roll of his robe at his waist). An arm at rest has its elbow behind the
           line from the shoulder to the wrist and below it, turned out from the side only as far as it must be: so it is
           turned out from straight behind a step at a time until the upper arm and the forearm, each swept at its own
           thickness, pass clear of what is drawn of him without his arms (the cloth under the palm aside). The arm is
           then solved as an arm, about its own elbow's hinge (armHinge) */
        const back = th.clone().negate();
        const findElbow = (Wt, Cpt) => { const T = Wt.clone().sub(Sh).normalize(), dW = Math.min(Sh.distanceTo(Wt), la + lb - 1e-3), ca = (la * la + dW * dW - lb * lb) / (2 * la * dW), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
          let B = across.clone();
          for (let psi = 0.35; psi <= 1.56; psi += 0.087) {
            const Bp = back.clone().multiplyScalar(Math.cos(psi)).addScaledVector(across, Math.sin(psi)); Bp.y -= 0.4;
            Bp.addScaledVector(T, -Bp.dot(T)); if (Bp.lengthSq() < 1e-8) continue; B = Bp.normalize();
            const E = Sh.clone().addScaledVector(T, la * ca).addScaledVector(B, la * sa);
            if (clearSeg(Sh, E, 0.045, 0.3) && clearSeg(E, Wt, 0.035, 0, Cpt, 0.12)) return { pdir: B, psi, E, clear: true }; }
          return { pdir: B, psi: 1.56, E: Sh.clone().addScaledVector(T, la * ca).addScaledVector(B, la * sa), clear: false }; };
        let el = findElbow(best.W, best.Cp);
        /* (THE HAND ALONG ITS FOREARM: its fingers carried on along the forearm's own line seen from above, a quarter of
           the way toward the thigh's, and the elbow found again for that wrist. Laid along the thigh while the forearm came
           in from his side, each wrist was bent sideways, by up to fifty degrees: photographed full size, 12 Nov) */
        /* (K.along, v26.7: the forearm's share of that line; K.alongIt, how many times the step is taken, the elbow
           found again for each new wrist; K.handYaw { L, R }, radians the line is then turned about the upright before
           the hand is laid along it. At a quarter toward the thigh, the hermit in the pale yellow shawl's left hand,
           palm up, stood bent 35 degrees toward its little finger, the end of a real wrist's range (jointscan, v26.7's
           build); the whole way along the forearm four times over, the elbow moved each time and left the wrist bent 38
           to 47 degrees toward the thumb and the forearm wrung 115 to 122. Absent, a share of 0.75 and one step, as before) */
        { const SH = K.along != null ? K.along : 0.75, IT = K.alongIt || 1, YW = K.handYaw && K.handYaw[sd];
          for (let it = 0; it < IT; it++) { const fa = best.W.clone().sub(el.E); fa.y = 0;
            if (!(fa.lengthSq() > 1e-6)) break; const d2 = fa.normalize().multiplyScalar(SH).addScaledVector(th, 1 - SH); d2.y = 0; d2.normalize();
            if (YW) d2.applyAxisAngle(new THREE.Vector3(0, 1, 0), YW); const fr = frameAt(best.Cp, d2);
            if (!(fr && fr.W.distanceTo(Sh) < la + lb - 0.012)) break; best.f = fr.f; best.n = fr.n; best.W = fr.W; el = findElbow(best.W, best.Cp); } }
        /* (K.flexMax, v26.3: THE WRIST KEPT NEAR STRAIGHT. The brown hermit's body is short from hip to shoulder, so his
           elbow hangs at the height of his knees and his forearm climbs to them; his hand, laid along the cloth where it
           falls away over the knee, was bent down at the wrist 40 degrees (measured, tools/probes/jointscan.mjs; a real
           man's palm rests on top of the knee with the wrist near straight and only the fingers curving down over it:
           masters/v26.3/make.sh). So the hand is turned up about its own across-axis, its palm's middle where it was,
           until it bends toward the palm no more than flexMax from the forearm's line, the elbow found again each time) */
        const flexHold = () => { for (let it = 0; it < 4; it++) {
          const e = best.W.clone().sub(el.E).normalize(), f = best.f, n = best.n, ne = n.clone().addScaledVector(e, -n.dot(e)); if (ne.lengthSq() < 1e-8) break; ne.normalize();
          const flex = Math.atan2(f.dot(ne), f.dot(e)); if (flex <= K.flexMax + 0.005) break;
          const ax = new THREE.Vector3().crossVectors(n, f).normalize(), q = new THREE.Quaternion().setFromAxisAngle(ax, flex - K.flexMax);
          best.f = f.clone().applyQuaternion(q).normalize(); best.n = n.clone().applyQuaternion(q).normalize();
          best.W = best.Cp.clone().addScaledVector(best.f, -PALM).addScaledVector(best.n, K.palmUp ? OFF : -OFF);
          el = findElbow(best.W, best.Cp); } };
        if (K.flexMax != null) flexHold();
        /* (K.wristSolve, v26.7: THE HAND'S LINE SOLVED AGAINST ITS FOREARM. Laid along a line of fixed shares (above),
           the hermit in the pale yellow shawl's left wrist, palm up, stood 35 degrees toward its little finger; a whole
           share, 40 the same way; turned 26 degrees by hand either way, 35 toward the thumb or 50 toward the little
           finger, the forearm wrung past its range (jointscan, v26.7): each new wrist moves the elbow found for it. So
           the hand's line over the cloth is tried every four degrees within sixty either side of where it stands, the
           elbow found for each, and the one kept whose wrist is nearest straight with its forearm turned within a
           forearm's range and its elbow clear of him, each measured as tools/probes/jointscan.mjs measures it) */
        /* (K.flexAfter, v26.8: THE WRIST KEPT NEAR STRAIGHT WHILE ITS LINE IS SOLVED. wristSolve lays the hand again along the
           cloth's slope for each line it tries and lets the wrist bend toward the palm up to 25 degrees; on a body whose rest
           holds it to flexMax (the brown hermit's, v26.3) each line tried is held to flexMax first, its elbow found again,
           and only then measured. Held after the pick instead, the hold moved his elbow and undid the pick: his left wrist
           stood 25 to 34 degrees toward its little finger, worse than the 20 to 27 it was mended for (jointscan, v26.9's
           first build). holdOf is flexHold's own turn, on a line being tried. Absent, all as it was) */
        const holdOf = (fr, e0) => { let f = fr.f, n = fr.n, W = fr.W, e1 = e0;
          for (let it = 0; it < 4; it++) { const e = W.clone().sub(e1.E).normalize(), ne = n.clone().addScaledVector(e, -n.dot(e)); if (ne.lengthSq() < 1e-8) break; ne.normalize();
            const flex = Math.atan2(f.dot(ne), f.dot(e)); if (flex <= K.flexMax + 0.005) break;
            const ax = new THREE.Vector3().crossVectors(n, f).normalize(), q = new THREE.Quaternion().setFromAxisAngle(ax, flex - K.flexMax);
            f = f.clone().applyQuaternion(q).normalize(); n = n.clone().applyQuaternion(q).normalize();
            W = best.Cp.clone().addScaledVector(f, -PALM).addScaledVector(n, K.palmUp ? OFF : -OFF); e1 = findElbow(W, best.Cp); }
          return { fr: { f, n, W }, el: e1 }; };
        if (K.wristSolve) { const wsUp = new THREE.Vector3(0, 1, 0), wsD0 = new THREE.Vector3(best.f.x, 0, best.f.z), DG = 180 / Math.PI;
          if (wsD0.lengthSq() > 1e-8) { wsD0.normalize(); let wsPick = null;
            for (let wsK = -15; wsK <= 15; wsK++) { let wsFr = frameAt(best.Cp, wsD0.clone().applyAxisAngle(wsUp, wsK * 4 / DG)); if (!wsFr || wsFr.W.distanceTo(Sh) >= la + lb - 0.012) continue;
              let wsEl = findElbow(wsFr.W, best.Cp); if (!wsEl.clear) continue;
              if (K.flexAfter && K.flexMax != null) { const wsH = holdOf(wsFr, wsEl); wsFr = wsH.fr; wsEl = wsH.el; if (!wsEl.clear) continue; }
              const wsE = wsFr.W.clone().sub(wsEl.E).normalize(), wsU = wsEl.E.clone().sub(Sh).normalize(), wsRad = new THREE.Vector3().crossVectors(wsFr.n, wsFr.f).multiplyScalar(sg);
              const wsRe = wsRad.clone().addScaledVector(wsE, -wsRad.dot(wsE)).normalize(), wsNe = wsFr.n.clone().addScaledVector(wsE, -wsFr.n.dot(wsE)).normalize();
              const wsDev = Math.atan2(wsFr.f.dot(wsRe), wsFr.f.dot(wsE)) * DG, wsFlex = Math.atan2(wsFr.f.dot(wsNe), wsFr.f.dot(wsE)) * DG;
              const wsMed = new THREE.Vector3().crossVectors(wsU, wsE).normalize().multiplyScalar(sg), wsDn = wsU.clone().addScaledVector(wsE, -wsU.dot(wsE)).normalize();
              const wsTurn = Math.atan2(wsNe.dot(wsDn), wsNe.dot(wsMed)) * DG;
              const wsC = Math.max(0, Math.abs(wsDev) - 8) ** 2 + 2 * Math.max(0, Math.abs(wsTurn) - 85) ** 2 + Math.max(0, Math.abs(wsFlex) - 25) ** 2 + 0.01 * wsK * wsK;
              if (!wsPick || wsC < wsPick.c) wsPick = { c: wsC, fr: wsFr, el: wsEl, dev: wsDev, turn: wsTurn, flex: wsFlex, yaw: wsK * 4 }; }
            if (wsPick) { best.f = wsPick.fr.f; best.n = wsPick.fr.n; best.W = wsPick.fr.W; el = wsPick.el;
              best.solve = { yaw: wsPick.yaw, dev: +wsPick.dev.toFixed(1), turn: +wsPick.turn.toFixed(1), flex: +wsPick.flex.toFixed(1) }; } } }
        if (!el.clear) console.warn(P.key + ': his ' + S0 + ' arm finds no way clear of his body: laid turned out as far as was tried');
        const pdir = el.pdir, psiAt = el.psi;
        /* the fingers: his file's own at rest, each joint curled toward the palm about the hand's own across-axis,
           worked out once in the hand's own frame */
        /* (K.gather, v26.3: THE FINGERS TOGETHER. A hand at rest on a knee holds its fingers side by side; the brown
           hermit's file rests them apart, and laid from it his fingers stood 12 to 16 degrees apart, gaps a rake's:
           Chad, 13 Nov 2026, "You dont see the problem with the hands and fingers?". Each finger's first joint is turned
           about the palm's facing toward the middle finger's line, by `gather` of what it stands apart at rest) */
        let gat = null;
        if (K.gather) { const mh = bindWorldOf(P, a.hand); if (mh) { const rh = new THREE.Quaternion(); mh.decompose(new THREE.Vector3(), rh, new THREE.Vector3()); rh.invert();
          const dirOf = (fn) => { const b1 = bone(S0 + 'Hand' + fn + '1'), b2 = bone(S0 + 'Hand' + fn + '2'), m1 = b1 && bindWorldOf(P, b1), m2 = b2 && bindWorldOf(P, b2); if (!m1 || !m2) return null;
            const dd = new THREE.Vector3().setFromMatrixPosition(m2).sub(new THREE.Vector3().setFromMatrixPosition(m1)).applyQuaternion(rh); return Math.atan2(dd.dot(a.aL), dd.dot(a.fL)); };
          const tl = FINGERS.map(dirOf), tm = tl[1]; if (tm != null) gat = tl.map(t0 => t0 == null ? 0 : -K.gather * (t0 - tm));
          /* (K.converge: TOUCHING, NOT ONLY PARALLEL. Drawn together to his middle finger's line, his fingers lay side by
             side with a gap between each, being thinner than his knuckles are apart (photographed, v26.3, after the
             scan read them 0 to 2 degrees apart). A resting hand's fingers aim a little in, at a point some way before
             the middle knuckle, and touch: each finger's first joint is turned to aim at that point, K.converge metres
             before the middle knuckle along the middle finger's line) */
          if (K.converge && tm != null) { const kn = (fn) => { const b1 = bone(S0 + 'Hand' + fn + '1'), m1 = b1 && bindWorldOf(P, b1); return m1 ? new THREE.Vector3().setFromMatrixPosition(m1) : null; };
            const pm = kn('Middle'), ph0 = new THREE.Vector3().setFromMatrixPosition(mh); if (pm) {
              const toH = (w) => w.clone().sub(ph0).applyQuaternion(rh), pmH = toH(pm);
              const cH = pmH.clone().addScaledVector(a.fL, Math.cos(tm) * K.converge).addScaledVector(a.aL, Math.sin(tm) * K.converge);
              gat = FINGERS.map((fn, fi) => { const pk = kn(fn); if (!pk || tl[fi] == null) return 0; const dd = cH.clone().sub(toH(pk)); return Math.atan2(dd.dot(a.aL), dd.dot(a.fL)) - tl[fi]; }); } } } }
        /* (a finger's three turns at a curl of k times CURL: kept, so that K.drape can find each finger's own) */
        const fingerQs = (fi, k) => { const out = []; let rel = new THREE.Quaternion(); const ax = a.aL.clone();
          for (let j = 1; j <= 3; j++) { const b = bone(S0 + 'Hand' + FINGERS[fi] + j); if (!b) break; const q0 = bindLocal(P, b); if (!q0) break;
            /* (this joint's parent turned in the hand's frame is `rel`; the across-axis in that parent's frame) */
            /* (toward the palm is a turn the other way about the across-axis: armsOf's aL is the palm's facing crossed
               with the fingers' line, and a finger turned about the fingers' line crossed with the palm's facing goes
               toward the palm) */
            const axP = ax.clone().applyQuaternion(rel.clone().invert()).normalize(), ang = CURL[j - 1] * SPREAD[fi] * k;
            const qj = new THREE.Quaternion().setFromAxisAngle(axP, -ang);
            if (j === 1 && gat) qj.multiply(new THREE.Quaternion().setFromAxisAngle(a.nL, gat[fi]));
            qj.multiply(q0);
            out.push({ b, q: qj, fi }); rel = rel.multiply(qj); }
          return out; };
        const fing = []; for (let fi = 0; fi < FINGERS.length; fi++) fing.push(...fingerQs(fi, 1));
        /* (K.thumb 'bind', v26.7: THE THUMB AS HIS FILE RESTS IT. A take's thumb is posed for the hand it was made with,
           and a palm turned up carries it with the palm: the hermit in the pale yellow shawl's thumbs stood lifted 42
           degrees off his palms and turned across them, toward his little fingers, pointing up (measured; the reference
           picture's lie out beside the palm, barely lifted). His file's own rest has each thumb 26 degrees out from his
           index finger and 11 to 18 off the palm: laid so, joint by joint, while the rest is laid. Absent, the take's) */
        if (K.thumb === 'bind') for (let j = 1; j <= 3; j++) { const b = bone(S0 + 'HandThumb' + j), q0 = b && bindLocal(P, b); if (q0) fing.push({ b, q: q0, fi: -1 }); }
        R[sd] = { W: best.W, pdir, f: best.f, n: best.n, fing, fingerQs };
        if (K.follow && K.follow[sd]) { const fl = K.follow[sd].map(nm => P.bone[nm]).filter(b => b && b.parent === a.up.parent).map(b => ({ b, q: new THREE.Quaternion(), on: false })); if (fl.length) R[sd].fol = fl; else console.warn(P.key + ': K.follow names no brother of his ' + sd + ' upper arm'); }
        /* (a hand of one piece is laid by its own measured axes: armsOf's, for a hand with no finger bones, is the
           forearm's line carried on) */
        if (!a.fingers) { const m = handAxes(P, A, sd); if (m) { R[sd].fL = m.fL; R[sd].nL = m.nL; R[sd].aL = m.aL; } }
        rep[sd] = { at: +best.t.toFixed(2), reach: +best.ratio.toFixed(3), turnedOut: +(psiAt * 180 / Math.PI).toFixed(0), palm: best.Cp.toArray().map(u => +u.toFixed(3)) }; if (best.solve) rep[sd].solve = best.solve; }
      P.restHands = { how: 'lap', R }; P.restRep = rep;
      /* (once laid, the elbow and the wrist's bend are read and reported: what a picture of it must agree with) */
      restHandsLay(P); P.group.updateMatrixWorld(true);
      /* (K.drape, v26.3: EACH FINGER CURLED UNTIL ITS TIP RESTS ON WHAT IS DRAWN OF HIS LAP, r over it: a palm on top of a
         knee has its fingers curving down over the kneecap's front, each as far as it reaches the cloth, no further and no
         less. Found finger by finger by halving, on the curl from 0.3 to `max` times CURL) */
      if (K.drape && !K.palmUp) { for (const sd in R) { const S0 = sd === 'L' ? 'Left' : 'Right', r = R[sd]; if (!r.fingerQs) continue; const kk = [];
          for (let fi = 0; fi < FINGERS.length; fi++) {
            const t4 = bone(S0 + 'Hand' + FINGERS[fi] + '4'), t3 = bone(S0 + 'Hand' + FINGERS[fi] + '3'); if (!t3) { kk.push(null); continue; }
            const tipAt = (out) => { if (t4) t4.getWorldPosition(out); else { t3.getWorldPosition(out); const e3 = t3.matrixWorld.elements; out.add(new THREE.Vector3(e3[4], e3[5], e3[6]).normalize().multiplyScalar(0.02)); } return P.group.worldToLocal(out); };
            const tryK = (kv) => { const qs = r.fingerQs(fi, kv); for (const F of qs) F.b.quaternion.copy(F.q); if (qs[0]) qs[0].b.updateWorldMatrix(false, true); const tp = tipAt(new THREE.Vector3()); return tp.y - top(tp.x, tp.z) - (K.drape.r != null ? K.drape.r : 0.008); };
            if (!isFinite(tryK(1))) { kk.push(null); for (const F of r.fing) if (F.fi === fi) F.b.quaternion.copy(F.q); continue; }
            let lo = K.drape.min != null ? K.drape.min : 0.3, hi = K.drape.max || 2, k = 1;
            for (let it = 0; it < 12; it++) { k = 0.5 * (lo + hi); const gk = tryK(k); if (!isFinite(gk)) break; if (gk > 0) lo = k; else hi = k; }
            kk.push(+k.toFixed(2)); r.fing = r.fing.filter(F => F.fi !== fi).concat(r.fingerQs(fi, k)); }
          rep[sd].drape = kk; }
        restHandsLay(P); P.group.updateMatrixWorld(true); }
      for (const sd in R) { const a = A[sd]; loc(a.up, _rhA); loc(a.fore, _rhB); loc(a.hand, _rhC);
        const fa = _rhC.clone().sub(_rhB).normalize(), bend = Math.acos(Math.max(-1, Math.min(1, fa.dot(R[sd].f)))) * 180 / Math.PI;
        rep[sd].elbow = _rhB.toArray().map(u => +u.toFixed(3)); rep[sd].elbowOut = +((Math.abs(_rhB.x) - Math.abs(_rhA.x))).toFixed(3); rep[sd].wristBend = +bend.toFixed(0); }
      armsBack(P); P.group.updateMatrixWorld(true); return rep;
    }
    /* AN ARM SOLVED AS AN ARM (v25.3's law; episode 4 chapter 2's armSolve, made for any rig whose hinge has been read):
       the elbow on the pole's side of the reach, the upper arm's line run to it with its hinge square to the arm's plane
       (so the shoulder rolls, as a shoulder does), and the forearm flexed about that hinge onto the wrist, its turn about
       its own line kept as the take has it. armTo (chapter 1's) turns each bone by the shortest arc, which bends an
       elbow sideways, out of its hinge: the monks' first rest */
    const _ahS = new THREE.Vector3(), _ahE = new THREE.Vector3(), _ahW = new THREE.Vector3(), _ahT = new THREE.Vector3(), _ahP = new THREE.Vector3(),
          _ahU = new THREE.Vector3(), _ahH = new THREE.Vector3(), _ahZ = new THREE.Vector3(), _ahV = new THREE.Vector3(), _ahZl = new THREE.Vector3(),
          _ahM = new THREE.Matrix4(), _ahM2 = new THREE.Matrix4(), _ahQ = new THREE.Quaternion(), _ahQp = new THREE.Quaternion();
    /* AN ELBOW'S HINGE read off the pose its arm stands in now (the takes on these rigs keep the forearm in one plane of the
       upper arm's frame: masters/v25.3/measure/hinge.cjs), as restHands reads it for the monks; kept on the arm. Read
       before anything is laid on the arm (v26.1, for the woman with the taper) */
    /* (v26.1: `hm`, a hinge MEASURED off another of the body's takes, in the upper arm's own frame. One who stands with her
       arms straight gives no hinge from her rest, and the guess put her elbow's crease 16 degrees off the one her own
       takes bend it about) */
    function hingeOf(a, sg, hm) {
      if (a.hinge) return a.hinge;
      const uL = a.fore.position.clone().normalize(), dL = a.hand.position.clone().normalize().applyQuaternion(a.fore.quaternion);
      const h = hm ? new THREE.Vector3().fromArray(hm) : new THREE.Vector3().crossVectors(uL, dL);
      if (hm) h.addScaledVector(uL, -h.dot(uL)); else if (h.length() < 0.08) h.set(0.8, 0, sg > 0 ? -0.6 : 0.6);
      h.normalize();
      const flex = Math.atan2(new THREE.Vector3().crossVectors(uL, dL).dot(h), uL.dot(dL));
      a.hinge = { uL, h, rest: new THREE.Quaternion().setFromAxisAngle(h, -flex).multiply(a.fore.quaternion) };
      return a.hinge;
    }
    /* (the class of v26.1's first taper: a point that is not a number never reaches a bone. Once NaN is written into an
       arm it stays there, for the take does not write it back, and the arm is not drawn; so it is refused, and said) */
    const armBad = new Set();
    function armHinge(a, target, pdir) {
      if (!(Number.isFinite(target.x + target.y + target.z) && Number.isFinite(pdir.x + pdir.y + pdir.z))) {
        if (!armBad.has(a)) { armBad.add(a); console.warn('armHinge: a target that is not a number, refused'); } return; }
      const G = a.hinge; if (!G) { armTo(a, target, _ahP.copy(target).add(pdir)); return; }
      a.up.updateWorldMatrix(true, true);
      a.up.getWorldPosition(_ahS); a.fore.getWorldPosition(_ahE); a.hand.getWorldPosition(_ahW);
      const la = _ahS.distanceTo(_ahE), lb = _ahE.distanceTo(_ahW);
      _ahT.copy(target).sub(_ahS); const d0 = _ahT.length(); if (d0 < 1e-5 || la < 1e-5 || lb < 1e-5) return;
      _ahT.divideScalar(d0); const d = THREE.MathUtils.clamp(d0, Math.abs(la - lb) + 1e-3, la + lb - 1e-3);
      _ahP.copy(pdir).addScaledVector(_ahT, -pdir.dot(_ahT)); if (_ahP.lengthSq() < 1e-10) return; _ahP.normalize();
      const ca = THREE.MathUtils.clamp((la * la + d * d - lb * lb) / (2 * la * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
      _ahU.copy(_ahT).multiplyScalar(ca).addScaledVector(_ahP, sa);                       // the upper arm's line
      _ahH.crossVectors(_ahP, _ahT).normalize(); _ahZ.crossVectors(_ahU, _ahH);           // its hinge, flexion positive
      _ahV.copy(_ahT).multiplyScalar(d).addScaledVector(_ahU, -la).normalize();          // the forearm's line
      _ahZl.crossVectors(G.uL, G.h);
      _ahM.makeBasis(_ahU, _ahH, _ahZ); _ahM2.makeBasis(G.uL, G.h, _ahZl).transpose(); _ahM.multiply(_ahM2);
      _ahQ.setFromRotationMatrix(_ahM); a.up.parent.getWorldQuaternion(_ahQp); a.up.quaternion.copy(_ahQ.premultiply(_ahQp.invert()));
      a.up.updateWorldMatrix(false, true);
      a.fore.quaternion.setFromAxisAngle(G.h, Math.acos(THREE.MathUtils.clamp(_ahU.dot(_ahV), -1, 1))).multiply(G.rest);
      a.fore.updateWorldMatrix(false, true);
    }
    /* (every frame, after the take has posed him) */
    /* (laid while he RESTS, by the rest take's weight: v26.3, the brown hermit, whose films bless with his hands (handson,
       petals, palmover) out of the same rest. A body with one take, the monks, rests in it always) */
    const _rhT = new THREE.Quaternion();
    function restHandsLay(P) {
      const RH = P.restHands, A = RH ? armsOf(P) : null; if (!A) return;
      const rt = P.rest && P.rest.take; let share = rt && P.w[rt] != null ? Math.min(1, P.w[rt]) : 1;
      /* (v26.18: the takes a rest's hands stay laid through too. The hall's Grandmaster Pho talks with his hands in his lap:
         his talk is a bench's, and its left hand, which lay on his thigh there, hung in the air over his crossed legs) */
      if (RH.hold) for (const k in P.w) if (k !== rt && RH.hold.test(k)) share = Math.min(1, share + P.w[k]);
      /* (v26.18: hands laid for one take only (a kneel), whatever the person's rest is: kneelHands) */
      if (RH.only) { share = 0; for (const k in P.w) if (RH.only.test(k)) share += P.w[k]; share = Math.min(1, share); }
      if (!(share > 0.001)) return;
      P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_rhQ);
      for (const sd in RH.R) { const a = A[sd], r = RH.R[sd];
        if (!a.wrote) { a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
        _rhA.copy(r.W); P.group.localToWorld(_rhA); _rhB.copy(r.pdir).applyQuaternion(_rhQ);
        armHinge(a, _rhA, _rhB);
        _rhC.copy(r.f).applyQuaternion(_rhQ); _rhD.copy(r.n).applyQuaternion(_rhQ);
        _ha.crossVectors(_rhD, _rhC); _hm.makeBasis(_ha, _rhD, _rhC); _hm2.makeBasis(r.aL || a.aL, r.nL || a.nL, r.fL || a.fL).transpose(); _hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);
        a.hand.parent.getWorldQuaternion(_hq2); a.hand.quaternion.copy(_hq2.invert().multiply(_hq)); a.hand.updateWorldMatrix(false, true);
        if (r.fing.length) { if (!a.fing) a.fing = []; if (!a.curled) { a.fingRest = NOGARB ? restList(a, 'frR', r.fing, 1) : r.fing.map(F => ({ b: F.b, q: F.b.quaternion.clone(), i: 1 })); a.curled = true; }
          for (const F of r.fing) F.b.quaternion.copy(F.q); }
        /* (part of the way, while a gesture fades in or out: each turn eased from the take's own) */
        if (share < 0.999) { if (NOGARB) { _rhT.copy(a.up.quaternion); a.up.quaternion.copy(a.qUp).slerp(_rhT, share);
            _rhT.copy(a.fore.quaternion); a.fore.quaternion.copy(a.qFore).slerp(_rhT, share);
            _rhT.copy(a.hand.quaternion); a.hand.quaternion.copy(a.qHand).slerp(_rhT, share); }
          else for (const [b, q0] of [[a.up, a.qUp], [a.fore, a.qFore], [a.hand, a.qHand]]) { _rhT.copy(b.quaternion); b.quaternion.copy(q0).slerp(_rhT, share); }
          if (a.fingRest) for (const F of a.fingRest) { _rhT.copy(F.b.quaternion); F.b.quaternion.copy(F.q).slerp(_rhT, share); }
          a.up.updateWorldMatrix(false, true); }
        /* (v26.18: bones that carry cloth hanging from this arm, and are its upper arm's brothers (his sleeve's drape), are
           given the turn the laying gave the upper arm: left as the take had them, the sleeve stood where the take's arm
           was and the laid arm came through it) */
        if (r.fol) { _rhT.copy(a.qUp).invert().premultiply(a.up.quaternion);
          for (const F of r.fol) { if (!F.on) { F.q.copy(F.b.quaternion); F.on = true; } F.b.quaternion.copy(F.q).premultiply(_rhT); } } }
    }
    /* THE HANDS HELD TRUE (v26.3: Chad, 13 Nov 2026, "You dont see the problem with the hands and fingers?", and of my
       answer, "Stop pretending you know what is the problem"). MEASURED on every person (tools/probes/jointscan.mjs),
       two faults that no real hand makes:
       1. FINGERS BENT SIDEWAYS at their middle and end joints, which are hinges (the brown hermit's grip in v26.2: 54 to
          70 degrees; the hermit in white, the master in white and two of the crowd's bodies in their takes, 30 to 50):
          a take made on another body and carried over by turns puts a finger's bend into a joint whose rest stands
          differently. Each such joint keeps only its turn about its own hinge (the knuckles' line as the body stands at
          rest, in the joint's parent's frame), and never bends backward past HT.back.
       2. A HAND WRUNG ROUND ON ITS FOREARM (my lap rest for the brown hermit: 77 and 111 degrees; the seated takes, 50 to
          64): a rig with no twist bones carries the forearm's whole turn at the wrist, and the skin there twists like a
          sweet's wrapper (the taper woman's, v26.3's first fix of her arm). A forearm turns along its length, so HT.roll of
          the hand's turn about the forearm's line beyond HT.free is laid on the forearm, about its own line, and the hand
          turned back by as much: the hand stays exactly where and as it was.
       3. A FINGER ROLLED ON ITS OWN LINE at its knuckle, which no finger does more than a few degrees: what a take
          carried over by turns leaves there turns the whole finger's bend aside. Its knuckle keeps its bend and its
          spread, and loses the roll.
       Laid last of a body's lays, on every body drawn and on a crowd's drivers (whose bones its members wear; a first
       pass laid it on the near skins only, and the joint scan, which reads every body from wherever it stands, read the
       far ones unmended), and taken off before the mixer runs again (armsBack: the v11.5 law). A body whose
       arm is laid after the people's own tick (the taper woman's, taperTick) says so (P.htLate) and is held true there,
       after it: laid under that lay, the wrist's share would be saved as that lay's rest and laid again every frame */
    const HT = { free: 25 * Math.PI / 180, roll: 0.5, back: -5 * Math.PI / 180 };
    const _htQ = new THREE.Quaternion(), _htQ2 = new THREE.Quaternion();
    function bindWorldOf(P, b) { for (const sm of P.lv[1] || []) { const i = sm.skeleton.bones.indexOf(b); if (i >= 0) return new THREE.Matrix4().copy(sm.skeleton.boneInverses[i]).invert(); } return null; }
    function handsTrueInit(P) {
      P.ht = null; const out = { J: [], W: [], K: [], on: false };
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      for (const [S0, side] of [['Left', 1], ['Right', -1]]) {
        const hand = bone(S0 + 'Hand'), fore = bone(S0 + 'ForeArm'); if (!hand || !fore) continue;
        /* (the wrist: the forearm's line in its own frame, and the hand's turn in it at rest) */
        const qh0 = bindLocal(P, hand);
        if (qh0 && hand.parent === fore && hand.position.lengthSq() > 1e-10) out.W.push({ fore, hand, qh0, ax: hand.position.clone().normalize(), sf: new THREE.Quaternion(), sh: new THREE.Quaternion(), on: false });
        /* (the fingers: the knuckles' line and the palm's facing at rest, in the bind's world) */
        const at = (n) => { const b = bone(S0 + 'Hand' + n), m = b ? bindWorldOf(P, b) : null; return m ? new THREE.Vector3().setFromMatrixPosition(m) : null; };
        const pI = at('Index1'), pM = at('Middle1'), pK = at('Pinky1') || at('Ring1'), mh = bindWorldOf(P, hand); if (!pI || !pM || !pK || !mh) continue;
        const ph = new THREE.Vector3().setFromMatrixPosition(mh), f = pM.clone().sub(ph).normalize(), kl = pI.clone().sub(pK); kl.addScaledVector(f, -kl.dot(f)).normalize();
        const nrm = new THREE.Vector3().crossVectors(f, kl).multiplyScalar(side).normalize();
        for (const fn of ['Index', 'Middle', 'Ring', 'Pinky']) {
          const k1 = bone(S0 + 'Hand' + fn + '1'), k2 = bone(S0 + 'Hand' + fn + '2'), q1 = k1 && bindLocal(P, k1);
          if (k1 && k2 && q1 && k2.parent === k1 && k2.position.lengthSq() > 1e-12) out.K.push({ b: k1, q0: q1, ax: k2.position.clone().normalize(), sv: new THREE.Quaternion(), on: false }); }
        for (const fn of ['Index', 'Middle', 'Ring', 'Pinky']) for (let j = 2; j <= 3; j++) {
          const b = bone(S0 + 'Hand' + fn + j); if (!b || !b.parent) continue;
          const q0 = bindLocal(P, b), mp = bindWorldOf(P, b.parent); if (!q0 || !mp) continue;
          const rp = new THREE.Quaternion(); mp.decompose(new THREE.Vector3(), rp, new THREE.Vector3()); rp.invert();
          const u = b.position.clone(); if (u.lengthSq() < 1e-12) continue; u.normalize();
          const ax = kl.clone().applyQuaternion(rp); ax.addScaledVector(u, -ax.dot(u)); if (ax.lengthSq() < 1e-8) continue; ax.normalize();
          /* (which way about it closes the finger: its next bone turned a little about it, against the palm's facing) */
          const ch = b.children.find(x => x.isBone), c = (ch && ch.position.lengthSq() > 1e-12 ? ch.position.clone() : new THREE.Vector3(0, 1, 0)).normalize().applyQuaternion(q0);
          const np = nrm.clone().applyQuaternion(rp), sg = Math.sign(new THREE.Vector3().crossVectors(ax, c).dot(np)) || 1;
          out.J.push({ b, q0, ax, sg, max: (j === 2 ? 115 : 95) * Math.PI / 180, sv: new THREE.Quaternion(), on: false }); }
      }
      if (out.J.length || out.W.length || out.K.length) P.ht = out;
    }
    function handsTrue(P) {
      if (P.ht === undefined) handsTrueInit(P);
      const H = P.ht; if (!H || H.on) return;
      H.on = true;
      /* 0. each knuckle: its turn from the rest with its roll about the finger's own line taken out (swing kept) */
      for (const R of H.K) { const b = R.b; R.sv.copy(b.quaternion); R.on = true;
        _htQ.copy(R.q0).invert().multiply(b.quaternion);                                         // (its turn from the rest, in its own frame)
        const d = _htQ.x * R.ax.x + _htQ.y * R.ax.y + _htQ.z * R.ax.z, tl = Math.hypot(d, _htQ.w); if (!(tl > 1e-9)) continue;
        _htQ2.set(R.ax.x * d / tl, R.ax.y * d / tl, R.ax.z * d / tl, _htQ.w / tl);                // (the roll)
        b.quaternion.copy(R.q0).multiply(_htQ.multiply(_htQ2.invert())); }
      /* 1. each finger's middle and end joint: only its turn about its own hinge, from the rest */
      for (const R of H.J) { const b = R.b; R.sv.copy(b.quaternion); R.on = true;
        _htQ.copy(R.q0).invert(); _htQ2.copy(b.quaternion).multiply(_htQ);                       // (its turn from the rest, in its parent's frame)
        const d = _htQ2.x * R.ax.x + _htQ2.y * R.ax.y + _htQ2.z * R.ax.z;
        let ang = 2 * Math.atan2(d, _htQ2.w); if (ang > Math.PI) ang -= 2 * Math.PI; if (ang < -Math.PI) ang += 2 * Math.PI;
        const fl = Math.max(HT.back, Math.min(R.max, ang * R.sg));
        b.quaternion.setFromAxisAngle(R.ax, fl * R.sg).multiply(R.q0); }
      /* 2. the hand's turn about the forearm's line, shared with the forearm */
      for (const R of H.W) { R.sf.copy(R.fore.quaternion); R.sh.copy(R.hand.quaternion); R.on = true;
        _htQ.copy(R.qh0).invert(); _htQ2.copy(R.hand.quaternion).multiply(_htQ);                // (the hand's turn from its rest, in the forearm's frame)
        const d = _htQ2.x * R.ax.x + _htQ2.y * R.ax.y + _htQ2.z * R.ax.z;
        let tw = 2 * Math.atan2(d, _htQ2.w); if (tw > Math.PI) tw -= 2 * Math.PI; if (tw < -Math.PI) tw += 2 * Math.PI;
        if (Math.abs(tw) <= HT.free) continue;
        const mv = HT.roll * tw;
        _htQ.setFromAxisAngle(R.ax, mv); R.fore.quaternion.multiply(_htQ);
        _htQ.setFromAxisAngle(R.ax, -mv); R.hand.quaternion.premultiply(_htQ); }
    }
    /* the middle of a person's two hands, in the world (what a raised bowl is stood on) */
    const HANDS = { L: /^(mixamorig:?)?LeftHand$/, R: /^(mixamorig:?)?RightHand$/ };
    function handsMid(P, out) {
      if (!P || !P.ready) return null;
      if (!P.handL) for (const n in P.bone) { if (HANDS.L.test(n)) P.handL = P.bone[n]; if (HANDS.R.test(n)) P.handR = P.bone[n]; }
      if (!P.handL || !P.handR) return null;
      P.group.updateWorldMatrix(true, true);
      P.handL.getWorldPosition(out); P.handR.getWorldPosition(_lkv); return out.add(_lkv).multiplyScalar(0.5);
    }
    /* where a take would hold a person's hands at one of its moments, in the person's own frame (measured, then the
       take the person wears is put back): a body is stood where two pairs of hands can meet on one bowl */
    function handsAt(P, name, t, out, sd) {
      if (!P || !P.ready || !P.acts[name]) return null;
      armsBack(P);
      const keep = {}; for (const k in P.acts) { keep[k] = [P.acts[k].getEffectiveWeight(), P.acts[k].time]; P.acts[k].setEffectiveWeight(k === name ? 1 : 0); }
      const w0 = Object.assign({}, P.w); for (const k in P.w) P.w[k] = k === name ? 1 : 0;
      P.acts[name].time = t; personSettle(P); P.mixer.update(0);
      const ok = handsMid(P, out); if (ok && sd) (sd === 'L' ? P.handL : P.handR).getWorldPosition(out);      // (sd: that one hand, not the middle of the two)
      if (ok) P.group.worldToLocal(out);
      for (const k in P.acts) { P.acts[k].setEffectiveWeight(keep[k][0]); P.acts[k].time = keep[k][1]; }
      Object.assign(P.w, w0); personSettle(P); P.mixer.update(0);
      return ok ? out : null;
    }

    /* THE CROWD (the tracker's §12). Forty-odd people cannot each have a skeleton on a phone. Each of the eight devotee
       bodies has a few DRIVERS instead: a person nobody sees, with its mixer, wearing one take at one phase. A MEMBER of
       the crowd is that body's skins drawn again from the driver's bones, wherever the member sits (three's detached
       bind mode: the pose comes from the bones, the place from the member's own group; episode 1 chapter 3's crowd,
       v5.21). So the whole crowd breathes, sways and bows on a score of mixers. A driver stands at the world's origin,
       unturned, or every member would be thrown by its place. */
    const crowd = [];
    function mkDriver(key, o = {}) { return mkPerson(key, 0, 0, 0, Object.assign({ driver: true }, o)); }
    function mkMember(D, x, z, ry, o = {}) {
      const s = o.s || 1, M0 = { D, group: new THREE.Group(), lv: [null, null, null, null], lvNow: -1, s, o };
      M0.group.position.set(x, o.y || 0, z); M0.group.rotation.y = ry; M0.group.scale.set(o.mirror ? -s : s, s, s); (o.parent || world).add(M0.group);
      if (!o.noBlob) M0.blob = blob(M0.group, (o.blobW || 0.95) / s, (o.blobD || 0.9) / s);
      crowd.push(M0); D.members.push(M0);
      for (let i = 1; i < 4; i++) if (D.lv[i]) memberSkin(M0, i);
      return M0;
    }
    function memberSkin(M0, i) {
      const src = M0.D.lv[i]; if (!src || M0.lv[i]) return;
      M0.lv[i] = src.map(sm => { const c = sm.clone(); c.bindMode = 'detached'; c.bindMatrix.identity(); c.bindMatrixInverse.identity();
        c.frustumCulled = false; c.visible = false; M0.group.add(c); return c; });
      M0.lvNow = -1;
      if (ctx.cullBySphere) ctx.cullBySphere(M0.group, 0, 0.75, 0, 1.6);         // a sitter or a stander, and room for a bow
    }

    /* WHICH SKIN IS DRAWN, every frame, from the lens. b: a boundary is crossed only 7 % past it (no flicker). A missing
       skin is stood in for by the next fuller one that is there. `force` (a film's close shot) names a level outright. */
    function levelFor(now, d, max) {
      let lv = 0;
      for (let i = 0; i < 3; i++) { const b = LEVELS[i][1]; if (now > i ? !(d < b * 0.93) : d > b * 1.07) lv++; }
      return Math.max(lv, max);
    }
    function showLevel(X, want) {
      let k = want; while (k > 1 && !X.lv[k]) k--;                                // the far skins fall back on the near one
      if (!X.lv[k]) k = 1;
      if (!X.lv[k]) return;
      if (k === X.lvShown && X.lvNow === want) return;
      for (let i = 0; i < 4; i++) if (X.lv[i]) for (const m of X.lv[i]) m.visible = i === k;
      X.lvShown = k; X.lvNow = want;
    }
    /* (v26.8: A LEVEL BY THE SIZE ON THE SCREEN. A level was chosen by the distance from the lens alone, so a film's narrow
       lens drew a man far off as big as one beside him and gave him the far man's body: the brown hermit, 2.3 m from the
       lens at the festival's bai sri through a 26 to 45 degree lens, as big on the screen as a man 0.7 to 1.3 m away in
       play's 72, drawn from his 30,000 triangles where his full model is made for that (Chad: "look at how bad and blocky
       the arms look , are these the full res models?"). The distance is now read through the lens: times the lens's
       half-height against play's. Play's own lens reads exactly as before) */
    const LENS0 = Math.tan(72 * Math.PI / 360);
    function peopleLevels(cam = camera) {
      cam.getWorldPosition(_lens);
      const lk = Math.tan((cam.fov || 72) * Math.PI / 360) / LENS0;
      for (const P of people) { if (!P.ready || P.driver) { if (P.driver && P.ready && P.lvShown !== -2) { for (let i = 0; i < 4; i++) if (P.lv[i]) for (const m of P.lv[i]) m.visible = false; P.lvShown = -2; } continue; }
        if (!P.group.visible) continue;
        /* (o.lodK: a child is two thirds of a grown body's height, and is drawn at each level two thirds as far) */
        const g = P.group.position, d = lk * Math.hypot(g.x - _lens.x, g.y + 1.0 - _lens.y, g.z - _lens.z) / (P.o.lodK || 1);
        showLevel(P, P.force != null ? P.force : levelFor(P.lvNow < 0 ? 3 : P.lvNow, d, P.lv[0] ? 0 : 1)); }
      for (const M0 of crowd) { if (!M0.group.visible || !M0.D.ready) continue;
        const g = M0.group.position, d = lk * Math.hypot(g.x - _lens.x, g.y + 0.8 - _lens.y, g.z - _lens.z);
        showLevel(M0, levelFor(M0.lvNow < 0 ? 3 : M0.lvNow, d, 1)); }
    }

    /* THE CAST OF DAY ONE AND DAY TWO. Who they are is the plan's §3.3. Each stands or sits where the photographs put
       their kind: the masters under their tents on the west side, the monks under the east one, Grandmaster Pho under the
       gold. (The crowd, the dancers and those who go up are placed by the play and the films.) */
    /* A LOOK AS A NECK MAKES IT (R86, R87; Chad, 19 Nov: "neck is too bent", of Amma standing in ending A, and "yellow
       woman's head is too bent and unnatural", of Mala in ending B's floor shot). Two faults, both measured in the code:
       1. A look was laid on the head after the mixer and never taken off. The mixer writes a bone only when its take's
          value changes (the v11.5 law), so on a take run to its end and held (her rise; a kneel held), the head kept the
          last frame's look and the next was laid on top: in a few frames the head swung all the way onto its mark,
          whatever the reach (Amma's chin up into her son's face; Mala's head down onto her mother's). Now each look is
          kept with what it turned (lookSave) and taken off before the next pose is written (lookBack, from armsBack, the
          undo before the mixer), and laid again from the take's own pose.
       2. A look was the shortest turn of the head bone onto its mark, up to 0.9 rad at one joint: a look down and to one
          side is a turn about a slanted axis, which TIPS the head over (Mala's, nearly on its side). Now a look is a turn
          about the chest's own up and a nod over the face's own side axis, never a tip; the turn held within the
          caller's reach and 57 degrees of the chest, the nod within 19 up and 31 down of the chest's level (a real
          neck's comfortable range, inside its full one: flexion and extension about 45 each, rotation about 60 to 80;
          the AAOS's normal values, an elderly neck less); and the neck takes two fifths of it, the head the rest, so the
          bend is spread over the neck as a body's is, not folded at the skull. A reach over 1 rad is a spirit's (the
          one on her back looks at the lens): it keeps the shortest turn. */
    const LOOK_UP = 0.33, LOOK_DOWN = 0.55, LOOK_YAW = 1.0, LOOK_NECK = 0.4;
    const _nlA = new THREE.Vector3(), _nlB = new THREE.Vector3(), _nlU = new THREE.Vector3(), _nlF = new THREE.Vector3(), _nlR = new THREE.Vector3(),
          _nlq = new THREE.Quaternion(), _nlq2 = new THREE.Quaternion(), _nlq3 = new THREE.Quaternion(), _nlq4 = new THREE.Quaternion();
    function neckOf(P) { const p = P.head && P.head.parent; return p && p.isBone && /Neck$/.test(p.name) ? p : null; }
    function lookSave(P) {
      let L = P.lkSave;
      if (!L) { const nb = neckOf(P); L = P.lkSave = { on: false, h: new THREE.Quaternion(), nb, n: new THREE.Quaternion() }; }
      if (L.on) { P.head.quaternion.copy(L.h); if (L.nb) L.nb.quaternion.copy(L.n); }     // (laid again with no pose between: from the same pose)
      else { L.h.copy(P.head.quaternion); if (L.nb) L.n.copy(L.nb.quaternion); L.on = true; }
    }
    function lookBack(P) { const L = P.lkSave; if (!L || !L.on) return; P.head.quaternion.copy(L.h); if (L.nb) L.nb.quaternion.copy(L.n); L.on = false; }
    /* a bone's bind turn, inverted (as headRest): its turn since its bind, applied to +z and +y, is where it faces and its up */
    function boneRest(P, b) {
      if (!b) return null; P.bRest = P.bRest || new Map(); if (P.bRest.has(b)) return P.bRest.get(b);
      let q = null;
      P.group.traverse((o) => { if (q || !o.isSkinnedMesh || !o.skeleton) return; const i = o.skeleton.bones.indexOf(b); if (i < 0) return;
        const m = new THREE.Matrix4().copy(o.skeleton.boneInverses[i]).invert().premultiply(o.bindMatrix);
        q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(m)).invert(); });
      P.bRest.set(b, q); return q;
    }
    /* f: where the face looks now (world), g: where it is asked to (world, unit), s: how far (0..1), hq: the head's world
       turn before this look */
    function natLook(P, f, g, s, reach, hq) {
      const head = P.head, neck = neckOf(P), chest = neck ? neck.parent : head.parent;
      if (reach > 1) {                                       // (a spirit's: the shortest turn, at the head)
        const a = Math.acos(Math.max(-1, Math.min(1, f.dot(g)))); if (a < 1e-3) return;
        _nlq3.setFromUnitVectors(f, g); _nlq2.identity().slerp(_nlq3, s * Math.min(1, reach / a));
        head.parent.getWorldQuaternion(_nlq3); head.quaternion.copy(_nlq3.invert().multiply(_nlq2).multiply(hq)); return;
      }
      const cr = boneRest(P, chest);
      if (cr && chest) { chest.getWorldQuaternion(_nlq); _nlq.multiply(cr); } else P.group.getWorldQuaternion(_nlq);
      _nlF.set(0, 0, 1).applyQuaternion(_nlq); _nlU.set(0, 1, 0).applyQuaternion(_nlq); _nlR.crossVectors(_nlU, _nlF).normalize();
      const yawOf = (v) => Math.atan2(v.dot(_nlR), v.dot(_nlF)), nodOf = (v) => Math.asin(Math.max(-1, Math.min(1, v.dot(_nlU))));
      const fy = yawOf(f), fn = nodOf(f), gy = yawOf(g), gn = nodOf(g), ym = Math.max(LOOK_YAW, reach);
      let dy = Math.atan2(Math.sin(gy - fy), Math.cos(gy - fy)); dy = Math.max(-reach, Math.min(reach, dy));
      dy = Math.max(-ym, Math.min(ym, fy + dy)) - fy;
      let dn = Math.max(-LOOK_DOWN, Math.min(LOOK_UP, gn)) - fn; dn = Math.max(-reach, Math.min(reach, dn));
      dy *= s; dn *= s; if (Math.abs(dy) < 1e-4 && Math.abs(dn) < 1e-4) return;
      _nlq2.setFromAxisAngle(_nlU, dy);                       // the turn, about the chest's up
      _nlA.copy(f).applyQuaternion(_nlq2); _nlB.crossVectors(_nlA, _nlU);
      if (_nlB.lengthSq() < 1e-8) _nlB.copy(_nlR); _nlB.normalize();
      _nlq3.setFromAxisAngle(_nlB, dn).multiply(_nlq2);       // then the nod, about the turned face's side: never a tip
      if (neck && neck.parent) {
        neck.getWorldQuaternion(_nlq4); _nlq.identity().slerp(_nlq3, LOOK_NECK); _nlq4.premultiply(_nlq);   // the neck's share
        neck.parent.getWorldQuaternion(_nlq2); neck.quaternion.copy(_nlq2.invert().multiply(_nlq4));
        _nlq2.copy(_nlq3).multiply(hq); head.quaternion.copy(_nlq4.invert().multiply(_nlq2));          // the head: the whole, less the neck's
      } else {
        _nlq2.copy(_nlq3).multiply(hq); head.parent.getWorldQuaternion(_nlq4); head.quaternion.copy(_nlq4.invert().multiply(_nlq2));
      }
    }
    /* A BODY SAT OR STOOD UP STRAIGHT (o.upright; R42, Chad, 18 Nov 2026: "From the very start of the intro cutscene to the
       gameplay and to the ending cutscene, grandmaster pho has some animations and poses that look unnatural and overly
       hunched with shoulders tightened upwards. Fix it so that he looks more natural."). MEASURED first (tools/probes/
       posture.mjs, on his own body in the takes this chapter has him wear): seated at rest, the first moment of his rise
       from a seat (his hands on his knees) leans his trunk 17.7 degrees forward of the vertical with his neck 27.6 forward,
       the stoop of a man about to push himself up, held as if it were his sitting; his seated talk lifts both collar bones
       25 to 28 degrees over his rest (7.8 and 8.4 cm). A man sitting upright on a stool with his hands on his knees holds
       his trunk within ten degrees of the vertical. So while a take named in o.upright is worn, its trunk is turned back
       about the body's own left-right line by that take's `trunk` degrees (shared out over the three spine bones, so the
       back stays a curve) and its neck by its `head` degrees, weighted by the take's weight (a take fading in or out
       takes its share): a CONSTANT turn per take, so every breath and gesture of the take moves as it did about the new
       stance. Laid after the mixer and the head's damping, before the shoulders and the hands (a hand laid on a knee
       reaches from the shoulder as it now stands: restHands lays it after), taken off by armsBack() before the mixer runs
       again (v11.5), and laid for restHands' own measure of the arms (assemble.py) */
    const _upA = new THREE.Vector3(), _upF = new THREE.Vector3(), _upQ = new THREE.Quaternion(), _upQp = new THREE.Quaternion(), _upV = new THREE.Vector3();
    /* (`hips`: the pelvis turned back about its own joint as a man sits up on his sit bones, each thigh given back the turn
       so his legs lie where they lay (the bow's own way, c_story.js); the whole trunk goes with it as one, so a lean of
       the hips is a lean of the trunk degree for degree. `trunk`: the spine's three bones, shared out. `head`: the neck) */
    function uprightInit(P) {
      const find = (re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const B = [find(/(^|:|mixamorig)Spine$/i), find(/Spine0?1$/i), find(/Spine0?2$/i)], neck = find(/(^|:|mixamorig)Neck$/i), hips = find(/Hips$/), legs = [find(/LeftUpLeg$/), find(/RightUpLeg$/)];
      if (B.some(b => !b) || !neck || !hips || legs.some(b => !b)) { console.warn(P.key + ': o.upright asked, and its spine is not all there'); return; }
      /* (R88: the head and the collar bones too, for a take that names `chest`, `nod` or `clav`) */
      const head = find(/(^|:|mixamorig)Head$/i), clL = find(/LeftShoulder$/), clR = find(/RightShoulder$/);
      P.upr = { hips, legs, spine: B, neck, head, clL, clR, B: [hips].concat(legs, B, [neck], [head, clL, clR].filter(Boolean)).map(b => ({ b, sv: new THREE.Quaternion() })), take: Object.assign({}, P.o.upright), on: false };
      /* (R88: the upper arms, and the drape that hangs beside the left one from the same collar bone, for a take that names `arms`) */
      const arms = [find(/^(mixamorig:?)?LeftArm$/), find(/^(mixamorig:?)?RightArm$/)].filter(Boolean);
      const drapes = clL ? clL.children.filter(c => c.isBone && /^Drape/.test(c.name)) : [];
      P.upr.arms = arms.concat(drapes).map(b => ({ b, sv: new THREE.Quaternion(), pw: new THREE.Quaternion() })); P.upr.ka = 0; P.upr.armsOn = false;
    }
    const _upW0 = new THREE.Quaternion(), _upW1 = new THREE.Quaternion(), _upD = new THREE.Quaternion();
    function uprightLay(P) {
      const U = P.upr; if (!U) return;
      let tr = 0, hd = 0, hp = 0, ch = 0, nd = 0, cl = 0, cr = 0, ka = 0, dl = 0, dr = 0;
      for (const n in U.take) { const w = P.w[n] || 0, T = U.take[n]; if (w > 0) { tr += w * (T.trunk || 0); hd += w * (T.head || 0); hp += w * (T.hips || 0);
        ch += w * (T.chest || 0); nd += w * (T.nod || 0); cl += w * (T.clavL || 0); cr += w * (T.clavR || 0); ka += w * (T.arms || 0); dl += w * (T.dropL || 0); dr += w * (T.dropR || 0); } }
      U.ka = Math.min(1, ka);
      if (Math.abs(tr) < 1e-3 && Math.abs(hd) < 1e-3 && Math.abs(hp) < 1e-3 && Math.abs(ch) < 1e-3 && Math.abs(nd) < 1e-3 && Math.abs(cl) < 1e-3 && Math.abs(cr) < 1e-3 && Math.abs(dl) < 1e-3 && Math.abs(dr) < 1e-3) return;
      for (const R of U.B) R.sv.copy(R.b.quaternion);
      U.on = true;
      P.group.updateWorldMatrix(true, false); P.group.getWorldQuaternion(_upQ);
      _upF.set(0, 0, 1).applyQuaternion(_upQ); _upF.y = 0; _upF.normalize();
      _upA.set(0, 1, 0).cross(_upF).normalize();                       // (a turn about it by a positive angle leans the body forward)
      /* (R88: where each upper arm hangs from before the back is turned: uprightArmsLay hangs it from there again) */
      if (U.ka > 1e-3) for (const A of U.arms) A.b.parent.getWorldQuaternion(A.pw);
      const turn = (b, deg) => { b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_upQp);
        _upV.copy(_upA).applyQuaternion(_upQp.invert()); _upQ.setFromAxisAngle(_upV, deg * Math.PI / 180); b.quaternion.premultiply(_upQ); b.updateWorldMatrix(false, true); };
      if (Math.abs(hp) >= 1e-3) { U.hips.getWorldQuaternion(_upW0); turn(U.hips, hp); U.hips.getWorldQuaternion(_upW1);
        _upD.copy(_upW1).invert().multiply(_upW0);                      // (each thigh's turn given back: new hips^-1 * old hips)
        for (const L of U.legs) { L.quaternion.premultiply(_upD); L.updateWorldMatrix(false, true); } }
      if (Math.abs(tr) >= 1e-3) for (const b of U.spine) turn(b, tr / 3);
      /* (R88: the upper back opened: the last two spine bones turned back, two thirds and one third, so the curve between
         the lower back and the upper eases as a back straightening does, not at one joint) */
      if (Math.abs(ch) >= 1e-3) { turn(U.spine[1], ch / 3); turn(U.spine[2], ch * 2 / 3); }
      if (Math.abs(hd) >= 1e-3) turn(U.neck, hd);
      if (Math.abs(nd) >= 1e-3 && U.head) turn(U.head, nd);
      /* (R88: a collar bone drawn back: turned about the vertical, its arm's top carried back with it; a positive turn takes
         either side back) */
      const clav = (b, deg, sgn) => { if (!b || Math.abs(deg) < 1e-3) return; b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_upQp);
        _upV.set(0, 1, 0).applyQuaternion(_upQp.invert()); _upQ.setFromAxisAngle(_upV, sgn * deg * Math.PI / 180); b.quaternion.premultiply(_upQ); b.updateWorldMatrix(false, true); };
      clav(U.clL, cl, 1); clav(U.clR, cr, -1);
      /* (R93, Chad, 19 Nov 2026: "And relax his shoulders by moving it down very slightly": each collar bone turned down
         about the body's forward line by `dropL` and `dropR` degrees, its shoulder going down with it; the arms are hung
         again from where the collar bones stood before (uprightArmsLay), so they hang as they did) */
      const drop = (b, deg, sgn) => { if (!b || Math.abs(deg) < 1e-3) return; b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_upQp);
        _upV.copy(_upF).applyQuaternion(_upQp.invert()); _upQ.setFromAxisAngle(_upV, sgn * deg * Math.PI / 180); b.quaternion.premultiply(_upQ); b.updateWorldMatrix(false, true); };
      drop(U.clL, dl, -1); drop(U.clR, dr, 1);
    }
    /* THE ARMS LEFT HANGING WHERE THE TAKE HUNG THEM (R88, Chad, 19 Nov 2026: "grandmaster pho's shoulders are still too
       bent forward, make it more natural"). A back straightened by the upright lay carries both upper arms with it, the
       hands swung forward of his thighs: photographed from his side on build 34 at the order to take the holy water, his
       left forearm out ahead of his leg and its hand open before it, as no man stands at ease (a hanging arm hangs by its
       weight, whatever his back does). So where a take names `arms` (by its weight), each upper arm, and the drape that
       hangs beside the left one from the same collar bone, is hung again from where its collar bone stood before the lay
       turned it: the arm keeps the turn it has now (the take's, or the rest the arm's hold gave it), only the turn the lay
       put on the back above it is taken away, so every gesture of the take keeps its aim in the room. Laid after the arm's
       hold and before the knees, the arm let out and the shoulders (which hold the upper arm where it then stands), and
       taken off by armsBack() before the arm's hold is (v11.5) */
    function uprightArmsLay(P) {
      const U = P.upr; if (!U || !U.on || !(U.ka > 1e-3) || !U.arms.length) return;
      for (const A of U.arms) { A.b.parent.getWorldQuaternion(_upQp);
        _upQ.copy(_upQp).invert().multiply(A.pw).multiply(A.b.quaternion);   // (the arm's own turn, hung from where its collar bone stood)
        A.sv.copy(A.b.quaternion); A.b.quaternion.slerp(_upQ, U.ka); }
      for (const A of U.arms) A.b.updateWorldMatrix(false, true);
      U.armsOn = true;
    }
    /* AN ARM HELD AT ITS REST under its cloth (o.armRest; R77, Chad, 18 Nov 2026: "his arms and hands keep clipping into
       his robes in many of his poses"). Grandmaster Pho's left arm is under the drape of his robe, and the drape hangs from
       his collar bone on two bones of its own (DrapeArm, DrapeHang: tools/robeskin.mjs's DRAPE family) baked to follow
       the arm in each take; in his standing talk the take's left hand comes up and in, and the drape, which follows it
       only part of the way, opens on his forearm (photographed: the close's word to the family, skin showing through the
       white at his left side). While a take named in o.armRest.takes is worn, the arm's bones and the drape's are laid at
       their turns in his rest (o.armRest.from: a take and its moment, where the drape covers the arm whole), by that take's
       weight: his left hand hangs at his side under the cloth and his right talks. Laid after the upright lay, taken off
       by armsBack() before the mixer runs again (v11.5). Measured once, from the rest take, when the body lands */
    function armRestInit(P) {
      const O = P.o.armRest, A = P.acts[O.from[0]]; if (!A) { console.warn(P.key + ': o.armRest asked, and no rest take ' + O.from[0]); return; }
      const B = []; for (const n in P.bone) if (O.re.test(n)) B.push({ b: P.bone[n], q: new THREE.Quaternion(), sv: new THREE.Quaternion() });
      if (!B.length) { console.warn(P.key + ': o.armRest asked, and no bone answers it'); return; }
      const keep = {}; for (const k in P.acts) keep[k] = [P.acts[k].time, P.acts[k].getEffectiveWeight()];
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === O.from[0] ? 1 : 0);
      A.time = Math.min(A.getClip().duration - 1e-3, O.from[1]); P.mixer.update(0);
      for (const R of B) R.q.copy(R.b.quaternion);
      for (const k in keep) { P.acts[k].time = keep[k][0]; P.acts[k].setEffectiveWeight(keep[k][1]); }
      P.mixer.update(0);
      const up = B.find(R => /LeftArm$/.test(R.b.name));
      P.arst = { B, top: up ? up.b.parent : B[0].b.parent, take: Object.assign({}, O.takes), on: false };
    }
    function armRestLay(P) {
      const H = P.arst; if (!H) return;
      let k = 0; for (const n in H.take) k += (P.w[n] || 0) * H.take[n];
      if (!(k > 1e-4)) return;
      k = Math.min(1, k);
      for (const R of H.B) { R.sv.copy(R.b.quaternion); R.b.quaternion.slerp(R.q, k); }
      H.top.updateWorldMatrix(false, true);                // (the collar bone: the arm and the drape both hang from it)
      H.on = true;
    }
    /* HIS LEFT ARM LET HANG A LITTLE OUT FROM HIS SIDE, STANDING (o.armOut; R77, Chad, 18 Nov 2026: "his arms and hands
       keep clipping into his robes in many of his poses"). Photographed standing in the blessing (build 25, four sides,
       the robe's back faces in red, the pixels read back): his left hand hung through the folds of the robe at his hip,
       a strip of white across it seen from his left, and his own forearm showed in a gap of the drape at his waist. Not my
       upright lay (taken off, more of the forearm showed) nor the drape's hanging band (swung 8 and 15 degrees out, back
       and forward on the live build: the strip stayed, it is the robe at his hip). His whole left arm with the drape over
       it (DrapeArm, DrapeHang: the upper arm's brothers under his collar bone), turned out about his forward line, was
       tried at 4, 7 and 10 degrees: at 7 the hand hangs clear of the robe and nothing of it crosses it, the forearm bare
       from the sleeve to the hand, as a robed man's arm hangs at ease (at 4 a streak of the drape still lay on the forearm;
       10 bought nothing more). Laid while a take named in o.armOut.takes is worn (inside its window: the standing end of
       his rise), by its weight, after the knees and before the shoulders (which hold the upper arm where it then stands),
       and taken off by armsBack() before the mixer runs again (v11.5) */
    const _aoQ = new THREE.Quaternion(), _aoP = new THREE.Quaternion(), _aoV = new THREE.Vector3(), _aoR = new THREE.Quaternion();
    function armOutInit(P) {
      const O = P.o.armOut; let up = null;
      for (const n in P.bone) if (/^(mixamorig:?)?LeftArm$/.test(n)) up = P.bone[n];
      if (!up) { console.warn(P.key + ': o.armOut asked, and no left upper arm'); return; }
      const B = [up].concat((O.follow || []).map(n => P.bone[n]).filter(b => b && b.parent === up.parent)).map(b => ({ b, sv: new THREE.Quaternion() }));
      P.aout = { B, take: Object.assign({}, O.takes), win: O.win || {}, rad: (O.deg || 0) * Math.PI / 180, on: false };
    }
    function armOutLay(P) {
      const H = P.aout; if (!H) return;
      let k = 0;
      for (const n in H.take) { const w = P.w[n] || 0; if (!(w > 0)) continue; const W = H.win[n], A = P.acts[n];
        if (W && A && (A.time < W[0] || A.time > W[1])) continue; k += w * H.take[n]; }
      if (!(k > 1e-4)) return;
      k = Math.min(1, k);
      P.group.updateWorldMatrix(true, false); P.group.getWorldQuaternion(_aoQ);
      _aoV.set(0, 0, 1).applyQuaternion(_aoQ);                    // (his forward: a turn about it by a positive angle takes his left arm out)
      const par = H.B[0].b.parent; par.updateWorldMatrix(true, false); par.getWorldQuaternion(_aoP);
      _aoV.applyQuaternion(_aoP.invert());                         // (in the collar bone's frame, which all of them hang from)
      _aoR.setFromAxisAngle(_aoV.normalize(), H.rad * k);
      for (const R of H.B) { R.sv.copy(R.b.quaternion); R.b.quaternion.premultiply(_aoR); }
      par.updateWorldMatrix(false, true);
      H.on = true;
    }
    /* KNEES STRAIGHT STANDING (o.knees; R76, Chad, 18 Nov 2026: "his knees seem bent even when standing"). MEASURED
       (tools/probes/posture.mjs, KNEE, on 21u): standing at rest the legs that are seen (the grafted ones,
       tools/leggraft.mjs) are bent 9.8 and 11.7 degrees, in his talk 12.7 and 12.2; a man standing at ease holds his knees
       within about 5 (the group photograph of the masters at the Wai Kru, masters/v26.0/ref/waikru-8: every one standing
       straight). Near straight a knee's bend is all in the last millimetres of the leg's reach (from 12 degrees to 4 the
       hip rises 4 mm), so while a take named in o.knees is worn (inside its window) his hips are lifted by what brings
       each grafted knee to `bend` degrees, by the take's weight, and both legs reach again to where his feet stood: his
       rig's (which carries his feet) and the grafted one (which is seen), each knee bending forward, each foot keeping
       its turn. Laid after the arm's hold, taken off by armsBack() before the mixer runs again (v11.5) */
    const _kA = new THREE.Vector3(), _kB = new THREE.Vector3(), _kC = new THREE.Vector3(), _kP = new THREE.Vector3(), _kF = new THREE.Vector3(), _kQ = new THREE.Quaternion();
    const _kD = new THREE.Vector3();
    function kneesInit(P) {
      const O = P.o.knees, bone = (re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const hips = bone(/^(mixamorig:?)?Hips$/), S = [];
      for (const sd of ['Left', 'Right']) {
        const up = bone(new RegExp('^(mixamorig:?)?' + sd + 'UpLeg$')), leg = bone(new RegExp('^(mixamorig:?)?' + sd + 'Leg$')), foot = bone(new RegExp('^(mixamorig:?)?' + sd + 'Foot$'));
        const gu = bone(new RegExp('^' + sd + 'LegGraftUp$')), gl = bone(new RegExp('^' + sd + 'LegGraftLow$'));
        if (!up || !leg || !foot || !gu || !gl) { console.warn(P.key + ': o.knees asked, and the ' + sd + ' legs are not all there'); return; }
        /* (the grafted shin's end, at the ankle it was solved to reach: his foot, measured in the shin's own frame) */
        P.group.updateWorldMatrix(true, true); foot.getWorldPosition(_kA); const gEnd = new THREE.Object3D(); gl.add(gEnd); gl.worldToLocal(gEnd.position.copy(_kA));
        S.push({ up, leg, foot, gu, gl, gEnd, T: new THREE.Vector3(), Q: new THREE.Quaternion() });
      }
      if (!hips) return;
      const B = []; for (const sd of S) for (const b of [sd.up, sd.leg, sd.foot, sd.gu, sd.gl]) B.push({ b, sv: new THREE.Quaternion() });
      P.knees = { hips, S, B, hp: new THREE.Vector3(), take: Object.assign({}, O.takes), win: O.win || {}, bend: (O.bend != null ? O.bend : 4) * Math.PI / 180, max: O.max || 0.012, on: false,
        own: O.own != null ? O.own * Math.PI / 180 : null };
    }
    function kneesLay(P) {
      const K = P.knees; if (!K) return;
      let k = 0;
      for (const n in K.take) { const w = P.w[n] || 0; if (!(w > 0)) continue; const W = K.win[n], A = P.acts[n];
        if (W && A && (A.time < W[0] || A.time > W[1])) continue; k += w * K.take[n]; }
      if (!(k > 1e-4)) return;
      k = Math.min(1, k);
      P.group.updateWorldMatrix(true, true);
      let lift = Infinity;
      for (const sd of K.S) {
        sd.foot.getWorldPosition(sd.T); sd.foot.getWorldQuaternion(sd.Q);
        sd.gu.getWorldPosition(_kA); sd.gl.getWorldPosition(_kB); sd.gEnd.getWorldPosition(_kC);
        const a = _kA.distanceTo(_kB), b = _kB.distanceTo(_kC), d = _kA.distanceTo(_kC);
        if (!(d > 0.2)) return;
        const bend = Math.PI - Math.acos(THREE.MathUtils.clamp((a * a + b * b - d * d) / (2 * a * b), -1, 1));
        if (bend > 0.6) return;                                    // (not standing: a knee bent past 34 degrees is left as the take has it)
        const want = Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(K.bend)), up = (_kA.y - _kC.y) / d;
        lift = Math.min(lift, Math.max(0, (want - d) / Math.max(0.5, up)));
      }
      lift = Math.min(lift, K.max) * k;
      if (!(lift > 1e-5) && K.own == null) return;
      if (!(lift > 1e-5)) lift = 0;
      for (const R of K.B) R.sv.copy(R.b.quaternion); K.hp.copy(K.hips.position);
      K.on = true;
      K.hips.getWorldPosition(_kA); _kA.y += lift; K.hips.parent.worldToLocal(_kA); K.hips.position.copy(_kA); K.hips.updateWorldMatrix(false, true);
      const ry = P.group.rotation.y; _kF.set(Math.sin(ry), 0, Math.cos(ry));
      for (const sd of K.S) {
        sd.leg.getWorldPosition(_kP); _kP.addScaledVector(_kF, 0.5);
        /* (R92: his own legs, which his robe follows, are 3.6 to 4.5 cm longer than the grafted ones that are seen, so at
           the same hips and ankles they stood bent 21.6 and 31.1 degrees, the robe pushed forward at the knees, while the
           grafted legs stood at 5.9 and 7.4: measured at the order to take the holy water on build 37. The grafted legs
           cannot reach further, so his hips stay; his own legs reach their ankles on down along the leg until they stand
           at `own` degrees, the ankles the robe's hem hangs from going down with them) */
        let T = sd.T;
        if (K.own != null) { sd.up.getWorldPosition(_kA); const a = _kA.distanceTo(sd.leg.getWorldPosition(_kB)), b = _kB.distanceTo(sd.foot.getWorldPosition(_kC)),
            d = _kA.distanceTo(sd.T), want = Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(K.own));
          if (d > 0.2 && d < want) T = _kD.copy(sd.T).sub(_kA).multiplyScalar(1 + (want / d - 1) * k).add(_kA); }
        armTo({ up: sd.up, fore: sd.leg, hand: sd.foot }, T, _kP);
        sd.foot.parent.getWorldQuaternion(_kQ); sd.foot.quaternion.copy(_kQ.invert().multiply(sd.Q)); sd.foot.updateWorldMatrix(false, true);
        sd.gl.getWorldPosition(_kP); _kP.addScaledVector(_kF, 0.5);
        armTo({ up: sd.gu, fore: sd.gl, hand: sd.gEnd }, sd.T, _kP);
      }
    }

    /* ---------------------------------------------- THE GROUND: every floor he walks is y 0 (the corridors, the rooms, the
       lift's car); the street's own heights for a film's lens and its people (the forecourt a step up from the road) */
    const GY_ROAD = -0.15;
    function flatGround(x, z) {
      if (z > LOB.z + 5.0 && z < LOB.z + 12.0 && Math.abs(x - LOB.x) < 40) return GY_ROAD;   // the road in front of the hotel
      return 0;
    }

    /* ---------------------------------------------- THE PAINTED SURFACES' HELPERS (episode 5 chapter 2's own, copied as they
       stand: masters/v30.0/parts/b_world.js) */
    /* ================================================================ THE SURFACES (painted here, each at its real size: a
       metre of wall is a metre of its picture; the merged pieces' UVs are metres). No lamp is added (v15.1): a surface a lamp
       warms carries that warmth as its own emissive light, and every lamp's light is a painted pool (v9.4) */
    const wCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
    const wPic = (c, tu, tv, aniso = 8) => { const t = tex(done(THREE, c, true)); t.repeat.set(1 / tu, 1 / tv); t.anisotropy = aniso; return t; };
    /* soft spots over a ground, wrapping with no seam */
    function wSpots(x, W, H, r, n, k, lo = 8, hi = 34) {
      for (let s = 0; s < n; s++) { const cx0 = r() * W, cy0 = r() * H, q = lo + r() * (hi - lo), dark = r() < 0.55;
        for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) { const cx = cx0 + ox, cy = cy0 + oy;
          if (cx + q < 0 || cx - q > W || cy + q < 0 || cy - q > H) continue;
          const g = x.createRadialGradient(cx, cy, 0, cx, cy, q); g.addColorStop(0, dark ? `rgba(0,0,0,${k})` : `rgba(255,255,255,${k * 1.2})`); g.addColorStop(1, 'rgba(0,0,0,0)');
          x.fillStyle = g; x.fillRect(cx - q, cy - q, q * 2, q * 2); } }
    }
    /* plaster painted: an even colour with soft spots */
    function wPaint(hex, seed, spots = 110, k = 0.012) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256); wSpots(x, 256, 256, r, spots, k); return c;
    }
    /* a weathered face: the paint, and the dark streaks rain leaves running down from every ledge (the picture is one
       storey tall: its top is the ledge's underside) */
    function wWeather(hex, seed) {
      const [c, x] = wCanvas(256, 512), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 512); wSpots(x, 256, 512, r, 160, 0.025, 10, 50);
      for (let i = 0; i < 26; i++) { const sx = r() * 256, w = 2 + r() * 9, L = 60 + r() * 300, a = 0.04 + r() * 0.08;
        const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(40,36,30,${a})`); g.addColorStop(1, 'rgba(40,36,30,0)');
        x.fillStyle = g; for (const ox of [-256, 0, 256]) x.fillRect(sx + ox, 0, w, L); }
      const g2 = x.createLinearGradient(0, 380, 0, 512); g2.addColorStop(0, 'rgba(30,28,24,0)'); g2.addColorStop(1, 'rgba(30,28,24,0.12)'); x.fillStyle = g2; x.fillRect(0, 380, 256, 132);
      return c;
    }
    /* rectangular tiles (`nu` across, `nv` up), each a little varied, their grout, a few specks */
    function wTiles(W, H, nu, nv, base, grout, seed, vary = 0.08, speck = 0, bond = 0) {
      const [c, x] = wCanvas(W, H), r = rng(seed), TU = W / nu, TV = H / nv, [R, G, Bl] = base;
      x.fillStyle = grout; x.fillRect(0, 0, W, H);
      for (let j = 0; j < nv; j++) for (let i = -1; i < nu; i++) {
        const k = 1 - vary / 2 + r() * vary, ox = (j % 2) * bond * TU;
        x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(i * TU + ox + 1.5, j * TV + 1.5, TU - 3, TV - 3);
        if (i === -1 && ox > 0) x.fillRect(i * TU + ox + W + 1.5, j * TV + 1.5, TU - 3, TV - 3);
        for (let s = 0; s < speck; s++) { x.fillStyle = r() < 0.5 ? 'rgba(40,36,30,0.22)' : 'rgba(255,255,250,0.2)';
          x.fillRect(i * TU + ox + 2 + r() * (TU - 4), j * TV + 2 + r() * (TV - 4), 1 + r() * 1.6, 1 + r() * 1.6); }
      }
      return c;
    }
    /* boards along u: timber, each board its own shade, a dark joint between, the grain drawn with each */
    function wBoards(seed, base, bw = 32, wrapW = 512, joint = '#2a1c12') {
      const [c, x] = wCanvas(wrapW, 512), r = rng(seed), [R, G, Bl] = base;
      x.fillStyle = joint; x.fillRect(0, 0, wrapW, 512);
      for (let j = 0; j * bw < 512; j++) { let px = -r() * 200; const px0 = px;
        while (px < px0 + wrapW) { const L = Math.min(150 + r() * 260, px0 + wrapW - px), k = 0.86 + r() * 0.2, gr = [];
          for (let s = 0; s < 5; s++) gr.push([j * bw + 3 + r() * (bw - 6), (r() - 0.5) * 3, 0.08 + r() * 0.1]);
          for (const off of [0, wrapW, -wrapW]) { const qx = px + off;
            x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(qx + 1, j * bw + 1, L - 2, bw - 2);
            for (const [yy, dy, a] of gr) { x.strokeStyle = `rgba(40,24,12,${a})`; x.lineWidth = 1; x.beginPath(); x.moveTo(qx + 2, yy); x.lineTo(qx + L - 2, yy + dy); x.stroke(); } }
          px += L; } }
      return c;
    }
    /* the same boards standing upright (a teak wall's) */
    function wBoardsUp(seed, base, bw) { const s = wBoards(seed, base, bw), [c, x] = wCanvas(512, 512); x.translate(256, 256); x.rotate(Math.PI / 2); x.drawImage(s, -256, -256); return c; }
    /* POLISHED CONCRETE: a grey screed, clouded where it was troweled, fine aggregate showing, two hairline cracks, scuffs */
    function wConcrete(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed);
      x.fillStyle = '#8c8982'; x.fillRect(0, 0, 512, 512); wSpots(x, 512, 512, r, 90, 0.06, 30, 120); wSpots(x, 512, 512, r, 220, 0.04, 4, 16);
      for (let i = 0; i < 5000; i++) { const v = 90 + r() * 90; x.fillStyle = `rgba(${v},${v - 2},${v - 6},${0.15 + r() * 0.25})`; x.fillRect(r() * 512, r() * 512, 1 + r(), 1 + r()); }
      /* two hairline cracks, wandering little from their line; the trowel's faint sweeps */
      for (let k = 0; k < 2; k++) { let px = r() * 512, py = r() * 512; const a0 = r() * Math.PI; x.strokeStyle = 'rgba(46,44,40,0.28)'; x.lineWidth = 0.7; x.beginPath(); x.moveTo(px, py);
        for (let i = 0; i < 26; i++) { const a = a0 + (r() - 0.5) * 0.7; px += Math.cos(a) * 7; py += Math.sin(a) * 7; x.lineTo(px, py); } x.stroke(); }
      for (let i = 0; i < 18; i++) { x.strokeStyle = `rgba(255,255,250,${0.012 + r() * 0.018})`; x.lineWidth = 6 + r() * 10; x.beginPath(); const a = r() * 512, b = r() * 512; x.arc(a, b, 40 + r() * 80, r() * 6, r() * 6 + 0.8); x.stroke(); }
      return c;
    }
    /* OLD BRICK (the café's party wall, its plaster taken back to the brick): 230 x 76 mm bricks in stretcher bond, worn
       lime mortar, each brick its own red, a few soot-dark and a few pale, the last of an old whitewash in patches */
    function wBrick(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed), CH = 512 / 14, BW = 512 / 5;
      /* the mortar: old lime, greyed and recessed (in its own shadow) */
      x.fillStyle = '#6e665a'; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 6000; i++) { const v = 80 + r() * 70; x.fillStyle = `rgba(${v},${v - 6},${v - 14},0.35)`; x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1); }
      const PAL = [[132, 64, 44], [118, 58, 42], [144, 82, 58], [104, 52, 40], [126, 74, 54], [96, 48, 38]];
      for (let j = 0; j < 14; j++) for (let i = -1; i <= 5; i++) {
        const ox = (j % 2) * BW / 2, kind = r(), k = 0.86 + r() * 0.22;
        const [R, G, Bl] = kind < 0.06 ? [70, 42, 34] : PAL[(r() * PAL.length) | 0];
        /* each brick a hand-made one: its edges a little off true, a corner or two knocked */
        const bx = i * BW + ox + 2 + r() * 1.5, by = j * CH + 2 + r() * 1.2, bw = BW - 4 - r() * 2.5, bh = CH - 4 - r() * 1.6;
        for (const wx of [0, 512]) { const X0 = bx - wx; if (X0 + bw < 0 || X0 > 512) continue;
          x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`;
          x.beginPath(); x.moveTo(X0 + (r() < 0.3 ? 3 : 0), by); x.lineTo(X0 + bw, by + (r() < 0.2 ? 2 : 0)); x.lineTo(X0 + bw - (r() < 0.3 ? 3 : 0), by + bh); x.lineTo(X0, by + bh - (r() < 0.2 ? 2 : 0)); x.closePath(); x.fill();
          /* its face: fired unevenly (a darker end, a lighter patch), pitted, a little lime left on it */
          const g = x.createLinearGradient(X0, 0, X0 + bw, 0); const e = r() < 0.5; g.addColorStop(0, `rgba(30,14,8,${e ? 0.22 : 0})`); g.addColorStop(1, `rgba(30,14,8,${e ? 0 : 0.18})`);
          x.fillStyle = g; x.fillRect(X0, by, bw, bh);
          for (let s2 = 0; s2 < 26; s2++) { x.fillStyle = `rgba(${r() < 0.6 ? '30,14,8' : '200,160,130'},${0.06 + r() * 0.12})`; x.fillRect(X0 + r() * bw, by + r() * bh, 1 + r() * 2.5, 1 + r() * 1.5); }
          if (r() < 0.12) { x.fillStyle = `rgba(214,206,190,${0.18 + r() * 0.2})`; x.fillRect(X0 + r() * bw * 0.6, by + r() * bh * 0.5, 6 + r() * 20, 3 + r() * 6); }
          x.strokeStyle = 'rgba(20,10,6,0.25)'; x.lineWidth = 1; x.strokeRect(X0 + 0.5, by + 0.5, bw - 1, bh - 1); }
      }
      return c;
    }
    /* RED QUARRY TILES (the five-foot way): 200 mm squares, terracotta, each its own, worn pale along the walking line,
       dark grout, chips at the corners */
    function wQuarry(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed), T = 64;
      x.fillStyle = '#3e2a22'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const k = 0.8 + r() * 0.3;
        x.fillStyle = `rgb(${(152 * k) | 0},${(72 * k) | 0},${(50 * k) | 0})`; x.fillRect(i * T + 2, j * T + 2, T - 4, T - 4);
        for (let s = 0; s < 30; s++) { x.fillStyle = `rgba(${r() < 0.5 ? '40,20,14' : '220,170,140'},${0.05 + r() * 0.12})`; x.fillRect(i * T + 2 + r() * (T - 6), j * T + 2 + r() * (T - 6), 1 + r() * 3, 1 + r() * 3); }
        if (r() < 0.3) { x.fillStyle = '#4a3026'; x.beginPath(); x.moveTo(i * T + 2, j * T + 2); x.lineTo(i * T + 8 + r() * 6, j * T + 2); x.lineTo(i * T + 2, j * T + 8 + r() * 6); x.fill(); } }
      wSpots(x, 256, 256, r, 40, 0.06, 20, 60);
      return c;
    }
    /* asphalt, with its patches and its stones */
    function wAsphalt(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#34363a'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4200; i++) { const v = 30 + r() * 50; x.fillStyle = `rgba(${v},${v},${v + 4},${0.25 + r() * 0.3})`; x.fillRect(r() * 256, r() * 256, 1, 1); }
      wSpots(x, 256, 256, r, 30, 0.05, 20, 70);
      return c;
    }
    /* a roller shutter's slats (painted steel, its paint rubbed back to grey along the slats' edges) */
    function wShutter(base, seed) {
      const [c, x] = wCanvas(64, 256), r = rng(seed), [R, G, Bl] = base;
      for (let j = 0; j < 256; j++) { const u = (j % 16) / 16, k = u < 0.12 ? 0.45 : 0.78 + 0.3 * Math.sin(u * Math.PI);
        x.fillStyle = `rgb(${Math.min(255, R * k) | 0},${Math.min(255, G * k) | 0},${Math.min(255, Bl * k) | 0})`; x.fillRect(0, j, 64, 1); }
      for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(${r() < 0.6 ? '120,72,40' : '200,200,196'},${0.1 + r() * 0.2})`; x.fillRect(r() * 64, r() * 256, 1 + r() * 4, 1 + r() * 2); }
      return c;
    }
    /* a folding steel gate's lattice (cut out of its picture: alpha) */
    function wGrille(seed) {
      const [c, x] = wCanvas(128, 256); x.clearRect(0, 0, 128, 256);
      x.strokeStyle = '#3a3c3e'; x.lineCap = 'butt';
      for (const px of [6, 64, 122]) { x.lineWidth = 7; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, 256); x.stroke(); }
      x.lineWidth = 4;
      for (let y = -64; y < 320; y += 64) { x.beginPath(); x.moveTo(6, y); x.lineTo(64, y + 32); x.lineTo(122, y); x.moveTo(6, y + 64); x.lineTo(64, y + 32); x.lineTo(122, y + 64); x.stroke(); }
      return c;
    }
    /* a sign's board: its ground, its words (drawn into the world: art, v14.5; generic, never a real name: v9.3) */
    function wSignBoard(ground, ink, words, sub, seed, font = 'bold 54px Georgia, serif') {
      const [c, x] = wCanvas(512, 96), r = rng(seed);
      x.fillStyle = ground; x.fillRect(0, 0, 512, 96); wSpots(x, 512, 96, r, 30, 0.05, 6, 30);
      x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = font; x.fillText(words, 256, sub ? 40 : 50);
      if (sub) { x.font = 'bold 20px Arial, Helvetica, sans-serif'; x.fillText(sub, 256, 78); }
      x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 3; x.strokeRect(3, 3, 506, 90);
      return c;
    }
    /* a window's curtain, drawn from behind (lit: a room's lamp behind it) */
    function wCurtain(hex, seed) {
      const [c, x] = wCanvas(128, 128), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 128; i += 2) { const k = 0.6 + 0.4 * Math.abs(Math.sin(i / 128 * Math.PI * (5 + r() * 0.2))); x.fillStyle = `rgba(0,0,0,${0.45 * (1 - k)})`; x.fillRect(i, 0, 2, 128); }
      return c;
    }
    /* an air-conditioner's outdoor unit, its face: white casing, the round fan grille, its louvred side */
    function wACFace(seed) {
      const [c, x] = wCanvas(256, 192), r = rng(seed);
      x.fillStyle = '#d8d8d2'; x.fillRect(0, 0, 256, 192); wSpots(x, 256, 192, r, 40, 0.06, 6, 30);
      x.fillStyle = '#1c1d1e'; x.beginPath(); x.arc(96, 96, 78, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#a8a8a2'; x.lineWidth = 2; for (let q = 14; q < 80; q += 9) { x.beginPath(); x.arc(96, 96, q, 0, Math.PI * 2); x.stroke(); }
      for (let a = 0; a < 8; a++) { x.beginPath(); x.moveTo(96, 96); x.lineTo(96 + 78 * Math.cos(a * Math.PI / 4), 96 + 78 * Math.sin(a * Math.PI / 4)); x.stroke(); }
      x.fillStyle = '#b8b8b2'; for (let y = 24; y < 170; y += 8) x.fillRect(190, y, 50, 3);
      const g = x.createLinearGradient(0, 120, 0, 192); g.addColorStop(0, 'rgba(70,60,40,0)'); g.addColorStop(1, 'rgba(70,60,40,0.3)'); x.fillStyle = g; x.fillRect(0, 120, 256, 72);
      return c;
    }
    /* a woven reed mat (Grandmaster Pho's floor): a two-over-two weave, the reeds pale gold, worn */
    function wReedMat(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { const k = 0.82 + r() * 0.22, along = ((i >> 1) + (j >> 1)) % 2;
        x.fillStyle = `rgb(${(196 * k) | 0},${(164 * k) | 0},${(104 * k) | 0})`; x.fillRect(i * 8, j * 8, 8, 8);
        x.fillStyle = 'rgba(60,40,10,0.25)'; if (along) x.fillRect(i * 8, j * 8, 8, 1); else x.fillRect(i * 8, j * 8, 1, 8); }
      x.strokeStyle = 'rgba(120,30,24,0.8)'; x.lineWidth = 6; x.strokeRect(10, 10, 236, 236);
      return c;
    }
    /* a cushion's cloth: deep red, a gold band near its edge, a fine weave */
    function wCushion(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#6a1e1a'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.06 + r() * 0.05})`; x.fillRect(i, 0, 1, 256); x.fillRect(0, i, 256, 1); }
      x.strokeStyle = '#b8903a'; x.lineWidth = 10; x.strokeRect(22, 22, 212, 212); x.lineWidth = 2; x.strokeRect(36, 36, 184, 184);
      return c;
    }
    /* the lobby sofa's faux leather (an old provincial hotel's dark brown PU): a fine pebbled grain, each pebble lit from
       above and shaded under, soft creases where people have sat for years, paler worn patches; wraps with no seam, laid at
       half a metre a picture */
    function wLeather(hex, seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
      wSpots(x, 256, 256, r, 70, 0.035, 12, 46);
      for (let i = 0; i < 2600; i++) { const px = r() * 256, py = r() * 256, q = 0.9 + r() * 1.8;
        for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const cx = px + ox, cy = py + oy;
          if (cx < -4 || cx > 260 || cy < -4 || cy > 260) continue;
          x.fillStyle = 'rgba(0,0,0,0.16)'; x.beginPath(); x.ellipse(cx, cy + 0.7, q, q * 0.8, 0, 0, Math.PI * 2); x.fill();
          x.fillStyle = 'rgba(255,236,210,0.07)'; x.beginPath(); x.ellipse(cx, cy - 0.6, q * 0.7, q * 0.5, 0, 0, Math.PI * 2); x.fill(); } }
      for (let i = 0; i < 16; i++) { const x0 = 24 + r() * 208, y0 = 24 + r() * 208, a = r() * Math.PI, L = 18 + r() * 46;
        const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L, mx = (x0 + x1) / 2 + (r() - 0.5) * 16, my = (y0 + y1) / 2 + (r() - 0.5) * 16;
        x.lineCap = 'round'; x.lineWidth = 1.2 + r() * 1.4; x.strokeStyle = `rgba(0,0,0,${0.10 + r() * 0.08})`;
        x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo(mx, my, x1, y1); x.stroke();
        x.lineWidth = 0.8; x.strokeStyle = 'rgba(255,230,200,0.06)';
        x.beginPath(); x.moveTo(x0, y0 - 1.2); x.quadraticCurveTo(mx, my - 1.2, x1, y1 - 1.2); x.stroke(); }
      return c;
    }
    /* a radial pool of light, a soft-edged rectangle, a glow: pictures of light, never a light */
    const poolTex = (() => { const [c, x] = wCanvas(128, 128);
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
    const rectTex = (() => { const [c, x] = wCanvas(64, 128); x.clearRect(0, 0, 64, 128);
      x.filter = 'blur(4px)'; x.fillStyle = '#ffffff'; x.fillRect(8, 8, 48, 112); return tex(done(THREE, c, false)); })();
    const glowTex = (() => { const [c, x] = wCanvas(64, 64);
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();

    /* ---------------------------------------------- THIS HOTEL'S OWN SURFACES (each painted at its real size, as the helpers
       above lay a picture by the world's metres). An old provincial two-star: pale tiles worn along the walking line, cream
       paint with a brown dado, teak-veneer doors with brass number plates, brushed steel at the lift; the rooms peach and
       tiled, white sheets, a brown curtain */
    /* brushed steel: fine vertical strokes, a soft sheen across it, a few fingerprints at hand height */
    /* (v35.0: 2.4 m of it across and 3.2 m up, floor to over the ceiling, at the same 320 dots a metre. It was 80 cm by 160 laid over and over: the same ten marks stood side by side along a wall and again under the ceiling, where no hand comes, and a step ran down the metal at every edge. The marks are where hands are, each once in a
       wall's width; the sheen comes and goes and ends as it began) */
    function wBrushed(seed, base = 168) {
      const W = 768, H = 1024, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = `rgb(${base},${base + 2},${base + 6})`; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 5400; i++) { const v = base - 30 + r() * 60; x.fillStyle = `rgba(${v},${v + 2},${v + 6},${0.12 + r() * 0.2})`; x.fillRect(r() * W, r() * (H + 160) - 160, 1, 20 + r() * 160); }
      const g = x.createLinearGradient(0, 0, W, 0); [[0, 255, 0], [0.16, 255, 0.09], [0.33, 0, 0.05], [0.47, 255, 0.03], [0.62, 255, 0.10], [0.85, 0, 0.06], [1, 255, 0]].forEach(([at, v, a]) => g.addColorStop(at, `rgba(${v},${v},${v},${a})`));
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 17; i++) { const px = (i + 0.15 + 0.7 * r()) / 17 * W, py = 560 + r() * 190;      // (1.45 m down to 0.86 m)
        for (const o of [0, -W, W]) { x.fillStyle = `rgba(90,90,90,${0.035 + ((i * 7) % 5) * 0.011})`; x.beginPath(); x.ellipse(px + o, py, 5 + (i * 5) % 9, 8 + (i * 3) % 9, i * 1.9, 0, Math.PI * 2); x.fill(); } }
      return c;
    }
    /* a door's brass number plate: the number engraved, a little worn at its edges */
    function wPlate(text, seed) {
      const [c, x] = wCanvas(128, 64), r = rng(seed);
      const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#c9a659'); g.addColorStop(0.5, '#a88536'); g.addColorStop(1, '#8a6a28');
      x.fillStyle = g; x.fillRect(0, 0, 128, 64); wSpots(x, 128, 64, r, 18, 0.06, 3, 12);
      x.strokeStyle = 'rgba(60,40,10,0.7)'; x.lineWidth = 3; x.strokeRect(4, 4, 120, 56);
      x.fillStyle = '#3a2a0e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 40px Georgia, serif'; x.fillText(text, 64, 34);
      x.fillStyle = 'rgba(255,240,200,0.25)'; x.fillText(text, 63, 33);
      return c;
    }
    /* the fire stairs' sign: a green panel, a white running figure and its door, the words generic */
    function wExit() {
      const [c, x] = wCanvas(256, 96);
      x.fillStyle = '#0f8a3c'; x.fillRect(0, 0, 256, 96);
      x.fillStyle = '#f2fff4';
      /* the door, then the running figure (a few strokes: a head, a body leaning, two legs, two arms) */
      x.fillRect(176, 14, 46, 68); x.fillStyle = '#0f8a3c'; x.fillRect(182, 20, 34, 62); x.fillStyle = '#f2fff4';
      x.beginPath(); x.arc(118, 24, 9, 0, Math.PI * 2); x.fill();
      x.lineCap = 'round'; x.strokeStyle = '#f2fff4'; x.lineWidth = 11;
      const ln = (a, b, c2, d) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke(); };
      ln(112, 38, 98, 60); ln(98, 60, 116, 74); ln(116, 74, 112, 88); ln(98, 60, 84, 72); ln(84, 72, 70, 70); ln(110, 44, 126, 54); ln(110, 44, 92, 48);
      x.font = 'bold 22px Arial, Helvetica, sans-serif'; x.textAlign = 'left'; x.fillText('EXIT', 18, 56);
      return c;
    }
    /* a bed's sheet: white cotton, a faint weave, soft creases */
    function wSheet(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#ecebe6'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.012 + r() * 0.012})`; x.fillRect(i, 0, 1, 256); x.fillRect(0, i, 256, 1); }
      for (let i = 0; i < 16; i++) { x.strokeStyle = `rgba(120,118,110,${0.05 + r() * 0.06})`; x.lineWidth = 2 + r() * 4; x.beginPath(); const a = r() * 256, b = r() * 256; x.moveTo(a, b); x.quadraticCurveTo(a + (r() - 0.5) * 120, b + (r() - 0.5) * 120, a + (r() - 0.5) * 200, b + (r() - 0.5) * 200); x.stroke(); }
      return c;
    }
    /* a television's picture (the Thai drama on the lobby's set at night: a lit room, two people, its colours shifting:
       only colours and shapes, never a real programme) */
    function wTVPic(seed) {
      const [c, x] = wCanvas(256, 144), r = rng(seed);
      const g = x.createLinearGradient(0, 0, 256, 144); g.addColorStop(0, '#2a4a6a'); g.addColorStop(1, '#6a4a3a'); x.fillStyle = g; x.fillRect(0, 0, 256, 144);
      x.fillStyle = 'rgba(255,220,170,0.5)'; x.fillRect(150, 20, 60, 50);
      x.fillStyle = '#1e1a1e'; x.beginPath(); x.ellipse(80, 70, 22, 26, 0, 0, Math.PI * 2); x.fill(); x.fillRect(52, 92, 56, 52);
      x.fillStyle = '#c8907a'; x.beginPath(); x.ellipse(82, 66, 15, 19, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#2a1e22'; x.beginPath(); x.ellipse(178, 82, 18, 22, 0, 0, Math.PI * 2); x.fill(); x.fillRect(156, 100, 46, 44);
      x.fillStyle = '#d0a088'; x.beginPath(); x.ellipse(178, 80, 12, 16, 0, 0, Math.PI * 2); x.fill();
      wSpots(x, 256, 144, r, 20, 0.05, 10, 40);
      return c;
    }
    /* a lit window of the town at night (or a dark one): a frame, its glass warm or the blue of a television, a curtain */
    function wTownWins(seed, cols = 4, rows = 6) {
      const [c, x] = wCanvas(256, 384), r = rng(seed), CW = 256 / cols, RH = 384 / rows;
      x.fillStyle = '#4a4640'; x.fillRect(0, 0, 256, 384); wSpots(x, 256, 384, r, 40, 0.05, 10, 40);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const lit = r(), wx = i * CW + CW * 0.2, wy = j * RH + RH * 0.25, ww = CW * 0.6, wh = RH * 0.5;
        x.fillStyle = lit < 0.35 ? (r() < 0.3 ? '#8ab0e0' : '#ffd890') : lit < 0.5 ? '#c8b088' : '#151618';
        x.fillRect(wx, wy, ww, wh);
        if (lit < 0.5) { x.fillStyle = 'rgba(80,40,20,0.35)'; x.fillRect(wx, wy, ww * (0.2 + r() * 0.3), wh); }
        x.fillStyle = '#2a2826'; x.fillRect(wx - 2, wy + wh, ww + 4, 3);
      }
      return c;
    }
    /* ONE lit window of the hotel's own face, seen from the street: its room's warm light behind a half-drawn brown curtain,
       the ceiling's glow at its top (the town's grid of windows, wTownWins, is for buildings far off: on the hotel's own
       near window it read as a building in miniature, the opening film's first shot on a phone) */
    function wFaceWin(seed) {
      const [c, x] = wCanvas(128, 192), r = rng(seed);
      const g = x.createLinearGradient(0, 0, 0, 192); g.addColorStop(0, '#ffe4ae'); g.addColorStop(1, '#d09a62');
      x.fillStyle = g; x.fillRect(0, 0, 128, 192);
      const cw = 40 + Math.round(r() * 30);
      for (let i = 0; i < cw; i += 6) { x.fillStyle = (i / 6) % 2 ? '#7a3e22' : '#5e2e1a'; x.fillRect(i, 0, 6, 192); }
      x.fillStyle = 'rgba(255,244,214,0.35)'; x.fillRect(cw, 0, 128 - cw, 16);
      wSpots(x, 128, 192, r, 12, 0.04, 6, 20);
      return c;
    }
    /* the lift's floor number (red figures on black, as an old car's): ONE picture for every display, drawn again when the
       number changes (liftNum) */
    const LIFTNUM = { cv: null, x: null, tx: null, text: '' };
    { const [c, x] = wCanvas(128, 64); LIFTNUM.cv = c; LIFTNUM.x = x; LIFTNUM.tx = tex(new THREE.CanvasTexture(c)); LIFTNUM.tx.colorSpace = THREE.SRGBColorSpace; }
    function liftNum(text, dir = 0) {
      text = String(text); const key = text + '|' + dir; if (key === LIFTNUM.text) return; LIFTNUM.text = key;
      const x = LIFTNUM.x; x.fillStyle = '#080404'; x.fillRect(0, 0, 128, 64);
      x.fillStyle = '#ff3a1e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 46px Arial, Helvetica, sans-serif'; x.fillText(text, 78, 35);
      if (dir) { x.beginPath(); if (dir > 0) { x.moveTo(22, 44); x.lineTo(42, 44); x.lineTo(32, 20); } else { x.moveTo(22, 22); x.lineTo(42, 22); x.lineTo(32, 46); } x.closePath(); x.fill(); }
      LIFTNUM.tx.needsUpdate = true;
      if (LIFTNUM.lit) { LIFTNUM.lit[0].visible = dir > 0; LIFTNUM.lit[1].visible = dir < 0; }      // (v35.0: the pressed floor's button in the car: 5 on the way up, G on the way down)
    }
    liftNum('3');

    /* the materials: a night look, each warmed a little by its own emissive as the service lights would */
    const mCorFloor = M({ map: wPic(wTiles(512, 512, 4, 4, [196, 186, 168], '#8a8070', 53001, 0.07, 6), 2.4, 2.4), roughness: 0.35, emissive: 0x0c0b09 });
    const mRoomFloor = M({ map: wPic(wTiles(512, 512, 4, 4, [204, 194, 178], '#9a8e7c', 53002, 0.06, 4), 1.6, 1.6), roughness: 0.4, emissive: 0x0c0b09 });
    const mCorWall = M({ map: wPic(wPaint('#d8cdb4', 53003, 140, 0.016), 2.0, 2.0), roughness: 0.9, emissive: 0x0e0c08 });
    const mCorDado = M({ map: wPic(wPaint('#6e5440', 53004, 120, 0.02), 1.5, 1.5), roughness: 0.75, emissive: 0x080604 });
    const mCeil = M({ map: wPic(wTiles(512, 512, 2, 2, [226, 224, 216], '#a8a49a', 53005, 0.03, 2), 1.2, 1.2), roughness: 0.95, emissive: 0x101010 });
    const mDoorWood = M({ map: wPic(wBoardsUp(53006, [118, 78, 48], 64), 1.0, 1.0), roughness: 0.55, emissive: 0x0a0604 });
    const mFrame = M({ color: 0x4a3222, roughness: 0.6, emissive: 0x060403 });
    const mSkirt = M({ color: 0x3e2a1c, roughness: 0.6 });
    const mBrass = M({ color: 0xc8a050, roughness: 0.35, metalness: 0.8, emissive: 0x241a08 });
    const mSteel = M({ map: wPic(wBrushed(53007), 2.4, 3.2), roughness: 0.38, metalness: 0.65, emissive: 0x141414 });
    const mSteelDark = M({ color: 0x3a3c40, roughness: 0.45, metalness: 0.6 });
    /* (R20: the room key a card) a card lock's reader glass, and its small lamp as it waits (dim red: no light added, v9.4) */
    const mReader = M({ color: 0x08090b, roughness: 0.12, metalness: 0.3, emissive: 0x020203 });
    const LED53 = { idle: [0x1a0504, 0x3a0806], go: [0x0c3a18, 0x3cff78] };
    const mLedIdle = M({ color: LED53.idle[0], roughness: 0.3, emissive: LED53.idle[1] });
    const mFireDoor = M({ map: wPic(wPaint('#6f7d74', 53008, 90, 0.02), 1.0, 1.0), roughness: 0.6, metalness: 0.2, emissive: 0x060807 });
    const mRoomWall = M({ map: wPic(wPaint('#d9bea2', 53009, 140, 0.016), 2.0, 2.0), roughness: 0.9, emissive: 0x0e0a06 });
    const mBedFrame = M({ map: wPic(wBoards(53010, [110, 72, 44], 28), 1.0, 1.0), roughness: 0.55, emissive: 0x080503 });
    const mSheet = M({ map: wPic(wSheet(53011), 1.2, 1.2), roughness: 0.92, emissive: 0x161614 });
    const mBlanket = M({ color: 0x7c2a28, roughness: 0.95, emissive: 0x0a0302 });
    const mCurtain = M({ map: wPic(wCurtain('#6a4630', 53012), 1.0, 2.0), roughness: 0.95, emissive: 0x080403, side: THREE.DoubleSide });
    const mSheer = M({ color: 0xe8e2d4, roughness: 0.9, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
    /* (R13: the window's glass reflected the scene's light as two soft bright blobs floating in the night sky outside; a
       pane at night shows the town through it with only a faint sheen: its reflections taken down to a sixth) */
    const mGlass = M({ color: 0x0c1420, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.28, depthWrite: false, envMapIntensity: 0.15 });
    const mAlu = M({ color: 0x9a9c98, roughness: 0.4, metalness: 0.6 });
    const mWhite = M({ color: 0xe8e6e0, roughness: 0.5, emissive: 0x101010 });
    const mPlastic = M({ color: 0xd6d4cc, roughness: 0.45 });
    const mBlueBottle = M({ color: 0x5a8ab8, roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false });
    const mTVBlack = M({ color: 0x0c0c0e, roughness: 0.3, metalness: 0.2 });
    /* (R49) a set that is off: its glass near black, the room's light lying across it in one soft diagonal band */
    const mTVGlass = M({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(256, 144);
      x.fillStyle = '#050608'; x.fillRect(0, 0, 256, 144);
      const g = x.createLinearGradient(0, 0, 256, 144); g.addColorStop(0, 'rgba(255,236,214,0.0)'); g.addColorStop(0.3, 'rgba(255,236,214,0.05)');
      g.addColorStop(0.42, 'rgba(255,236,214,0.13)'); g.addColorStop(0.5, 'rgba(255,236,214,0.04)'); g.addColorStop(1, 'rgba(255,236,214,0.0)');
      x.fillStyle = g; x.fillRect(0, 0, 256, 144); return c; })(), false)), roughness: 0.12, metalness: 0.25 });
    const mLampShade = M({ color: 0xf0dcb0, roughness: 0.9, emissive: 0x806030, side: THREE.DoubleSide });
    /* (R46) 508's own shade: it glows only while its lamp is lit (worldLook reads r508Lamp), never in the dark room; its
       lamp is seen close in ending C's low shot, so it is turned in 48 facets, not 20 */
    const mLampShade508 = M({ color: 0xf0dcb0, roughness: 0.9, emissive: 0x806030, side: THREE.DoubleSide });
    const mACFace = M({ map: tex(done(THREE, wACFace(53013), false)), roughness: 0.5, emissive: 0x101010 });
    const mExit = B({ map: tex(done(THREE, wExit(), false)) });
    const mLiftNum = B({ map: LIFTNUM.tx });
    /* (v35.0, R240 to R242) THE CAR'S PANEL HAS ITS BUTTONS. Its seven were turned pieces standing on their edges in the wall (R50's peephole over again), thin dark lines on a black plate beside Desmond's face: a plate with no buttons. The same seven, at the same heights, face whoever rides: the bell, G and 1 to 5, each a cap in a
       raised ring on brushed steel, the car's load over them; the floor that was pressed glows. The plate itself stands as it stood */
    const PLATE = { w: 0.16, h: 0.5, y0: 0.9, n: ['', 'G', '1', '2', '3', '4', '5'] };
    const mPlate = M({ map: tex(done(THREE, (() => { const W = 256, H = 800, k = W / PLATE.w, [c, x] = wCanvas(W, H), r = rng(53021); x.fillStyle = 'rgb(146,148,152)'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 1500; i++) { const v = 118 + r() * 66; x.fillStyle = `rgba(${v},${v + 2},${v + 5},${0.10 + r() * 0.2})`; x.fillRect(r() * W, r() * H - 80, 1, 40 + r() * 200); }
      x.strokeStyle = 'rgba(30,32,36,0.55)'; x.lineWidth = 2; x.strokeRect(9, 9, W - 18, H - 18); x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 1; x.strokeRect(11.5, 11.5, W - 23, H - 23);
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#26282c'; x.font = 'bold 25px Arial, Helvetica, sans-serif'; x.fillText('10 PERSONS', W / 2, 60); x.font = '23px Arial, Helvetica, sans-serif'; x.fillText('750 KG', W / 2, 92);
      PLATE.n.forEach((t, i) => { const cy = H - (0.96 + i * 0.055 - PLATE.y0) * k, cx = W / 2, R = 0.0152 * k; const g = x.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.75); g.addColorStop(0, 'rgba(10,12,16,0.55)'); g.addColorStop(1, 'rgba(10,12,16,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R * 1.75, 0, 7); x.fill();
        const f = x.createLinearGradient(0, cy - R, 0, cy + R); f.addColorStop(0, i ? '#f4f3ee' : '#f2cf5a'); f.addColorStop(1, i ? '#c9c8c4' : '#c79a2a'); x.fillStyle = f; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
        x.fillStyle = '#17181b'; if (t) { x.font = 'bold 34px Arial, Helvetica, sans-serif'; x.fillText(t, cx, cy + 2); return; }
        x.beginPath(); x.moveTo(cx - 13, cy + 8); x.quadraticCurveTo(cx - 8, cy + 3, cx - 8, cy - 4); x.arc(cx, cy - 4, 8, Math.PI, 0); x.quadraticCurveTo(cx + 8, cy + 3, cx + 13, cy + 8); x.closePath(); x.fill(); x.beginPath(); x.arc(cx, cy + 11, 3.2, 0, 7); x.fill(); });      // (the bell)
      return c; })(), false)), roughness: 0.42, metalness: 0.3, emissive: 0x1a1a1a });
    const litTex = tex(done(THREE, (() => { const [c, x] = wCanvas(128, 128), g = x.createRadialGradient(64, 64, 22, 64, 64, 62); g.addColorStop(0, 'rgba(255,150,40,0.10)'); g.addColorStop(0.24, 'rgba(255,168,60,0.35)'); g.addColorStop(0.34, 'rgba(255,196,96,1)'); g.addColorStop(0.44, 'rgba(255,196,96,1)'); g.addColorStop(0.56, 'rgba(255,140,40,0.30)'); g.addColorStop(1, 'rgba(255,120,20,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; })(), false));
    LIFTNUM.lit = [0, 1].map(() => { const m = B({ map: litTex, transparent: true, depthWrite: false }); m.visible = false; return m; });
    /* the panel on the car's side wall: `x` its face, `z` its middle, `s` the way it looks (-1: from the +x wall into the car) */
    function carPanel(x, z, s) {
      const q = (mat, d, y0, y1, h) => { const X = x + s * d; quadUV(mat, [X, y0, z + s * h], [X, y0, z - s * h], [X, y1, z - s * h], [X, y1, z + s * h]); };
      q(mPlate, 0.0006, PLATE.y0, PLATE.y0 + PLATE.h, PLATE.w / 2);
      PLATE.n.forEach((t, i) => latheX(mSteel, [[0.0182, 0], [0.0182, 0.0018], [0.0172, 0.0028], [0.0152, 0.0028], [0.0152, 0.0004]], x + s * 0.0008, 0.96 + i * 0.055, z, s, 24));
      q(LIFTNUM.lit[0], 0.0046, 0.96 + 6 * 0.055 - 0.029, 0.96 + 6 * 0.055 + 0.029, 0.029); q(LIFTNUM.lit[1], 0.0046, 0.96 + 0.055 - 0.029, 0.96 + 0.055 + 0.029, 0.029);
    }
    /* THE CAR'S LAMP is a lamp: a pane with its two tubes behind it, brighter along them and dimmer to its frame. It was one flat colour, a white hole in the ceiling */
    const mCarLamp = B({ map: tex(done(THREE, (() => { const N = 256, [c, x] = wCanvas(N, N), d = x.createImageData(N, N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = i / N, v = j / N, e = Math.min(u, 1 - u, v, 1 - v), tube = Math.exp(-(((u - 0.29) / 0.115) ** 2)) + Math.exp(-(((u - 0.71) / 0.115) ** 2)), end = Math.min(1, Math.min(v, 1 - v) / 0.16), k = Math.min(1, 0.60 + 0.44 * tube * (0.55 + 0.45 * end)) * (0.80 + 0.20 * Math.min(1, e / 0.10)), o = (j * N + i) * 4, fr = e < 0.022; d.data[o] = fr ? 122 : 255 * k; d.data[o + 1] = fr ? 122 : 250 * k; d.data[o + 2] = fr ? 118 : 238 * k; d.data[o + 3] = 255; } x.putImageData(d, 0, 0); return c; })(), false)) });
    const carLamp = (x, y, z) => quadUV(mCarLamp, [x - 0.45, y, z - 0.45], [x + 0.45, y, z - 0.45], [x + 0.45, y, z + 0.45], [x - 0.45, y, z + 0.45]);
    const mLobbyFloor = M({ map: wPic(wTiles(512, 512, 2, 2, [168, 160, 150], '#5a554e', 53014, 0.05, 40), 1.2, 1.2), roughness: 0.22, metalness: 0.05, emissive: 0x0c0b0a });
    const mLobbyWall = M({ map: wPic(wPaint('#e0d6c2', 53015, 140, 0.016), 2.0, 2.0), roughness: 0.9, emissive: 0x100e0a });
    const mCounterWood = M({ map: wPic(wBoards(53016, [96, 60, 36], 24), 1.2, 1.2), roughness: 0.5, emissive: 0x080503 });
    const mCounterTop = M({ color: 0x2e2a26, roughness: 0.25, metalness: 0.1 });
    const mSofa = M({ map: wPic(wLeather('#4c3527', 53031), 0.5, 0.5), roughness: 0.55, metalness: 0.05, emissive: 0x060403 });
    const mSofaFoot = M({ color: 0x1e1812, roughness: 0.6 });
    const mTV = B({ map: tex(done(THREE, wTVPic(53017), false)) });
    const mFacade = M({ map: wPic(wWeather('#c6bda8', 53018), 3.0, 3.0), roughness: 0.9, emissive: 0x0a0908 });
    const mShopFace = M({ map: wPic(wWeather('#a8a090', 53019), 3.0, 3.0), roughness: 0.9, emissive: 0x080706 });
    const mShutter = M({ map: wPic(wShutter([150, 150, 146], 53020), 1.0, 1.0), roughness: 0.6, metalness: 0.3 });
    const mPave = M({ map: wPic(wTiles(256, 256, 4, 4, [128, 124, 116], '#4c4a46', 53021, 0.1, 8), 1.0, 1.0), roughness: 0.85 });
    const mAsphalt = M({ map: wPic(wAsphalt(53022), 3.0, 3.0), roughness: 0.92 });
    const mKerb = M({ color: 0x8a8880, roughness: 0.85 });
    /* (R10) the hotel's kerb painted red and white, a metre each, worn (Thai kerbs where no one may stop) */
    const mKerbRW = M({ map: wPic((() => { const [c, x] = wCanvas(256, 64), r = rng(53077); x.fillStyle = '#9e2a20'; x.fillRect(0, 0, 128, 64);
      x.fillStyle = '#d8d2c4'; x.fillRect(128, 0, 128, 64); wSpots(x, 256, 64, r, 60, 0.18); return c; })(), 2.0, 0.3), roughness: 0.8 });
    const mPole = M({ color: 0x6e6c66, roughness: 0.8 });
    const mWire = M({ color: 0x141414, roughness: 0.8 });
    const mTown = M({ map: tex(done(THREE, wTownWins(53023), true)), roughness: 0.9, emissive: 0x000000 });
    const mTownLit = B({ map: tex(done(THREE, wTownWins(53024), true)), color: 0x6a6258 });
    const mFaceLit = B({ map: tex(done(THREE, wFaceWin(53302), true)), color: 0x8a7a66 });
    const mChedi = B({ color: 0xf0e0b8 });
    const mChediGold = B({ color: 0xffd070 });
    const mNight = B({ color: 0x0a0d16 });
    const mMart = B({ color: 0xf4f6f0 });
    const mMartIn = B({ color: 0xd8dcd0 });
    const mLine = B({ color: 0xd8c890 });
    /* the street and the town are painted darker than the inside (the scene's light is one for the whole chapter, and the
       inside's look is the one it is set for: a film set painted at half the brightness wanted, CLAUDE.md) */
    for (const m of [mFacade, mShopFace, mShutter, mPave, mAsphalt, mKerb, mKerbRW, mPole]) m.color.multiplyScalar(0.55);

    /* ---------------------------------------------- THE GEOMETRY'S HELPERS (episode 5 chapter 2's own, copied as they stand) */

    /* ---------------------------------------------- a wall's piece with its picture laid by the world's own metres on every
       face: `faces` 1 +z, 2 -z, 4 +x, 8 -x, 16 top, 32 bottom */
    function boxW(mat, cx, cy, cz, w, h, d, faces = 63) {
      const hw = w / 2, hh = h / 2, hd = d / 2, y0 = cy - hh, y1 = cy + hh;
      if (faces & 1) quad(mat, [cx - hw, y0, cz + hd], [cx + hw, y0, cz + hd], [cx + hw, y1, cz + hd], [cx - hw, y1, cz + hd], cx - hw, y0);
      if (faces & 2) quad(mat, [cx + hw, y0, cz - hd], [cx - hw, y0, cz - hd], [cx - hw, y1, cz - hd], [cx + hw, y1, cz - hd], -(cx + hw), y0);
      if (faces & 4) quad(mat, [cx + hw, y0, cz + hd], [cx + hw, y0, cz - hd], [cx + hw, y1, cz - hd], [cx + hw, y1, cz + hd], -(cz + hd), y0);
      if (faces & 8) quad(mat, [cx - hw, y0, cz - hd], [cx - hw, y0, cz + hd], [cx - hw, y1, cz + hd], [cx - hw, y1, cz - hd], cz - hd, y0);
      if (faces & 16) quad(mat, [cx - hw, y1, cz + hd], [cx + hw, y1, cz + hd], [cx + hw, y1, cz - hd], [cx - hw, y1, cz - hd], cx - hw, -(cz + hd));
      if (faces & 32) quad(mat, [cx - hw, y0, cz - hd], [cx + hw, y0, cz - hd], [cx + hw, y0, cz + hd], [cx - hw, y0, cz + hd], cx - hw, cz - hd);
    }
    /* A VERTICAL QUAD in the plane x = X (z0 to z1, y0 to y1) facing +x (f 1) or -x (f -1), or in the plane z = Z facing
       +z or -z; its picture in metres, or laid once whole (`once`); a CEILING quad facing down */
    function vquadX(mat, X, z0, z1, y0, y1, f, once = false) {
      const a = f > 0 ? [X, y0, z1] : [X, y0, z0], b = f > 0 ? [X, y0, z0] : [X, y0, z1], c = f > 0 ? [X, y1, z0] : [X, y1, z1], d = f > 0 ? [X, y1, z1] : [X, y1, z0];
      if (once) quadUV(mat, a, b, c, d); else quad(mat, a, b, c, d, f > 0 ? -z1 : z0, y0);
    }
    function vquadZ(mat, Z, x0, x1, y0, y1, f, once = false) {
      const a = f > 0 ? [x0, y0, Z] : [x1, y0, Z], b = f > 0 ? [x1, y0, Z] : [x0, y0, Z], c = f > 0 ? [x1, y1, Z] : [x0, y1, Z], d = f > 0 ? [x0, y1, Z] : [x1, y1, Z];
      if (once) quadUV(mat, a, b, c, d); else quad(mat, a, b, c, d, f > 0 ? x0 : -x1, y0);
    }
    const ceilQ = (mat, x0, z0, x1, z1, y) => quad(mat, [x0, y, z1], [x0, y, z0], [x1, y, z0], [x1, y, z1], z0, x0);
    /* a quad whose picture is laid on it once, whole (a sign, a face): UVs 0..1 */
    function quadUV(mat, a, b, c, d) {
      const Bt = batchOf(mat); let nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1, P = [a, b, c, a, c, d], U = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx / nl, ny / nl, nz / nl); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* a quad turned to face up (or down): a roof's top or its underside, whichever way its corners were given */
    function orientQ(mat, a, b, c, d, up) {
      const ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]);
      if ((ny > 0) === up) quad(mat, a, b, c, d); else quad(mat, a, d, c, b);
    }
    /* A BOX WITH ITS EDGES ROUNDED (a cabinet, a fridge, a door: R13's bevel, never a sharp block): a rounded rectangle
       extruded and bevelled by `r`; its pictures in metres; turned ry about y */
    const _rm = new THREE.Matrix4(), _rq = new THREE.Quaternion(), _rv = new THREE.Vector3(), _rs = new THREE.Vector3(1, 1, 1), _ry = new THREE.Vector3(0, 1, 0);
    function rbox(mat, cx, cy, cz, w, h, d, r = 0.01, ry = 0) {
      r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4);
      const sh = new THREE.Shape(), x0 = -w / 2 + r, x1 = w / 2 - r, y0 = -h / 2 + r, y1 = h / 2 - r;
      sh.moveTo(x0, y0); sh.lineTo(x1, y0); sh.lineTo(x1, y1); sh.lineTo(x0, y1); sh.lineTo(x0, y0);
      const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(1e-4, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 2 });
      g.translate(0, 0, -(d - 2 * r) / 2);
      g.computeVertexNormals();
      _rq.setFromAxisAngle(_ry, ry); _rm.compose(_rv.set(cx, cy, cz), _rq, _rs);
      geo(mat, g, _rm);
    }
    /* A TURNED PIECE (a lamp's shade, a stool, a candlestick, a column): a profile [[radius, y], ...] spun about y, its
       picture wrapped once round it; `inside` turns its faces in (a shade's inside) */
    function lathe(mat, prof, x, y, z, n = 24, inside = false, s = 1) {
      const pts = (inside ? prof.slice().reverse() : prof).map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr * s), yy * s));
      const g = new THREE.LatheGeometry(pts, n);
      _rm.makeTranslation(x, y, z); geo(mat, g, _rm);
    }
    /* (R50) a turned piece laid on its side: its axis along x, its profile's y running toward `ax` (1: +x, -1: -x): a door's
       peephole stands out of the door's face, never up from it */
    const _rz = new THREE.Vector3(0, 0, 1);
    function latheX(mat, prof, x, y, z, ax, n = 24) {
      const pts = prof.map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr), yy));
      const g = new THREE.LatheGeometry(pts, n);
      _rq.setFromAxisAngle(_rz, ax > 0 ? -Math.PI / 2 : Math.PI / 2); _rm.compose(_rv.set(x, y, z), _rq, _rs); geo(mat, g, _rm);
    }
    /* A WALL along x (its middle at z = mid, `d` thick) or along z (at x = mid), from a0 to a1, y0 to y1, with openings
       [{ a0, a1, y0, y1 }] cut through it, each with its reveals; every piece solid where it stands on the floor he walks
       (v5.03). o: solid, sides (1 the +z / +x face, 2 the -z / -x face), mat2 (the second side's paint), reveals */
    function wallRun(mat, along, mid, d, a0, a1, y0, y1, opens = [], o = {}) {
      /* (R37: `caps: false` draws no piece's top or underside: a room's own face of a wall the corridor already builds (the
         same box) drew the underside over every door a second time, in the corridor's own plane) */
      const solid = o.solid !== false, sides = o.sides || 3, mat2 = o.mat2 || mat, reveals = o.reveals !== false, caps = o.caps !== false;
      const cuts = opens.slice().sort((p, q) => p.a0 - q.a0); let at = a0; const hd = d / 2;
      const piece = (a, b, ya, yb, sol) => { if (b - a < 0.005 || yb - ya < 0.005) return;
        const c = (a + b) / 2, h = yb - ya, yc = (ya + yb) / 2;
        if (along === 'x') {
          if (sides & 1) boxW(mat, c, yc, mid, b - a, h, d, 1); if (sides & 2) boxW(mat2, c, yc, mid, b - a, h, d, 2); if (caps) boxW(mat, c, yc, mid, b - a, h, d, 16 | 32);
          if (sol && solid) solidBox(b - a, Math.max(1.2, h), d, c, Math.max(0.6, yc), mid); }
        else {
          if (sides & 1) boxW(mat, mid, yc, c, d, h, b - a, 4); if (sides & 2) boxW(mat2, mid, yc, c, d, h, b - a, 8); if (caps) boxW(mat, mid, yc, c, d, h, b - a, 16 | 32);
          if (sol && solid) solidBox(d, Math.max(1.2, h), b - a, mid, Math.max(0.6, yc), c); } };
      const reveal = (a, ya, yb, f) => { if (!reveals || yb - ya < 0.005) return;
        if (along === 'x') vquadX(mat, a, mid - hd, mid + hd, ya, yb, f); else vquadZ(mat, a, mid - hd, mid + hd, ya, yb, f); };
      for (const op of cuts) {
        piece(at, op.a0, y0, y1, true); piece(op.a0, op.a1, y0, op.y0, op.y0 > 0.3); piece(op.a0, op.a1, op.y1, y1, false);
        const ya = Math.max(y0, op.y0), yb = Math.min(y1, op.y1); reveal(op.a0, ya, yb, 1); reveal(op.a1, ya, yb, -1);
        at = op.a1; }
      piece(at, a1, y0, y1, true);
      /* (R48, Chad, 12 Dec 2026: "Look at this gap": a run's two ends were never drawn, as every run ended in another wall; the
         bathroom's front wall ends in the room, and through its open end a slit 10 cm wide ran floor to ceiling at the
         corner, into the wall's inside. `ends` draws an end that stands free: 1 the a0 end, 2 the a1 end) */
      const ends = o.ends || 0;
      if (along === 'x') { if (ends & 1) vquadX(mat, a0, mid - hd, mid + hd, y0, y1, -1); if (ends & 2) vquadX(mat, a1, mid - hd, mid + hd, y0, y1, 1); }
      else { if (ends & 1) vquadZ(mat, a0, mid - hd, mid + hd, y0, y1, -1); if (ends & 2) vquadZ(mat, a1, mid - hd, mid + hd, y0, y1, 1); }
    }
    /* a flat card of painted light lying on a surface or standing in the air (never a light: v9.4); a glow round a bulb */
    const pools = [];
    function pool(x, y, z, w, h, color, opacity, o = {}) {
      const m = new THREE.MeshBasicMaterial({ map: o.map || poolTex, color, transparent: true, opacity, depthWrite: false, blending: o.add === false ? THREE.NormalBlending : THREE.AdditiveBlending, fog: o.fog !== false });
      if (ONEPASS) m.forceSinglePass = true; mats.push(m);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); owned.push(q.geometry);
      q.position.set(x, y, z);
      q.rotation.order = 'YXZ';
      if (o.ry != null) q.rotation.y = o.ry;
      q.rotation.x = o.rx != null ? o.rx : -Math.PI / 2;
      if (o.rz != null) q.rotation.z = o.rz;
      q.renderOrder = 2; (o.parent || sideOf(x)).add(q);
      const rec = { q, m, o0: opacity, look: o.look || null }; pools.push(rec); return rec;
    }
    function glow(x, y, z, s, color, opacity, look = null, parent = null) {
      const m = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
      mats.push(m); const sp = new THREE.Sprite(m); sp.position.set(x, y, z); sp.scale.set(s, s, 1); (parent || sideOf(x)).add(sp);
      const rec = { q: sp, m, o0: opacity, look }; pools.push(rec); return rec;
    }
    /* a mesh switched by a look (a lit tube, a lit window): shown and hidden with it */
    const looked = [];

    /* ---------------------------------------------- the groups, each place's own (the world's tick draws each only while the
       lens stands in it: worldTick) */
    const g3 = new THREE.Group(); g3.name = 'the third floor'; world.add(g3);
    const g5 = new THREE.Group(); g5.name = 'the fifth floor'; world.add(g5);
    const gL = new THREE.Group(); gL.name = 'the street and the lobby'; world.add(gL);
    const g2 = new THREE.Group(); g2.name = 'room 214'; world.add(g2);
    const sideOf = (x) => (x > 100 ? g2 : g3);
    const groupAt = (x, z) => (x > 100 ? g2 : z > 30 ? gL : z < -30 ? g5 : g3);
    const things = {};
    /* a model at a place, its collision a stand-in box from the floor (w along its own x, d along its own z) that stays
       whether the model has landed or not */
    function place(name, key, x, y, z, ry, o = {}) {
      const g = stand(key, x, y, z, ry, Object.assign({ parent: o.parent || groupAt(x, z) }, o));
      g.name = name; things[name] = g;
      if (o.solid) { const [w, d, h] = o.solid; things[name + 'Solid'] = solidBox(w, h || 1.2, d, x, (h || 1.2) / 2, z, ry); }
      return g;
    }

    /* ================================================================ A DOOR'S LEAF (teak veneer, its brass number at eye
       height, a lever handle, the peephole), built in its pivot's frame: the hinge at the origin, the leaf running along +z,
       its corridor face toward -x (`side` 1, a door in the right-hand wall) or +x (-1, the left). Static leaves are merged
       with their floor; the doors the story opens are their own groups on pivots */
    const plateMats = new Map();
    function plateMat(no) { let m = plateMats.get(no); if (!m) { m = M({ map: tex(done(THREE, wPlate(String(no), 53100 + no), false)), roughness: 0.35, metalness: 0.7, emissive: 0x201608 }); plateMats.set(no, m); } return m; }
    /* (R20) THE CARD LOCK on a room door's corridor face, as a real hotel's is: a brushed plate round the lever's root, the
       reader's dark glass above the lever, the reader's small lamp over the glass (dim until a card is read: a door the story
       opens has a lamp of its own, `led`, turned green by WORLD.doorLed). Its measures, shared with WORLD.doorReader so a
       film holds a card to the glass drawn here: along the leaf `back` from its latch edge; the plate `ph` tall about `py`,
       `pw` wide, `pt` thick; the glass `gh` by `gw` about `gy`; the lamp at `ly` */
    const LOCK53 = { back: 0.08, py: 1.04, ph: 0.30, pw: 0.066, pt: 0.009, gy: 1.115, gh: 0.085, gw: 0.05, ly: 1.18, leafT: 0.045 };
    function leafAt(side, no, x, z, led) {
      const w = DOOR_W - 0.012, h = DOOR_H - 0.008, t = 0.045, fx = -side * (t / 2 + 0.001);
      rbox(mDoorWood, x, h / 2, z + w / 2, t, h, w, 0.006);
      /* (two shallow panels on each face, a darker line round each) */
      for (const s of [-1, 1]) {
        boxW(mFrame, x + s * (t / 2 + 0.0015), 1.55, z + w / 2, 0.003, 0.012, w - 0.22, s > 0 ? 4 : 8);
        boxW(mFrame, x + s * (t / 2 + 0.0015), 0.92, z + w / 2, 0.003, 0.012, w - 0.22, s > 0 ? 4 : 8);
      }
      /* the number, the peephole, the lever on the corridor side; the lever inside too */
      const pz = z + w / 2, px = x + fx - side * 0.002;
      if (no) { const pm = plateMat(no); if (side > 0) quadUV(pm, [px, 1.53, pz + 0.08], [px, 1.53, pz - 0.08], [px, 1.61, pz - 0.08], [px, 1.61, pz + 0.08]);
                 else quadUV(pm, [px, 1.53, pz - 0.08], [px, 1.53, pz + 0.08], [px, 1.61, pz + 0.08], [px, 1.61, pz - 0.08]); }
      /* (R50, Chad, 12 Dec 2026: "Why is the doorhole mounted like that for every room? It does not make sense": it was a brass
         cylinder standing UP out of the face, its round end to the ceiling, a peg. A real door viewer goes THROUGH the door:
         on the corridor face a low brass rim round a small dark lens, flush with the face; on the room face its eyepiece, a
         wider cap a centimetre proud with the lens in it; both on one line through the leaf at the same height) */
      { const fo = x - side * (t / 2), fi = x + side * (t / 2);
        latheX(mBrass, [[0.0135, 0], [0.0135, 0.0018], [0.0105, 0.0042], [0.0062, 0.0048]], fo, 1.42, pz, -side, 18);
        latheX(mReader, [[0.0062, 0.0047], [0.0001, 0.0049]], fo, 1.42, pz, -side, 18);
        latheX(mBrass, [[0.0165, 0], [0.0165, 0.007], [0.0135, 0.0105], [0.0075, 0.0112]], fi, 1.42, pz, side, 18);
        latheX(mReader, [[0.0075, 0.0111], [0.0001, 0.0114]], fi, 1.42, pz, side, 18); }
      for (const s of [-1, 1]) { const lx = x + s * (t / 2 + 0.03);
        bar(mBrass, [x + s * (t / 2), 1.0, z + w - 0.08], [lx, 1.0, z + w - 0.08], 0.009, 8);
        bar(mBrass, [lx, 1.0, z + w - 0.08], [lx, 1.0, z + w - 0.2], 0.009, 8); }
      { const L = LOCK53, fz = x - side * (t / 2), cz = z + w - L.back;
        rbox(mSteel, fz - side * L.pt / 2, L.py, cz, L.pt, L.ph, L.pw, 0.003);
        rbox(mReader, fz - side * (L.pt + 0.0006), L.gy, cz, 0.0012, L.gh, L.gw, 0.0005);
        rbox(led || mLedIdle, fz - side * (L.pt + 0.0008), L.ly, cz, 0.0016, 0.008, 0.008, 0.0007); }
    }
    /* the architrave round an opening on one face of a wall along z (at x `fx`, `f` the way that face looks: 1 +x, -1 -x) */
    function archZ(fx, f, z0, z1, h) {
      const t = 0.022, xx = fx + f * t / 2;
      boxW(mFrame, xx, h / 2, z0 - 0.035, t, h, 0.07, 63); boxW(mFrame, xx, h / 2, z1 + 0.035, t, h, 0.07, 63);
      boxW(mFrame, xx, h + 0.035, (z0 + z1) / 2, t, 0.07, z1 - z0 + 0.14, 63);
    }
    function archX(fz, f, x0, x1, h, mat = mFrame) {
      const t = 0.022, zz = fz + f * t / 2;
      boxW(mat, x0 - 0.035, h / 2, zz, 0.07, h, t, 63); boxW(mat, x1 + 0.035, h / 2, zz, 0.07, h, t, 63);
      boxW(mat, (x0 + x1) / 2, h + 0.035, zz, x1 - x0 + 0.14, 0.07, t, 63);
    }

    /* ================================================================ A FLOOR (the plan's 3 and 13: real hotels' floors are
       the same, so one kit for the third and the fifth): its corridor, its doors, its lift, its tubes. `P` the floor's
       origin; `no(i, side)` each door's number; `opens` the doors the story opens (their own pivots) */
    const FLOORS = {};
    function floorKit(F, P, G, opens) {
      const X = P.x, Z = P.z, H = COR.h, wd = COR.wall, zl = Z + COR.zl, ze = Z + COR.ze;
      const R = { F, P, G, tubes: [], doors: {}, lift: null };
      floor(mCorFloor, X + COR.x0, ze, X + COR.x1, zl, 0);
      ceilQ(mCeil, X + COR.x0, ze, X + COR.x1, zl, H);
      /* the side walls: a brown dado to 1.0, cream above; each room's door in its opening (odd numbers on the left, even on
         the right, from the lift down: x01 nearest it); a solid in every opening the story never opens */
      const ops = BAYS.map((b, i) => ({ a0: Z + doorZ(i) - DOOR_W / 2, a1: Z + doorZ(i) + DOOR_W / 2, y0: 0, y1: DOOR_H }));
      for (const side of [-1, 1]) {
        const mid = side < 0 ? X + COR.x0 - wd / 2 : X + COR.x1 + wd / 2, sides = side < 0 ? 1 : 2, face = side < 0 ? X + COR.x0 : X + COR.x1;
        wallRun(mCorDado, 'z', mid, wd, ze, zl, 0, 1.0, ops, { sides });
        wallRun(mCorWall, 'z', mid, wd, ze, zl, 1.0, H, ops, { sides, solid: false });
        /* the dado's rail and the skirting, between the doors. (R18, his phone picture: a dark bar straight across 304's open
           doorway at waist height. The doors' openings were walked in the order of the bays, from the lift DOWN the corridor,
           while this walk goes UP it from the far end: the first door's gap ran the rail from the far end to the door nearest
           the lift, and the end ran it back again, so the rail and the skirting crossed EVERY door, twice over most of the
           corridor, in the same place. wallRun sorts its openings; this walk now does too) */
        let at = ze;
        for (const op of ops.slice().sort((p, q) => p.a0 - q.a0).concat([{ a0: zl, a1: zl }])) {
          if (op.a0 - at > 0.05) { boxW(mFrame, face - side * 0.012, 1.0, (at + op.a0) / 2, 0.024, 0.035, op.a0 - at, side < 0 ? 4 | 16 : 8 | 16);
                                   boxW(mSkirt, face - side * 0.008, 0.05, (at + op.a0) / 2, 0.016, 0.1, op.a0 - at, side < 0 ? 4 | 16 : 8 | 16); }
          at = op.a1; }
        BAYS.forEach((b, i) => {
          const no = F * 100 + 2 * i + (side < 0 ? 1 : 2), zc = Z + doorZ(i), key = String(no);
          archZ(face, -side, zc - DOOR_W / 2, zc + DOOR_W / 2, DOOR_H);
          /* (R14, photographed on a phone: the wall's own thickness under every door had no floor, the sky's colour showing in
             a strip at its foot, 12 cm across under an open door (304's, looked down at from inside it) and 7 in front of a
             shut one: a threshold of the frame's wood laid across it, 4 mm proud of both floors (v19.3: never a plane with
             another) and a centimetre onto each) */
          { const xa = side > 0 ? X + COR.x1 - 0.01 : X + COR.x0 - wd - 0.01, xb = side > 0 ? X + COR.x1 + wd + 0.01 : X + COR.x0 + 0.01;
            boxW(mFrame, (xa + xb) / 2, 0.002, zc, xb - xa, 0.004, DOOR_W, 16); }
          /* the leaf recessed to the room's side of the wall; a door the story opens hangs on its own pivot */
          const lx = side > 0 ? X + COR.x1 + wd - 0.03 : X + COR.x0 - wd + 0.03;
          if (opens.includes(no)) {
            const piv = new THREE.Group(); piv.position.set(lx, 0, zc - DOOR_W / 2 + 0.006); G.add(piv);
            const sol = solidBox(wd, 2.2, DOOR_W, mid, 1.1, zc);
            /* (R14, the clip scan's "things he can walk into": the leaf open against the room's wall had no solid, so he
               walked through it into the corner behind it, the lens inside the door: its own solid once it stands open,
               along where it stands (95 degrees in from its hinge), taken away while it is not) */
            const pz = zc - DOOR_W / 2 + 0.006, leafSol = solidBox(DOOR_W - 0.01, 2.2, 0.1, lx + side * 0.442, -5, pz - 0.039);
            const led = M({ color: LED53.idle[0], roughness: 0.3, emissive: LED53.idle[1] });   // (R20: its own lamp)
            flush(G); leafAt(side, no, 0, 0, led); flush(piv);         // (what is batched so far is the floor's, never the door's)
            /* (R20) the reader's glass, where a card is held to it, with the door shut: leafAt's own numbers */
            const reader = new THREE.Vector3(lx - side * (LOCK53.leafT / 2 + LOCK53.pt + 0.0012), LOCK53.gy, pz + (DOOR_W - 0.012) - LOCK53.back);
            R.doors[key] = { piv, sol, leafSol, side, mid, zc, k: 0, led, ledOn: false, reader };
          } else { leafAt(side, no, lx, zc - DOOR_W / 2 + 0.006); solidBox(wd, 2.2, DOOR_W, mid, 1.1, zc); }
        });
      }
      /* THE FAR END (z ze): the fire stairs' door (grey-green steel, its push bar), the green sign over it */
      wallRun(mCorDado, 'x', ze - wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 0, 1.0, [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }], { sides: 1 });
      wallRun(mCorWall, 'x', ze - wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 1.0, H, [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }], { sides: 1, solid: false });
      rbox(mFireDoor, X, DOOR_H / 2, ze - 0.03, 0.89, DOOR_H - 0.01, 0.05, 0.006);
      bar(mSteel, [X - 0.36, 1.0, ze + 0.02], [X + 0.32, 1.0, ze + 0.02], 0.018, 10);
      for (const s of [-1, 1]) bar(mSteel, [X + s * 0.34, 1.0, ze + 0.02], [X + s * 0.34, 1.0, ze - 0.005], 0.012, 8);
      archX(ze, 1, X - 0.45, X + 0.45, DOOR_H, mSteelDark);
      solidBox(0.9, 2.2, wd, X, 1.1, ze - wd / 2);
      quadUV(mExit, [X - 0.22, 2.24, ze + 0.012], [X + 0.22, 2.24, ze + 0.012], [X + 0.22, 2.4, ze + 0.012], [X - 0.22, 2.4, ze + 0.012]);
      rbox(mWhite, X, 2.32, ze + 0.005, 0.47, 0.19, 0.012, 0.004);
      /* THE LIFT'S END (z zl): its opening in a brushed steel surround, the two doors that part from the middle, the floor's
         number over them, the call buttons on the right; the car behind */
      const LO = [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }];
      /* (its -z face the corridor's paint, its +z face the car's steel: wallRun draws face 1 (+z) in its first material) */
      wallRun(mSteel, 'x', zl + wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 0, 1.0, LO, { sides: 3, mat2: mCorDado });
      wallRun(mSteel, 'x', zl + wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 1.0, H, LO, { sides: 3, mat2: mCorWall, solid: false });
      archX(zl, -1, X - 0.45, X + 0.45, DOOR_H, mSteel);
      archX(zl + wd, 1, X - 0.45, X + 0.45, DOOR_H, mSteel);
      /* (R10: the number 3 mm off its dark bezel's face: it lay in the bezel's own plane) */
      quadUV(mLiftNum, [X + 0.16, 2.2, zl - 0.033], [X - 0.16, 2.2, zl - 0.033], [X - 0.16, 2.36, zl - 0.033], [X + 0.16, 2.36, zl - 0.033]);
      rbox(mSteelDark, X, 2.28, zl - 0.02, 0.38, 0.22, 0.02, 0.004);
      rbox(mSteel, X + 0.66, 1.12, zl - 0.012, 0.1, 0.22, 0.016, 0.003);
      const btn = B({ color: 0x504a40 });
      /* (v35.0: the same two, turned to whoever waits: they lay on their backs in the wall. A ring round each, and which way it calls) */
      for (const y of [1.06, 1.18]) { const face = (mat, prof, n) => { const g = new THREE.LatheGeometry(prof.map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr), yy)), n); _rq.setFromAxisAngle(_rv.set(1, 0, 0), -Math.PI / 2); _rm.compose(_rv.set(X + 0.66, y, zl - 0.0205), _rq, _rs); geo(mat, g, _rm); };
        face(btn, [[0.018, 0], [0.018, 0.003], [0.0, 0.004]], 24); face(mSteelDark, [[0.0225, 0], [0.0225, 0.004], [0.0185, 0.004], [0.0185, 0]], 24);
        const up = y > 1.1 ? 1 : -1, zz = zl - 0.0250, a = [X + 0.66 + up * 0.0085, y - up * 0.0055, zz], b = [X + 0.66 - up * 0.0085, y - up * 0.0055, zz], c = [X + 0.66, y + up * 0.0085, zz]; quadUV(mWhite, a, b, c, c); }
      /* the car: brushed steel all round, a dark stone floor, a handrail at the back, its panel and its own number, its
         ceiling's light and the little fan's grille */
      const cz0 = Z + CAR.z0, cz1 = Z + CAR.z1;
      floor(mSteelDark, X + CAR.x0, cz0, X + CAR.x1, cz1, 0.002);
      /* (R14: and the lift's doorway the same, the wall's thickness between the corridor's tiles and the car's floor: its
         doors' sill, brushed steel, 4 mm proud) */
      boxW(mSteel, X, 0.002, zl + wd / 2, 0.92, 0.004, wd + 0.02, 16);
      ceilQ(mSteel, X + CAR.x0, cz0, X + CAR.x1, cz1, CAR.h);
      vquadX(mSteel, X + CAR.x0, cz0, cz1, 0, CAR.h, 1); vquadX(mSteel, X + CAR.x1, cz0, cz1, 0, CAR.h, -1); vquadZ(mSteel, cz1, X + CAR.x0, X + CAR.x1, 0, CAR.h, -1);
      solidXZ(X + CAR.x0 - 0.1, cz0, X + CAR.x0, cz1); solidXZ(X + CAR.x1, cz0, X + CAR.x1 + 0.1, cz1); solidXZ(X + CAR.x0 - 0.1, cz1, X + CAR.x1 + 0.1, cz1 + 0.1);
      bar(mSteel, [X + CAR.x0 + 0.12, 0.92, cz1 - 0.05], [X + CAR.x1 - 0.12, 0.92, cz1 - 0.05], 0.016, 10);
      for (const s of [-1, 1]) bar(mSteel, [X + s * (CAR.x1 - 0.12), 0.92, cz1 - 0.05], [X + s * (CAR.x1 - 0.12), 0.92, cz1 - 0.002], 0.012, 8);
      rbox(mSteelDark, X + CAR.x1 - 0.008, 1.15, cz0 + 0.35, 0.012, 0.5, 0.16, 0.004);
      carPanel(X + CAR.x1 - 0.014, cz0 + 0.35, -1);
      /* (R10, "in the lift, the floor number display is clipped": at 2.12 to 2.24 m, 1 cm off the wall, its lower half lay
         behind the doorway frame's top bar (archX: 2.10 to 2.17 m, standing 2.2 cm off the wall); raised clear of it on a
         dark bezel of its own, 4 cm under the car's ceiling) */
      rbox(mSteelDark, X, 2.25, zl + wd + 0.01, 0.30, 0.15, 0.02, 0.004);
      quadUV(mLiftNum, [X - 0.12, 2.19, zl + wd + 0.023], [X + 0.12, 2.19, zl + wd + 0.023], [X + 0.12, 2.31, zl + wd + 0.023], [X - 0.12, 2.31, zl + wd + 0.023]);
      const carLight = B({ color: 0xfff6e8 }); boxW(carLight, X, CAR.h - 0.01, (cz0 + cz1) / 2, 0.9, 0.012, 0.9, 32); carLamp(X, CAR.h - 0.0175, (cz0 + cz1) / 2);
      /* the doors: two brushed leaves on their own groups, sliding into the wall's pocket (liftDoors) */
      flush(G);
      const doorsG = new THREE.Group(); G.add(doorsG);
      const lL = new THREE.Group(), lR = new THREE.Group(); doorsG.add(lL, lR);
      for (const [g, s] of [[lL, -1], [lR, 1]]) { rbox(mSteel, X + s * 0.225, DOOR_H / 2, zl + wd / 2, 0.45, DOOR_H - 0.01, 0.03, 0.004); flush(g); g.userData.s = s; }
      const lsol = solidBox(0.9, 2.2, 0.06, X, 1.1, zl + wd / 2);
      R.lift = { lL, lR, sol: lsol, k: -1, btn };
      /* THE WATER DISPENSER by the lift (white, its blue bottle upside down on top) */
      { const wx = X + COR.x0 + 0.2, wz = zl - 0.3;
        rbox(mPlastic, wx, 0.5, wz, 0.3, 1.0, 0.3, 0.02); rbox(mSteelDark, wx, 0.72, wz - 0.152, 0.16, 0.12, 0.01, 0.003);
        lathe(mBlueBottle, [[0.04, 0], [0.13, 0.06], [0.135, 0.3], [0.1, 0.38], [0.0, 0.4]], wx, 1.0, wz, 18);
        solidBox(0.34, 1.2, 0.34, wx, 0.6, wz); }
      /* THE TUBES down its middle, each its own light: the tube, its holder, the painted pools it throws on the floor and the
         walls (tubeK: the rushes put them out one after another toward him) */
      for (let i = 0; i < 8; i++) {
        const tz = zl - 1.4 - i * 2.4, mt = B({ color: 0xeef4ff });
        boxW(mWhite, X, H - 0.025, tz, 0.11, 0.03, 1.26, 1 | 2 | 4 | 8 | 32);
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.2, 10), mt); tube.rotation.x = Math.PI / 2; tube.position.set(X, H - 0.06, tz); G.add(tube); owned.push(tube.geometry);
        /* (R37: at 4 mm it lay in the plane of every door's sill (their tops at 4 mm) and the lift's: the coplanar scan's
           FIGHTS, 14 sills and the lift's; at 6 mm, as the rooms' patches) */
        const pf = pool(X, 0.006, tz, 2.2, 2.9, 0xdfe8ff, 0.2, { parent: G, map: rectTex });
        const pw1 = pool(X + COR.x0 + 0.006, 1.6, tz, 2.6, 1.8, 0xdfe8ff, 0.1, { parent: G, ry: Math.PI / 2, rx: 0, map: rectTex });
        const pw2 = pool(X + COR.x1 - 0.006, 1.6, tz, 2.6, 1.8, 0xdfe8ff, 0.1, { parent: G, ry: -Math.PI / 2, rx: 0, map: rectTex });
        const pc = pool(X, H - 0.004, tz, 1.4, 2.4, 0xf4f8ff, 0.16, { parent: G, rx: Math.PI / 2 });
        R.tubes.push({ mt, pools: [pf, pw1, pw2, pc], z: tz, k: 1 });
      }
      flush(G);
      FLOORS[F] = R;
      return R;
    }

    /* the doors the story opens: `k` 0 shut, 1 wide (95 degrees into the room); its solid gone once it is open */
    /* (R20) a door's card lamp: green as a card is read (`on`), else dim red; and where its reader's glass is (door shut) */
    function doorLed(F, no, on) {
      const R = FLOORS[F], D = R && R.doors[String(no)]; if (!D || !D.led || D.ledOn === !!on) return;
      D.ledOn = !!on; const c = on ? LED53.go : LED53.idle; D.led.color.setHex(c[0]); D.led.emissive.setHex(c[1]);
    }
    function doorReader(F, no) { const R = FLOORS[F], D = R && R.doors[String(no)]; return D ? D.reader.clone() : null; }
    function doorOpen(F, no, k) {
      const R = FLOORS[F], D = R && R.doors[String(no)]; if (!D) return;
      D.k = k; D.piv.rotation.y = D.side * k * 95 * DEG;
      D.sol.position.y = k > 0.08 ? -5 : 1.1;
      if (typeof reblock === 'function') reblock(D.sol, k > 0.08);
      if (D.leafSol) { D.leafSol.position.y = k > 0.95 ? 1.1 : -5; if (typeof reblock === 'function') reblock(D.leafSol, !(k > 0.95)); }
    }
    /* a lift's doors on a floor (3, 5, or 'L' the lobby): `k` 0 shut, 1 open, each leaf 0.44 m into the wall */
    function liftDoors(F, k) {
      const R = FLOORS[F]; if (!R || !R.lift) return;
      const L = R.lift; k = c01(k); if (Math.abs(k - L.k) < 1e-4) return; L.k = k;
      for (const g of [L.lL, L.lR]) g.position.x = g.userData.s * 0.44 * k;
      L.sol.position.y = k > 0.6 ? -5 : 1.1;
      if (typeof reblock === 'function') reblock(L.sol, k > 0.6);
    }
    /* the call button lit (pressed) on a floor */
    function liftCall(F, on) { const R = FLOORS[F]; if (R && R.lift) R.lift.btn.color.setHex(on ? 0xffc860 : 0x504a40); }
    /* a tube's light (0 out, 1 on), its pools with it */
    function tubeK(F, i, k) {
      const R = FLOORS[F], T = R && R.tubes[i]; if (!T) return;
      k = Math.max(0, Math.min(1.4, k)); if (Math.abs(k - T.k) < 1e-3) return; T.k = k;
      const v = 0.12 + 0.88 * Math.min(1, k); T.mt.color.setRGB(0.93 * v, 0.96 * v, 1.0 * v);
      for (const p of T.pools) { p.m.opacity = p.o0 * k; p.q.visible = k > 0.01; }
    }
    function tubesAll(F, k) { const R = FLOORS[F]; if (R) for (let i = 0; i < R.tubes.length; i++) tubeK(F, i, k); }

    /* ================================================================ A ROOM (304 his, 508 Desmond's, 214 the one they change
       to: the same twin room, as a hotel's rooms are), behind the right-hand door of bay `bi`, in the floor's frame `P`:
       the bathroom in the corner by the entry; two narrow beds with their heads to the far side wall, the lamp between them;
       the desk and the television along the near side; the window in the far wall with its curtains (a gap between them),
       the air conditioner above it. `o.lamp` its lamp lit; `o.look` the name its painted light answers to */
    const ROOMS = {};
    function roomKit(name, P, bi, G, o = {}) {
      const X = P.x, Z = P.z, H = COR.h, x0 = X + RIN.x0, x1 = X + RIN.x1, zt = Z + BAYS[bi][0] - 0.06, zb = Z + BAYS[bi][1] + 0.06;
      const R = { name, P, bi, x0, x1, zt, zb, curtains: [], look: o.look || name };
      floor(mRoomFloor, x0, zb, x1, zt, 0);
      ceilQ(mCeil, x0, zb, x1, zt, H);
      /* the walls' room faces (the corridor's wall holds its own solid; the rest are solid here): the door's wall with its
         opening, the far wall with the window's, the two side walls */
      const dz = Z + doorZ(bi);
      wallRun(mRoomWall, 'z', X + COR.x1 + COR.wall / 2, COR.wall, zb, zt, 0, H, [{ a0: dz - DOOR_W / 2, a1: dz + DOOR_W / 2, y0: 0, y1: DOOR_H }], { sides: 1, solid: false, reveals: false, caps: false });
      archZ(x0, 1, dz - DOOR_W / 2, dz + DOOR_W / 2, DOOR_H);
      const win = { a0: zb + 0.75, a1: zt - 0.75, y0: 0.85, y1: 2.2 };
      wallRun(mRoomWall, 'z', x1 + 0.06, 0.12, zb, zt, 0, H, [win], { sides: 2 });
      wallRun(mRoomWall, 'x', zt + 0.06, 0.12, x0, x1, 0, H, [], { sides: 2 });
      wallRun(mRoomWall, 'x', zb - 0.06, 0.12, x0, x1, 0, H, [], { sides: 1 });
      boxW(mSkirt, (x0 + x1) / 2, 0.04, zt - 0.006, x1 - x0, 0.08, 0.012, 2 | 16); boxW(mSkirt, (x0 + x1) / 2, 0.04, zb + 0.006, x1 - x0, 0.08, 0.012, 1 | 16);
      /* THE WINDOW: an aluminium frame, two panes, the sill; its glass; the curtains (lifted by curtainsAt), their rail */
      const wz0 = win.a0, wz1 = win.a1, wx = x1 - 0.02;
      vquadX(mGlass, wx, wz0, wz1, win.y0, win.y1, -1);
      for (const zz of [wz0 + 0.02, (wz0 + wz1) / 2, wz1 - 0.02]) boxW(mAlu, wx, (win.y0 + win.y1) / 2, zz, 0.05, win.y1 - win.y0, 0.04, 63);
      for (const yy of [win.y0 + 0.02, win.y1 - 0.02]) boxW(mAlu, wx, yy, (wz0 + wz1) / 2, 0.05, 0.04, wz1 - wz0, 63);
      boxW(mWhite, x1 - 0.08, win.y0 - 0.02, (wz0 + wz1) / 2, 0.16, 0.04, wz1 - wz0 + 0.2, 63);
      /* (R14, the first picture of play: the right-hand curtain's top went up into the air conditioner and the sill came out
         through both curtains, each hung 13 cm off the wall where the sill stands 16 cm out and the unit 32: the rail, the
         curtains and the sheer now hang in front of both, the unit 6 cm slimmer (a split unit's own depth)) */
      bar(mAlu, [x1 - 0.32, 2.36, wz0 - 0.35], [x1 - 0.32, 2.36, wz1 + 0.35], 0.012, 8);
      /* (and he stops in front of them, as at a real window: hung out there, the clip scan's "things he can walk into" had the
         right-hand curtain, reached between the bed and the desk) */
      solidXZ(x1 - 0.4, wz0 - 0.62, x1, wz1 + 0.62, 1.2);
      /* THE AIR CONDITIONER over the window's right-hand end (its face its grille), its rattle the room's own bed */
      rbox(mWhite, x1 - 0.13, 2.3, zt - 0.55, 0.24, 0.3, 0.8, 0.03);
      quadUV(mACFace, [x1 - 0.252, 2.17, zt - 0.2], [x1 - 0.252, 2.17, zt - 0.9], [x1 - 0.252, 2.43, zt - 0.9], [x1 - 0.252, 2.43, zt - 0.2]);
      /* THE BATHROOM in the corner by the entry (its door shut, white, a frame): two walls and their solid */
      const bx1 = x0 + 1.3, bz0 = zt - 1.6;   // (1.3 by 1.6: the way from the entry past the beds' feet stays a body wide, measured on the solids)
      wallRun(mRoomWall, 'z', bx1 + 0.05, 0.1, bz0, zt, 0, H, [], { sides: 1 });
      wallRun(mRoomWall, 'x', bz0 - 0.05, 0.1, x0, bx1 + 0.1, 0, H, [{ a0: x0 + 0.32, a1: x0 + 0.98, y0: 0, y1: 2.05 }], { sides: 2, ends: 2 });
      rbox(mWhite, x0 + 0.65, 1.025, bz0 - 0.03, 0.66, 2.04, 0.04, 0.006);
      bar(mSteel, [x0 + 0.92, 1.0, bz0 - 0.06], [x0 + 0.8, 1.0, bz0 - 0.06], 0.009, 8);
      archX(bz0 - 0.1, -1, x0 + 0.32, x0 + 0.98, 2.05);
      solidXZ(x0, bz0 - 0.1, bx1 + 0.1, zt);
      /* THE BEDS: two narrow ones, their heads to the far side wall (zb), a frame, the mattress made up in a white sheet, a
         red blanket folded at the foot, a pillow; the headboard on the wall */
      const beds = [[x0 + 1.85, x0 + 2.8], [x0 + 3.5, x0 + 4.45]];
      R.beds = [];
      /* (R10: the beds drawn in code are the STAND-INS of the bed made at Meshy his way (w53bed): in a group of their own,
         hidden the moment the model has landed in its place (v4.7: a model replaces its stand-in only once landed) */
      flush(G); const bedsG = new THREE.Group(); bedsG.name = 'the beds drawn in code (stand-ins)'; G.add(bedsG); R.bedsG = bedsG;
      for (const [bx0, bxx] of beds) {
        const cx = (bx0 + bxx) / 2, L = 1.95, cz = zb + L / 2 + 0.02;
        rbox(mBedFrame, cx, 0.2, cz, bxx - bx0, 0.28, L, 0.02);
        rbox(mSheet, cx, 0.42, cz + 0.01, bxx - bx0 - 0.03, 0.18, L - 0.04, 0.05);
        rbox(mBlanket, cx, 0.515, cz + L / 2 - 0.32, bxx - bx0 - 0.01, 0.035, 0.5, 0.015);
        rbox(mSheet, cx, 0.56, zb + 0.3, 0.62, 0.11, 0.36, 0.05);
        rbox(mBedFrame, cx, 0.9, zb + 0.025, bxx - bx0 + 0.06, 0.8, 0.05, 0.015);
        solidXZ(bx0, zb, bxx, zb + L + 0.04, 0.6);
        /* (the mattress's top: the bed made at Meshy's, 0.435 m along its length, measured by a height map; the code's was
           0.51) */
        R.beds.push({ cx, cz, top: have(WK.bed) ? 0.435 : 0.51, foot: zb + L + 0.02, w: bxx - bx0, L, zb });
      }
      flush(bedsG);
      /* (R10) the real bed in each place, the code's stand-ins hidden the moment it has landed (the solids stay the beds')
         (2.5 cm off the wall: at 1 cm its headboard's back stood in the wall's face and through the skirting, the clip scan's
         two pairs for each bed, build 15) */
      if (have(WK.bed)) R.beds.forEach((b, i) => place(name + 'Bed' + i, WK.bed, b.cx, 0, b.zb + 1.035, BED_RY, { parent: G,
        done: () => { R.bedsG.visible = false; } }));
      /* the bedside table between them, its lamp (a warm pool on the wall and the floor: its light the room's at night) */
      { const nx = (beds[0][1] + beds[1][0]) / 2;
        rbox(mBedFrame, nx, 0.28, zb + 0.24, 0.5, 0.56, 0.42, 0.015); solidXZ(nx - 0.25, zb, nx + 0.25, zb + 0.45, 0.6);
        lathe(mBrass, [[0.06, 0], [0.06, 0.02], [0.012, 0.03], [0.012, 0.3], [0.0, 0.3]], nx, 0.56, zb + 0.22, 14);
        { const sm = name === 'r508' ? mLampShade508 : mLampShade, sn = name === 'r508' ? 48 : 20;
          lathe(sm, [[0.15, 0], [0.1, 0.2], [0.0, 0.2]], nx, 0.78, zb + 0.22, sn);
          lathe(sm, [[0.149, 0.002], [0.099, 0.198]], nx, 0.78, zb + 0.22, sn, true); }
        R.lampAt = [nx, 0.9, zb + 0.22];
        pool(nx, 0.92, zb + 0.004, 1.9, 1.6, 0xffb060, 0.32, { parent: G, rx: 0, look: R.look + 'Lamp' });
        pool(nx, 0.006, zb + 0.6, 2.6, 2.0, 0xffb060, 0.22, { parent: G, look: R.look + 'Lamp' });
        glow(nx, 0.88, zb + 0.22, 0.5, 0xffc070, 0.5, R.look + 'Lamp', G); }
      /* the desk and its television along the near side wall (zt), clear of the bathroom; the chair pushed in */
      { const dx0 = bx1 + 0.35, dx1 = x1 - 0.55, dzz = zt - 0.27;
        rbox(mBedFrame, (dx0 + dx1) / 2, 0.735, dzz, dx1 - dx0, 0.04, 0.52, 0.01);
        for (const xx of [dx0 + 0.02, dx1 - 0.02]) rbox(mBedFrame, xx, 0.36, dzz, 0.04, 0.72, 0.5, 0.008);
        rbox(mBedFrame, dx1 - 0.35, 0.62, dzz, 0.6, 0.2, 0.48, 0.01);
        solidXZ(dx0, zt - 0.55, dx1, zt, 0.8);
        /* (R49, Chad, 12 Dec 2026: "The tv base is not connected to the tv screen": the screen stood 2.5 cm over its base with
           nothing between them. A flat set as a real one stands: its foot on the desk (0.755), a neck from the foot up into
           the back of the screen, the screen's thin case, its dark glass a millimetre and a half proud of the case's face with
           the room's light lying faintly across it) */
        { const tx = (dx0 + dx1) / 2 - 0.2, top = 0.755, zs = zt - 0.13, zf = zs - 0.02;
          rbox(mTVBlack, tx, top + 0.009, zt - 0.12, 0.26, 0.018, 0.16, 0.006);
          rbox(mTVBlack, tx, (top + 0.018 + 0.88) / 2, zt - 0.1, 0.06, 0.88 - top - 0.018, 0.03, 0.006);
          rbox(mTVBlack, tx, 1.06, zs, 0.74, 0.44, 0.04, 0.008);
          quadUV(mTVGlass, [tx + 0.355, 0.855, zf - 0.0015], [tx - 0.355, 0.855, zf - 0.0015], [tx - 0.355, 1.265, zf - 0.0015], [tx + 0.355, 1.265, zf - 0.0015]); }
        R.tvAt = [(dx0 + dx1) / 2 - 0.2, 1.06, zt - 0.15]; }
      /* the room's ceiling light (painted: its pool on the floor, the ceiling's own glow), lit where `o.light` */
      pool((x0 + x1) / 2, 0.006, (zb + zt) / 2, 4.0, 3.4, 0xfff0d8, 0.18, { parent: G, look: R.look + 'Light' });
      pool((x0 + x1) / 2, H - 0.006, (zb + zt) / 2, 1.6, 1.6, 0xfff6e8, 0.3, { parent: G, rx: Math.PI / 2, look: R.look + 'Light' });
      /* (R37: its top 1 mm under the ceiling: at the ceiling's own height its disc was in the ceiling's plane, the scan's pair) */
      lathe(mWhite, [[0.0, -0.001], [0.2, -0.001], [0.18, -0.06], [0.0, -0.08]], (x0 + x1) / 2, H, (zb + zt) / 2, 20);
      flush(G);
      /* THE CURTAINS (their own groups, so a film can lift them: curtainsAt): two brown panels drawn nearly closed, a
         hand's width open between them, a white sheer behind; each hangs from the rail and turns about it. `o.open`: drawn
         back to the window's sides, each bunched to half a metre (304, his own room: play begins looking at this window,
         the town's lights and the far chedi through it, the plan's 5) */
      const cw = (wz1 - wz0) / 2 + 0.3, pw = o.open ? 0.5 : cw - 0.06;
      for (const s of [-1, 1]) {
        const g = new THREE.Group(); g.position.set(x1 - 0.32, 2.34, s < 0 ? wz0 - 0.3 : wz1 + 0.3); G.add(g);
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(pw, 2.3, o.open ? 12 : 8, 1), mCurtain); owned.push(panel.geometry);
        const pa = panel.geometry.attributes.position;
        for (let i = 0; i < pa.count; i++) pa.setZ(i, o.open ? 0.04 * Math.sin(pa.getX(i) * 44) : 0.025 * Math.sin(pa.getX(i) * 22));      // its folds
        panel.geometry.computeVertexNormals();
        panel.rotation.y = Math.PI / 2; panel.position.set(0, -1.15, -s * pw / 2); g.add(panel);
        R.curtains.push({ g, s });
      }
      { const sh = new THREE.Mesh(new THREE.PlaneGeometry(wz1 - wz0 + 0.5, 2.25), mSheer); owned.push(sh.geometry);
        sh.rotation.y = -Math.PI / 2; sh.position.set(x1 - 0.19, 2.34 - 1.125, (wz0 + wz1) / 2); sh.visible = !!o.sheer; G.add(sh); R.sheer = sh; }
      ROOMS[name] = R;
      return R;
    }
    /* the curtains lifted: `k` 0 hanging, 1 blown out into the room (each turned about its rail), `t` a little flutter.
       (R37, Chad, 11 Dec 2026: "the curtains clip into the windows". The window is the room's +x wall (x1) and a curtain
       hangs down its rail; turned by +k about z its foot went toward +x, INTO the window, 0.6 m past the glass at k 1
       (the door film, ending C, ending D). Turned the other way, it blows out into the room, away from the glass) */
    function curtainsAt(name, k, t = 0) {
      const R = ROOMS[name]; if (!R) return;
      for (const C of R.curtains) { C.g.rotation.x = 0; C.g.rotation.z = -k * (0.55 + 0.08 * Math.sin(t * 9 + C.s)); C.g.rotation.y = C.s * k * 0.12; }
    }

    /* ================================================================ THE PICTURES (R10): the street's buildings and the town
       through the windows are photographs laid on their own faces (masters/v31.0/props/town), unlit, unseen until landed */
    const FACADE = new Map();
    function facadeMat(key, o = {}) {
      /* (o.fade: blended by the picture's own alpha, drawn without writing depth: the town whose sky fades into the
         chapter's; o.fog false: a picture standing for what is far beyond the fog's reach, whose own haze is in it) */
      const m = B({ color: 0xffffff, toneMapped: false, alphaTest: o.cut ? 0.5 : 0, transparent: !!o.fade, depthWrite: !o.fade, fog: o.fog !== false });
      m.color.multiplyScalar(o.k == null ? 0.78 : o.k);
      m.visible = false; m.userData.facade = o.k == null ? 0.78 : o.k;
      let F = FACADE.get(key);
      if (!F) { F = { mats: [], tx: null, after: [] }; FACADE.set(key, F);
        if (!have(key)) waiting.add(key);
        else { parsePend++;
          loadImageTexture(key, 'image/webp').then(tx => { parsePend--; if (!alive) return;
            if (!tx) { console.warn('e5c3 world: the street\'s picture ' + key + ' did not load: its face stays unseen'); return; }
            tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.needsUpdate = true; madeTex.push(tx); F.tx = tx;
            for (const q of F.mats) { q.map = tx; q.visible = true; q.needsUpdate = true; }
            for (const fn of F.after) fn(tx); F.after.length = 0; }).catch(() => { parsePend = Math.max(0, parsePend - 1); }); } }
      F.mats.push(m); if (F.tx) { m.map = F.tx; m.visible = true; }
      return m;
    }
    /* something else seen only once a picture has landed (the sky's cap with its band): told then, or at once if it has */
    function facadeAfter(key, fn) { const F = FACADE.get(key); if (!F) return; if (F.tx) fn(F.tx); else F.after.push(fn); }
    /* a picture standing in the plane z = Z (x0..x1, y0..y1), facing +z (f 1) or -z (f -1), its top row at y1 (an image
       bitmap: v 0 its top), read the right way round from the side it faces, or mirrored */
    function photoZ(mat, Z, x0, x1, y0, y1, f, mirror = false, parent = gL) {
      const g = new THREE.BufferGeometry(); owned.push(g);
      const L = f > 0 ? x0 : x1, Rr = f > 0 ? x1 : x0, uL = mirror ? 1 : 0, uR = mirror ? 0 : 1;
      g.setAttribute('position', new THREE.Float32BufferAttribute([L, y0, Z, Rr, y0, Z, Rr, y1, Z, L, y1, Z], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([uL, 1, uR, 1, uR, 0, uL, 0], 2));
      g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, f, 0, 0, f, 0, 0, f, 0, 0, f], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      const q = new THREE.Mesh(g, mat); q.name = 'the street: a building\'s face'; parent.add(q); return q;
    }
    /* the same in the plane x = X (z0..z1), facing +x (f 1) or -x (f -1) */
    /* (R13: a mirrored picture turns its UVs, as photoZ's does, never its corners: turning the corners turned the face
       away, and the three mirrored rows across the lane from the rooms' windows had been drawn facing away from them,
       unseen, the town photograph showing through where they stood) */
    function photoX(mat, Xp, z0, z1, y0, y1, f, parent, mirror = false) {
      const g = new THREE.BufferGeometry(); owned.push(g);
      const L = f > 0 ? z1 : z0, Rr = f > 0 ? z0 : z1, uL = mirror ? 1 : 0, uR = mirror ? 0 : 1;
      g.setAttribute('position', new THREE.Float32BufferAttribute([Xp, y0, L, Xp, y0, Rr, Xp, y1, Rr, Xp, y1, L], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([uL, 1, uR, 1, uR, 0, uL, 0], 2));
      g.setAttribute('normal', new THREE.Float32BufferAttribute([f, 0, 0, f, 0, 0, f, 0, 0, f, 0, 0], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      const q = new THREE.Mesh(g, mat); q.name = 'the town through the window'; parent.add(q); return q;
    }

    /* the pictures' measures (pixels: their aspect sets each building's height for its width) and where each roof is
       (the share of the picture above the roofline, the sky made see-through there) */
    /* (R11, Chad: "You also need to improve the sky box"): THE CHAPTER'S SKY is a photograph of the night over the town
       (w53fsky: the clouds' undersides lit orange by the town, brightest at the horizon, deep blue-black overhead with
       faint stars), laid on a dome round the lens (worldTick sets it where the lens is, so it is infinitely far): the
       picture twice round (the second mirrored, so its two joins meet themselves), from 6 degrees under the horizon to 72
       over it, a cap of its top row's own colour above. Drawn just after the engine's gradient dome and before everything
       else (no depth: the world stands in front of it). The DAWN look keeps the engine's own morning gradient (worldLook) */
    const skyG = new THREE.Group(); skyG.name = 'the night sky (R11)'; world.add(skyG);
    /* (its band is wound so its faces look in at the lens, so it is drawn front-sided: build 15 drew it back-sided, culled
       from inside, and no picture showed it; the picture since recoloured to the town's own light (make.py), and drawn at
       the town's own share, TOWN_K, so the two skies meet where the town's fades into it) */
    const TOWN_K = 0.9;
    { const mSky = facadeMat('w53fsky', { k: TOWN_K }); mSky.side = THREE.FrontSide; mSky.depthWrite = false; mSky.depthTest = false; mSky.fog = false;
      const R = 130, NA = 96, NE = 18, e0 = -6 * Math.PI / 180, e1 = 72 * Math.PI / 180, pos = [], uv = [], idx = [];
      for (let j = 0; j <= NE; j++) { const e = e0 + (e1 - e0) * j / NE;
        for (let i = 0; i <= NA; i++) { const a = 2 * Math.PI * i / NA;
          pos.push(R * Math.cos(e) * Math.sin(a), R * Math.sin(e), R * Math.cos(e) * Math.cos(a));
          uv.push(a <= Math.PI ? a / Math.PI : 2 - a / Math.PI, (e1 - e) / (e1 - e0)); } }
      for (let j = 0; j < NE; j++) for (let i = 0; i < NA; i++) { const q = j * (NA + 1) + i; idx.push(q, q + NA + 1, q + 1, q + 1, q + NA + 1, q + NA + 2); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const band = new THREE.Mesh(g, mSky); band.name = 'the night sky'; band.renderOrder = -999; band.frustumCulled = false; skyG.add(band);
      /* the cap: the picture's top row's own colour (7, 10, 18), as the band is drawn (unlit, by the same share) */
      const cg = new THREE.SphereGeometry(R, 48, 8, 0, Math.PI * 2, 0, Math.PI / 2 - e1 + 0.004); owned.push(cg);
      const cm = B({ color: new THREE.Color().setRGB(7 / 255, 10 / 255, 18 / 255, THREE.SRGBColorSpace).multiplyScalar(TOWN_K), side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false });
      cm.visible = false; facadeAfter('w53fsky', () => { cm.visible = true; });   // (seen with the band, once its picture has landed: a flat colour, never the picture)
      const cap = new THREE.Mesh(cg, cm); cap.renderOrder = -999; cap.frustumCulled = false; skyG.add(cap); }
    const PIC = { w53frow3a: [2080, 1588, 0.090], w53frow3b: [2080, 1585, 0.092], w53frow2a: [2048, 1106, 0.028], w53frow2b: [2048, 1108, 0.034], w53fmart: [2016, 1527, 0.046] };
    const mFacades = {};
    for (const k of Object.keys(PIC)) mFacades[k] = facadeMat(k, { cut: true, k: 0.66 });
    const mBack = B({ color: 0x18171a });                             // a building's own dark volume behind its face
    /* (R13) a row's flat roof seen from the rooms above: an old concrete screed at night, rain-stained and mossy, a crack or
       two; unlit as the pictures are, at the light the town's glow leaves on it */
    function wRoofTop(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed);
      x.fillStyle = '#4a4741'; x.fillRect(0, 0, 512, 512); wSpots(x, 512, 512, r, 120, 0.09, 30, 140); wSpots(x, 512, 512, r, 260, 0.05, 4, 18);
      for (let i = 0; i < 4000; i++) { const v = 40 + r() * 50; x.fillStyle = `rgba(${v},${v - 2},${v - 5},${0.12 + r() * 0.2})`; x.fillRect(r() * 512, r() * 512, 1 + r(), 1 + r()); }
      for (let i = 0; i < 14; i++) { const cx0 = r() * 512, cy0 = r() * 512, q = 20 + r() * 60, g = x.createRadialGradient(cx0, cy0, 0, cx0, cy0, q);
        g.addColorStop(0, `rgba(${r() < 0.5 ? '24,30,20' : '20,18,16'},${0.25 + r() * 0.25})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx0 - q, cy0 - q, q * 2, q * 2); }
      for (let k = 0; k < 3; k++) { let px = r() * 512, py = r() * 512; const a0 = r() * Math.PI; x.strokeStyle = 'rgba(18,17,15,0.45)'; x.lineWidth = 1.1; x.beginPath(); x.moveTo(px, py);
        for (let i = 0; i < 30; i++) { const a = a0 + (r() - 0.5) * 0.8; px += Math.cos(a) * 8; py += Math.sin(a) * 8; x.lineTo(px, py); } x.stroke(); }
      return c;
    }
    const mRoofTop = B({ map: wPic(wRoofTop(53041), 4.0, 4.0), toneMapped: false, color: 0xd8c0a8 });
    /* (R13) the side of a taller row standing over a lower one, seen from the rooms: its bare rendered party wall at night,
       rain-streaked from its top, at the light the photographs have (unlit, as they are): the pale lit render the street's
       rows wear had read as a plain box beside the photographs */
    /* (warmed to the sodium light the photographs carry: drawn grey beside them, the walls had stood out pale, measured as
       bright as the photographed walls round them but without their warmth) */
    /* (R64, the desktop pass, 13 Dec 2026: seen whole through his window on a desktop, beside the palm, that wall read as a
       plain beige block: measured, its paint varied by 3 levels in 255 where the photographed rows beside it vary by 24 and
       the iron roofs by 7. A real party wall over a lower roof at night: the rain's long black streaks from its top, the
       damp's broad dark patches, the coping's drip shadow along its top, a patch or two where the render has fallen off
       the brick, specks; the same paint, the same light) */
    function wPartyWall(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed);
      x.fillStyle = '#7e776b'; x.fillRect(0, 0, 512, 512); wSpots(x, 512, 512, r, 300, 0.05, 8, 40);
      const blot = (cx0, cy0, q, col) => { for (const ox of [-512, 0, 512]) { const g = x.createRadialGradient(cx0 + ox, cy0, 0, cx0 + ox, cy0, q);
        g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx0 + ox - q, cy0 - q, q * 2, q * 2); } };
      for (let i = 0; i < 16; i++) blot(r() * 512, 110 + r() * 390, 30 + r() * 70, r() < 0.4 ? `rgba(26,30,20,${0.28 + r() * 0.2})` : `rgba(30,26,20,${0.25 + r() * 0.22})`);
      for (let k = 0; k < 3; k++) { const bx = r() * 440, by = 140 + r() * 300, bw = 26 + r() * 40, bh = 18 + r() * 30;
        for (const ox of [-512, 0, 512]) { x.fillStyle = 'rgba(92,58,42,0.85)'; x.fillRect(bx + ox, by, bw, bh);
          x.strokeStyle = 'rgba(60,52,44,0.9)'; x.lineWidth = 1;
          for (let yy = by + 5; yy < by + bh; yy += 6) { x.beginPath(); x.moveTo(bx + ox, yy); x.lineTo(bx + ox + bw, yy); x.stroke(); }
          for (let yy = by, j = 0; yy < by + bh; yy += 6, j++) for (let xx = bx + (j % 2) * 7; xx < bx + bw; xx += 14) { x.beginPath(); x.moveTo(xx + ox, yy); x.lineTo(xx + ox, Math.min(yy + 6, by + bh)); x.stroke(); } } }
      for (let i = 0; i < 80; i++) { const sx = r() * 512, w = 2 + r() * 10, L = 80 + r() * 420, a = 0.12 + r() * 0.24;
        const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(28,25,20,${a})`); g.addColorStop(1, 'rgba(28,25,20,0)');
        x.fillStyle = g; for (const ox of [-512, 0, 512]) x.fillRect(sx + ox, 0, w, L); }
      const g1 = x.createLinearGradient(0, 0, 0, 40); g1.addColorStop(0, 'rgba(18,16,13,0.7)'); g1.addColorStop(1, 'rgba(18,16,13,0)'); x.fillStyle = g1; x.fillRect(0, 0, 512, 40);
      for (let i = 0; i < 5200; i++) { const v = 60 + r() * 70; x.fillStyle = `rgba(${v},${v - 4},${v - 10},${0.10 + r() * 0.18})`; x.fillRect(r() * 512, r() * 512, 1 + r(), 1 + r()); }
      return c;
    }
    const mPartyWall = B({ map: wPic(wPartyWall(53042), 4.0, 3.0), toneMapped: false, color: 0xd8b898 });
    /* (R13) a two-storey row's own roof: its photograph ends in a tiled eave, so its roof is pitched, old corrugated iron
       gone to rust in broad patches and grey zinc where it has not, the sheets' laps across it, rust running down from each;
       unlit as the photographs are */
    function wTinRoof(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed);
      x.fillStyle = '#4b3d33'; x.fillRect(0, 0, 512, 512); wSpots(x, 512, 512, r, 80, 0.09, 30, 120);
      const blot = (cx0, cy0, q, col) => { for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { const g = x.createRadialGradient(cx0 + ox, cy0 + oy, 0, cx0 + ox, cy0 + oy, q);
        g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx0 + ox - q, cy0 + oy - q, q * 2, q * 2); } };
      for (let i = 0; i < 26; i++) { const rust = r() < 0.62; blot(r() * 512, r() * 512, 30 + r() * 90, rust ? `rgba(118,64,38,${0.3 + r() * 0.3})` : `rgba(92,92,88,${0.25 + r() * 0.3})`); }
      for (let u = 0; u < 512; u += 16) { x.fillStyle = 'rgba(255,240,220,0.05)'; x.fillRect(u, 0, 5, 512); x.fillStyle = 'rgba(0,0,0,0.07)'; x.fillRect(u + 8, 0, 5, 512); }
      for (let v = 0; v < 512; v += 128) { x.fillStyle = 'rgba(20,14,10,0.32)'; x.fillRect(0, v, 512, 2);
        for (let i = 0; i < 14; i++) { const sx = r() * 512, w = 3 + r() * 10, L = 20 + r() * 90, g = x.createLinearGradient(0, v + 2, 0, v + 2 + L);
          g.addColorStop(0, `rgba(96,48,26,${0.18 + r() * 0.2})`); g.addColorStop(1, 'rgba(96,48,26,0)'); x.fillStyle = g; x.fillRect(sx, v + 2, w, L); } }
      return c;
    }
    const mTinRoof = B({ map: wPic(wTinRoof(53043), 4.0, 4.0), toneMapped: false });

    /* ================================================================ THE TOWN THROUGH A ROOM'S WINDOW (floor `fy` metres
       under the room's floor): low roofs and a few taller blocks with their lit windows, a dark ground, and far off on its
       hill the floodlit chedi of tomorrow's temple (the plan's 5: "far off, a floodlit chedi") */
    /* (R13) a tree at night: its own colours taken down to what the lamps and the town's glow would show of it (Chad's palm
       and the mango had stood pale, a cyan-green crown against the night sky) */
    /* (R16, 11 Dec 2026: "for the city view outside the window, can you add some misty effect or cloud in the sky and misty
       effect between the buildings so it does not look like a flat card at the back? It looks too flat, find ways to make it
       more 3d perspective"). THE NIGHT'S HAZE AND ITS CLOUDS, made here: a sheet of low haze, soft drifts thickest at its
       foot and gone at its top, its two ends meeting so it wraps round; and a sheet of broken cloud, its banks lit from
       under by the town (their feet the brighter). White, each coloured by its material; one drawing of each, shared by
       every layer and every window (a clone shares its picture: one upload) */
    let hazeC = null, cloudC = null;
    /* (R23, his words: "Why does the mist have such clear edges", his picture ringing the clouds over the town. R16 drew the
       haze as 420 flat ellipses, each with a falling edge only a few pixels tall, and the clouds as round lumps stacked into
       banks: stacked edges make outlines, scalloped tops on the clouds, streaks in the haze, and no real mist or cloud has
       one. Both are now ONE FIELD OF SOFT NOISE (value noise in four octaves, wider than tall, tiling round the sheet, its
       lattice seeded), its density eased in and out so nowhere is there a line, laid under each sheet's own vertical shape)
       `per`: lattice cells across and up for each octave, and its weight; `lo`..`hi` the noise read as nothing..full;
       `top` alpha at full; `shape(v)` the sheet's vertical shape, v 0 at the picture's top; `lit(v)` its brightness */
    const SHEAR = [0.0, 0.55, -0.45, 0.35];
    function wNoiseSheet(seed, W, H, per, lo, hi, top, shape, lit) {
      const [c, x] = wCanvas(W, H), r = rng(seed), im = x.createImageData(W, H), D = im.data;
      const lat = per.map(([gx, gy]) => { const A = new Float32Array(gx * (gy + 1)); for (let i = 0; i < A.length; i++) A[i] = r(); return A; });
      const wsum = per.reduce((t, q) => t + q[2], 0), sm = (t) => t * t * (3 - 2 * t);
      for (let j = 0; j < H; j++) {
        const v = (j + 0.5) / H, sh = shape(v), L = Math.round(255 * lit(v));
        for (let i = 0; i < W; i++) {
          const o = (j * W + i) * 4; D[o] = D[o + 1] = D[o + 2] = L;
          if (sh <= 0) { D[o + 3] = 0; continue; }
          const u = (i + 0.5) / W; let n = 0;
          for (let k = 0; k < per.length; k++) {
            /* (each octave's lattice sheared at its own slant, so no octave's cells line up with another's or with the picture's
               sides: value noise on a square lattice shows square patches, the preview of this recipe had them; a shear by the
               row keeps the sheet tiling round) */
            const gx = per[k][0], gy = per[k][1], A = lat[k], Y = v * gy, X = u * gx + SHEAR[k % 4] * Y + gx * 8, x0 = Math.floor(X), y0 = Math.floor(Y);
            const fx = sm(X - x0), fy = sm(Y - y0), xa = x0 % gx, xb = (x0 + 1) % gx, r0 = y0 * gx, r1 = (y0 + 1) * gx;
            const a = A[r0 + xa] + (A[r0 + xb] - A[r0 + xa]) * fx, b = A[r1 + xa] + (A[r1 + xb] - A[r1 + xa]) * fx;
            n += per[k][2] * (a + (b - a) * fy);
          }
          const d = Math.max(0, Math.min(1, (n / wsum - lo) / (hi - lo)));
          D[o + 3] = Math.round(255 * top * sm(d) * sh);
        }
      }
      x.putImageData(im, 0, 0);
      return c;
    }
    const sm01 = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    function wHaze() {
      if (hazeC) return hazeC;
      /* (the haze thickest from three fifths to four fifths of the way down, gone at its top and its foot, as R16 placed it:
         each sheet's thick part between the ridge of the roofs across the lane and the hills' feet) */
      return (hazeC = wNoiseSheet(53161, 1024, 256, [[4, 2, 0.5], [8, 4, 0.27], [16, 8, 0.15], [32, 16, 0.08]], 0.30, 0.78, 0.92,
        (v) => sm01(v / 0.62) * 0.55 + sm01((v - 0.35) / 0.3) * 0.45 - sm01((v - 0.8) / 0.2), () => 1));
    }
    function wCloud() {
      if (cloudC) return cloudC;
      /* (gone toward its top and its foot; a little brighter low, lit from under by the town) */
      return (cloudC = wNoiseSheet(53162, 1024, 256, [[5, 3, 0.5], [10, 6, 0.27], [20, 12, 0.15], [40, 24, 0.08]], 0.40, 0.74, 0.62,
        (v) => sm01(v / 0.28) * sm01((1 - v) / 0.25), (v) => 0.72 + 0.28 * v));
    }
    /* a sheet on a curve `R` round the point (cx, cz), over `span` radians about `phi`, from y0 to y1, its picture `rep`
       times round; drawn in its own order, never writing depth, beyond the fog (its own haze is its colour); `drift` the
       picture's slow slide along it, metres a second at its own distance (mistAt) */
    const HAZE = [];
    /* (R20, his words: "The misty smoke in the horizon of the city, make it move and slight swirl around so it looks more
       dynamic. Clouds can also move too.") EACH SHEET'S PICTURE READ TWICE THROUGH A SLOW WARP: two readings of it, each
       through its own wave of the picture's place that turns on the clock (its curl along the sheet and its rise and fall
       up it), the second sliding against the first, the two blended by a weight that wanders along the sheet and in
       time: the mist curls, thickens and thins as it slides, never one picture sliding whole. Three's own map chunk
       otherwise (no video decode here). The clock a sheet is given is mistAt's. (R23: the two readings are BLENDED, a little
       thickened; build 20 to 22 took the denser of the two where they met, and a max leaves a crease, an edge, wherever two
       smooth fields cross) */
    const SWIRL53 = [
      '#ifdef USE_MAP',
      '  vec2 s0 = vMapUv;',
      '  vec2 w1 = vec2(0.030 * sin(s0.y * 7.0 + s0.x * 11.0 + uT * 0.31), 0.085 * sin(s0.x * 13.0 - uT * 0.23 + s0.y * 3.0));',
      '  vec2 w2 = vec2(0.026 * cos(s0.y * 9.0 - s0.x * 7.0 - uT * 0.27), 0.070 * cos(s0.x * 10.0 + uT * 0.19 - s0.y * 2.0));',
      '  vec4 ta = texture2D(map, s0 + uAmp * w1);',
      '  vec4 tb = texture2D(map, s0 + vec2(0.413 - uDir * uT * 0.004, 0.0) + uAmp * w2);',
      '  float mx = 0.5 + 0.38 * sin(uT * 0.11 + s0.x * 4.0);',
      '  vec4 sampledDiffuseColor = mix(ta, tb, mx);',
      '  sampledDiffuseColor.a = min(1.0, sampledDiffuseColor.a * 1.18);',
      '  diffuseColor *= sampledDiffuseColor;',
      '#endif'].join('\n');
    function hazeSheet(G, name, canvas, cx, cz, R, phi, span, y0, y1, rep, color, opacity, order, drift) {
      const NA = 96, pos = [], uv = [], idx = [];
      for (let i = 0; i <= NA; i++) { const u = i / NA, ph = phi + (u - 0.5) * span, px = cx + R * Math.cos(ph), pz = cz + R * Math.sin(ph);
        pos.push(px, y0, pz, px, y1, pz); uv.push(u * rep, 0, u * rep, 1); }
      for (let i = 0; i < NA; i++) { const q = i * 2; idx.push(q, q + 2, q + 3, q, q + 3, q + 1); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const t = tex(done(THREE, canvas, true)); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true;
      const m = new THREE.MeshBasicMaterial({ map: t, color, transparent: true, opacity, depthWrite: false, fog: false, side: THREE.DoubleSide, toneMapped: false });
      m.forceSinglePass = true; mats.push(m);
      const U = { uT: { value: 0 }, uDir: { value: drift < 0 ? -1 : 1 }, uAmp: { value: canvas === cloudC ? 0.7 : 1.0 } };
      m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U);
        sh.fragmentShader = 'uniform float uT;\nuniform float uDir;\nuniform float uAmp;\n' + sh.fragmentShader.replace('#include <map_fragment>', SWIRL53); };
      m.customProgramCacheKey = () => 'e5c3 haze swirl';
      const q = new THREE.Mesh(g, m); q.name = name; q.renderOrder = order; G.add(q);
      HAZE.push({ t, k: drift / (R * span / rep), q, m, U, c0: m.color.clone(), o0: opacity, cloud: canvas === cloudC });
      return q;
    }
    /* (at DAWN the night's clouds go with the night's sky, and the haze is the morning's: paler and cooler, thinner) */
    const HAZE_DAWN = new THREE.Color(0.72, 0.74, 0.78);
    function hazeLook(name) { const dawn = name === 'DAWN';
      for (const h of HAZE) { if (h.cloud) { h.q.visible = !dawn; continue; } h.m.color.copy(dawn ? HAZE_DAWN : h.c0); h.m.opacity = h.o0 * (dawn ? 0.6 : 1); } }
    /* the haze and the clouds slide on the clock they are given (play's wall clock; a film's own), and curl (SWIRL53) on it:
       a smooth function of the clock, so a seek lands on the same mist (v6.4) */
    function mistAt(sec) { const u = sec % 10000; for (const h of HAZE) { h.t.offset.x = (sec * h.k) % 1; h.U.uT.value = u; } }
    /* ================================================================ 508 GONE BACK UP TO (R53, Chad, 12 Dec 2026: "the room looks
       so lame when you went back up to it. I thought i said to make it feel creepy and scary?"). Two things of its own, both
       hidden until a film asks (endings C and D), both functions of the film's clock:
       ITS TELEVISION, ON BY ITSELF: static over its dark glass (four frames of grey noise with the old set's rolling bands,
       read at 24 a second), 1.5 mm proud of the glass, unlit (it is the light); tv508(k, t) shows it at k (0 hides it).
       ITS DARK: the thing's smoke lying low over the floor, from the window to the beds, curling (the town's mist's own soft
       noise and its slow swirl, SWIRL53): a sheet of black a few centimetres up that darkens what the lamp or the static
       lights, and over it a faint glow of red; mist508(k, t) at k */
    const R5D = { tv: null, tvTex: [], tvM: null, mist: [] };
    function r508Dread(G) {
      const R = ROOMS.r508; if (!R || !R.tvAt) return;
      for (let f = 0; f < 4; f++) {
        const [c, x] = wCanvas(128, 72), r = rng(53170 + f), im = x.createImageData(128, 72), D = im.data;
        for (let j = 0; j < 72; j++) {
          const band = 0.78 + 0.22 * Math.sin((j / 72) * Math.PI * 2 * 3 + f * 1.7);
          for (let i = 0; i < 128; i++) { const o = (j * 128 + i) * 4, v = Math.round(255 * Math.min(1, (0.18 + 0.82 * r()) * band));
            D[o] = v; D[o + 1] = v; D[o + 2] = Math.min(255, v + 12); D[o + 3] = 255; }
        }
        x.putImageData(im, 0, 0);
        const t = tex(done(THREE, c, true)); t.needsUpdate = true; R5D.tvTex.push(t);
      }
      const m = new THREE.MeshBasicMaterial({ map: R5D.tvTex[0], color: 0xffffff, toneMapped: false, fog: false });
      mats.push(m); R5D.tvM = m;
      const g = new THREE.PlaneGeometry(0.71, 0.41); owned.push(g);
      const q = new THREE.Mesh(g, m); q.name = "508's television: static"; q.rotation.y = Math.PI;
      q.position.set(R.tvAt[0], R.tvAt[1], R.tvAt[2] - 0.003); q.visible = false; G.add(q); R5D.tv = q;
      /* the smoke over the floor: one sheet of soft noise, its edges eased away on every side */
      const W = 512, H = 512, cv = wNoiseSheet(53175, W, H, [[4, 4, 0.5], [8, 8, 0.27], [16, 16, 0.15], [32, 32, 0.08]], 0.2, 0.62, 1.0,
        (v) => sm01(v / 0.22) * sm01((1 - v) / 0.22), () => 1);
      { const x = cv.getContext('2d'), im = x.getImageData(0, 0, W, H), D = im.data;
        for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = (i + 0.5) / W, o = (j * W + i) * 4; D[o + 3] = Math.round(D[o + 3] * sm01(u / 0.22) * sm01((1 - u) / 0.22)); }
        x.putImageData(im, 0, 0); }
      const x0 = R.x0 + 1.2, x1 = R.x1 - 0.15, z0 = R.zb + 0.1, z1 = R.zt - 0.6;
      /* (first cut photographed from above on build 32: a few faint smudges, there and not seen: now dense, its red seen) */
      for (const [y, col, add, base] of [[0.045, 0x000000, false, 0.88], [0.15, 0x8a1018, true, 0.4]]) {
        const t = tex(done(THREE, cv, true)); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true;
        const mm = new THREE.MeshBasicMaterial({ map: t, color: col, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false,
                                                 side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
        mm.forceSinglePass = true; mats.push(mm);
        const U = { uT: { value: 0 }, uDir: { value: add ? -1 : 1 }, uAmp: { value: 1.0 } };
        mm.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U);
          sh.fragmentShader = 'uniform float uT;\nuniform float uDir;\nuniform float uAmp;\n' + sh.fragmentShader.replace('#include <map_fragment>', SWIRL53); };
        mm.customProgramCacheKey = () => 'e5c3 508 smoke ' + (add ? 'glow' : 'dark');
        const pg = new THREE.PlaneGeometry(x1 - x0, z1 - z0); owned.push(pg);
        const pq = new THREE.Mesh(pg, mm); pq.name = "508's dark: the smoke over the floor"; pq.rotation.x = -Math.PI / 2;
        pq.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); pq.renderOrder = 8; pq.visible = false; G.add(pq);
        R5D.mist.push({ q: pq, m: mm, U, base });
      }
    }
    function tv508(k, t) {
      if (!R5D.tv) return;
      const on = k > 0.001; R5D.tv.visible = on; if (!on) return;
      const f = Math.floor(((t % 1000) + 1000) * 24) % 4, roll = 0.82 + 0.18 * Math.sin(t * 9.0 + Math.sin(t * 2.3) * 3.0);
      if (R5D.tvM.map !== R5D.tvTex[f]) R5D.tvM.map = R5D.tvTex[f];
      R5D.tvM.color.setScalar(Math.max(0.05, Math.min(1, k * roll)));
    }
    function mist508(k, t) {
      for (const L of R5D.mist) { const on = k > 0.001; L.q.visible = on; if (!on) continue;
        L.m.opacity = L.base * Math.min(1, k) * (0.85 + 0.15 * Math.sin(t * 0.7 + L.base * 9)); L.U.uT.value = (t % 10000) * 1.6; }
    }
    function nightTree(m) { m.traverse(q => { if (!q.isMesh || !q.material) return; const qm = q.material; if (qm.color) qm.color.multiplyScalar(0.42);
      if (qm.emissive) qm.emissive.setScalar(0); if (qm.envMapIntensity != null) qm.envMapIntensity *= 0.3; }); }
    function townKit(P, fy, G, seed, wz) {
      /* (R12, R13, 10 Dec 2026: "the view from the hotel room window into the city below"; "The entire view of the city
         needs to be improved"). THE CITY BELOW is built: the hotel's own wall going down under the window, the pavement and
         a lane at the foot of it with its lamps and their pools of light, a parked car and motorbikes, a row of shophouses
         across the lane facing the hotel (the street's own photographs: two-storey ones straight across from the windows,
         their roofs under the eye so the town shows over them, three-storey ones further along each way), their flat
         concrete roofs, palms and a mango tree past them; and THE TOWN BEYOND all round the window: a photograph of it 200
         degrees round (w53ftown, p8a: its roofs, water tanks, palms, lit windows, sodium lamps, the low hills and the
         floodlit chedi on its hill) on a curve 100 m round the window's middle, its sky fading into the chapter's own above
         the town. `wz`: the window's middle along z, from the floor's own */
      const X = P.x, Z = P.z, r = rng(seed), xw = X + RIN.x1 + 0.22, xr = xw + 12.0;
      /* the hotel's own wall under the window, down to the pavement */
      vquadX(mFacade, xw, Z - 82, Z + 42, fy, -0.02, 1);
      /* the pavement under it, the lane (a kerb's step lower), the far pavement */
      floor(mPave, xw, Z - 82, xw + 2.8, Z + 42, fy);
      floor(mAsphalt, xw + 2.8, Z - 82, xw + 9.4, Z + 42, fy - 0.15);
      for (let z = -80; z < 40; z += 4) floor(mLine, xw + 6.05, Z + z, xw + 6.15, Z + z + 2, fy - 0.146);
      floor(mPave, xw + 9.4, Z - 82, xr, Z + 42, fy);
      /* the row across the lane, facing the hotel: the street's own pictures, each on its volume, its flat concrete roof on
         top (seen from the rooms above it); two-storey ones from 20.5 m before the floor's origin to 6.5 m past it, straight
         across from 304's and 214's windows (and 508's, which looks over them all) */
      const across = [['w53frow2b', -79.5, -66, true], ['w53frow3a', -66, -50, true], ['w53frow2a', -50, -36.5, true], ['w53frow3b', -36.5, -20.5, false],
                      ['w53frow2b', -20.5, -7, false], ['w53frow2a', -7, 6.5, false], ['w53frow3a', 6.5, 22.5, false], ['w53frow3b', 22.5, 38.5, true]];
      for (const [key, a, b, mir] of across) {
        const [pw, ph, sky] = PIC[key], h = (b - a) * ph / pw, roof = h * (1 - sky);
        photoX(mFacades[key], xr, Z + a, Z + b, fy, fy + h, -1, G, mir);
        boxW(mPartyWall, xr + 4.52, fy + roof / 2, Z + (a + b) / 2, 9.0, roof, b - a - 0.02, 1 | 2);
        boxW(mBack, xr + 4.52, fy + roof / 2, Z + (a + b) / 2, 9.0, roof, b - a - 0.02, 4);
        /* its roof: a three-storey row's flat concrete (its photograph ends in a parapet), a two-storey row's pitched iron (its
           photograph ends in a tiled eave), rising 1.6 m from the eave over its face to a ridge halfway back, its gable ends
           the party wall's render */
        if (ph / pw > 0.6) floor(mRoofTop, xr + 0.02, Z + a + 0.01, xr + 9.0, Z + b - 0.01, fy + roof);
        else { const ye = fy + roof, yr = ye + 1.6, za = Z + a + 0.01, zb = Z + b - 0.01, xm = xr + 4.5, xb = xr + 9.0;
          quad(mTinRoof, [xr, ye, za], [xr, ye, zb], [xm, yr, zb], [xm, yr, za]);
          quad(mTinRoof, [xb, ye, zb], [xb, ye, za], [xm, yr, za], [xm, yr, zb]);
          tri(mPartyWall, [xb, ye, za], [xr, ye, za], [xm, yr, za]); tri(mPartyWall, [xr, ye, zb], [xb, ye, zb], [xm, yr, zb]); }
      }
      /* the lane's lamps on the far kerb: a pole, its arm, the lamp's glow and its pool of orange light on the road */
      for (let z = -74; z <= 34; z += 16) {
        const px = xw + 9.25, pz = Z + z;
        post(mPole, px, pz, 0.12, fy, fy + 7.2, 8, 0.08); bar(mPole, [px, fy + 6.9, pz], [px - 1.4, fy + 6.9, pz], 0.045, 6);
        pool(px - 1.6, fy - 0.14, pz, 8, 8, 0xffa040, 0.26, { parent: G });
        glow(px - 1.5, fy + 6.75, pz, 1.3, 0xffb050, 0.8, null, G);
      }
      flush(G);
      /* a car parked on the lane, motorbikes on the far pavement, trees over the row's roofs (the street's own models, the
         trees at night's own light) */
      place('below' + seed + 'car', 'e4sedanfar', xw + 4.0, fy - 0.14, Z - 22, Math.PI, { parent: G,
        done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.color && !/glass|light|lamp/i.test(q.material.name || '')) q.material.color.multiplyScalar(0.45); }) });
      place('below' + seed + 'moto1', 'e4moto', xw + 10.4, fy, Z - 9.5, -Math.PI / 2 + 0.3, { parent: G });
      place('below' + seed + 'moto2', 'e4moto', xw + 10.4, fy, Z - 8.4, -Math.PI / 2 + 0.25, { parent: G });
      place('below' + seed + 'mango', 'e4mango', xr + 11.5, fy, Z - 35, 0.4, { parent: G, h: 9.5, done: nightTree });
      place('below' + seed + 'palm1', 'e4palm1', xr + 10.5, fy, Z - 24, 1.1, { parent: G, h: 13.0, done: nightTree });
      place('below' + seed + 'palm2', 'e4palm1', xr + 13.0, fy, Z + 12, 2.3, { parent: G, h: 12.0, done: nightTree });
      /* THE TOWN BEYOND: the picture 200 degrees round a curve 100 m from the window's middle (its pixels as many to a
         degree down as across, so nothing in it is stretched), turned so the chedi stands 20 degrees left of straight out
         (where the opening's window shot looks: the picture's column 1407 of 3840), its town's far edge (the picture's row
         680) at the eye's height; the picture cut to its rows 300 to 1280 (make.py). Drawn before the window's glass and the
         lane's glows (renderOrder), never writing depth, beyond the fog's reach */
      { const cx = X + RIN.x1, cz = Z + wz, PR = 100, SPAN = 200 * Math.PI / 180, PHI0 = (-20 - (1407 / 3840 - 0.5) * 200) * Math.PI / 180;
        const dy = PR * SPAN / 3840, y0 = EYE + (680 - 1280) * dy, y1 = EYE + (680 - 300) * dy, NA = 120, pos = [], uv = [], idx = [];
        for (let i = 0; i <= NA; i++) { const u = i / NA, ph = PHI0 + (u - 0.5) * SPAN, px = cx + PR * Math.cos(ph), pz = cz + PR * Math.sin(ph);
          pos.push(px, y0, pz, px, y1, pz); uv.push(u, 1, u, 0); }
        for (let i = 0; i < NA; i++) { const q = i * 2; idx.push(q, q + 2, q + 3, q, q + 3, q + 1); }
        const g = new THREE.BufferGeometry(); owned.push(g);
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
        const q = new THREE.Mesh(g, facadeMat('w53ftown', { k: TOWN_K, fade: true, fog: false })); q.name = 'the town beyond the window (R12, R13)'; q.renderOrder = -10; G.add(q);
        /* (R16) THE NIGHT'S HAZE BETWEEN THE ROOFS, in four sheets at their own distances (28, 46, 70 and 96 m: past the row
           across the lane, among the town's roofs, at its far edge, and over the hills just in front of the picture), each
           over the same 200 degrees as the picture, its foot at the street's level there and its top above the roofs it
           lies among, thicker and paler the further it lies, so the town steps back into it a row at a time; each slides on
           its own (the nearer the quicker), so the eye moving at the window sees the rows part. Then THE CLOUDS, two broken
           sheets of them (118 and 132 m) above the town's edge, lit from under by its light, drifting across. Drawn after
           the picture and before the window's glass and the lane's glows; the near row across the lane stands in front of
           them all (it writes depth; they never do) */
        /* (each sheet placed by the angle it is SEEN at from the window, its thick part between the ridge of the roofs across
           the lane (5.4 degrees under the eye from 304) and the hills' feet (at the eye's height), its soft foot under that
           ridge: seen from the third floor every street of the town lies under it, so a sheet laid on the streets showed
           only its thin top, and the first cut of build 19 a haze nobody could see; the second's feet stood over the ridge
           as straight bars and its haze hid the town's lights. The nearer sheets the warmer, the town's lamps under them) */
        const at = (R, deg) => EYE + R * Math.tan(deg * Math.PI / 180);
        /* (R20: the drift about two and a half times what R16 gave it, the nearer the quicker still: half a metre a second
           30 m out, a degree a second from the window) */
        const HZ = [[30, -9, 3, 0.34, 3, 0.50, [0.72, 0.53, 0.40]], [50, -8, 4, 0.36, 3, 0.36, [0.68, 0.53, 0.43]],
                    [75, -7, 5, 0.38, 4, 0.26, [0.63, 0.52, 0.46]], [96, -6, 6, 0.34, 5, 0.18, [0.58, 0.51, 0.48]]];
        HZ.forEach(([R, a0, a1, op, rep, drift, col], i) => hazeSheet(G, 'the night haze ' + R + ' m out (R16)', wHaze(), cx, cz, R, PHI0, SPAN, at(R, a0), at(R, a1), rep,
          new THREE.Color(col[0], col[1], col[2]), op, -9 + i * 0.01 - (R / 1000), drift * (i % 2 ? -1 : 1)));
        /* (the clouds stand beyond the picture's curve, so they are drawn BEFORE it: its town and hills stand in front of
           them, and they show only where its sky has faded into the chapter's) */
        /* (R20: "Clouds can also move too": R16's 0.22 m/s 132 m out was a tenth of a degree a second, which no eye sees;
           now about seven times that, the near sheet the other way and quicker) */
        hazeSheet(G, 'the clouds, far (R16)', wCloud(), cx, cz, 132, PHI0, SPAN, EYE + 6, EYE + 74, 2, new THREE.Color(0.58, 0.42, 0.34), 0.62, -11.5, 1.5);
        hazeSheet(G, 'the clouds, near (R16)', wCloud(), cx, cz, 118, PHI0 + 0.4, SPAN, EYE + 10, EYE + 58, 2, new THREE.Color(0.64, 0.46, 0.36), 0.5, -11.4, -2.1); }
    }

    /* ================================================================ BUILT: the third floor and his room, the fifth floor and
       508, room 214, each with the town through its window */
    floorKit(3, FL3, g3, [304]);
    roomKit('r304', FL3, 1, g3, { look: 'r304', open: true });
    townKit(FL3, -9.0, g3, 53201, (BAYS[1][0] + BAYS[1][1]) / 2);
    floorKit(5, FL5, g5, [508]);
    roomKit('r508', FL5, 3, g5, { look: 'r508' });
    r508Dread(g5);
    /* 508'S DARK (the plan's 5: "the door swings in on a dark room"; 8 C: "508's door still open on the dark"): its lights
       off at midnight, the room is dark, though the world's light is one for every place. A dark volume filling the room,
       drawn on both its faces: from the corridor its near face dims everything inside (its doorway near black, the curtains
       lifting faintly in it), and from inside, where ending D walks in, its far faces dim the whole room; taken away the
       moment its light comes on (WORLD.light('r508Light', 1): ending D's click) */
    /* (R35/R37, the coplanar scan: its floor face lay ON 508's floor (its box from 0 to 2.57 m), a black see-through face in the
       floor's own plane: the flicker under the beds he saw in ending C. Its foot is 4 mm up now, under every rug and frame) */
    { const R = ROOMS.r508, dg = new THREE.BoxGeometry(R.x1 - R.x0 - 0.03, 2.566, R.zt - R.zb - 0.03); owned.push(dg);
      const dm = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }); mats.push(dm);
      const dk = new THREE.Mesh(dg, dm); dk.position.set((R.x0 + R.x1) / 2, 1.287, (R.zb + R.zt) / 2); dk.name = "508's dark"; g5.add(dk); things.r508Dark = dk; }
    townKit(FL5, -15.0, g5, 53202, (BAYS[3][0] + BAYS[3][1]) / 2);
    roomKit('r214', R214, 1, g2, { look: 'r214', sheer: true });
    townKit(R214, -6.0, g2, 53203, (BAYS[1][0] + BAYS[1][1]) / 2);
    /* (room 214 has no corridor of its own: its door's wall from the outside, behind its shut door, for a lens that turns) */
    vquadX(mCorWall, R214.x + COR.x1, R214.z + BAYS[1][1], R214.z + BAYS[1][0], 0, COR.h, -1); flush(g2);
    /* THE HOUSEKEEPING TROLLEY left outside 506 (Meshy's: M4), against the right-hand wall; and 508's things: Desmond's bag on
       the floor by the bed (ending D) */
    /* (Meshy made its open shelves on its -z side and its length along its x: turned a quarter, the shelves face the corridor
       and its length runs along it; its column is 1.35 along its own x and 0.45 across, as drawn) */
    place('hkTrolley', WK.trolley, FL5.x + COR.x1 - 0.32, 0, FL5.z + doorZ(2) + 0.9, Math.PI / 2, { solid: [1.35, 0.45, 1.1], parent: g5 });
    /* (in the aisle between the two beds, its length along it: by the bathroom's wall, where it first stood, it went into
       the wall, seen in ending D's picture with the light on) */
    place('dbag', WK.dbag, FL5.x + 4.22, 0, FL5.z + BAYS[3][1] + 1.0, Math.PI / 2 + 0.15, { parent: g5,
      done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.color) q.material.color.setRGB(1.15, 1.05, 0.6); }) });
    /* his own bag, open on the bed nearer the window in 304 (the opening film's room) */
    place('bag', WK.bag, FL3.x + RIN.x0 + 3.78, ROOMS.r304.beds[1].top, FL3.z + BAYS[1][1] + 1.3, -0.3, { parent: g3 });

    /* ================================================================ THE LOBBY (its own pocket, LOB): x -5..5 of it, z -9..2.5,
       its ceiling 3.2; polished speckled tiles, cream walls. The counter on the left with Pim's stool behind it, its bell, the
       ledger, a desk lamp; high on the wall behind it the small Buddha on his shelf with a garland, the clock, the board of
       keys; the television on the right-hand wall and its two sofas; the ceiling fan; the lift in the back wall; the glass
       front onto the forecourt */
    const LB = { x0: LOB.x - 5, x1: LOB.x + 5, z0: LOB.z - 9.0, z1: LOB.z + 2.5, h: 3.2 };
    /* (R14, the clip scan of the lobby: the counter stood against the wall 1.1 m deep with no room behind it, and Pim, at her
       place 0.45 m off the wall, stood inside it, her waist through its top (698 crossings): a counter's own depth now, 0.6 m,
       0.95 m off the wall, Pim behind it where she always stood (PIM_AT), so every shot of her keeps its measured framing) */
    const COUNTER = { x0: LOB.x - 4.05, x1: LOB.x - 3.45, z0: LOB.z - 6.4, z1: LOB.z - 1.6, top: 1.08 };
    const PIM_AT = LOB.x - 4.5;
    {
      const X = LOB.x, Z = LOB.z, H = LB.h;
      floor(mLobbyFloor, LB.x0, LB.z0, LB.x1, LB.z1, 0);
      ceilQ(mCeil, LB.x0, LB.z0, LB.x1, LB.z1, H);
      wallRun(mLobbyWall, 'z', LB.x0 - 0.1, 0.2, LB.z0, LB.z1, 0, H, [], { sides: 1 });
      wallRun(mLobbyWall, 'z', LB.x1 + 0.1, 0.2, LB.z0, LB.z1, 0, H, [], { sides: 2 });
      /* the back wall: the lift's opening in its steel surround (its car behind, as the floors' own) */
      const LO = [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }];
      wallRun(mSteel, 'x', LB.z0 - 0.06, 0.12, LB.x0, LB.x1, 0, H, LO, { sides: 3, mat2: mLobbyWall });
      archX(LB.z0, 1, X - 0.45, X + 0.45, DOOR_H, mSteel);
      quadUV(mLiftNum, [X - 0.16, 2.2, LB.z0 + 0.033], [X + 0.16, 2.2, LB.z0 + 0.033], [X + 0.16, 2.36, LB.z0 + 0.033], [X - 0.16, 2.36, LB.z0 + 0.033]);
      rbox(mSteelDark, X, 2.28, LB.z0 + 0.02, 0.38, 0.22, 0.02, 0.004);
      /* its car, behind the back wall (z0 - 0.12 back 1.6), facing +z: the decision opens in it as its doors open */
      const cz1 = LB.z0 - 0.12, cz0 = cz1 - 1.6;
      floor(mSteelDark, X + CAR.x0, cz0, X + CAR.x1, cz1, 0.002); ceilQ(mSteel, X + CAR.x0, cz0, X + CAR.x1, cz1, CAR.h);
      /* (R14: its doors' sill across the back wall's thickness, where he stands looking out as the question opens) */
      boxW(mSteel, X, 0.002, LB.z0 - 0.06, 0.92, 0.004, 0.14, 16);
      vquadX(mSteel, X + CAR.x0, cz0, cz1, 0, CAR.h, 1); vquadX(mSteel, X + CAR.x1, cz0, cz1, 0, CAR.h, -1); vquadZ(mSteel, cz0, X + CAR.x0, X + CAR.x1, 0, CAR.h, 1);
      /* (its walls solid, as the floors' cars' are: drawn only, the walk test's flood from his arrival in it went out through
         its back into the dark between the hotel's places, 815 square metres, walktest on build 8) */
      solidXZ(X + CAR.x0 - 0.1, cz0, X + CAR.x0, cz1); solidXZ(X + CAR.x1, cz0, X + CAR.x1 + 0.1, cz1); solidXZ(X + CAR.x0 - 0.1, cz0 - 0.1, X + CAR.x1 + 0.1, cz0);
      bar(mSteel, [X + CAR.x0 + 0.12, 0.92, cz0 + 0.05], [X + CAR.x1 - 0.12, 0.92, cz0 + 0.05], 0.016, 10);
      rbox(mSteelDark, X, 2.25, cz1 - 0.01, 0.30, 0.15, 0.02, 0.004);
      quadUV(mLiftNum, [X + 0.12, 2.19, cz1 - 0.023], [X - 0.12, 2.19, cz1 - 0.023], [X - 0.12, 2.31, cz1 - 0.023], [X + 0.12, 2.31, cz1 - 0.023]);
      boxW(B({ color: 0xfff6e8 }), X, CAR.h - 0.01, (cz0 + cz1) / 2, 0.9, 0.012, 0.9, 32); carLamp(X, CAR.h - 0.0175, (cz0 + cz1) / 2);
      rbox(mSteelDark, X + CAR.x0 + 0.008, 1.15, cz1 - 0.35, 0.012, 0.5, 0.16, 0.004); carPanel(X + CAR.x0 + 0.014, cz1 - 0.35, 1);      // (v35.0: the floors' cars have it on this side as he faces their doors)
      /* THE COUNTER: a dark wood front, a black top, a raised ledge toward the lobby; the bell, the ledger, the desk lamp */
      const C = COUNTER, cx = (C.x0 + C.x1) / 2, cz = (C.z0 + C.z1) / 2;
      rbox(mCounterWood, cx, C.top / 2, cz, C.x1 - C.x0, C.top, C.z1 - C.z0, 0.02);
      rbox(mCounterTop, cx + 0.05, C.top + 0.02, cz, C.x1 - C.x0 + 0.12, 0.04, C.z1 - C.z0 + 0.08, 0.01);
      rbox(mCounterWood, C.x1 - 0.12, C.top + 0.14, cz, 0.24, 0.24, C.z1 - C.z0, 0.015);
      solidXZ(C.x0, C.z0, C.x1, C.z1, 1.2);
      lathe(mBrass, [[0.045, 0], [0.04, 0.02], [0.02, 0.05], [0.005, 0.06], [0.0, 0.065]], C.x1 - 0.1, C.top + 0.26, cz - 1.2, 16);
      rbox(B({ color: 0xd8d0bc }), cx - 0.15, C.top + 0.045, cz + 0.3, 0.3, 0.012, 0.42, 0.003);
      lathe(mBrass, [[0.07, 0], [0.06, 0.02], [0.012, 0.03], [0.012, 0.32]], cx - 0.2, C.top + 0.04, cz - 1.6, 12);
      lathe(mLampShade, [[0.13, 0], [0.08, 0.16], [0.0, 0.16]], cx - 0.2, C.top + 0.33, cz - 1.6, 18);
      pool(cx - 0.1, C.top + 0.05, cz - 1.4, 1.4, 1.4, 0xffb060, 0.3, { parent: gL, look: 'desk' });
      glow(cx - 0.2, C.top + 0.4, cz - 1.6, 0.5, 0xffc070, 0.5, 'desk', gL);
      /* Pim's stool behind it */
      lathe(mSteelDark, [[0.2, 0], [0.04, 0.05], [0.03, 0.62], [0.18, 0.64], [0.18, 0.7], [0.0, 0.7]], LB.x0 + 0.3, 0, cz + 1.0, 14);
      /* HIGH ON THE WALL BEHIND IT: the Buddha's shelf (red cloth, a small lamp under it), the clock, the board of keys */
      rbox(mCounterWood, LB.x0 + 0.15, 2.3, Z - 4.0, 0.3, 0.04, 0.8, 0.008);
      rbox(B({ color: 0x8a1a16 }), LB.x0 + 0.16, 2.27, Z - 4.0, 0.31, 0.06, 0.82, 0.004);
      for (const s of [-1, 1]) rbox(mCounterWood, LB.x0 + 0.08, 2.16, Z - 4.0 + s * 0.3, 0.14, 0.22, 0.03, 0.006);
      place('buddha', 'e4buddha', LB.x0 + 0.17, 2.32, Z - 4.0, Math.PI / 2, { h: 0.34, parent: gL });
      place('garland', 'w4garland', LB.x0 + 0.24, 2.33, Z - 4.0, Math.PI / 2, { h: 0.1, parent: gL });
      pool(LB.x0 + 0.01, 2.55, Z - 4.0, 1.2, 0.9, 0xffc080, 0.35, { parent: gL, ry: Math.PI / 2, rx: 0, look: 'shelf' });
      glow(LB.x0 + 0.2, 2.45, Z - 4.0, 0.35, 0xffd090, 0.4, 'shelf', gL);
      flush(gL);
      { const ck = new THREE.Group(); ck.position.set(LB.x0 + 0.02, 2.5, Z - 2.3); ck.rotation.z = -Math.PI / 2; gL.add(ck);
        lathe(mWhite, [[0.0, 0], [0.17, 0], [0.17, 0.035], [0.0, 0.035]], 0, 0, 0, 28); flush(ck);
        const hands = new THREE.Group(); hands.position.set(LB.x0 + 0.06, 2.5, Z - 2.3); gL.add(hands);
        const mh = B({ color: 0x141414 });
        const hh = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.08, 0.012), mh), mm = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.13, 0.008), mh);
        hh.geometry.translate(0, 0.04, 0); mm.geometry.translate(0, 0.065, 0); owned.push(hh.geometry, mm.geometry);
        const ph = new THREE.Group(), pm = new THREE.Group(); ph.add(hh); pm.add(mm); hands.add(ph, pm);
        things.clockHands = { ph, pm }; }
      rbox(mCounterWood, LB.x0 + 0.04, 1.7, Z - 5.3, 0.06, 0.6, 0.9, 0.006);
      const mTags = [B({ color: 0x2a6ab0 }), B({ color: 0xb03a2a }), B({ color: 0x2a8a4a })];
      const mTagNo = B({ transparent: true, depthWrite: false, map: tex(done(THREE, (() => { const [c, x] = wCanvas(256, 420); x.clearRect(0, 0, 256, 420); x.fillStyle = '#f6f2e8'; x.font = 'bold 47px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { x.save(); x.translate(i * 64 + 33, 420 - (j * 140 + 70)); x.rotate(-Math.PI / 2); x.fillText(String((j + 2) * 100 + i + 1), 0, 0); x.restore(); } return c; })(), false)) });
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const kz = Z - 5.66 + i * 0.24, ky = 1.5 + j * 0.2;
        bar(mBrass, [LB.x0 + 0.08, ky + 0.06, kz], [LB.x0 + 0.1, ky + 0.06, kz], 0.004, 6);
        if ((i + j) % 3 !== 1) rbox(mTags[(i + 2 * j) % 3], LB.x0 + 0.11, ky - 0.02, kz, 0.012, 0.1, 0.05, 0.004);
        /* (v35.0, R240 to R242: each tag stands where it stood, and now it hangs there: the hook screwed to the board (it began a centimetre before it) and turned up at its end, a ring over it, the key beside its tag, and the room's number on it; the hooks with nothing on them are rooms that are out, 304 among them) */
        latheX(mBrass, [[0.0095, 0], [0.0095, 0.0012], [0.0045, 0.0028]], LB.x0 + 0.0698, ky + 0.06, kz, 1, 14); bar(mBrass, [LB.x0 + 0.0698, ky + 0.06, kz], [LB.x0 + 0.081, ky + 0.06, kz], 0.004, 6); bar(mBrass, [LB.x0 + 0.099, ky + 0.0595, kz], [LB.x0 + 0.1055, ky + 0.072, kz], 0.0036, 6);
        if ((i + j) % 3 !== 1) { const tilt = ((i * 5 + j * 3) % 4 - 1.5) * 0.012, sd = (i + j) % 2 ? 1 : -1, xk = LB.x0 + 0.1015;
          geo(mSteel, new THREE.TorusGeometry(0.0165, 0.0014, 6, 20), _rm.compose(_rv.set(xk, ky + 0.0445, kz), _rq.setFromAxisAngle(_ry, Math.PI / 2), _rs));
          const kb = [xk - 0.001, ky + 0.024, kz + sd * 0.010], ke = [xk - 0.003, ky - 0.040, kz + sd * (0.036 + tilt)], at = (u, side) => [kb[0] + (ke[0] - kb[0]) * u, kb[1] + (ke[1] - kb[1]) * u + side * 0.30 * sd, kb[2] + (ke[2] - kb[2]) * u + side];
          latheX(mBrass, [[0.0115, 0], [0.0115, 0.002], [0.0045, 0.002], [0.0045, 0]], kb[0], kb[1] - 0.004, kb[2], 1, 18); bar(mBrass, at(0.16, 0), at(1, 0), 0.0021, 8); bar(mBrass, at(0.86, 0), at(0.86, sd * 0.0085), 0.0016, 5); bar(mBrass, at(0.96, 0), at(0.96, sd * 0.0075), 0.0016, 5);
          const u0 = i / 4, v0 = j / 3, y0 = ky - 0.062, y1 = ky + 0.022, xf = LB.x0 + 0.1166, z0 = kz + 0.019, z1 = kz - 0.019, Bt = batchOf(mTagNo), Q = [[y0, z0, 0, 0], [y0, z1, 1, 0], [y1, z1, 1, 1], [y0, z0, 0, 0], [y1, z1, 1, 1], [y1, z0, 0, 1]];
          for (const [yy, zz, uu, vv] of Q) { Bt.p.push(xf, yy, zz); Bt.n.push(1, 0, 0); Bt.u.push(u0 + uu / 4, v0 + vv / 3); } } }
      /* THE TELEVISION on the right-hand wall (its picture a drama's colours, its blue light on the wall and the floor) and
         the two sofas facing it, a low table between; the ceiling fan over them */
      const TVZ = Z - 4.0;
      rbox(mTVBlack, LB.x1 - 0.05, 2.05, TVZ, 0.06, 0.62, 1.05, 0.01);
      quadUV(mTV, [LB.x1 - 0.081, 1.77, TVZ + 0.5], [LB.x1 - 0.081, 1.77, TVZ - 0.5], [LB.x1 - 0.081, 2.33, TVZ - 0.5], [LB.x1 - 0.081, 2.33, TVZ + 0.5]);
      pool(LB.x1 - 1.6, 0.006, TVZ, 3.2, 2.6, 0x7aa0ff, 0.12, { parent: gL, look: 'tv' });
      pool(LB.x1 - 0.01, 2.0, TVZ, 2.2, 1.6, 0x7aa0ff, 0.16, { parent: gL, ry: -Math.PI / 2, rx: 0, look: 'tv' });
      /* the sofa: a long three-seat of dark brown faux leather on four short feet, its frame, two seat cushions and two back
         cushions each its own rounded piece with a gap between, the arms rounded over (its seat at the height the two who
         sit on it were placed for: 0.46 m) */
      for (const [sx, ry] of [[X + 1.7, 0]]) {
        for (const a of [-1, 1]) for (const b of [-1, 1]) rbox(mSofaFoot, sx + a * 0.36, 0.04, TVZ + b * 0.98, 0.06, 0.08, 0.06, 0.01);
        rbox(mSofa, sx, 0.21, TVZ, 0.85, 0.26, 2.1, 0.05);
        rbox(mSofa, sx - 0.35, 0.58, TVZ, 0.15, 0.6, 2.1, 0.06);
        for (const s of [-1, 1]) rbox(mSofa, sx, 0.47, TVZ + s * 1.0, 0.85, 0.3, 0.17, 0.075);
        for (const s of [-0.5, 0.5]) rbox(mSofa, sx + 0.05, 0.395, TVZ + s * 0.92, 0.73, 0.13, 0.885, 0.06);
        for (const s of [-0.5, 0.5]) rbox(mSofa, sx - 0.245, 0.64, TVZ + s * 0.92, 0.1, 0.42, 0.885, 0.05);
        solidXZ(sx - 0.45, TVZ - 1.08, sx + 0.43, TVZ + 1.08, 0.8); }
      rbox(mCounterWood, X + 2.9, 0.42, TVZ, 0.6, 0.04, 1.1, 0.01);
      for (const s of [-1, 1]) for (const t of [-1, 1]) rbox(mCounterWood, X + 2.9 + s * 0.25, 0.2, TVZ + t * 0.5, 0.04, 0.4, 0.04, 0.005);
      /* (what is queued so far, the television, the sofas and the low table, is laid into the lobby BEFORE the fan's group is
         made: the fan's own flush took everything queued, and from build 1 to build 4 drew the sofa, the table and the
         television inside the fan's group, three metres up and far off, seen as two people seated on nothing in ending B) */
      flush(gL);
      { const fan = new THREE.Group(); fan.position.set(X + 2.3, H - 0.45, TVZ); gL.add(fan);
        lathe(mWhite, [[0.0, 0.0], [0.11, 0.0], [0.12, 0.08], [0.02, 0.12], [0.02, 0.45], [0.0, 0.45]], 0, 0, 0, 16); flush(fan);
        const blades = new THREE.Group(); blades.position.set(X + 2.3, H - 0.45, TVZ); gL.add(blades);
        for (let i = 0; i < 3; i++) { const bl = new THREE.Group(); bl.rotation.y = i * 2 * Math.PI / 3; blades.add(bl); rbox(mWhite, 0.42, 0.0, 0, 0.62, 0.012, 0.12, 0.004); flush(bl); }
        things.fan = blades; }
      /* the downlights' pools on the floor (the lobby's own light at night) */
      const mDown = B({ color: 0xfff6e8 });
      for (const [px, pz] of [[X - 2.2, Z - 2.0], [X + 0.5, Z - 1.0], [X - 0.5, Z - 6.0], [X + 2.5, Z - 6.8]]) {
        pool(px, 0.006, pz, 2.4, 2.4, 0xfff0d8, 0.14, { parent: gL, look: 'lobby' });
        boxW(mDown, px, H - 0.004, pz, 0.14, 0.008, 0.14, 32); }
      /* THE GLASS FRONT (z1): aluminium frames, the two glass doors in its middle, the kick plates */
      vquadZ(mGlass, LB.z1, LB.x0, LB.x1, 0.12, 2.6, -1);
      for (const xx of [LB.x0 + 0.04, X - 2.6, X - 1.0, X, X + 1.0, X + 2.6, LB.x1 - 0.04]) boxW(mAlu, xx, 1.3, LB.z1, 0.06, 2.6, 0.08, 63);
      boxW(mAlu, X, 2.62, LB.z1, LB.x1 - LB.x0, 0.06, 0.1, 63); boxW(mAlu, X, 0.06, LB.z1, LB.x1 - LB.x0, 0.12, 0.08, 63);
      boxW(mLobbyWall, X, 2.9, LB.z1, LB.x1 - LB.x0, 0.6, 0.14, 1 | 2);
      for (const s of [-1, 1]) bar(mAlu, [X + s * 0.12, 0.85, LB.z1 + 0.05], [X + s * 0.12, 1.45, LB.z1 + 0.05], 0.012, 8);
      flush(gL);
      /* THE BREAKFAST CORNER (ending D's morning, the plan's 8 D: "rice soup in a steel pot, toast, a jar of Milo"): in the
         lobby's right-hand front corner, clear of the sofas and the right-hand dracaena: a small square table of the
         counter's wood on a steel pedestal, a chair either side (his toward the glass, Auntie Lily's toward the lift), and
         along the right-hand wall a low counter with the steel pot of rice soup, a stack of white bowls, a plate of toast
         and a plain green tin of chocolate malt (no maker's name: v9.3) */
      { const tx = X + 3.7, tz = Z + 0.4, mSeat = M({ color: 0x3a2a20, roughness: 0.7, emissive: 0x060403 });
        rbox(mCounterWood, tx, 0.725, tz, 0.78, 0.03, 0.78, 0.01);
        lathe(mSteelDark, [[0.24, 0], [0.24, 0.015], [0.04, 0.03], [0.035, 0.71], [0.08, 0.71], [0.0, 0.715]], tx, 0, tz, 16);
        for (const [cz, side] of [[tz + 0.62, 1], [tz - 0.62, -1]]) {
          rbox(mSeat, tx, 0.45, cz, 0.42, 0.04, 0.42, 0.01);
          rbox(mSeat, tx, 0.72, cz + side * 0.19, 0.42, 0.5, 0.03, 0.01);
          for (const a of [-1, 1]) for (const b of [-1, 1]) bar(mSteelDark, [tx + a * 0.18, 0, cz + b * 0.18], [tx + a * 0.18, 0.44, cz + b * 0.18], 0.012, 6);
        }
        const kx = LB.x1 - 0.22, kz0 = Z - 1.3, kz1 = Z + 0.7;
        rbox(mCounterWood, kx, 0.45, (kz0 + kz1) / 2, 0.42, 0.9, kz1 - kz0, 0.015);
        lathe(mSteel, [[0.13, 0], [0.14, 0.02], [0.14, 0.2], [0.13, 0.22], [0.0, 0.225]], kx, 0.9, Z - 0.75, 20);
        lathe(mSteelDark, [[0.02, 0], [0.02, 0.03], [0.0, 0.035]], kx, 1.125, Z - 0.75, 8);
        for (let i = 0; i < 4; i++) lathe(mWhite, [[0.045, 0], [0.07, 0.05], [0.07, 0.052], [0.0, 0.052]], kx, 0.9 + i * 0.028, Z - 0.3, 14);
        lathe(mWhite, [[0.11, 0], [0.12, 0.012], [0.0, 0.014]], kx, 0.9, Z + 0.05, 16);
        for (let i = 0; i < 3; i++) rbox(M({ color: 0xc89058, roughness: 0.8, emissive: 0x0a0604 }), kx + (i - 1) * 0.03, 0.925 + i * 0.012, Z + 0.05, 0.09, 0.012, 0.1, 0.004, 0.3 * i);
        lathe(M({ color: 0x2f6a3a, roughness: 0.45, metalness: 0.3, emissive: 0x050a06 }), [[0.055, 0], [0.055, 0.15], [0.05, 0.155], [0.0, 0.16]], kx, 0.9, Z + 0.4, 16);
      }
      flush(gL);
      /* the two dracaenas in their glazed pots either side of the glass doors, inside (Meshy's: M4; one model, each turned
         its own way), a column for each from the floor (v5.03) */
      place('plantL', WK.plant, X - 1.75, 0, LB.z1 - 0.45, 0.4, { parent: gL, solid: [0.5, 0.5, 1.2] });
      place('plantR', WK.plant, X + 1.75, 0, LB.z1 - 0.45, -1.9, { parent: gL, solid: [0.5, 0.5, 1.2] });
    }

    /* ================================================================ THE STREET AT NIGHT (the opening, the dawns): the hotel's
       narrow face of six storeys (its windows, a few lit, an air conditioner under some; its sign), its canopy and forecourt;
       the spirit house at its door (Meshy's, made from photographs: M4); the motorbikes, the soi dog asleep; the road; across
       it the minimart open all night, its light spilling on the pavement, the shophouses either side shuttered; the poles
       and their sagging lines; the sodium lamps. Generic words only (v9.3) */
    const ST = { kerb: LOB.z + 5.0, road: [LOB.z + 5.0, LOB.z + 12.0], far: LOB.z + 12.0, mart: LOB.z + 14.5 };
    {
      const X = LOB.x, Z = LOB.z;
      /* the forecourt and the near pavement; the kerb; the road and its middle line; the far pavement */
      floor(mPave, X - 70, Z + 2.5, X + 70, ST.kerb, 0);
      /* (R37: the kerbs' tops 2 mm over the pavements they lie along: at 0 the last 10 cm of each pavement and the kerb's top
         shared the ground's plane, a flicker along the whole street the scan read in ending D's morning) */
      boxW(mKerbRW, X, -0.073, ST.kerb, 140, 0.15, 0.2, 1 | 16);
      floor(mAsphalt, X - 70, ST.road[0], X + 70, ST.road[1], GY_ROAD);
      for (let x = -68; x < 68; x += 4) floor(mLine, X + x, Z + 8.45, X + x + 2, Z + 8.55, GY_ROAD + 0.004);
      floor(mPave, X - 70, ST.far, X + 70, Z + 40, 0);
      boxW(mKerb, X, -0.073, ST.far, 140, 0.15, 0.2, 2 | 16);
      /* (R10, 10 Dec 2026: "the outside environment is horrible and looks so bad and fake. Make it actually look like a real
         environment please"): THE STREET'S BUILDINGS ARE PHOTOGRAPHS, laid on their own faces: each a picture made his way
         (masters/v31.0/props/town: gpt-image at its best, looked at full size, cut at the pavement, its night sky made
         see-through so each roofline stands against the game's sky), unlit (it is already the night's light), each on a
         dark volume of its own so a corner seen at a slant is solid; nothing drawn until its picture has landed (no blank
         face: e5c2's signs' rule) and the curtain waits for every one (parsePend) */
      /* a row of shophouses (or the minimart) by its picture, standing at z on the pavement line, facing f, x0..x1 */
      function rowAt(key, Z, x0, x1, f, mirror = false) {
        const [pw, ph, sky] = PIC[key], h = (x1 - x0) * ph / pw, roof = h * (1 - sky);
        photoZ(mFacades[key], Z, x0, x1, 0, h, f, mirror);
        /* its volume: 9 m deep behind its face, as tall as its roof, its sides and its top dark (a roof at night) */
        /* (its sides the weathered render a taller row shows over a lower one: black, they had read as holes in the sky) */
        boxW(mFacade, (x0 + x1) / 2, roof / 2, Z - f * 4.52, x1 - x0 - 0.02, roof, 9.0, 4 | 8);
        boxW(mBack, (x0 + x1) / 2, roof / 2, Z - f * 4.52, x1 - x0 - 0.02, roof, 9.0, 16 | (f > 0 ? 2 : 1));
        return h;
      }
      /* THE HOTEL'S FACE: its five upper floors one picture (w53fhotel), from the top of its glass front to its parapet; its
         volume behind, 14.5 m deep, its sides the weathered paint (seen above its lower neighbours), its parapet */
      const FH = 3.6 + 5 * 3.0;
      boxW(mFacade, X, 3.2 + (FH - 3.2) / 2, Z + 2.55, 10.2, FH - 3.2, 0.1, 1);
      boxW(mFacade, X, FH + 0.4, Z + 2.55, 10.4, 0.8, 0.3, 1 | 16);
      boxW(mFacade, X, FH / 2, Z + 2.5 - 7.25, 10.2, FH, 14.5, 4 | 8 | 16);
      photoZ(facadeMat('w53fhotel', { k: 0.7 }), Z + 2.612, X - 5.1, X + 5.1, 3.4, FH, 1);
      /* the canopy over the door and its downlights */
      rbox(mFacade, X, 3.25, Z + 3.6, 4.4, 0.14, 2.2, 0.02);
      const mCanopyDown = B({ color: 0xfff0d0 });
      for (const s of [-1, 0, 1]) { boxW(mCanopyDown, X + s * 1.4, 3.17, Z + 4.1, 0.12, 0.008, 0.12, 32); pool(X + s * 1.4, 0.006, Z + 4.1, 2.2, 2.2, 0xffe0b0, 0.16, { parent: gL, look: 'street' }); }
      /* THE SIGN: a lit blade up the face's right-hand edge, its own picture both ways round (w53fsign: its name in Thai,
         drawn with the machine's Thai font, over H O T E L; R49's rule, never a phone's font) */
      const mSign = facadeMat('w53fsign', { k: 0.95 });
      rbox(mSteelDark, X + 4.6, 10.5, Z + 3.1, 0.18, 5.2, 1.05, 0.02);
      { const sq = (a, b, c, d) => { const g = new THREE.BufferGeometry(); owned.push(g);
          g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2));
          g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); const q = new THREE.Mesh(g, mSign); q.name = 'the hotel\'s sign'; gL.add(q); };
        /* (each face wound to face out, read the right way round from its own side: both had faced into the box, so the sign
           had only ever shown its dark steel, build 10's pictures too) */
        sq([X + 4.505, 8.0, Z + 2.6], [X + 4.505, 8.0, Z + 3.6], [X + 4.505, 13.0, Z + 3.6], [X + 4.505, 13.0, Z + 2.6]);
        sq([X + 4.695, 8.0, Z + 3.6], [X + 4.695, 8.0, Z + 2.6], [X + 4.695, 13.0, Z + 2.6], [X + 4.695, 13.0, Z + 3.6]); }
      /* its light on the wall either side of it (a soft glow the size of the sign: a 7 m disc had hung in the sky beside it) */
      glow(X + 4.4, 10.5, Z + 3.1, 2.6, 0xffd8b0, 0.12, 'street', gL); glow(X + 4.8, 10.5, Z + 3.1, 2.6, 0xffd8b0, 0.12, 'street', gL);
      /* THE NAME OVER THE DOOR along the canopy's front: a lit band, in Thai and in English (w53ffascia) */
      rbox(mSteelDark, X, 3.24, Z + 4.71, 4.44, 0.5, 0.06, 0.01);
      photoZ(facadeMat('w53ffascia', { k: 0.92 }), Z + 4.742, X - 2.2, X + 2.2, 3.0, 3.48, 1);
      /* THE NEIGHBOURS, the hotel's side of the road: three-storey shophouses to its left, two-storey to its right, and on
         beyond each, the street going on out of every shot */
      rowAt('w53frow3a', Z + 2.5, X - 21.1, X - 5.1, 1);
      rowAt('w53frow2a', Z + 2.5, X - 34.6, X - 21.1, 1, true);
      rowAt('w53frow2a', Z + 2.5, X + 5.1, X + 18.6, 1);
      rowAt('w53frow3b', Z + 2.5, X + 18.6, X + 34.6, 1);
      /* (and on, out past where any shot looks: a row is never seen to end) */
      rowAt('w53frow3b', Z + 2.5, X - 50.6, X - 34.6, 1, true);
      rowAt('w53frow2b', Z + 2.5, X - 64.1, X - 50.6, 1);
      rowAt('w53frow3a', Z + 2.5, X + 34.6, X + 50.6, 1, true);
      rowAt('w53frow2a', Z + 2.5, X + 50.6, X + 64.1, 1, true);
      /* ACROSS THE ROAD: the minimart open all night (its picture: the lit shelves through its glass, its band lettered in
         Thai) and the shophouses either side of it, their old boards lettered */
      { const z = ST.mart, mx0 = X - 6.5, mx1 = X + 3.0;
        rowAt('w53fmart', z, mx0, mx1, -1);
        pool((mx0 + mx1) / 2, 0.006, z - 1.6, 9, 4.2, 0xf0f6ff, 0.3, { parent: gL, look: 'street' });
        pool((mx0 + mx1) / 2, GY_ROAD + 0.006, z - 4.6, 10, 4, 0xf0f6ff, 0.12, { parent: gL, look: 'street' });
        rowAt('w53frow2b', z, X - 20.0, mx0, -1);
        rowAt('w53frow3a', z, X - 36.0, X - 20.0, -1, true);
        rowAt('w53frow3b', z, mx1, X + 19.0, -1, true);
        rowAt('w53frow2a', z, X + 19.0, X + 32.5, -1);
        rowAt('w53frow2a', z, X - 49.5, X - 36.0, -1, true);
        rowAt('w53frow3b', z, X - 65.5, X - 49.5, -1);
        rowAt('w53frow2b', z, X + 32.5, X + 46.0, -1);
        rowAt('w53frow3a', z, X + 46.0, X + 62.0, -1);
        /* (the street's two ends closed as a real one is at a junction: a row standing across each end, its face to the
           street, so no shot down it, at dawn's thinner haze least of all, sees the street stop in open sky: ending B's
           last shot did on build 13) */
        for (const [key, xe, f] of [['w53frow2a', X - 66.0, 1], ['w53frow3b', X + 66.0, -1]]) {
          const [pw, ph, sky] = PIC[key], z0 = Z - 2.0, z1 = Z + 19.0, h = (z1 - z0) * ph / pw, roof = h * (1 - sky);
          photoX(mFacades[key], xe, z0, z1, 0, h, f, gL);
          boxW(mFacade, xe - f * 4.52, roof / 2, (z0 + z1) / 2, 9.0, roof, z1 - z0 - 0.02, 1 | 2);
          boxW(mBack, xe - f * 4.52, roof / 2, (z0 + z1) / 2, 9.0, roof, z1 - z0 - 0.02, 16 | (f > 0 ? 8 : 4)); } }
      /* THE POLES along the far kerb, the lines sagging between them, a sodium lamp on each */
      const poles = [-54, -42, -30, -18, -6, 6, 18, 30, 42, 54].map(x => [X + x, ST.far - 0.4]);
      for (const [px, pz] of poles) { post(mPole, px, pz, 0.14, 0, 9.0, 8, 0.1); bar(mPole, [px, 8.6, pz], [px, 8.6, pz - 1.2], 0.05, 6);
        lathe(mSteelDark, [[0.0, 0], [0.18, 0.02], [0.2, 0.08], [0.0, 0.1]], px, 8.45, pz - 1.3, 12);
        pool(px, GY_ROAD + 0.008, pz - 3.0, 9, 9, 0xffa040, 0.22, { parent: gL, look: 'street' });
        glow(px, 8.4, pz - 1.3, 1.6, 0xffb050, 0.8, 'street', gL); }
      for (let i = 0; i < poles.length - 1; i++) for (const [dy, dz] of [[8.9, 0], [8.7, 0.25], [8.5, -0.25]]) {
        const [ax, az] = poles[i], [bx2, bz] = poles[i + 1], N = 8;
        for (let k = 0; k < N; k++) { const u0 = k / N, u1 = (k + 1) / N, sag = (u) => -0.9 * 4 * u * (1 - u);
          bar(mWire, [ax + (bx2 - ax) * u0, dy + sag(u0), az + dz], [ax + (bx2 - ax) * u1, dy + sag(u1), az + dz], 0.012, 4); } }
      /* a line across the road to the hotel's face */
      for (let k = 0; k < 8; k++) { const u0 = k / 8, u1 = (k + 1) / 8, sag = (u) => -0.7 * 4 * u * (1 - u), a = [X - 6, 8.7, ST.far - 0.4], b = [X - 4.8, 9.5, Z + 2.7];
        bar(mWire, lp3(a, b, u0).map((v, j) => j === 1 ? v + sag(u0) : v), lp3(a, b, u1).map((v, j) => j === 1 ? v + sag(u1) : v), 0.012, 4); }
      flush(gL);
      /* the motorbikes parked along the forecourt and by the minimart (each its own paint), the dog asleep by the door */
      place('moto1', 'e4moto', X - 4.2, 0, Z + 4.3, -0.35, { parent: gL });
      place('moto2', 'e4moto', X - 3.3, 0, Z + 4.35, -0.3, { parent: gL });
      place('moto3', 'e4moto', X - 4.5, 0, ST.mart - 1.4, Math.PI - 0.2, { parent: gL });
      place('dog', 'e4dog', X + 2.1, 0, Z + 4.4, 2.2, { parent: gL, h: 0.32 });
      /* (R10) the parked pickup at the far kerb, a sedan at the near kerb along from the hotel (a dark paint of its own), a
         mango on the far pavement, a palm's crown over the two-storey row's roofs */
      place('truck', 'e4truck', X + 7.0, GY_ROAD + 0.01, ST.far - 1.25, -Math.PI / 2, { parent: gL });
      place('sedan', 'e4sedanfar', X - 13.0, GY_ROAD + 0.01, ST.kerb + 1.15, Math.PI / 2, { parent: gL,
        done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.color && !/glass|light|lamp/i.test(q.material.name || '')) q.material.color.multiplyScalar(0.5); }) });
      place('mango', 'e4mango', X - 8.6, 0, ST.far + 1.6, 0.7, { parent: gL, h: 6.2, done: nightTree });
      place('palm', 'e4palm1', X + 12.5, 0, Z - 3.5, 1.3, { parent: gL, h: 10.5, done: nightTree });
      /* THE SPIRIT HOUSE on its post at the forecourt's right-hand corner, facing the street (Meshy's, from photographs: M4) */
      place('spirit', WK.spirit, X + 3.4, 0, Z + 3.9, 0, { parent: gL });
      /* (R6) his own Nang Kwak in its niche, on the patch the figure Meshy made there was laid flat into (1.436 m: the
         props' recipe, tools/squashbox.mjs), 27 cm on her base (the niche is 32 cm tall to its ceiling), facing the street
         as the house does. Her bronze is dark and the niche at night darker: lit as the little bulb inside it would light
         her, a warm glow laid on at run time (his file and its paint untouched: v12.4), and her metal lifted as e4c1's */
      place('spiritNK', 'e4nangkwak', X + 3.4, 1.436, Z + 3.9, 0, { parent: gL, h: 0.27, lift: 5,
        done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.emissive) { q.material.emissive.setHex(0x6a4020); q.material.emissiveIntensity = 0.55; } }) });
      pool(X + 3.4, 0.008, Z + 4.1, 2.0, 2.0, 0xffb060, 0.3, { parent: gL, look: 'spirit' });
      /* ITS NIGHT, made here so the model stays one clean solid for Meshy (the research's §3): a string of small warm bulbs
         under its eaves (front and sides, at 1.77 m: the model's eaves measured 1.70 to 1.90, x +-0.43, z -0.42..0.38) and
         along its platform's rail (1.42 m, the rail's top; the platform x +-0.50, z +-0.46), a soft light inside the little
         house, and three incense sticks in the sand bowl with their glowing tips; every glow switched with the look 'spirit' */
      { const sx = X + 3.4, sz = Z + 3.9, bulb = 0xffd28a;
        /* (R10: each bulb a small point on the eaves' edge, never past it: the side strings had stood 2 cm outside the eaves
           and read as lights floating beside the house) */
        for (let i = 0; i <= 8; i++) glow(sx - 0.38 + i * 0.095, 1.77, sz + 0.39, 0.045, bulb, 0.8, 'spirit', gL);
        for (const sd of [-1, 1]) for (let i = 1; i <= 5; i++) glow(sx + sd * 0.40, 1.77, sz + 0.39 - i * 0.13, 0.045, bulb, 0.8, 'spirit', gL);
        for (let i = 0; i <= 9; i++) glow(sx - 0.44 + i * 0.098, 1.42, sz + 0.46, 0.04, 0xffc070, 0.75, 'spirit', gL);
        glow(sx, 1.62, sz + 0.1, 0.7, 0xffb060, 0.35, 'spirit', gL);
        const mStick = B({ color: 0x6a2c1c });
        /* (in the sand bowl: the model measured by a height map of its platform, the bowl's rim at 1.30 m, its middle 3 cm
           to the right of the house's and 38 cm forward of it) */
        for (const [dx, lean] of [[-0.016, -0.03], [0, 0], [0.016, 0.03]]) {
          bar(mStick, [sx + 0.03 + dx, 1.285, sz + 0.38], [sx + 0.03 + dx + lean, 1.49, sz + 0.37], 0.0025, 4);
          glow(sx + 0.03 + dx + lean, 1.49, sz + 0.37, 0.035, 0xff5a1e, 1.0, 'spirit', gL); }
        flush(gL); }
    }

    /* ================================================================ THE LOOKS of the world (the head's PRESETS, by name):
       what each shows of the painted light; `worldLight(what, k)` sets one light from a film or the play (null gives it back).
       The rooms' lamps and ceiling lights by their own names (r304Lamp, r304Light, r508Light, r214Lamp, r214Light) */
    const LOOKS_ON = {
      ROOM:   { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1 },
      HALL:   { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1 },
      LOBBY:  { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1 },
      STREET: { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1 },
      DAWN:   { r304Lamp: 0, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 0, lobby: 0.5, desk: 0.6, shelf: 1, tv: 0.6, street: 0.25, spirit: 1 },
      /* (R46: 508 from inside with its lights off, its lamp's flicker, its ceiling tube's: the dark is the light's own, so the
         dark volume that dims the room seen from the corridor stands aside (r508Box 0): from inside, its faces at the walls
         darkened the walls and the floor and left every bed and curtain in the full light, the room "all lights turned on") */
      DARK508:  { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1, r508Box: 0 },
      LAMP508:  { r304Lamp: 1, r304Light: 0, r508Lamp: 1, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1, r508Box: 0 },
      FLICK508: { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 1, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1, r508Box: 0 },
      /* (R53: lit only by its television's static) */
      TV508:    { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1, r508Box: 0 }
    };
    let lookNameW = 'ROOM';
    const lookOver = {};
    function lightK(what) { const L = LOOKS_ON[lookNameW] || {}; return lookOver[what] != null ? lookOver[what] : (L[what] != null ? L[what] : 1); }
    function worldLook(name) {
      if (!LOOKS_ON[name]) return false;
      lookNameW = name;
      for (const p of pools) if (p.look) { const k = lightK(p.look); p.m.opacity = p.o0 * k; p.q.visible = k > 0.001; }
      if (things.r508Dark) things.r508Dark.visible = lightK('r508Light') < 0.5 && lightK('r508Box') > 0.5;
      mLampShade508.emissiveIntensity = Math.max(0, Math.min(1, lightK('r508Lamp')));
      skyG.visible = name !== 'DAWN';                                  // (R11) the night's sky, never the morning's
      hazeLook(name);                                                  // (R16) the haze and clouds with it
      return true;
    }
    function worldLight(what, k) { if (k == null) delete lookOver[what]; else lookOver[what] = k; worldLook(lookNameW); }
    const BG_OF = Object.fromEntries(Object.entries(PRESETS).map(([n, P]) => [P.bg, n]));

    /* ================================================================ THE CLOCK over the counter (the plan's 5: 11:40 when the
       knock comes; after midnight in the lobby) and the ceiling fan's turn (`fanAt`: play turns it on its own clock, a film on
       its: a pure function of the time given, v6.4) */
    let clockText = '11:58';
    function wallClockAt(text) {
      clockText = text; const mm = /^(\d+):(\d+)$/.exec(String(text)); if (!mm || !things.clockHands) return;
      const h = +mm[1], m = +mm[2];
      things.clockHands.pm.rotation.x = 2 * Math.PI * m / 60;
      things.clockHands.ph.rotation.x = 2 * Math.PI * ((h % 12) + m / 60) / 12;
    }
    function fanAt(t) { if (things.fan) things.fan.rotation.y = -t * 5.2; }

    /* ================================================================ THE WORLD'S OWN TICK: run by the renderer before each
       drawing of the scene, so it sees the lens the frame is drawn from, in play and in a film alike: each place drawn only
       while the lens stands in it, and the look following the sky */
    const _camW = new THREE.Vector3();
    let pocketW = '';
    function worldTick(cam) {
      cam.getWorldPosition(_camW);
      skyG.position.copy(_camW);                                       // (R11) the sky's dome where the lens is
      const at = _camW.x > 100 ? '2' : _camW.z > 30 ? 'L' : _camW.z < -30 ? '5' : '3';
      /* (build 15: the engine's warm-up (warmGeometry) shows every hidden thing for one frame and turns each back after it.
         When the lens had changed place since the last frame drawn (the opening skipped while it was in the street, play
         beginning in 304), this tick switched the places inside that frame and the warm-up's turning back undid it: 304
         hidden, the fifth floor and 214 shown, pocketW already '3', so nothing put it right and he stood in nothing. The
         place the lens stands in is never rightly hidden: when it is, every place is put right again. Chapters 1 and 2 of
         this episode write theirs every frame and are not caught) */
      const own = at === '2' ? g2 : at === 'L' ? gL : at === '5' ? g5 : g3;
      if (at !== pocketW || !own.visible) { pocketW = at; gL.visible = at === 'L'; g2.visible = at === '2'; g5.visible = at === '5'; g3.visible = at === '3'; }
      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
    }
    /* (R50's code review, F1 of chapter 2: a hook let go only while it is the HEAD of the chain; dispose gives it back while it
       is the head: d_play.js) */
    const prevBR = scene.onBeforeRender;
    const worldBR = function (r, s, cam, rt) {
      if (!alive) { if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR; return prevBR.call(this, r, s, cam, rt); }
      try { worldTick(cam); } catch (e) { console.warn('e5c3 worldTick', e); }
      return prevBR.call(this, r, s, cam, rt);
    };
    scene.onBeforeRender = worldBR;
    worldLook('ROOM');

    /* the world as a run begins (and as reset() puts it back): every door shut but the lifts', every tube on, the curtains
       still, the lift's number at 3 */
    function worldRest() {
      doorOpen(3, 304, 0); doorOpen(5, 508, 0); doorLed(3, 304, false); doorLed(5, 508, false);
      liftDoors(3, 1); liftDoors(5, 1); liftDoors('L', 0);
      liftCall(3, false); liftCall(5, false);
      tubesAll(3, 1); tubesAll(5, 1);
      for (const n of Object.keys(ROOMS)) curtainsAt(n, 0);
      liftNum('3'); wallClockAt('11:40'); fanAt(0);
      for (const k of Object.keys(lookOver)) delete lookOver[k];
      worldLook('ROOM');
    }
    /* (the lobby's lift is a floor of FLOORS too, for liftDoors: its leaves made here like the floors' own) */
    {
      const X = LOB.x, zl = LB.z0;
      const doorsG = new THREE.Group(); gL.add(doorsG);
      const lL = new THREE.Group(), lR = new THREE.Group(); doorsG.add(lL, lR);
      for (const [g, s] of [[lL, -1], [lR, 1]]) { rbox(mSteel, X + s * 0.225, DOOR_H / 2, zl - 0.06, 0.45, DOOR_H - 0.01, 0.03, 0.004); flush(g); g.userData.s = s; }
      const sol = solidBox(0.9, 2.2, 0.06, X, 1.1, zl - 0.06);
      FLOORS.L = { F: 'L', P: LOB, G: gL, tubes: [], doors: {}, lift: { lL, lR, sol, k: -1, btn: B({ color: 0x504a40 }) } };
    }
    worldRest();

    /* ================================================================ WHERE EACH PHASE PUTS HIM AND THE PEOPLE (the plan's 5:
       each phase a save, a Continue lands at its start). `at` is where he stands at the phase's start (ry the lens's turn: 0
       looks -z); a person's station is where that person is while the phase is played (null: not in the place) */
    const Z5 = FL5.z;
    const STATION = {
      /* his room, before the knock: Desmond not here yet */
      room:    { at: { x: WORLD_AT.spawn.x, z: WORLD_AT.spawn.z, ry: WORLD_AT.spawn.ry }, desmond: null, pim: null, lily: null },
      /* the door open: he inside it, Desmond in the corridor before it, facing in */
      knock:   { at: { x: FL3.x + 1.55, z: FL3.z + doorZ(1), ry: Math.PI / 2 }, desmond: { x: FL3.x + 0.05, z: FL3.z + doorZ(1) + 0.15, ry: Math.PI / 2 }, pim: null, lily: null },
      /* out of the lift on the fifth floor: Desmond a step ahead, going toward 508 */
      fifth:   { at: { x: FL5.x, z: Z5 + CAR.z0 + 0.7, ry: 0 }, desmond: { x: FL5.x + 0.15, z: Z5 + 1.6, ry: Math.PI }, pim: null, lily: null },
      /* BACK AWAY: he before 508, looking at its doorway; Desmond at the lift, jabbing its button */
      retreat: { at: { x: FL5.x + 0.05, z: Z5 + doorZ(3) + 2.0, ry: -0.42 }, desmond: { x: FL5.x + 0.45, z: Z5 + COR.zl - 0.45, ry: Math.PI }, pim: null, lily: null },
      /* the lobby's lift as its doors open: he and Desmond in it, looking out; Pim at her counter */
      lift:    { at: { x: LOB.x - 0.2, z: LB.z0 - 0.95, ry: Math.PI }, desmond: { x: LOB.x + 0.35, z: LB.z0 - 1.05, ry: 0 }, pim: { x: PIM_AT, z: (COUNTER.z0 + COUNTER.z1) / 2 + 0.4, ry: Math.PI / 2 }, lily: null },
      /* (the films' own: the lobby at night with Pim at the counter) */
      lobby:   { pim: { x: PIM_AT, z: (COUNTER.z0 + COUNTER.z1) / 2 + 0.4, ry: Math.PI / 2 } }
    };
    /* THE FILMS' PLACES (the plan's 10): an eye and the point it looks at */
    const FILMPLACE = {
      street:  { eye: [LOB.x + 1.2, GY_ROAD + 1.55, ST.mart - 1.2], at: [LOB.x + 0.6, 5.0, LOB.z + 2.5] },        // across the road at the minimart's door
      spirit:  { eye: [LOB.x + 3.0, 1.45, LOB.z + 5.6], at: [LOB.x + 3.4, 1.25, LOB.z + 3.9] },                   // the spirit house at its own height
      glass:   { eye: [LOB.x - 0.7, 1.5, LOB.z + 4.0], at: [LOB.x - 4.0, 1.25, LOB.z - 4.0] },                    // through the glass: Pim at the counter, the television's light
      liftUp:  { eye: [FL3.x, EYE, FL3.z + CAR.z1 - 0.35], at: [FL3.x, 2.2, FL3.z + COR.zl] },                    // in the car, its number over the doors
      room:    { eye: [FL3.x + 5.3, EYE, FL3.z - 2.9], at: [FL3.x + 3.2, 0.7, FL3.z - 5.6] },                     // 304: the beds, his bag, the lamp
      window:  { eye: [FL3.x + 5.0, EYE, FL3.z - 4.4], at: [FL3.x + 30, 3.0, FL3.z - 13.5] },                     // 304's window: the town and the far chedi (20 degrees left of straight out: townKit)
      door508: { eye: [FL5.x - 0.2, EYE, Z5 + doorZ(3) + 1.8], at: [FL5.x + 0.95, 1.3, Z5 + doorZ(3)] },          // before 508's door
      hall5:   { eye: [FL5.x, EYE, Z5 + 2.4], at: [FL5.x, 1.4, Z5 + COR.ze] },                                    // down the fifth floor from the lift
      car5:    { eye: [FL5.x - 0.2, EYE, Z5 + CAR.z1 - 0.45], at: [FL5.x, 1.5, Z5 + COR.zl - 1.0] },              // in the car on the fifth floor, looking out
      carL:    { eye: [LOB.x - 0.2, EYE, LB.z0 - 1.1], at: [LOB.x - 2.0, 1.35, LOB.z - 4.0] },                    // the lobby's car, its doors opening on Pim
      counter: { eye: [LOB.x - 2.4, EYE, LOB.z - 3.0], at: [PIM_AT, 1.4, LOB.z - 3.6] },               // at the counter
      sofas:   { eye: [LOB.x - 0.4, 1.35, LOB.z - 1.2], at: [LOB.x + 1.7, 0.75, LOB.z - 4.0] },                    // the lobby at one in the morning
      corner:  { eye: [LOB.x + 3.7, 1.18, LOB.z + 1.12], at: [LOB.x + 3.7, 0.85, LOB.z - 0.2] },                   // the breakfast corner (D): his chair, across the table to Lily's
      r214:    { eye: [R214.x + 5.3, EYE, R214.z - 2.9], at: [R214.x + 3.2, 0.7, R214.z - 5.6] },                  // 214, the light on
      r508:    { eye: [FL5.x + 1.6, EYE, Z5 + doorZ(3)], at: [FL5.x + 5.0, 1.1, Z5 + doorZ(3) + 1.2] }             // inside 508 (D)
    };
    /* where the walk test starts from (the spawn and the fifth floor's lift, where the ride up puts him), what he may walk
       in (stage.keepIn: his room, the third floor's corridor and lift, the fifth floor's), and the grounds a phase changes */
    const ARRIVALS = [{ what: 'the fifth floor, out of the lift', x: STATION.fifth.at.x, z: STATION.fifth.at.z },
                      { what: "the lobby's lift (the lift's film carries him down)", x: STATION.lift.at.x, z: STATION.lift.at.z }];
    /* (the decision's anchor is behind a scene change: reached from the fifth floor's lift, the film the teleport) */
    const PILE_VIA = { what: "the fifth floor's lift (its film carries him down to the lobby's)", x: STATION.fifth.at.x, z: STATION.fifth.at.z };
    const KEEP = { what: 'the two floors he walks (304, the corridors, the lifts)', boxes: [
      { minX: FL3.x + COR.x0, maxX: FL3.x + COR.x1, minZ: FL3.z + COR.ze, maxZ: FL3.z + CAR.z1 },
      { minX: FL3.x + COR.x1, maxX: FL3.x + RIN.x0, minZ: FL3.z + doorZ(1) - DOOR_W / 2, maxZ: FL3.z + doorZ(1) + DOOR_W / 2 },
      { minX: FL3.x + RIN.x0, maxX: FL3.x + RIN.x1, minZ: FL3.z + BAYS[1][1] + 0.06, maxZ: FL3.z + BAYS[1][0] - 0.06 },
      { minX: FL5.x + COR.x0, maxX: FL5.x + COR.x1, minZ: FL5.z + COR.ze, maxZ: FL5.z + CAR.z1 },
      { minX: LOB.x + CAR.x0, maxX: LOB.x + CAR.x1, minZ: LB.z0 - 0.12 - 1.6, maxZ: LB.z0 + 0.6 } ] };
    /* (the later grounds: c_play.js fills `enter`, as the play's phases put the world there) */
    const GROUNDS = [];
    /* the sky stands where the lens is (each pocket its own) */
    function worldSkyAt() { return { x: yaw.position.x, z: yaw.position.z }; }
    /* (the world's hotspots are the play's: c_play.js hotspots) */
    function worldHotspots(list) { return list; }
    const WORLD = { things, look: worldLook, light: worldLight, rest: worldRest, doorOpen, doorLed, doorReader, liftDoors, liftCall, liftNum, tubeK, tubesAll, curtainsAt,
                    clock: wallClockAt, fanAt, mistAt, tv508, mist508, FLOORS, ROOMS,
                    place: { FL3, FL5, LOB, R214, COR, BAYS, CAR, RIN, LB, COUNTER, ST, doorZ },
                    state: () => ({ look: lookNameW, over: Object.assign({}, lookOver), clock: clockText, pocket: pocketW, waiting: [...waiting],
                                    doors: { '304': FLOORS[3].doors['304'].k, '508': FLOORS[5].doors['508'].k },
                                    lifts: { 3: FLOORS[3].lift.k, 5: FLOORS[5].lift.k, L: FLOORS.L.lift.k } }) };

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as episode 4 and
       episode 5's chapters have them) */
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function noMip(THREE, t) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v31.0/parts/c_cast.js)
       Three people made here end to end his way (the plan's 4; R35 to R55 of episode 5 chapter 1: a reference in his A pose,
       measured; Meshy's model with no pose setting; rigged at Meshy with NO finger bones; Meshy's own takes on each one's
       own rig, played as they come; no code pass on their hands, `P.ht = null`): ONE BODY EACH, so nothing is cast twice.
         cast.desmond  DESMOND, the devotee (Singaporean Chinese, mid forties, glasses, a plain T-shirt, shorts, the hotel's
                       slippers): at his door, in the lift, on the fifth floor, at the lift through BACK AWAY, in the lobby
         cast.pim      PIM, the night receptionist (Thai, late forties, the hotel's pale blouse and its name badge): at her
                       counter
         cast.lily     AUNTIE LILY, a devotee in her sixties (ending B's night, ending D's breakfast)
       Each a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the play's wall clock
       (take, hold, rest, talk). Their story's importance gives each the full body within 2.2 m (v26.5: `skins`). Nobody is
       a block figure: a body is not drawn at all until its model has landed (v21.16). */

    /* ---------------------------------------------------------------- THE COPIED LAWS THE PEOPLE'S MACHINERY READS
       (episode 5 chapter 1's, as it stands: assemble.py pins its sha1): Grandmaster Pho's posture numbers and looks (he is
       not in this chapter; the machinery names them), chapter 3's numbers for a body seated cross-legged */
    /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen
       during gameplay"). WRITTEN BY tools/phoflecks.py from assets/pho.glb (sha1 df95bef025b1958c22e20c8e05493e17b86461a8), never by hand:
       48 islands of skin colour lying inside the white of his robe in his body sheet (4096 x 4096), each on a piece of
       robe the game draws (never a piece of skin: build 21z), each grown by 4 texels, and 1350 patches of the empty
       texels beside the robe that hold skin colour (build 24), as runs [row, first cell, cells] of a 1024 x 1024 mask,
       each in the colour of the robe round it (sRGB).
       c_scast.js lookD paints them once and lays them over his sheet; his file is unchanged. */
    const PHO_FLECKS = { size: 1024, f: [
      [254, 253, 246, [21,156,3,22,155,5,23,155,5,24,156,4,25,156,4,26,156,4,27,156,3]],
      [252, 247, 238, [63,898,3,64,898,3,65,898,3,66,899,1]],
      [254, 253, 243, [74,246,4,75,245,6,76,245,6,77,245,7,78,245,7,79,246,6,80,246,6,81,245,7,82,245,7,83,244,8,84,244,9,85,244,9,86,244,9,87,246,7,88,246,7,89,246,8,90,247,6,91,249,4]],
      [254, 253, 241, [87,243,3,88,243,3,89,243,3,90,243,4,91,244,2]],
      [252, 252, 239, [87,891,2,88,890,3,89,890,4,90,890,4,91,890,4,92,891,2]],
      [254, 252, 243, [92,250,3,93,249,5,94,249,5,95,249,5,96,250,4,97,250,3]],
      [221, 219, 216, [94,750,2,95,748,5,96,747,5,97,746,7,98,745,8,99,745,8,100,745,8,101,744,9,102,745,8,103,746,1,103,751,2]],
      [251, 248, 243, [95,180,3,96,179,4,97,178,6,98,178,7,99,179,7,100,181,4,101,182,2]],
      [239, 237, 228, [105,736,3,106,735,5,106,742,1,107,735,9,108,735,10,109,735,10,110,735,9,111,735,8,112,736,6,113,737,5,114,738,4]],
      [252, 251, 243, [206,149,5,207,149,6,208,148,8,209,147,9,210,146,10,211,146,11,212,147,10,213,149,8,214,149,8,215,149,8,216,150,6,217,151,5,218,152,4,219,153,2]],
      [226, 225, 223, [237,955,2,238,954,4,239,953,5,240,952,6,241,952,6,242,952,6,243,953,5,244,953,5,245,954,2]],
      [223, 219, 217, [288,953,8,289,952,10,290,952,10,291,952,10,292,952,9,293,956,1]],
      [253, 251, 245, [309,335,1,310,334,4,311,334,5,312,333,6,313,333,5,314,333,4,315,334,1]],
      [254, 253, 248, [315,331,3,316,330,4,317,329,5,318,329,5,319,328,6,320,329,3]],
      [238, 236, 232, [350,967,3,351,967,6,352,967,6,353,967,6,354,967,7,355,968,5,356,970,2]],
      [251, 250, 244, [358,84,3,359,81,7,360,80,8,361,80,8,362,80,7,363,80,7,364,80,6,365,81,4]],
      [249, 246, 241, [371,1016,2,372,1016,3,373,1016,2]],
      [254, 251, 246, [410,4,3,411,3,6,412,3,7,413,3,7,414,4,6,415,5,5,416,6,3,417,6,3]],
      [255, 253, 247, [418,6,3,419,5,5,420,5,5,421,5,5,422,5,5,423,6,4,424,7,3,425,8,1]],
      [253, 251, 246, [522,925,5,523,924,7,524,924,6,525,924,5,526,924,5,527,926,1]],
      [253, 251, 246, [530,925,5,531,925,6,532,925,5,533,925,4,534,926,2]],
      [247, 246, 236, [568,922,4,569,922,5,570,921,6,571,922,5,572,922,5,573,918,3,573,922,6,574,917,11,575,918,10,576,918,9,577,918,9,578,918,9,579,918,9,580,918,8,581,917,10,582,917,10,583,917,6,583,924,3,584,917,10,585,917,10,586,917,10,587,918,9,588,918,10,589,920,8,590,920,7,591,919,8,592,919,8,593,920,7,594,920,7,595,920,7,596,920,7,597,920,6,598,920,5,599,921,4,600,920,4,601,920,5,602,920,5,603,921,4,604,922,2]],
      [229, 229, 227, [571,732,1,572,731,3,573,731,3,574,730,4,575,730,4,576,731,2]],
      [241, 237, 234, [594,718,2,595,717,4,596,717,4,597,718,2]],
      [212, 205, 202, [598,282,2,599,281,3,600,282,1]],
      [254, 252, 242, [599,918,3,600,917,3,601,917,3,602,917,3,603,917,3]],
      [254, 253, 245, [605,919,1,606,918,3,607,917,5,608,917,5,609,917,5,610,917,5,611,917,5,612,917,5,613,917,5,614,917,5,615,917,5,616,918,4,617,918,4,618,919,3]],
      [254, 253, 243, [607,922,3,608,922,4,609,922,4,610,922,4,611,922,4,612,922,4,613,922,4,614,922,3,615,922,2]],
      [254, 254, 244, [607,234,3,608,233,5,609,232,6,610,231,6,611,229,7,612,227,8,613,226,9,614,226,7,615,225,7,616,223,7,617,221,8,618,220,9,619,219,10,620,218,11,621,216,12,622,215,12,623,215,11,624,215,9,625,217,5,626,218,4,627,218,3]],
      [231, 227, 225, [610,717,5,611,716,6,612,716,6,613,717,1]],
      [253, 253, 242, [610,252,1,611,251,3,612,246,2,612,250,4,613,245,8,614,245,8,615,245,7,616,245,7,617,244,8,618,244,8,619,244,7,620,244,7,621,244,6,622,244,5,623,243,6,624,242,7,625,242,8,626,242,9,627,242,9,628,242,9,629,242,8,630,242,7,631,243,6,632,247,1]],
      [254, 254, 244, [612,235,1,613,235,2,614,233,4,615,233,3]],
      [253, 252, 243, [615,232,1,616,230,4,617,229,4,618,229,3,619,229,2,620,229,1]],
      [202, 196, 195, [619,266,5,620,266,6,621,266,6,622,265,7,623,264,9,624,263,10,625,261,12,626,260,13,627,260,14,628,259,14,629,260,13,630,261,12,631,262,11,632,261,12,633,262,2]],
      [254, 253, 244, [620,922,3,621,921,4,622,921,9,623,920,10,623,931,3,624,919,16,624,936,2,625,919,20,626,919,20,627,919,20,628,920,18,629,920,14,630,920,12,631,920,12,632,920,12,633,919,12,634,918,12,635,918,11,636,918,9,637,918,6,638,919,5,639,919,5,640,919,4,641,920,3]],
      [249, 249, 239, [626,205,1,626,208,3,627,203,9,628,203,9,629,202,10,630,203,8,631,204,6,632,205,3]],
      [250, 249, 239, [642,913,2,643,912,4,644,911,5,645,911,4,646,912,2]],
      [220, 222, 223, [675,925,2,676,924,4,677,925,3,678,925,2]],
      [236, 235, 233, [689,1006,2,690,1004,5,691,1003,6,692,1003,6,693,1003,6,694,1003,5,695,1006,2]],
      [215, 209, 210, [706,1007,3,707,1006,5,708,1007,3]],
      [207, 200, 204, [708,1006,1,709,1007,2]],
      [232, 235, 228, [886,204,2,887,203,4,888,204,3,889,205,1]],
      [232, 231, 227, [893,375,3,894,375,4,895,376,3,896,376,3,897,376,3]],
      [220, 222, 221, [896,402,1,897,401,3,898,401,3]],
      [233, 232, 230, [918,367,2,919,366,4,920,366,4,921,366,4,922,366,4,923,366,4,924,367,2]],
      [240, 239, 230, [933,391,1,934,390,5,935,388,8,936,388,8,937,388,8,938,387,8,939,385,10,940,384,11,941,384,11,942,385,9,943,385,10,944,385,11,945,385,11,946,385,12,947,385,12,948,386,11,949,385,10,950,385,10,951,385,10,952,385,10,953,385,10,954,385,10,955,385,10,956,385,10,957,385,8,958,386,7,959,387,7,960,387,6,961,391,1]],
      [237, 236, 227, [934,385,4,935,384,4,936,384,4,937,384,4,938,384,3]],
      [253, 251, 247, [956,485,3,957,485,5,958,485,6,959,485,6,960,486,5,961,486,4]],
      [255, 254, 255, [0,93,1,1,93,1]],
      [252, 255, 253, [0,171,2,1,171,2,2,172,2,3,172,2,4,172,2,5,173,1,6,173,1,7,173,1,8,173,1]],
      [255, 255, 253, [0,260,1,1,260,2]],
      [253, 254, 249, [1,246,2,2,245,2,3,245,3,4,246,2,5,246,2,6,246,2,7,246,2,8,246,2]],
      [253, 255, 255, [1,128,1,2,127,2,3,128,1,4,128,1]],
      [253, 255, 255, [1,167,2,2,167,2,3,167,2,4,167,2,5,167,2,6,168,1,7,168,1,8,168,2,9,168,2,10,168,1]],
      [255, 254, 253, [1,328,2,2,328,2,3,327,3,4,327,2,5,327,2,6,327,2,7,327,2,8,327,2,9,327,4,10,327,5]],
      [255, 253, 253, [1,435,1,2,435,1,3,435,1,4,435,2,5,435,2,6,435,3,7,435,3,8,435,2,9,435,3,10,436,2]],
      [255, 254, 249, [1,102,2,2,102,3,3,102,3,4,102,2,5,102,2,6,102,2,7,102,2,8,102,2,9,103,1]],
      [250, 253, 249, [1,12,1]],
      [254, 254, 253, [1,463,1,2,462,2,3,462,3,4,463,2,5,463,2,6,463,2,7,462,3,8,463,2,9,462,2]],
      [246, 244, 244, [2,295,1,3,294,2,4,294,2,5,294,2,6,294,2,7,294,2,8,294,2,9,294,2,10,294,1]],
      [251, 255, 252, [2,421,2,3,421,1]],
      [252, 252, 252, [2,431,1,3,431,1,4,431,2,5,431,2,6,431,2,7,431,2,8,431,2]],
      [251, 251, 251, [2,550,1,3,547,1,3,549,2,4,547,4,5,548,3,6,549,2,7,550,1,8,549,2,9,549,2]],
      [253, 253, 251, [2,612,1,3,612,2,4,612,2,5,612,2,6,612,2,7,612,2,8,612,2,9,612,2,10,611,2]],
      [255, 253, 246, [2,475,1,3,474,2]],
      [254, 254, 253, [2,483,1,3,482,2,4,482,4,5,482,3,6,482,2,7,482,2,8,482,2,9,482,2,10,481,3,11,481,2,12,481,3,13,482,2,14,482,2,15,480,4,16,480,4]],
      [254, 255, 253, [2,530,1,3,530,1,4,529,2,5,529,2,6,529,2,7,529,2,8,529,1]],
      [253, 253, 252, [2,617,2,3,615,4,4,615,5,5,615,2,5,618,2,6,615,5,7,615,5,8,615,2,8,618,2,9,615,6,10,615,4]],
      [255, 254, 254, [3,9,1]],
      [253, 254, 253, [3,372,3,4,372,3,5,372,3,6,372,3,7,372,2,8,372,1]],
      [254, 254, 254, [3,396,2]],
      [255, 255, 252, [3,467,1]],
      [253, 255, 255, [3,52,2,4,52,1,5,52,1]],
      [252, 255, 253, [3,57,2,4,57,1]],
      [254, 253, 252, [3,97,1,4,97,2,5,96,3,6,96,1,6,98,1]],
      [253, 254, 253, [3,290,2,4,290,3,5,290,3,6,290,3,7,290,3,8,290,3,9,290,3,10,289,2]],
      [229, 225, 225, [3,333,2,4,332,3]],
      [255, 255, 254, [3,362,1]],
      [253, 255, 255, [3,393,1]],
      [253, 255, 255, [3,634,1,4,634,1]],
      [253, 255, 255, [3,35,1,4,35,1]],
      [254, 255, 252, [3,112,2,4,112,3,5,112,3,6,112,3,7,112,3,8,111,4,9,111,1]],
      [254, 255, 254, [3,262,2,4,262,2,5,262,2,6,262,2,7,262,2,8,262,2,9,262,2,10,259,4]],
      [198, 198, 192, [3,411,1,4,411,1,5,411,1,6,410,2,7,410,2,8,410,2]],
      [254, 254, 254, [3,145,1,4,143,3,5,143,2,6,143,2,7,143,2,8,143,3,9,144,1]],
      [252, 252, 251, [3,182,1,4,182,2,5,182,3,6,183,2,7,183,2,8,183,2,9,183,2]],
      [250, 252, 248, [3,287,1,4,286,2]],
      [252, 255, 254, [3,323,1,4,323,3,5,324,2,6,324,3,7,325,2,8,325,2,9,325,2,10,324,2]],
      [255, 255, 255, [3,445,2,4,445,1]],
      [253, 255, 255, [3,505,1,4,505,1,5,505,1]],
      [252, 255, 254, [3,591,1,4,591,1]],
      [255, 252, 248, [3,780,1,4,780,3,5,780,3,6,781,2,7,781,1,8,780,2,9,781,1]],
      [251, 254, 254, [3,821,1,4,820,2,5,820,2,6,820,2,7,820,2,8,820,2,9,820,2]],
      [254, 254, 249, [3,969,1,4,967,5,5,967,5,6,967,2,6,970,2,7,967,2,7,970,2,8,967,2,8,970,2,9,967,2]],
      [251, 253, 253, [4,135,2,5,136,2,6,136,2]],
      [255, 255, 254, [4,219,1,5,218,2,6,218,2,7,218,2,8,218,2]],
      [214, 213, 217, [4,309,3,5,310,3,6,311,2,7,311,2,8,310,3,9,305,1,9,307,5,10,305,6]],
      [255, 255, 255, [4,345,1]],
      [218, 214, 214, [4,478,3,5,479,2,6,480,1]],
      [255, 254, 252, [4,526,2,5,526,2,6,526,2,7,526,2,8,526,2,9,526,3,10,526,3]],
      [255, 255, 255, [4,761,1]],
      [253, 255, 255, [4,866,1,5,867,1]],
      [252, 255, 252, [4,1008,2,5,1008,1]],
      [255, 255, 255, [4,19,1,5,19,1]],
      [254, 255, 253, [4,252,1,5,252,2,6,252,2,7,252,2,8,252,2,9,252,2]],
      [254, 254, 244, [4,401,2,5,401,2,6,401,3,7,402,2]],
      [233, 234, 230, [4,414,2,5,414,3,6,414,3,7,414,3,8,415,2,9,415,2,10,416,1]],
      [255, 254, 251, [4,514,2,5,514,2,6,514,2,7,513,3,8,513,3,9,513,3,10,514,2]],
      [253, 255, 253, [4,534,1,5,533,1]],
      [254, 254, 251, [4,539,2,5,539,2,6,539,3,7,539,4,8,539,4,9,540,1,9,542,1]],
      [255, 255, 255, [4,569,1]],
      [255, 255, 255, [4,607,1]],
      [255, 255, 255, [4,624,1,5,624,1]],
      [248, 253, 252, [4,700,1]],
      [255, 255, 255, [4,749,1]],
      [209, 207, 205, [4,769,4,5,769,3,6,771,1]],
      [251, 254, 247, [4,979,1,5,978,2,6,978,1]],
      [255, 254, 251, [4,991,3,5,992,2,6,992,2,7,992,2,8,992,2,9,989,5,10,989,4,11,989,2,12,989,2]],
      [254, 255, 251, [4,1013,1,5,1013,2,6,1013,4,7,1013,4,8,1015,4,9,1015,5]],
      [253, 254, 250, [4,14,3,5,14,3,6,14,3,7,14,3,8,14,2,9,14,2]],
      [254, 255, 254, [4,681,1,5,680,3,6,680,2,7,680,2,8,680,2]],
      [255, 255, 253, [4,805,1,5,805,3,6,805,3,7,805,3,8,805,3,9,806,1]],
      [253, 255, 255, [4,813,2,5,813,2,6,813,1,7,813,1,8,813,1]],
      [255, 254, 254, [4,832,1,5,832,2,6,832,2,7,832,2,8,830,4,9,830,4,10,832,2]],
      [253, 254, 253, [4,895,2,5,895,2,6,895,2,7,895,2,8,895,2]],
      [252, 254, 254, [4,929,3,5,929,3,6,930,1]],
      [255, 255, 252, [4,84,1,5,83,2]],
      [254, 254, 253, [4,658,1,5,658,2,6,657,3,7,659,1,8,659,1,9,659,3,10,659,3,11,660,2,12,660,2,13,660,3,14,660,3,15,661,4,16,662,3,17,663,2,18,663,2,19,663,2,20,663,2,21,663,2,22,663,2,23,663,2]],
      [241, 241, 241, [4,836,1,5,836,1]],
      [254, 254, 252, [4,925,1,5,924,2,6,924,2,7,925,1,8,924,2,9,924,4,10,925,3]],
      [253, 255, 253, [4,946,1,5,946,1]],
      [245, 235, 243, [5,517,2]],
      [254, 255, 253, [5,795,2,6,795,2,7,795,2,8,795,2,9,795,4,10,795,6,11,795,2,11,799,3,12,795,2,12,799,3,13,795,3,13,799,3,14,796,2,14,799,2,15,796,5,16,796,4]],
      [239, 238, 241, [5,879,2,6,879,2]],
      [254, 254, 254, [5,917,2,6,918,1,7,918,1,8,918,1]],
      [255, 255, 254, [5,982,2,6,982,2,7,983,1]],
      [254, 254, 254, [5,668,1]],
      [254, 255, 254, [5,710,2,6,709,3,7,709,3,8,710,2,9,710,2,10,710,2]],
      [255, 255, 255, [5,849,1]],
      [254, 254, 250, [5,883,2,6,883,2,7,883,2,8,883,2,9,883,3,10,884,2,11,883,3,12,884,2,13,883,3,14,883,3,15,883,2,16,883,3,17,883,3,18,884,2,19,884,2]],
      [248, 250, 249, [5,889,2,6,889,2]],
      [255, 255, 255, [5,622,1]],
      [253, 255, 254, [5,800,2,6,800,2,7,800,2,8,800,2,9,800,2]],
      [252, 253, 253, [5,823,2,6,823,2,7,823,2,8,823,2,9,823,3,10,823,2]],
      [254, 253, 252, [5,951,1,6,950,2,7,951,2,8,951,1]],
      [253, 255, 255, [5,965,1,6,965,1]],
      [255, 252, 250, [5,999,1]],
      [254, 255, 248, [6,976,1]],
      [255, 254, 254, [6,988,2,7,989,1,8,987,3,9,987,2]],
      [255, 255, 255, [6,830,1,7,830,1]],
      [252, 254, 254, [6,942,2,7,942,2]],
      [179, 169, 170, [6,197,1,7,197,2,8,197,1,9,197,2,10,197,2]],
      [255, 255, 255, [6,596,1,7,596,1]],
      [253, 252, 251, [6,357,1,7,356,3,8,356,3]],
      [253, 253, 253, [6,953,2,7,953,2,8,953,2]],
      [255, 255, 254, [7,500,2,8,500,2,9,500,2,10,501,1]],
      [255, 254, 251, [7,622,1]],
      [254, 254, 254, [7,667,3,8,667,3,9,667,4,10,668,1,11,668,1]],
      [254, 254, 252, [7,418,1,8,418,2,9,418,2,10,418,2]],
      [253, 255, 253, [7,83,2,8,82,3,9,82,1]],
      [199, 191, 183, [7,272,1,8,270,3,9,269,4,10,269,2]],
      [171, 167, 164, [7,467,1]],
      [251, 255, 250, [8,625,2]],
      [253, 254, 253, [8,771,1]],
      [253, 255, 255, [8,964,2]],
      [252, 254, 250, [8,4,1,9,3,2]],
      [252, 255, 254, [8,685,2,9,685,2,10,686,1]],
      [238, 241, 240, [8,835,1]],
      [242, 242, 241, [8,859,1,9,859,1]],
      [253, 254, 253, [8,8,2,9,6,4,10,6,4,11,6,3,12,6,6,13,6,1,13,8,3]],
      [255, 255, 253, [8,318,2,9,319,1]],
      [254, 255, 254, [8,596,2,9,597,2,10,597,2]],
      [255, 255, 254, [9,951,2]],
      [237, 233, 230, [8,478,1,9,477,2]],
      [254, 255, 252, [9,675,7,10,674,8]],
      [255, 255, 253, [9,65,5,10,65,5]],
      [252, 252, 252, [9,212,2,10,212,2]],
      [252, 255, 255, [9,635,2,10,635,2]],
      [226, 227, 229, [9,742,1,10,742,1]],
      [252, 250, 248, [9,749,1]],
      [243, 238, 235, [9,25,3,10,24,4]],
      [253, 255, 255, [9,43,1,10,43,2]],
      [255, 254, 253, [9,141,2,10,141,3]],
      [254, 255, 255, [9,313,4,10,311,5]],
      [255, 255, 253, [9,563,1,10,563,1]],
      [254, 254, 251, [9,580,2,10,580,2]],
      [255, 253, 254, [9,639,3,10,639,3]],
      [252, 255, 255, [9,647,2,10,647,2]],
      [253, 254, 254, [9,703,3,9,707,1,10,703,6,11,707,2,12,707,2,13,707,2,14,707,2,15,707,2,16,707,2,17,707,2,18,707,2,19,707,2,20,708,2,21,708,2,22,708,2]],
      [249, 248, 247, [9,898,5,10,898,6]],
      [255, 255, 255, [9,1013,2,10,1013,1]],
      [248, 248, 248, [9,87,4,10,87,4]],
      [254, 254, 252, [9,139,2,10,139,2]],
      [253, 255, 255, [9,151,2,10,151,3]],
      [254, 255, 253, [9,224,2,10,224,3,11,225,2,12,225,2,13,225,2,14,225,2,15,225,2,16,225,2,17,226,1,18,226,1,19,226,1,20,226,1,21,226,1,22,226,1]],
      [253, 255, 255, [9,346,1]],
      [252, 255, 255, [9,367,1]],
      [253, 255, 253, [9,503,2,10,503,2,10,508,1,11,503,2,11,507,2,12,504,2,12,507,2,13,504,2,13,507,2,14,504,5,15,505,4,16,507,2]],
      [254, 253, 255, [9,590,1,10,590,1]],
      [252, 255, 253, [9,914,2,10,913,3]],
      [254, 254, 252, [9,948,2,10,947,3]],
      [252, 254, 255, [9,12,1,10,12,1]],
      [254, 255, 254, [9,36,2,10,36,3,11,38,1,12,37,2,13,37,2,14,37,2,15,37,2,16,37,1,17,37,1]],
      [253, 255, 255, [9,45,1,10,45,1]],
      [254, 254, 254, [9,54,1]],
      [255, 255, 255, [9,99,1,10,99,4]],
      [254, 254, 252, [9,109,2]],
      [255, 253, 255, [9,115,1,10,115,1]],
      [255, 255, 255, [9,301,1]],
      [255, 255, 255, [9,317,1,10,316,1]],
      [198, 198, 200, [9,443,1]],
      [254, 254, 252, [9,481,1]],
      [255, 255, 253, [9,485,1]],
      [255, 255, 251, [9,559,1,10,559,1]],
      [254, 255, 253, [9,567,2,10,567,2,11,567,2,12,567,2,13,567,2,14,567,3,15,567,3,16,567,3,17,569,1]],
      [253, 255, 253, [9,701,1,10,698,4]],
      [255, 254, 253, [9,729,1,10,724,2,10,728,2,11,724,2,11,728,2,12,723,3,12,728,2,13,723,3,13,728,2,14,723,3,14,728,2,15,724,6,16,725,3]],
      [255, 253, 254, [9,759,2]],
      [253, 255, 254, [9,776,3,10,774,5]],
      [253, 255, 255, [9,792,1]],
      [253, 255, 252, [9,880,1,10,879,2,11,879,1]],
      [255, 255, 255, [9,922,1,10,921,2]],
      [253, 254, 254, [9,964,1,10,963,2,11,963,3,12,964,2,13,964,3,14,965,2]],
      [254, 254, 255, [9,999,1,10,999,1]],
      [246, 246, 234, [10,30,1]],
      [252, 249, 240, [10,33,1,11,33,2]],
      [255, 255, 255, [10,103,1]],
      [242, 243, 242, [10,180,5,11,182,2,12,182,2,13,182,2,14,182,1,15,182,1,16,182,1,17,182,1]],
      [251, 254, 250, [10,188,2]],
      [255, 255, 255, [10,240,1]],
      [255, 255, 252, [10,420,1]],
      [255, 255, 253, [10,424,1]],
      [255, 255, 253, [10,426,1]],
      [254, 254, 254, [10,571,3]],
      [255, 254, 253, [10,592,2,11,592,2,12,592,2,13,592,2,14,591,3,15,590,3,16,590,2,17,589,1]],
      [255, 255, 253, [10,621,1]],
      [252, 252, 249, [10,642,3,11,642,2,12,641,3,13,641,2,14,642,1]],
      [253, 255, 253, [10,657,2,11,657,3,12,658,2,13,658,2,14,658,2,15,658,2,16,658,2,17,658,2,18,658,2,19,658,2,20,658,2,21,658,3,22,659,2]],
      [250, 250, 251, [10,730,2,11,730,2,12,730,2,13,731,2,14,731,1]],
      [255, 253, 254, [10,759,1]],
      [255, 255, 255, [10,773,1]],
      [254, 254, 254, [10,875,1]],
      [252, 255, 254, [10,1004,6]],
      [255, 255, 253, [10,62,1]],
      [253, 255, 255, [10,104,2]],
      [249, 253, 253, [10,165,2,11,165,2,12,165,2,13,165,1]],
      [255, 255, 253, [10,387,1]],
      [255, 255, 253, [10,551,1]],
      [255, 255, 254, [10,565,1]],
      [252, 251, 254, [10,631,1]],
      [251, 253, 255, [10,720,1]],
      [254, 255, 250, [10,757,1]],
      [253, 246, 246, [10,783,1]],
      [255, 255, 253, [10,788,1]],
      [252, 255, 252, [10,841,2]],
      [251, 255, 254, [10,851,1]],
      [246, 246, 246, [10,888,5]],
      [253, 255, 253, [10,912,1]],
      [255, 255, 255, [10,958,1]],
      [255, 255, 254, [10,976,4,11,976,1,12,975,3,13,976,2,14,976,2,15,976,2,16,975,3,17,975,2]],
      [253, 255, 255, [10,985,1]],
      [255, 254, 255, [10,986,1]],
      [253, 255, 253, [10,11,1]],
      [253, 255, 255, [10,178,1]],
      [254, 255, 253, [11,310,1,12,309,2,13,309,2,14,309,2,15,310,1,16,310,2,17,310,2,18,310,2,19,310,2,20,310,2,21,310,2,22,310,2,23,311,2,24,311,4,25,312,3]],
      [253, 255, 254, [10,451,1,11,450,2,12,450,2,13,450,2,14,451,1,15,450,2,16,450,2,17,450,2,18,450,2,19,450,2,20,451,1]],
      [255, 255, 255, [10,538,1]],
      [252, 255, 253, [10,564,1]],
      [255, 253, 254, [10,758,1]],
      [254, 255, 253, [10,825,4,11,825,2,11,828,2,12,825,2,12,828,3,13,825,2,13,829,2,14,825,2,14,829,2,15,825,2,15,829,2,16,825,2,16,829,2,17,825,2,17,828,3,18,825,2,18,828,2,19,825,2]],
      [255, 255, 255, [10,886,2]],
      [253, 255, 254, [11,979,2,12,979,2,13,978,3,14,978,2,15,978,3,16,979,2,17,979,2,18,979,1]],
      [253, 255, 255, [10,984,1]],
      [253, 255, 255, [10,179,1]],
      [251, 255, 255, [10,204,2]],
      [252, 255, 254, [10,337,1,11,337,1]],
      [255, 255, 255, [10,493,1]],
      [253, 255, 253, [10,519,1]],
      [255, 255, 254, [11,864,1]],
      [253, 255, 255, [11,49,1]],
      [252, 255, 255, [11,62,1]],
      [255, 252, 249, [11,65,4,12,65,4,13,67,3,14,68,2]],
      [255, 255, 253, [11,255,1]],
      [253, 254, 254, [11,179,1,12,179,1,13,179,1,14,179,1,15,178,2,16,178,2,17,178,2,18,178,2,19,178,2,20,178,2,21,178,2,21,182,2,22,178,2,22,182,2,23,178,2,23,182,2,24,179,5,25,180,4,26,181,3,27,183,1]],
      [255, 255, 255, [11,486,1,12,486,1]],
      [252, 255, 254, [11,553,1,12,553,2,13,553,2,14,553,2,15,553,2,16,553,5,17,553,6,18,557,1]],
      [247, 243, 232, [11,26,1,12,25,2,13,25,3,14,25,2,15,25,3,16,26,2]],
      [255, 254, 255, [11,608,1]],
      [252, 255, 253, [11,669,1]],
      [200, 201, 196, [11,860,1]],
      [255, 254, 253, [12,149,2,13,149,3,14,149,3,15,150,2,16,150,1]],
      [254, 252, 251, [12,681,3,13,680,4,14,680,3,15,680,1]],
      [253, 255, 254, [12,945,2,13,946,1,14,946,1,15,945,2,16,945,2,17,945,2,18,945,2,19,945,3,20,946,3,21,947,3]],
      [253, 255, 255, [12,48,1]],
      [255, 254, 255, [12,61,1]],
      [252, 254, 255, [12,125,1]],
      [193, 196, 188, [12,425,1]],
      [252, 254, 255, [12,492,1]],
      [254, 255, 254, [12,206,1,13,205,2,14,205,2,15,205,2,16,205,2,17,205,2,18,205,2,19,205,2,20,205,2,21,205,2,22,205,2,23,205,2,24,204,3,25,204,4,26,205,8,27,207,2,27,211,2,28,211,2,29,212,1,30,212,1,31,212,1,32,212,1,33,212,1,34,212,1,35,212,1,36,212,1,37,212,1,38,212,1,39,212,1]],
      [217, 218, 220, [12,703,2,13,702,4,14,704,3,15,705,2,16,704,3,17,705,2,18,705,2,19,705,1]],
      [252, 255, 254, [12,879,1]],
      [252, 254, 252, [13,425,2,14,425,2,15,425,2,16,425,1,17,424,2,18,424,2,19,424,2,20,423,3,21,423,2,22,423,3,23,424,2,24,425,2,25,426,1]],
      [254, 254, 251, [12,436,2,13,436,2,14,436,2,15,435,3,16,435,3,17,435,3,18,436,2,19,436,2,20,436,2,21,434,4,22,434,4,23,433,3,24,433,2]],
      [254, 255, 253, [12,913,4,12,918,2,13,913,10,14,914,4,14,920,3,15,921,2,16,921,2,17,921,2,18,920,3,19,920,2,20,920,2,21,920,2,22,920,2,23,920,2,24,920,2,25,920,3,26,921,2,27,921,2,28,921,2,29,921,2,30,920,3,31,920,2,32,920,3,33,920,2,34,919,3,35,919,2,36,918,2]],
      [255, 255, 253, [13,81,1]],
      [253, 247, 228, [13,34,2,14,34,2]],
      [248, 249, 247, [13,430,2,14,430,4,15,430,5,16,430,3,17,431,2,18,431,1,19,431,1,20,431,1,21,431,2,22,431,2,23,431,2]],
      [252, 255, 254, [13,879,1]],
      [255, 255, 255, [13,959,1]],
      [252, 253, 251, [13,155,1,14,154,2,15,154,2,16,154,2,17,154,2,18,154,2,19,154,2,20,153,3,21,153,2,22,153,2,23,153,2,24,153,3,25,153,3,26,154,2,27,155,1]],
      [253, 255, 255, [13,366,1]],
      [229, 228, 227, [13,717,2,14,717,2]],
      [255, 255, 254, [14,111,2,15,110,3,16,110,2,17,110,2,18,110,2,19,110,2,20,110,2,21,109,3]],
      [255, 255, 255, [14,693,1]],
      [139, 138, 143, [14,186,1]],
      [254, 255, 253, [14,457,3,15,458,2,16,457,3,17,457,3,18,456,3,19,455,3,20,454,3]],
      [254, 254, 254, [14,126,2,15,127,1]],
      [254, 255, 252, [14,367,1]],
      [253, 255, 254, [14,614,2,15,614,3,16,613,3,17,614,2,18,614,1,19,614,1,20,614,2,21,614,2,22,614,2,23,614,3,24,614,3,25,614,2,26,614,2,27,614,2,28,614,2,29,614,2,30,614,2,31,614,2,32,614,2,33,614,1,34,614,1,35,614,1,36,614,1,37,614,1,38,614,1,39,614,1,40,614,2,41,614,2,42,614,2,43,614,2,44,614,2,45,614,2,46,614,1,47,614,1,48,614,1,49,614,1,50,614,1,51,614,2,52,615,1,53,615,1,54,615,1]],
      [253, 255, 255, [14,331,1,15,330,2,16,329,3,17,329,1]],
      [212, 206, 203, [14,782,1,15,780,3,16,781,1]],
      [253, 253, 249, [15,18,1]],
      [253, 255, 255, [15,250,1]],
      [255, 254, 253, [15,279,4,16,278,5,17,277,4,18,277,2]],
      [244, 241, 234, [15,75,2]],
      [254, 254, 252, [15,85,2,16,85,2,17,85,2,18,85,2,19,85,2,20,85,2,21,86,2,22,85,3,23,85,3,24,85,3,25,85,3,26,85,3,27,85,3,28,85,3,29,85,2,30,85,2,31,85,1,32,85,1,33,85,1,34,84,2,35,84,1,36,84,1]],
      [255, 255, 253, [15,183,1]],
      [255, 255, 254, [15,380,3,16,378,5,17,378,2,18,378,2,19,378,2,20,378,2,21,378,5,22,378,6,23,379,1,23,382,2,24,382,2]],
      [253, 255, 255, [15,909,1]],
      [252, 255, 252, [15,753,1]],
      [255, 253, 255, [15,908,1]],
      [255, 255, 255, [16,317,2,17,317,1]],
      [248, 253, 252, [16,472,1]],
      [253, 255, 253, [16,1015,2]],
      [246, 250, 253, [16,473,2,17,473,2]],
      [255, 255, 255, [16,693,1]],
      [251, 249, 247, [16,731,2,17,730,3,18,731,2]],
      [254, 252, 249, [16,757,3,16,761,4,17,757,8,18,757,2,18,760,5,19,756,3,19,764,1,20,756,2,20,764,1,21,756,2,21,764,1,22,756,1]],
      [255, 255, 255, [16,1006,3]],
      [252, 254, 252, [16,384,2,17,384,3,18,384,3,19,384,3,20,384,2,21,384,2,22,384,2,23,384,2]],
      [253, 255, 255, [16,574,1,17,573,1]],
      [255, 255, 253, [17,33,1]],
      [255, 255, 255, [17,807,1]],
      [252, 255, 254, [17,241,2]],
      [254, 255, 254, [17,258,5,18,257,7,19,257,1,19,263,1]],
      [253, 255, 255, [17,337,2,18,338,1]],
      [253, 255, 255, [17,570,1]],
      [253, 255, 253, [17,769,1]],
      [253, 254, 252, [17,838,3,18,838,2,19,837,3,20,837,3,21,838,2,22,838,2,23,838,3,24,838,3,25,838,2,26,838,2,27,838,2,28,838,1,29,838,1,30,838,1,31,838,2,32,839,1]],
      [253, 255, 255, [17,69,1,18,70,1]],
      [253, 255, 255, [17,236,1]],
      [253, 255, 255, [17,326,1]],
      [253, 255, 255, [17,571,1]],
      [253, 255, 255, [17,621,1]],
      [255, 255, 255, [17,833,2,18,833,2,19,833,2,20,833,1]],
      [253, 255, 253, [17,240,1]],
      [253, 254, 254, [17,252,2,18,250,4,19,251,2,20,251,1,21,251,1,22,251,2,23,251,2,24,252,2,25,252,2,26,252,2,27,252,2,28,252,2,29,252,2,30,252,2,31,252,2,32,252,2,33,252,2,34,252,2,35,253,1,36,253,1]],
      [254, 255, 254, [17,285,1,18,285,2,19,285,2,20,285,2,21,285,2,22,285,2,23,285,2,24,285,2,25,285,2,26,285,2,27,284,3,28,284,2,29,284,2,30,284,2,31,283,2,32,283,2,33,283,1]],
      [252, 255, 254, [17,477,1,18,477,1]],
      [248, 251, 248, [18,339,1]],
      [253, 255, 255, [18,420,1,19,420,1]],
      [253, 254, 254, [18,603,2,18,606,2,19,603,5,20,602,5,21,602,2,22,603,2,23,603,2,24,603,2,25,603,2,26,603,2,27,603,2,28,603,2,29,603,2,30,603,2,31,603,2,32,603,4,33,603,5,34,606,2,35,606,2,36,606,3,37,607,2,38,607,2,39,607,2,40,607,2,41,607,2,42,607,2,43,607,2,44,607,2,45,608,1,46,607,2,47,607,2,48,607,2,49,608,1,50,607,2,51,608,1,52,608,1,53,608,1,54,608,1,55,608,1]],
      [255, 255, 251, [18,801,1]],
      [255, 254, 255, [18,474,3,19,474,1]],
      [253, 255, 254, [18,927,1,19,927,1,20,926,2,21,926,1,22,926,1,23,925,2,24,925,2,25,926,2,26,926,2,27,926,2,28,926,1,29,926,1,30,926,2,31,926,1,32,926,1,33,926,2,34,926,2,35,926,2,36,926,2,37,926,1]],
      [255, 255, 253, [18,928,1]],
      [252, 255, 254, [18,907,1,19,907,1,20,907,2,21,907,2,22,907,1,23,907,2,24,907,2,25,907,2]],
      [255, 255, 253, [19,53,2,20,53,3]],
      [252, 251, 248, [19,188,2,20,188,2,21,188,2,22,188,2,23,188,2,24,188,3,25,187,3,26,186,3]],
      [242, 233, 228, [19,525,1]],
      [251, 252, 245, [19,730,2,20,729,2,21,729,1]],
      [253, 255, 255, [19,801,1]],
      [254, 254, 253, [19,941,2,20,939,5,21,938,6,22,942,2,23,943,2,24,944,1]],
      [253, 255, 255, [20,48,1,21,48,1,22,48,2,23,48,2]],
      [255, 254, 255, [20,474,1]],
      [246, 247, 248, [20,717,2,21,717,2,22,716,3,23,716,2,24,717,2,25,717,2,26,717,2,27,717,2,28,718,1]],
      [252, 255, 255, [20,973,1]],
      [254, 255, 255, [20,61,1]],
      [254, 255, 254, [20,290,2,21,289,3,22,289,2,23,289,2,24,289,2,25,289,2,26,289,2,27,289,2,28,288,3,29,288,3,30,288,3,31,289,2,32,289,2,33,289,2,34,289,2,35,289,2,36,289,2]],
      [255, 255, 250, [20,107,1]],
      [255, 255, 255, [20,950,1]],
      [254, 254, 253, [20,101,1,21,101,2,22,101,2,23,101,3,24,102,2,25,102,2,26,103,1,27,103,1,28,103,1]],
      [254, 254, 252, [20,106,1]],
      [253, 255, 255, [20,518,1,21,518,1]],
      [253, 255, 255, [21,121,1]],
      [252, 254, 249, [21,1016,1,22,1015,2,23,1015,2]],
      [253, 255, 255, [21,420,1]],
      [192, 189, 186, [21,734,1,22,733,2]],
      [254, 255, 252, [21,295,1,22,295,1,23,295,1,24,295,1,25,295,1,26,295,1,27,295,1,28,295,1,29,294,2,30,294,2,31,294,2,32,294,2,33,294,1,34,294,1,35,293,2,36,293,2,37,294,2]],
      [253, 255, 255, [22,764,1]],
      [239, 237, 236, [21,863,1,22,862,2]],
      [247, 247, 247, [22,343,1]],
      [253, 255, 255, [22,728,1]],
      [254, 255, 253, [22,771,1,23,771,2,24,771,2,25,771,2,26,771,2,27,771,3,28,772,2,29,771,3,30,771,3,31,771,3,32,771,3,33,771,3,34,771,3,35,771,3,36,771,3,37,771,3,38,771,3,39,771,2,40,771,2,41,771,2,42,771,2,43,771,2,44,771,2,45,771,1,46,771,1,47,770,2,48,770,1,49,770,1,50,770,1]],
      [253, 255, 255, [22,420,1]],
      [255, 255, 255, [22,221,2,23,221,2,24,221,3,25,221,2,26,221,2,27,221,2,28,221,1,29,221,1,30,220,2,31,221,2,32,221,2,33,221,2,34,221,2,35,221,2,36,221,2,37,222,1]],
      [254, 254, 253, [22,890,2,23,891,2,24,891,2,25,891,2,26,891,2,27,891,2,28,891,2,29,891,2,30,892,1,31,892,1,32,891,2,33,890,3,34,891,2,35,891,2,36,891,2,37,891,2,38,892,2,39,892,2,40,892,1,41,892,1,42,892,1]],
      [255, 255, 255, [22,257,1,23,257,2,24,258,2,25,258,2,26,258,3,27,259,2,28,260,1]],
      [255, 254, 255, [22,473,1]],
      [253, 255, 254, [23,198,2,24,198,2]],
      [254, 255, 254, [23,879,1]],
      [255, 255, 255, [23,132,2,24,132,2,25,132,2,26,132,2,27,132,2,28,132,2,29,133,1,30,133,1,31,133,1]],
      [252, 248, 250, [23,525,1,24,524,2]],
      [188, 185, 184, [23,343,2,24,343,2,25,343,2]],
      [255, 254, 255, [23,474,1]],
      [255, 255, 255, [23,833,1,24,833,2,25,833,2,26,833,2,27,832,3,28,832,2,29,832,2,30,832,2,31,833,1,32,833,2,33,833,3,34,834,3,35,835,3]],
      [255, 255, 255, [24,109,1]],
      [253, 255, 255, [24,48,1]],
      [254, 255, 255, [25,109,1,26,109,2,27,110,2,28,110,2,29,110,2,30,110,2,31,110,2,32,110,2,33,110,2,34,110,2,35,110,2,36,110,1]],
      [254, 255, 255, [24,217,2,25,217,2,26,217,2,27,216,3,28,216,3,29,216,2,30,216,2,31,216,2,32,216,2,33,216,2,34,216,2,35,217,1,36,217,1,37,217,1,38,217,1]],
      [253, 255, 253, [24,675,1,25,675,1]],
      [254, 255, 254, [24,935,1,25,934,2,26,934,2,27,935,2,28,935,2,29,935,2,30,935,2,31,935,2,32,935,2,33,936,1,34,935,2,35,935,2]],
      [253, 254, 251, [24,421,2,25,420,5,26,420,7]],
      [253, 255, 254, [24,856,2,25,854,4]],
      [253, 255, 255, [24,879,1]],
      [253, 255, 254, [25,529,4,26,528,6,27,528,2,28,528,2,29,528,2,30,528,1,31,528,2,32,528,3,33,528,3,34,529,3,35,530,2,36,531,1]],
      [194, 185, 181, [25,166,1,26,166,1]],
      [255, 254, 255, [25,858,1]],
      [253, 255, 255, [26,199,1]],
      [255, 254, 255, [26,859,1]],
      [253, 254, 253, [26,359,3,27,358,5,27,365,2,28,356,4,28,361,6,29,356,3,29,362,4,30,356,2,31,356,2,32,356,2,33,356,2,34,356,2,35,357,1,36,357,1,37,357,1,38,357,1,39,357,1]],
      [253, 255, 254, [26,688,1,27,687,3]],
      [253, 255, 255, [26,694,1]],
      [251, 255, 254, [27,185,1]],
      [253, 255, 255, [27,727,1,28,727,1,29,726,2,30,726,2,31,727,1,32,727,1,33,726,2,34,726,2,35,726,2,36,726,2]],
      [253, 255, 255, [27,447,1]],
      [252, 255, 252, [27,810,1,28,809,1]],
      [253, 254, 251, [27,56,1,28,56,1,29,56,1,30,55,2,31,55,2,32,55,2,33,55,3,34,57,2]],
      [255, 254, 255, [27,982,1]],
      [253, 255, 255, [27,879,1,28,879,1]],
      [253, 255, 255, [27,988,1]],
      [255, 255, 253, [28,199,1,29,199,1]],
      [253, 255, 255, [28,539,1]],
      [255, 255, 254, [28,808,1]],
      [254, 254, 254, [28,117,2,29,116,2,30,115,3,31,115,2,32,115,2,33,115,3,34,116,1,35,116,2,36,116,2,37,116,2,38,116,2,39,116,2,40,116,2,41,116,2,42,114,4,43,114,2]],
      [253, 255, 255, [28,988,1]],
      [253, 255, 255, [29,539,1]],
      [252, 255, 255, [29,818,1]],
      [253, 255, 255, [29,989,1]],
      [253, 255, 254, [29,121,1,30,119,3,31,120,1]],
      [253, 255, 253, [29,368,1,30,368,1,31,367,2,32,367,2,33,367,2,34,366,3,35,366,2,36,366,2,37,367,1,38,366,2,39,366,2,40,366,2]],
      [255, 255, 255, [29,200,1,30,200,1]],
      [254, 254, 252, [29,520,1,30,520,2,31,520,2,32,520,2,33,519,3,34,520,2,35,520,2,36,520,2,37,520,2,38,519,3,39,519,3,40,520,2,41,520,2,42,519,3,43,519,3,44,519,3,45,519,2,46,519,1,47,519,1,48,518,2,49,518,1,50,518,1]],
      [253, 254, 254, [29,578,4,30,577,1,30,579,5,31,580,5,32,584,1,33,584,1,34,584,1,35,584,1,36,584,1,37,583,2,38,583,2,39,584,1,40,584,1,41,584,1,42,584,2,43,585,1,44,585,1,45,585,1,46,585,1]],
      [253, 255, 255, [29,982,1,30,982,1]],
      [255, 255, 254, [30,183,1,31,183,2,32,183,2,33,183,2,34,183,2,35,183,2,36,183,2,37,183,2,38,183,2,39,183,2,40,183,2,41,183,2,42,183,2,43,183,2,44,183,2,45,183,2,46,183,2,47,184,1,48,184,1,49,184,1]],
      [254, 255, 254, [30,539,1,31,539,2,32,540,1,33,539,2,34,539,2,35,539,2,36,539,2,37,539,2,38,539,2,39,539,2,40,538,3,41,538,3,41,544,7,41,556,1,42,538,3,42,542,16,43,538,2,43,542,1,43,544,1,43,551,8,44,538,2,44,541,2,44,557,2,45,538,5,46,538,5,47,539,4,48,541,1]],
      [169, 157, 157, [30,1009,2]],
      [255, 255, 255, [30,787,1,31,787,1]],
      [252, 255, 255, [30,983,1]],
      [255, 255, 253, [31,576,1]],
      [255, 255, 255, [31,200,1,32,200,2,33,200,2]],
      [253, 255, 255, [31,562,1,32,562,1,33,562,1,34,562,1,35,562,1,36,562,1,37,562,1]],
      [254, 255, 254, [31,575,1]],
      [250, 248, 228, [31,849,1,32,849,1]],
      [255, 255, 255, [31,983,1,32,984,1]],
      [254, 254, 254, [33,48,1,34,48,1,35,48,1,36,48,2,37,48,2,38,48,2,39,49,4,40,49,8,41,52,4]],
      [255, 255, 253, [33,1011,1]],
      [253, 255, 255, [33,996,1,34,995,2]],
      [254, 255, 253, [34,91,6,35,90,9,36,90,2,36,97,2,37,98,2]],
      [253, 255, 255, [34,846,1,35,846,1]],
      [254, 249, 242, [34,1014,3,35,1014,3,36,1015,2]],
      [253, 255, 255, [34,879,1,35,879,1]],
      [254, 255, 255, [35,137,3,36,136,5,37,135,2,37,139,3,38,134,3,38,140,3,39,134,2,40,134,2,41,135,1,42,136,1]],
      [255, 255, 255, [36,572,1,37,572,1,38,571,2,39,571,1,40,571,1,41,571,1,42,571,1,43,571,1,44,571,1,45,571,1]],
      [255, 255, 255, [36,935,1]],
      [253, 252, 250, [36,86,3,37,85,2]],
      [254, 255, 251, [36,225,3,37,224,4,38,224,4]],
      [253, 255, 255, [36,879,1,37,879,1]],
      [252, 254, 254, [36,920,3,37,919,5,38,922,3,39,924,1]],
      [255, 255, 255, [36,69,1]],
      [255, 255, 253, [36,820,1]],
      [195, 191, 190, [37,995,1]],
      [252, 255, 255, [37,78,1]],
      [252, 255, 254, [37,757,1]],
      [255, 255, 255, [37,888,1]],
      [255, 255, 255, [37,820,1,38,820,1]],
      [253, 255, 255, [38,418,1]],
      [254, 255, 255, [38,789,1,39,789,1,40,789,1,41,789,1,42,789,1,43,789,1,44,789,1]],
      [253, 255, 255, [38,757,1]],
      [255, 255, 254, [38,1014,3,39,1014,3,40,1014,1]],
      [255, 255, 255, [38,888,1,39,888,1]],
      [255, 248, 234, [38,980,1,39,979,2]],
      [253, 255, 253, [39,757,2,40,757,2,41,757,2,42,757,2,43,757,2,44,757,2,45,757,2,46,757,2,47,758,1]],
      [222, 211, 208, [39,999,2]],
      [202, 193, 192, [39,149,1]],
      [253, 255, 255, [39,819,1]],
      [253, 255, 255, [40,356,1]],
      [252, 255, 255, [40,727,1]],
      [255, 255, 255, [40,860,1]],
      [253, 255, 255, [40,1000,1]],
      [253, 255, 255, [41,907,1,42,907,1,43,907,1,44,907,1]],
      [254, 255, 255, [41,943,1,42,942,2,43,942,1,44,942,1,45,941,2,46,941,2,47,941,2,48,941,2,49,941,2,50,941,2,51,941,2,52,942,1]],
      [252, 254, 251, [41,301,5,42,298,8,43,294,7,43,305,2,44,306,1]],
      [253, 255, 254, [41,718,1,42,718,1,43,718,1,44,717,3,45,717,2,46,716,3,47,716,2]],
      [255, 255, 255, [42,562,1]],
      [253, 255, 255, [42,998,2]],
      [253, 255, 254, [42,688,1,43,687,2]],
      [252, 255, 255, [43,84,1]],
      [249, 250, 251, [43,111,2,44,112,2,45,112,1]],
      [253, 255, 255, [43,135,1]],
      [253, 255, 255, [44,446,1]],
      [255, 255, 255, [44,418,1]],
      [255, 255, 255, [44,687,1,45,687,2]],
      [255, 254, 249, [44,47,2,45,47,2,46,47,3]],
      [254, 255, 254, [45,418,1]],
      [255, 255, 253, [45,121,1,46,121,1,47,121,1,48,120,2,49,120,2]],
      [253, 254, 254, [46,417,1]],
      [254, 254, 254, [46,307,3,47,308,7,48,310,9,49,315,4]],
      [253, 255, 255, [46,688,1,47,688,1]],
      [255, 255, 255, [47,200,1]],
      [253, 255, 255, [47,880,1]],
      [254, 255, 254, [47,643,1,48,643,1,49,643,1,50,642,2,51,642,2,52,642,2,53,642,2,54,642,2,55,642,2,56,642,2,57,642,2,58,641,3,59,641,2,60,641,2,61,641,3,62,641,3,63,641,2,64,641,2,65,641,2,66,641,2,67,641,2,68,641,1,69,641,1,70,641,1]],
      [254, 255, 254, [47,891,1,48,891,1]],
      [255, 254, 252, [48,687,2,49,687,2,50,687,2,51,687,2,52,687,2,53,688,1]],
      [255, 255, 253, [48,888,1,49,888,1]],
      [253, 255, 255, [49,621,1,50,621,1,51,621,1,52,621,1,53,620,2,54,620,2,55,620,1,56,620,1,57,620,1,58,620,1]],
      [252, 255, 252, [49,99,2]],
      [255, 255, 255, [50,1016,3,51,1016,2]],
      [255, 255, 255, [50,762,1,51,762,2,52,762,2,53,763,1]],
      [253, 254, 254, [50,773,2,51,770,5,52,771,3]],
      [254, 251, 236, [51,97,2,52,97,3,53,98,1]],
      [254, 252, 250, [51,777,2,52,777,2,53,777,2,54,777,2,55,776,3,56,776,3,57,777,2,58,778,1]],
      [255, 255, 255, [51,1014,2,52,1014,2,53,1013,3]],
      [253, 255, 255, [52,892,1,53,892,1]],
      [253, 255, 255, [53,943,1]],
      [253, 255, 255, [53,944,1]],
      [255, 254, 252, [53,48,2]],
      [253, 255, 254, [54,892,1]],
      [254, 252, 253, [53,1016,1,54,1015,2,55,1014,3]],
      [253, 255, 255, [54,46,1]],
      [254, 255, 254, [54,859,1,55,859,1]],
      [253, 255, 255, [54,887,1,55,887,1]],
      [255, 255, 255, [54,951,1,55,951,1]],
      [254, 253, 251, [55,782,3,56,781,3,57,781,2,58,781,1]],
      [255, 255, 255, [55,200,1]],
      [254, 255, 253, [55,46,1,56,45,2,57,45,1]],
      [255, 255, 255, [55,952,1]],
      [254, 255, 255, [56,608,4,57,609,4,58,610,4,59,612,2]],
      [255, 255, 252, [56,708,3,57,707,4]],
      [255, 254, 251, [57,291,1,58,290,3]],
      [255, 253, 249, [57,851,1,58,850,2,59,850,3,60,851,3]],
      [253, 255, 255, [58,808,1]],
      [253, 255, 255, [58,198,2,59,194,6,60,194,5]],
      [253, 255, 253, [59,576,5,60,575,5]],
      [252, 255, 253, [59,46,1,60,45,5,61,45,1,61,48,1]],
      [254, 255, 250, [60,1016,3,61,1016,3]],
      [255, 254, 233, [60,895,1]],
      [255, 255, 255, [61,193,1]],
      [251, 250, 239, [61,94,1,62,94,1]],
      [252, 254, 252, [62,324,3,63,321,5,64,321,5,65,321,3,66,322,1]],
      [253, 255, 255, [62,809,1]],
      [255, 254, 255, [63,1013,3,64,1014,3]],
      [253, 255, 255, [64,1013,1]],
      [253, 255, 255, [64,809,1]],
      [254, 255, 255, [64,509,1,65,508,2,66,508,2,67,508,1,68,508,2,69,508,2,70,508,2,71,508,2,72,508,2,73,508,2,74,508,2,75,508,2,76,508,2,77,508,2,78,508,2,79,508,2,80,508,2,81,509,1,82,509,1,83,509,1,84,509,1,85,509,1]],
      [254, 250, 231, [64,93,1]],
      [254, 251, 227, [64,905,1,65,905,1]],
      [253, 252, 249, [65,1013,5,66,1016,3,67,1016,3]],
      [252, 255, 254, [65,121,1,66,121,1]],
      [253, 255, 255, [68,136,1,69,135,2,70,135,2,71,134,3,72,134,2,73,134,1]],
      [253, 255, 255, [68,935,1]],
      [253, 254, 254, [70,431,1]],
      [253, 255, 255, [70,935,1]],
      [255, 255, 255, [70,430,1]],
      [255, 255, 255, [70,820,1,71,820,1]],
      [253, 255, 255, [71,935,1]],
      [253, 255, 255, [70,954,1]],
      [253, 255, 253, [71,954,1]],
      [253, 255, 255, [72,935,1]],
      [255, 255, 255, [72,820,1,73,820,1]],
      [253, 255, 255, [73,1016,1]],
      [253, 255, 255, [73,150,1]],
      [253, 255, 255, [73,636,1]],
      [255, 255, 255, [73,797,1]],
      [253, 255, 255, [74,138,2,75,136,3]],
      [253, 255, 255, [74,154,1]],
      [253, 255, 255, [74,1013,1,75,1013,1]],
      [253, 255, 255, [74,796,1]],
      [253, 255, 255, [74,155,1]],
      [253, 255, 255, [75,935,1]],
      [254, 255, 255, [76,80,1]],
      [255, 255, 255, [76,81,1]],
      [253, 255, 253, [76,1016,2]],
      [253, 255, 255, [76,935,1]],
      [253, 255, 255, [77,794,1]],
      [253, 255, 255, [78,422,1]],
      [253, 253, 250, [79,422,1,80,421,2,81,420,2,82,420,2]],
      [252, 255, 255, [81,211,1]],
      [252, 255, 255, [82,212,1]],
      [253, 255, 255, [82,935,1,83,935,2,84,935,2,85,935,2,86,935,1,87,935,1,88,934,2,89,934,2,90,934,2,91,934,2,92,934,1]],
      [252, 255, 255, [83,212,1]],
      [255, 255, 251, [82,121,1]],
      [253, 255, 255, [83,673,1]],
      [253, 255, 254, [83,664,3,84,663,2,85,663,1]],
      [253, 255, 255, [83,674,2]],
      [255, 254, 255, [83,1015,2,84,1013,4,85,1013,4]],
      [253, 255, 255, [85,211,1]],
      [253, 255, 255, [85,659,1]],
      [255, 255, 255, [85,679,1,86,679,2]],
      [253, 255, 255, [86,659,1]],
      [255, 255, 255, [86,115,1]],
      [255, 252, 250, [86,1013,2,87,1013,4,88,1014,3]],
      [253, 254, 253, [87,123,1,88,122,2,89,122,2,90,122,2,91,122,2,92,122,1,93,121,2,94,121,2,95,121,2,96,121,2,97,121,2,98,121,2,99,121,2,100,121,2,101,121,2,102,121,2,103,121,2,104,121,2,105,121,2,106,122,1,107,122,2,108,122,2,109,122,2,110,122,2,111,122,2,112,122,1]],
      [253, 255, 255, [87,211,1,88,211,1]],
      [255, 255, 255, [87,9,1]],
      [252, 255, 254, [87,116,2]],
      [253, 255, 255, [89,199,3]],
      [250, 248, 247, [89,709,1]],
      [254, 254, 253, [90,529,1,91,528,3,92,528,3,93,528,2]],
      [253, 255, 255, [90,189,1]],
      [255, 255, 253, [91,188,1]],
      [255, 254, 250, [92,1017,2]],
      [253, 255, 255, [93,934,1]],
      [254, 254, 251, [94,374,5,95,373,5,96,373,3]],
      [254, 255, 255, [94,775,4,95,774,5,96,774,2,97,774,2,98,774,2,99,774,2,100,774,2,101,774,2,102,774,2,103,774,2,104,774,2,105,774,2,106,774,2,107,774,2,108,774,2,109,768,2,109,775,2,110,768,3,110,774,2,111,768,8,112,770,4]],
      [253, 255, 255, [94,934,1]],
      [253, 255, 255, [96,934,1]],
      [254, 254, 254, [96,744,1,97,744,2]],
      [255, 252, 249, [97,413,1]],
      [250, 251, 248, [98,68,1]],
      [255, 254, 254, [98,743,1,99,743,1]],
      [255, 253, 250, [99,413,1]],
      [253, 255, 255, [99,1017,1]],
      [255, 250, 240, [99,414,1,100,413,1]],
      [254, 255, 252, [99,375,2,100,374,5,101,373,2,101,377,2]],
      [255, 254, 250, [100,742,2]],
      [254, 254, 254, [101,1010,1]],
      [255, 253, 251, [102,1015,2,103,1015,2]],
      [245, 235, 221, [102,414,2,103,413,3]],
      [253, 255, 255, [103,778,1]],
      [255, 255, 255, [103,993,5,104,994,2]],
      [255, 255, 254, [104,316,2,105,307,11,106,304,13,107,304,4]],
      [253, 255, 255, [104,944,1,105,945,2]],
      [255, 251, 247, [105,416,1,106,415,2]],
      [255, 255, 255, [106,374,1]],
      [254, 255, 254, [106,778,1,107,778,1,108,778,1,109,778,1,110,778,1,111,778,1,112,777,2,113,777,2,114,777,2,115,777,2,116,777,2,117,777,1]],
      [253, 255, 254, [106,1010,1,107,1010,2]],
      [255, 255, 255, [107,374,1]],
      [255, 250, 247, [106,417,1,107,417,1]],
      [255, 255, 255, [108,988,2,109,988,2,110,988,2,111,988,2,112,988,2,113,988,2,114,989,1]],
      [255, 255, 255, [109,373,1]],
      [255, 255, 254, [110,999,1,111,998,2,112,998,2,113,998,2,114,998,2,115,998,2,116,998,2,117,998,2,118,998,2,119,998,2,120,998,2,121,997,3,122,997,2,123,997,2,124,997,2,125,997,2,126,998,1]],
      [255, 255, 255, [114,582,2,115,582,1]],
      [255, 255, 253, [114,584,3]],
      [255, 255, 255, [114,580,2,115,580,2]],
      [244, 242, 240, [114,1015,2,115,1014,3,116,1014,3,117,1014,3,118,1014,1]],
      [253, 255, 255, [115,688,1]],
      [255, 255, 255, [115,588,2]],
      [245, 246, 243, [116,414,2,117,414,2]],
      [255, 255, 253, [116,590,2]],
      [255, 255, 255, [116,593,1]],
      [255, 255, 255, [116,592,1]],
      [255, 255, 255, [116,596,2]],
      [255, 255, 255, [117,373,1,118,373,1,119,373,1]],
      [253, 255, 253, [118,777,1]],
      [253, 255, 255, [118,304,1,119,304,1,120,304,1]],
      [248, 244, 229, [118,1015,2,119,1015,3,120,1015,2,121,1015,2]],
      [253, 255, 255, [119,787,1]],
      [252, 255, 250, [120,787,1]],
      [255, 255, 255, [120,374,1,121,374,1]],
      [253, 255, 254, [122,777,1,123,777,1,124,777,1,125,777,1,126,777,1,127,777,1,128,777,1,129,777,1,130,777,1,131,777,1,132,777,1,133,776,2,134,776,2,135,776,1,136,776,1,137,776,2,138,776,2,139,776,2,140,776,2,141,776,2,142,776,2,143,776,2,144,776,1]],
      [253, 255, 255, [123,60,1]],
      [255, 254, 252, [123,991,1,124,991,1,125,990,2,126,990,2,127,990,2,128,990,2,129,990,3,130,990,6,131,990,3,132,990,2]],
      [253, 255, 255, [124,60,1]],
      [255, 255, 255, [124,294,1]],
      [255, 255, 253, [124,1018,1]],
      [253, 255, 255, [125,850,1]],
      [255, 255, 255, [125,155,1]],
      [255, 255, 255, [125,294,1,126,294,1,127,294,1,128,294,1,129,294,2,130,294,2,131,294,2,132,295,1,133,295,1]],
      [252, 255, 253, [125,424,2]],
      [254, 255, 255, [129,59,1]],
      [255, 255, 255, [130,59,1]],
      [254, 250, 242, [130,863,1]],
      [254, 255, 251, [130,1009,3,131,1008,5,131,1014,3,132,1007,10,133,1007,3,133,1012,6,134,1007,7,134,1015,4,135,1008,6,135,1017,2]],
      [253, 255, 255, [130,509,1]],
      [253, 255, 255, [130,563,1,131,563,1]],
      [255, 255, 255, [131,59,1]],
      [255, 252, 251, [131,863,1,132,864,1,133,864,1,134,864,2]],
      [255, 255, 255, [131,374,1]],
      [255, 255, 255, [131,373,1,132,373,1,133,373,1,134,373,1,135,373,1,136,373,1,137,373,1,138,373,1,139,373,1,140,373,1,141,373,1,142,373,2,143,373,2,144,373,2,145,373,2,146,373,2,147,374,2,148,374,2,149,374,2,150,374,2,151,374,2,152,374,2,153,374,2,154,374,2,155,374,2,156,374,2]],
      [253, 255, 255, [131,788,1]],
      [255, 255, 255, [132,431,1]],
      [253, 255, 255, [132,789,1]],
      [252, 255, 255, [132,509,1]],
      [253, 255, 255, [132,563,1]],
      [251, 253, 253, [132,425,2]],
      [253, 255, 255, [132,432,1,133,432,1,134,431,2,135,431,1,136,431,2,137,431,2,138,431,1,139,431,1,140,430,2,141,430,1,142,430,1,143,430,1]],
      [253, 255, 255, [133,563,1]],
      [253, 255, 255, [134,60,1]],
      [255, 255, 255, [134,295,1,135,295,1]],
      [253, 255, 255, [134,563,1]],
      [255, 255, 255, [135,563,1]],
      [255, 247, 236, [135,865,1]],
      [251, 248, 247, [135,27,3,136,21,9,137,21,4,138,20,2,139,21,1,140,21,2,141,20,3,142,19,3,143,18,3,144,18,2,145,17,3,146,17,3,147,17,2,148,16,2,149,12,6,150,9,7,151,9,4,152,8,3,153,7,3,154,7,2]],
      [253, 255, 255, [136,562,2,137,562,2]],
      [252, 252, 251, [136,1016,2,137,1017,2]],
      [255, 254, 247, [136,865,1]],
      [255, 255, 255, [136,295,1,137,295,1]],
      [249, 243, 240, [137,865,1]],
      [250, 251, 237, [137,62,1,138,62,1]],
      [255, 255, 255, [138,563,1]],
      [255, 255, 255, [139,209,1]],
      [255, 255, 253, [139,295,1]],
      [254, 255, 255, [139,563,2,140,563,1,141,563,1]],
      [253, 255, 255, [139,689,1]],
      [255, 252, 237, [140,61,2]],
      [255, 255, 255, [140,209,1]],
      [240, 221, 212, [141,867,1]],
      [253, 255, 255, [142,563,1]],
      [253, 255, 253, [142,695,2]],
      [254, 255, 254, [142,1013,4,143,1013,4,144,1014,3,145,1014,3]],
      [253, 255, 255, [143,563,1]],
      [253, 255, 255, [143,493,1]],
      [253, 255, 255, [144,562,2,145,562,2,146,562,2,147,562,2]],
      [253, 255, 255, [144,492,1,145,492,1]],
      [254, 255, 254, [145,423,1,146,423,2,147,423,2,148,423,2,149,423,2,150,423,2,151,423,2,152,423,2,153,423,2,154,423,2,155,423,3,156,423,3,157,423,3,158,423,3,159,423,3,160,423,3,161,423,3,162,423,3,163,423,3,164,423,2,165,423,2,166,423,1]],
      [254, 255, 254, [145,776,1,146,776,1,147,775,2,148,775,1,149,775,1]],
      [254, 253, 226, [147,64,1]],
      [241, 224, 214, [147,870,1]],
      [253, 255, 253, [147,1017,2]],
      [253, 255, 255, [147,247,1,148,247,2,149,248,2,150,248,2,151,248,2,152,248,2,153,248,2,154,248,2,155,248,1]],
      [253, 255, 255, [147,430,1,148,430,2,149,430,2,150,430,1,151,430,2,152,430,2,153,430,2]],
      [253, 255, 253, [148,562,1,149,562,1]],
      [245, 237, 231, [149,870,1]],
      [252, 254, 252, [149,1017,2]],
      [253, 255, 254, [150,775,1]],
      [253, 255, 253, [150,562,1]],
      [254, 255, 254, [150,607,1,151,607,2,152,607,2,153,607,2,154,607,2,155,607,1,156,607,1]],
      [252, 255, 254, [151,562,1,152,562,1,153,562,2,154,562,2,155,562,2,156,563,2,157,563,2,158,563,2,159,563,1,160,563,1,161,563,1]],
      [252, 248, 227, [151,62,2]],
      [252, 255, 254, [151,492,1]],
      [253, 254, 253, [152,775,2,153,775,2,154,775,2,155,775,3,156,775,3,157,775,2,158,775,2,159,775,3,160,776,2,161,776,3,162,777,2]],
      [253, 255, 255, [152,736,1,153,735,2,154,735,1]],
      [255, 255, 255, [152,303,1,153,303,1]],
      [254, 248, 244, [152,871,1]],
      [255, 255, 251, [153,1014,3,154,1014,3]],
      [252, 255, 248, [153,51,1]],
      [252, 255, 248, [154,50,1]],
      [253, 255, 255, [154,430,1,155,430,2,156,430,2,157,430,1]],
      [255, 255, 252, [154,304,1,155,304,1]],
      [255, 255, 255, [155,735,1,156,734,2,157,735,1,158,735,1,159,735,1,160,734,2,161,734,2,162,734,1]],
      [253, 255, 255, [155,872,1]],
      [252, 252, 238, [156,52,2]],
      [255, 255, 255, [156,304,1,157,304,1,158,304,1,159,304,1]],
      [255, 255, 254, [159,1013,1,160,1013,1]],
      [255, 255, 250, [159,1015,2,160,1014,3,161,1014,3,162,1014,2]],
      [254, 255, 254, [159,651,1,160,651,1,161,651,1,162,651,1,163,651,1,164,650,2,165,650,2,166,650,2,167,650,2,168,650,2,169,650,1,170,649,2,171,649,2,172,649,2,173,649,2,174,649,2,175,649,1,176,649,1,177,649,1,178,649,1,179,649,1,180,649,1,181,649,1,182,649,1,183,649,1,184,649,1,185,649,1]],
      [253, 255, 255, [160,430,1,161,430,2,162,430,1,163,430,1,164,430,1]],
      [255, 255, 253, [160,1008,2]],
      [252, 255, 255, [161,379,1,162,379,1,163,379,1]],
      [253, 255, 255, [162,541,1,163,541,1]],
      [255, 255, 255, [162,299,1]],
      [253, 254, 251, [163,1016,3,164,1016,3]],
      [255, 255, 255, [164,708,1]],
      [255, 255, 255, [164,305,1]],
      [255, 255, 255, [165,306,1]],
      [255, 255, 253, [165,1007,1]],
      [251, 253, 253, [165,379,1]],
      [253, 255, 255, [165,541,1]],
      [255, 255, 255, [166,306,1]],
      [255, 255, 255, [167,306,1]],
      [255, 255, 255, [167,307,1]],
      [255, 255, 253, [167,1007,1]],
      [253, 255, 254, [168,1007,1,169,1007,1,170,1007,1,171,1007,1]],
      [252, 255, 255, [169,74,1]],
      [255, 255, 255, [169,1016,1]],
      [253, 255, 255, [169,75,1]],
      [253, 255, 255, [171,377,2]],
      [253, 255, 255, [173,541,1]],
      [255, 255, 255, [173,656,1]],
      [255, 255, 255, [173,709,1]],
      [255, 255, 255, [174,656,1]],
      [254, 254, 252, [174,1016,3,175,1016,3]],
      [255, 254, 251, [174,541,1,175,541,1,176,541,1]],
      [254, 255, 253, [176,543,3,177,543,4]],
      [255, 255, 255, [176,709,1]],
      [255, 253, 252, [177,878,1,178,878,1]],
      [255, 255, 255, [178,709,1]],
      [248, 255, 255, [178,71,1,179,71,1]],
      [254, 254, 251, [179,1015,2,180,1014,3,181,1014,3]],
      [248, 255, 255, [180,71,1]],
      [255, 255, 255, [181,299,1,182,299,1]],
      [240, 246, 244, [181,70,1,182,70,1]],
      [255, 255, 255, [183,299,1]],
      [255, 254, 254, [184,507,2,185,507,2]],
      [253, 255, 255, [184,655,1]],
      [253, 255, 253, [185,655,1]],
      [249, 255, 255, [186,71,1]],
      [254, 255, 255, [186,656,1,187,656,1]],
      [254, 254, 251, [187,1008,1,188,1008,1,189,1008,1,190,1007,3,191,1007,3,192,1007,2,193,1007,2,194,1007,5,195,1008,4,196,1011,2]],
      [236, 237, 236, [188,506,1]],
      [255, 255, 255, [188,656,1,189,656,1,190,656,1,191,656,1]],
      [255, 255, 253, [188,1013,1,189,1013,1,190,1013,3]],
      [255, 255, 247, [188,867,1]],
      [254, 255, 255, [189,509,1,190,509,1,191,509,1,192,509,1,193,509,1,194,509,1,195,509,1]],
      [251, 246, 228, [189,70,2,190,70,2]],
      [253, 255, 255, [189,919,1,190,920,1]],
      [255, 255, 254, [190,868,2,191,868,2,192,868,2,193,868,2,194,868,2,195,868,2,196,868,2,197,869,1]],
      [245, 241, 220, [191,69,3]],
      [255, 255, 253, [192,127,1]],
      [254, 255, 254, [192,393,5,193,392,4,194,392,2,195,392,2,196,392,2,197,392,2,198,393,2,199,393,2,200,393,2,201,393,2,202,393,2]],
      [255, 255, 255, [192,710,1]],
      [255, 255, 254, [192,398,4]],
      [255, 255, 253, [192,402,2,193,402,2]],
      [253, 254, 250, [192,404,3,193,404,2]],
      [255, 254, 252, [192,407,1,193,406,4,194,408,2]],
      [255, 255, 255, [193,127,2,194,127,2,195,128,2,196,128,2,197,128,2,198,128,2,199,128,2,200,128,2,201,128,2,202,128,2,203,128,2,204,128,2,205,128,2,206,128,2,207,128,2,208,128,1]],
      [255, 255, 255, [196,299,1]],
      [252, 255, 254, [197,915,1,198,914,2,199,914,2,200,914,1]],
      [253, 255, 255, [198,657,1]],
      [253, 255, 255, [199,656,1]],
      [253, 255, 255, [199,723,1]],
      [255, 255, 253, [199,732,1,200,732,1,201,732,1]],
      [253, 255, 254, [200,1014,1,201,1014,3,202,1014,3,203,1015,2]],
      [255, 255, 253, [201,731,1]],
      [255, 255, 255, [201,299,1,202,299,1,203,299,1]],
      [255, 255, 253, [202,730,1]],
      [252, 251, 250, [204,1016,3,205,1013,6,206,1013,5,207,1013,1,207,1016,1]],
      [253, 255, 252, [206,147,2,207,147,1]],
      [255, 255, 255, [209,128,2,210,128,2,211,128,2,212,128,2,213,128,2,214,128,2,215,128,1,216,128,1,217,128,1]],
      [255, 255, 255, [209,1013,1]],
      [255, 255, 255, [210,731,3,211,732,3,212,734,1]],
      [254, 255, 255, [213,735,1,214,735,1]],
      [249, 243, 238, [214,31,1]],
      [249, 243, 238, [214,30,1]],
      [254, 255, 254, [215,299,2,216,299,2,217,299,2,218,299,2,219,299,2,220,299,2,221,299,2,222,299,2,223,299,2,224,299,2,225,299,2,226,299,2,227,299,2,228,299,2,229,299,2,230,299,2,231,299,2,232,299,2,233,299,2,234,299,2,235,299,2,236,299,2]],
      [254, 254, 251, [216,289,6,217,292,4,218,294,2,219,293,3,220,293,2,221,293,2,222,293,2,223,293,2,224,293,3,225,294,2,226,294,2,227,294,2,228,294,3,229,295,3,230,296,2,231,297,1,232,297,2,233,297,2,234,297,2]],
      [254, 254, 252, [216,276,10,217,277,3]],
      [251, 255, 255, [216,286,1]],
      [254, 255, 255, [216,736,1,217,736,2,218,736,2,219,736,2,220,736,2,221,736,2,222,737,1,223,737,1,224,737,1,225,737,1,226,736,2,227,736,2,228,736,2,229,736,2,230,737,1,231,737,1,232,737,1,233,737,1]],
      [254, 253, 254, [217,1011,1]],
      [253, 255, 255, [217,1017,2]],
      [219, 218, 216, [217,59,2]],
      [255, 255, 255, [217,729,1]],
      [253, 255, 255, [217,649,1,218,649,1,219,649,1]],
      [231, 231, 232, [218,59,3,219,60,2,220,60,2,221,60,2]],
      [255, 255, 255, [218,729,1]],
      [253, 255, 254, [221,70,2,222,70,2,223,70,2,224,70,2,225,70,3,226,70,2,227,70,2]],
      [176, 173, 177, [222,61,2,223,61,1]],
      [253, 255, 255, [222,650,1,223,650,1]],
      [238, 236, 244, [223,23,1]],
      [254, 255, 255, [224,650,1,225,650,1]],
      [254, 255, 255, [227,650,1,228,650,1]],
      [242, 230, 223, [227,915,1]],
      [254, 255, 253, [231,1014,3,232,1014,3,233,1015,2]],
      [146, 144, 142, [233,966,2]],
      [234, 235, 236, [234,1012,2]],
      [161, 156, 154, [235,966,2]],
      [254, 254, 254, [235,1013,1]],
      [253, 255, 254, [235,1016,2,236,1016,3,237,1016,4]],
      [223, 222, 220, [236,1013,1]],
      [251, 255, 255, [239,934,1,240,933,2,241,932,2,242,932,2]],
      [254, 255, 254, [239,988,1,240,984,2,240,987,2,241,984,5,242,983,5,243,983,2,244,982,3,245,982,3,246,982,2,247,982,2,248,982,2,249,982,1]],
      [252, 255, 253, [240,1013,2,241,1013,2,242,1013,2,243,1013,2,244,1013,2,245,1013,2,246,1013,2,247,1013,2]],
      [185, 176, 176, [241,1010,3,242,1009,4]],
      [253, 255, 254, [244,988,2,245,988,2,246,988,2,247,989,2,248,984,7,249,983,8]],
      [253, 255, 253, [245,916,1]],
      [255, 255, 254, [247,536,4,248,534,7,249,534,3,249,539,2,250,540,1]],
      [253, 255, 255, [247,1009,1]],
      [252, 255, 254, [247,944,1,248,944,1,249,944,1]],
      [253, 255, 255, [248,430,1]],
      [253, 255, 255, [248,821,1,249,821,1]],
      [253, 255, 253, [248,1009,1]],
      [255, 255, 254, [249,429,1,250,429,1,251,429,1]],
      [255, 255, 253, [249,1009,1,250,1009,1]],
      [253, 255, 255, [251,821,1]],
      [253, 255, 255, [251,430,1,252,430,1]],
      [253, 255, 255, [252,821,1]],
      [254, 255, 253, [253,944,2,254,944,2,255,944,1,256,943,2,257,943,2,258,942,3,259,942,2,260,942,2,261,942,2]],
      [255, 255, 253, [253,1016,2,254,1016,2]],
      [253, 255, 255, [253,821,1]],
      [253, 255, 255, [254,821,1,255,821,1]],
      [255, 255, 254, [255,129,2,256,129,2,257,129,2,258,129,2,259,129,2]],
      [255, 255, 255, [256,474,1]],
      [253, 255, 255, [257,471,2]],
      [253, 255, 255, [257,1014,2,258,1014,2,259,1014,2,260,1014,2]],
      [253, 255, 255, [258,822,1]],
      [255, 255, 255, [260,526,1]],
      [255, 255, 255, [261,525,1]],
      [255, 255, 255, [262,525,1]],
      [251, 253, 252, [262,953,2,263,953,2,264,953,2]],
      [254, 252, 249, [266,517,2,267,515,5,268,515,6,269,519,2]],
      [255, 255, 255, [269,305,1]],
      [254, 255, 254, [269,1010,3,270,1010,1]],
      [255, 250, 243, [269,1013,1,270,1013,1,270,1015,2,271,1014,4,272,1016,1]],
      [251, 252, 252, [270,1017,3,271,1018,2]],
      [255, 255, 253, [270,305,1]],
      [255, 255, 254, [272,632,4,273,633,4,274,634,3,275,636,2]],
      [255, 255, 255, [273,848,1]],
      [253, 255, 254, [273,24,2,274,24,1]],
      [254, 253, 247, [274,1014,3,275,1015,2,276,1014,3]],
      [255, 255, 255, [274,1009,1]],
      [253, 255, 250, [275,15,2,276,15,2,277,15,1]],
      [255, 255, 252, [276,1009,2,277,1009,2]],
      [253, 255, 255, [279,56,1]],
      [254, 254, 252, [280,1017,1]],
      [255, 255, 255, [281,1017,1]],
      [252, 253, 250, [281,1018,1]],
      [254, 255, 255, [281,56,1,282,56,1]],
      [253, 255, 253, [282,1014,1,283,1014,1]],
      [255, 255, 253, [282,1015,2,283,1015,2,284,1015,2]],
      [252, 255, 253, [286,1010,1]],
      [255, 255, 255, [287,1010,1]],
      [254, 255, 255, [291,1010,1,292,1011,1]],
      [253, 255, 255, [294,432,1,295,432,1]],
      [253, 255, 255, [296,432,1]],
      [255, 254, 249, [296,1015,4,297,1016,3]],
      [253, 255, 255, [298,1014,1]],
      [254, 255, 252, [298,1015,5,299,1014,6,300,1014,2]],
      [254, 255, 252, [300,429,2,301,429,2,302,429,2,303,429,2,304,429,2,305,429,2,306,429,4,307,429,4]],
      [255, 255, 255, [300,848,1]],
      [255, 255, 255, [301,849,1,302,849,1,303,849,1]],
      [255, 243, 232, [304,331,1]],
      [255, 255, 255, [304,849,1,305,849,1,306,849,1,307,849,1]],
      [253, 255, 255, [305,822,1,306,822,2,307,822,2,308,822,1]],
      [252, 255, 252, [306,1014,1,307,1014,1]],
      [237, 237, 237, [307,1015,2]],
      [254, 255, 253, [308,1011,2,309,1011,1]],
      [255, 254, 249, [310,1011,1,311,1011,2,312,1011,4,313,1011,3,314,1011,2]],
      [255, 255, 253, [311,1018,2,312,1016,3,313,1016,3,314,1017,2]],
      [255, 255, 255, [313,849,1]],
      [254, 254, 252, [314,319,1,315,319,1]],
      [252, 255, 255, [315,56,1]],
      [253, 255, 255, [316,56,1]],
      [253, 255, 253, [317,304,1]],
      [253, 255, 255, [317,56,1]],
      [253, 255, 255, [318,57,1]],
      [253, 255, 255, [319,57,1]],
      [251, 255, 251, [320,316,2]],
      [252, 255, 252, [321,315,1]],
      [253, 254, 254, [321,314,1]],
      [253, 255, 255, [322,58,1]],
      [254, 253, 250, [327,1014,6,328,1014,6]],
      [253, 255, 255, [329,1014,1]],
      [253, 255, 254, [332,822,1,333,822,2,334,823,1]],
      [253, 255, 255, [333,1017,1]],
      [253, 255, 255, [334,1018,1]],
      [254, 255, 255, [334,1010,1,335,1009,2]],
      [254, 255, 254, [335,969,2,336,967,4,337,965,5,338,964,4]],
      [253, 255, 255, [336,823,1,337,823,1,338,823,1,339,823,1,340,823,1,341,823,1]],
      [255, 255, 255, [336,849,1,337,849,1]],
      [255, 255, 248, [336,1015,2,337,1015,3,338,1015,2]],
      [252, 255, 255, [337,55,1]],
      [255, 255, 255, [337,973,1,338,972,2,339,972,2,340,972,2,341,972,2,342,972,2]],
      [253, 255, 253, [338,54,2]],
      [248, 248, 248, [338,1017,1,339,1016,4]],
      [253, 255, 255, [342,823,1]],
      [254, 254, 252, [342,1010,1,343,1009,2,344,1009,3,345,1009,3,346,1009,2,347,1009,2,348,1009,2]],
      [254, 255, 254, [343,1006,1,344,1006,1,345,1006,1,346,1006,2,347,1006,2,348,1006,2,349,1006,2,350,1006,2,351,1006,2,352,1006,2,353,1006,2,354,1006,2,355,1006,2,356,1006,2,357,1006,2,358,1006,2,359,1006,2,360,1006,2,361,1006,2,362,1005,3,363,1005,3,364,1005,3,365,1006,2,366,1006,2,367,1006,3,367,1013,2,368,1006,9,369,1008,7,370,1008,2]],
      [255, 255, 255, [347,848,1]],
      [254, 255, 255, [347,972,2,348,971,3,349,970,3,350,970,2]],
      [253, 255, 255, [348,823,1,349,823,2]],
      [254, 255, 253, [350,848,1,351,847,2,352,847,1,353,847,1]],
      [253, 255, 255, [350,824,1]],
      [253, 255, 255, [351,824,1]],
      [253, 255, 255, [352,1019,1]],
      [255, 254, 255, [353,1016,2,354,1016,3,355,1017,1]],
      [255, 255, 253, [354,1014,1,355,1013,2,356,1013,2]],
      [255, 254, 251, [360,1016,1,361,1015,2,362,1015,2]],
      [253, 253, 254, [366,1015,1]],
      [252, 251, 252, [366,1017,2,367,1017,3,368,1017,3]],
      [254, 255, 253, [370,1015,2,371,1015,1]],
      [254, 255, 254, [374,1016,2,375,1016,3]],
      [254, 254, 252, [378,1010,4,379,1010,5,380,1010,2,381,1010,2,382,1010,2,383,1010,2,384,1011,4,385,1011,4,386,1013,2]],
      [255, 255, 254, [381,1015,2,382,1015,2,383,1015,2]],
      [246, 242, 243, [391,1014,2,392,1014,2,393,1014,1]],
      [251, 255, 252, [391,1016,1,392,1016,1]],
      [252, 255, 254, [393,1016,1]],
      [252, 255, 253, [400,515,1]],
      [254, 254, 253, [400,1018,1,401,1017,3]],
      [255, 252, 251, [405,1016,3,406,1015,5,407,1017,1]],
      [254, 255, 255, [405,516,1,406,516,1,407,516,1,408,516,1,409,516,1,410,516,1,411,516,1,412,516,1,413,516,1,414,516,1]],
      [253, 252, 250, [406,1012,1,407,1012,1,408,1011,2,409,1010,3,410,1010,3,411,1010,3,412,1010,3,413,1010,3,414,1011,4,415,1011,4,416,1012,3]],
      [249, 247, 245, [408,1015,4,409,1013,4,410,1013,3,411,1013,2,412,1013,2]],
      [241, 240, 240, [413,1014,3,414,1015,2]],
      [255, 250, 242, [421,560,2,422,560,1]],
      [253, 255, 255, [422,1019,1]],
      [251, 254, 252, [423,1016,3,424,1016,2]],
      [255, 255, 255, [426,1012,1]],
      [253, 254, 254, [426,1013,2,427,1013,2,428,1013,2,429,1013,2,430,1013,2,431,1013,2,432,1013,2,433,1013,2,434,1013,2,435,1013,2,436,1013,2,437,1013,2,438,1013,2,439,1013,2,440,1010,5,441,1012,5,442,1014,3]],
      [235, 241, 244, [427,1011,1,428,1010,2,429,1010,2]],
      [247, 245, 244, [427,20,1]],
      [242, 244, 245, [432,1010,2]],
      [255, 255, 249, [433,22,1]],
      [254, 254, 251, [436,868,1,437,867,2,438,867,2,439,867,3,440,867,3,441,867,3,442,868,2,443,868,2,444,869,1,445,869,1,446,869,1,447,869,1]],
      [253, 255, 253, [437,875,1]],
      [252, 255, 254, [437,883,2,438,883,2,439,884,2,440,885,1]],
      [253, 254, 253, [437,1016,4,438,1016,3,439,1016,2]],
      [253, 255, 255, [437,879,1,438,876,4,439,877,2]],
      [255, 255, 253, [437,946,2,438,942,7,439,942,5]],
      [253, 253, 252, [438,949,7,439,949,7]],
      [253, 255, 255, [439,960,1]],
      [255, 253, 246, [439,302,3,440,302,4,441,303,3]],
      [254, 255, 252, [441,885,2,442,884,3,443,884,2,444,884,2,445,884,2,446,885,1,447,885,1]],
      [255, 255, 255, [441,27,1]],
      [255, 255, 247, [443,1017,2,444,1016,3]],
      [253, 255, 255, [444,29,1,445,29,1,446,29,1]],
      [253, 255, 255, [445,942,1]],
      [253, 255, 255, [445,941,1]],
      [255, 255, 253, [446,1004,1]],
      [255, 255, 255, [446,958,2]],
      [253, 255, 254, [446,1014,2,447,1014,2,448,1014,2,449,1014,2]],
      [255, 255, 255, [448,869,1]],
      [255, 255, 255, [449,1004,1]],
      [254, 254, 251, [451,1014,3,452,1014,3,453,1014,3]],
      [254, 255, 252, [451,303,3,452,302,4,453,302,1]],
      [253, 255, 251, [454,1016,2,455,1016,3,456,1016,4]],
      [255, 255, 255, [454,867,1,455,867,1,456,866,2,457,866,1,458,866,1]],
      [255, 255, 255, [454,1004,1,455,1004,1]],
      [253, 255, 255, [457,903,5]],
      [254, 255, 254, [457,902,1,458,902,2,459,902,2,460,902,2,461,901,3,462,901,2,463,901,2,464,901,1]],
      [253, 255, 255, [458,886,2,459,885,2,460,884,3,461,884,2,462,870,5,462,879,8,463,870,17,464,875,4,464,883,4]],
      [254, 255, 251, [458,906,3,459,905,3,460,905,3,461,905,2,462,905,3,463,906,2,464,906,2,465,906,1]],
      [255, 254, 255, [458,1014,2,459,1014,3,460,1014,3,461,1014,3,462,1014,4,463,1016,2,464,1016,2]],
      [242, 239, 238, [461,1004,1,462,1004,1,463,1004,1,464,1004,1]],
      [255, 254, 255, [461,1019,1,462,1018,2]],
      [255, 255, 255, [465,1004,1]],
      [255, 255, 253, [466,1016,2,467,1017,1]],
      [254, 252, 252, [467,1018,1,468,1017,1]],
      [255, 255, 250, [478,996,1]],
      [253, 255, 255, [479,991,1]],
      [255, 254, 254, [479,1004,1]],
      [255, 254, 255, [480,1004,1]],
      [255, 255, 247, [480,1015,2,481,1015,2,482,1015,2,483,1015,2]],
      [250, 250, 243, [485,1015,2,486,1015,2,487,1015,2,488,1016,1]],
      [253, 255, 255, [488,991,2,489,991,2]],
      [253, 255, 255, [488,1004,1]],
      [253, 255, 255, [490,1004,1]],
      [254, 253, 251, [490,996,1,491,996,2,492,995,3,493,995,3,494,996,1,495,996,2,496,996,2,497,996,2,498,997,1]],
      [253, 255, 255, [494,1004,1]],
      [255, 255, 253, [495,1017,3,496,1017,3]],
      [254, 255, 254, [496,1014,2,497,1014,2,498,1014,3,499,1015,2]],
      [200, 197, 198, [503,1009,1,504,1009,1]],
      [250, 231, 221, [504,151,1]],
      [254, 254, 254, [504,1016,3,505,1016,3]],
      [254, 255, 254, [505,1013,2,506,1013,2,507,1012,3,508,1011,4,509,1012,3,510,1013,1]],
      [251, 251, 249, [506,1018,1,507,1017,2]],
      [255, 255, 255, [509,986,1,510,986,1,511,986,1,512,986,1,513,986,2,514,986,2,515,986,1,516,985,2,517,984,2,518,984,2]],
      [251, 242, 233, [510,145,2,511,145,2]],
      [248, 231, 225, [520,918,1]],
      [254, 255, 252, [521,918,1,522,918,1,523,918,1,524,918,2,525,919,1]],
      [254, 255, 254, [521,1013,2,522,1013,2,523,1013,2,524,1013,2,525,1013,2,526,1012,3,527,1011,4]],
      [214, 211, 217, [522,1011,2,523,1010,3,524,1011,2]],
      [253, 255, 255, [524,997,1,525,997,1,526,997,1,527,997,1,528,996,2,529,996,1]],
      [254, 253, 254, [524,1017,2,525,1017,2,526,1017,2]],
      [252, 255, 254, [525,1006,1]],
      [232, 221, 215, [527,1006,1,528,1006,1]],
      [254, 254, 253, [530,996,1,531,995,2,532,995,2,533,995,2,534,995,2,535,995,2,536,995,2,537,995,2,538,993,4,539,992,5,540,992,2,541,992,2]],
      [254, 254, 254, [534,1016,3,535,1016,4,536,1016,3]],
      [247, 250, 248, [539,1006,3,540,1006,3]],
      [250, 253, 250, [541,1011,1,542,1011,1]],
      [255, 254, 255, [541,996,1,542,996,1]],
      [252, 255, 253, [541,998,1]],
      [253, 255, 255, [543,1016,3,544,1016,4,545,1018,2]],
      [249, 249, 249, [548,1015,2,549,1016,1]],
      [253, 255, 255, [548,532,1]],
      [253, 255, 255, [550,1004,1]],
      [255, 255, 255, [551,1004,1]],
      [255, 255, 255, [551,1005,1]],
      [218, 216, 217, [552,569,1]],
      [255, 255, 255, [553,1005,1]],
      [218, 218, 218, [553,569,1]],
      [196, 198, 200, [554,570,1]],
      [253, 255, 255, [554,1017,1]],
      [255, 255, 249, [557,1015,2,558,1015,2,559,1015,2]],
      [255, 255, 250, [560,1015,2,561,1014,3]],
      [254, 253, 255, [561,931,2]],
      [255, 254, 247, [561,1017,3,562,1018,2]],
      [253, 254, 254, [561,887,3,562,886,7,563,885,4]],
      [253, 254, 253, [562,901,8,563,901,8,564,902,1]],
      [253, 255, 255, [563,936,1]],
      [248, 246, 245, [563,576,1]],
      [255, 254, 252, [564,927,1]],
      [252, 254, 253, [564,1017,3,565,1017,3]],
      [252, 251, 252, [565,927,1,566,927,1]],
      [253, 255, 255, [566,936,1,567,936,1]],
      [254, 255, 252, [567,902,1,568,901,2,569,901,2,570,901,2,571,901,2,572,901,2,573,901,2,574,901,2,575,900,3,576,900,1]],
      [254, 250, 233, [567,922,1]],
      [255, 255, 255, [568,997,1]],
      [254, 254, 252, [568,1017,1,569,1016,3,570,1016,2,571,1016,2,572,1017,1]],
      [253, 255, 255, [571,936,1,572,936,2,573,937,1,574,937,1,575,936,2,576,936,1]],
      [255, 255, 255, [572,997,1,573,997,1]],
      [255, 255, 253, [572,560,1]],
      [255, 255, 254, [574,1013,2,575,1013,2,576,1013,3,577,1014,5,578,1014,4]],
      [249, 255, 254, [575,928,1]],
      [253, 255, 255, [577,1011,1]],
      [253, 255, 254, [577,1010,1,578,1010,1,579,1009,2,580,1009,1]],
      [253, 255, 253, [578,560,1]],
      [254, 255, 253, [579,1017,2]],
      [255, 255, 253, [580,1018,1]],
      [248, 251, 251, [580,1014,2,581,1009,7,582,1009,6]],
      [252, 255, 252, [581,915,1,582,915,2,583,915,2]],
      [239, 238, 234, [583,1014,6,584,1014,6,585,1014,3,586,1016,1]],
      [255, 255, 249, [584,915,2]],
      [252, 255, 255, [585,560,1,586,560,1]],
      [253, 255, 254, [585,915,2,586,915,2,587,915,2,588,915,2,589,915,2,590,915,2,591,915,2,592,914,2,593,914,2,594,914,2,595,915,1,596,915,1]],
      [251, 254, 250, [587,1017,2,588,1017,2,589,1017,1]],
      [255, 253, 252, [592,1016,3]],
      [253, 255, 255, [592,996,1,593,996,1]],
      [253, 253, 251, [593,585,1]],
      [255, 253, 249, [593,1014,3,594,1014,3,595,1014,3]],
      [253, 255, 255, [593,564,1]],
      [253, 255, 255, [594,564,1,595,564,1,596,564,1,597,564,1,598,564,1,599,564,1]],
      [253, 255, 255, [597,915,1,598,915,2,599,915,2,600,915,2,601,915,2,602,915,2]],
      [253, 255, 253, [599,889,2,600,889,1]],
      [255, 255, 254, [601,1014,1]],
      [254, 255, 255, [602,893,1,603,893,1,604,892,2,605,892,2,606,891,2,607,891,2,608,891,2]],
      [254, 254, 253, [604,1009,4,605,1009,5,606,1009,1,606,1011,4,607,1009,1,607,1013,2,608,1009,1,608,1013,2,609,1013,2,610,1013,2,611,1013,2,612,1013,2,613,1014,1]],
      [253, 255, 255, [606,502,1]],
      [252, 252, 249, [607,276,1]],
      [251, 253, 255, [608,588,1]],
      [255, 255, 255, [608,883,2]],
      [255, 249, 249, [609,590,1]],
      [254, 255, 255, [609,1009,1,610,1009,1,611,1009,2,612,1010,1]],
      [254, 255, 254, [612,891,1,613,891,1,614,890,2,615,890,3,616,891,2,617,891,2,618,892,1,619,892,1,620,892,1,621,892,1]],
      [254, 255, 255, [612,1016,2,613,1016,4,614,1016,4]],
      [255, 254, 232, [613,733,1,614,733,2,615,734,1]],
      [255, 249, 236, [613,736,1,614,736,1]],
      [255, 249, 236, [614,737,1]],
      [254, 255, 254, [615,1010,1,616,1010,1,617,1010,1,618,1010,1,619,1010,2,620,1010,4,621,1010,4]],
      [254, 253, 248, [615,1015,2,616,1015,3,617,1015,3]],
      [253, 253, 252, [618,1017,2]],
      [253, 255, 255, [619,580,1]],
      [253, 255, 255, [620,1017,2]],
      [253, 255, 255, [620,1015,2]],
      [255, 255, 255, [623,893,1]],
      [252, 254, 251, [624,1014,1,625,1014,3,626,1014,4,627,1014,3,628,1014,2]],
      [255, 250, 245, [625,584,1]],
      [253, 255, 254, [628,1016,3,629,1016,3]],
      [250, 252, 255, [630,258,1,631,258,1]],
      [255, 253, 235, [630,902,2,631,902,2,632,902,1]],
      [254, 254, 252, [630,1015,2,631,1014,3,632,1014,3,633,1014,3]],
      [230, 224, 217, [633,213,1,634,213,2]],
      [253, 255, 253, [633,589,1]],
      [179, 173, 159, [633,212,1,634,212,1,635,212,1]],
      [253, 251, 247, [634,216,1]],
      [253, 255, 255, [635,1005,1]],
      [255, 255, 255, [636,1005,1]],
      [255, 255, 246, [636,199,1]],
      [252, 255, 250, [637,908,1]],
      [252, 254, 249, [638,908,2,639,908,2,640,907,3,641,906,2]],
      [253, 255, 255, [641,801,1]],
      [251, 254, 254, [641,771,1,642,771,1]],
      [254, 255, 253, [642,844,1,643,844,2,643,848,3,644,844,7,645,845,4]],
      [255, 254, 255, [642,1017,2,643,1017,2]],
      [254, 254, 249, [643,839,1,644,839,2,645,839,3,646,839,3,647,839,3,648,839,2,649,839,2,650,839,2,651,839,3,652,840,2,653,841,1]],
      [255, 255, 255, [645,808,1]],
      [250, 250, 250, [645,1014,4,646,1014,4,647,1015,3,648,1017,2]],
      [255, 255, 255, [648,798,2]],
      [253, 254, 251, [650,1016,3,651,1016,4,652,1018,2]],
      [253, 254, 254, [650,796,1,651,796,2,652,796,2,653,795,3,654,796,1,655,796,1,656,796,2,657,796,2,658,796,2]],
      [253, 255, 255, [652,788,1]],
      [253, 255, 255, [653,788,1]],
      [253, 255, 255, [654,788,2,655,788,2,656,788,1,657,788,1]],
      [254, 253, 252, [656,1017,2,657,1017,2]],
      [253, 255, 255, [658,788,2,659,789,1]],
      [253, 253, 249, [664,1015,2,665,1015,4,666,1016,2]],
      [255, 242, 230, [666,756,1]],
      [252, 252, 249, [666,1011,1]],
      [254, 253, 254, [668,1017,2,669,1016,4,670,1016,4]],
      [255, 255, 255, [671,753,1]],
      [254, 255, 253, [672,1016,4,673,1016,4,674,1018,1]],
      [254, 254, 253, [677,870,2,678,871,1,679,871,2,680,871,2,681,871,2]],
      [255, 254, 252, [684,1018,3,685,1018,3]],
      [244, 246, 244, [688,1015,2,689,1015,2,690,1015,2]],
      [253, 255, 255, [689,1018,1,689,1020,1,690,1018,3]],
      [253, 255, 255, [694,956,1]],
      [253, 255, 255, [694,955,1]],
      [255, 250, 239, [694,961,2,695,961,3,696,963,1]],
      [196, 195, 200, [694,1014,2,695,1014,2,696,1012,3,697,1012,1]],
      [255, 252, 245, [695,1018,3,696,1018,3]],
      [255, 255, 255, [696,936,1]],
      [253, 255, 255, [696,949,1]],
      [253, 255, 255, [696,939,2,697,940,2]],
      [249, 255, 255, [696,992,1,697,992,1]],
      [252, 255, 252, [697,1010,1]],
      [255, 255, 255, [697,767,1]],
      [253, 255, 255, [697,942,1]],
      [253, 255, 253, [697,1014,1,698,1013,2,699,1013,2,700,1013,2,701,1013,2,702,1013,2,703,1013,2]],
      [253, 255, 253, [698,1016,2]],
      [250, 249, 232, [698,963,1,699,963,1,700,963,2]],
      [255, 251, 248, [700,759,2,701,759,2,702,759,1]],
      [255, 255, 252, [700,1018,1,701,1016,3,702,1017,2,703,1017,2,704,1017,2]],
      [255, 250, 227, [701,951,1]],
      [255, 253, 252, [702,916,1]],
      [255, 250, 227, [702,952,1]],
      [252, 255, 252, [702,981,1]],
      [241, 240, 243, [702,1010,2,703,1010,2,704,1010,3,705,1011,2,706,1011,3,707,1011,4,708,1013,1]],
      [255, 255, 253, [703,916,1]],
      [255, 255, 253, [703,939,1]],
      [255, 255, 253, [703,915,1]],
      [218, 211, 202, [703,925,1,704,925,1]],
      [255, 252, 235, [703,963,1,704,963,1]],
      [253, 255, 253, [704,966,2]],
      [255, 255, 237, [704,961,2,705,961,1]],
      [255, 255, 255, [704,965,1,705,965,1]],
      [254, 255, 254, [705,696,1,706,688,2,706,693,6,707,686,11,708,685,2,708,690,2]],
      [249, 251, 249, [706,1018,3,707,1018,3]],
      [253, 253, 249, [707,992,3,708,992,3]],
      [255, 255, 253, [707,991,1]],
      [255, 255, 253, [708,989,2]],
      [192, 178, 177, [708,995,2,709,995,2]],
      [255, 255, 255, [709,989,1]],
      [255, 255, 255, [709,987,1]],
      [236, 239, 245, [710,1005,1,711,1006,1]],
      [254, 255, 254, [710,1014,2,711,1014,3,712,1014,3,713,1014,3]],
      [255, 255, 255, [711,985,1]],
      [255, 255, 255, [712,985,1]],
      [254, 253, 255, [712,1018,3]],
      [251, 255, 254, [713,977,1]],
      [251, 255, 254, [713,978,1]],
      [255, 255, 255, [713,985,1,714,985,1]],
      [255, 255, 255, [715,985,1]],
      [255, 254, 252, [715,1016,3,716,1016,3,717,1016,3]],
      [214, 213, 218, [719,1005,1]],
      [253, 253, 252, [719,1016,3,720,1016,3,721,1017,2,722,1017,1]],
      [255, 255, 253, [720,1009,1]],
      [252, 255, 250, [723,958,1]],
      [204, 196, 201, [723,1006,1]],
      [219, 214, 219, [725,1005,2,726,1005,2]],
      [254, 253, 248, [725,1016,3,726,1016,3,727,1016,3,728,1017,2]],
      [246, 252, 255, [727,1005,1,728,1005,1]],
      [252, 254, 250, [731,1015,2,732,1015,2,733,1015,2]],
      [209, 208, 201, [731,759,1]],
      [239, 239, 237, [734,757,1]],
      [254, 252, 253, [734,1018,1]],
      [197, 190, 188, [734,1007,1,735,1007,1]],
      [152, 139, 134, [734,1017,1]],
      [254, 255, 252, [736,1013,1,737,1013,4,738,1014,3,739,1015,2,740,1015,2,741,1014,3,742,1013,4]],
      [253, 252, 253, [736,1017,2]],
      [253, 254, 245, [736,954,2,737,954,2]],
      [255, 252, 234, [740,963,2]],
      [253, 255, 253, [743,1013,1]],
      [254, 250, 231, [745,965,1]],
      [251, 254, 252, [747,978,2,748,978,2,749,977,3,750,977,3,751,978,2]],
      [255, 254, 255, [748,1021,1]],
      [254, 255, 253, [749,1018,3,750,1018,3,751,1018,3,752,1020,1]],
      [255, 255, 255, [751,1013,1,752,1013,1,753,1013,1]],
      [255, 255, 255, [754,1013,1,755,1013,1]],
      [252, 253, 247, [753,1017,2,754,1016,3,755,1016,3,756,1016,3,757,1016,2]],
      [255, 254, 255, [756,1013,1]],
      [255, 255, 253, [757,1013,1]],
      [255, 255, 255, [758,1013,1,759,1013,1,760,1013,1,761,1013,1]],
      [250, 244, 223, [758,973,1,759,974,1]],
      [253, 254, 252, [759,1017,2,760,1016,3,761,1016,3,762,1016,3]],
      [255, 255, 255, [765,1016,1]],
      [254, 254, 254, [770,970,1]],
      [254, 254, 253, [773,1016,2,774,1016,3,775,1016,3]],
      [255, 255, 251, [776,1014,3,777,1013,4,778,1015,2]],
      [254, 254, 253, [779,1016,2,780,1016,3,781,1017,2]],
      [250, 253, 251, [779,1009,4,780,1008,6,781,1012,2,782,1011,3,783,1011,2,784,1011,2,785,1011,1,786,1011,2,787,1011,2]],
      [253, 255, 253, [782,1016,1,783,1016,2,784,1015,2]],
      [255, 255, 252, [783,1018,2,784,1018,3]],
      [255, 255, 255, [786,1015,1]],
      [255, 255, 254, [789,1016,1]],
      [252, 255, 254, [790,1018,1,791,1018,1]],
      [244, 243, 243, [792,968,2,793,968,2]],
      [255, 255, 255, [792,1017,2]],
      [254, 254, 254, [792,1007,1]],
      [255, 255, 255, [792,1019,1,793,1018,2,794,1018,2]],
      [254, 254, 254, [793,1008,1]],
      [255, 255, 255, [793,1007,1]],
      [201, 197, 193, [795,1012,1]],
      [253, 255, 255, [795,1013,1]],
      [255, 255, 255, [797,1019,2,798,1018,3,799,1018,2]],
      [251, 248, 251, [798,1016,2]],
      [233, 221, 213, [804,965,1]],
      [251, 255, 255, [804,1012,1]],
      [253, 255, 253, [805,1020,1,806,1018,3,807,1018,2]],
      [255, 255, 254, [808,1016,2,809,1016,3,810,1017,2]],
      [222, 224, 228, [811,962,3]],
      [253, 254, 252, [813,1016,2,814,1016,2,815,1016,2,816,1016,2,817,1016,1,818,1016,1,819,1016,1]],
      [236, 232, 239, [819,1010,1,820,1009,3,821,1009,3]],
      [254, 255, 255, [820,1007,1,821,1007,2,822,1007,2,823,1007,2,824,1008,2,825,1008,2,826,1008,2,827,1008,1,828,1008,1,829,1008,1,830,1007,2,831,1007,2,832,1007,2,833,1007,2,834,1007,2,835,1007,2,836,1007,2,837,1006,3,838,1006,3,839,1007,2,840,1007,2,841,1007,2,842,1007,1]],
      [254, 255, 254, [821,1013,1,822,1013,1]],
      [251, 252, 252, [823,1017,2,824,1017,2]],
      [254, 255, 255, [824,1013,1,825,1013,1,826,1013,1,827,1013,1]],
      [172, 168, 167, [826,962,1]],
      [253, 255, 255, [829,1013,1,830,1013,1,831,1013,1]],
      [149, 145, 142, [832,961,1]],
      [255, 252, 246, [832,1016,3,833,1016,3,834,1017,2]],
      [255, 254, 247, [841,1018,1,842,1016,3,843,1015,3,844,1015,2,845,1015,2,846,1015,2]],
      [252, 255, 255, [845,783,1,846,782,2,847,782,2,848,782,2,849,782,3,850,782,2,851,782,2,852,782,2,853,782,2]],
      [255, 255, 255, [846,1009,2]],
      [255, 255, 255, [846,876,2,847,873,4,848,874,2]],
      [254, 255, 253, [846,880,1,847,880,5,848,881,4]],
      [254, 254, 252, [847,1011,3,848,1011,4,849,1011,4,850,1011,4,851,1011,4,852,1011,4,853,1011,4,854,1011,4,855,1011,6,856,1010,7,857,1011,7,858,1014,5,859,1016,2]],
      [253, 255, 255, [847,866,1]],
      [253, 255, 255, [847,867,1]],
      [243, 239, 234, [848,955,1]],
      [253, 255, 255, [848,904,1]],
      [253, 255, 255, [848,1018,2]],
      [253, 255, 255, [848,905,1]],
      [255, 254, 250, [851,740,4,852,737,7,853,736,4,853,742,1]],
      [255, 250, 246, [851,765,2,852,764,4,853,764,5]],
      [246, 251, 248, [853,1018,3,854,1018,2]],
      [254, 255, 255, [854,778,3,855,780,1]],
      [255, 255, 255, [854,865,1]],
      [253, 255, 255, [857,870,1]],
      [255, 255, 255, [858,953,1]],
      [171, 164, 157, [859,958,2,860,958,2]],
      [255, 255, 255, [860,952,1]],
      [254, 254, 249, [861,1016,3,862,1016,4,863,1018,3]],
      [247, 247, 247, [865,953,1]],
      [255, 254, 249, [867,1017,1,868,1016,3,869,1016,3]],
      [253, 254, 250, [875,1016,2,876,1016,1]],
      [255, 252, 239, [876,1018,4,877,1018,3,878,1019,1]],
      [252, 252, 251, [879,1018,2,880,1018,3,881,1018,2]],
      [255, 255, 255, [880,918,1]],
      [255, 255, 255, [882,918,1]],
      [255, 255, 255, [883,918,1,884,918,1]],
      [255, 252, 248, [885,1018,3,886,1018,3]],
      [255, 255, 255, [888,919,1]],
      [255, 253, 248, [890,1018,3,891,1018,3]],
      [255, 255, 255, [890,919,1,891,919,1,892,919,1]],
      [253, 253, 251, [892,1017,2,893,1016,3,894,1016,2,895,1016,2]],
      [253, 255, 255, [894,920,1]],
      [254, 254, 254, [895,1018,1]],
      [253, 255, 255, [895,969,1]],
      [253, 255, 255, [896,969,1]],
      [253, 255, 255, [897,969,1]],
      [252, 255, 253, [897,1014,3,898,1014,3,899,1014,3,900,1014,3]],
      [253, 255, 255, [898,970,1]],
      [255, 255, 255, [899,970,1]],
      [255, 251, 249, [900,1018,3,901,1018,3,902,1018,3]],
      [254, 255, 254, [904,968,2,905,967,3,906,967,2,907,966,3,908,966,3,909,966,2,910,966,2,911,966,2,912,966,2,913,966,1,913,969,2,914,965,5,915,965,4]],
      [226, 226, 224, [905,408,1]],
      [253, 255, 251, [906,56,2]],
      [253, 254, 252, [906,1017,2,907,1017,2]],
      [255, 255, 251, [908,1010,2,909,1010,2,910,1010,1,911,1010,1]],
      [255, 255, 253, [909,1016,3,910,1016,3,911,1016,3]],
      [255, 255, 255, [913,1010,1]],
      [200, 202, 201, [913,410,2]],
      [255, 255, 253, [913,1018,1,914,1018,2,915,1017,3,916,1017,2]],
      [255, 255, 255, [914,1010,1,915,1010,1]],
      [252, 255, 255, [914,982,1]],
      [253, 255, 253, [917,1009,1]],
      [254, 254, 254, [918,1017,2,919,1017,2,920,1017,2]],
      [253, 255, 255, [919,1001,1]],
      [255, 255, 255, [920,919,1]],
      [253, 255, 253, [921,1019,1]],
      [253, 255, 253, [921,1020,1]],
      [253, 254, 254, [922,1001,1,923,1000,2,924,1000,2,925,1000,2,926,1000,2,927,999,3,928,999,2,929,999,1,930,999,2,931,999,2,932,999,1,933,998,2,934,999,1,935,999,2,936,998,2,937,999,2,938,999,3,939,999,3,940,999,2,941,999,1,942,999,1]],
      [249, 251, 250, [924,837,1]],
      [248, 246, 230, [924,833,3]],
      [252, 255, 254, [925,837,2]],
      [249, 254, 255, [926,839,1]],
      [254, 251, 247, [926,1016,3,927,1016,3]],
      [253, 255, 255, [927,1020,1]],
      [253, 255, 255, [927,1019,1]],
      [253, 255, 255, [927,1010,1]],
      [252, 255, 255, [928,1018,2,929,1018,3,930,1020,1]],
      [253, 255, 255, [928,1011,1,929,1011,1]],
      [254, 254, 252, [930,1013,1,931,1011,4,932,1011,4,933,1011,2,933,1014,1,934,1011,2,934,1014,1,935,1011,4,936,1011,4,937,1011,4,938,1011,4,939,1011,4,940,1011,6,940,1018,1,941,1012,2,941,1015,3,942,1012,7,943,1011,8,944,1011,4,945,1011,4,946,1012,1,946,1014,1]],
      [253, 255, 255, [931,907,2]],
      [255, 255, 255, [931,686,1]],
      [255, 250, 238, [934,187,1]],
      [255, 255, 251, [934,1018,3,935,1018,3,936,1019,1]],
      [255, 255, 252, [936,1017,2,937,1016,3,938,1016,3]],
      [248, 238, 228, [937,827,2]],
      [254, 252, 232, [942,827,1]],
      [255, 253, 235, [943,195,1]],
      [254, 253, 248, [944,1016,2,945,1016,2,946,1015,3,947,1015,3,948,1015,2,949,1015,2,950,1013,3]],
      [253, 255, 254, [947,1011,2,948,1011,1,949,1011,2,950,1011,2]],
      [254, 255, 253, [952,1015,2,953,1014,3,954,1014,3,955,1013,3,956,1012,3,957,1012,2]],
      [253, 255, 255, [958,864,1]],
      [253, 255, 255, [959,864,2]],
      [254, 254, 252, [959,1017,2,960,1017,2]],
      [253, 255, 255, [961,865,1]],
      [252, 255, 252, [961,1017,1,962,1017,2,963,1018,1]],
      [253, 254, 252, [962,1013,1,963,1011,4,964,1011,4,965,1011,4,966,1011,4,967,1011,4,968,1011,4,969,1011,4,970,1012,4,971,1014,2,972,1014,2,973,1014,1]],
      [253, 255, 255, [962,865,1]],
      [253, 255, 255, [963,1019,1,964,1019,2]],
      [253, 255, 255, [965,865,1]],
      [255, 255, 253, [967,866,1]],
      [255, 255, 250, [967,1018,1,968,1017,2,969,1017,2]],
      [253, 255, 255, [968,866,1]],
      [254, 255, 250, [971,1016,1,972,1016,1,973,1016,1]],
      [255, 255, 255, [971,1018,2,972,1018,3,973,1018,3]],
      [255, 255, 253, [974,866,1,975,866,1]],
      [255, 254, 251, [976,865,1,977,865,1]],
      [252, 255, 250, [978,1014,2,979,1014,3,980,1014,3,981,1014,2]],
      [253, 255, 255, [986,862,1]],
      [253, 255, 255, [986,863,1]],
      [255, 255, 253, [987,1019,1,988,1018,2]],
      [254, 253, 253, [989,1017,2,990,1016,3,991,1016,2,992,1016,3]],
      [236, 235, 233, [997,1014,3,998,1014,3,999,1014,3,1000,1014,3,1001,1014,3,1002,1013,4]],
      [252, 255, 251, [1001,1019,2,1002,1018,3,1003,1018,3]],
      [248, 250, 249, [1004,1017,1]],
      [255, 255, 254, [1005,1016,2,1006,1016,3,1007,1017,3,1008,1018,2]],
      [255, 255, 255, [1006,1009,1,1007,1009,1]],
      [253, 255, 255, [1008,1009,1]],
      [253, 255, 255, [1008,1010,1]],
      [169, 163, 158, [1009,352,1]],
      [255, 252, 248, [1011,1010,1]],
      [255, 255, 255, [1018,955,1]],
      [255, 255, 253, [1021,1014,1,1022,1013,2,1023,1013,2]]
    ] };
    /* chapter 3's numbers for a man set on a seat by his own body (its c_cast.js MASTER_DOWN, PHO_BREATH, PHO_TALK_HEAD,
       each with its reason there): the bottom on the seat, each leg solved down to the floor, the feet laid flat */
    const MASTER_DOWN = { hipOver: 0.11, sink: 0.01, sole: GROUND_SOLE, edge: -9, flat: true };
    const PHO_BREATH = 6;
    /* (R42: his seated rest sat up straight, his pelvis turned back 11 of its 17.7 degrees (to 6.7, a man sitting upright:
       turned at the spine instead, by the same 11 shared out, the trunk came back only 4, measured), his neck as the take
       holds it on the straightened trunk (27.6 less 11: 16.6 forward, his face level); his hands laid on
       his thighs where his arms reach them with the elbow bent (restHands 'lap'), since the trunk's turn carries his
       shoulders back off his knees; his seated talk's shrug let down whole) */
    const PHO_SIT_UPRIGHT = { Sit_to_Stand_Transition_M: { hips: -11, trunk: 0, head: 0 } };
    const PHO_SIT_SHOULDERS = { Sitting_Answering_Questions: 1 };
    /* (R77: the drape over his left arm goes with the arm as his hand is laid on his thigh: assemble.py's K.follow) */
    const PHO_SIT_HANDS = { how: 'lap', follow: { L: ['DrapeArm', 'DrapeHang'] } };
    const PHO_TALK_HEAD = { Sitting_Answering_Questions: [0.3, 'Sit_to_Stand_Transition_M'] };
    /* (standing, his talk's head held as his seated one is: Chad's word on chapter 3's, "greatly restrained", v26.3; its
       head swings 9 cm side to side in its own file: tools/probes/takepath.mjs) */
    const PHO_STAND_HEAD = { Talk_with_Hands_Open: [0.3, 'Sit_to_Stand_Transition_M'] };
    /* (R64, Chad, 18 Nov 2026: "not just pho's sitting posture, but also fix his standing posture, talking posture, and
       other postures he uses in this particular chapter". MEASURED first on his standing body in the takes it wears here
       (tools/probes/posture.mjs, the tracker's log): at rest on the end of his rise his head is held 15.1 degrees back
       of his bind pose's 2.5, in his talk 17.8, a chin raised as if looking down his nose at her (a face tilted up reads
       as disdain, v6.9); his talk lifts his right collar bone 5.3 degrees; his push (the cast's 0.50 to 0.95 s) lifts both
       collar bones 32 and 35 degrees, 9 and 13 cm, his shoulders at his ears. So his neck is turned forward 12 degrees in
       his rest and his talk (back to within a degree of his bind pose), his talk's shoulders let down whole, and his push's
       let down 0.6 of the way, measured over the part of the take he plays: a man who thrusts both hands out does lift
       and bring his shoulders forward, by a little, not to his ears) */
    /* (R76, Chad, 18 Nov 2026: "Grandmaster pho's standing pose and standing talking pose is still hunchbacked and not
       natural". Measured on 21u: his trunk leans 4.3 degrees forward at rest and 5.9 in his talk (8.7 at most); turned
       back by as much, his neck given it back so his face stays where R64 set it) */
    /* (R88, Chad, 19 Nov 2026: "grandmaster pho's shoulders are still too bent forward, make it more natural", with his
       photograph of play from his side. MEASURED on build 33 (tools/probes/posture.mjs LIVE, the blessing, his standing
       body with every lay): his trunk 2.6 degrees from the vertical and his head over his shoulders, but his back bent
       53 degrees between its lower and upper parts, the upper back 20.5 degrees further forward than his own scan's bind
       pose, and his right shoulder's top 10 cm further forward: the rounded back of the photograph. So the upper back is
       opened (`chest`: the last two spine bones turned back), the whole trunk given back the lean that takes away
       (`trunk`), the neck's forward turn eased and the skull's nod given the rest, so his head stays over his shoulders
       and his face where it was (`head`, `nod`), and his right collar bone drawn back (`clavR`). The numbers chosen by
       photographs from his side at several strengths, and measured again: the tracker's log) */
    /* (CHOSEN on build 35's code with the arms' lay (r88b, 19 Nov): photographed from his left at the order to take the holy
       water, four ways, each full size, and laid beside the people standing in line at the offering tables in Chad's own
       photograph 10 of the Wai Kru (upright, the head level over the shoulders, the arms hanging at the sides, the hands
       at the front of the thigh). R76's stance (trunk -4.5, head 16.5) dropped his chin to his chest over a rounded back;
       the opened back without `arms` swung his left forearm out ahead of his thigh, the hand spread (build 34); with
       `arms`, chest -15 and the rest below (V1a) stand as the photograph stands, his upper arm 3.8 degrees behind the
       vertical and his forearm 7.5 forward, the hand at his thigh; chest -20 (V2a) looked the same with his head a
       little further back, and the milder of the two was taken (v22.0: never overshoot). His talk takes the same,
       its own lean kept (its trunk and head one and a half degrees more, as R76 had them)) */
    /* (R93, 19 Nov: his collar bones let down 3 degrees each, "very slightly", standing and talking: chosen beside 5 by
       photographs from his side and from where his shot was taken) */
    const PHO_STAND_UPRIGHT = { Sit_to_Stand_Transition_M: { trunk: 0.5, chest: -15, head: 10, nod: 9, clavR: 10, arms: 1, dropL: 3, dropR: 3 },
      Talk_with_Hands_Open: { trunk: -1, chest: -15, head: 11.5, nod: 9, clavR: 10, arms: 1, dropL: 3, dropR: 3 } };
    /* (R92, 19 Nov: and his own legs, which his robe follows, straightened to 5 degrees at the knee (kneesLay `own`)) */
    const PHO_KNEES = { takes: { Sit_to_Stand_Transition_M: 1, Talk_with_Hands_Open: 1 }, win: { Sit_to_Stand_Transition_M: [5.2, 99] }, bend: 4, max: 0.012, own: 5 };
    const PHO_STAND_SHOULDERS = { Talk_with_Hands_Open: 1, mage_soell_cast_3: 0.6 };
    const PHO_STAND_SHWIN = { mage_soell_cast_3: [0.5, 0.45] };
    /* (R77: his left arm and the drape over it held at his rest's while he talks standing, so the cloth covers the arm) */
    const PHO_ARM_REST = { takes: { Talk_with_Hands_Open: 1 }, from: ['Sit_to_Stand_Transition_M', 6.0],
      re: /^(mixamorig:?)?Left(ForeArm|Hand|Hand(Thumb|Index|Middle|Ring|Pinky)\d)$|^(mixamorig:?)?LeftArm$|^Drape(Arm|Hang)$/ };
    /* (R77: standing, his left arm and the drape over it let hang 7 degrees out from his side, clear of the robe at his hip) */
    const PHO_ARM_OUT = { takes: { Sit_to_Stand_Transition_M: 1, Talk_with_Hands_Open: 1 }, win: { Sit_to_Stand_Transition_M: [5.2, 99] },
      deg: 7, follow: ['DrapeArm', 'DrapeHang'] };
    /* the shoulders let down in every standing and talking take (v26.8, every standing person) */
    const STAND_SHOULDERS = { Idle_3: 1, Stand_and_Chat: 1, Listening_Gesture: 1, Talk_with_Hands_Open: 1, Talk_with_Right_Hand_Open: 1, Walking: 1 };
    /* LOOK D on Grandmaster Pho (Chad's pick, v24.52: "unlit, except for the robe"), chapter 3's own (c_cast.js lookD,
       its reason there): his face, hands and beads laid back at their own colour after the tone mapping, the robe lit.
       `level` is the hour's: under the tube he is lit as the room is (1); by the lamp alone the laid colour is dimmed */
    const phoLook = { k: { value: 1 }, level: { value: 1 }, lift: { value: 0.55 } };
    /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen during
       gameplay"): his body sheet holds small islands of skin colour lying inside the white of the robe, and look D draws
       whatever its test calls skin unlit, so each one stood out of the lit robe as an orange speck (in his file's own lit
       look they show too, fainter). His file is unchanged: the islands (PHO_FLECKS, c_phofleck.js, found in his sheet by
       tools/phoflecks.py) are painted once on a canvas in the colour of the robe round each, and laid over his sheet where
       its colour is read (premultiplied: a cell is the robe's colour, opaque, or nothing). */
    let phoFleckTex = null;
    function phoFleck() {
      if (phoFleckTex) return phoFleckTex;
      const N = PHO_FLECKS.size, cv = document.createElement('canvas'); cv.width = cv.height = N;
      const g = cv.getContext('2d');
      for (const [r, gr, b, R] of PHO_FLECKS.f) { g.fillStyle = `rgb(${r},${gr},${b})`; for (let i = 0; i < R.length; i += 3) g.fillRect(R[i + 1], R[i], R[i + 2], 1); }
      const t = tex(new THREE.CanvasTexture(cv)); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
      return (phoFleckTex = t);
    }
    function lookD(model) {
      model.traverse(q => { if (!q.isMesh) return;
        const list = [].concat(q.material).map(m0 => { const mt = m0.clone(); mats.push(mt); const WHOLE = /\(face and hands\)$/.test(m0.name);
          mt.onBeforeCompile = (sh) => { sh.uniforms.uK = phoLook.k; sh.uniforms.uLevel = phoLook.level; sh.uniforms.uLift = phoLook.lift;
            if (!WHOLE && mt.map) { sh.uniforms.uFleck = { value: phoFleck() };
              sh.fragmentShader = 'uniform sampler2D uFleck;\n' + sh.fragmentShader.replace('#include <map_fragment>',
                '#include <map_fragment>\n{ vec4 fl = texture2D(uFleck, vMapUv); diffuseColor.rgb = diffuseColor.rgb * (1.0 - fl.a) + fl.rgb * diffuse; }'); }
            sh.fragmentShader = 'uniform float uLevel;\nuniform float uK;\nuniform float uLift;\n' + sh.fragmentShader.replace('#include <tonemapping_fragment>', '#include <tonemapping_fragment>\n'
              + (WHOLE ? 'float skn = 1.0;\n' : 'vec3 sc = pow(max(diffuseColor.rgb, vec3(1e-4)), vec3(1.0 / 2.2)); float mxc = max(sc.r, max(sc.g, sc.b)); float skn = smoothstep(0.12, 0.25, (mxc - min(sc.r, min(sc.g, sc.b))) / max(mxc, 1e-4));\n')
              + 'float kS = clamp(uK * skn, 0.0, 1.0); vec3 unl = diffuseColor.rgb * uLevel;\n'
              + 'gl_FragColor.rgb += (1.0 - kS) * uK * uLift * max(vec3(0.0), unl * 0.9 - gl_FragColor.rgb);\n'
              + 'gl_FragColor.rgb = mix(gl_FragColor.rgb, unl, kS);'); };
          mt.customProgramCacheKey = () => 'phoLookD' + (WHOLE ? ':whole' : ':fleck'); return mt; });
        q.material = Array.isArray(q.material) ? list : list[0]; });
    }
    /* R33 (23 Nov; R28, "brown bits" on his robe in the fight): chapter 4's cover takes the robe's islands of SKIN colour;
       the scan also left small DARK specks in the robe's white (grey, brown and black dots, seen on his front and back at
       three metres on a phone). They are found in his sheet by tools/phodark.py (PHO_DARK5, c_phodark.js: on pieces that
       paint mostly robe, clear of the bead strands) and painted into the same cover once, in the robe's colour round each:
       chapter 4's look D, its mask and his file unchanged. */
    { const fleck0 = phoFleck;
      phoFleck = function () { const t = fleck0();
        if (t && !t.userData.dark5 && typeof PHO_DARK5 === 'object' && t.image && t.image.getContext) {
          const g = t.image.getContext('2d'), s = t.image.width / PHO_DARK5.size;
          for (const [r, gr, b, R] of PHO_DARK5.f) { g.fillStyle = `rgb(${r},${gr},${b})`; for (let i = 0; i < R.length; i += 3) g.fillRect(R[i + 1] * s, R[i] * s, R[i + 2] * s, s); }
          t.userData.dark5 = true; t.needsUpdate = true; }
        return t; }; }
    /* and chapter 3's numbers for him seated CROSS-LEGGED on a cushion (its hall, v26.18: masters/v26.18/pho), with the
       white cloth over his crossed legs (w3pholap, a declared reuse) */
    const CROSS = { low: 'Sit_Cross_Legged_on_Floor', at: 1.25, hips: 0.0848, hem: 0.276, ringY: 0.262, reach: 0.08, middle: [-0.0035, -0.1226], lap: 'w3pholap', ref: ['Sit_to_Stand_Transition_M', 0.15],
      takes: { Sit_to_Stand_Transition_M: { lean: 3, t0: 0.02, t1: 0.3 }, Sitting_Answering_Questions: { lean: 1, sway: 0.4 }, Sit_Cheer_with_Left_Hand: { lean: 1, t0: 0, t1: 0.2 } },
      hands: { hold: /^Sitting_Answering_Questions$/, R: { x: -0.19, z: 0.32, yaw: 0.25, slope: 1.2, pole: [-0.35, -0.25, -0.9] }, L: { x: 0.02, z: 0.17, yaw: -1.0, slope: 0.3, pole: [0.8, -0.35, -0.5], follow: ['DrapeArm', 'DrapeHang'] } } };
    /* R33 (23 Nov 2026; R28, the brown bits on his robe). WRITTEN BY tools/phodark.py from his body sheet (texture_0,
       sha1 2410efbf776b5dbf2145e67647ec0415ba08b5d8, the same bytes in assets/pho.glb and assets/p5pho.glb), never by hand: 249 small dark specks lying
       inside the white of his robe (4096 x 4096), robe all round each, on pieces that paint 20% robe or more, clear of the bead
       strands, never a line (a seam), grown by 2 texels, as runs [row, first cell, cells] of a 1024 x 1024 mask, each in the
       colour of the robe round it (sRGB).
       c_cast.js paints them over chapter 4's own cover (PHO_FLECKS) once; his file is unchanged. */
    const PHO_DARK5 = { size: 1024, f: [
      [189, 180, 178, [4,44,1,5,43,2,6,43,1,7,43,2,8,44,1]],
      [218, 219, 224, [4,297,1,5,296,3,6,296,2]],
      [230, 227, 227, [5,360,2,6,360,2,7,360,2,8,360,2]],
      [208, 197, 198, [5,334,2]],
      [218, 209, 211, [5,199,2,6,199,3,7,199,2,8,199,2]],
      [198, 192, 192, [5,444,1,6,444,2]],
      [210, 206, 205, [5,477,2,6,476,3,7,476,2,8,476,2]],
      [234, 233, 232, [5,641,1,6,641,2,7,642,1,8,642,1]],
      [215, 212, 208, [6,663,2,7,663,2]],
      [185, 177, 172, [6,749,2,7,749,1]],
      [157, 154, 146, [6,766,1]],
      [224, 223, 220, [6,858,2,7,858,1]],
      [244, 244, 240, [5,916,1,6,916,1,7,916,1,8,916,1]],
      [219, 223, 220, [6,139,1,7,138,2,8,138,1]],
      [236, 238, 236, [6,93,2,7,93,2]],
      [227, 225, 221, [6,377,1,7,377,1,8,377,1]],
      [221, 218, 220, [6,769,1,7,769,1,8,769,1]],
      [241, 239, 239, [6,202,1,7,201,2]],
      [182, 178, 176, [6,335,1,7,334,2,8,334,2]],
      [180, 180, 182, [6,412,2,7,412,2,8,412,2]],
      [200, 199, 200, [6,459,2,7,459,2,8,459,2]],
      [196, 194, 188, [6,91,1,7,91,2,8,90,3]],
      [190, 189, 187, [7,444,2,8,444,2]],
      [204, 200, 193, [6,765,1,7,765,2,8,765,2]],
      [243, 245, 243, [6,1006,1,7,1006,2]],
      [211, 208, 208, [7,296,2]],
      [185, 177, 174, [7,578,1,8,578,1]],
      [244, 246, 246, [7,835,2,8,836,1]],
      [224, 222, 223, [7,880,1,8,880,1]],
      [228, 225, 221, [8,664,1]],
      [235, 233, 232, []],
      [192, 189, 189, [9,465,2,10,465,2,11,465,1]],
      [214, 214, 213, [10,28,2,11,28,1]],
      [208, 212, 211, [10,862,1,11,861,2,12,861,2,13,861,2,14,862,1]],
      [164, 160, 159, [10,467,1,11,466,2,12,466,2]],
      [163, 161, 159, [11,714,4,12,714,4,13,716,1]],
      [224, 224, 222, [12,27,3,13,27,3,14,28,1]],
      [242, 246, 246, [12,167,2]],
      [228, 230, 227, [11,860,1,12,860,1]],
      [194, 192, 195, [13,714,2,14,715,2,15,713,4,16,713,5,17,715,1,18,714,3,19,713,4,20,713,4,21,714,2]],
      [224, 222, 223, [13,733,1,14,733,2,15,733,3,16,733,3,17,733,2,18,733,2]],
      [216, 214, 211, [14,27,1]],
      [208, 208, 211, [13,184,1,14,184,1]],
      [236, 237, 235, [14,358,3,15,358,3,16,358,2,17,358,3,18,357,3,19,357,3,20,356,5,21,357,4,22,357,5,23,357,5,24,358,4,25,361,1]],
      [221, 225, 228, [14,860,2,15,861,1]],
      [227, 232, 232, [15,862,2,16,861,3,17,861,2,18,861,2]],
      [198, 196, 193, [15,185,1,16,184,3,17,184,3,18,184,4,19,184,4,20,185,2,21,185,2]],
      [215, 216, 214, [17,341,3,18,340,4,19,340,5,20,340,3]],
      [237, 237, 237, [19,168,2,20,168,2]],
      [227, 226, 225, [20,732,2,21,731,2,22,731,2]],
      [190, 190, 192, [20,860,2,21,860,2,22,860,1]],
      [246, 247, 244, [23,862,1]],
      [236, 238, 237, [23,733,1,24,733,2,25,733,2,26,734,1]],
      [240, 242, 241, [24,357,1,25,357,1]],
      [228, 226, 224, [44,115,2]],
      [231, 232, 231, [45,114,2,46,114,3,47,114,3,48,115,2]],
      [235, 236, 233, [46,111,1]],
      [227, 228, 225, [46,110,1,47,109,3,48,110,3,49,111,2]],
      [211, 215, 214, [79,48,2,80,48,2]],
      [234, 236, 236, [86,709,1,87,709,1]],
      [228, 226, 223, [87,987,1,88,987,2,89,987,3,90,988,2,91,988,2,92,988,3,93,989,2]],
      [236, 237, 236, [88,707,1,89,707,2,90,707,2,91,707,2,92,708,1]],
      [238, 236, 234, []],
      [202, 201, 203, [94,989,2]],
      [232, 230, 227, [95,749,2,96,747,4,97,746,5,98,746,5,99,745,5,100,745,4,101,745,3,102,745,2]],
      [245, 245, 243, [95,747,1,96,746,1]],
      [221, 222, 221, [99,68,2,100,68,2,101,67,3,102,68,1]],
      [219, 222, 224, [103,976,2,104,975,6,105,975,7,106,977,5]],
      [216, 214, 213, [114,419,1,115,416,5,116,416,6,117,417,5,118,418,4,119,419,2]],
      [196, 193, 195, [115,1011,1,116,1011,2,117,1011,2]],
      [216, 216, 218, [117,1013,1,118,1012,2]],
      [206, 204, 204, [119,1012,2,120,1011,3,121,1011,2]],
      [235, 237, 237, [143,238,3,144,238,3]],
      [237, 239, 237, [182,504,3,183,504,3,184,505,2]],
      [240, 242, 241, [186,505,1,187,505,1]],
      [215, 213, 212, [189,51,2,190,51,3,191,51,3,192,52,2,193,52,1]],
      [198, 197, 196, [193,53,1,194,52,3,195,52,4,196,52,4,197,53,2]],
      [206, 206, 206, [198,54,3,199,54,4,200,54,3]],
      [244, 244, 241, [201,652,2,202,652,3,203,652,3,204,653,2,205,653,2,206,653,1]],
      [210, 209, 210, [201,56,1,202,56,3,203,56,3,204,56,3,205,57,1]],
      [214, 214, 214, [203,53,1,204,52,3,205,53,2,206,53,2]],
      [211, 208, 207, [205,58,1,206,57,2,207,57,2,208,57,2]],
      [234, 233, 232, [215,27,3,216,23,7,217,19,10,218,19,9]],
      [207, 207, 206, [217,29,3,218,28,3,219,29,1]],
      [237, 238, 236, [217,32,2,218,32,2]],
      [220, 219, 218, [219,20,4,219,28,1,220,20,12,221,24,8,222,25,4]],
      [228, 226, 225, [219,19,1,220,15,5,221,14,9,222,14,9,223,15,2,223,18,3]],
      [231, 229, 228, [220,9,4,221,8,5,222,8,5,223,7,4,223,12,1]],
      [208, 209, 210, [220,32,1,221,32,2,222,31,2]],
      [213, 212, 213, [222,63,2]],
      [238, 238, 237, [222,5,1,223,2,5,224,2,4]],
      [224, 224, 224, [231,968,2,232,968,3,233,968,3]],
      [189, 186, 187, [234,968,2]],
      [216, 216, 216, [234,970,1,235,969,3,236,969,3,237,969,2]],
      [205, 203, 203, []],
      [187, 186, 184, [235,968,1,236,968,1,237,968,1]],
      [207, 206, 206, [240,152,2,241,151,4,242,151,4,243,151,4,244,151,4,245,151,4,246,151,4,247,151,4,248,151,4,249,151,4]],
      [236, 234, 231, [242,953,2,243,954,1]],
      [238, 236, 237, [261,1017,1,262,1017,1]],
      [240, 240, 240, [286,958,2,287,958,1]],
      [225, 223, 224, []],
      [238, 233, 232, [288,958,1,289,957,2,290,957,2,291,957,1,292,957,1]],
      [218, 217, 218, [301,153,1,302,153,1,303,153,1,304,153,1]],
      [250, 248, 246, [306,152,1]],
      [215, 217, 216, [341,562,1,342,562,1,343,562,1]],
      [250, 248, 250, [393,1015,1,394,1015,1]],
      [228, 222, 220, [501,1005,4,502,1006,3,503,1006,2,504,1006,3,505,1006,3,506,1006,4,507,1006,4,508,1007,3,509,1006,4,510,1005,6,511,1005,5]],
      [223, 215, 213, [512,1007,3,513,1007,3,514,1007,3,515,1007,3,516,1007,2,517,1006,4,518,1006,5,519,1006,4,520,1007,3,521,1007,3,522,1008,3]],
      [215, 213, 212, [523,1007,3,524,1007,4,525,1007,4,526,1008,3,527,1010,1]],
      [200, 195, 193, [528,1008,2,529,1008,3,530,1008,3,531,1009,2]],
      [230, 225, 224, [531,1008,1,532,1008,2,533,1007,3,534,1006,4]],
      [223, 223, 221, [537,571,1,538,571,2,539,571,2,540,571,2,541,571,1]],
      [229, 230, 229, [541,572,1,542,571,2,543,572,1]],
      [218, 220, 221, [541,1007,2,542,1006,4,543,1008,1]],
      [224, 221, 219, [546,572,1,547,572,1]],
      [208, 207, 208, [546,568,2,547,568,4,547,573,1,548,567,7,549,567,7,550,569,5,551,571,2,552,571,3,553,571,3,554,573,1]],
      [212, 210, 210, [555,573,2,556,573,3,557,572,4,558,573,4,559,573,4,560,573,5,561,574,5,562,577,2]],
      [220, 223, 223, [562,732,3,563,732,3,564,731,3,565,731,3,566,731,2]],
      [230, 231, 229, [571,732,1,572,731,3,573,731,3,574,731,3,575,731,2,576,731,2]],
      [223, 222, 219, [573,726,2,574,726,3,575,726,4,576,726,4,577,726,3,578,726,3,579,727,1]],
      [238, 239, 237, [573,728,2,574,729,1,575,730,1,576,730,1]],
      [241, 240, 240, [579,729,2,580,729,2]],
      [210, 208, 209, [587,588,1,588,588,1,589,588,1]],
      [225, 229, 228, [594,276,1,595,276,2,596,276,2]],
      [220, 222, 221, [597,275,2,598,275,2]],
      [224, 219, 217, [598,282,1,599,281,3,600,282,1]],
      [220, 217, 215, [600,281,1,600,283,1,601,280,4,602,280,3,603,281,2]],
      [232, 231, 230, [600,279,2,601,277,3,602,277,3,603,277,3,604,277,2]],
      [215, 209, 208, []],
      [211, 207, 206, [603,280,1,604,279,3]],
      [219, 220, 221, [602,276,1,603,275,2,604,274,3,605,275,1]],
      [238, 237, 237, [603,589,1,604,589,1]],
      [218, 222, 221, [603,722,1,604,722,2]],
      [211, 216, 215, [605,722,2,606,723,1]],
      [235, 233, 232, [605,588,2,606,588,3,607,589,2]],
      [211, 211, 210, [605,721,1,606,721,2,607,722,2,608,722,2,609,722,2]],
      [215, 218, 219, [605,273,2,606,273,2]],
      [200, 204, 205, [606,724,1,607,724,1,608,724,1]],
      [236, 235, 236, [606,275,1,607,274,2]],
      [218, 220, 222, [607,584,2,608,584,2,609,584,2]],
      [233, 232, 231, [608,271,2,609,270,3]],
      [225, 223, 221, [609,275,2]],
      [208, 205, 205, [609,273,2,610,272,3,611,271,3,612,271,3,613,271,4,614,271,5,615,267,9,616,266,10,617,266,5,617,273,3]],
      [203, 202, 200, [610,271,1]],
      [224, 226, 226, [610,584,2]],
      [238, 236, 236, [609,720,1,610,718,3,611,719,3,612,719,2]],
      [206, 205, 204, [610,275,2,611,274,4,612,274,3,613,275,1]],
      [210, 207, 206, []],
      [220, 216, 217, [612,721,1,613,720,3,614,721,2,615,721,2,616,722,1]],
      [215, 214, 214, [618,273,1]],
      [237, 236, 234, [618,272,1,619,272,1]],
      [234, 233, 232, []],
      [218, 212, 213, [620,266,2,621,266,3,622,267,2,623,266,3,624,264,6,625,263,6,626,264,3,627,263,4,628,264,3,629,265,2]],
      [224, 220, 223, [626,261,2,627,260,3,628,260,4]],
      [192, 186, 185, [626,263,1]],
      [221, 221, 222, [628,258,2,629,258,3]],
      [239, 238, 236, [630,214,3,631,212,5,632,211,5]],
      [237, 236, 233, [632,209,2,633,207,5,634,207,5]],
      [237, 237, 235, [636,870,3,637,870,3,638,870,3,639,870,3,640,871,2,641,871,2,642,871,2]],
      [235, 234, 232, [639,773,1,640,772,3,641,773,2,642,772,3,643,772,3,644,773,2,645,773,2,646,773,2,647,773,3,648,774,2]],
      [226, 229, 231, [644,934,2,645,932,5,646,932,4,647,932,5,648,933,5,649,935,2]],
      [227, 229, 232, [650,935,2,651,935,2]],
      [202, 207, 207, [658,935,1,659,934,2,660,934,2,661,934,2,662,934,2,663,935,1]],
      [239, 240, 241, [666,904,1,667,903,2,668,904,1]],
      [236, 239, 238, [670,908,2,671,908,3]],
      [235, 238, 237, [673,911,1,674,910,3]],
      [221, 223, 225, [675,926,1,676,925,2,677,925,3,678,925,2]],
      [209, 209, 210, [683,979,3,684,979,4,685,979,3,686,979,3,687,979,3,688,979,3,689,980,2]],
      [216, 218, 219, [685,987,2,686,987,3,687,987,5,688,987,9,689,989,8,690,989,8,691,991,5]],
      [231, 234, 233, [686,920,3,687,920,4,688,922,1]],
      [217, 218, 223, [689,1011,3,690,1011,3]],
      [244, 247, 247, [689,979,1,690,979,1]],
      [235, 236, 235, [690,1004,2,691,1003,3,692,1003,2,693,1003,2]],
      [241, 239, 237, [691,761,4,692,761,4,693,760,4,694,760,4,695,760,3,696,760,2]],
      [210, 210, 214, [691,1011,3,692,1011,3,693,1011,3,694,1011,3,695,1011,2]],
      [246, 251, 251, [694,766,2,695,767,1]],
      [211, 207, 205, [699,1007,2,700,1007,3,701,1007,3,702,1007,1,702,1009,1]],
      [219, 211, 207, [699,994,1,700,993,4,701,993,4,702,993,4,703,995,2]],
      [210, 204, 207, [702,1008,1,703,1007,3,704,1007,3,705,1007,2]],
      [225, 218, 214, [703,994,1,704,993,3,705,993,4,706,994,3,707,995,2]],
      [219, 214, 216, [706,1007,3,707,1007,3,708,1007,2,709,1007,1]],
      [234, 231, 224, [710,1007,2]],
      [191, 190, 189, [710,1009,1,711,1009,1]],
      [220, 214, 215, [711,1007,2]],
      [196, 194, 196, [712,1008,3,713,1008,3,714,1008,1]],
      [232, 227, 227, [717,1006,1,718,1006,2]],
      [225, 223, 224, [717,1007,2,718,1008,1,719,1006,3,720,1006,2]],
      [241, 243, 242, [717,762,1,718,761,2,719,762,1]],
      [232, 233, 232, [720,762,3,721,762,3,722,763,1]],
      [191, 187, 187, [721,1008,2]],
      [232, 230, 227, [722,762,1,723,762,2]],
      [209, 206, 209, [722,1006,2,723,1006,2]],
      [230, 222, 224, [729,1006,2,730,1006,3]],
      [244, 242, 236, [730,762,1,731,761,3]],
      [233, 229, 229, [731,756,2,732,755,3,733,755,2]],
      [211, 212, 214, [731,1008,3,732,1008,3,733,1008,2]],
      [226, 227, 227, [732,1006,2,733,1006,2]],
      [231, 229, 225, [732,761,1,733,760,3,734,759,3]],
      [230, 228, 221, [734,1016,1,735,1016,1]],
      [239, 240, 238, [734,755,1,735,754,2]],
      [225, 222, 221, [810,960,2,811,959,3,812,959,3,813,960,1]],
      [208, 206, 205, []],
      [230, 228, 228, [815,959,3,816,959,3,817,959,2,818,959,2,819,959,3,820,959,3,821,959,3,822,958,4,823,957,4,824,957,5,825,960,2]],
      [229, 228, 228, [825,958,2,826,957,4,827,957,4,828,958,3,829,959,2]],
      [226, 225, 225, [829,958,1,830,957,3,831,957,3,832,957,3,833,957,3,834,957,3,835,957,4,836,957,4,837,957,4,838,957,3,839,957,4,840,957,4]],
      [238, 241, 236, [886,205,1,887,204,2,888,204,3]],
      [231, 233, 232, [887,396,2,888,396,2,889,396,2]],
      [230, 232, 231, [888,398,2,889,398,2]],
      [233, 235, 235, [888,400,1,889,400,3,890,400,2]],
      [196, 199, 198, [890,388,3,891,388,3]],
      [241, 244, 244, [891,394,3,892,395,1]],
      [197, 203, 203, [891,392,2,892,391,4,893,392,3]],
      [240, 241, 240, [893,397,4,894,398,3,895,399,1]],
      [241, 243, 240, [893,402,2,894,402,2,895,402,2]],
      [230, 231, 228, [893,376,2,894,375,3]],
      [235, 234, 232, [894,407,1,895,406,2,896,406,2,897,406,2,898,405,3,899,405,3,900,406,1]],
      [220, 222, 219, [896,376,3,897,376,2,898,376,2]],
      [232, 234, 233, [897,401,3,898,401,2]],
      [196, 194, 194, [899,374,6,900,373,7,901,373,6,902,373,5,903,374,3,904,374,3,905,374,3,906,375,2]],
      [238, 240, 239, [899,396,2,900,396,2,901,397,1]],
      [230, 232, 230, [900,621,1,901,620,2,902,619,4,903,619,5,904,621,3]],
      [224, 227, 225, [901,176,2,902,176,3,903,176,3]],
      [235, 237, 237, [901,403,2,902,403,2]],
      [234, 236, 235, [901,87,2,902,87,2]],
      [222, 224, 223, [902,385,3,903,386,2,904,386,2]],
      [234, 236, 235, [902,408,1,903,408,1]],
      [183, 185, 184, [903,406,1,904,406,1]],
      [197, 196, 198, [903,373,1,904,373,1,905,373,1]],
      [213, 214, 213, [904,407,1,905,406,2,906,406,2,907,406,3,908,406,2]],
      [240, 242, 242, [904,398,1,905,398,2,906,398,2]],
      [233, 234, 235, [906,405,1,907,405,1]],
      [231, 230, 229, [906,409,1,907,409,2,908,408,3,909,408,3,910,408,3,911,408,2,912,408,2]],
      [242, 244, 244, [917,183,2,918,183,2]],
      [243, 244, 240, [925,969,2,926,969,1]],
      [227, 227, 224, [927,969,1,928,968,4,929,968,4,930,968,3,931,967,4,932,969,2,933,969,2]],
      [238, 237, 236, [963,851,2,964,851,2]],
      [229, 232, 231, [966,849,1,967,849,2,968,849,1]],
      [226, 228, 226, [967,848,1,968,848,1]],
      [243, 243, 241, [968,734,1]],
      [237, 240, 240, [971,849,3,972,849,2]],
      [223, 224, 223, [973,851,3,974,851,3,975,851,4,976,850,5,977,850,3,978,850,5,979,851,4,980,853,1]],
      [213, 212, 213, [974,850,1,975,850,1]],
      [221, 225, 224, [980,852,1]],
      [219, 224, 222, [981,851,2,982,852,1]],
      [232, 234, 235, [983,853,2,984,853,2,985,854,1]],
      [238, 240, 239, [985,853,1,985,855,1,986,853,3,987,853,3,988,853,3,989,854,2]],
      [223, 224, 224, [988,856,1]],
      [227, 227, 222, [992,1015,1,993,1015,2]],
      [201, 200, 202, [1022,945,2,1023,945,3]]
    ] };

    /* ---------------------------------------------------------------- A BODY'S ELBOW LIFT (episode 5 chapter 1's R104, copied
       with the people: laid only on a body given `P.lift5`: nobody here) */
    const _lfA = new THREE.Vector3(), _lfB = new THREE.Vector3(), _lfC = new THREE.Vector3(), _lfU = new THREE.Vector3(), _lfQ = new THREE.Quaternion(), _lfR = new THREE.Quaternion();
    function liftInit5(P, O) {
      const bone = (re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const S = {};
      for (const sd of ['Left', 'Right']) {
        const up = bone(new RegExp('^(mixamorig:?)?' + sd + 'Arm$')), fo = bone(new RegExp('^(mixamorig:?)?' + sd + 'ForeArm$')), hd = bone(new RegExp('^(mixamorig:?)?' + sd + 'Hand$'));
        if (!up || !fo || !hd || fo.parent !== up) { console.warn(P.key + ': no ' + sd + ' arm to lift'); continue; }
        S[sd[0]] = { up, fo, hd, sv: new THREE.Quaternion(), on: false };
      }
      P.lift5 = { S, O, take: Object.assign({}, O.takes) };
    }
    function liftLay5(P) {
      const H = P.lift5; if (!H) return;
      let k = 0; for (const n in H.take) k += (P.w[n] || 0) * H.take[n];
      if (H.O.rise && P.rise && P.w.rise > 0) k += Math.max(0, P.w.rise - (P.riseK || 0));
      if (!(k > 1e-4)) return; k = Math.min(1, k);
      for (const sd in H.S) {
        const R = H.S[sd], deg = +H.O[sd] || 0; if (!deg) continue;
        R.up.updateWorldMatrix(true, true);
        R.up.getWorldPosition(_lfA); R.fo.getWorldPosition(_lfB); R.hd.getWorldPosition(_lfC);
        _lfU.subVectors(_lfB, _lfA); _lfC.sub(_lfB);                 // (the upper arm, shoulder to elbow; the forearm, elbow to wrist)
        const ax = _lfU.cross(_lfC); if (ax.lengthSq() < 1e-10) continue;   // (a straight arm has no hinge to read)
        ax.normalize();                                              // (u x f: a turn about it by a positive angle bends the elbow more)
        R.up.getWorldQuaternion(_lfQ); ax.applyQuaternion(_lfQ.invert());    // (in the upper arm's frame, the forearm's parent)
        _lfR.setFromAxisAngle(ax, deg * Math.PI / 180 * k);
        R.sv.copy(R.fo.quaternion); R.fo.quaternion.premultiply(_lfR); R.on = true;
        R.fo.updateWorldMatrix(false, true);
      }
    }
    function liftBack5(P) { const H = P.lift5; if (!H) return; for (const sd in H.S) { const R = H.S[sd]; if (R.on) { R.fo.quaternion.copy(R.sv); R.on = false; } } }

    /* ---------------------------------------------------------------- THE CAST */
    const cast = {};
    const at0 = (p, k) => (STATION[p] && STATION[p][k]) || null;
    /* THEIR TAKES, Meshy's own on each one's own rig (masters/v31.0/people/people.sh): standing rest Idle_3, the rig's own
       Walking, a standing chat (Stand_and_Chat), talking (Desmond's Talk_with_Hands_Open; Pim's and Lily's
       Talk_with_Right_Hand_Open), listening (Desmond's Listening_Gesture), seated (Chair_Sit_Idle_M, played only in its
       upright stretch, c_yfilm.js SITWIN, and never shown below the chest: its hands lie in the thighs (R7, R17); Lily's
       talk while seated Sitting_Answering_Questions) */
    const TAKES = {
      desmond: { rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Hands_Open', chat: 'Stand_and_Chat', listen: 'Listening_Gesture', sit: 'Chair_Sit_Idle_M' },
      pim:     { rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', chat: 'Stand_and_Chat' },
      lily:    { rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', chat: 'Stand_and_Chat', sit: 'Chair_Sit_Idle_M', sittalk: 'Sitting_Answering_Questions' }
    };
    function castOne(name, key, st) {
      const S0 = st || { x: 0, z: 0, ry: 0 }, T = TAKES[name];
      /* (R15: "The guy in glasses walks way too slowly". Their Walking is Meshy's own, ON THE SPOT: its hips travel nowhere
         (measured: 0.002 mm over its 1.067 s), so the play's pace, read from that travel, fell to its floor of 0.6 m a second,
         and to 0.48 on the fifth floor, where it was slowed again: a fifth of his own pace and under half a walk's. `pace`
         asks the people's machinery to read the pace from the foot that is down, as it does for the library's walks: under
         a body that stays where it is, a planted foot goes back at the pace the body would go forward) */
      const P = mkPerson(key, S0.x, S0.z, S0.ry, { y: 0, take: T.rest, talk: T.talk, skins: { 0: key + 'h' }, blobW: 0.7, blobD: 0.5,
        headDamp: { [T.talk]: [0.5] }, hdBones: ['Spine', 'neck', 'Head'], pace: true,
        /* (v35.0) Meshy's Walking begins with the same picture twice: once a cycle the whole body stood dead still for a thirtieth of a second. The cycle is cut from its second picture to its last, which is its first again */
        loops: { Walking: [1 / 30, 32 / 30, 0] } });
      P.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      P.ht = null;                                                 // (R45 to R55: no code pass on a hand made here)
      /* (R7: in PLAY he can be seen from anywhere, so a person speaks there without the talking take's gesture: Desmond's
         Talk_with_Hands_Open presses an elbow 5 to 6 cm into his side, Pim's and Lily's sink a hand in a thigh, measured on
         their own skins (tools/probes/e5c3arms.mjs RUN=lab); the films show the gesture only from the chest up) */
      P.stillTalk = true;
      P.hidden = !st; P.group.visible = false;
      return P;
    }
    cast.desmond = castOne('desmond', 'p53desmond', at0('knock', 'desmond'));
    /* (v35.0) THE HOLLOWS OF HIS NOSE ARE DARK. The model's own nostrils are painted the colour of his cheeks to their very back, so near him in the lift each held a pale bead, like a stud. The points that lie in the two hollows (along two lines into each, measured on his near body's file from the tip of his nose at `k`,
       in the file's own units: a unit is 0.85 m) are darkened, 380 of its 196,000, and nothing else of him; a file made again with its nostrils dark (the faces' own tool darkens them) needs none of it */
    function noseDark(q, k) {
      const g = q.geometry, p = g.attributes.position, n = g.attributes.normal; if (!p || !n || g.attributes.color) return;
      const N = p.count, c = new Uint8Array(N * 3).fill(255), P = new THREE.Vector3(), U = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), D = new THREE.Vector3(), cl = (v) => Math.max(0, Math.min(1, v)); let did = 0;
      for (let i = 0; i < N; i++) { P.fromBufferAttribute(p, i); P.x -= k[0]; P.y -= k[1]; P.z -= k[2]; if (Math.abs(P.x) > 0.024 || P.y > 0.016 || P.y < -0.023 || P.z > -0.008 || P.z < -0.052) continue;
        const s = P.x < 0 ? -1 : 1; let w = 0; U.fromBufferAttribute(n, i).normalize(); A.set(s * 0.014, -0.012, -0.0185);
        for (const back of [false, true]) { if (back) B.set(s * 0.0134, -0.0092, -0.037); else B.set(s * 0.0122, 0.006, -0.04);
          B.sub(A); const t = cl(D.copy(P).sub(A).dot(B) / B.lengthSq()); D.copy(A).addScaledVector(B, t).sub(P); const r = D.length(), f = U.dot(D) / (r + 1e-9);
          w = Math.max(w, back ? cl((0.0066 - r) / 0.0018) * cl((-0.0215 - P.z) / 0.004) : Math.max(cl((0.0088 - r) / 0.003) * cl((f - 0.15) / 0.35), cl((0.006 - r) / 0.0016))); }
        if (w > 0.004) { did++; c[i * 3] = 255 * (1 - 0.895 * w); c[i * 3 + 1] = 255 * (1 - 0.934 * w); c[i * 3 + 2] = 255 * (1 - 0.944 * w); } }
      if (did < 100 || did > 2000) { console.warn('p53desmondh: his nostrils are not where they were measured (' + did + ' points): left as they are'); return; }
      g.setAttribute('color', new THREE.BufferAttribute(c, 3, true)); for (const m of [].concat(q.material)) { m.vertexColors = true; m.needsUpdate = true; }
    }
    if (have('p53desmondh')) parseOnce('p53desmondh').then(({ scene: s }) => { if (alive) s.traverse(q => { if (q.isSkinnedMesh) noseDark(q, [-0.000244, 0.796625, 0.143437]); }); }).catch(() => {});      // (its own failure is told where the body is landed)
    cast.pim = castOne('pim', 'p53pim', at0('lobby', 'pim'));
    /* (v35.0, R240 to R242) HER BADGE SAYS HER NAME. The model's own is a white plate with nothing on it. The letters are laid on it, eight points measured on her body's file (where each lies as the body is bound, and how much of each bone it goes with, the badge's own share), so they go with her chest as the badge does, on her near body
       and her far one */
    whenReady(cast.pim, (P) => {
      const near = P.lv && P.lv[1] && P.lv[1][0]; if (!near || !near.skeleton) return;
      const BN = ['Spine01', 'LeftShoulder', 'Spine02', 'LeftArm'], ix = BN.map(n => near.skeleton.bones.findIndex(b => b.name === n)); if (ix.some(i => i < 0)) { console.warn('p53pim: a bone her badge goes with is not there: it stays blank'); return; }
      const AT = [[0.07384, 0.53065, 0.12174, 0.39, 0.38, 0.23, 0], [0.10014, 0.52929, 0.11609, 0.36, 0.41, 0.22, 0.01], [0.12469, 0.52951, 0.10833, 0.31, 0.39, 0.22, 0.08], [0.14876, 0.52977, 0.1001, 0.28, 0.38, 0.2, 0.14], [0.07497, 0.50807, 0.13676, 0.42, 0.32, 0.26, 0], [0.09986, 0.50719, 0.1309, 0.4, 0.35, 0.25, 0], [0.12535, 0.508, 0.12256, 0.34, 0.35, 0.24, 0.08], [0.14915, 0.5074, 0.11462, 0.32, 0.37, 0.23, 0.08]];
      const g = new THREE.BufferGeometry(), p = [], n = [], u = [], si = [], sw = []; AT.forEach((a, i) => { const s = a[3] + a[4] + a[5] + a[6]; p.push(a[0], a[1], a[2]); n.push(0.247, 0.536, 0.807); u.push((i % 4) / 3, i < 4 ? 1 : 0); si.push(...ix); sw.push(a[3] / s, a[4] / s, a[5] / s, a[6] / s); });
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex([4, 5, 1, 4, 1, 0, 5, 6, 2, 5, 2, 1, 6, 7, 3, 6, 3, 2]); owned.push(g);
      const [c, x] = wCanvas(320, 108); x.clearRect(0, 0, 320, 108); x.fillStyle = '#182c5c'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 72px Arial, Helvetica, sans-serif'; x.fillText('PIM', 160, 44); x.font = '22px Arial, Helvetica, sans-serif'; x.fillText('Reception', 160, 92);
      const m = new THREE.MeshStandardMaterial({ map: tex(done(THREE, c, false)), roughness: 0.6, metalness: 0, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }); mats.push(m);
      const q = new THREE.SkinnedMesh(g, m); q.name = 'the name on her badge'; q.frustumCulled = false; q.castShadow = q.receiveShadow = false; q.renderOrder = 1; near.parent.add(q); q.bind(near.skeleton, near.bindMatrix);
    });
    cast.lily = castOne('lily', 'p53lily', null);
    /* v35.0 (R238 to R242): THE THREE STAND AS PEOPLE STAND, in the films alone: what is laid is laid over their takes and the ways above for the one picture and taken off again (src/people/index.mjs). Their standing takes rock from foot to foot without stopping, the head 12 cm to and fro (two judges of this chapter, of both versions alike: "everybody rocks, by up to a third of the
       picture, while the lens stays put"): a fifth of that is left, and now and then a change of leg. Their walks, starts, stops and turns are gathered here already, so those are let be */
    if (ctx.lib) { const OWN = { not: ['play'], pace: false, soft: false, ease: false, turns: 520, rock: true }; ctx.lib.people(THREE, { who: {
      desmond: { ...OWN, P: () => cast.desmond, seed: 41, leg: 0.5 }, pim: { ...OWN, P: () => cast.pim, seed: 37, leg: 0.6 }, lily: { ...OWN, P: () => cast.lily, seed: 61, leg: 0.6, slow: 1.2 } } }); }
    /* (v35.0, R240 to R242) THE FOLDS UNDER THEIR ARMS ARE CLOTH. As an arm moves in, the web of cloth at the armpit folds over and its inner side shows: drawn as an inner side is, lit from behind, it stood as a dark (on Desmond a pale) scrap with hard edges, a hole in the blouse. There, and only there (within 9 to 13 cm of the two
       places, measured in each body's file over every take they stand and sit in), the inner side takes its light as the cloth beside it does, the face it turns mirrored toward the lens, so the light runs on over the fold. Sleeves' and collars' insides stay as dark as they were */
    function foldLit(mt, a, b) {
      if (!mt || mt.userData.foldLit) return; mt.userData.foldLit = true; const was = Object.prototype.hasOwnProperty.call(mt, 'onBeforeCompile') ? mt.onBeforeCompile : null, A = { value: new THREE.Vector3(...a) }, B2 = { value: new THREE.Vector3(...b) };
      mt.onBeforeCompile = (sh, r) => { if (was) was.call(mt, sh, r); sh.uniforms.uPitA = A; sh.uniforms.uPitB = B2;
        const put = (s, at, add) => { if (!s.includes(at)) console.warn('e5c3: a fold\'s light has no place in this shader', at); return s.replace(at, add); };
        sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\nuniform vec3 uPitA, uPitB; varying float vPit;'), '#include <begin_vertex>', '#include <begin_vertex>\nvPit = smoothstep(0.130, 0.090, min(distance(position, uPitA), distance(position, uPitB)));');
        sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\nvarying float vPit;'), '#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif (!gl_FrontFacing && vPit > 0.0) { vec3 fv = normalize(vViewPosition), fo = -normal; normal = normalize(mix(normal, fo - 2.0 * min(dot(fo, fv), 0.0) * fv, vPit)); }'); };
      mt.needsUpdate = true;
    }
    for (const [P0, a, b] of [[cast.lily, [0.206, 0.393, 0.071], [-0.210, 0.389, 0.066]], [cast.desmond, [0.191, 0.393, 0.075], [-0.226, 0.360, 0.016]]]) {
      whenReady(P0, (P) => { for (const q of P.lv[1] || []) for (const mt of [].concat(q.material)) foldLit(mt, a, b); });
      if (P0 && have(P0.key + 'h')) parseOnce(P0.key + 'h').then(({ scene: s }) => { if (alive) s.traverse(q => { if (q.isSkinnedMesh) for (const mt of [].concat(q.material)) foldLit(mt, a, b); }); }).catch(() => {});      // (its own failure is told where the body is landed)
    }

    /* ================================================================ WHAT SPIRIT VISION SEES (the plan's 4 and 6): nothing on
       the people; the force through 508's door is the play's and the films' own (c_play.js, c_yfilm.js) */

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Each person at the station of
       the phase (null: not in the place) */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false;
      put(P, st.x, st.z, st.ry, st.y != null ? st.y : 0);
      if (P.ready) P.group.visible = true;
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.room; worldAt = p;
      standAt(cast.desmond, st.desmond || null);
      standAt(cast.pim, st.pim || null);
      standAt(cast.lily, st.lily || null);
      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry; pitch.rotation.x = -0.05; }
    }
    function worldFrame(wdt, st) {
      peopleTick(wdt, st !== 'cine');
      if (st !== 'cine') { peopleLevels(); lodTick(); }
    }
    function worldReset() { worldAt = null; worldRest(); worldPhase('room', false); }
    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)); }
    /* ================================================================ THE PLAY (masters/v31.0/parts/c_play.js: the plan's 5 and
       6, its 7)
       THE PHASES (the plan's 5: each a save): room -> knock -> fifth -> retreat -> lift.
         room     HIS ROOM, 304, "Settled in": a quiet while (the window, the town and the far chedi, the air conditioner's
                  rattle, the tokay outside); then BANGING on his door. "Open the door." (a press: it opens as he reaches it)
         knock    "Brother, please come": Desmond in the corridor; his line and Zavier's; "Go with Desmond to his room." (the
                  lift marked); Desmond walks ahead to the lift; in the car (a press: "Get in the lift"), the doors close,
                  the numbers climb 3, 4, 5 while they talk; the doors open on the fifth floor (the car on the fifth floor:
                  the same car, a world away, its doors shut while it changes: nothing is seen)
         fifth    "The fifth floor": Desmond walks ahead, stops short of 508, holds out the key (it floats across:
                  R17), his line; "Open Desmond's door." (a press): THE DOOR's film (`door`, unskippable the first time),
                  `retreat` booked before it
         retreat  BACK AWAY (the plan's 6): its instructions and START (the briefing-only kind, its own picture `blow`); then
                  play: back down the corridor to the lift, the rushes, BLOW (the chapter's button), the shove (the
                  eighty-fifth seam), the lift's numbers climbing; "Get in the lift." (a press) and THE LIFT's film, `lift`
                  booked before it
         lift     the decision (the plan's 7), opened as the lobby's lift doors open; opened again from the lift's panel
       A Continue lands at the START of its phase, and what was done rides the phase string. The phase string is the save's
       only receipt (v7.3). */
    const W = DATA.words;
    const PHASES = ['room', 'knock', 'fifth', 'retreat', 'lift'];
    /* THE RECEIPTS a phase can carry on the phase string:
         room   k the knock heard (a Continue after it: the order to open stands at once)
         knock  r the ride under way (a Continue lands at the door again: the lines and the walk are the phase)
         fifth  g the key given (a Continue: the key in hand, the order to open stands) */
    const RECEIPTS = { room: ['k'], knock: ['r'], fifth: ['g'], retreat: [], lift: [] };
    const play = { run: 0, busy: false, found: new Set() };
    let phase = null, booted = false, decOpen = false, lookName = 'ROOM';
    const live = (run) => alive && run === play.run;
    const myX = () => yaw.position.x, myZ = () => yaw.position.z;
    const distTo = (x, z) => Math.hypot(myX() - x, myZ() - z);

    function mark() { return (RECEIPTS[phase] || []).filter(c => play.found.has(c)).join(','); }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'room', f = new Set(tag.split(',').filter(Boolean));   // (a chapter-start save, no phase, begins in his room)
      return { p, found: RECEIPTS[p].filter(c => f.has(c)) };
    }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }
    function got(c) { play.found.add(c); saveMark(); }
    /* A PHASE BOOKED: the phase string says it from now, with nothing done in it yet; the order that was up is done, and the
       new phase's order waits for whatever hands off to it (v21.21) */
    function book(p) {
      phase = p; play.found = new Set();
      if (kit) { kit.setPhase(p + ':'); kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
      strain.urge = false;
    }

    /* ---------------------------------------------------------------- the light of each phase (the chapter's own presets) */
    const LOOK_OF = { room: 'ROOM', knock: 'HALL', fifth: 'HALL', retreat: 'HALL', lift: 'LOBBY' };
    function lookAt0(name, secs = 0) { lookName = name; worldLook(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || HALL, secs); }

    /* ---------------------------------------------------------------- the chapter's clock and its one voice at a time
       (chapter 3's queue, as episode 4 and episode 5's chapters copy it). The clock runs in play only, on wall time, so a
       panel stands it still while a voice plays on (v21.21); the line queue and every timer of the play run on it. */
    const dayClock = { t: 0 };
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();
    const speak = { until: 0, pending: null, voiceTo: 0, src: null, name: null };
    function speakReset() { speak.until = 0; speak.pending = null; speak.voiceTo = 0; speak.src = null; speak.name = null; }
    const lineBusy = () => dayClock.t < speak.until || !!speak.pending || lineQ.length > 0;
    /* A LINE WHOSE TAKE HAS NOT LANDED IS SHOWN: its words at the foot of the screen for its length, under who says them */
    function showLine(name) {
      const L = LINES[name];
      if (!L || !kit || !kit.captions) return;
      kit.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.4, text: L[2], sub: WHO[L[0]] || '' }]);
    }
    /* WHO SAYS IT TALKS FROM THE LINE'S OWN START and rests after (v11.4), and looks at the lens */
    const SPEAKER = { ds: () => cast.desmond, pm: () => cast.pim, ly: () => cast.lily };
    function speakerStarts(name) {
      const L = LINES[name], f = L && SPEAKER[L[0]]; if (!f) return;
      const P = f(); if (!P || !P.ready || P.hidden) return;
      if (P.talkTake && !walkerOf(P) && !P.stillTalk) talk(P, SECS[name] || 2.5);
      gaze(P, 'lens', { secs: 0.7, reach: 0.7 });
      after((SECS[name] || 2.5) + 0.6, () => { if (P.gaze && P.gaze.target === 'lens') gaze(P, null, { secs: 1.0 }); });
    }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length; a line with no take
       yet (not in VOICED) is shown at once; a voiced line whose bytes have not landed is held a while and then shown, so a
       beat chained on a line never stops */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = (silent) => { speak.voiceTo = dayClock.t + (SECS[name] || 2.5); speak.until = speak.voiceTo + 0.25; heard.add(name); speakerStarts(name); if (silent) showLine(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if (!VOICED.has(name)) { start(true); return true; }
      if ((soundOff && soundOff()) || !worldSfx) { start(false); return true; }
      { const src = worldSfx(name, vol, 1, pan); if (src) { speak.src = src; speak.name = name; start(false); return true; } }
      speak.pending = { name, vol, start, pan, give: dayClock.t + 6.0 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (soundOff && soundOff()) { speak.pending = null; q.start(false); return; }
      if (dayClock.t > q.give) { speak.pending = null; q.start(true); return; }
      const src = worldSfx(q.name, q.vol, 1, q.pan);
      if (src) { speak.pending = null; speak.src = src; speak.name = q.name; q.start(false); }
      else speak.until = dayClock.t + 0.2;
    }
    /* (R41, Chad, 12 Dec 2026: "Same for every hit the player gets, but maybe more like an ughh sound": a hit landing while he
       is speaking knocks the words out of him: his line taken down in 60 ms (the engine's own `__g`, "so a caller can ramp it
       down instead of cutting it dead") and the window it held let go, so his grunt is heard alone; `who` names whose line
       may be cut (his own, at a hit; anyone's, as he faints)) */
    function cutLine(who) {
      const s = speak.src, n = speak.name;
      if (!s || !n || dayClock.t >= speak.voiceTo || (who && !n.startsWith(who))) return false;
      try { const g = s.__g && s.__g.gain, ac = s.context, t = ac ? ac.currentTime : 0;
        if (g && ac) { g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + 0.06); }
        s.stop(ac ? t + 0.08 : 0); } catch (e) { }
      speak.src = null; speak.name = null; speak.voiceTo = dayClock.t; speak.until = dayClock.t;
      return true;
    }
    const lineQ = [];
    function queueLine(name, onStart, vol = 1, pan = 0) { lineQ.push({ name, onStart, vol, pan }); }
    function queueFn(fn) { lineQ.push({ fn }); }
    function queueGap(gap) { lineQ.push({ gap }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ.shift();
      if (q.fn) { q.fn(); return; }
      if (q.gap) { speak.until = dayClock.t + q.gap; return; }
      sayLine(q.name, q.vol, q.onStart, q.pan);
    }
    /* a line of the script, by its key; a person's line heard from where they stand */
    function say(name) { if (!LINES[name]) console.warn('e5c3: no line ' + name + ' in the script'); queueLine(name); }
    function sayFrom(P, name) { if (!LINES[name]) console.warn('e5c3: no line ' + name + ' in the script'); queueLine(name, null, 1, P && P.group ? panTo(P.group.position.x, P.group.position.z) : 0); }
    /* what follows the lines now queued, once every one of them is done (v21.21); dropped if the phase has been left */
    function andThen(fn) { const run = play.run; queueFn(() => { if (live(run)) fn(); }); }

    /* ---------------------------------------------------------------- the orders (one at a time, after the lines that
       hand off to them: v21.21; COMPLETE only for what he did: v8.7), each marked where it lives (v14.8) */
    function objectiveFor(opts) {
      if (!kit || play.busy) return;
      let o = null, wp = null;
      if (phase === 'room' && play.found.has('k')) { o = W.objDoor; wp = SPOT.door304; }
      else if (phase === 'knock') { o = W.objLift; wp = SPOT.lift3; }
      else if (phase === 'fifth' && play.found.has('g')) { o = W.objOpen508; wp = SPOT.door508; }
      kit.objective(o, opts);
      kit.waypoint(wp);
    }

    /* ---------------------------------------------------------------- a film from play, and what it hands to. A film
       the engine will not play (not in play, or no such film) costs the film, never the story: its hand-off runs */
    function film(key, next, o = {}) {
      const run = play.run, go = () => { if (live(run)) next(); };
      if (!kit || !kit.film || !kit.film(key, Object.assign({ onDone: go, layFirst: true }, o))) go();
    }

    /* ================================================================ WHERE HE IS AND WHAT HE PRESSES (each mark at the
       height it is read at: v7.5; each a press on the thing itself: v14.7) */
    const SPOT = {
      door304: { x: FL3.x + COR.x1 + COR.wall + 0.25, y: 1.3, z: FL3.z + doorZ(1) },
      lift3:   { x: FL3.x, y: 1.4, z: FL3.z + COR.zl - 0.2 },
      door508: { x: FL5.x + COR.x1 - 0.12, y: 1.3, z: FL5.z + doorZ(3) },
      lift5:   { x: FL5.x, y: 1.4, z: FL5.z + COR.zl - 0.2 },
      panel:   { x: LOB.x, y: 1.3, z: LB.z0 - 0.4 }
    };
    const _hv = new THREE.Vector3();
    /* a mark pressed as the thing itself (a tap or a click within a share of the screen of where it is drawn) */
    const markHit = (posF, frac = 0.09) => function (x, y) {
      const p = posF(), r = Math.min(innerWidth, innerHeight) * frac;
      camera.updateMatrixWorld();
      _hv.set(p.x, p.y, p.z).project(camera);
      return _hv.z < 1 && Math.hypot(x - (_hv.x * 0.5 + 0.5) * innerWidth, y - (-_hv.y * 0.5 + 0.5) * innerHeight) < r;
    };

    /* ================================================================ R17 (CLAUDE.md, "A HAND IS SHOWN ONLY WHERE IT CAN BE
       SHOWN RIGHT"): NO HAND OF HIS IS DRAWN. What he carries floats in the hands' own scene (the lens's frame), found once
       through the engine's right arm, as episode 5's chapters float theirs (flRoot, flShow, flPutAway); his arms are kept out
       of the hands' root while the chapter plays (flNoArms) and given back as it is left */
    const FL = { root: null, hid: new Set(), rootVis: null, held: new Map() };
    const FLOAT53 = { key: { at: [0.04, -0.12, -0.42], tilt: -0.35 }, phone: { at: [0.03, -0.10, -0.40], tilt: -0.9 } };
    function flRoot() {
      if (FL.root) return FL.root;
      if (!kit || !kit.hold) return null;
      const a = new THREE.Group(); kit.hold(a, { hand: 'right', bare: true });
      let q = a; while (q.parent && !q.parent.isScene) q = q.parent;
      kit.hold(null, { hand: 'right' });
      if (q !== a && q.parent && q.parent.isScene && q.parent !== scene) FL.root = q;
      return FL.root;
    }
    const hasLight = (c) => { let y = false; c.traverse(q => { if (q.isLight) y = true; }); return y; };
    function flShow(g, A, k) {
      const root = flRoot(); if (!root || !g || !A) return;
      if (g.parent !== root) root.add(g);
      if (FL.rootVis == null) FL.rootVis = root.visible;
      root.visible = true; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0);
      const mine = new Set(FL.held.keys());
      for (const c of root.children) if (!mine.has(c) && c.visible && !hasLight(c)) { FL.hid.add(c); c.visible = false; }
      g.visible = k > 0.001;
      g.position.set(A.at[0], A.at[1] - 0.35 * (1 - smo(c01(k))), A.at[2]);
      g.rotation.set(A.tilt, 0, 0);
    }
    function flPutAway(g) {
      if (g && g.parent) g.parent.remove(g);
      if (g) FL.held.delete(g);
      if (FL.held.size) return;
      if (FL.root && FL.rootVis != null) FL.root.visible = FL.rootVis; FL.rootVis = null;
    }
    function flNoArms(st) {
      if (st === 'cine') return;
      const root = FL.root || (st === 'play' ? flRoot() : null); if (!root) return;
      for (const c of root.children) if (!FL.held.has(c) && c.visible && !hasLight(c)) { FL.hid.add(c); c.visible = false; }
    }
    function carry(g, name) { if (!g) return; if (name) FL.held.set(g, { at: FLOAT53[name], k: 0 }); else flPutAway(g); }
    function flTick(wdt, st) {
      flNoArms(st);
      for (const [g, H] of FL.held) { H.k = Math.min(1, H.k + (wdt || 0) / 0.5); if (st === 'cine') g.visible = false; else flShow(g, H.at, H.k); }
    }
    function flRestore(leaving) {
      for (const g of [...FL.held.keys()]) flPutAway(g);
      if (leaving) { for (const c of FL.hid) c.visible = true; FL.hid.clear(); }
    }
    /* 508'S KEY CARD, its big plastic tag (a red tag with the number in white, a brass ring), made here: a few clean shapes
       (R13 of episode 5 chapter 1: simple enough to make in code), floated as R17 floats a carried thing. (R20, his words:
       "The room keys, can remove the actual key and treat it as a tappable card. Just remove the key part and keep the rest
       of the model." The brass key that hung from the ring is gone; the tag is the card, tapped on 508's reader in the door's
       film: c_yfilm.js picDoor) */
    const key53 = (() => {
      const g = new THREE.Group(); g.name = "508's key card on its tag";
      const [c, x] = wCanvas(128, 256); x.fillStyle = '#a8241c'; x.fillRect(0, 0, 128, 256); wSpots(x, 128, 256, rng(53401), 16, 0.05, 6, 24);
      x.fillStyle = '#f4ece0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 54px Arial, Helvetica, sans-serif'; x.fillText('508', 64, 140);
      x.font = 'bold 18px Arial, Helvetica, sans-serif'; x.fillText('HOTEL', 64, 200);
      const mt = M({ map: tex(done(THREE, c, false)), roughness: 0.35, emissive: 0x100404 });
      /* (R14, photographed floating before him on a phone: a plain red tag, no number: a rounded box lays its picture in
         metres, so its 5 by 10 cm faces showed a red corner of the 128 by 256 picture. Its body is the red, and the picture
         is laid whole on each face, front and back, 0.6 mm proud of it, read the right way round from each side) */
      rbox(M({ color: 0xa8241c, roughness: 0.35, emissive: 0x100404 }), 0, -0.06, 0, 0.05, 0.1, 0.012, 0.012);
      quadUV(mt, [-0.02, -0.105, 0.0066], [0.02, -0.105, 0.0066], [0.02, -0.015, 0.0066], [-0.02, -0.015, 0.0066]);
      quadUV(mt, [0.02, -0.105, -0.0066], [-0.02, -0.105, -0.0066], [-0.02, -0.015, -0.0066], [0.02, -0.015, -0.0066]);
      flush(g);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0018, 6, 18), mBrass); ring.position.set(0, 0.002, 0); owned.push(ring.geometry); g.add(ring);
      return g;
    })();

    /* ================================================================ PEOPLE WALKING IN PLAY (Desmond to the lift, ahead of him
       on the fifth floor): along a path at the pace of their own walk (its travel over its length, the people's machinery's
       `P.travel`: v26.0, never a speed made up), turned along the way, their walk on while they move and their rest when they
       arrive; on wall time (v7.1). `walkTo(P, [[x, z], ...], { done, speed })` */
    const walkers = [];
    const walkerOf = (P) => walkers.find(w => w.P === P) || null;
    /* (R15: the pace the take walks at, read from its planted foot (c_cast.js `pace`); its hips' own travel only where the
       take really travels; 1.1 m a second if neither can be read) */
    /* (R20, "the guy with glasses need to run faster not walk, he seems too chill": a run is paced the same way, from its own
       planted foot, inside a run's range: RUN53 is the take he runs in, the one measured best on his body) */
    const RUN53 = 'Run_02';
    function walkPace(P, tk = 'Walking') { const pc = P.pace && P.pace[tk], tr = P.travel && P.travel[tk], a = P.acts && P.acts[tk];
      const run = /^Run/.test(tk), lo = run ? 1.8 : 0.6, hi = run ? 4.2 : 1.8;
      if (pc > 0.3) return Math.max(lo, Math.min(hi, pc));
      const tv = tr && a ? Math.hypot(tr[0], tr[1]) / Math.max(0.3, a.getClip().duration) : 0;
      return tv > 0.3 ? Math.max(lo, Math.min(run ? hi : 1.6, tv)) : (run ? 2.8 : 1.1); }
    function walkTo(P, path, o = {}) {
      if (!P) return;
      for (let i = walkers.length - 1; i >= 0; i--) if (walkers[i].P === P) walkers.splice(i, 1);
      const pts = [[P.group.position.x, P.group.position.z], ...path];
      const seg = []; let L = 0; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
      const tk = o.take && P.acts && P.acts[o.take] ? o.take : 'Walking';
      walkers.push({ P, pts, seg, L, s: 0, speed: o.speed || 0, done: o.done || null, face: o.face != null ? o.face : null, take: tk });
      if (P.acts && P.acts[tk]) take(P, tk, 0.35);
    }
    /* (R26, Chad, 11 Dec 2026: "now desmond's running speed makes him dart out instantly at super high speed, make his running
       speed consistent instead of being so fast at the start". Build 24 moved him at the run's full 4 m a second from the
       first frame, while his run was still fading in from standing: a dart. Now every walk and run picks up from standing
       (WALK_ACC, RUN_ACC m/s/s) to one steady pace and eases down into its last metre, and the take plays at the speed he
       is really moving (its timeScale the share of its own pace, never under a third), so the feet keep to the ground the
       whole way. A run's steady pace is RUN_V (3.3 m a second: a man running in a corridor), not the take's 4.0) */
    const WALK_ACC = 2.2, RUN_ACC = 3.2, RUN_V = 3.3, WALK_DEC = 1.8, RUN_DEC = 3.0;
    function walkTick(wdt) {
      for (let i = walkers.length - 1; i >= 0; i--) {
        const w = walkers[i], P = w.P, run = /^Run/.test(w.take), pace = walkPace(P, w.take);
        const vTop = w.speed || (run ? Math.min(RUN_V, pace) : pace) * (w.slow || 1);
        const left = w.L - w.s, dt = Math.min(0.1, wdt);
        const vEnd = Math.sqrt(2 * (run ? RUN_DEC : WALK_DEC) * Math.max(0, left)) + 0.25;
        w.v = Math.min(vTop, vEnd, (w.v || 0) + (run ? RUN_ACC : WALK_ACC) * dt);
        const v = w.v, act = P.acts && P.acts[w.take];
        if (act && pace > 0.3) act.timeScale = Math.max(0.34, Math.min(1.15, v / pace));
        const s1 = Math.min(w.L, w.s + v * dt);
        let s = s1, k = 0; while (k < w.seg.length - 1 && s > w.seg[k]) { s -= w.seg[k]; k++; }
        const a = w.pts[k], b = w.pts[k + 1] || a, u = w.seg[k] > 1e-6 ? Math.min(1, s / w.seg[k]) : 1;
        const x = a[0] + (b[0] - a[0]) * u, z = a[1] + (b[1] - a[1]) * u;
        /* (R15: a walk that would bring his solid onto the player waits for him to step aside: at rest after a quarter of a
           second, walking on when the way is clear. Only a step TOWARD the player waits: one away from him never does) */
        if (P === cast.desmond && walksInto(P, x, z)) {
          w.held = (w.held || 0) + wdt; w.v = 0;
          if (w.held > 0.25 && !w.resting) { rest(P, 0.3); w.resting = true; }
          continue;
        }
        if (w.resting) { take(P, w.take, 0.3); w.resting = false; }
        w.held = 0; w.s = s1;
        const want = Math.atan2(b[0] - a[0], b[1] - a[1]);
        const ry = P.group.rotation.y + angTo(P.group.rotation.y, want) * Math.min(1, wdt * 6);
        put(P, x, z, ry, 0);
        if (w.s >= w.L - 1e-4) {
          walkers.splice(i, 1);
          if (act) act.timeScale = 1;
          if (w.face != null) P.group.rotation.y = w.face;
          rest(P, 0.5);
          if (w.done) w.done();
        }
      }
    }

    /* ================================================================ DESMOND'S SOLID IN PLAY (R15: "the player can clip through
       him with no collision detection": nobody in the chapter had a solid, and he stands and walks in the corridors the
       player walks in). A column of his size (0.44 m square; the engine keeps 0.14 m round every solid) that follows him
       every frame of play while he is in the place: taken away while he is hidden, and never shut over the player (a
       solid moved onto him would hold him inside it: the engine refuses every step that stays in one), so where the
       two stand together after a film or a Continue it waits until he has stepped out; his walk waits for the player
       rather than walk into him (walkTick). A film never asks it: it is moved only in play (storyTick) */
    const DES_HALF = 0.22, DES_REACH = DES_HALF + 0.14 + 0.06;
    const desSolid = solidBox(DES_HALF * 2, 2.2, DES_HALF * 2, 0, -5, 0);
    const desSol = { on: false, x: 0, z: 0 };
    function walksInto(P, x, z) {
      const px = myX(), pz = myZ();
      if (Math.abs(px - x) >= DES_REACH || Math.abs(pz - z) >= DES_REACH) return false;
      return Math.hypot(px - x, pz - z) < Math.hypot(px - P.group.position.x, pz - P.group.position.z);
    }
    function desOff() { if (!desSol.on) return; desSolid.position.y = -5; if (typeof reblock === 'function') reblock(desSolid, true); desSol.on = false; }
    function desTick() {
      const P = cast.desmond;
      if (!P || !P.ready || P.hidden || !P.group.visible || !phase || phase === 'room') { desOff(); return; }
      const x = P.group.position.x, z = P.group.position.z, r = DES_HALF + 0.14 + 0.02;
      if (Math.abs(myX() - x) < r && Math.abs(myZ() - z) < r) { desOff(); return; }
      if (desSol.on && Math.abs(desSol.x - x) < 0.004 && Math.abs(desSol.z - z) < 0.004) return;
      desSolid.position.set(x, 1.1, z);
      if (typeof reblock === 'function') reblock(desSolid, false);
      desSol.on = true; desSol.x = x; desSol.z = z;
    }

    /* ================================================================ PLAY 1 · HIS ROOM, "SETTLED IN" (the plan's 5, beat 2): a
       quiet while, then the banging on his door; "Open the door." */
    /* (R17, "The door loud banging at the start of the chapter can start slightly earlier": 12 s of play in his room before
       it, now 8: the room's quiet kept long enough to be heard, the black of the opening long lifted by then) */
    const KNOCK_AT = 8.0;
    function roomBegin(found) {
      lookAt0(LOOK_OF.room); warm('room');
      WORLD.doorOpen(3, 304, 0); WORLD.liftDoors(3, 1); WORLD.liftNum('3');
      if (found.includes('k')) { after(0.6, () => objectiveFor()); return; }
      const run = play.run;
      /* (R20, his words: "When player is in the room, can have a voiceline like 'finally back in my room, time to take a
         shower and turn in early tonight.. '": said as he wrote it, a moment into play; the banging after it, never over it:
         at KNOCK_AT if the line is done, else 0.6 s after it ends) */
      after(1.2, () => { if (live(run) && phase === 'room' && !play.found.has('k')) { say('zv53r1');
        /* (R34: he begins BACK AWAY with his LP Phiboon amulet in his bag: it comes off here, as he gets ready to shower) */
        andThen(() => { if (phase === 'room') amuletOff(); }); } });
      after(KNOCK_AT, () => { if (!live(run) || phase !== 'room') return;
        if (lineQ.length || speak.pending || dayClock.t < speak.until) { queueGap(0.6); andThen(() => { if (phase === 'room') knock(); }); }
        else knock(); });
    }
    /* the banging (hard and fast), the phone buzzing with it, and the order */
    function knock() {
      if (play.found.has('k')) return;
      sfx53('u53bang', 0.9, panTo(SPOT.door304.x, SPOT.door304.z));
      /* (R26: its sting, the room's music gone under it) */
      sfx53('u53sknock', 0.75, 0);
      if (kit && kit.buzz) kit.buzz([60, 80, 60, 80, 60]);
      got('k');
      const run = play.run;
      /* (R14's code read: the door can be pressed the moment the first banging is heard, and the second came 1.6 s after it
         whatever had happened, over an open door and Desmond already talking: it comes only while the door is still shut) */
      after(1.6, () => { if (!live(run) || phase !== 'room' || play.busy) return; sfx53('u53bang', 0.75, panTo(SPOT.door304.x, SPOT.door304.z)); objectiveFor(); });
    }
    /* "Open the door.": the door swings in as he reaches it (no hand drawn: R17), Desmond in the corridor */
    /* (R10, "the door abruptly opens instead of a smooth slow open": 304 swung open in 0.6 s; now 1.6 s, eased at both ends) */
    const door53 = { k: 0, want: 0, F: 3, no: 304, secs: 1.6 };
    function openDoor304() {
      if (phase !== 'room' || play.busy) return false;
      play.busy = true; const run = play.run;
      if (kit) { kit.objective(null, { complete: true }); kit.waypoint(null); }
      sfx53('u53latch', 1, panTo(SPOT.door304.x, SPOT.door304.z));
      /* (R14, photographed on a phone: the leaf swings 95 degrees into the room round its hinge, its edge 0.89 m from it, and
         the press reaches 1.9 m, so a player who walks up to the door and presses it from just inside had the door come
         through his face. He steps back as he opens it, as anyone does: out along the line from the hinge through where he
         stands, to 1.12 m from it, over 0.9 s (the engine's shove, its look untouched), clear of the leaf's edge before it
         gets to him; nothing moves if he already stands clear) */
      { const hx = FL3.x + COR.x1 + COR.wall - 0.03, hz = FL3.z + doorZ(1) - DOOR_W / 2 + 0.006, dx = myX() - hx, dz = myZ() - hz, d = Math.hypot(dx, dz);
        const a = Math.atan2(dx, dz) * 180 / Math.PI;
        if (d < 1.12 && a > -10 && a < 110 && kit && kit.shove) kit.shove({ x: hx, z: hz }, { m: 1.12 - d, secs: 0.9, tilt: 0 }); }
      door53.F = 3; door53.no = 304; door53.want = 1;
      standAt(cast.desmond, STATION.knock.desmond);
      after(0.5, () => { if (!live(run)) return;
        book('knock'); play.busy = true;
        lookAt0(LOOK_OF.knock, 1.2);
        knockTalk(); });
      return true;
    }
    function knockTalk() {
      const P = cast.desmond;
      sayFrom(P, 'ds53k1');                                     // "Brother! Sorry, sorry, so late. ..."
      say('zv53k1');                                            // "Okay. Okay, let's go and see."
      andThen(() => { play.busy = false; objectiveFor();
        /* he goes ahead to the lift, and waits in it */
        walkTo(P, [[FL3.x + 0.05, FL3.z + doorZ(1) + 0.9], [FL3.x - 0.1, FL3.z + COR.zl - 0.6], [FL3.x + 0.35, FL3.z + CAR.z0 + 0.9]], { face: Math.PI, take: RUN53 });
      });
    }
    /* PLAY 2 · KNOCK: in the lift and up (a press at its doors) */
    function knockBegin(found) {
      lookAt0(LOOK_OF.knock); warm('knock');
      WORLD.doorOpen(3, 304, 1); door53.k = 1; door53.want = 1; WORLD.liftDoors(3, 1); WORLD.liftNum('3');
      standAt(cast.desmond, STATION.knock.desmond);
      play.busy = true; knockTalk();
    }
    function getInLift3() {
      if (phase !== 'knock' || play.busy) return false;
      play.busy = true; got('r'); const run = play.run;
      if (kit) { kit.objective(null, { complete: true }); kit.waypoint(null); }
      /* into the car beside Desmond, turned to its doors (R10: the doors close slowly, on their own sound). (R14's code read:
         IN A SHORT DIP TO BLACK, as episode 5 chapter 2 moves him (v24.12: a change in the world made where it cannot be
         seen): he was put into the car and turned about in one frame in view, from as far as the press reaches, and Desmond
         with him from wherever his walk had got to, mostly still in the corridor, since he walks slower than a player) */
      if (kit && kit.fade) kit.fade(1, 0.3);
      after(0.35, () => { if (!live(run)) return;
        const P = cast.desmond;
        if (walkerOf(P)) { walkers.splice(walkers.indexOf(walkerOf(P)), 1); }
        standAt(P, { x: FL3.x + 0.35, z: FL3.z + CAR.z0 + 0.9, ry: Math.PI });
        yaw.position.set(FL3.x - 0.25, EYE, FL3.z + CAR.z0 + 0.75); yaw.rotation.y = 0; pitch.rotation.x = 0;
        if (kit && kit.root) kit.root(true); rooted53 = true;
        if (kit && kit.fade) kit.fade(0, 0.6);
        /* (R62) as the black lifts and the doors close, his eyes come round to Desmond's face (its middle at 1.50 m: c_yfilm.js
           HEAD), and Desmond turns to him; on the fifth floor (ride) both turn back to the doors */
        { const dx = P.group.position.x - yaw.position.x, dz = P.group.position.z - yaw.position.z;
          turnTo53({ wait: 0.25, dur: 1.3, yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(1.50 - EYE, Math.hypot(dx, dz)),
                     P, ry: faceTo(P.group.position.x, P.group.position.z, yaw.position.x, yaw.position.z) }); }
        lift53.F = 3; lift53.want = 0; lift53.secs = 1.6;
        sfx53('u53ding', 0.9, 0); sfx53('u53lshut', 0.5, 0);
        after(1.6, () => { if (!live(run)) return; ride(run); }); });
      return true;
    }
    /* THE RIDE UP: the numbers climb while they talk; the car on the fifth floor (shut, the same picture inside); its doors
       open there */
    function ride(run) {
      sfx53('u53motor', 0.8, 0);
      say('zv53u1');                                            // "When did it start?"
      queueFn(() => { WORLD.liftNum('4', 1); });
      say('ds53u1');                                            // "The moment I opened the door. ..."
      queueFn(() => { WORLD.liftNum('5', 1); });
      say('ds53u2');                                            // "I didn't even take my bag. ..."
      andThen(() => {
        /* (the car on the fifth floor: he and Desmond where they stood in it, the doors shut there too) */
        const dx = myX() - FL3.x, dz = myZ() - FL3.z;
        WORLD.liftDoors(5, 0); lift53.F = 5; lift53.k = 0; lift53.want = 0;
        yaw.position.x = FL5.x + dx; yaw.position.z = FL5.z + dz;
        standAt(cast.desmond, { x: FL5.x + 0.35, z: FL5.z + CAR.z0 + 0.9, ry: cast.desmond.group.rotation.y });
        /* (R62) back to the doors, he and Desmond, before they part (they open 0.5 s on, over 2.2 s) */
        turnTo53({ dur: 0.9, yaw: 0, pitch: 0, P: cast.desmond, ry: Math.PI });
        WORLD.liftDoors(3, 0); WORLD.liftNum('5');
        sfx53('u53ding', 0.9, 0);
        /* (R10: the doors slide open over 2.2 s on the fifth floor, and as they part its tubes flicker and buzz, the
           flicker running away from the car down the corridor (arrive53, doorTick); he walks once they are open) */
        after(0.5, () => { if (!live(run)) return; lift53.want = 1; lift53.secs = 2.2; arrive53.on = true; arrive53.t = 0;
          sfx53('u53lopen', 0.55, 0); sfx53('u53tube', 0.6, 0);
          after(0.75, () => { if (live(run)) sfx53('u53tube', 0.45, -0.25); });
          after(2.0, () => { if (!live(run)) return; unroot(); book('fifth'); fifthTalk(); }); });
      });
    }

    /* ================================================================ PLAY 3 · THE FIFTH FLOOR (the plan's 5, beat 4): Desmond
       walks ahead, stops two metres short of 508, holds out the key; "Open Desmond's door." */
    function fifthBegin(found) {
      lookAt0(LOOK_OF.fifth); warm('fifth');
      WORLD.liftDoors(5, 1); WORLD.liftNum('5'); WORLD.doorOpen(5, 508, 0);
      flick53.on = true;                                        // (the tube by 508 flickers on a Continue at the key too)
      if (found.includes('g')) { standAt(cast.desmond, DES_SHORT); carry(key53, 'key'); after(0.6, () => objectiveFor()); return; }
      standAt(cast.desmond, STATION.fifth.desmond);
      fifthTalk();
    }
    const DES_SHORT = { x: FL5.x - 0.35, z: FL5.z + doorZ(3) + 2.2, ry: Math.PI };
    function fifthTalk() {
      play.busy = true; const run = play.run, P = cast.desmond;
      /* (one tube near 508 flickering: the play's fx) */
      flick53.on = true;
      walkTo(P, [[FL5.x + 0.1, FL5.z - 4.0], [DES_SHORT.x, DES_SHORT.z]], { face: 0.25, take: RUN53, done: () => {
        if (!live(run)) return;
        sayFrom(P, 'ds53f1');                                   // "You open, brother. I don't want to go in already."
        andThen(() => { carry(key53, 'key'); sfx53('u53cardput', 0.6, 0); got('g'); play.busy = false; objectiveFor(); }); } });
    }
    function openDoor508() {
      if (phase !== 'fifth' || play.busy || !play.found.has('g')) return false;
      play.busy = true;
      if (kit) { kit.objective(null, { complete: true }); kit.waypoint(null); }
      carry(key53, null);
      /* THE DOOR's film: booked first (a film from play saves first: v21.1), unskippable the first time (kit.film's noSkip,
         the chapter sealed once lifts it), its world handed to BACK AWAY */
      book('retreat'); play.busy = true;
      const first = !(ctx.sealedBefore && ctx.sealedBefore('e5c3'));
      film('door', () => { retreatBegin(); }, { noSkip: first });
      return true;
    }

    /* ================================================================ PLAY 4 · BACK AWAY (the plan's 6, made again at his
       word. R21: "the minigame, im not sure how it is supposed to be played , all i have to do is walk to the lift? Thats not
       really a game isnt it? What is the mechanism here? Why not first make the player open spirit vision, then player can
       see the spirit randomly appear at random spots along the hallway, each time closer and closer to the player? See how
       you can blend the spirit vision mechanic and the random appearance and dissappearance , and your minigame logic of
       getting pushed back and having to do something"; R22, his pick of three: "Open Spirit Vision to see the spirit: it
       pops up at random spots down the hallway, closer each time. Face it and tap BLOW when it's near to throw it back,
       then back toward the lift. Eye shut or too slow: it shoves you back and costs sanity. Holding the eye open tires it,
       so you look, blow, close, move."). The case's "Chant. Blow. Retreat." played as LOOK, BLOW, BACK AWAY. It opens with
       its instructions and START (the briefing-only kind, its own picture `blow`). Then THE FORCE COMES AT HIM IN
       APPROACHES: each time it shows itself at a spot picked at random across the corridor in front of him toward the room,
       a little closer each time (BK.steps: 9, 7, 5.2, 3.6 and 2.2 m), shown 1.3 s and gone 0.75 s, and then it reaches him.
       It is SEEN through his Spirit Vision (a tall dark shape edged in violet, its smoke round it), and without it only by
       what it does to the place: the tube over it flickering, its cold rush heard from where it is (panned), the BLOW
       button's ring filling as it comes and beating once it is close enough to throw: never a test of eyesight, three ways
       at once. BLOW throws it back to the door only when he SEES it (the eye open, its wave out to it), FACES it (within 35
       degrees) and it is CLOSE (4 m); a blow that fails says why in a word over the picture (his breath goes out all the
       same). Thrown back, it is gone for 2.6 to 4 s: the time to back away. One that reaches him shoves him back, presses
       the picture in, quickens his heart, buzzes the phone and costs Sanity (a worn amulet's guard cuts it); stepping
       toward the room brings the next approach at once and nearer, or the one coming a step nearer; standing still brings
       them sooner. THE EYE TIRES HIM: open in this corridor its strain fills in 9 s (40 elsewhere) and past full drains his
       nerve, so he looks, blows, closes it and moves; the eye asks to be opened while the thing is coming and it is shut,
       and to be closed when it is tired (strainTick). The lift's numbers climb as he backs away, its doors opening only
       once he is at them and two more approaches have come (12 s at most). It cannot be lost: low on Sanity it comes
       slower and is thrown from further. Every clock wall time; every spot seeded */
    /* (R34, Chad, 11 Dec 2026: "make the minigame much harder with higher sanity damage, and if the player is knocked by the
       entity 4 times, he faints and the chapter fails". Build 24's numbers beside each: it shows 1.0 s (1.3) and is gone
       0.5 s (0.75), so it reaches him 7.5 s after it first shows (10.25); it comes again 1.8 to 2.8 s after it is thrown or
       lands (2.6 to 4.0); BLOW throws it from 3.6 m (4.0), within 40 degrees (45), and needs 1.1 s to come back (0.8); a hit
       costs 10 Sanity (4), 14 when he had stepped toward the room (6); Spirit Vision tires him in 7 s (9); the lift opens
       once three more have come at its doors (two), 16 s at most (12); and nothing eases off when his Sanity is low (it
       did: R22's "it cannot be lost"). KNOCKS is the faint: the fourth hit ends it (`knocked`)) */
    const BK = {
      steps: [9.0, 7.0, 5.2, 3.6, 2.2], frac: [1.0, 0.8, 0.6, 0.42, 0.26], nearest: 1.0,
      show: 1.0, hide: 0.5, reach: 3.6, cone: 0.70, gap: [1.8, 2.8], first: 1.8, gapStill: 0.7,
      recharge: 1.1, cost: 10, costIn: 14, floor: 5, awareness: 4, strainUp: 1 / 7, knocks: 4,
      lift: { at: FL5.z + COR.zl - 1.6, rushes: 3, maxWait: 16 }
    };
    const back = { on: false, live: false, q: 53, next: 0, app: null, best: 0, stepped: false, still: 0, lastZ: 0, recharge: 0,
                   atLift: -1, rushesAtLift: 0, liftOpen: false, landed: 0, blown: 0, misses: 0, hint: 0, t: 0, num: 'G', said: new Set(),
                   firstSaid: false, worn: false, down: false, want: null };
    const bkRnd = () => ((back.q = (back.q * 9301 + 49297) % 233280) / 233280);
    /* (R24: the thing's own voice, a woman's wail, and its cry when it is thrown back, each a little higher or lower than the
       last: a stream of their own, so the spots' stream above stays as it was, bit for bit: v6.15) */
    const fxQ = { q: 5303 };
    const fxRnd = () => ((fxQ.q = (fxQ.q * 9301 + 49297) % 233280) / 233280);
    const DOOR508 = () => ({ x: FL5.x + COR.x1, z: FL5.z + doorZ(3) });
    /* HIS LP PHIBOON AMULET (R34, Chad, 11 Dec 2026: "the moment the minigame starts, the first objective should ask the
       player to equip his lp phiboon amulet, then only after the lp phiboon amulet is equipped, the blow ability appears on
       the screen"). The engine's item `amulet` (episode 1 chapter 3's gift, the bag carrying it since). He took it off in
       his room to shower (amuletOff; said over the picture until R51, below); a player who never had one (a chapter opened from the
       selector) is given his there, in the bag. BACK AWAY reads it off the bag every frame (v11.6): worn, BLOW is on the
       screen; not worn, BLOW is gone, the bag pulses and the order asks for it. It is never lost: a bag with no room left
       keeps it on (BLOW from the start) */
    const AMULET = 'amulet';
    const amuletOn = () => !!(kit && kit.equipped && kit.equipped(AMULET));
    /* (R51, Chad, 12 Dec 2026, of "You took off your LP Phiboon amulet to shower." drawn across the middle of his phone,
       its first words off the page: "Why is the text cropped like that? And is this text even necessary?" It was not: he
       has just said he is going to shower, and BACK AWAY's first order and its first step tell him to put the amulet on.
       Taken out; the engine's words that were cut off are fitted to the page since (main.js popFit)) */
    function amuletOff() {
      if (!kit || !kit.has || !kit.equipped || !kit.take || !kit.give) return false;
      if (amuletOn()) {
        if (!kit.take(AMULET)) return false;
        if (!kit.give(AMULET)) { kit.equip(AMULET); return false; }       // (no room in the bag: it stays on)
      } else if (!kit.has(AMULET)) { if (!kit.give(AMULET)) return false; }
      else return true;                                                  // (already in his bag)
      if (kit.urge) kit.urge(null);                                      // (nothing to do with it yet: the bag does not pulse)
      return true;
    }
    /* what the order says while BACK AWAY runs: the amulet first; then the lift, with the hits so far once there is one */
    function backObjective() {
      if (!kit) return;
      if (!back.worn) { kit.objective(W.objWear); kit.waypoint(null); return; }
      kit.objective(back.liftOpen ? W.objInLift : back.landed > 0 ? W.objBackHits.replace('{n}', String(back.landed)).replace('{of}', String(BK.knocks)) : W.objBack);
      kit.waypoint(SPOT.lift5);
    }
    function retreatBegin() {
      phase = 'retreat'; play.busy = true;
      lookAt0(LOOK_OF.retreat); warm('retreat');
      /* (the lift's doors drawn shut AND known shut: lift53 still held them open from the ride up, so when the car came
         back for him its doors were asked to open and, already "open", never moved: BACK AWAY's lift stood shut while
         it said "Come, come! It's here!"; found reading the code for R10, 10 Dec 2026) */
      WORLD.doorOpen(5, 508, 1); WORLD.liftDoors(5, 0); lift53.F = 5; lift53.k = 0; lift53.want = 0; WORLD.liftNum('G');
      standAt(cast.desmond, STATION.retreat.desmond);
      force53(true);
      const A = STATION.retreat.at; yaw.position.set(A.x, EYE, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = -0.02;
      const run = play.run;
      /* (the words for a finger wherever the engine treats the device as a phone or a tablet: its fine-pointer mark is off
         there, every Samsung browser included, R105 to R107; TOUCHY, e5c1's copy of the engine's old test, kept beside it) */
      const finger = TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
      /* (R32: its first line over the numbered steps) */
      const brief = W.evBackBrief + '\n' + (finger ? W.evBackTouch : W.evBackKey);
      const go = () => { if (!live(run)) return; backStart(); };
      if (kit && kit.event) kit.event({ kind: 'guard', label: W.evBackTitle, demo: 'blow', brief }).then(go, go);
      else go();
    }
    function backStart() {
      Object.assign(back, { on: true, live: true, q: 53, app: null, best: myZ(), stepped: false, still: 0, lastZ: myZ(), recharge: 0,
                            atLift: -1, rushesAtLift: 0, liftOpen: false, landed: 0, blown: 0, misses: 0, hint: 0, t: 0, num: 'G', said: new Set(), btn: 1.0,
                            want: null });
      back.next = back.t + BK.first; fxQ.q = 5303;
      play.busy = false;
      /* (R14's code read: BACK AWAY's price is paid as each approach lands, and every save in it wrote the Sanity it had
         left, so a game closed in the middle of it came back to its start with that Sanity gone, and paid again: the run
         held as it began (the engine's held point, kit.losePoint), every save in it writing that, let go at the lift) */
      /* (R34: BACK AWAY always begins with the amulet in his bag (a Continue or a Retry whose run had it on included), taken
         off BEFORE the run is held, so Retry begins with the order to wear it again; BLOW only once it is on) */
      amuletOff();
      back.worn = amuletOn(); back.down = false; back.loseWait = false;
      back.held = !!(kit && kit.losePoint && kit.losePoint());
      blowButton(back.worn);
      if (back.worn) backWant('zv53b1', 6);                       // (R43: his amulet already on: BLOW ready from the start)
      if (kit && kit.urge) kit.urge(back.worn ? null : AMULET);
      backObjective();
    }
    /* DESMOND AT THE LIFT calls the numbers as they climb, once each (the plan's 6): on two, on three, as it opens; and the
       homage once, frightened, after the first time it reaches them (captioned, the Pali over its meaning: chantCaps) */
    function backSay(name) {
      if (back.said.has(name)) return; back.said.add(name);
      const P = cast.desmond, pan = P && P.group ? panTo(P.group.position.x, P.group.position.z) : 0;
      if (name === 'ds53b4') queueLine(name, () => chantCaps(kit, 'ds53b4'), 1, pan); else sayFrom(P, name);
    }
    /* HIS VOICE IN BACK AWAY (R41 to R43, Chad, 12 Dec 2026: "When the player faints, as he faints there should maybe be a
       groaning voice from the player. Same for every hit the player gets, but maybe more like an ughh sound"; "And after every
       hit maybe the player should say some voicelines. Something like 'this entity has very strong vengeance in it.. '";
       "Even if player doesnt get hit, player should say some voicelines throughout the minigame as he backs away").
       A GRUNT lands on the frame the hit does (v13.0), never queued behind a line: his own line still speaking is cut
       (cutLine), the grunt played at once, and the line window held for its length so whatever is queued comes after it.
       AFTER A HIT, his line (zv53h1 to h3) goes to the FRONT of the queue (before Desmond's homage after the first).
       AS HE BACKS AWAY, a line of his waits (`back.want`, one at a time, the newest) for a moment when nobody is speaking
       AND it can be heard whole before anything can reach him (landIn: the approach's steps left, or the next one's); held
       past its `wait` it is dropped. Each is said once a run (back.said) */
    function grunt(name) {
      cutLine('zv53');
      if (VOICED.has(name) && worldSfx && !(soundOff && soundOff())) worldSfx(name, 1, 1, 0);
      speak.until = Math.max(speak.until, dayClock.t + (SECS[name] || 1.5)); heard.add(name);
    }
    function backWant(name, wait) { if (back.said.has(name) || (back.want && back.want.name === name)) return; back.want = { name, until: back.t + wait }; }
    function landIn() {
      const step = appShow() + appHide(), n = BK.steps.length;
      if (back.app) return (n - 1 - back.app.i) * step + Math.max(0, step - back.app.t);
      if (back.liftOpen) return Infinity;
      return Math.max(0, back.next - back.t) + n * step;
    }
    function backWantTick() {
      const q = back.want; if (!q) return;
      if (back.said.has(q.name) || back.t > q.until) { back.said.add(q.name); back.want = null; return; }
      if (lineBusy() || landIn() < (SECS[q.name] || 2.5) + 0.6) return;
      back.said.add(q.name); back.want = null; say(q.name);
    }
    /* BLOW's icon: a breath going out, three strokes of air (drawn here, as episode 4 chapter 5's SMELL) */
    const blowIcon = (() => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d');
      x.strokeStyle = '#fff0c4'; x.lineCap = 'round'; x.lineJoin = 'round';   // (R24: gold-white, on the middle button's gold)
      x.lineWidth = 6; x.beginPath(); x.arc(22, 48, 9, 0, Math.PI * 2); x.stroke();
      x.lineWidth = 5;
      for (const [y, L] of [[30, 54], [48, 64], [66, 50]]) { x.beginPath(); x.moveTo(38, y); x.bezierCurveTo(38 + L * 0.35, y - 8, 38 + L * 0.65, y + 8, 38 + L, y); x.stroke(); }
      return c; })();
    function blowButton(on) {
      if (!kit || !kit.button) return;
      if (!on) { kit.button('blow', null); return; }
      /* (R14: pressed the moment the finger comes down on it: a tap made while the other thumb holds the stick makes no click,
         and BLOW tapped as he backed away did nothing on a phone: tools/probes/e5c3blowtap.mjs) */
      /* (R24: "the blowing should not be a button on the right, it should be in the middle of the screen, slightly more bottom
         aligned": the engine's eighty-sixth seam, `mid`) */
      kit.button('blow', { icon: blowIcon, label: W.blowLabel, key: 'Space', wait: 0, pulse: false, down: true, mid: true, onPress: () => blow() });
    }
    /* (R34: "much harder": nothing eases off when his Sanity is low any more (build 24 showed it longer, hid it longer and
       let it be thrown from further under 35): standing still still brings it sooner) */
    const appShow = () => BK.show;
    const appHide = () => BK.hide * (back.still > 2.5 ? BK.gapStill : 1);
    const appReach = () => BK.reach;
    /* AN APPROACH: which of BK.steps it is at, the time in it, where it shows; `hard` (he stepped toward the room) begins
       nearer */
    function appStart(hard) {
      back.app = { i: hard ? 2 : 0, t: 0, hard: !!hard, x: 0, z: 0, d: 0 };
      appPlace();
      if (back.blown >= 1) backWant('zv53b2', 2.5);               // (R43) "It keeps coming after us." (the case file's)
      /* (R24: "The entity should also have its own wailing sound or voice, like a female entity": its wail as it comes, from
         where it shows, the louder the nearer) */
      const A = back.app;
      sfx53('u53wail', 0.35 + 0.3 * (1 - A.d / BK.steps[0]), panTo(A.x, A.z), 0.94 + 0.12 * fxRnd());
    }
    /* where it shows this time: d metres in front of him toward the room, at a spot across the corridor picked at random;
       its cold rush heard from there, the louder the closer. (Build 21's first play, measured: BACK AWAY begins 2.2 m from
       508's door, so the first three spots all fell on the doorway, already in reach: each step is also a share of the way
       between him and the doorway (BK.frac), so it comes closer each time however near the door he stands, never nearer
       than a metre) */
    function appPlace() {
      const A = back.app, D = DOOR508(), way = Math.max(0, myZ() - (D.z + 0.3));
      const d = Math.max(BK.nearest, Math.min(BK.steps[A.i], way * BK.frac[A.i]));
      const x0 = FL5.x + COR.x0 + 0.35, x1 = FL5.x + COR.x1 - 0.35;
      A.d = d; A.t = 0; A.x = x0 + (x1 - x0) * bkRnd(); A.z = Math.max(D.z + 0.3, myZ() - d);
      sfx53('u53appear', 0.7 + 0.3 * (1 - d / BK.steps[0]), panTo(A.x, A.z));
    }
    const appDist = () => back.app ? Math.hypot(back.app.x - myX(), back.app.z - myZ()) : Infinity;
    const appNear = () => appDist() <= appReach();
    /* does he see it: his sight open (on, or held), its wave out as far as it */
    function appSeen() { const v = kit && kit.vision ? kit.vision() : null; if (!v || !(v.on || v.held)) return false;
      return !back.app || v.r >= appDist() - 0.5; }
    /* does he face it: the angle between where he looks (level) and where it is (within 45 degrees: build 21's play, 2 of 4
       blows missed at 35 as he stood turned to the door in the side wall) */
    function appFaced() {
      if (!back.app) return false;
      const fx = -Math.sin(yaw.rotation.y), fz = -Math.cos(yaw.rotation.y), dx = back.app.x - myX(), dz = back.app.z - myZ(), L = Math.hypot(dx, dz) || 1;
      return Math.acos(Math.max(-1, Math.min(1, (fx * dx + fz * dz) / L))) <= BK.cone;
    }
    /* a blow that fails says why, a word over the picture (kit.pop), never more often than once in 0.9 s */
    function blowWhy(text) { if (kit && kit.pop && back.t >= back.hint) { kit.pop(text, { screen: { sx: 0.5, sy: 0.6 }, tone: 'white', secs: 1.6, key: 'blow53' }); back.hint = back.t + 0.9; } }
    function blow() {
      if (!back.on || back.down || back.recharge > 0 || !back.worn) return false;
      back.recharge = BK.recharge;
      sfx53('u53blow', 0.8, 0);
      svBreath();                                                // (R14: his breath in Spirit Vision)
      const A = back.app;
      if (!A) return true;                                       // (nothing coming: his breath goes out, nothing more)
      if (!appSeen()) { back.misses++; blowWhy(W.blowBlind); return true; }
      if (!appNear()) { blowWhy(W.blowFar); return true; }
      if (!appFaced()) { back.misses++; blowWhy(W.blowFace); return true; }
      /* thrown back: it goes back to the door, fading; the tube over it steadies; the chant swells */
      SV.recede = { x: A.x, z: A.z, toZ: DOOR508().z + 0.4, t: 0 };
      back.app = null; back.blown++;
      back.next = back.t + gapNext();
      sfx53('u53push', 0.7, panTo(A.x, A.z));
      /* (R24: "It should react with a sound everytime it gets blown back": its cry, from where it was thrown) */
      sfx53('u53shriek', 0.8, panTo(A.x, A.z), 0.9 + 0.2 * fxRnd());
      if (back.atLift >= 0) back.rushesAtLift++;
      return true;
    }
    function gapNext() { const g = BK.gap[0] + (BK.gap[1] - BK.gap[0]) * bkRnd(); return back.still > 2.5 ? g * BK.gapStill : g; }
    /* IT REACHES HIM: the shove away from it, the pressure, his heart, its price (never under 25) */
    function rushLands() {
      const A = back.app; back.app = null; back.landed++;
      SV.land = { x: A ? A.x : myX(), z: myZ(), t: 0 }; SV.recede = null;      // (in Spirit Vision it passes through him)
      const hard = A && A.hard, from = A ? { x: A.x, z: Math.min(A.z, myZ()) - 0.6 } : DOOR508();
      if (kit && kit.shove) kit.shove(from, { m: hard ? 1.6 : 1.1, secs: 0.6, tilt: 0.08 });
      if (kit && kit.press) { kit.press(0.55, { secs: 0.12 }); const run = play.run; after(0.7, () => { if (live(run) && kit.press) kit.press(0, { secs: 0.9 }); }); }
      if (kit && kit.buzz) kit.buzz([90, 40, 120]);
      /* (R24: "When player gets pushed back, it should have sanity damage, screen shake, red vignette effect"; and its wail as it
         goes through him) */
      edgeHit(0.9); shakeHit(0.055, 0.75);
      sfx53('u53wail', 0.7, 0, 1.04 + 0.08 * fxRnd());
      sfx53('u53hit', 1, 0);
      sfx53('u53heart', 0.8, 0);
      { const run = play.run; after(0.9, () => { if (live(run)) sfx53('u53breath', 0.5, 0); }); }
      /* (R41, R42) his grunt as it lands, each hit the next of three; the fourth is the faint's groan (knockedOut); after the
         first three, his line, ahead of anything queued */
      back.want = null;
      if (back.landed < BK.knocks) { grunt(['zv53g1', 'zv53g2', 'zv53g3'][(back.landed - 1) % 3]);
        lineQ.unshift({ name: 'zv53h' + Math.min(3, back.landed), onStart: null, vol: 1, pan: 0 }); }
      const san = kit && kit.stat ? kit.stat('sanity') : 100, cost = hard ? BK.costIn : BK.cost;
      /* (R34: a hit costs 10, 14 when he had stepped toward the room; it never takes him under BK.floor itself: the fourth hit
         is the faint, whatever is left) */
      if (kit && kit.award && Number.isFinite(san) && san > BK.floor) kit.award('sanity', -Math.min(cost, san - BK.floor), { minigame: true });
      if (back.landed >= BK.knocks) { knockedOut(); return; }
      if (back.atLift >= 0) back.rushesAtLift++;
      back.next = back.t + gapNext();
      if (back.landed === 1) backSay('ds53b4');                // "Namo tassa bhagavato ..." (once)
      if (kit && kit.pop) kit.pop(W.hitCount.replace('{n}', String(back.landed)).replace('{of}', String(BK.knocks)), { screen: { sx: 0.5, sy: 0.42 }, tone: 'white', big: true, secs: 1.8, key: 'hit53' });
      backObjective();
    }
    /* THE FOURTH HIT: he faints (R34: "if the player is knocked by the entity 4 times, he faints and the chapter fails"). The
       engine's own faint (its film, its card: the fifty-third seam, kit.lose) with the chapter's two lines, and (the
       sixty-sixth seam's `resume`) Retry begins BACK AWAY again where it was held, the amulet back in his bag; Restart
       chapter under it. The run stays held: the save is BACK AWAY's start. Refused (a window up), asked again each frame */
    const LOSS53 = () => ({ say: W.lostSay, teaching: W.lostTeach, resume: true });
    function knockedOut() {
      /* (R41: "as he faints there should maybe be a groaning voice from the player": whatever is being said goes down with him
         (the engine's own law at a faint, v6.6), and his groan begins on the hit's frame, under the faint's film) */
      back.want = null; cutLine(); grunt('zv53g4');
      back.down = true; back.app = null; SV.recede = null;
      blowButton(false); if (kit && kit.urge) kit.urge(null);
      WORLD.tubesAll(5, 1);
      SV.breathT = -1; if (SV.gw) SV.gw.visible = false;
      if (kit) { kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
      lineQ.length = 0;
      if (!kit || !kit.lose || !kit.lose(LOSS53())) back.loseWait = true;
    }
    function backTick(wdt) {
      if (!back.on || getState() !== 'play') return;
      if (back.down) { if (back.loseWait && kit && kit.lose && kit.lose(LOSS53())) back.loseWait = false; return; }
      /* (R34: the amulet read off the bag every frame: put on, BLOW appears (with its word and a bell); taken off again, BLOW
         goes and the order asks for it) */
      const worn = amuletOn();
      if (worn !== back.worn) {
        back.worn = worn; blowButton(worn);
        if (kit && kit.urge) kit.urge(worn ? null : AMULET);
        if (worn) { sfx53('u53amulet', 0.7, 0); backWant('zv53b1', 6);      // (R43) "Chant. Blow. Retreat." (the case file's)
          if (kit && kit.pop) kit.pop(W.blowReady, { screen: { sx: 0.5, sy: 0.6 }, tone: 'gold', secs: 2.4, key: 'blow53' }); }
        backObjective();
      }
      const w = Math.min(0.1, wdt); back.t += w;
      back.recharge = Math.max(0, back.recharge - w);
      /* where he stands: stepping toward the room (past the furthest he has backed from it) brings the next approach at once
         and nearer, or the one coming a step nearer; standing still brings them sooner */
      const z = myZ();
      if (z > back.best) back.best = z;
      if (z < back.best - 0.6) { back.stepped = true; back.best = z + 0.6;
        if (!back.app) { if (!back.liftOpen) appStart(true); }
        else if (back.app.i < BK.steps.length - 1) { back.app.i++; appPlace(); } }
      back.still = Math.abs(z - back.lastZ) < 0.01 ? back.still + w : 0; back.lastZ = z;
      /* (R14, the real-input play-through: once the lift stands open no new approach is sent (one stepping back toward the
         room still brings one): a shove landing as he turned to the open lift moved its mark under his finger) */
      if (!back.app && back.t >= back.next && !back.liftOpen) appStart(false);
      /* the approach: shown, gone, a step nearer; after its last step it reaches him */
      if (back.app) { const A = back.app; A.t += w;
        if (A.t >= appShow() + appHide()) { if (A.i >= BK.steps.length - 1) rushLands(); else { A.i++; appPlace(); } } }
      const A = back.app, shown = !!A && A.t < appShow(), near = appNear();
      /* (R24: "When the player sees the entity for the first time he should say something like 'for the first time, i'm not able
         to make out fully what it is'": the door's film says it, as his sight is forced open on it (c_yfilm.js marks it said);
         where that film was not seen here (a Continue into BACK AWAY), the first time his sight shows it to him) */
      if (!back.firstSaid && A && shown && appSeen()) { back.firstSaid = true; sfx53('u53ssee', 0.8, panTo(A.x, A.z)); say('zv53e1'); }
      if (kit && kit.button && back.worn) {
        const fill = A ? (A.i + 1) / BK.steps.length : 0;
        kit.button('blow', { wait: back.recharge > 0 ? back.recharge / BK.recharge : 0, pulse: near, on: fill > 0.05 });
      }
      /* the tube over it flickering while it shows (seen with the eye shut too), dimmed while it is gone from there */
      const F = FLOORS[5];
      if (F) for (let i = 0; i < F.tubes.length; i++) { const tz = F.tubes[i].z;
        let k = 1;
        if (A && shown && Math.abs(tz - A.z) < 2.0) k = Math.sin(back.t * 31 + i * 1.7) > 0.1 ? 0.18 : 1;
        else if (A && Math.abs(tz - A.z) < 1.2) k = 0.6;
        WORLD.tubeK(5, i, k); }
      /* the lift: its numbers climb as he backs away; at its doors, they open once two more approaches have come (12 s at
         most) */
      const prog = c01((z - (FL5.z + doorZ(3) + 2.0)) / (BK.lift.at - (FL5.z + doorZ(3) + 2.0)));
      const num = prog < 0.25 ? 'G' : prog < 0.45 ? '1' : prog < 0.65 ? '2' : prog < 0.85 ? '3' : '4';
      if (!back.liftOpen) WORLD.liftNum(num, 1);
      if (num !== back.num) { back.num = num;
        if (num === '2') backSay('ds53b1');                        // "Brother, it's coming! It's on two!"
        else if (num === '3') backSay('ds53b2');                   // "Three... four..."
        else if (num === '1') backWant('zv53b3', 8);               // (R43) "Don't turn your back on it. Keep backing away."
        else if (num === '4') backWant('zv53b5', 6); }             // (R43) "Almost there. Don't stop."
      if (z >= BK.lift.at - 0.4 && back.atLift < 0) { back.atLift = back.t; back.rushesAtLift = 0; }
      if (back.atLift >= 0 && !back.liftOpen && (back.rushesAtLift >= BK.lift.rushes || back.t - back.atLift >= BK.lift.maxWait)) {
        back.liftOpen = true; WORLD.liftNum('5'); sfx53('u53ding', 1, 0); lift53.F = 5; lift53.want = 1; lift53.secs = 1.4;
        backSay('ds53b3');                                         // "Come, come! It's here!"
        backObjective();
      }
      /* (R43) standing still while it comes; at the lift with its doors shut; and whichever of his lines is waiting */
      if (back.still > 3.0 && back.app && back.atLift < 0 && !back.liftOpen) backWant('zv53b4', 2);
      if (back.atLift >= 0 && !back.liftOpen && back.t - back.atLift > 1.5) backWant('zv53b6', 6);
      backWantTick();
      /* Desmond at the lift pressing its call button again and again (the plan's 6), until it opens */
      if (!back.liftOpen && back.t >= (back.btn || 0)) { back.btn = back.t + 3.2 + bkRnd() * 1.6; const L5 = SPOT.lift5; sfx53('u53btn', 0.8, L5 ? panTo(L5.x, L5.z) : 0); }
    }
    function backStop() {
      if (back.held && kit && kit.losePoint) kit.losePoint(null); back.held = false;
      back.on = false; back.live = false; back.app = null; blowButton(false);
      WORLD.tubesAll(5, 1);
      /* (R24: his gold breath and the red edge never carried into the lift's film) */
      SV.breathT = -1; if (SV.gw) SV.gw.visible = false; EDGE.t = -1; edgeK(0);
    }
    function getInLift5() {
      if (phase !== 'retreat' || !back.liftOpen || play.busy) return false;
      play.busy = true;
      if (kit) { kit.objective(null, { complete: true }); kit.waypoint(null); }
      /* (R14: the phase booked FIRST, so the save BACK AWAY's held run writes as it is let go (backStop) is the lobby's, with
         what BACK AWAY cost and paid: let go at 'retreat', a game closed under the lift's film or the question came back to
         BACK AWAY with its price already paid and its Awareness already banked, and paid and banked them again) */
      book('lift'); play.busy = true;
      /* what it pays: Awareness for reaching the lift without once stepping toward the room (never Wisdom: v7.0) */
      if (!back.stepped && kit && kit.award) kit.award('awareness', BK.awareness);
      backStop();
      back.want = null; lineQ.length = 0; cutLine();      // (25 Dec 2026, played by real taps: in the lift within a second of the third blow, his "..." of play ran on for a second under this film's first line, which is his too: the engine's own law, v6.6, a film ends what play was saying)
      film('lift', () => { liftBegin(); });
      return true;
    }
    /* the force at 508's doorway: he cannot walk into it while it stands (a solid in the doorway) */
    const forceSolid = solidBox(0.5, 2.2, DOOR_W, FL5.x + COR.x1 + COR.wall + 0.3, -5, FL5.z + doorZ(3));
    function force53(on) { forceSolid.position.y = on ? 1.1 : -5; if (typeof reblock === 'function') reblock(forceSolid, !on); }

    /* ================================================================ R14's debug (10 Dec 2026): THE FORCE AND HIS BREATH IN
       SPIRIT VISION, as the plan designs them and the first builds never drew (its 3: "Through Spirit Vision it is a wall of
       dark smoke edged in the violet the game gave the Pee in chapter 2"; "In Spirit Vision his breath is a pale white-blue
       mist pushing the dark back"; its 5, beat 4: the eye "shows nothing yet but a faint darkness under the door"; its 6: "In
       Spirit Vision the rush is a wall of dark smoke"). Episode 5 chapter 2's smoke (R57), made for this: each puff a sprite
       on the vision's own layer (ctx.visionLayer), drawn into the vision's spirit picture ADDED, its colour what it lays over
       the vision's negative and its alpha its strength (black lays black, the Pee's violet violet, his breath its pale
       white-blue: src/vision.js, "LAID ON, never added"); never drawn outside the vision; revealed by the vision's wave as
       every spirit is; never in the lens (a puff within a metre of it fades). On wall time in play (storyTick), seeded
       (v6.15). Before 508's door on the fifth floor: a thin dark seeping out under it; open (BACK AWAY): a dark mass in its
       doorway; each rush: a wall of it filling the corridor at the rush's front, its trail behind it toward the door, pushed
       back to the door by a blow, passing through him when it lands; each blow: his breath going out from him */
    /* (his breath a clear light blue: the vision draws the corridor near white, and the paler blue first tried vanished on it) */
    /* (R24, Chad, 11 Dec 2026: "Make the entity some sort of red and black smoke entity. Its current shape is weird."; "Make the
       blowing effect more golden.": its smoke black and a dark blood red with embers of a brighter red, where it was dark and
       violet; his breath gold, where it was a light blue. His own word, over the rule of v25.5 that a gold glow is Grandmaster
       Pho's alone: this is his breath, asked gold by him) */
    const ENT_BLACK = 0x000000, ENT_RED = 0xb01410, ENT_EMBER = 0xff4a1c, BREATH_GOLD = 0xffc24a;
    /* (the vision lays a puff's colour as it is held, unconverted for the screen, so its gold is asked lighter to show the same
       gold: build 24's pictures, BREATH_GOLD read orange through the vision) */
    const BREATH_GOLD_VIS = 0xffe49a;
    const SV = { g: null, door: [], wall: [], breath: [], t: 0, recede: null, land: null, breathT: -1, bo: new THREE.Vector3(), bd: new THREE.Vector3(),
                 gw: null, gold: [] };
    /* (a puff's picture: three ragged wisps, value noise in four octaves under a soft round edge, the shape in the alpha:
       episode 5 chapter 2's smokeTexture, as it stands) */
    function svTexture(seed) {
      const N = 128, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'), im = x.createImageData(N, N);
      let q = seed; const rnd = () => ((q = (q * 9301 + 49297) % 233280) / 233280);
      const G = 16, lat = []; for (let i = 0; i < (G + 1) * (G + 1); i++) lat.push(rnd());
      const at = (gx, gy) => lat[(gy % (G + 1)) * (G + 1) + (gx % (G + 1))];
      const vn = (u, v, f) => { const X = u * f, Y = v * f, x0 = Math.floor(X), y0 = Math.floor(Y), fx = X - x0, fy = Y - y0;
        const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
        const a0 = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * sx, a1 = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * sx;
        return a0 + (a1 - a0) * sy; };
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const u = i / N, v = j / N, r = Math.hypot(u - 0.5, v - 0.5) * 2;
        const n = 0.5 * vn(u, v, 2) + 0.25 * vn(u, v, 4) + 0.15 * vn(u, v, 8) + 0.1 * vn(u, v, 16);
        const edge = Math.max(0, 1 - r), soft = edge * edge * (3 - 2 * edge);
        const a = Math.max(0, Math.min(1, (n - 0.3) * 3.0)) * soft;
        const o = (j * N + i) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = Math.round(255 * a);
      }
      x.putImageData(im, 0, 0);
      const t = new THREE.CanvasTexture(cv); madeTex.push(t); return t;
    }
    function svMake() {
      if (SV.g || ctx.visionLayer == null) return;
      const tx = [svTexture(531), svTexture(5317), svTexture(53171)];
      let s = 533; const q = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      SV.g = new THREE.Group(); SV.g.name = 'the force and his breath in Spirit Vision (R14)'; SV.g.visible = false; world.add(SV.g);
      const sprite = (i, color) => { const m = new THREE.SpriteMaterial({ map: tx[i % 3], color, transparent: true, depthTest: false, depthWrite: false, fog: false });
        /* (R24: each puff's colour laid TRUE, multiplied by its own strength: three's sprite shader never does it (its
           premultipliedAlpha is not read there), so every puff added its colour at full over its whole disc while its strength
           faded to its edge, and the vision, dividing the colour by the strength, laid it saturated right out to a hard round
           edge: build 24's first pictures, bright red discs. The step added after the shader's last) */
        m.toneMapped = false; m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneFactor; m.blendEquation = THREE.AddEquation;
        m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', '#include <fog_fragment>\n\tgl_FragColor.rgb *= gl_FragColor.a;'); };
        m.customProgramCacheKey = () => 'e5c3 sprite laid by its strength';
        m.blendSrcAlpha = THREE.OneFactor; m.blendDstAlpha = THREE.OneFactor; m.blendEquationAlpha = THREE.AddEquation; m.rotation = q() * Math.PI * 2;
        const sp = new THREE.Sprite(m); sp.layers.set(ctx.visionLayer); sp.frustumCulled = false; SV.g.add(sp); return sp; };
      /* (R24: mostly black, three in ten a blood red, one in ten an ember of a brighter red, smaller: `c` 0 black, 1 red, 2 ember) */
      const kindOf = (i) => (i % 10 === 9 ? 2 : i % 10 >= 6 ? 1 : 0), colOf = [ENT_BLACK, ENT_RED, ENT_EMBER];
      for (let i = 0; i < 16; i++) { const c = kindOf(i); SV.door.push({ sp: sprite(i, colOf[c]), c, u: q(), v: q(), w: q(), ph: q(), turn: (q() - 0.5) * 1.2, rot: q() * 6.28 }); }
      for (let i = 0; i < 56; i++) { const c = kindOf(i); SV.wall.push({ sp: sprite(i, colOf[c]), c, u: q(), v: q(), w: q(), ph: q(), turn: (q() - 0.5) * 1.8, rot: q() * 6.28, sw: q() }); }
      for (let i = 0; i < 14; i++) SV.breath.push({ sp: sprite(i, BREATH_GOLD_VIS), u: q() - 0.5, v: q() - 0.5, w: q(), turn: (q() - 0.5) * 1.6, rot: q() * 6.28 });
    }
    svMake();
    /* (R24) HIS BREATH OUT OF SPIRIT VISION: puffs of the same gold in the world's own picture, its light ADDED (never through
       the vision's negative, which would turn it dark: with his sight open the vision's own gold puffs above are drawn
       instead); seen whenever he blows with his sight shut, in play and in the door's film */
    function goldMake() {
      if (SV.gw) return;
      const tx = [svTexture(5331), svTexture(53311)];
      let s = 5333; const q = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      SV.gw = new THREE.Group(); SV.gw.name = 'his breath, gold, out of Spirit Vision (R24)'; SV.gw.visible = false; world.add(SV.gw);
      for (let i = 0; i < 16; i++) {
        const m = new THREE.SpriteMaterial({ map: tx[i % 2], color: BREATH_GOLD, transparent: true, depthTest: false, depthWrite: false, fog: false,
                                             blending: THREE.AdditiveBlending });
        m.toneMapped = false; m.rotation = q() * Math.PI * 2;
        const sp = new THREE.Sprite(m); sp.frustumCulled = false; sp.visible = false; SV.gw.add(sp);
        SV.gold.push({ sp, u: q() - 0.5, v: q() - 0.5, w: q(), turn: (q() - 0.5) * 1.6, rot: q() * 6.28 });
      }
    }
    goldMake();
    /* THE FORCE'S OWN SHAPE in the vision, edged in the Pee's violet: the vision's own spirits (ctx.spirit: a glowing silhouette
       drawn only through the vision, its edge the brightest, revealed by the wave, seen faintly through walls): under 508's
       door a low flat shape, in its open doorway a tall one, and each rush's wall one filling the corridor at its front. (R14,
       measured in the page: the vision draws its spirits' layer ONLY while some spirit is registered (src/vision.js
       spiritOn), and this chapter had none: the puffs above were placed and shown, and no picture had them. Episode 5 chapter
       2 had Darren's dark glow registered, so its smoke was drawn) */
    const SVF = { door: null, wall: null, fxDoor: null, fxWall: null };
    if (ctx.spirit && SV.g) {
      const geo = new THREE.SphereGeometry(1, 28, 18); owned.push(geo);
      const mk = () => { const m = new THREE.Mesh(geo); m.visible = false; SV.g.add(m); return m; };
      SVF.door = mk(); SVF.wall = mk();
      /* (R24: "Its current shape is weird": its own shape no longer a bright-edged egg but a soft red glow deep in its smoke,
         the edge low and the body fuller, small; the smoke is its shape now) */
      SVF.fxDoor = ctx.spirit(SVF.door, { color: ENT_RED, fill: 0.16, rim: 0.7, power: 1.6, flicker: 0.4, xray: 0.4 });
      SVF.fxWall = ctx.spirit(SVF.wall, { color: ENT_RED, fill: 0.2, rim: 0.65, power: 1.5, flicker: 0.45, xray: 0.4 });
      if (!SVF.fxDoor || !SVF.fxWall) { SVF.door.visible = SVF.wall.visible = false; SVF.door = SVF.wall = null; }
    }
    const _svE = new THREE.Vector3(), _svP = new THREE.Vector3();
    /* one puff where it is now, as large and as strong as given, times the wave's reveal and its distance from the lens */
    function svPut(f, x, y, z, size, a, rot, v, nearIn = 1.0) {
      const d = Math.hypot(x - _svE.x, y - _svE.y, z - _svE.z);
      const rev = 1 - Math.min(1, Math.max(0, (d - (v.r - 0.35)) / 0.7)), near = Math.min(1, Math.max(0, (d - 0.35) / nearIn));
      f.sp.position.set(x, y, z); f.sp.scale.set(size, size, 1); f.sp.material.rotation = rot;
      f.sp.material.opacity = Math.max(0, Math.min(1, a * rev * near)); f.sp.visible = f.sp.material.opacity > 0.004;
    }
    /* his breath going out as he blows (blow(): from the lens, along where he looks, level) */
    function svBreath() {
      if (!SV.g) return;
      camera.updateMatrixWorld(); camera.getWorldPosition(SV.bo);
      SV.bd.set(0, 0, -1).applyQuaternion(camera.getWorldQuaternion(new THREE.Quaternion())); SV.bd.y = 0;
      if (SV.bd.lengthSq() < 1e-4) SV.bd.set(0, 0, -1); SV.bd.normalize(); SV.breathT = 0;
    }
    /* (R24) ONE BREATH, laid at its time T (seconds since he blew; under 0, none): its puffs out from SV.bo along SV.bd (level,
       unit), spreading over two and a half metres in about a second; `put` lays each (the vision's puffs through svPut, the
       world's gold through goldPut); a0 its strength */
    function breathLay(list, put, T, a0) {
      const sx = -SV.bd.z, sz = SV.bd.x;   // (across his look)
      for (const f of list) {
        if (!(T >= 0)) { f.sp.visible = false; continue; }
        const u = Math.min(1, T / (0.75 + 0.35 * f.w)), e = 1 - Math.pow(1 - u, 2.2), dist = 0.45 + 2.6 * e;
        _svP.copy(SV.bo).addScaledVector(SV.bd, dist);
        const fade = Math.min(1, T / 0.12) * Math.pow(1 - u, 1.1);
        put(f, _svP.x + sx * f.u * (0.15 + 0.9 * e), _svP.y - 0.22 + f.v * (0.12 + 0.6 * e), _svP.z + sz * f.u * (0.15 + 0.9 * e),
            0.18 + 0.75 * e, a0 * fade, f.rot + f.turn * u);
      }
    }
    /* a gold puff in the world's picture: as large and as strong as given, fading within a few centimetres of the lens */
    function goldPut(f, x, y, z, size, a, rot) {
      const d = Math.hypot(x - _svE.x, y - _svE.y, z - _svE.z), near = Math.min(1, Math.max(0, (d - 0.3) / 0.35));
      f.sp.position.set(x, y, z); f.sp.scale.set(size, size, 1); f.sp.material.rotation = rot;
      f.sp.material.opacity = Math.max(0, Math.min(1, a * near)); f.sp.visible = f.sp.material.opacity > 0.004;
    }
    /* 508's door in the vision: shut, a thin dark seeping out under it and up its face; open, a dark mass in its doorway; k its
       strength (the door's film raises and lowers it) */
    const DSZ = [1, 1.3, 0.6], DAS = [0.42, 0.5, 0.5], DAO = [0.75, 0.6, 0.55];
    function doorPuffs(D, shut, t, v, k = 1) {
      for (const f of SV.door) {
        if (k <= 0.01) { f.sp.visible = false; continue; }
        const u = ((t / 3.6 + f.ph) % 1 + 1) % 1, env = Math.pow(Math.sin(Math.PI * u), 1.3), rot = f.rot + f.turn * u;
        /* (shut: out from under it and up its face, against the door's white in the vision's negative: laid along the floor
           alone, black on the floor's dark grey, it was not seen, photographed on a phone; its red more than its black) */
        if (shut) svPut(f, D.x - 0.04 - 0.1 * f.w * u, 0.04 + (0.08 + 0.5 * f.v) * u, D.z + (f.u - 0.5) * 0.8, (0.16 + 0.24 * u) * DSZ[f.c], k * env * DAS[f.c] * (1 - 0.5 * f.v * u), rot, v);
        else svPut(f, D.x + 0.15 + 0.55 * f.w - 0.25 * u, 0.2 + 1.8 * f.v + 0.12 * u, D.z + (f.u - 0.5) * 0.8, (0.4 + 0.3 * u) * DSZ[f.c], k * env * DAO[f.c], rot, v);
      }
      /* (R24: "Its current shape is weird": the hard-edged egg the vision's own spirit drew in the doorway, photographed, was it;
         kept registered, so the vision still draws its spirits' layer (R14: it draws it only while one is registered), never
         drawn) */
      if (SVF.door) SVF.door.visible = false;
    }
    /* THE THING ITSELF (R22; R24: "some sort of red and black smoke entity. Its current shape is weird."): a column of churning
       smoke a little taller than a man, narrow at its foot and its head and widest at its middle, black with a blood red
       through it and embers of a brighter red, every puff rising and turning about its middle. `at` where it stands
       ({ x, z }), k its strength (0..1), s how wide (1 a man's; the door's film widens it as it rushes the lens) */
    const ESZ = [1, 1.1, 0.45], EAW = [0.78, 0.6, 0.72];
    function entityAt(at, k, t, v, s = 1) {
      const on = !!at && k > 0.01;
      if (SVF.wall) SVF.wall.visible = false;                    // (its egg never drawn: kept registered only, as the door's above)
      for (const f of SV.wall) {
        if (!on) { f.sp.visible = false; continue; }
        const u = ((t / (1.4 + 0.6 * f.sw) + f.ph) % 1 + 1) % 1, env = Math.pow(Math.sin(Math.PI * u), 0.7);
        const h = f.v, prof = 0.14 + 0.3 * Math.sin(Math.PI * Math.min(1, 0.06 + h));
        const ang = f.u * 6.2832 + t * (0.9 + 0.8 * f.sw) * (f.turn > 0 ? 1 : -1), rad = prof * (0.45 + 0.55 * f.w) * s;
        svPut(f, at.x + Math.cos(ang) * rad, 0.12 + 1.9 * h + 0.32 * u, at.z + Math.sin(ang) * rad * 0.8,
              (0.34 + 0.32 * u) * ESZ[f.c] * (0.75 + 0.25 * s), env * k * EAW[f.c], f.rot + f.turn * u * 2, v, 0.9);
      }
    }
    function svTick(wdt) {
      if (!SV.g) return;
      const w = Math.min(0.1, Math.max(0, wdt || 0)); SV.t += w;
      if (SV.breathT >= 0) { SV.breathT += w; if (SV.breathT > 1.2) SV.breathT = -1; }
      if (SV.recede) { SV.recede.t += w; if (SV.recede.t > 0.8) SV.recede = null; }
      if (SV.land) { SV.land.t += w; if (SV.land.t > 0.5) SV.land = null; }
      const v = kit && kit.vision ? kit.vision() : null;
      camera.updateMatrixWorld(); camera.getWorldPosition(_svE);
      /* (R24) his breath, gold, in the world's picture while his sight is shut (open, the vision's own gold puffs below) */
      const visNow = !!(v && v.r > 0.01);
      if (SV.gw) { const on = SV.breathT >= 0 && !visNow; SV.gw.visible = on; if (on) breathLay(SV.gold, goldPut, SV.breathT, 0.42); }
      const show = visNow && (phase === 'fifth' || phase === 'retreat') && getState() === 'play';
      SV.g.visible = show; if (!show) return;
      const D = DOOR508(), shut = phase === 'fifth', t = SV.t;
      /* 508's door: shut, a thin dark seeping out under it along the floor; open, a dark mass filling its doorway */
      doorPuffs(D, shut, t, v);
      /* THE THING ITSELF (R22): where it shows, a tall dark shape edged in violet with its smoke round it, coming up in a
         flicker as it shows and going as it goes; thrown back by a blow, it goes back to the door fading; reaching him, it
         passes through him and is gone */
      const A = back.app;
      let at = null, k = 0;
      if (A) { const T = A.t, sh = appShow(); at = A;
        k = T < 0.18 ? (T / 0.18) * (Math.sin(T * 95) > -0.3 ? 1 : 0.35) : T < sh ? 1 : T < sh + 0.22 ? 1 - (T - sh) / 0.22 : 0; }
      else if (SV.recede) { const r = SV.recede, u = Math.min(1, r.t / 0.8); at = { x: r.x, z: r.z + (r.toZ - r.z) * (1 - (1 - u) * (1 - u)) }; k = 1 - u; }
      else if (SV.land) { at = { x: SV.land.x, z: SV.land.z + 0.4 + 2.0 * SV.land.t }; k = 1 - SV.land.t / 0.5; }
      entityAt(at, k, t, v, 1);
      /* his breath: out from the lens along his look, spreading, over a second (R24: gold) */
      breathLay(SV.breath, (f, x, y, z, size, a, rot) => svPut(f, x, y, z, size, a, rot, v, 0.25), SV.breathT, 0.65);
    }
    function svReset() { SV.t = 0; SV.recede = null; SV.land = null; SV.breathT = -1; if (SV.g) SV.g.visible = false; if (SV.gw) SV.gw.visible = false; }

    /* ================================================================ R24: THE PUSH FELT ("When player gets pushed back, it should
       have sanity damage, screen shake, red vignette effect"). THE RED EDGE: red closing in from the screen's edges (kit.edge);
       k its strength, in play on wall time (edgeHit), in the door's film a function of its clock (c_yfilm.js: EDGE.film while
       it lays it). THE SHAKE: his look rolled and tipped by a dying tremor, laid on as deltas and
       taken off again (v11.1: his look stays his), in play only (a film shakes its own lens after its track: c_yfilm.js) */
    /* (the red edge is the engine's glow at the edges of his sight, kit.edge (the fifty-sixth seam, episode 4 chapter 4's gold),
       in a blood red, shown in a film too where asked (`cine`, v31.0): over the picture and every pass drawn into it. First
       built as a quad in the 3D picture, photographed: under Spirit Vision's negative and its vignette, and under the
       pressure's dark edge, it came out grey and then black) */
    const EDGE = { t: -1, peak: 0, film: false, k: 0 }, EDGE_RED = [160, 10, 6];
    function edgeK(k) { EDGE.k = k > 0.003 ? k : 0; if (!kit || !kit.edge) return;
      if (EDGE.k > 0) kit.edge({ color: EDGE_RED, k: EDGE.k, secs: 0.01, cine: true }); else kit.edge(null); }
    function edgeHit(peak) { EDGE.t = 0; EDGE.peak = peak; }
    /* its shape in time: up in 0.08 s, down over the next 0.92 */
    const edgeOf = (t, peak) => t < 0 ? 0 : t < 0.08 ? peak * t / 0.08 : t < 1.0 ? peak * Math.pow(1 - (t - 0.08) / 0.92, 1.6) : 0;
    function edgeTick(wdt, st) {
      if (st === 'cine') { if (!EDGE.film && (EDGE.t >= 0 || EDGE.k > 0)) { EDGE.t = -1; edgeK(0); } return; }   // (a film lays its own, or none)
      if (EDGE.t < 0) { if (EDGE.k > 0) edgeK(0); return; }
      if (st === 'play') EDGE.t += Math.min(0.1, wdt);
      edgeK(edgeOf(EDGE.t, EDGE.peak)); if (EDGE.t >= 1.0) EDGE.t = -1;
    }
    const SHK = { t: -1, amp: 0, secs: 0.7, r: 0, p: 0 };
    function shakeHit(amp, secs) { shakeOff(); SHK.t = 0; SHK.amp = amp; SHK.secs = secs; }
    /* the tremor at time t: a roll and a smaller tip, dying over `secs` (the door's film lays the same on its lens) */
    function shakeOf(t, amp, secs) { if (!(t >= 0) || t >= secs) return [0, 0]; const d = Math.pow(1 - t / secs, 1.5);
      return [amp * d * Math.sin(t * 38 + 0.4), 0.45 * amp * d * Math.sin(t * 29 + 1.9)]; }
    function shakeTick(wdt, st) {
      if (st === 'cine') { SHK.r = SHK.p = 0; SHK.t = -1; return; }   // (a film writes the lens whole: what was laid is gone with it)
      if (SHK.t < 0) return;
      if (st === 'play') SHK.t += Math.min(0.1, wdt);
      const [r, p] = shakeOf(SHK.t, SHK.amp, SHK.secs);
      camera.rotation.z += r - SHK.r; pitch.rotation.x += p - SHK.p; SHK.r = r; SHK.p = p;
      if (SHK.t >= SHK.secs) SHK.t = -1;
    }
    function shakeOff() { if (SHK.t >= 0) { camera.rotation.z -= SHK.r; pitch.rotation.x -= SHK.p; } SHK.r = SHK.p = 0; SHK.t = -1; }

    /* ================================================================ THE DECISION (the plan's 7): opened as the lobby's lift
       doors open, from inside the lift. Not timed; the world is held while the panel is open (v11.4); opened again from the
       lift's panel (d_play.js: the pile is live only while the question stands) */
    let rooted53 = false;
    function unroot() { if (rooted53 && kit && kit.root) kit.root(false); rooted53 = false; }
    function liftBegin() {
      phase = 'lift'; lookAt0(LOOK_OF.lift); warm('lift');
      WORLD.liftDoors('L', 1); WORLD.liftNum('G'); WORLD.liftDoors(5, 0);
      worldPhase('lift');
      if (kit && kit.root) { kit.root(true); rooted53 = true; }
      const run = play.run;
      after(0.8, () => { if (live(run)) openDecision(); });
    }
    function openDecision() {
      decOpen = true;
      if (kit && kit.vision && visOpen()) kit.vision(false);
      if (kit && kit.pulse) kit.pulse(null); strain.step = -1;
      if (getState() === 'play') startDecision();
    }

    /* ================================================================ THE PLAY'S DRAWN THINGS (each frame, whatever the state)
       the door swinging, the lift's doors sliding, the tube near 508 flickering */
    const lift53 = { F: 3, k: 1, want: 1, secs: 1.1 };
    /* (R10) the fifth floor's tubes as the lift's doors open there: each flickers in turn, near to far, then holds */
    const arrive53 = { on: false, t: 0, lit: true };
    const flick53 = { on: false, t: 0 };
    function doorTick(wdt, st) {
      if (st === 'cine') return;
      const w = Math.min(0.1, wdt || 0);
      if (door53.k !== door53.want) { door53.k += Math.sign(door53.want - door53.k) * Math.min(Math.abs(door53.want - door53.k), w / door53.secs); WORLD.doorOpen(door53.F, door53.no, smo(door53.k)); }
      if (lift53.k !== lift53.want) { lift53.k += Math.sign(lift53.want - lift53.k) * Math.min(Math.abs(lift53.want - lift53.k), w / lift53.secs); WORLD.liftDoors(lift53.F, smo(lift53.k)); }
      if (arrive53.on) {
        /* the doors part; the power sags (every tube out, the light at a quarter: HALLOUT); then the tubes stutter back one
           by one from the car down the corridor, the light flickering with them, and hold */
        arrive53.t += w; const F = WORLD.FLOORS[5]; let on = 0, n = 0;
        if (F && F.tubes) { n = F.tubes.length; const order = F.tubes.map((q, i) => [q.z, i]).sort((a, b) => b[0] - a[0]);
          order.forEach(([, i], r) => { const a = arrive53.t, u = a - 0.45 - 0.12 * r;
            const k = a < 0.15 ? 1 : u < 0 ? 0.07 : u < 0.7 ? (Math.sin(u * 53 + r * 1.7) > 0.25 ? 1 : 0.07) : 1;
            WORLD.tubeK(5, i, k); if (k > 0.5) on++; }); }
        const lit = n ? on * 2 >= n : true;
        if (lit !== arrive53.lit) { arrive53.lit = lit; if (kit && kit.daylight) kit.daylight(lit ? HALL : HALLOUT, 0); }
        if (arrive53.t > 1.2 + 0.12 * n) { arrive53.on = false; WORLD.tubesAll(5, 1); if (!arrive53.lit && kit && kit.daylight) kit.daylight(HALL, 0); arrive53.lit = true; }
      }
      if (flick53.on && phase === 'fifth' && !back.on) { flick53.t += w; const on = Math.sin(flick53.t * 23) > -0.2 || Math.sin(flick53.t * 3.1) > 0.6; WORLD.tubeK(5, 6, on ? 1 : 0.15); }
    }

    /* ================================================================ SPIRIT VISION'S STRAIN (episode 4 chapter 4's, as episode
       5's chapters carry it): his heart climbs while his sight is open and settles while it is shut, the ring on the eye red
       from 0.85; past full his nerve drains a point a second, never under 20 */
    const STRAIN = { up: 1 / 40, down: 1 / 3.0, drain: 1.0, floor: 20, warn: 0.85 };
    const strain = { heat: 0, step: -1, urge: false };
    const visOpen = () => { const v = kit && kit.vision ? kit.vision() : null; return !!(v && (v.on || v.held)); };
    function strainTick(wdt) {
      if (!kit || !kit.vision) return;
      const open = visOpen();
      strain.heat = Math.max(0, Math.min(1.2, strain.heat + (open ? (back.on ? BK.strainUp : STRAIN.up) : -STRAIN.down) * wdt));
      const step = !open ? -1 : strain.heat >= 1 ? 3 : strain.heat >= 0.75 ? 2 : strain.heat >= 0.45 ? 1 : 0;
      if (step !== strain.step && !back.on) {
        if (kit.pulse) kit.pulse(step < 0 ? null : { bpm: [100, 116, 134, 156][step], secs: 2, erratic: step === 3 ? 0.35 : 0 });
        strain.step = step;
      }
      if (open && strain.heat >= 1 && getState() === 'play') {
        const v = kit.stat ? kit.stat('sanity') : null, room = (Number.isFinite(v) ? v : 100) - STRAIN.floor;
        if (room > 0) kit.award('sanity', -Math.min(room, STRAIN.drain * wdt), { minigame: true });
      }
      if (kit.visionStrain) kit.visionStrain(strain.heat > 0.002 ? Math.min(1, strain.heat) : null, { warn: STRAIN.warn });
      /* (R22: the eye asks to be opened while the thing is coming at him in BACK AWAY and it is shut; to be closed when tired) */
      if (kit.visionUrge) { const want = open ? (strain.heat >= STRAIN.warn ? 'close' : false) : (back.on && back.app && !back.liftOpen ? 'open' : false);
        if (want !== strain.urge) { strain.urge = want; kit.visionUrge(want); } }
    }
    function strainReset() { strain.heat = 0; strain.step = -1; strain.urge = false; if (kit && kit.visionStrain) kit.visionStrain(null); }
    function onVision(on) {}

    /* ================================================================ THE PLAY'S SOUND (the plan's 11). Every sound is named
       once in a_sounds.js (U53_SOUNDS); a sound not made yet plays nothing (SND53). The beds eased by place and beat */
    function sfx53(name, vol, pan = 0, rate = 1) { if (SND53.has(name) && worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, rate, pan); }
    function panTo(x, z) { const dx = x - myX(), dz = z - myZ(), a = Math.atan2(dx, -dz) + yaw.rotation.y; return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75); }
    /* (a bed's short name is never a sound's name: the assembler reads quoted names) */
    const BED_NAMES = ['room', 'hall', 'lobby', 'lift', 'walk', 'back', 'roar', 'chnt', 'mroom'];
    const BED_SND = { room: 'u53broom', hall: 'u53bhall', lobby: 'u53blobby', lift: 'u53blift', walk: 'u53mwalk', back: 'u53mback', roar: 'u53roar', chnt: 'u53chant', mroom: 'u53mroom' };
    const BED_EASE = { room: 1.2, hall: 1.2, lobby: 1.2, lift: 0.8, walk: 2.0, back: 1.0, roar: 0.4, chnt: 0.8, mroom: 2.5 };
    const BED_ON = new Set(['play', 'decide', 'menu', 'inventory', 'ledger', 'unlock', 'picture']);
    const BEDS = { mix: {}, at: {} };
    for (const k of BED_NAMES) BEDS.mix[k] = 0;
    DATA.ambience.beds.forEach((b, i) => { for (const k in BED_SND) if (BED_SND[k] === b[0]) BEDS.at[k] = i; });
    function bedsTick(wdt, st) {
      if (!(wdt > 0)) return;
      const want = {}; for (const k of BED_NAMES) want[k] = 0;
      const B0 = DATA.ambience.beds;
      if (BED_ON.has(st) && phase) {
        /* (R26, Chad, 11 Dec 2026: "this entire chapter has no background music or theme music, it is rather flat. There should
           be more music, stings, effects, etc". Build 24 played music only in the corridors, at 0.1 to 0.24 of its level
           (about 40 dB under the voices: measured, unheard) and none in his room. Now his room has its own (M10, gone the
           moment the banging starts: its sting), the corridors' music is up where it is heard under the beds (about 27 dB
           under full scale, 10 dB under a voice), and BACK AWAY's pulse is up with it) */
        /* (R56, Chad, 12 Dec 2026: "There must always be some music at any point in this chapter": the knock took his room's
           music away and nothing came in under the banging until the corridor; now the walk up's dread comes in as the room's
           music goes. And the lift down and the lobby's question had only the lobby's bed once the lift film's note had died:
           his room's own music under the question, held for as long as he takes) */
        /* (R58, Chad, 12 Dec 2026: "The background music is all too soft". Measured as a phone plays it (two 150 Hz
           high-passes): his room's music had been at -26 dBFS, the corridors' at -28 to -30 and BACK AWAY's at -23, 13 to
           18 dB under the voices; now each is at about -20 to -21 with nobody speaking (his room's and the corridors' at 1,
           BACK AWAY's at 0.75 of files a little louder), and the duck under a line is the chapter's own 11 dB (DATA.mix).
           The chant through him at 1: a soft murmur 13 dB under BACK AWAY's music, where at 0.36 it was 19 dB under, unheard) */
        if (phase === 'room') { want.room = 0.5; want.mroom = play.found.has('k') ? 0 : 1; want.walk = play.found.has('k') ? 0.83 : 0; }
        else if (phase === 'knock') { if (rooted53) want.lift = 0.45; else want.hall = 0.45; want.walk = play.found.has('r') ? 1 : 0.83; }
        else if (phase === 'fifth') { want.hall = 0.4; want.walk = 1; }
        else if (phase === 'retreat') { want.hall = 0.2; want.back = back.on && !back.down ? 0.75 : 0.45; want.chnt = back.on && !back.down ? 1 : 0; want.roar = back.app ? 0.2 + 0.5 * c01(1 - appDist() / 10) : 0.05; }
        else if (phase === 'lift') { want.lobby = 0.4; want.mroom = 1; }
      }
      for (const n of BED_NAMES) { BEDS.mix[n] += (want[n] - BEDS.mix[n]) * (1 - Math.exp(-wdt / BED_EASE[n])); if (B0[BEDS.at[n]]) B0[BEDS.at[n]][1] = SND53.has(BED_SND[n]) ? BEDS.mix[n] : 0; }
    }
    function soundReset() { for (const k of BED_NAMES) BEDS.mix[k] = 0; for (const b of DATA.ambience.beds) { b[1] = 0; if (b.length > 3) b[3] = 1; } }
    /* the lines and sounds each phase can ask for, warmed as it begins (v10.2) */
    const LINE_WARM = { room: /^zv53r1$|^zv53k1$|^ds53k1$/, knock: /^(ds53k1|zv53k1|zv53u1|ds53u[12])$/, fifth: /^ds53f1$/, retreat: /^(ds53b[1-4]|zv53e1|zv53g[1-4])$/, lift: /^zv53[A-D]$/ };
    function warm(p) {
      if (!warmSounds) return;
      const list = Object.keys(LINES).filter(n => LINE_WARM[p] && LINE_WARM[p].test(n) && VOICED.has(n));
      for (const s of U53_SOUNDS) list.push(s);
      if (list.length) warmSounds(list.filter(n => VOICED.has(n) || SND53.has(n)));
    }

    /* ---------------------------------------------------------------- the things he can press (each offered only in its
       phase, only while no line is handing off, and never once it is done: derived, so a replay needs nothing put back) */
    const hotspots = [
      { id: 'door304', pos: SPOT.door304, radius: 1.9, prompt: W.hotDoor, markY: 0, hits: markHit(() => SPOT.door304),
        enabled: () => phase === 'room' && !play.busy && play.found.has('k'), onInteract() { return openDoor304(); } },
      { id: 'lift3', pos: SPOT.lift3, radius: 2.0, prompt: W.hotLift, markY: 0, hits: markHit(() => SPOT.lift3), ground: 'the knock (304 open)',
        enabled: () => phase === 'knock' && !play.busy, onInteract() { return getInLift3(); } },
      { id: 'door508', pos: SPOT.door508, radius: 2.4, prompt: W.hotOpen508, markY: 0, hits: markHit(() => SPOT.door508), ground: 'the fifth floor (its lift open)',
        enabled: () => phase === 'fifth' && !play.busy && play.found.has('g'), onInteract() { return openDoor508(); } },
      { id: 'lift5', pos: SPOT.lift5, radius: 2.2, prompt: W.hotInLift, markY: 0, hits: markHit(() => SPOT.lift5), ground: 'the fifth floor (its lift open)',
        enabled: () => phase === 'retreat' && back.liftOpen && !play.busy, onInteract() { return getInLift5(); } }
    ];
    /* the later ground the walk test enters (v26.18): the knock, 304's door open */
    GROUNDS.push({ what: 'the knock (304 open)', enter() { setPhase('knock'); }, ready() { return phase === 'knock' && door53.k >= 1; } });
    /* (and the fifth floor as the ride leaves it, its lift's doors open: in the first frame they are shut, and the walk test's
       flood from the car could not reach 508's door, which build 8's sealed lobby car showed: until then the flood had come
       round through the dark outside) */
    GROUNDS.push({ what: 'the fifth floor (its lift open)', enter() { setPhase('fifth'); }, ready() { return phase === 'fifth'; } });

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    /* (R62, Chad, 13 Dec 2026: "When the player first enters the lift with desmond, the camera should automatically turn to
       face desmond inside the lift.") A TURN OF HIS EYES IN PLAY, eased on wall time (smoothstep over `dur`, from `t` under 0:
       a wait first): his look from where it is to Desmond's face, and Desmond's body from the doors to him (v14.5: one who
       talks to him turns his whole body to him); on the fifth floor both back to the doors as they open. Written absolute
       while it runs, the look his again the frame it ends */
    const turn53 = { on: false, t: 0, dur: 1, y0: 0, y1: 0, p0: 0, p1: 0, P: null, r0: 0, r1: 0 };
    function turnTo53(o) {
      Object.assign(turn53, { on: true, t: -(o.wait || 0), dur: o.dur || 1.2, y0: yaw.rotation.y, y1: o.yaw, p0: pitch.rotation.x, p1: o.pitch,
                              P: o.P || null, r0: o.P ? o.P.group.rotation.y : 0, r1: o.P ? o.ry : 0 });
    }
    function turnTick(wdt) {
      if (!turn53.on) return;
      turn53.t += wdt; const k = smo(c01(turn53.t / turn53.dur));
      yaw.rotation.y = turn53.y0 + angTo(turn53.y0, turn53.y1) * k; pitch.rotation.x = turn53.p0 + (turn53.p1 - turn53.p0) * k;
      if (turn53.P && turn53.P.group) turn53.P.group.rotation.y = turn53.r0 + angTo(turn53.r0, turn53.r1) * k;
      if (turn53.t >= turn53.dur) { turn53.on = false; turn53.P = null; }
    }
    function storyTick(wdt) { strainTick(wdt); backTick(wdt); walkTick(wdt); desTick(); svTick(wdt); turnTick(wdt); }
    /* AMBIENT ONE-SHOTS one at a time from a seeded stream on the chapter clock (v21.13): panned, quieter while anyone
       speaks, only in the phases they fit (the town through his window; a tube's buzz in the corridors); storyReset
       rewinds the stream */
    const AMB = { q: 531, next: 4, room: [['u53gecko', 0.4], ['u53moto', 0.28], ['u53dog', 0.22]], knock: [['u53tube', 0.28]], fifth: [['u53tube', 0.32]] };
    const ambRnd = () => ((AMB.q = (AMB.q * 9301 + 49297) % 233280) / 233280);
    function ambTick(st) {
      if (st !== 'play' || !phase || !AMB[phase] || dayClock.t < AMB.next) return;
      const L = AMB[phase], s = L[Math.floor(ambRnd() * L.length) % L.length];
      sfx53(s[0], s[1] * (lineBusy() ? 0.5 : 1), phase === 'room' ? 0.55 : (ambRnd() * 2 - 1) * 0.6);
      AMB.next = dayClock.t + 7 + ambRnd() * 8;
    }
    function fxTick(wdt, st) { flTick(wdt, st); doorTick(wdt, st); bedsTick(wdt, st); ambTick(st); edgeTick(wdt, st); shakeTick(wdt, st); if (st !== 'cine') WORLD.fanAt(wallClock.t); WORLD.mistAt(wallClock.t); }

    /* ---------------------------------------------------------------- a phase set from outside (a probe; the walk test's
       later grounds) and a phase applied from the save (a Continue, the selector, a replay: every phase is covered, and
       anything else is the first) */
    function setPhase(p) { applyPhase(PHASES.includes(p) ? p : 'room'); saveMark(); }
    function playClear() {
      if (!kit) return;
      if (kit.pulse) kit.pulse(null); if (kit.hush) kit.hush(0, { secs: 0 }); if (kit.lens) kit.lens(null, { secs: 0 });
      if (kit.press) kit.press(0, { secs: 0 });
      if (kit.visionUrge) kit.visionUrge(false);
      strainReset(); unroot(); backStop(); force53(false); svReset(); desOff(); shakeOff();
      walkers.length = 0; flick53.on = false; arrive53.on = false; arrive53.lit = true;
      flRestore();
      if (kit.pose) kit.pose('standing', { secs: 0.05 });
    }
    function applyPhase(saved) {
      const R = readMark(saved);
      phase = R.p; play.run++; play.busy = false; play.found = new Set(R.found); decOpen = false;
      lineQ.length = 0; speakReset(); dropTodo();
      if (kit && kit.captions) kit.captions(null);
      if (kit && kit.eventActive && kit.eventActive() && kit.abortEvent) kit.abortEvent();
      playClear();
      WORLD.rest(); door53.k = 0; door53.want = 0; lift53.F = 3; lift53.k = 1; lift53.want = 1; lift53.secs = 1.1;
      worldPhase(R.p);
      if (R.p === 'room') roomBegin(R.found);
      else if (R.p === 'knock') knockBegin(R.found);
      else if (R.p === 'fifth') fifthBegin(R.found);
      else if (R.p === 'retreat') { book('retreat'); retreatBegin(); }
      else { book('lift'); liftBegin(); }
    }
    function storyReset() {
      /* (R40: a seated arm's lift taken off on a replay) */
      for (const k in cast) seatLiftOff(cast[k]);
      turn53.on = false; turn53.P = null;                       // (R62: no turn carried into a replay)
      play.run++; play.busy = false; play.found = new Set(); decOpen = false;
      soundReset();
      if (kit && kit.captions) kit.captions(null);
      playClear();
      door53.k = 0; door53.want = 0; lift53.F = 3; lift53.k = 1; lift53.want = 1; lift53.secs = 1.1;
      Object.assign(back, { on: false, live: false, q: 53, app: null, stepped: false, liftOpen: false, landed: 0, blown: 0, misses: 0, hint: 0, t: 0, btn: 0,
                            firstSaid: false, worn: false, down: false, loseWait: false });
      AMB.q = 531; AMB.next = 4;
      lookAt0('ROOM');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, held: FL.held.size,
                                    back: { on: back.on, app: back.app ? { i: back.app.i, d: +appDist().toFixed(2), shown: back.app.t < appShow() } : null, landed: back.landed, blown: back.blown, stepped: back.stepped, liftOpen: back.liftOpen } }; }
    /* ================================================================ THE FILMS' PICTURES (masters/v31.0/parts/c_yfilm.js: the
       plan's 10). Each frame of each film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock
       asks for, every place, light and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE
       CLOCKS are z_tail.js's and y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (episode 5's): every shot is HIS EYES, but for the opening's outside (the street, the spirit house,
       the lobby through its glass); a shot is a track of keys (each key's eye, its aim and its lens for a phone, fp, and a
       desk, fd), eased between keys; a key marked `cut` is jumped to; a key may name what it must HOLD on this screen.
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved for
       this screen and eased between keys, the tilt, the track with its flowing runs), by the pinned range below; the one
       change (assemble.py EDITS): this chapter's looks */
    const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };
    const PLAYFOV1 = 72;
    /* his look D's face and hands unlit at the level the light asks (chapter 5's R33 measure: night 0.55, the evening 0.7,
       dusk 0.8, day 1), wherever a film sets the light; the play's own light is PLAY's (said in FILMS.md) */
    const PHO_LEVEL1 = { ROOM: 0.6, HALL: 0.6, LOBBY: 0.7, STREET: 0.6, DAWN: 1 };
    function f1PhoLevel(name) { if (typeof phoLook === 'object' && phoLook && phoLook.level) phoLook.level.value = PHO_LEVEL1[name] != null ? PHO_LEVEL1[name] : 1; }
    function f1Look(name, secs = 0) { if (F1.lit !== name) { F1.lit = name; f1PhoLevel(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || HALL, secs); } }
    function f1Lens(f) { if (Math.abs(camera.fov - f) > 1e-3) { camera.fov = f; camera.updateProjectionMatrix(); } }
    /* the rig at an eye, aimed at a point (yaw turns, pitch tilts: a turn of 0 looks toward -z) */
    function f1Aim(p, q, roll = 0) {
      yaw.position.set(p[0], p[1], p[2]);
      const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
      yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz)); camera.rotation.z = roll;
    }
    /* (the levels of the people and the things for THIS frame's lens, never the last one's: v24.22) */
    function f1Levels() { camera.updateMatrixWorld(true); lodTick(); peopleLevels(); }
    const f1v = (o) => (typeof o === 'function' ? o() : o);
    /* A SHOT SOLVED FOR THE SCREEN IT IS DRAWN ON (chapter 5's fmHold, R25; CLAUDE.md v21.8): a key's `hold` lists places
       [x, y, z, r] that must stand inside 0.86 of the half-width and F1BAND (0.74; 0.88 until v29.1) of the half-height of THIS screen; the eye is drawn
       back along its own line of sight until they do (at most `back`, 0.6 m unless said: these are his eyes, a lean, never a
       walk), never through a solid (it stops 0.3 m short and the lens widens for the rest, to `fmax`) */
    const _f1E = new THREE.Vector3(), _f1R = new THREE.Ray(), _f1H = new THREE.Vector3();
    /* (v29.1, R124: tools/probes/holdband.mjs) THE HEIGHT A HELD POINT MAY STAND AT, inside the film's black bars: they
       cover 11 % of the screen at the top and at the bottom (shell.html .cineBar), so 0.78 of the half-height is all that is
       seen, and a point held to 0.88 stood under a bar (Grace's hair through the cord film's shots of her); 0.74 keeps a
       held thing a little clear of the bar's edge */
    const F1BAND = 0.74;
    const f1Short = new WeakSet();                       // (the keys whose hold no lens within their fmax can keep: said once each)
    let f1Solids = null;
    function f1PullOf(K) {
      const H = K && K.hold ? f1v(K.hold) : null; if (!H || !H.length) return 0;
      camera.updateMatrixWorld(true); camera.getWorldPosition(_f1E);
      const e = camera.matrixWorld.elements, th = Math.tan(camera.fov * Math.PI / 360), tw = th * camera.aspect;
      let d = 0;
      for (const h of H) { if (!h) continue; const dx = h[0] - _f1E.x, dy = h[1] - _f1E.y, dz = h[2] - _f1E.z, r = h[3] || 0;
        const z = -(dx * e[8] + dy * e[9] + dz * e[10]); if (z <= 0.05) continue;
        const x = dx * e[0] + dy * e[1] + dz * e[2], y = dx * e[4] + dy * e[5] + dz * e[6];
        d = Math.max(d, (Math.abs(x) + r) / (tw * 0.86) - z, (Math.abs(y) + r) / (th * (h[4] || K.band || F1BAND)) - z); }
      return Math.min(K.back != null ? K.back : 0.6, Math.max(0, d));
    }
    function f1NeedTh(K) {
      const th0 = Math.tan(camera.fov * Math.PI / 360), H = K && K.hold ? f1v(K.hold) : null; if (!H || !H.length) return th0;
      camera.getWorldPosition(_f1E); const e = camera.matrixWorld.elements; let th = th0;
      for (const h of H) { if (!h) continue; const dx = h[0] - _f1E.x, dy = h[1] - _f1E.y, dz = h[2] - _f1E.z, r = h[3] || 0;
        const z = -(dx * e[8] + dy * e[9] + dz * e[10]); if (z <= 0.05) continue;
        const x = dx * e[0] + dy * e[1] + dz * e[2], y = dx * e[4] + dy * e[5] + dz * e[6];
        th = Math.max(th, (Math.abs(x) + r) / (z * 0.86 * camera.aspect), (Math.abs(y) + r) / (z * (h[4] || K.band || F1BAND))); }
      return th;
    }
    /* EACH KEY'S HOLD IS SOLVED AT THE KEY'S OWN POSE (its eye, its aim, its lens, on this screen), and a move between two
       keys eases from the one solved eye to the other: a pull re-solved from wherever a move has got to went there and back
       (the crane on a phone, 27 Nov: its eye 9.09 -> 9.31 -> 9.05 m along the street as the pull grew faster than the move,
       and on a desk 7.07 -> 7.82 -> 6.61 m across it), so the keys' own answers are what is eased (v25.5: a fit is a smooth
       function of the clock). Answers the world offset of the eye and the lens the key is drawn with */
    const _f1Sv = { p: new THREE.Vector3(), ry: 0, rx: 0, rz: 0, f: 0 };
    /* A KEY'S OWN AIM AND HOLD FOR A PHONE (`atP`, `holdP`; 27 Nov, photographed: on a phone, a third of a desk's width, the
       keepsake's first shot could hold his teacher's face or his open hand, never both, and held neither): a key that names
       them is aimed and held by them on a narrow screen, and by `at` and `hold` on a wide one */
    /* the aim point `a` seen from `e`, raised so the look tilts up by `deg` more (its distance kept) */
    function f1Tilt(e, a, deg) {
      const D = Math.hypot(a[0] - e[0], a[2] - e[2]), p0 = Math.atan2(a[1] - e[1], Math.max(1e-3, D));
      return [a[0], e[1] + D * Math.tan(p0 + deg * Math.PI / 180), a[2]];
    }
    const f1Shape = (K, nar) => (K && nar && (K.atP || K.holdP) ? Object.assign({}, K, { at: K.atP || K.at, hold: K.holdP || K.hold }) : K);
    function f1Solve(K0, nar) {
      const K = f1Shape(K0, nar), f0 = nar ? K.fp : K.fd, out = { x: 0, y: 0, z: 0, f: f0 };
      if (!K.hold) return out;
      _f1Sv.p.copy(yaw.position); _f1Sv.ry = yaw.rotation.y; _f1Sv.rx = pitch.rotation.x; _f1Sv.rz = camera.rotation.z; _f1Sv.f = camera.fov;
      f1Lens(f0);
      if (K.yaw != null || !K.at) { const p = f1v(K.eye), [yw, pt] = f1KeyYP(K); yaw.position.set(p[0], p[1], p[2]); yaw.rotation.y = yw; pitch.rotation.x = pt; camera.rotation.z = K.roll || 0; }
      else f1Aim(f1v(K.eye), f1v(K.at), K.roll || 0);
      camera.updateMatrixWorld(true);
      const d = f1PullOf(K);
      if (d > 1e-4) {
        camera.getWorldPosition(_f1E);
        const e = camera.matrixWorld.elements; _f1R.origin.copy(_f1E); _f1R.direction.set(e[8], e[9], e[10]).normalize();
        if (!f1Solids) { f1Solids = []; for (const s of solids) { s.updateWorldMatrix(true, false); f1Solids.push(new THREE.Box3().setFromObject(s)); } }
        let dd = d;
        for (const bb of f1Solids) { if (bb.containsPoint(_f1E)) continue; const hit = _f1R.intersectBox(bb, _f1H); if (hit) dd = Math.min(dd, Math.max(0, _f1E.distanceTo(hit) - 0.3)); }
        out.x = _f1R.direction.x * dd; out.y = _f1R.direction.y * dd; out.z = _f1R.direction.z * dd;
        /* (v29.1, R124: tools/probes/holdband.mjs) the lens widens for whatever the pull could not hold, wherever the pull
           stopped: at a solid, or at `back`. It widened only at a solid, so a pull that ran out at `back` held nothing more
           and the hold failed without a word (the cord film's shots of Grace: Marcus, standing behind the sofa, out of the
           top of a desk's frame to 1.19 of the half-height, the lens left at 40). Where the pull holds every point the lens
           asked for is kept exactly (f1NeedTh answers it unchanged) */
        yaw.position.addScaledVector(_f1R.direction, dd); camera.updateMatrixWorld(true);
        /* (and only where the widening HOLDS them, within the key's fmax: a lens widened to fmax that still cannot hold a point
           turned a clean single into a face cut by the edge (the keepsake's first desk shot, aimed at Grace, 44 -> 60 with his
           teacher's face still half out); such a key keeps the lens it asked for and says so once) */
        const fn = 2 * Math.atan(f1NeedTh(K)) * 180 / Math.PI;
        if (fn <= (K.fmax || 76) + 1e-6) { if (fn > out.f) out.f = fn; }
        /* (said once for each key as written: on a phone f1Shape hands a fresh copy each frame, and a note keyed on the copy
           was printed every frame of the shot, holdband on build 5) */
        else if (!f1Short.has(K0)) { f1Short.add(K0); console.warn('e5c3 film: the hold of shot "' + K.name + '" at ' + K.t.toFixed(1) + ' s needs ' + fn.toFixed(1) + ' degrees, past its fmax ' + (K.fmax || 76) + ': the lens left as asked'); }
      }
      yaw.position.copy(_f1Sv.p); yaw.rotation.y = _f1Sv.ry; pitch.rotation.x = _f1Sv.rx; camera.rotation.z = _f1Sv.rz; f1Lens(_f1Sv.f);
      camera.updateMatrixWorld(true);
      return out;
    }
    /* the eased offset of two keys' solved eyes laid on the eye a move has reached, and the lens drawn at least as wide as
       the two keys' solved lenses eased (u the move's own share) */
    function f1Hold(A, B, u, nar) {
      if (!(A && A.hold) && !(B && B.hold)) return;
      const sA = f1Solve(A, nar), sB = B ? f1Solve(B, nar) : sA, w = B ? u : 0;
      yaw.position.x += lp(sA.x, sB.x, w); yaw.position.y += lp(sA.y, sB.y, w); yaw.position.z += lp(sA.z, sB.z, w);
      const f = lp(sA.f, sB.f, w); if (f > camera.fov + 1e-3) f1Lens(f);
      camera.updateMatrixWorld(true);
    }
    function f1KeyYP(K) { if (K.yaw != null) return [K.yaw, K.pitch || 0];
      const p = f1v(K.eye), q = f1v(K.at), dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2]; return [Math.atan2(-dx, -dz), Math.atan2(dy, Math.hypot(dx, dz))]; }
    const f1Bad = new Set();
    /* the track: `K` a list of keys { t, name, eye, at (or yaw, pitch), fp, fd, roll, cut, hold, back, fmax, band, flow, stop }.
       Between two keys the eye, the aim, the lens and the roll ease (smoothstep); a run of keys marked `flow` is ONE move,
       passing through each key at a speed taken from the keys either side (chapter 5's R169: a cubic with Catmull-Rom's
       tangents on the clock), resting only at a key marked `stop` and at the run's ends */
    function f1Track(t, K) {
      for (let j = 1; j < K.length; j++) if (K[j].t < K[j - 1].t) { const w = (K[j - 1].name || '') + '@' + K[j - 1].t.toFixed(2) + ' > ' + (K[j].name || '') + '@' + K[j].t.toFixed(2);
        if (!f1Bad.has(w)) { f1Bad.add(w); console.error('e5c3: a film\'s camera keys run backwards in time: ' + w); } }
      let i = 0; while (i < K.length - 1 && t >= K[i + 1].t) i++;
      const nar = isNarrow(), A = f1Shape(K[i], nar), B = f1Shape(K[i + 1], nar);
      if (!B || B.cut) {
        f1Lens(nar ? A.fp : A.fd);
        if (A.yaw != null || !A.at) { const p = f1v(A.eye), [yw, pt] = f1KeyYP(A); yaw.position.set(p[0], p[1], p[2]); yaw.rotation.y = yw; pitch.rotation.x = pt; camera.rotation.z = A.roll || 0; }
        else f1Aim(f1v(A.eye), f1v(A.at), A.roll || 0);
        f1Hold(A, null, 1, nar);
        F1.shot = A.name || ''; return;
      }
      if (A.flow && B.flow && A.at && B.at && A.yaw == null && B.yaw == null) {
        const P0 = !A.cut && K[i - 1] && K[i - 1].flow ? f1Shape(K[i - 1], nar) : null, P3 = K[i + 2] && K[i + 2].flow && !K[i + 2].cut ? f1Shape(K[i + 2], nar) : null;
        const val = (X) => { const e = f1v(X.eye), a = f1v(X.at); return [e[0], e[1], e[2], a[0], a[1], a[2], nar ? X.fp : X.fd, X.roll || 0]; };
        const vA = val(A), vB = val(B), dt = Math.max(1e-3, B.t - A.t), n = vA.length;
        const m0 = new Array(n).fill(0), m1 = new Array(n).fill(0);
        if (P0 && !A.stop) { const v0 = val(P0), d = Math.max(1e-3, B.t - P0.t); for (let j = 0; j < n; j++) m0[j] = (vB[j] - v0[j]) / d; }
        if (P3 && !B.stop) { const v3 = val(P3), d = Math.max(1e-3, P3.t - A.t); for (let j = 0; j < n; j++) m1[j] = (v3[j] - vA[j]) / d; }
        const sx = c01((t - A.t) / dt), s2 = sx * sx, s3 = s2 * sx, h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + sx, h01 = 3 * s2 - 2 * s3, h11 = s3 - s2;
        const v = vA.map((a, j) => h00 * a + h10 * dt * m0[j] + h01 * vB[j] + h11 * dt * m1[j]);
        f1Lens(v[6]); f1Aim([v[0], v[1], v[2]], [v[3], v[4], v[5]], v[7]);
        f1Hold(A, B, smo(sx), nar);
        F1.shot = (A.name || '') + '>' + (B.name || ''); return;
      }
      const x0 = c01((t - A.t) / Math.max(1e-3, B.t - A.t)), u = B.ease === 'in' ? x0 * x0 : B.ease === 'lin' ? x0 : B.ease === 'turn' ? x0 * x0 * x0 * (10 - 15 * x0 + 6 * x0 * x0) : B.ease === 'drop' ? (x0 < 0.82 ? x0 * x0 / 0.82 : 1 - (1 - x0) * (1 - x0) / 0.18) : smo(x0);
      f1Lens(lp(nar ? A.fp : A.fd, nar ? B.fp : B.fd, u));
      const pe = lp3(f1v(A.eye), f1v(B.eye), u);
      if (A.yaw != null || B.yaw != null || !A.at || !B.at) { const [ya, pa] = f1KeyYP(A), [yb, pb] = f1KeyYP(B);
        yaw.position.set(pe[0], pe[1], pe[2]); yaw.rotation.y = ya + angTo(ya, yb) * u; pitch.rotation.x = lp(pa, pb, u); camera.rotation.z = lp(A.roll || 0, B.roll || 0, u); }
      else f1Aim(pe, lp3(f1v(A.at), f1v(B.at), u), lp(A.roll || 0, B.roll || 0, u));
      f1Hold(A, B, u, nar);
      F1.shot = (A.name || '') + '>' + (B.name || '');
    }
    /* the view a phase begins in (the snapshot the engine restores at a film's end), as a key */
    const f1SnapKey = (t, name = 'play') => { const s = F1.s; return s && s.yawPos ? { t, name, eye: [s.yawPos.x, s.yawPos.y, s.yawPos.z], yaw: s.yawRot, pitch: s.pitchX, fp: PLAYFOV1, fd: PLAYFOV1 } : null; };
    const f1Run = (t, t0, t1, a, b) => lp(a, b, smo(c01((t - t0) / Math.max(1e-3, t1 - t0))));
    const f1Ping = (t, from, len, secs) => from + len * (0.5 - 0.5 * Math.cos(Math.PI * 2 * t / secs));
    /* a smooth bump: 0 before t0, up to 1 over `a`, held, down to 0 over `b` before t1 */
    const f1Env = (t, t0, t1, a = 0.4, b = 0.4) => smo(c01((t - t0) / Math.max(1e-3, a))) * (1 - smo(c01((t - t1 + b) / Math.max(1e-3, b))));
    /* WHERE A PERSON'S HEAD IS, FOR A SHOT OR A LOOK: where the film stands him (his group) at the height named, never his
       LIVING head (v25.5: a shot whose aim rides a talking head sways with his take) */
    function f1Head(P, fb, h) { if (P && P.ready && P.group.visible) { const g = P.group.position; return [g.x, h != null ? g.y + h : (fb ? fb[1] : 1.55), g.z]; } return fb; }
    const f1Show = (P, on) => { if (!P) return; P.hidden = !on; if (P.ready) P.group.visible = on; };
    const f1Bone = (P, nm) => { if (!P || !P.bone) return null; const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };

    const FP = FILMPLACE;
    const key0 = (t, name, P, o = {}) => Object.assign({ t, name, eye: P.eye, at: P.at, fp: 62, fd: 52, cut: true }, o);
    const keyAt = (t, name, eye, at, o = {}) => Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);
    /* the people by a film's clock: each where the shot puts them, in their rest take at the film's moment (their talk while
       their line plays) */
    function standF(P, x, z, ry, t, take) {
      if (!P) return;
      seatLiftOff(P);
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const T = take || (P.rest && P.rest.take) || 'Idle_3';
      if (P.acts && P.acts[T]) pose(P, T, t, true);
    }
    function hideF(P) { if (P) { P.hidden = true; P.group.visible = false; } }
    /* his hands are never drawn in a film (every shot is his eyes, and no hand of his is shown: R17): the hands' own scene
       hidden on every frame of a film (the engine shows it again after one) */
    function noHands() { const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = false; }
    /* (R24: `post`, laid on the lens AFTER the track has written it (the door's shake, a function of the clock like everything
       else: the track writes the lens whole each frame, so nothing is left behind); `onEnd`, what the film gives back as it
       ends) */
    function stubFilm(name, keys, looks, onFrame, post, onEnd) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; noHands(); },
        frame(t) {
          noHands();
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          /* (R46: a look may be a function of the film's clock: a light flickering, frame by frame, as a pure function of t) */
          f1Look(typeof lk === 'function' ? lk(t) : lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          if (post) post(t);
          f1Levels();
        },
        /* (what a film pressed or lifted is given back as it ends: the pressure, the curtains) */
        end() { F1.film = ''; if (kit && kit.press) kit.press(0); for (const n of Object.keys(WORLD.ROOMS)) WORLD.curtainsAt(n, 0); chatOff();
                card508.visible = false; if (onEnd) onEnd(); }
      };
    }

    /* ================================================================ THE OPENING, "TWO STARS" (the plan's 5, beat 1; its clock
       OP53 is z_tail.js's): black, his voice; the street at night from the minimart's door across the road, a slow push toward
       the hotel; the spirit house at its own height; through the glass, the lobby, Pim over her ledger; the lift's numbers
       counting up to 3; his room, 304, his bag open on the bed; the window, the town and the far chedi; play begins in his
       room, in its light */
    function picOpen(T) {
      const X = LOB.x, Z = LOB.z;
      const keys = [
        /* (R10: "The opening cutscene needs to be improved in many ways": the street now real (its buildings photographs),
           the opening shows it: a slow crane from above the road up the street, the rows of shophouses, the hotel's lit sign
           on its face, the minimart's glow, the pickup at the far kerb; down and along to the hotel's door, its name over it,
           the spirit house at its corner; his first line over it. A phone's frame holds the hotel's door and sign) */
        keyAt(0, 'street', [X - 16.0, 5.6, Z + 9.6], [X + 1.0, 7.2, Z + 2.6], { cut: true, fp: 66, fd: 50, atP: [X + 2.0, 6.0, Z + 2.6] }),
        keyAt(3.0, 'street', [X - 11.0, 4.2, Z + 9.9], [X + 1.2, 5.4, Z + 2.6], { fp: 64, fd: 50, atP: [X + 1.8, 4.8, Z + 2.6] }),
        keyAt(T.spirit - 0.01, 'street', [X - 3.6, 2.15, Z + 10.4], [X + 0.9, 3.0, Z + 3.0], { fp: 60, fd: 48, atP: [X + 1.6, 2.6, Z + 3.0] }),
        key0(T.spirit, 'spirit', FP.spirit, { fp: 48, fd: 40 }),
        keyAt(T.glass - 0.01, 'spirit', [FP.spirit.eye[0] - 0.2, FP.spirit.eye[1] + 0.05, FP.spirit.eye[2] - 0.5], FP.spirit.at, { fp: 46, fd: 38 }),
        /* (v35.0: a step to the left and nearer: one of the lobby's pillars stood down the middle of this picture, between the lens and the counter she reads at. The lens is past it from the first picture now, and past the tall plant inside the door as well (a leaf of it lay green across the picture's foot), a hand's breadth higher; and as it comes in it goes a little to the left of where it was, so that
           the counter's high ledge does not come between it and her: what is seen is the counter, her at it, and the lift) */
        key0(T.glass, 'glass', { eye: [FP.glass.eye[0] - 1.65, FP.glass.eye[1] + 0.1, FP.glass.eye[2] - 1.2], at: [FP.glass.at[0] - 0.85, FP.glass.at[1], FP.glass.at[2] - 1.2] }, { fp: 56, fd: 46 }),
        keyAt(T.lift - 0.01, 'glass', [FP.glass.eye[0] - 1.8, FP.glass.eye[1] + 0.1, FP.glass.eye[2] - 2.3], [FP.glass.at[0] - 0.75, FP.glass.at[1] + 0.02, FP.glass.at[2] - 1.0], { fp: 49, fd: 42 }),
        key0(T.lift, 'liftUp', FP.liftUp, { fp: 70, fd: 60 }),
        /* (R10) held on the number as it climbs; then, as the doors slide open, a slow push and the eye lowered down the
           corridor its lights are stuttering on in */
        keyAt(T.lift + 2.9, 'liftUp', FP.liftUp.eye, FP.liftUp.at, { fp: 70, fd: 60 }),
        keyAt(T.room - 0.01, 'liftUp', [FL3.x, EYE, FL3.z + CAR.z1 - 0.65], [FL3.x, 1.62, FL3.z + COR.zl - 6.0], { fp: 64, fd: 54 }),
        key0(T.room, 'room', FP.room, { fp: 70, fd: 58 }),
        keyAt(T.window - 0.01, 'room', [FP.room.eye[0] - 0.4, FP.room.eye[1], FP.room.eye[2] - 0.3], FP.room.at, { fp: 68, fd: 56 }),
        key0(T.window, 'window', FP.window, { fp: 60, fd: 50 }),
        keyAt(T.end, 'window', [WORLD_AT.spawn.x + 0.3, EYE, WORLD_AT.spawn.z], [FL3.x + 12, 2.2, WORLD_AT.spawn.z], { fp: 72, fd: 72 })
      ];
      return stubFilm('open', keys, [[0, 'STREET'], [T.glass, 'LOBBY'], [T.lift, 'HALL'], [T.room, 'ROOM']], (t) => {
        /* the people: Pim at her counter (the lobby); nobody else yet */
        if (t < T.lift) standF(cast.pim, STATION.lobby.pim.x, STATION.lobby.pim.z, STATION.lobby.pim.ry, t); else hideF(cast.pim);
        hideF(cast.desmond); hideF(cast.lily);
        /* the lift's numbers counting up to 3 as the car climbs (on u53click's clicks), its arrow gone at the ding; his room's
           door shut; the fan turning */
        WORLD.liftNum(t < T.lift + 0.9 ? '1' : t < T.lift + 1.8 ? '2' : '3', t < T.lift + 2.8 ? 1 : 0);
        /* (R10, "the door abruptly opens instead of a smooth slow open": the doors had jumped open in one frame 0.3 s before
           the cut; now they slide apart over 2.2 s from the ding's echo, eased at both ends) */
        WORLD.liftDoors(3, t < T.lift + 3.0 ? 0 : t < T.room ? smo(c01((t - T.lift - 3.0) / 2.2)) : 1); WORLD.doorOpen(3, 304, 0);
        /* (R10, "dramatic effects when the lift door opens, like flickering lights with sounds": the third floor's corridor
           dark as the doors part, its tubes stuttering on one by one from the far end toward the car on u53tube's buzz,
           steady by the cut; play finds them all on) */
        { const F = WORLD.FLOORS[3];
          if (F && F.tubes) { const order = F.tubes.map((q, i) => [q.z, i]).sort((a, b) => a[0] - b[0]); let on = 0;
            order.forEach(([, i], r) => {
              const t0 = T.lift + 3.35 + 0.17 * r, u2 = t - t0;
              const k = t < T.lift || t >= T.room ? 1 : u2 < 0 ? 0.08 : u2 < 0.75 ? (Math.sin(u2 * 47 + r) > 0.15 ? 1 : 0.1) * (u2 < 0.5 ? 0.85 : 1) : 1;
              WORLD.tubeK(3, i, k); if (k > 0.5) on++; });
            /* (and the light itself failing with them: the car and the corridor down to a quarter while most tubes are out,
               flickering back with them; the look by name, so a seek lands on the same picture) */
            if (t >= T.lift + 3.0 && t < T.room) f1Look(on * 2 >= F.tubes.length ? 'HALL' : 'HALLOUT'); } }
        WORLD.fanAt(t); WORLD.clock('11:32');
      });
    }

    /* ================================================================ THE DOOR (the plan's 5, beat 5; its clock DR53 is
       z_tail.js's): the key turns; the door swings in on a dark room; the curtains lift though the window is shut; then it
       comes out at him: the tubes going out one after another down the corridor toward the lens, the picture shoved back a step
       and pressed in from its edges; his line; the chant through him (its sound: wordless, never captioned); the first blow
       (a sharp breath out, the tubes flickering back); his line; Desmond behind him; the darkness gathering again in the
       doorway; play takes it facing the door */
    /* (R20: "The room keys, can remove the actual key and treat it as a tappable card.") THE KEY CARD in the door's film: a copy
       of the one he carries (c_play.js key53) floats up to 508's reader (WORLD.doorReader: the glass where b_world.js draws it),
       is held to it while the lock reads it (the beep, its lamp green: WORLD.doorLed), and drops away out of the frame; no
       hand (R17). Its clock, the film's: CARD53 in seconds (the sound u53card cued at `cue`: its tap 0.05 s in, its beep at
       0.20, its bolt at 1.22) */
    const card508 = (() => { const g = key53.clone(); g.name = "508's key card (the door's film)"; g.visible = false; world.add(g); return g; })();
    const CARD53 = { in0: 0.1, at: 0.85, cue: 0.85, beep: 1.05, off: 1.3, gone: 1.9 };
    function cardF(t, R, side) {
      const C = CARD53, g = card508;
      if (t < C.in0 || t > C.gone) { g.visible = false; return; }
      /* (its tag's middle 6 cm under its ring: held with its back 4 mm off the glass, its face to the corridor, low enough on
         the glass that the lock's lamp over it shows: build 20's pictures, its ring over the lamp as it went green) */
      const hx = R.x - side * (0.0066 + 0.004), hy = R.y + 0.03, hz = R.z;
      const sx = hx - side * 0.34, sy = hy - 0.40, sz = hz + 0.26;            // (below the frame, toward the lens: as he carried it)
      const ex = hx - side * 0.30, ey = hy - 0.48, ez = hz + 0.32;            // (away, down out of the frame)
      let k, x, y, z, rx, rz;
      if (t < C.at) { k = smo(c01((t - C.in0) / (C.at - C.in0))); x = sx + (hx - sx) * k; y = sy + (hy - sy) * k; z = sz + (hz - sz) * k; rx = 0.55 * (1 - k); rz = 0.28 * (1 - k) + 0.06 * k; }
      else if (t < C.off) { x = hx; y = hy; z = hz; rx = 0; rz = 0.06; }
      else { k = smo(c01((t - C.off) / (C.gone - C.off))); x = hx + (ex - hx) * k; y = hy + (ey - hy) * k; z = hz + (ez - hz) * k; rx = 0.5 * k; rz = 0.06 + 0.2 * k; }
      g.position.set(x, y, z); g.rotation.set(rx, -side * Math.PI / 2, rz, 'YXZ'); g.visible = true;
    }
    /* (R24) THE DOOR'S FILM IN SPIRIT VISION, Chad's words: "When player opens the door, the push back effect needs to be more
       dramatic, spirit vision automatically opens for a split second showing the black and red smoke entity rushing out
       towards the player and pushing him back, before the spirit vision closes, and goes into the gameplay mode. When player
       gets pushed back, it should have sanity damage, screen shake, red vignette effect". His sight held open on the film's
       clock (kit.vision({ r }): out from his eyes in 0.3 s, held, closing over its last 0.25: T.visOn to T.visOff, z_tail.js),
       its own opening and closing heard there; the dark in the doorway; the thing itself coming out of the room, through the
       doorway and at the lens, black and red and widening, reaching him at T.hit and on through him for a quarter of a
       second as he is shoved back. Every part a function of the film's clock: the wave's reach handed to the puffs as the
       clock gives it, never read back from the engine */
    const VISF = 9;   // (metres: as far down the corridor as his sight goes in this moment)
    function visFilmR(t, T) {
      if (!(t >= T.visOn && t < T.visOff)) return 0;
      const a = c01((t - T.visOn) / 0.3), b = 1 - c01((t - (T.visOff - 0.25)) / 0.25);
      return VISF * Math.min(1 - (1 - a) * (1 - a), b);
    }
    function svDoorFilm(t, T, D, eye) {
      const r = visFilmR(t, T);
      if (kit && kit.vision) { if (r > 0) kit.vision({ r, moving: true }); else { const q = kit.vision(); if (q && q.held) kit.vision(null); } }
      if (!SV.g) return false;
      const on = r > 0.01;
      SV.g.visible = on;
      if (!on) return false;
      camera.updateMatrixWorld(); camera.getWorldPosition(_svE);
      const v = { r };
      doorPuffs(D, false, t, v, 1);
      const P0 = { x: D.x + 1.1, z: D.z - 0.15 }, P1 = { x: D.x - 0.1, z: D.z + 0.05 }, P2 = { x: eye[0] + 0.05, z: eye[2] + 0.1 }, P3 = { x: eye[0], z: eye[2] + 1.4 };
      const t0 = T.visOn + 0.05, t1 = T.force + 0.12, t2 = T.hit, t3 = T.hit + 0.28;
      let at = null, k = 0, sw = 1;
      if (t >= t0 && t < t1) { const u = smo(c01((t - t0) / (t1 - t0))); at = { x: P0.x + (P1.x - P0.x) * u, z: P0.z + (P1.z - P0.z) * u }; k = 0.6 + 0.4 * u; }
      else if (t >= t1 && t < t2) { const u = c01((t - t1) / (t2 - t1)), e = u * u; at = { x: P1.x + (P2.x - P1.x) * e, z: P1.z + (P2.z - P1.z) * e }; k = 1; sw = 1 + 0.9 * e; }
      else if (t >= t2 && t < t3) { const u = c01((t - t2) / (t3 - t2)); at = { x: P2.x + (P3.x - P2.x) * u, z: P2.z + (P3.z - P2.z) * u }; k = 1 - u; sw = 1.9; }
      entityAt(at, k, t, v, sw);
      for (const f of SV.breath) f.sp.visible = false;
      return true;
    }
    /* (R24) his breath at the film's blow, gold, his sight shut by then: from the blow's own key toward the doorway */
    function goldFilm(t, T, from, to, k = 0.42) {
      if (!SV.gw) return;
      const B = t - T.blow;
      if (!(B >= 0 && B < 1.25)) { SV.gw.visible = false; return; }
      SV.bo.set(from[0], from[1], from[2]); SV.bd.set(to[0] - from[0], 0, to[2] - from[2]);
      if (SV.bd.lengthSq() < 1e-4) SV.bd.set(0, 0, -1); SV.bd.normalize();
      camera.updateMatrixWorld(); camera.getWorldPosition(_svE);
      SV.gw.visible = true; breathLay(SV.gold, goldPut, B, k);
    }
    function picDoor(T) {
      const D = { x: FL5.x + COR.x1, z: FL5.z + doorZ(3) }, A = STATION.retreat.at;
      const eye0 = [FL5.x - 0.15, EYE, D.z + 1.1], at0 = [D.x + 0.2, 1.25, D.z];
      const eyeBack = [FL5.x - 0.05, EYE - 0.02, D.z + 2.6];
      const RD = WORLD.doorReader(5, 508), sideR = WORLD.FLOORS[5].doors['508'].side;
      const atR = [RD.x, RD.y - 0.02, RD.z];
      const keys = [
        /* (R20) the card to the reader: the lens on the lock, the reader and the card held whole on this screen; easing onto
           the door as the bolt goes and it opens */
        keyAt(0, 'door508', eye0, atR, { cut: true, fp: 58, fd: 50, hold: [[RD.x, RD.y, RD.z, 0.16]] }),
        keyAt(T.open - 0.5, 'door508', eye0, atR, { fp: 58, fd: 50, hold: [[RD.x, RD.y, RD.z, 0.16]] }),
        keyAt(T.open + 0.4, 'door508', eye0, at0, { fp: 62, fd: 52 }),
        keyAt(T.open + 1.4, 'door508', eye0, [D.x + 1.0, 1.2, D.z - 0.1], { fp: 62, fd: 52 }),
        /* (R24: the lens held as it comes out of the doorway at him, following it out; shoved back hard at the moment it hits) */
        keyAt(T.force, 'door508', [eye0[0], eye0[1], eye0[2] + 0.15], [D.x + 1.2, 1.25, D.z - 0.3], { fp: 64, fd: 54 }),
        keyAt(T.hit, 'door508', [eye0[0], eye0[1], eye0[2] + 0.2], [D.x + 0.5, 1.35, D.z - 0.1], { fp: 66, fd: 56 }),
        keyAt(T.hit + 0.45, 'shoved', eyeBack, [D.x + 0.6, 1.4, D.z], { fp: 72, fd: 62 }),
        keyAt(T.chant, 'chanting', [eyeBack[0], eyeBack[1], eyeBack[2] - 0.3], [D.x + 0.5, 1.3, D.z], { fp: 58, fd: 48 }),
        keyAt(T.blow, 'blow', [eyeBack[0], eyeBack[1], eyeBack[2] - 0.6], [D.x + 0.6, 1.25, D.z], { fp: 56, fd: 46 }),
        keyAt(T.end, 'hand', [A.x, EYE, A.z], [A.x - Math.sin(A.ry) * 3, 1.3, A.z - Math.cos(A.ry) * 3], { fp: 72, fd: 72 })
      ];
      const blowEye = [eyeBack[0], eyeBack[1], eyeBack[2] - 0.6], blowAt = [D.x + 0.6, 1.25, D.z];
      /* (R24: the shake as it hits him, on the lens after its track: a roll and a tip, dying over 0.9 s) */
      const post = (t) => { const [r, p] = shakeOf(t - T.hit, 0.075, 0.9); if (r || p) { camera.rotation.z += r; pitch.rotation.x += p; } };
      const onEnd = () => { EDGE.film = false; edgeK(0); if (SV.g) SV.g.visible = false; if (SV.gw) SV.gw.visible = false;
                            if (kit && kit.vision) { const q = kit.vision(); if (q && q.held) kit.vision(null); } };
      return stubFilm('door', keys, [[0, 'HALL']], (t) => {
        standF(cast.desmond, FL5.x - 0.5, D.z + 3.4, Math.PI - 0.2, t); hideF(cast.pim); hideF(cast.lily);
        /* (R24) his sight forced open on it as it comes out at him; the red edge as it hits; his breath gold at the blow */
        svDoorFilm(t, T, D, [eye0[0], eye0[1], eye0[2] + 0.2]);
        EDGE.film = true; edgeK(edgeOf(t - (T.hit + 0.04), 0.95));
        goldFilm(t, T, blowEye, blowAt);
        if (t >= T.zv53e1) back.firstSaid = true;                  // (his line on first seeing it: said here, not again in play)
        cardF(t, RD, sideR); WORLD.doorLed(5, 508, t >= CARD53.beep && t < T.open + 2.6);
        WORLD.doorOpen(5, 508, smo(c01((t - T.open) / 1.4)));
        /* the curtains lifting, then blown out with the force; still again after the blow, lifting once more at the end */
        const cur = c01((t - T.open - 0.6) / 2.0) * 0.4 + c01((t - T.force) / 0.6) * 0.6 - c01((t - T.blow) / 0.8) * 0.6 + c01((t - T.gather) / 1.5) * 0.4;
        WORLD.curtainsAt('r508', Math.max(0, cur), t);
        /* the tubes going out toward the lens in a wave from the door, back on (flickering) after the blow */
        const F = WORLD.FLOORS[5];
        if (F) for (let i = 0; i < F.tubes.length; i++) { const tz = F.tubes[i].z, reach = D.z + (t - T.force) * 7;
          let k = 1; if (t >= T.force && tz < reach + 0.5) k = 0.06;
          if (t >= T.blow) { const u = (t - T.blow) * 3 - Math.abs(tz - D.z) * 0.12; k = u < 0 ? 0.06 : u < 1 ? (Math.sin(u * 40) > 0 ? 1 : 0.2) : 1; }
          if (t >= T.gather) k = Math.min(k, 0.4 + 0.6 * (1 - c01((t - T.gather) / 1.2)) * (tz < D.z + 3 ? 0.3 : 1));
          WORLD.tubeK(5, i, k); }
        /* the pressure in from the picture's edges (the eighty-first seam, asked by the film), easing after the blow */
        /* (R24: pressed in the moment it hits him) */
        if (kit && kit.press) kit.press(c01((t - (T.hit - 0.05)) / 0.25) * (1 - 0.7 * c01((t - T.blow) / 0.6)) * (t < T.end - 0.4 ? 0.7 : 0.3), { cine: true });
        WORLD.liftDoors(5, 0); WORLD.liftNum('G');
      }, post, onEnd);
    }

    /* ================================================================ THE LIFT (the plan's 5, beat 7; its clock LF53 is
       z_tail.js's): the doors close; the roar cut dead; his line; Desmond's question and his answer; the numbers counting
       down 4, 3, 2, 1, G; the doors open on the lobby (the same car, a world away: cut while they are shut); Pim at her
       counter looking up */
    /* A FACE STOOD WHERE A FILM STANDS IT (v35.0; docs/research/V34.0-LENS.md): the aim that puts `eyes` (a place in the world) `u` of the half-width across and `v` of the half-height up, for the lens a shot has on a phone and on a desktop ([phone, desktop] each) */
    const faceStand = (eye, eyes, f, u, v) => () => { const n = isNarrow() ? 0 : 1, th = Math.tan(f[n] * Math.PI / 360), dx = eyes[0] - eye[0], dz = eyes[2] - eye[2], ya = Math.atan2(-dx, -dz) + Math.atan(u[n] * th * camera.aspect), pt = Math.atan2(eyes[1] - eye[1], Math.hypot(dx, dz)) - Math.atan(v[n] * th);
      return [eye[0] - Math.sin(ya) * Math.cos(pt), eye[1] + Math.sin(pt), eye[2] - Math.cos(ya) * Math.cos(pt)]; };
    /* THE CAR'S SHUT DOORS GIVE BACK WHO STANDS BEFORE THEM (v35.0, R240 to R242). The ride down was 13.6 s of a bare steel door while Desmond, beside him, was heard and never seen. The doors are brushed steel, and brushed steel is a poor mirror: what stands before it is there, drawn
       out sideways across the grain, a shape with no face. So once they have shut, Desmond stands in them, faint, as he talks (Master Zavier does not: he is never seen, v24.56). A true reflection: the car drawn once more from behind the doors' own plane into a small picture (three's own
       mirror's way: its Reflector; the café's phone does the same), read through a soft sideways blur; drawn only while this film shows the doors, given back with the chapter */
    const STEEL = { z: FL5.z + COR.zl + COR.wall / 2 + 0.019, k: 0, busy: false, mesh: null, cam: null, rt: null };
    const _stE = new THREE.Vector3(), _stF = new THREE.Vector3(), _stU = new THREE.Vector3(), _stC = new THREE.Vector4(), _stQ = new THREE.Vector4(), _stN = new THREE.Plane(), _stB = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    { const rt = STEEL.rt = new THREE.WebGLRenderTarget(384, 384, { type: THREE.HalfFloatType, depthBuffer: true, stencilBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }); rt.texture.colorSpace = THREE.LinearSRGBColorSpace; madeTex.push(rt);
      STEEL.cam = new THREE.PerspectiveCamera(60, 1, 0.05, 14);
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: true, uniforms: { tR: { value: rt.texture }, uM: { value: new THREE.Matrix4() }, uK: { value: 0 }, uS: { value: 0.03 }, uX: { value: FL5.x } },
        vertexShader: 'uniform mat4 uM; varying vec4 vR; varying vec2 vP;\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vR = uM * w; vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: ['uniform sampler2D tR; uniform float uK, uS, uX; varying vec4 vR; varying vec2 vP;',
          'void main() {',
          '  vec2 u = vR.xy / vR.w; vec3 c = vec3(0.0); float n = 0.0;',
          '  for (int i = -7; i <= 7; i++) { float a = float(i) / 7.0, g = exp(-2.4 * a * a); c += g * textureLod(tR, u + vec2(a * uS, 0.0), 1.7).rgb; n += g; }',
          '  c /= n;',
          '#ifdef TONE_MAPPING',
          '  c = toneMapping(c);',
          '#endif',
          '  float x = abs(vP.x - uX), s = fract(sin(floor(vP.x * 620.0) * 12.9898) * 43758.5453);',
          '  gl_FragColor = vec4(c * (0.90 + 0.20 * s), uK * smoothstep(0.448, 0.430, x) * smoothstep(0.002, 0.010, x) * smoothstep(0.05, 0.5, vP.y));',
          '  #include <colorspace_fragment>',
          '}'].join('\n') });
      mats.push(m); const q = STEEL.mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.08), m); q.position.set(FL5.x, 1.045, STEEL.z); q.frustumCulled = false; q.visible = false; q.renderOrder = 2; world.add(q);
      q.onBeforeRender = (r, sc, cam) => {
        if (!(STEEL.k > 0) || STEEL.busy || cam === STEEL.cam || !cam.isPerspectiveCamera) return;
        cam.getWorldPosition(_stE); if (_stE.z <= STEEL.z + 0.05) return; STEEL.busy = true;
        const V = STEEL.cam, prevT = r.getRenderTarget(), ar = r.info.autoReset, su = r.shadowMap.autoUpdate, sn = r.shadowMap.needsUpdate, mwa = sc.matrixWorldAutoUpdate, two = 2 * STEEL.z, D = cast.desmond && cast.desmond.group && cast.desmond.group.userData.__sc;
        cam.getWorldDirection(_stF); _stU.set(0, 1, 0).transformDirection(cam.matrixWorld);
        V.position.set(_stE.x, _stE.y, two - _stE.z); V.up.set(_stU.x, _stU.y, -_stU.z); V.lookAt(_stE.x + _stF.x, _stE.y + _stF.y, two - _stE.z - _stF.z); V.projectionMatrix.copy(cam.projectionMatrix); V.updateMatrixWorld(true);
        m.uniforms.uM.value.copy(_stB).multiply(V.projectionMatrix).multiply(V.matrixWorldInverse); m.uniforms.uK.value = STEEL.k; m.uniforms.uS.value = 0.055 / (3.9 * Math.tan(cam.fov * Math.PI / 360) * cam.aspect);
        /* (nothing behind the doors is in it: the near plane laid along the doors, as three's Reflector lays it) */
        _stN.normal.set(0, 0, 1); _stN.constant = -(STEEL.z + 0.03); _stN.applyMatrix4(V.matrixWorldInverse); _stC.set(_stN.normal.x, _stN.normal.y, _stN.normal.z, _stN.constant);
        const e = V.projectionMatrix.elements; _stQ.set((Math.sign(_stC.x) + e[8]) / e[0], (Math.sign(_stC.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); _stC.multiplyScalar(2 / _stC.dot(_stQ)); e[2] = _stC.x; e[6] = _stC.y; e[10] = _stC.z + 1; e[14] = _stC.w;
        try {
          if (D && D.out && D.meshes && D.masks) D.meshes.forEach((w, i) => { w.layers.mask = D.masks[i]; });      // (he stands beside the lens, out of its picture, where the engine draws nobody: he is in this one)
          q.visible = false; r.info.autoReset = false; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false; sc.matrixWorldAutoUpdate = false;
          r.setRenderTarget(STEEL.rt); r.clear(); r.render(sc, V);
        } catch (x) { console.warn('e5c3: the car\'s doors', x); }
        finally { r.setRenderTarget(prevT); q.visible = true; r.info.autoReset = ar; r.shadowMap.autoUpdate = su; r.shadowMap.needsUpdate = sn; sc.matrixWorldAutoUpdate = mwa; if (D && D.out && D.meshes) D.meshes.forEach((w) => { w.layers.mask = 0; }); STEEL.busy = false; }
      }; }
    function steelAt(k) { STEEL.k = k; if (STEEL.mesh) STEEL.mesh.visible = k > 0.002; }

    function picLift(T) {
      /* (v35.0: Desmond is seen. While he is quiet the lens lifts from the shutting doors to the floor's number over them, his shape in the steel under it; on his own line, "Brother... what was that?", it is on his face, turned to him, and stays there through the answer, which lands on him; then he
         has turned back to the doors and the number falls, floor by floor, over the two of them) */
      const FACE = T.ds53l1 - 0.13, DZ = FL5.z + CAR.z0, EB = [FL5.x - 0.345, 1.56, DZ + 1.44], DB = { x: FL5.x + 0.36, z: DZ + 0.62 }, RB = faceTo(DB.x, DB.z, EB[0], EB[2]), HB = headAt('desmond', DB.x, DB.z, 0.01, 0.15, RB), EB2 = [EB[0] + 0.01, 1.55, EB[2] - 0.07];
      const EC = [FL5.x - 0.32, 1.60, DZ + 1.46];
      const keys = [
        /* (the doors closing on the corridor, Desmond beside him kept out of it: aimed toward him, a desktop's wide frame cut his
           head in half at its edge; then the ride down on his face, aimed at his head where his rest take holds it (0.06 m
           off his mark, 1.51 high): aimed at his mark, a phone's frame cut it at the edge: build 9's measure of heads) */
        key0(0, 'car5', { eye: FP.car5.eye, at: [FP.car5.at[0] - 0.35, FP.car5.at[1], FP.car5.at[2]] }, { fp: 66, fd: 56 }),
        keyAt(1.2, 'car5', [FP.car5.eye[0] + 0.01, FP.car5.eye[1], FP.car5.eye[2] + 0.01], [FP.car5.at[0] - 0.34, 1.51, FP.car5.at[2]], { fp: 66, fd: 56 }),
        keyAt(FACE - 0.01, 'car5', [FP.car5.eye[0] + 0.03, FP.car5.eye[1], FP.car5.eye[2] + 0.03], [FL5.x - 0.117, 1.818, DZ - 0.03], { fp: 65, fd: 55, atP: [FL5.x + 0.047, 1.79, DZ - 0.01] }),
        /* (R17: from the chest up, no hand) */
        keyAt(FACE, 'carFace', EB, faceStand(EB, HB, [49, 36], [0.06, 0.17], [0.20, 0.24]), { cut: true, fp: 49, fd: 36 }),
        keyAt(T.down - 0.01, 'carFace', EB2, faceStand(EB2, HB, [48, 34], [0.05, 0.15], [0.20, 0.23]), { fp: 48, fd: 34 }),
        /* (the ride down begins as it always has, over his shoulder on the lit buttons; then, from behind it, the number falling over the doors and his shape in them) */
        keyAt(T.down, 'carBtn', [FP.car5.eye[0] - 0.07, FP.car5.eye[1], FP.car5.eye[2]], [FL5.x + 0.41, 1.49, DZ + 0.73], { cut: true, fp: 66, fd: 52, hold: [[FL5.x + 0.41, 1.51, DZ + 0.73, 0.13]] }),
        keyAt(T.down + 1.34, 'carBtn', [FP.car5.eye[0] - 0.05, FP.car5.eye[1], FP.car5.eye[2]], [FL5.x + 0.41, 1.49, DZ + 0.73], { fp: 65, fd: 51, hold: [[FL5.x + 0.41, 1.51, DZ + 0.73, 0.13]] }),
        /* (from behind his shoulder: the number counting down over the doors, his shape in them; a phone's narrow frame holds the number and the shape) */
        keyAt(T.down + 1.35, 'carDown', EC, [FL5.x + 0.201, 1.767, DZ + 0.392], { cut: true, fp: 66, fd: 56, atP: [FL5.x - 0.032, 1.746, DZ + 0.304] }),
        keyAt(T.lobby - 0.01, 'carDown', [EC[0] + 0.03, EC[1], EC[2] - 0.05], [FL5.x + 0.19, 1.80, DZ + 0.392], { fp: 65, fd: 55, atP: [FL5.x - 0.03, 1.77, DZ + 0.304] }),
        key0(T.lobby, 'carL', FP.carL, { fp: 66, fd: 56 }),
        keyAt(T.end, 'carL', [STATION.lift.at.x, EYE, STATION.lift.at.z], [LOB.x - 1.2, 1.35, LOB.z - 4.0], { fp: 72, fd: 72 })
      ];
      return stubFilm('lift', keys, [[0, 'HALL'], [T.lobby, 'LOBBY']], (t) => {
        if (t >= FACE && t < T.down) { talkF(cast.desmond, DB.x, DB.z, RB, t, T, ['ds53l1'], { talk: null }); hideF(cast.pim); WORLD.liftDoors(5, 0); }
        /* (v35.0: 7 cm nearer the car's middle, where he stands in it on the ride up: his elbow was 6 cm through its wall as he breathed; until his face is shown, beside the lens and clear of its picture) */
        else if (t < T.lobby) { standF(cast.desmond, FL5.x + 0.35, FL5.z + CAR.z0 + (t < FACE ? 0.87 : 0.65), Math.PI, t); hideF(cast.pim); WORLD.liftDoors(5, 1 - smo(c01(t / 1.2))); }
        else { standF(cast.desmond, STATION.lift.desmond.x, STATION.lift.desmond.z, STATION.lift.desmond.ry, t);
               standF(cast.pim, STATION.lift.pim.x, STATION.lift.pim.z, STATION.lift.pim.ry, t);
               WORLD.liftDoors('L', smo(c01((t - T.lobby - 0.6) / 1.2))); }
        hideF(cast.lily); steelAt(t < T.lobby ? 0.46 * smo(c01((t - 1.15) / 0.9)) : 0);
        const u = c01((t - T.down) / Math.max(0.5, T.lobby - T.down));
        WORLD.liftNum(t < T.down ? '5' : u < 0.2 ? '4' : u < 0.4 ? '3' : u < 0.6 ? '2' : u < 0.8 ? '1' : 'G', t < T.lobby ? -1 : 0);
        WORLD.tubesAll(5, 1); WORLD.fanAt(t); WORLD.clock('11:58');
      }, null, () => steelAt(0));
    }

    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 8; their clocks
       are y_endings.js's), DIRECTED (v21.30: "a scene with words and no direction is not finished"): every shot his eyes,
       going on the word to whoever speaks and staying with the one he answers; each named point HELD on this screen (a
       phone's narrow frame and a desk's wide one alike: f1Track's hold); the people in their talk take through their own
       lines (from each line's start, eased in and out) and their rest take between; a change in the world made on a cut
       (v24.12). Where the plan has a hand do a thing (Pim's key, her wai at the spirit house, Lily's bag and bowl), the shot
       is on her face or behind her, never on the hand (R17). */
    /* (their heads' middles as they stand in their rest take, MEASURED (R7, tools/probes/e5c3ends.mjs: the head bones in the
       films, a head's middle 9 cm over its bone): Desmond's head bone at 1.41, Pim's 1.34, Lily's 1.25. Taken from their
       heights (1.60, 1.47, 1.42) every close shot aimed 4 to 10 cm over the face. And where the rest take holds the head
       off the person's mark, in the person's own frame (x to his left, z ahead): Desmond 8 cm left and 9 cm back, Pim 5.5
       cm right and 3 cm back, Lily 2 cm back; a shot names the facing (headAt's ry) where it is tight enough to need it) */
    const HEAD = { desmond: 1.50, pim: 1.43, lily: 1.34 };
    /* (Desmond's is his REST take's, as he stands in every close single: 2 cm to his right and 9 cm back, its sway 4 cm either
       side; first measured while his talking take was blended in, 8 cm to his left, it put room 214's tight single 10 cm off
       his face: build 7's measure of heads against the frame) */
    const HOFF = { desmond: [-0.02, -0.09], pim: [-0.055, -0.027], lily: [0, -0.02] };
    const headAt = (who, x, z, dy = 0, r = 0.15, ry = null) => {
      let hx = x, hz = z;
      if (ry != null && HOFF[who]) { const [lx, lz] = HOFF[who], c = Math.cos(ry), sn = Math.sin(ry); hx += lx * c + lz * sn; hz += -lx * sn + lz * c; }
      return [hx, HEAD[who] + dy, hz, r];
    };
    /* (faceTo, the turn that faces a +z-facing body at a point, is the copied machinery's) */
    /* a person at (x, z) turned to ry, in their talk take through each of `names` (their lines, read off the film's clock
       T), their rest take otherwise; o.rest a seated rest, o.talk another talk */
    /* the seated rest's still stretch (talkF o.win): Chair_Sit_Idle_M from 9.7 s through its end (10.67) to 1.0 s, there and
       back at a third of the film's rate (tools/probes/takebones.mjs: the head within 2 cm there; between, the body slumps
       forward over the knees, the head down 22 cm and the hands sunk in the thighs) */
    const SITWIN = [9.7, 11.0, 0.35];
    function talkF(P, x, z, ry, t, T, names, o = {}) {
      if (!P) return;
      seatLiftOff(P);
      P.hidden = false; put(P, x, z, ry, o.y || 0); if (P.ready) P.group.visible = true;
      if (!P.ready || !P.acts) return;
      const rest = (o.rest && P.acts[o.rest]) ? o.rest : ((P.rest && P.rest.take) || 'Idle_3'), talk = o.talk === null ? null : (o.talk || P.talkTake);
      if (o.rest && SEAT53.test(o.rest) && P.acts[o.rest]) seatLiftOf(P, o.rest);
      let k = 0, tt = 0;
      for (const n of names || []) { const t0 = T[n]; if (t0 == null) continue; const L = SECS[n] || 2.5;
        if (t >= t0 - 0.3 && t < t0 + L + 0.4) { k = Math.min(c01((t - t0 + 0.3) / 0.3), c01((t0 + L + 0.4 - t) / 0.4)); tt = Math.max(0, t - t0); break; } }
      /* o.win = [a, b, k]: the rest played only between a and b of its take (a past its length wraps to its start), there and
         back at k of the film's rate: a take's own still stretch, never its slump (R7: Chair_Sit_Idle_M sits upright, its
         hands on its thighs, from 9.7 s through its end to 1.0 s, and slumps forward over its knees between) */
      let tr = t;
      if (o.win) { const [a, b, kk] = o.win, L = Math.max(0.05, b - a), u = ((t * (kk || 1)) % (2 * L) + 2 * L) % (2 * L); tr = a + (u < L ? u : 2 * L - u); }
      if (talk && P.acts[talk] && k > 0.001) { const d = P.acts[talk].getClip().duration; pose(P, rest, tr, true, talk, smo(k), d > 0 ? tt % d : tt); }
      else pose(P, rest, tr, true);
      if (o.rest && SEAT53.test(o.rest)) seatLift(P, o.rest);
    }

    /* A SEAT53 PERSON'S HANDS ON THE LEGS, NOT IN THEM (R38 to R40, Chad, 11 Dec 2026: his picture of the two on the lobby
       sofa with their hands circled, sunk in their thighs; "By now you should have fixed this arms clipping issue a
       thousand times already so why dont you have a formula that instantly fix it?"; and his pick: "Fix it but only in
       this chapter , I dont want to have to go back and check every chapter myself"). Meshy's sitting take was made on a
       slimmer body: on Desmond and Lily it holds the hands 6 to 10 cm inside the thighs (R7's measure), and every other
       sitting take tried did the same (MOTIONS.txt). So after the take has posed a seated person, EACH ARM IS RAISED FROM
       THE SHOULDER AND THE ELBOW, the elbow kept in its own bend's plane (a two-bone solve; v25.3: never the shortest arc
       that bends an elbow sideways), just enough that no point of the hand or forearm lies inside the legs (5 mm clear).
       The hand, the wrist and the fingers are exactly as Meshy's take made them: they ride with the forearm. The lift each
       arm needs is read ONCE a person, on the posed skin, at five moments of the sitting take's still stretch (SITWIN), as
       the arm measure reads it (tools/probes/armclip.js: a point behind the nearest thigh skin along that skin's normal);
       laid every frame after the pose and taken off before the next (seatLiftOff), so nothing stacks. This chapter only */
    const SEAT53 = /Sit/;
    /* (8 mm clear; read at eight moments of the still stretch: at five, one of Lily's arms still lay 1.4 cm in a thigh at a
       moment between them, build 27's first measure) */
    const SLIFT = { gap: 0.008, max: 0.16, near: 0.06, at: [9.7, 9.95, 10.2, 10.45, 10.65, 0.05, 0.2, 0.33] };
    const _slf = { a: new THREE.Vector3(), e: new THREE.Vector3(), h: new THREE.Vector3(), t: new THREE.Vector3(), n: new THREE.Vector3(),
                  u: new THREE.Vector3(), v: new THREE.Vector3(), e2: new THREE.Vector3(), d1: new THREE.Vector3(), d2: new THREE.Vector3(),
                  q: new THREE.Quaternion(), pq: new THREE.Quaternion(), bq: new THREE.Quaternion(), p: new THREE.Vector3() };
    function slBone(P, nm) { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; }
    /* the lift each arm needs, read once a person on the posed skin (null where the person has no arms or no skin) */
    function seatLiftOf(P, rest) {
      if (P.slift !== undefined) return P.slift;
      P.slift = null;
      const R = {};
      for (const sd of ['Left', 'Right']) { const up = slBone(P, sd + 'Arm'), fo = slBone(P, sd + 'ForeArm'), hd = slBone(P, sd + 'Hand');
        if (!up || !fo || !hd || fo.parent !== up) return null;
        R[sd] = { up, fo, hd, qUp: new THREE.Quaternion(), qFo: new THREE.Quaternion(), L: 0, Le: 0, on: false }; }
      const skins = (P.lv && P.lv[1]) || []; const m = skins.find(q => q && q.isSkinnedMesh); if (!m || !m.skeleton) return null;
      const g = m.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = m.skeleton.bones, n = pos.count;
      /* each vertex by the bone that carries most of it: the arms' (forearm and hand, each side) and the legs' (both thighs) */
      const ARMV = { Left: [], Right: [] }, HANDV = { Left: [], Right: [] }, UPV = { Left: [], Right: [] }, LEG = [], isLeg = new Uint8Array(n);
      for (let i = 0; i < n; i++) { let best = -1, bw = -1; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; best = si.getComponent(i, k); } }
        const nm = bones[best] ? bones[best].name : '';
        /* (the thighs, and the knees and shins: build 26's measure found the hands in both) */
        if (/(Left|Right)(UpLeg|Leg)$/.test(nm)) { LEG.push(i); isLeg[i] = 1; }
        else if (/LeftForeArm$/.test(nm)) { if (i % 2 === 0) ARMV.Left.push(i); }
        else if (/RightForeArm$/.test(nm)) { if (i % 2 === 0) ARMV.Right.push(i); }
        else if (/LeftHand$/.test(nm)) { if (i % 2 === 0) HANDV.Left.push(i); }
        else if (/RightHand$/.test(nm)) { if (i % 2 === 0) HANDV.Right.push(i); }
        else if (/LeftArm$/.test(nm)) { if (i % 2 === 0) UPV.Left.push(i); }
        else if (/RightArm$/.test(nm)) { if (i % 2 === 0) UPV.Right.push(i); } }
      if (!LEG.length) return null;
      /* the legs' own triangles, for their posed normals */
      const ix = g.index ? g.index.array : null, tri = ix ? ix.length / 3 : n / 3, LT = [];
      for (let t = 0; t < tri; t++) { const a = ix ? ix[t * 3] : t * 3, b = ix ? ix[t * 3 + 1] : t * 3 + 1, c = ix ? ix[t * 3 + 2] : t * 3 + 2; if (isLeg[a] && isLeg[b] && isLeg[c]) LT.push(a, b, c); }
      const at = new Float32Array(n * 3), nrm = new Float32Array(n * 3), p = _slf.p;
      const put3 = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld); at[i * 3] = p.x; at[i * 3 + 1] = p.y; at[i * 3 + 2] = p.z; };
      for (const ts of SLIFT.at) {
        pose(P, rest, ts, true); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
        for (const i of LEG) put3(i);
        for (const i of LEG) { nrm[i * 3] = nrm[i * 3 + 1] = nrm[i * 3 + 2] = 0; }
        for (let k = 0; k < LT.length; k += 3) { const a = LT[k], b = LT[k + 1], c = LT[k + 2];
          const ux = at[b * 3] - at[a * 3], uy = at[b * 3 + 1] - at[a * 3 + 1], uz = at[b * 3 + 2] - at[a * 3 + 2];
          const vx = at[c * 3] - at[a * 3], vy = at[c * 3 + 1] - at[a * 3 + 1], vz = at[c * 3 + 2] - at[a * 3 + 2];
          const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
          for (const j of [a, b, c]) { nrm[j * 3] += nx; nrm[j * 3 + 1] += ny; nrm[j * 3 + 2] += nz; } }
        for (const i of LEG) { const l = Math.hypot(nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]) || 1; nrm[i * 3] /= l; nrm[i * 3 + 1] /= l; nrm[i * 3 + 2] /= l; }
        /* (the legs' points in cells of SLIFT.near, so each arm point asks only the 27 cells round it) */
        const C = SLIFT.near, H = new Map(), ck = (x, y, z) => x + ',' + y + ',' + z;
        for (const j of LEG) { const k = ck(Math.floor(at[j * 3] / C), Math.floor(at[j * 3 + 1] / C), Math.floor(at[j * 3 + 2] / C)); let c = H.get(k); if (!c) H.set(k, c = []); c.push(j); }
        /* how far a point must rise to leave the legs (0 where it is outside them) */
        const sink = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld);
          let best = -1, bd = SLIFT.near * SLIFT.near;
          const cx = Math.floor(p.x / C), cy = Math.floor(p.y / C), cz = Math.floor(p.z / C);
          for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) { const cell = H.get(ck(cx + ox, cy + oy, cz + oz)); if (!cell) continue;
            for (const j of cell) { const dx = p.x - at[j * 3], dy = p.y - at[j * 3 + 1], dz = p.z - at[j * 3 + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < bd) { bd = d2; best = j; } } }
          if (best < 0) return 0;
          const depth = -((p.x - at[best * 3]) * nrm[best * 3] + (p.y - at[best * 3 + 1]) * nrm[best * 3 + 1] + (p.z - at[best * 3 + 2]) * nrm[best * 3 + 2]);
          return depth > 0 ? depth / Math.max(0.5, nrm[best * 3 + 1]) : 0; };
        for (const sd of ['Left', 'Right']) { const r = R[sd];
          /* the hand: lifted by its own deepest point, so it rests ON the leg (build 27's first cut lifted it by the forearm's,
             and the hands hovered over the laps) */
          let Lh = 0; for (const i of HANDV[sd]) Lh = Math.max(Lh, sink(i));
          Lh = Lh > 0.002 ? Lh + SLIFT.gap : 0;
          /* the forearm: each point rises by its share of the hand's lift and the elbow's (its place from the elbow, u); the
             elbow is raised by what the deepest point still lacks */
          r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h); _slf.d1.subVectors(_slf.h, _slf.e); const fl2 = _slf.d1.lengthSq() || 1;
          let Le = 0; for (const i of ARMV[sd]) { const dz = sink(i); if (!(dz > 0)) continue;
            const u = Math.max(0, Math.min(1, _slf.d2.subVectors(p, _slf.e).dot(_slf.d1) / fl2));
            if (u < 0.92) Le = Math.max(Le, (dz + SLIFT.gap - Lh * u) / (1 - u)); }
          r.L = Math.max(r.L, Math.min(SLIFT.max, Lh)); r.Le = Math.max(r.Le, Math.min(SLIFT.max, Le)); } }
      P.slift = { R };
      /* THE LIFT CHECKED ON ITS OWN RESULT (build 27's first measure: with the hand lifted, one of Lily's elbows came to rest
         1.3 cm in her thigh, the solve having moved it): at every moment again, the lift laid, every point of the hand, the
         forearm and the elbow's half of the upper arm read against the legs; what still lies in raises the hand (a hand's
         point) or the elbow (an arm's point, by the share of the elbow's rise it gets), up to four times */
      for (let round = 0; round < 4; round++) { let more = false;
        for (const ts of SLIFT.at) {
          pose(P, rest, ts, true); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
          for (const i of LEG) put3(i);
          for (const i of LEG) { nrm[i * 3] = nrm[i * 3 + 1] = nrm[i * 3 + 2] = 0; }
          for (let k = 0; k < LT.length; k += 3) { const a = LT[k], b = LT[k + 1], c = LT[k + 2];
            const ux = at[b * 3] - at[a * 3], uy = at[b * 3 + 1] - at[a * 3 + 1], uz = at[b * 3 + 2] - at[a * 3 + 2];
            const vx = at[c * 3] - at[a * 3], vy = at[c * 3 + 1] - at[a * 3 + 1], vz = at[c * 3 + 2] - at[a * 3 + 2];
            const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
            for (const j of [a, b, c]) { nrm[j * 3] += nx; nrm[j * 3 + 1] += ny; nrm[j * 3 + 2] += nz; } }
          for (const i of LEG) { const l = Math.hypot(nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]) || 1; nrm[i * 3] /= l; nrm[i * 3 + 1] /= l; nrm[i * 3 + 2] /= l; }
          const C = SLIFT.near, H = new Map(), ck = (x, y, z) => x + ',' + y + ',' + z;
          for (const j of LEG) { const k = ck(Math.floor(at[j * 3] / C), Math.floor(at[j * 3 + 1] / C), Math.floor(at[j * 3 + 2] / C)); let c = H.get(k); if (!c) H.set(k, c = []); c.push(j); }
          const sink2 = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld);
            let best = -1, bd = C * C;
            const cx = Math.floor(p.x / C), cy = Math.floor(p.y / C), cz = Math.floor(p.z / C);
            for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) { const cell = H.get(ck(cx + ox, cy + oy, cz + oz)); if (!cell) continue;
              for (const j of cell) { const dx = p.x - at[j * 3], dy = p.y - at[j * 3 + 1], dz = p.z - at[j * 3 + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < bd) { bd = d2; best = j; } } }
            if (best < 0) return 0;
            const depth = -((p.x - at[best * 3]) * nrm[best * 3] + (p.y - at[best * 3 + 1]) * nrm[best * 3 + 1] + (p.z - at[best * 3 + 2]) * nrm[best * 3 + 2]);
            return depth > 0 ? depth / Math.max(0.5, nrm[best * 3 + 1]) : 0; };
          seatLift(P, rest); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
          for (const sd of ['Left', 'Right']) { const r = R[sd];
            let dh = 0; for (const i of HANDV[sd]) dh = Math.max(dh, sink2(i));
            r.up.getWorldPosition(_slf.a); r.fo.getWorldPosition(_slf.e); _slf.d1.subVectors(_slf.e, _slf.a); const ul2 = _slf.d1.lengthSq() || 1;
            let de = 0;
            for (const i of ARMV[sd]) { const dz = sink2(i); if (dz > 0.002) de = Math.max(de, dz / 0.7); }
            for (const i of UPV[sd]) { const dz = sink2(i); if (!(dz > 0.002)) continue; const w = _slf.d2.subVectors(p, _slf.a).dot(_slf.d1) / ul2; if (w > 0.45) de = Math.max(de, dz / Math.max(0.45, Math.min(1, w))); }
            if (dh > 0.002) { r.L = Math.min(SLIFT.max, r.L + dh + 0.002); more = true; }
            if (de > 0) { r.Le = Math.min(SLIFT.max, r.Le + de + 0.002); more = true; } }
          seatLiftOff(P); }
        if (!more) break; }
      return P.slift;
    }
    /* turn a bone by a rotation given in the world (its parent's frame read from the scene) */
    function slTurn(b, q) { b.parent.getWorldQuaternion(_slf.pq); b.getWorldQuaternion(_slf.bq); _slf.bq.premultiply(q); b.quaternion.copy(_slf.pq.invert().multiply(_slf.bq)); b.updateWorldMatrix(false, true); }
    function seatLift(P, rest) {
      const S = seatLiftOf(P, rest); if (!S) return;
      for (const sd in S.R) { const r = S.R[sd]; if (!(r.L > 0) && !(r.Le > 0)) continue;
        r.up.updateWorldMatrix(true, true);
        r.up.getWorldPosition(_slf.a); r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h);
        const A = _slf.e.distanceTo(_slf.a), B = _slf.h.distanceTo(_slf.e);
        _slf.t.copy(_slf.h); _slf.t.y += r.L;
        _slf.d1.subVectors(_slf.e, _slf.a);
        let d = _slf.t.distanceTo(_slf.a); d = Math.min(d, (A + B) * 0.999); d = Math.max(d, Math.abs(A - B) * 1.001);
        _slf.u.subVectors(_slf.t, _slf.a).normalize();
        const cA = (A * A + d * d - B * B) / (2 * A * d), sA = Math.sqrt(Math.max(0, 1 - cA * cA));
        /* (the elbow toward where it stood, raised by its own lift: of the circle the two lengths allow, the point nearest it) */
        _slf.n.copy(_slf.e); _slf.n.y += r.Le; _slf.v.subVectors(_slf.n, _slf.a); _slf.v.addScaledVector(_slf.u, -_slf.v.dot(_slf.u));
        if (_slf.v.lengthSq() < 1e-10) continue; _slf.v.normalize();
        _slf.e2.copy(_slf.a).addScaledVector(_slf.u, A * cA).addScaledVector(_slf.v, A * sA);
        r.qUp.copy(r.up.quaternion); r.qFo.copy(r.fo.quaternion); r.on = true;
        _slf.q.setFromUnitVectors(_slf.d1.normalize(), _slf.d2.subVectors(_slf.e2, _slf.a).normalize()); slTurn(r.up, _slf.q);
        r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h);
        _slf.q.setFromUnitVectors(_slf.d1.subVectors(_slf.h, _slf.e).normalize(), _slf.d2.subVectors(_slf.t, _slf.e).normalize()); slTurn(r.fo, _slf.q); }
    }
    /* (taken off before the next pose, so a take's own values are what the mixer reads, and nothing stacks) */
    function seatLiftOff(P) {
      const S = P && P.slift; if (!S) return;
      for (const sd in S.R) { const r = S.R[sd]; if (!r.on) continue; r.fo.quaternion.copy(r.qFo); r.up.quaternion.copy(r.qUp); r.on = false; }
      if (P.group) P.group.updateWorldMatrix(true, true);
    }

    /* ================================================================ HIS PHONE AND THE GROUP'S CHAT (endings B and D; R17: no
       hand of his drawn: it floats where a hand would hold it, or lies on the breakfast table). Made in code (R13: a thing
       simple enough): a black glass slab with rounded corners and a satin edge, its screen a canvas drawn again only when
       what it shows changes. The words on it are the chat's own, drawn into a picture (v14.5); no emoji (a canvas draws one
       in the device's own font, and a box where there is none) */
    const C3PH = { g: null, cv: null, x: null, tx: null, key: '' };
    function chatPhone() {
      if (C3PH.g) return C3PH;
      const g = new THREE.Group(); g.name = 'his phone (the endings)';
      const W = 0.0715, H = 0.152, R = 0.0095, sh = new THREE.Shape();
      sh.moveTo(-W / 2 + R, -H / 2); sh.lineTo(W / 2 - R, -H / 2); sh.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + R); sh.lineTo(W / 2, H / 2 - R);
      sh.quadraticCurveTo(W / 2, H / 2, W / 2 - R, H / 2); sh.lineTo(-W / 2 + R, H / 2); sh.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - R);
      sh.lineTo(-W / 2, -H / 2 + R); sh.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + R, -H / 2);
      const bg = new THREE.ExtrudeGeometry(sh, { depth: 0.0058, bevelEnabled: true, bevelThickness: 0.0011, bevelSize: 0.0011, bevelSegments: 3, curveSegments: 8 });
      bg.translate(0, 0, -0.0029); owned.push(bg);
      g.add(new THREE.Mesh(bg, M({ color: 0x15171b, metalness: 0.55, roughness: 0.32 })));
      C3PH.cv = document.createElement('canvas'); C3PH.cv.width = 288; C3PH.cv.height = 612; C3PH.x = C3PH.cv.getContext('2d');
      C3PH.tx = new THREE.CanvasTexture(C3PH.cv); C3PH.tx.colorSpace = THREE.SRGBColorSpace; madeTex.push(C3PH.tx);
      const sm = new THREE.MeshBasicMaterial({ map: C3PH.tx, toneMapped: false }); mats.push(sm);
      const sg = new THREE.PlaneGeometry(W - 0.004, H - 0.004); owned.push(sg);
      const scr = new THREE.Mesh(sg, sm); scr.position.z = 0.0043; g.add(scr);
      g.visible = false; world.add(g); C3PH.g = g;
      return C3PH;
    }
    function c3Round(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.lineTo(a + w - r, b); x.quadraticCurveTo(a + w, b, a + w, b + r); x.lineTo(a + w, b + h - r);
      x.quadraticCurveTo(a + w, b + h, a + w - r, b + h); x.lineTo(a + r, b + h); x.quadraticCurveTo(a, b + h, a, b + h - r); x.lineTo(a, b + r); x.quadraticCurveTo(a, b, a + r, b); x.closePath(); }
    function c3Wrap(x, text, maxW) { const out = []; let cur = ''; for (const wd of String(text).split(' ')) { const tt = cur ? cur + ' ' + wd : wd; if (x.measureText(tt).width > maxW && cur) { out.push(cur); cur = wd; } else cur = tt; } if (cur) out.push(cur); return out; }
    const C3WHO = { 'Auntie Lily': '#e7a3c0', 'Uncle Benny': '#9fd0f0', 'Mei Ling': '#f0c674', 'Jason': '#b5e0a0', 'Auntie Rose': '#f0a070', 'Desmond': '#c0b0f0' };
    /* the group's chat: `msgs` the messages shown, oldest first ({ who, text } from the group; { mine, text } his; { who,
       voice: secs, play: 0..1 } a voice note, `play` how far it has played); `typing` the words in his box as he types them */
    function chatDraw(msgs, o = {}) {
      const P = chatPhone(), key = JSON.stringify([msgs, o.typing || '', o.clock || '']);
      if (key === P.key) return; P.key = key;
      const x = P.x, w = 288, h = 612;
      x.fillStyle = '#0c1117'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#151d27'; x.fillRect(0, 0, w, 86);
      x.textAlign = 'center'; x.fillStyle = '#8a98ab'; x.font = '500 15px sans-serif'; x.fillText(o.clock || '00:08', w / 2, 20);
      x.fillStyle = '#e8eef6'; x.font = '600 20px sans-serif'; x.fillText('Temple Trip Group', w / 2, 52);
      x.fillStyle = '#8a98ab'; x.font = '14px sans-serif'; x.fillText('18 members', w / 2, 72);
      /* his box at the foot, and the words he is typing in it */
      x.fillStyle = '#151d27'; x.fillRect(0, h - 64, w, 64);
      x.fillStyle = '#222c38'; c3Round(x, 12, h - 52, w - 70, 40, 20); x.fill();
      x.textAlign = 'left'; x.font = '16px sans-serif'; x.fillStyle = o.typing ? '#e8eef6' : '#6c7a8c';
      const ty = o.typing ? c3Wrap(x, o.typing, w - 100) : ['Message'];
      x.fillText(ty[ty.length - 1] + (o.typing ? '|' : ''), 26, h - 26);
      x.fillStyle = '#2f8f5e'; x.beginPath(); x.arc(w - 30, h - 32, 18, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#e8eef6'; x.beginPath(); x.moveTo(w - 37, h - 40); x.lineTo(w - 21, h - 32); x.lineTo(w - 37, h - 24); x.closePath(); x.fill();
      /* the messages, the newest at the foot, as many as fit */
      const items = [];
      for (const m of msgs) {
        x.font = '16px sans-serif';
        if (m.voice) { items.push({ m, hgt: 64 + (m.mine ? 0 : 18) }); continue; }
        const lines = c3Wrap(x, m.text, 178); items.push({ m, lines, hgt: 22 + lines.length * 20 + (m.mine ? 0 : 18) });
      }
      let y = h - 74;
      for (let i = items.length - 1; i >= 0 && y > 96; i--) {
        const { m, lines, hgt } = items[i]; y -= hgt + 8;
        const bw = m.voice ? 200 : Math.min(206, 28 + Math.max(...lines.map(l => (x.font = '16px sans-serif', x.measureText(l).width)))), bx = m.mine ? w - 12 - bw : 12;
        x.fillStyle = m.mine ? '#1f6b47' : '#222c38'; c3Round(x, bx, y, bw, hgt, 12); x.fill();
        let ty2 = y + 20;
        if (!m.mine) { x.fillStyle = C3WHO[m.who] || '#c0c8d4'; x.font = '600 14px sans-serif'; x.textAlign = 'left'; x.fillText(m.who, bx + 12, ty2); ty2 += 18; }
        if (m.voice) {
          const cx = bx + 26, cy = ty2 + 10, pl = m.play || 0;
          x.fillStyle = '#e8eef6'; x.beginPath();
          if (pl > 0 && pl < 1) { x.fillRect(cx - 7, cy - 8, 5, 16); x.fillRect(cx + 2, cy - 8, 5, 16); }
          else { x.moveTo(cx - 6, cy - 9); x.lineTo(cx + 9, cy); x.lineTo(cx - 6, cy + 9); x.closePath(); x.fill(); }
          for (let b = 0; b < 22; b++) { const bh = 4 + 12 * Math.abs(Math.sin(b * 1.7 + (m.who || '').length)); x.fillStyle = b / 22 < pl ? '#8fd4ae' : '#6c7a8c'; x.fillRect(bx + 48 + b * 6, cy - bh / 2, 3, bh); }
          x.fillStyle = '#8a98ab'; x.font = '12px sans-serif'; x.fillText('0:0' + Math.round(m.voice), bx + 48, cy + 22);
        } else {
          x.fillStyle = '#e8eef6'; x.font = '16px sans-serif'; x.textAlign = 'left';
          lines.forEach((l, j) => x.fillText(l, bx + 12, ty2 + j * 20 + 2));
        }
        if (m.mine) { x.fillStyle = '#5fb8f0'; x.font = '12px sans-serif'; x.textAlign = 'right'; x.fillText('read', bx + bw - 10, y + hgt - 6); }
      }
      P.tx.needsUpdate = true;
    }
    const _c3v = new THREE.Vector3(), _c3q = new THREE.Quaternion(), _c3e = new THREE.Euler(), _c3r = new THREE.Quaternion();
    /* where it is: floating in the lens's frame (x right, y up, -z ahead, tipped back by `tilt`), or lying on a table */
    function chatAtLens(on, dx = 0, dy = -0.02, dz = -0.3, tilt = 0.12) {
      const g = chatPhone().g; g.visible = !!on; if (!on) return;
      camera.updateMatrixWorld(true); camera.getWorldPosition(_c3v); camera.getWorldQuaternion(_c3q);
      g.position.set(dx, dy, dz).applyQuaternion(_c3q).add(_c3v);
      g.quaternion.copy(_c3q).multiply(_c3r.setFromEuler(_c3e.set(tilt, 0, 0)));
    }
    /* (lying screen up, its top away from him: turned a quarter back about its own x, then by ry about the upright) */
    function chatOnTable(x, y, z, ry) { const g = chatPhone().g; g.visible = true; g.position.set(x, y + 0.0045, z); g.rotation.set(-Math.PI / 2, ry, 0, 'YXZ'); }
    function chatOff() { if (C3PH.g) C3PH.g.visible = false; }
    /* (the typed words, a letter at a time between t0 and t1: the keyboard's taps are y_endings.js's u53tap) */
    const typedAt = (text, t, t0, t1) => text.slice(0, Math.round(text.length * c01((t - t0) / Math.max(0.1, t1 - t0))));

    /* ---------------------------------------------------------------- A · the front desk: the counter, room 214, his window,
       the spirit house at dawn */
    function endA(T) {
      const X = LOB.x, Z = LOB.z, PIM = STATION.lift.pim;
      const ZA = [X - 3.25, EYE, Z - 3.5];                                  // he at the counter, Pim across it, Desmond at his right
      const DS = { x: X - 3.0, z: Z - 4.32 }, ZD = [ZA[0] + 0.12, ZA[1], ZA[2]];      // (v35.0: he stands 12 cm further from the counter, his elbow was 5 cm inside it, and the eyes that see him with him: the same picture; here and in D)
      const R = R214, D214 = { x: R.x + 4.25, z: R.z - 4.55 }, E214 = [R.x + 5.35, EYE, R.z - 2.95];
      const DAWN = [X + 2.05, EYE, Z + 4.75], DSd = { x: X + 1.28, z: Z + 4.18 }, PIMd = { x: X + 3.4, z: Z + 4.62 };
      const PIMry = faceTo(PIM.x, PIM.z, ZA[0], ZA[2]), DSry = faceTo(DS.x, DS.z, ZD[0], ZD[2]), D214ry = faceTo(D214.x, D214.z, E214[0], E214[2]), DSdry = faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]);
      const keys = [
        keyAt(0, 'pim', ZA, headAt('pim', PIM.x, PIM.z, -0.02, 0.15, PIMry), { cut: true, fp: 48, fd: 42, hold: [headAt('pim', PIM.x, PIM.z, 0, 0.16, PIMry)] }),
        keyAt(T.pm53A2 + 3.0, 'pim', [ZA[0] - 0.12, ZA[1], ZA[2]], headAt('pim', PIM.x, PIM.z, -0.02, 0.15, PIMry), { fp: 46, fd: 40, hold: [headAt('pim', PIM.x, PIM.z, 0, 0.16, PIMry)] }),
        /* (Desmond talking is seen from the chest up: his talking take presses an elbow 3 to 7 cm into his side at his waist,
           measured where the picture shows it at the counter, in 214 and at dawn: tools/probes/e5c3arms.mjs; R7) */
        keyAt(T.ds53A1, 'desmond', ZD, headAt('desmond', DS.x, DS.z, 0.02, 0.15, DSry), { cut: true, fp: 48, fd: 44, hold: [headAt('desmond', DS.x, DS.z, 0, 0.14, DSry)] }),
        keyAt(T.r214, 'r214', E214, headAt('desmond', D214.x, D214.z, 0.02, 0.15, D214ry), { cut: true, fp: 24.5, fd: 19, hold: [headAt('desmond', D214.x, D214.z, 0, 0.14, D214ry)] }),
        keyAt(T.window, 'window', FP.window.eye, FP.window.at, { cut: true, fp: 60, fd: 50 }),
        keyAt(T.dawn - 0.01, 'window', [FP.window.eye[0] + 0.3, FP.window.eye[1], FP.window.eye[2] - 0.05], FP.window.at, { fp: 58, fd: 48 }),
        keyAt(T.dawn, 'spirit', [X + 2.45, EYE, Z + 5.85], [X + 3.4, 1.6, Z + 4.0], { cut: true, fp: 50, fd: 44, hold: [[X + 3.4, 1.85, Z + 3.9, 0.32], headAt('pim', PIMd.x, PIMd.z, 0, 0.15, Math.PI)] }),
        keyAt(T.ds53A4, 'desmond', DAWN, headAt('desmond', DSd.x, DSd.z, 0.02, 0.15, DSdry), { cut: true, fp: 46, fd: 42, hold: [headAt('desmond', DSd.x, DSd.z, 0, 0.14, DSdry)] }),
        /* (R27, Chad, 11 Dec 2026: "Why did option1 cutscene end with the nangkwak? Make it look at the city or street instead."
           Build 24 cut to his Nang Kwak in the spirit house for his last line and held it to the black. Now the street at
           dawn: from the road's edge, the spirit house behind the lens's right, down the street the other way from ending
           B's last shot, the lens rising slowly over the street's roofs as the van's horn calls) */
        keyAt(T.zv53A6, 'street', [X + 1.2, 1.62, Z + 6.4], [X + 30.0, 2.9, Z + 7.6], { cut: true, fp: 58, fd: 50 }),
        keyAt(T.end, 'street', [X + 1.0, 3.3, Z + 6.6], [X + 32.0, 5.4, Z + 8.0], { fp: 56, fd: 48 })
      ];
      return stubFilm('endA', keys, [[0, 'LOBBY'], [T.r214, 'ROOM'], [T.window, 'ROOM'], [T.dawn, 'DAWN']], (t) => {
        if (t < T.r214) {
          /* (in her rest take, as in B and D: in her talking take her right elbow went 3.2 and 3.8 cm into her side at the
             counter, the arm measure on build 29 at 7.0 and 14.0 s, phone and desktop) */
          talkF(cast.pim, PIM.x, PIM.z, faceTo(PIM.x, PIM.z, ZA[0], ZA[2]), t, T, ['pm53A1', 'pm53A2'], { talk: null });
          /* (Desmond at the counter beside him, turned to it; to him on the cut that goes to him) */
          talkF(cast.desmond, DS.x, DS.z, t < T.ds53A1 ? -Math.PI / 2 : faceTo(DS.x, DS.z, ZD[0], ZD[2]), t, T, ['ds53A1'], { talk: null });
        } else if (t < T.window) {
          /* (he speaks in his rest take in every close single: his talking take sways his head 0.4 m, out of a tight frame (room
             214 on build 6: half his face past the edge as he talked), and presses an elbow into his side (R7)) */
          /* (R26: his "No toothbrush also can." taken out at Chad's word) */
          hideF(cast.pim); talkF(cast.desmond, D214.x, D214.z, faceTo(D214.x, D214.z, E214[0], E214[2]), t, T, ['ds53A2'], { talk: null });
        } else if (t < T.dawn) { hideF(cast.pim); hideF(cast.desmond); }
        else {
          /* dawn: Pim at the spirit house, her back to him (her hands before her, unseen: R17) until he turns to Desmond; gone
             in again by the time he looks back at it */
          if (t < T.ds53A4) talkF(cast.pim, PIMd.x, PIMd.z, Math.PI, t, T, []); else hideF(cast.pim);
          talkF(cast.desmond, DSd.x, DSd.z, faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]), t, T, ['ds53A4', 'ds53A5'], { talk: null });
        }
        hideF(cast.lily); chatOff(); WORLD.fanAt(t); WORLD.clock(t < T.window ? '00:06' : '06:20');
      });
    }

    /* ---------------------------------------------------------------- B · the group: the counter, his phone, Lily at his
       door, the lobby at one in the morning, the Itipiso, dawn */
    function endB(T) {
      const X = LOB.x, Z = LOB.z, PIM = STATION.lift.pim, TVZ = Z - 4.0;
      const ZA = [X - 3.25, EYE, Z - 3.5], DS = { x: X - 3.12, z: Z - 4.32 };
      const ROOM = [FL3.x + 3.3, EYE, FL3.z - 3.2], ROOMat = [FL3.x + 3.6, 0.6, FL3.z - 4.6];
      const DOOR = [FL3.x + 1.55, EYE, FL3.z + doorZ(1)], LY = { x: FL3.x + 0.12, z: FL3.z + doorZ(1) + 0.1 }, LYCUT = T.ly53B2 - 0.1;
      /* (the two on the sofa seen along it from its end, so both stand in a phone's narrow frame: from in front of it they
         stood a metre and more apart across his sight, a sliver at each edge; Pim beside him for her line) */
      const SOFA = { lily: { x: X + 1.86, z: TVZ - 0.55 }, desmond: { x: X + 1.86, z: TVZ + 0.55 } }, PIMs = { x: X + 3.45, z: TVZ + 1.6 };
      const SIT = [X + 3.15, 1.2, TVZ + 2.56];      // (v35.0: a step round to her other side, no nearer: the dark television stood behind her hair like a hat)
      /* (the two seated are seen one at a time, from the chest up, from where he sits across the low table: Meshy's sitting
         take rests their hands on their thighs a little into them, so no shot of the sofa shows a hand (R17), and a phone's
         narrow frame cannot hold the two side by side from the chest up) */
      /* (their heads where the sitting take's upright stretch (SITWIN) holds them: Desmond's head bone 4 cm behind his mark at
         1.05 m, Lily's at 0.95, a head's middle 7 to 8 cm over its bone (tools/probes/takebones.mjs, and the in-page read of
         the bones at the slump's end: x + 1.98, 1.06 and x + 2.01, 0.93). Set on the slump's moment they were 13 to 15 cm
         off the upright head, and a close single cut the face at the frame's edge) */
      const LYs = [X + 3.3, 1.08, TVZ - 0.8], LYsAt = [X + 1.83, 0.98, TVZ - 0.55], LYh = [X + 1.83, 1.02, TVZ - 0.55, 0.15];
      const DSs = [X + 3.3, 1.16, TVZ + 0.82], DSsAt = [X + 1.82, 1.09, TVZ + 0.55], DSh = [X + 1.82, 1.13, TVZ + 0.55, 0.15];
      /* (R29: his whisper begins on Lily and goes to Desmond half-way; his gold breath over each in turn, in each one's close
         single, Desmond's first (the whisper ends on him), then Lily's, who thanks him; then Desmond's thanks. A wide shot
         of the two on the sofa (build 26's first cut) showed their hands sunk in their thighs, the sitting take's (R7, R17):
         every shot of them here is from the chest up) */
      const half = T.whisper + 1.7, BLOW2 = T.blow + 0.7;
      const goldDS = [[DSs[0] - 0.3, DSs[1] - 0.08, DSs[2] - 0.04], DSsAt], goldLY = [[LYs[0] - 0.3, LYs[1] - 0.08, LYs[2] + 0.03], LYsAt];
      /* (Desmond a step further from Lily at dawn: at 0.7 m his arm stood at a desktop's edge of her single, resting 1.8 cm
         into his side: the measure on build 6) */
      const DAWN = [X + 2.05, EYE, Z + 4.75], LYd = { x: X + 1.25, z: Z + 4.15 }, DSd = { x: X + 0.25, z: Z + 4.5 };
      /* (R31, Chad: "he should mention 'wear your LP Phiboon amulet tonight' in the message": his words, as he typed them) */
      const MSG = 'Everyone please wear your LP Phiboon amulet tonight. Just to be safe';
      const keys = [
        keyAt(0, 'pim', ZA, headAt('pim', PIM.x, PIM.z, -0.02, 0.15, faceTo(PIM.x, PIM.z, ZA[0], ZA[2])), { cut: true, fp: 48, fd: 42, hold: [headAt('pim', PIM.x, PIM.z, 0, 0.16, faceTo(PIM.x, PIM.z, ZA[0], ZA[2]))] }),
        keyAt(T.phone, 'phone', ROOM, ROOMat, { cut: true, fp: 58, fd: 50 }),
        /* (Lily standing is seen from the chest up: on her body every standing take, Idle_3, the talking one and the walk,
           holds a hand 3 to 9 cm inside her hip or thigh: tools/probes/e5c3arms.mjs RUN=lab; R7, R17) */
        /* (cut to her as she begins her line, LYCUT: before it, in her rest take, her head stood 6 cm aside and touched the
           frame's edge, the measure on build 29 at 23.5 s; a wider lens showed her arm sunk in her side at the frame's corner
           and an aim moved aside took her talking head to the other edge, build 30's measures: the shot as it was, cut later) */
        keyAt(LYCUT, 'lily', DOOR, headAt('lily', LY.x, LY.z, -0.02), { cut: true, fp: 28, fd: 24, hold: [headAt('lily', LY.x, LY.z, 0, 0.14)] }),
        keyAt(T.lobby, 'sofaLily', LYs, LYsAt, { cut: true, fp: 30, fd: 24, hold: [LYh] }),
        keyAt(T.pm53B1 - 0.21, 'sofaLily', [LYs[0] - 0.15, LYs[1], LYs[2] + 0.04], LYsAt, { fp: 29, fd: 23, hold: [LYh] }),
        keyAt(T.pm53B1 - 0.2, 'pim', SIT, ((h) => () => (camera.aspect < 1 ? h : [h[0] - 0.086, h[1], h[2] - 0.027]))(headAt('pim', PIMs.x, PIMs.z, -0.02, 0.15, faceTo(PIMs.x, PIMs.z, SIT[0], SIT[2]))), { cut: true, fp: 50, fd: 44, hold: [headAt('pim', PIMs.x, PIMs.z, 0, 0.15, faceTo(PIMs.x, PIMs.z, SIT[0], SIT[2]))] }),
        keyAt(T.whisper, 'itiLily', LYs, LYsAt, { cut: true, fp: 30, fd: 24, hold: [LYh] }),
        keyAt(half - 0.01, 'itiLily', [LYs[0] - 0.12, LYs[1], LYs[2] + 0.03], LYsAt, { fp: 29, fd: 23, hold: [LYh] }),
        keyAt(half, 'itiDes', DSs, DSsAt, { cut: true, fp: 30, fd: 24, hold: [DSh] }),
        keyAt(BLOW2 - 0.01, 'itiDes', [DSs[0] - 0.14, DSs[1], DSs[2] - 0.03], DSsAt, { fp: 29, fd: 23, hold: [DSh] }),
        keyAt(BLOW2, 'itiLily', LYs, LYsAt, { cut: true, fp: 30, fd: 24, hold: [LYh] }),
        keyAt(T.ds53B1 - 0.31, 'itiLily', [LYs[0] - 0.12, LYs[1], LYs[2] + 0.03], LYsAt, { fp: 29, fd: 23, hold: [LYh] }),
        keyAt(T.ds53B1 - 0.3, 'itiDes', DSs, DSsAt, { cut: true, fp: 30, fd: 24, hold: [DSh] }),
        keyAt(T.dawn - 0.6, 'itiDes', [DSs[0] - 0.15, DSs[1], DSs[2] - 0.04], DSsAt, { fp: 28, fd: 22, hold: [DSh] }),
        /* (R64, the desktop pass: from DAWN itself the entrance's pot plant stood straight behind Auntie Lily's head, its
           leaves sprouting from her hair, on a desktop and a phone alike: the lens 0.35 m along, the plant beside her) */
        /* (v35.0: a desktop's wide frame took in Desmond beside her without his head: it holds the two of them now, both whole; a phone's holds her alone, as it was) */
        keyAt(T.dawn, 'lily', [DAWN[0] + 0.35, DAWN[1], DAWN[2] + 0.06], [X + 1.222, 1.339, Z + 4.337], { cut: true, fp: 36, fd: 36, hold: [headAt('lily', LYd.x, LYd.z, 0, 0.15), headAt('desmond', DSd.x, DSd.z, 0.02, 0.15, faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]))],
          atP: headAt('lily', LYd.x, LYd.z, -0.02), holdP: [headAt('lily', LYd.x, LYd.z, 0, 0.15)] }),
        keyAt(T.zv53B2, 'street', DAWN, [X - 6.0, 1.7, Z + 8.5], { cut: true, fp: 60, fd: 50 }),
        keyAt(T.end, 'street', [DAWN[0] - 0.3, DAWN[1], DAWN[2] + 0.1], [X - 6.0, 1.8, Z + 8.5], { fp: 58, fd: 48 })
      ];
      return stubFilm('endB', keys, [[0, 'LOBBY'], [T.phone, 'ROOM'], [LYCUT, 'HALL'], [T.lobby, 'LOBBY'], [T.dawn, 'DAWN']], (t) => {
        /* (R40: the lift the two seated arms need is read in the film's first black, long before the lobby: never a hitch on
           screen. It poses them while they are hidden; their own frame poses them again after) */
        if (t < 0.6) for (const P of [cast.desmond, cast.lily]) if (P && P.ready && P.acts && P.acts.Chair_Sit_Idle_M) seatLiftOf(P, 'Chair_Sit_Idle_M');
        hideF(cast.pim); hideF(cast.desmond); hideF(cast.lily);
        /* (Pim speaks in her rest take here, as in D: in her talking take her right elbow went 1.9 cm into her side at the
           counter and 8.5 cm by the sofas, the arm measure on build 29 at 7.0 and 33.0 s, phone and desktop) */
        if (t < T.phone) { talkF(cast.pim, PIM.x, PIM.z, faceTo(PIM.x, PIM.z, ZA[0], ZA[2]), t, T, ['pm53A1'], { talk: null }); talkF(cast.desmond, DS.x, DS.z, -Math.PI / 2, t, T, []); }
        else if (t < T.lobby && t >= LYCUT) talkF(cast.lily, LY.x, LY.z, faceTo(LY.x, LY.z, DOOR[0], DOOR[2]), t, T, ['ly53B2']);
        else if (t >= T.lobby && t < T.dawn) {
          talkF(cast.lily, SOFA.lily.x, SOFA.lily.z, Math.PI / 2, t, T, [], { rest: 'Chair_Sit_Idle_M', talk: null, win: SITWIN });
          talkF(cast.desmond, SOFA.desmond.x, SOFA.desmond.z, Math.PI / 2, t + 2.1, T, [], { rest: 'Chair_Sit_Idle_M', talk: null, win: SITWIN });
          if (t < T.whisper) talkF(cast.pim, PIMs.x, PIMs.z, faceTo(PIMs.x, PIMs.z, SIT[0], SIT[2]), t, T, ['pm53B1'], { talk: null });
        } else if (t >= T.dawn && t < T.zv53B2) {
          talkF(cast.lily, LYd.x, LYd.z, faceTo(LYd.x, LYd.z, DAWN[0], DAWN[2]), t, T, ['ly53B3']);
          talkF(cast.desmond, DSd.x, DSd.z, faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]), t, T, []);
        }   /* (the street at dawn, his last words over it, is the street alone: from where he stands Desmond stood cut in half at
               a desktop's right edge, staring into the lens) */
        /* his phone, in his new room: his message typed and sent, the group's answers, the two voice notes playing */
        if (t >= T.phone && t < LYCUT) {
          /* (R31: his longer message typed over 2.15 s, as long as the phone's keyboard is heard (u53tap, 2.2 s): build 24
             typed 46 letters in 1.3 s under a 2.5 s sound; the group's answers each 0.8 s later, after it is sent) */
          const sent = T.phone + 2.55, msgs = [];
          if (t >= sent) msgs.push({ mine: true, text: MSG });
          [['Mei Ling', 'Huh why brother?', 3.0], ['Jason', 'Something happen ah??', 3.4], ['Auntie Rose', 'Which floor???', 3.8], ['Uncle Benny', 'Brother I never bring', 4.1]]
            .forEach(([who, text, d]) => { if (t >= T.phone + d) msgs.push({ who, text }); });
          if (t >= T.ly53B1 - 0.6) msgs.push({ who: 'Auntie Lily', voice: SECS.ly53B1 || 5, play: c01((t - T.ly53B1) / (SECS.ly53B1 || 5)) });
          if (t >= T.vn53B1 - 0.5) msgs.push({ who: 'Uncle Benny', voice: SECS.vn53B1 || 3, play: c01((t - T.vn53B1) / (SECS.vn53B1 || 3)) });
          chatDraw(msgs, { typing: t < sent ? typedAt(MSG, t, T.phone + 0.3, sent - 0.1) : '', clock: '00:41' });
          chatAtLens(true, 0, -0.012, -0.29, 0.14);
        } else chatOff();
        /* (R29) his gold breath over Desmond, then over Lily (the door film's own, goldFilm), each in that one's single */
        /* (v35.0: it went out level from under the lens and lay as a yellow blaze on their chests, their faces dull above it. The same breath a hand's breadth and a half higher, so that it goes over the face and the shoulders of the one it is for, and thinner, so that the cloth is not burnt out under it) */
        if (t < BLOW2) goldFilm(t, T, [goldDS[0][0], goldDS[0][1] + 0.24, goldDS[0][2]], goldDS[1], 0.27); else goldFilm(t, { blow: BLOW2 }, [goldLY[0][0], goldLY[0][1] + 0.24, goldLY[0][2]], goldLY[1], 0.27);
        WORLD.doorOpen(3, 304, t >= LYCUT && t < T.lobby ? 1 : 0);
        WORLD.fanAt(t); WORLD.clock(t < T.dawn ? '01:05' : '06:20');
      });
    }

    /* ================================================================ (R45, R46) THE WALK AND THE FLICKER, for endings C and D
       HIS WALK IN A FILM (R45: "show him walking out of the kift with camera bobbing naturally"), laid on the lens after the
       keys (post): each span [t0, t1, k, hz] a walk of strength k (1 an ordinary walk, less a careful one) at hz steps a
       second, eased in over 0.35 s and out over the last 0.5; at every step the head dips (a heel striking), once a stride it
       sways and rolls to the foot it stands on, and nods a little; a pure function of the film's clock (v6.4) */
    /* (v35.0, docs/V35.0-MOTION-FIRST.md) the bob had an edge at the bottom of every step: the lens fell at 0.15 m a second and rose at 0.15 in the next picture, a knock at each footfall down the whole corridor. A head on a walking body goes
       round the bottom of its step: the same height, the same pace, the edge rounded */
    const BOB0 = 0.3, bobOf = (s) => (Math.hypot(s, BOB0) - BOB0) / (Math.hypot(1, BOB0) - BOB0);
    /* A HEAD TURNED (v35.0): a key that is reached by turning, by its angle, from rest to rest. Between two aims the lens went along the line that joins them: where that line passes close to his eye (a sound behind him) the whole turn went by in two pictures,
       700 degrees a second and more. `yaw` and `pitch` are worked out from the same eye and the same aim: it ends looking exactly where it did */
    const turnTo = (t, name, eye, at, o = {}) => { const [yw, pt] = f1KeyYP({ eye, at }); return Object.assign({ t, name, eye, yaw: yw, pitch: pt, fp: 62, fd: 52, cut: false, ease: 'turn' }, o); };
    /* A BODY THROWN (v35.0). Each throw was two straight legs, begun at full speed or from rest: the lens left at five metres a second inside one picture, stopped dead half way through the doorway and set off again. A person struck has the blow on him for a tenth of
       a second, then flies as fast as it sent him until the wall stops him: one movement, along a way that bends (`via`) round whatever stands there. `P` where his eyes leave from, `via`, where they land; `at0`, `at1` what they are on as he is struck and as he lands;
       `f` [phone, desktop] the lens as he is struck, as wide as it is thrown, as he lands. A key every sixtieth of a second, up to the landing's own (written after it, with ease 'lin') */
    function flung(name, t0, t1, P0, via, P1, at0, at1, f) {
      const d = t1 - t0, push = 0.1, V = 1 / (d - push / 2), n = Math.ceil(d * 60), K = [], L = [0], N = 48;
      const on = (u) => [0, 1, 2].map(k => (1 - u) * (1 - u) * P0[k] + 2 * u * (1 - u) * via[k] + u * u * P1[k]);
      for (let i = 1, p = on(0); i <= N; i++) { const q = on(i / N); L.push(L[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])); p = q; }
      const along = (w) => { const s = w * L[N]; let i = 1; while (i < N && L[i] < s) i++; return on((i - 1 + (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1])) / N); };      // (even going along the bent way)
      const [y0, p0] = f1KeyYP({ eye: P0, at: at0 }), [y1, p1] = f1KeyYP({ eye: P1, at: at1 }), dy = angTo(y0, y1), wide = (g, s) => lp(g[0], g[2], smo(s)) + (g[1] - (g[0] + g[2]) / 2) * Math.sin(Math.PI * s) * Math.sin(Math.PI * s);
      for (let i = 1; i < n; i++) { const s = d * i / n, w = s < push ? 0.5 * V * s * s / push : V * (s - push / 2), k = smo(s / d);
        K.push({ t: t0 + s, name, eye: along(w), yaw: y0 + dy * k, pitch: lp(p0, p1, k), fp: wide(f.map(q => q[0]), s / d), fd: wide(f.map(q => q[1]), s / d), cut: false, ease: 'lin' }); }
      return K;
    }
    function walkBob(t, spans) {
      const o = { y: 0, roll: 0, pitch: 0, yaw: 0 };
      for (const [t0, t1, k, hz] of spans) {
        if (!(t >= t0 && t <= t1)) continue;
        const e = k * smo(c01((t - t0) / 0.35)) * (1 - smo(c01((t - (t1 - 0.5)) / 0.5))), ph = (t - t0) * hz * Math.PI;
        o.y += e * 0.024 * (bobOf(Math.sin(ph)) - 0.571);
        o.roll += e * 0.011 * Math.sin(ph); o.yaw += e * 0.006 * Math.sin(ph); o.pitch += e * 0.007 * Math.cos(2 * ph);
      }
      return o;
    }
    /* A LIGHT THAT FLICKERS (R46: "Room should be dark and lights flickering with flickering sound"): inside each window
       [a, b, p] it is lit or not frame-block by frame-block (18 a second, its own seed's pattern, lit p of the time: 0.55
       unless said), dark outside them; a pure
       function of the film's clock, so a seek lands on the same picture. The windows are the cue list's too, so the buzz is
       heard as the light stutters (y_endings.js) */
    function flickOn(t, wins, seed) {
      for (const w of wins) if (t >= w[0] && t < w[1]) { const n = Math.floor(t * 18), h = Math.abs(Math.sin(n * 12.9898 + seed * 78.233) * 43758.5453) % 1; return h < (w[2] != null ? w[2] : 0.55); }
      return false;
    }
    /* a tube by 508 failing: a short burst of stutter every 1.3 s, dark between */
    function tubeStutter(t, seed) {
      const q = t / 1.3 + (seed % 7) * 0.37, ph = q - Math.floor(q); if (ph > 0.28) return false;
      const n = Math.floor(t * 19), h = Math.abs(Math.sin(n * 12.9898 + seed * 78.233) * 43758.5453) % 1; return h < 0.5;
    }

    /* ---------------------------------------------------------------- C · back up to talk to it (R45 and R46, Chad, 12 Dec
       2026: "the camera movements and framing as he exits the lift, enters the room, different shots around the room, all are
       very abrupt and dont have smooth transition, and shouldn't it be more cinematic? Like show him walking out of the kift
       with camera bobbing naturally etc, different panning shots around in the room, dramatic camera shots and movements";
       "the room should remain dark and eerie and creepy ... Room should be dark and lights flickering with flickering sound").
       The lobby's lift, Desmond told to wait. The fifth floor: the car's doors sliding open on the corridor; he walks out
       (his steps, his head's bob), the corridor's far end dark, the tubes by 508 failing; at its open door he slows, turns
       into the dark and steps in, a careful step at a time, looking round the room as he speaks into it (the beds, the
       curtains, the desk and its dead set, the lamp between the beds), the room never lit: its lamp stutters as it answers
       him, with its buzz, and a low shot of the lamp between the beds; then his sight is forced open on it coming from the
       window, it hits him and throws him back out through the doorway, he blows it back twice, 508's door slams shut by
       itself; the lift's doors closing on the dark corridor; the lobby.
       (R53, R55, Chad, 12 Dec 2026: "the room looks so lame when you went back up to it. I thought i said to make it feel creepy
       and scary?"; "Option c cutscene also lacks the emotion, his groan lacks pain, and camera just keeps cutting so quickly")
       DIRECTED AGAIN: one take from the car's doors to the blow, no cut; the room's dark breathing (its curtains), the thing's
       smoke lying over its floor, its cold on his sight; he speaks gently into it, the bed creaks as if someone sat down on
       it, the lamp stutters, a woman's whisper turns to its wail; he gives way ("Okay... okay. I'm going.") and it strikes
       all the same: thrown out against the corridor's wall with a cry of pain, down it to the floor with a groan, the door
       slamming shut on him; the lobby, Pim, his answer; and his thoughts, looking back at the lift, to the end: why it would
       not listen, and that he should have just walked away */
    function endC(T) {
      const X = LOB.x, Z = LOB.z, PIM = STATION.lift.pim, CAR = STATION.lift.at, DSc = STATION.lift.desmond;
      const CARe = [CAR.x - 0.07, EYE, CAR.z + 0.14], D = { x: FL5.x + COR.x1, z: FL5.z + doorZ(3) };      // (v35.0: his eyes go the 7 cm with Desmond, who is out of the car's wall: the same picture of him; here and in D)
      const ZA = [X - 3.25, EYE, Z - 3.5];
      /* (the fifth floor's car read from its own film place: CAR here is the lobby lift's station, whose z1 is no number:
         build 29's first pictures had no camera at all in these shots) */
      const CZ1 = FP.car5.eye[2] + 0.45, C5 = [FL5.x - 0.05, EYE, CZ1 - 0.5], C5at = [FL5.x + 0.05, 1.45, FL5.z + COR.ze + 2.0];
      /* (R55, Chad, 12 Dec 2026: "camera just keeps cutting so quickly". ONE TAKE from the car's doors opening on the fifth
         floor to the blow that throws him out: his walk out and down the corridor, slower than D's (he is not going to fight
         it); a stop under the tube by 508 that is failing, his eyes going up to it; on to the open door, slowing; the turn in;
         careful steps in) */
      /* (R59, Chad, 13 Dec 2026: "why did the player suddenly fly at so fast speed when walking in the corridor to the room?
         Make the speed a normal slightly faster than walking speed". Build 33's one take kept its second walking point 2.3 m
         from the car, so the 11 m from there to the tube was crossed in under a second: 14.6 m/s at its worst, measured by
         tools/probes/e5c3pace.mjs. Now the corridor's 17.6 m at a brisk walk, about 1.75 m/s: out of the car, three even
         legs down the corridor, slowing to a stop under the tube, a look up at it, on to 508's door) */
      const W1 = [FL5.x + 0.12, EYE, FL5.z + COR.zl - 0.9], W2 = [FL5.x + 0.1, EYE, D.z + 4.95];
      const WA = [FL5.x + 0.15, EYE, W1[2] + (W2[2] - W1[2]) / 3], WB = [FL5.x + 0.13, EYE, W1[2] + (W2[2] - W1[2]) * 2 / 3];
      const NM = [FL5.x + 0.1, EYE, D.z + 3.4], N1 = [FL5.x + 0.3, EYE, D.z + 1.55], IN0 = [D.x - 0.33, EYE, D.z + 0.12];
      const IN1 = [D.x + 0.35, EYE, D.z + 0.14], IN2 = [D.x + 0.7, EYE - 0.02, D.z + 0.18], IN3 = [D.x + 0.45, EYE - 0.03, D.z + 0.15];
      const BEDS = [FL5.x + 3.6, 0.75, D.z - 0.3], BEDN = [FL5.x + 3.4, 0.5, D.z + 0.2], WINC = [FL5.x + 5.7, 1.45, D.z + 1.1], DESK = [FL5.x + 3.9, 1.0, D.z + 2.85];
      const FROM = [FL5.x + 5.4, 1.4, D.z + 1.0], TUBE = [FL5.x + 0.3, 2.45, D.z + 2.0], NM2 = [NM[0] + 0.02, NM[1], NM[2] - 0.06];
      const farOn = (e, a, m) => { const k = m / Math.hypot(a[0] - e[0], a[1] - e[1], a[2] - e[2]); return [0, 1, 2].map(i => e[i] + (a[i] - e[i]) * k); };
      /* (struck: thrown back out through the doorway, still facing the room, the lens thrown wide, against the corridor's far
         wall; down it to sit on the floor, his head hanging, then up at the open door as it slams) */
      const MIDC = [FL5.x + 1.25, 1.5, D.z + 0.08], WALLC = [FL5.x + COR.x0 + 0.32, 1.25, D.z + 0.06], SITC = [FL5.x + COR.x0 + 0.36, 0.62, D.z + 0.1];
      /* (his thoughts in the lobby, later: from where the lift let him out, looking back at its shut doors, a slow push) */
      const LD = { x: CAR.x, z: CAR.z + 0.95 }, LIFTEYE = [LD.x + 0.45, EYE, LD.z + 3.2], LIFTAT = [LD.x, 1.6, LD.z];
      const L = T.zv53C2;
      const keys = [
        keyAt(0, 'desmond', CARe, headAt('desmond', DSc.x, DSc.z, 0.02, 0.15, faceTo(DSc.x, DSc.z, CARe[0], CARe[2])), { cut: true, fp: 63, fd: 52, hold: [headAt('desmond', DSc.x, DSc.z, 0, 0.15, faceTo(DSc.x, DSc.z, CARe[0], CARe[2]))] }),
        /* the fifth floor: in the car as its doors slide open, a slow lean toward them */
        keyAt(T.up, 'car5', C5, C5at, { cut: true, fp: 62, fd: 52, flow: true }),
        keyAt(T.out, 'car5', [C5[0] + 0.03, C5[1], C5[2] - 0.35], C5at, { fp: 61, fd: 51, flow: true }),
        /* out of the car and down the corridor (his walk's bob is laid on by `post`) */
        keyAt(T.out + 1.4, 'walk5', W1, [FL5.x + 0.35, 1.42, D.z - 2.0], { fp: 62, fd: 52, flow: true }),
        keyAt(T.out + 3.5, 'walk5', WA, [FL5.x + 0.4, 1.43, D.z - 2.2], { fp: 62, fd: 52, flow: true }),
        keyAt(T.out + 5.6, 'walk5', WB, [FL5.x + 0.42, 1.44, D.z - 2.4], { fp: 62, fd: 52, flow: true }),
        keyAt(T.near - 0.01, 'walk5', W2, [FL5.x + 0.45, 1.45, D.z - 2.5], { fp: 62, fd: 52, flow: true }),
        /* (no cut: he slows to a stop under the failing tube and looks up at it, then on to the open door) */
        /* (v35.0: the same two looks, each aimed further along its own line: aimed at the tube itself, a metre and a half from him, his eyes went up in the last moment of the step) */
        keyAt(T.near + 1.2, 'walk5', NM, farOn(NM, TUBE, 8), { fp: 60, fd: 50, flow: true, stop: true }),
        keyAt(T.near + 2.1, 'walk5', NM2, farOn(NM2, [TUBE[0] + 0.1, 2.2, TUBE[2] - 1.0], 7), { fp: 60, fd: 50, flow: true, stop: true }),
        keyAt(T.door - 0.9, 'walk5', N1, [D.x + 1.4, 1.32, D.z - 1.6], { fp: 61, fd: 51, flow: true }),
        keyAt(T.door, 'in508', IN0, [D.x + 3.6, 1.2, D.z + 0.2], { fp: 60, fd: 50, flow: true }),
        /* in, a careful step at a time, looking round the dark as he speaks into it: the beds, the curtains breathing, the desk */
        keyAt(L + 0.6, 'in508', IN1, BEDS, { fp: 60, fd: 50, flow: true }),
        keyAt(L + 3.0, 'in508', IN2, WINC, { fp: 58, fd: 48, flow: true }),
        keyAt(L + 5.6, 'in508', [IN2[0] + 0.04, IN2[1], IN2[2] + 0.02], DESK, { fp: 57, fd: 47, flow: true }),
        /* (R53) the nearer bed creaks as if someone had sat down on it: his eyes go to it, a slow push; nothing is there */
        keyAt(T.creak + 0.5, 'in508', [IN2[0] + 0.05, IN2[1] - 0.03, IN2[2]], BEDN, { fp: 56, fd: 46, flow: true }),
        keyAt(T.wail - 0.1, 'in508', [IN2[0] + 0.12, IN2[1] - 0.05, IN2[2] - 0.02], BEDN, { fp: 52, fd: 44, flow: true }),
        /* its whisper turns to its wail: a step back toward the door ("Okay... okay. I'm going."), his eyes on the window */
        keyAt(T.zv53C5 + 0.35, 'in508', IN3, FROM, { fp: 58, fd: 48, flow: true }),
        keyAt(T.hit - 0.02, 'in508', [IN3[0] - 0.08, IN3[1], IN3[2]], FROM, { fp: 58, fd: 48, flow: true, stop: true }),
        /* struck: out backwards through the doorway, the lens thrown wide, into the corridor's far wall */
        /* (v35.0: one movement, the blow, the flight, the wall: `flung`; MIDC is the doorway it goes through) */
        ...flung('thrownC', T.hit - 0.02, T.wall, [IN3[0] - 0.08, IN3[1], IN3[2]], MIDC, WALLC, FROM, [D.x + 1.2, 1.1, D.z], [[58, 48], [76, 64], [62, 52]]),
        keyAt(T.wall, 'thrownC', WALLC, [D.x + 1.2, 1.1, D.z], { fp: 62, fd: 52, ease: 'lin' }),
        /* down the wall to sit on the floor, his head hanging; then his eyes come up to the open door, and it slams */
        keyAt(T.sit, 'floorC', SITC, [D.x + 0.5, 0.25, D.z + 0.15], { fp: 62, fd: 52, ease: 'drop' }),
        keyAt(T.slam - 0.15, 'floorC', [SITC[0], SITC[1] + 0.02, SITC[2]], [D.x + 0.9, 1.05, D.z], { fp: 60, fd: 50 }),
        keyAt(T.lobby - 0.01, 'floorC', [SITC[0] + 0.01, SITC[1] + 0.01, SITC[2]], [D.x + 0.9, 1.0, D.z], { fp: 57, fd: 47 }),
        /* the lobby, later: Pim at her counter */
        keyAt(T.lobby, 'pim', ZA, headAt('pim', PIM.x, PIM.z, -0.02, 0.15, faceTo(PIM.x, PIM.z, ZA[0], ZA[2])), { cut: true, fp: 50, fd: 44, hold: [headAt('pim', PIM.x, PIM.z, 0, 0.16, faceTo(PIM.x, PIM.z, ZA[0], ZA[2]))] }),
        /* his thoughts (R55): looking back at the lift he came down in, a slow push toward its shut doors */
        keyAt(T.after, 'liftL', LIFTEYE, LIFTAT, { cut: true, fp: 56, fd: 48, flow: true }),
        /* (v35.0: his eyes go up with the number as it climbs: level to the end, a desktop's top bar cut the 5 the whole ending goes to, a phone's its top: Chad's R10 of the car's own, "the floor number display is clipped") */
        keyAt(T.end, 'liftL', [LIFTEYE[0] - 0.1, EYE - 0.02, LIFTEYE[2] - 1.1], [LIFTAT[0] + 0.12, 1.86, LIFTAT[2]], { fp: 52, fd: 44, flow: true })
      ];
      /* (his walk out of the car and down the corridor, slower; the careful steps in; R55) */
      const WALK = [[T.out + 0.3, T.near + 1.25, 0.85, 1.9], [T.near + 2.15, T.door + 0.15, 0.7, 1.8], [L + 0.05, L + 2.8, 0.32, 1.2]];   // (R59: the steps' own 1.9 a second)
      const STR = IN3, post = (t) => {
        /* (R55: the blow felt: a hard shake as he hits the wall, a smaller one as he slumps to the floor and as the door slams;
           his head hanging aside on the floor; and after it, his breath shaking the picture a little) */
        const [r1, p1] = shakeOf(t - T.wall, 0.13, 1.0), [r2, p2] = shakeOf(t - T.sit, 0.04, 0.5), [r3, p3] = shakeOf(t - (T.slam + 0.3), 0.035, 0.5), B = walkBob(t, WALK);
        const slump = t >= T.wall && t < T.lobby ? -0.16 * smo(c01((t - T.wall) / 1.1)) : 0;
        const pant = t >= T.sit && t < T.lobby ? 0.006 * Math.sin(t * 5.2) : t >= T.door && t < T.hit ? 0.003 * Math.sin(t * 3.1) : 0;
        camera.rotation.z += r1 + r2 + r3 + B.roll + slump; pitch.rotation.x += p1 + p2 + p3 + B.pitch + pant; yaw.position.y += B.y; yaw.rotation.y += B.yaw;
      };
      const onEnd = () => { EDGE.film = false; edgeK(0); if (SV.g) SV.g.visible = false; WORLD.mist508(0, 0); WORLD.tv508(0, 0);
                            if (kit && kit.chill) kit.chill(0, { secs: 0 });
                            if (kit && kit.vision) { const q = kit.vision(); if (q && q.held) kit.vision(null); } };
      /* (R46) the lamp's stutter as the room answers him: lit in these stretches, a few frames at a time */
      const LAMPW = flickWins('C', T);
      return stubFilm('endC', keys, [[0, 'LOBBY'], [T.up, 'HALL'], [T.near, (t) => (flickOn(t, LAMPW, 5307) ? 'LAMP508' : 'DARK508')], [T.lobby, 'LOBBY']], (t) => {
        svStrike(t, T.hit - 0.3, T.hit + 0.15, T.hit + 0.75, FROM, STR);
        EDGE.film = true; edgeK(Math.max(edgeOf(t - (T.hit + 0.17), 0.9), edgeOf(t - T.wall, 0.75)));
        if (t < T.up) { talkF(cast.desmond, DSc.x, DSc.z, faceTo(DSc.x, DSc.z, CARe[0], CARe[2]), t, T, ['ds53C1'], { talk: null }); hideF(cast.pim); }
        else if (t < T.lobby) { hideF(cast.desmond); hideF(cast.pim); }
        else { talkF(cast.pim, PIM.x, PIM.z, faceTo(PIM.x, PIM.z, ZA[0], ZA[2]), t, T, ['pm53C1'], { talk: null }); hideF(cast.desmond); }
        hideF(cast.lily); chatOff();
        WORLD.liftDoors('L', t < T.up - 0.5 ? 1 : t < T.lobby ? 0 : t < T.after ? 1 : 0);
        /* the fifth floor's doors: shut as the car arrives, sliding open; left open behind him */
        WORLD.liftDoors(5, t < T.up ? 1 : t < T.lobby ? smo(c01((t - (T.up + 0.3)) / 1.2)) : 1);
        if (t >= T.up && t < T.lobby) WORLD.liftNum('5', t < T.up + 0.6 ? 1 : 0);
        /* 508's door left ajar as they fled; he pushes it wide at the threshold; it slams shut by itself after he is thrown out */
        WORLD.doorOpen(5, 508, t >= T.up && t < T.lobby ? (t < T.slam + 0.3 ? 0.62 + 0.38 * smo(c01((t - (T.door - 0.6)) / 0.8)) : 1 - c01((t - (T.slam + 0.3)) / 0.12)) : 0);
        /* (R53) the curtains breathing in and out as if the room did, then drawn in at him as it comes */
        WORLD.curtainsAt('r508', t >= T.door && t < T.lobby ? (t >= T.hit - 0.4 ? 0.35 + 0.5 * c01((t - (T.hit - 0.4)) / 0.4) : 0.1 + 0.12 * (0.5 + 0.5 * Math.sin(t * 1.4)) + 0.2 * c01((t - T.creak) / 2.0)) : 0, t);
        /* (R53) the thing's smoke lying over the floor, thickening as the room turns on him */
        WORLD.mist508(t >= T.near && t < T.lobby ? 0.4 + 0.3 * c01((t - T.creak) / 2.5) + 0.3 * c01((t - T.wail) / 1.0) : 0, t);
        /* the corridor's tubes by 508 failing as he comes (each its own stutter), all of them after the hit */
        const F = WORLD.FLOORS[5];
        if (F) for (let i = 0; i < F.tubes.length; i++) { const near = F.tubes[i].z < D.z + 5.5;
          WORLD.tubeK(5, i, t >= T.hit && t < T.lobby ? (t < T.slam + 1.4 + 0.25 * i ? (Math.sin(t * 30 + i) > 0.3 ? 1 : 0.1) : 0.05)
                          : t >= T.up && t < T.lobby && near ? (tubeStutter(t, 5311 + i) ? 1 : 0.06) : 1); }
        if (kit && kit.press) kit.press(t >= T.creak && t < T.lobby ? (t < T.hit ? 0.25 * c01((t - T.creak) / 2.0) : 0.6 * (1 - 0.5 * c01((t - T.slam) / 1.5))) : 0, { cine: true });
        /* (R53) the cold of it: his sight's edges blurred and blue, the room drained, from the threshold till the lobby */
        if (kit && kit.chill) kit.chill(t >= T.door && t < T.lobby ? 0.5 * c01((t - T.door) / 1.5) : 0, { secs: 0.01, cine: true });
        /* (R53, R55) the lift he came down in, its number over its shut doors: 1; and as he thinks, it goes up by itself,
           floor by floor, to 5, where the room is */
        if (t >= T.lobby) { const u = t - (T.zv53C4 + 1.0), n = u < 0 ? 1 : Math.min(5, 2 + Math.floor(u / 1.6)); WORLD.liftNum(String(n), n > 1 && n < 5 ? 1 : 0); }
        WORLD.fanAt(t); WORLD.clock('00:12');
      }, post, onEnd);
    }

    /* ---------------------------------------------------------------- D · back up to clear it (R36: made again as the bad
       ending it is; R45 and R46: directed again, and the room kept dark): the lift; the fifth floor, the car's doors sliding
       open, his walk out and down the corridor (his steps, his head's bob), the tubes by 508 failing, the turn into its open
       door; into the dark room, blowing it back step by step until the curtains fall still (a low shot of them hanging still);
       he looks round the dark; its ceiling tube stutters on by itself and holds, flickering, buzzing, over Desmond's bag in
       the aisle; "It's quiet."; and as he stands there it strikes from the window: the light dies, his sight is forced open
       on it coming at him, it throws him out through the doorway into the corridor's far wall; on the floor, his ears
       ringing, 508's door slams shut by itself and the tubes go out; the lobby, shaking, Desmond's room changed all the
       same; a pale morning at the van, the hotel over the street.
       (R52 to R54, Chad, 12 Dec 2026: "the groan is so unemotional, add some pain into it. And the falling down camera can be
       more dramatic. And the ending seems cut off"; "the room looks so lame"; "Add some drama like player shouting 'where
       are you! ' before he gets pushed") DIRECTED AGAIN: no cut on the walk in; after "It's quiet." its television clicks on
       by itself into static, his head snapping to it, then dark; he shouts into the room, "Where are you!"; a woman's whisper
       close behind him, he spins to it, nothing; the wail from the window as the light dies, he whips round and it throws
       him out (his cry of pain) against the corridor's wall with a white flash, down it, over onto his side on the tiles,
       his groan, his eyes closing and opening, 508's door slamming shut across the corridor on its side; the lobby; the
       morning, his answer to Desmond; and his thoughts over the hotel to the end: what he learnt */
    /* (the force striking him in a film, seen in his sight forced open, the door film's way (svDoorFilm): his sight opens
       at t0, the thing comes from `from` at his eye (`eye`), reaches him at tHit and goes on through him for a quarter of a
       second; his sight shuts again by tEnd. Every part a function of the film's clock) */
    function svStrike(t, t0, tHit, tEnd, from, eye) {
      let r = 0;
      if (t >= t0 && t < tEnd) { const a = c01((t - t0) / 0.3), b = 1 - c01((t - (tEnd - 0.25)) / 0.25); r = VISF * Math.min(1 - (1 - a) * (1 - a), b); }
      if (kit && kit.vision) { if (r > 0) kit.vision({ r, moving: true }); else { const q = kit.vision(); if (q && q.held) kit.vision(null); } }
      if (!SV.g) return false;
      const on = r > 0.01;
      SV.g.visible = on;
      if (!on) return false;
      camera.updateMatrixWorld(); camera.getWorldPosition(_svE);
      const v = { r }, P0 = { x: from[0], z: from[2] }, P2 = { x: eye[0], z: eye[2] };
      const dx = P2.x - P0.x, dz = P2.z - P0.z, L = Math.hypot(dx, dz) || 1, P3 = { x: P2.x + dx / L * 1.4, z: P2.z + dz / L * 1.4 };
      let at = null, k = 0, sw = 1;
      if (t >= t0 && t < tHit) { const u = c01((t - t0) / Math.max(0.05, tHit - t0)), e = u * u; at = { x: P0.x + dx * e, z: P0.z + dz * e }; k = 0.6 + 0.4 * u; sw = 1 + 0.9 * e; }
      else if (t >= tHit && t < tHit + 0.28) { const u = c01((t - tHit) / 0.28); at = { x: P2.x + (P3.x - P2.x) * u, z: P2.z + (P3.z - P2.z) * u }; k = 1 - u; sw = 1.9; }
      entityAt(at, k, t, v, sw);
      for (const f of SV.breath) f.sp.visible = false;
      return true;
    }
    function endD(T) {
      const X = LOB.x, Z = LOB.z, PIM = STATION.lift.pim, CAR = STATION.lift.at, DSc = STATION.lift.desmond;
      const CARe = [CAR.x - 0.07, EYE, CAR.z + 0.14], DZ = FL5.z + doorZ(3), D = { x: FL5.x + COR.x1, z: DZ };
      const ZA = [X - 3.25, EYE, Z - 3.5], DS = { x: X - 3.0, z: Z - 4.32 }, ZD = [ZA[0] + 0.12, ZA[1], ZA[2]];
      const BAG = { x: FL5.x + 4.22, z: FL5.z + BAYS[3][1] + 1.0 };     // (b_world.js's dbag: in the aisle between the beds)
      /* (R45: the fifth floor's car, its doors sliding open; the walk out and down the corridor; the last of it, turning into
         508's door; the threshold; his steps in as he blows, toward the window; where he stands when the room falls still) */
      /* (the fifth floor's car read from its own film place: CAR here is the lobby lift's station, whose z1 is no number:
         build 29's first pictures had no camera at all in these shots) */
      const CZ1 = FP.car5.eye[2] + 0.45, C5 = [FL5.x - 0.05, EYE, CZ1 - 0.5], C5at = [FL5.x + 0.05, 1.45, FL5.z + COR.ze + 2.0];
      /* (each leg ends at rest on its cut: measured on build 30 at 2.4 m/s in its middle, a jog; shortened to a walk's 2.
         R60, Chad, 13 Dec 2026: "Option4 cutscene also got this sudden speed issue when walking in the corridor to the room":
         build 33's one take crossed the 11 m from its second point to 508 in under a second, 14 m/s at its worst; now the
         corridor's 17.6 m in three even legs at about 1.85 m/s, a purposeful walk, slowing into the turn at the door) */
      const W1 = [FL5.x + 0.1, EYE, FL5.z + COR.zl - 1.0];
      const N0 = [FL5.x + 0.05, EYE, D.z + 3.3], N1 = [FL5.x + 0.32, EYE, D.z + 1.5], IN0 = [D.x - 0.3, EYE, D.z + 0.12];
      const WA = [FL5.x + 0.14, EYE, W1[2] + (N0[2] - W1[2]) / 3], WB = [FL5.x + 0.12, EYE, W1[2] + (N0[2] - W1[2]) * 2 / 3];
      const S1 = [D.x + 0.45, EYE, D.z + 0.3], S2 = [D.x + 1.15, EYE, D.z + 0.6], S3 = [D.x + 1.5, EYE, D.z + 1.0];
      const WINC = [FL5.x + 5.7, 1.45, D.z + 1.1], BEDS = [FL5.x + 3.6, 0.75, D.z - 0.3];
      /* where it comes from as it strikes, and where it throws him: through the doorway to the corridor's far wall (two
         legs: a straight line from where he stood would go through the wall beside the door) */
      const WIN = [FL5.x + 5.5, 1.15, DZ - 0.6], FROM = [FL5.x + 5.4, 1.4, DZ + 0.2];
      const MIDW = [FL5.x + 1.6, 1.5, DZ + 0.05], WALL = [FL5.x + COR.x0 + 0.3, 1.2, DZ + 0.05];
      /* (R52, Chad, 12 Dec 2026: "the falling down camera can be more dramatic": down the wall to sit, slumped; then over onto
         his side on the tiles, his eye a hand's width off the floor, the corridor on its side, 508's doorway across it) */
      const SLUMP = [FL5.x + COR.x0 + 0.34, 0.62, DZ + 0.08], FLR = [FL5.x + COR.x0 + 0.38, 0.22, DZ + 0.34];
      /* (R53, R54: its television, switched on by itself; the middle of the dark room, where he shouts into it; the whisper
         close behind him, toward the door's corner) */
      const TVA = (WORLD.ROOMS && WORLD.ROOMS.r508 && WORLD.ROOMS.r508.tvAt) || [FL5.x + 3.9, 1.06, D.z + 2.95];
      const TV = [TVA[0], TVA[1], TVA[2]], MID = [FL5.x + 5.2, 1.5, D.z + 0.6], BACK = [D.x + 0.25, 1.4, D.z - 0.9];
      const S4 = [S3[0] - 0.05, EYE, S3[2] + 0.12], S5 = [S3[0] + 0.12, EYE - 0.01, S3[2] - 0.05];
      const DAWN = [X + 2.05, EYE, Z + 4.75], DSd = { x: X + 1.28, z: Z + 4.18 };
      const DSry = faceTo(DS.x, DS.z, ZD[0], ZD[2]), PIMry = faceTo(PIM.x, PIM.z, ZA[0], ZA[2]), DSdry = faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]);
      const keys = [
        keyAt(0, 'desmond', CARe, headAt('desmond', DSc.x, DSc.z, 0.02, 0.15, faceTo(DSc.x, DSc.z, CARe[0], CARe[2])), { cut: true, fp: 63, fd: 52, hold: [headAt('desmond', DSc.x, DSc.z, 0, 0.15, faceTo(DSc.x, DSc.z, CARe[0], CARe[2]))] }),
        keyAt(T.up, 'car5', C5, C5at, { cut: true, fp: 62, fd: 52, flow: true }),
        keyAt(T.out, 'car5', [C5[0] + 0.03, C5[1], C5[2] - 0.35], C5at, { fp: 61, fd: 51, flow: true }),
        keyAt(T.out + 1.3, 'walk5', W1, [FL5.x + 0.3, 1.42, D.z - 2.0], { fp: 62, fd: 52, flow: true }),
        /* (R55's rule kept here too: no cut on the walk; down the corridor and into the turn at 508's door in one take) */
        keyAt(T.out + 3.55, 'walk5', WA, [FL5.x + 0.35, 1.42, D.z - 2.2], { fp: 62, fd: 52, flow: true }),
        keyAt(T.out + 5.8, 'walk5', WB, [FL5.x + 0.38, 1.42, D.z - 2.4], { fp: 62, fd: 52, flow: true }),
        keyAt(T.near, 'walk5', N0, [FL5.x + 0.35, 1.4, D.z - 4.0], { fp: 62, fd: 52, flow: true }),
        keyAt(T.near + 1.15, 'walk5', N1, [D.x + 1.4, 1.32, D.z - 1.6], { fp: 61, fd: 51, flow: true }),
        keyAt(T.room, 'door508', IN0, [D.x + 3.8, 1.25, D.z + 0.5], { fp: 60, fd: 50, flow: true }),
        /* in, blowing it back a breath at a time and stepping after it, toward the window */
        keyAt(T.room + 1.5, 'in508', S1, BEDS, { fp: 60, fd: 50, flow: true }),
        keyAt(T.room + 2.5, 'in508', S2, WINC, { fp: 58, fd: 48, flow: true }),
        keyAt(T.still - 0.01, 'in508', S3, [WINC[0], 1.35, WINC[2]], { fp: 58, fd: 48, flow: true, stop: true }),
        /* (still: the curtains hanging still in the dark, the smoke lying over the floor, from low by the beds' feet, a slow push) */
        keyAt(T.still, 'stillLow', [FL5.x + 3.35, 0.5, D.z + 2.0], [FL5.x + 5.7, 1.1, D.z + 1.0], { cut: true, fp: 62, fd: 52, flow: true }),
        keyAt(T.still + 2.0 - 0.01, 'stillLow', [FL5.x + 3.7, 0.52, D.z + 1.8], [FL5.x + 5.7, 1.1, D.z + 1.0], { fp: 58, fd: 48, flow: true }),
        /* his eyes again, looking round the dark; the ceiling tube stuttering on by itself: the aisle between the beds, Desmond's
           bag on the floor in it; "It's quiet.", to the window */
        keyAt(T.still + 2.0, 'look508', S3, BEDS, { cut: true, fp: 58, fd: 48, flow: true }),
        /* (v35.0: a head's turn takes its time: to the bag a little slower, and up to the window where it comes to rest; back from the set a little slower; to the set and back to the window by the angle, no faster than a frightened man's neck goes) */
        keyAt(T.lit + 0.72, 'look508', [S3[0] + 0.03, S3[1], S3[2]], [BAG.x, 0.62, BAG.z], { fp: 58, fd: 48, flow: true }),
        keyAt(T.zv53D2 - 0.03, 'look508', [S3[0] + 0.06, S3[1], S3[2] - 0.02], WIN, { fp: 60, fd: 50, flow: true, stop: true }),
        /* (R53) its television clicks on by itself into static: his head snaps to it; a slow push in on the hissing screen */
        keyAt(T.tv + 0.02, 'look508', [S3[0] + 0.06, S3[1], S3[2] - 0.02], WIN, { fp: 60, fd: 50, flow: true, stop: true }),
        turnTo(T.tv + 0.52, 'look508', S4, TV, { fp: 56, fd: 46 }),
        keyAt(T.tv + 0.52, 'look508', S4, TV, { fp: 56, fd: 46, flow: true, stop: true }),
        keyAt(T.tvoff, 'look508', [S4[0] + 0.12, S4[1] - 0.01, S4[2] + 0.18], TV, { fp: 50, fd: 42, flow: true, stop: true }),
        /* (R54, his words: "Add some drama like player shouting 'where are you! ' before he gets pushed") the dark again: he
           turns back to the middle of the room and shouts into it */
        keyAt(T.zv53D9 + 0.15, 'look508', S5, MID, { fp: 58, fd: 48, flow: true }),
        keyAt(T.zv53D9 + 0.8, 'look508', [S5[0] + 0.08, S5[1] + 0.01, S5[2]], MID, { fp: 56, fd: 46, flow: true }),
        /* a whisper close behind him: he spins toward it; nothing there */
        keyAt(T.whisp + 0.15, 'look508', [S5[0] + 0.08, S5[1], S5[2]], MID, { fp: 56, fd: 46, flow: true, stop: true }),
        keyAt(T.whisp + 0.6, 'look508', [S5[0] + 0.02, S5[1] - 0.02, S5[2] + 0.04], BACK, { fp: 58, fd: 48, flow: true }),
        keyAt(T.strike - 0.34, 'look508', [S5[0] + 0.0, S5[1] - 0.02, S5[2] + 0.05], BACK, { fp: 58, fd: 48, flow: true, stop: true }),
        /* the wail from the window behind him: he whips round to it as the light dies and it comes */
        turnTo(T.strike + 0.16, 'look508', [S5[0] + 0.05, S5[1], S5[2]], FROM, { fp: 60, fd: 50 }),
        keyAt(T.thrown, 'look508', [S5[0] + 0.1, S5[1], S5[2] - 0.03], FROM, { fp: 58, fd: 48, flow: true, stop: true }),
        /* THROWN (R52): back through the doorway, still facing the room, the lens thrown wide, into the corridor's far wall */
        /* (v35.0: one movement, the blow, the flight round through the doorway, the wall: `flung`) */
        ...flung('thrown', T.thrown, T.wall, [S5[0] + 0.1, S5[1], S5[2] - 0.03], MIDW, WALL, FROM, [FL5.x + 4.5, 1.7, DZ + 0.3], [[58, 48], [82, 70], [64, 54]]),
        keyAt(T.wall, 'thrown', WALL, [FL5.x + 4.5, 1.7, DZ + 0.3], { fp: 64, fd: 54, ease: 'lin', flow: true, stop: true }),
        /* down the wall: his legs go, his head drops, he slides down to sit slumped against it */
        /* (v35.0: one slide: it stopped dead half way down and began again) */
        keyAt(T.wall + 0.55, 'slide', [WALL[0] + 0.02, 0.95, WALL[2] + 0.02], [FL5.x + 3.2, 0.95, DZ + 0.25], { fp: 63, fd: 53, flow: true }),
        keyAt(T.floor, 'slide', SLUMP, [FL5.x + 2.2, 0.3, DZ + 0.1], { fp: 63, fd: 53, flow: true }),
        /* and over onto his side on the tiles (the roll in `post`), the corridor on its side, 508's doorway across it */
        keyAt(T.floor + 0.4, 'floor', FLR, [FL5.x + 2.0, 0.42, DZ], { fp: 64, fd: 54, ease: 'in' }),
        keyAt(T.lobby - 0.01, 'floor', [FLR[0] + 0.01, FLR[1] - 0.01, FLR[2] - 0.02], [FL5.x + 2.0, 0.5, DZ], { fp: 60, fd: 50 }),
        keyAt(T.lobby, 'desmond', ZD, headAt('desmond', DS.x, DS.z, 0.02, 0.15, DSry), { cut: true, fp: 48, fd: 44, hold: [headAt('desmond', DS.x, DS.z, 0, 0.14, DSry)] }),
        keyAt(T.pm53D1 - 0.25, 'pim', ZA, headAt('pim', PIM.x, PIM.z, -0.02, 0.15, PIMry), { cut: true, fp: 50, fd: 44, hold: [headAt('pim', PIM.x, PIM.z, 0, 0.16, PIMry)] }),
        keyAt(T.morning, 'desmond', DAWN, headAt('desmond', DSd.x, DSd.z, 0.02, 0.15, DSdry), { cut: true, fp: 46, fd: 42, hold: [headAt('desmond', DSd.x, DSd.z, 0, 0.14, DSdry)] }),
        /* (R52, Chad: "the ending seems cut off ... Say something more? Like how the player learnt a lesson today?") his
           thoughts over the hotel from across the street, the lens rising slowly up its floors to the fifth */
        keyAt(T.street, 'street', [X - 1.0, 1.55, Z + 10.5], [X + 0.8, 6.4, Z + 2.5], { cut: true, fp: 60, fd: 50, flow: true }),
        keyAt(T.end, 'street', [X - 0.7, 2.3, Z + 9.6], [X + 0.8, 9.0, Z + 2.5], { fp: 56, fd: 46, flow: true })
      ];
      /* (the lens: his walk's bob down the corridor and into the room; R52: a hard shake as he hits the wall, a jolt as his
         head meets the floor, a small one as the door slams; his head dropping as he slides, then over on his side; and on the
         floor his breath shaking the picture) */
      const WALK = [[T.out + 0.3, T.room + 0.25, 1.0, 1.95], [T.room + 0.25, T.still, 0.45, 1.4]];   // (R60: one walk, the steps' own pace)
      const post = (t) => {
        const [r1, p1] = shakeOf(t - T.wall, 0.16, 1.1), [r2, p2] = shakeOf(t - (T.floor + 0.4), 0.07, 0.55), [r3, p3] = shakeOf(t - (T.slam + 0.3), 0.03, 0.5);
        const [r4, p4] = shakeOf(t - (T.tv + 0.02), 0.02, 0.35), B = walkBob(t, WALK);
        const fall = t >= T.wall && t < T.lobby ? (t < T.floor ? -0.2 * smo(c01((t - (T.wall + 0.1)) / (T.floor - T.wall - 0.1)))
                    : -0.2 - 1.05 * c01((t - T.floor) / 0.4) * c01((t - T.floor) / 0.4) + 0.06 * Math.sin(c01((t - (T.floor + 0.4)) / 0.5) * Math.PI) * (t > T.floor + 0.4 ? 1 : 0)) : 0;
        const pant = t >= T.floor + 0.4 && t < T.lobby ? 0.007 * Math.sin(t * 4.6) : 0;
        camera.rotation.z += r1 + r2 + r3 + r4 + B.roll + fall; pitch.rotation.x += p1 + p2 + p3 + p4 + B.pitch + pant; yaw.position.y += B.y; yaw.rotation.y += B.yaw;
      };
      const onEnd = () => { EDGE.film = false; edgeK(0); if (SV.g) SV.g.visible = false; WORLD.mist508(0, 0); WORLD.tv508(0, 0);
                            if (kit && kit.chill) kit.chill(0, { secs: 0 });
                            if (kit && kit.vision) { const q = kit.vision(); if (q && q.held) kit.vision(null); } };
      /* (R46) the room dark from the fifth floor's far end on; its ceiling tube stuttering on by itself after it falls still,
         till its television comes on; (R53) the static's cold light, a few frames at a time while the screen is lit */
      const LITW = flickWins('D', T), tvLit = (t) => t >= T.tv && t < T.tvoff && (Math.sin(t * 53.0) + Math.sin(t * 31.0 + 1.3)) > -0.7;
      return stubFilm('endD', keys, [[0, 'LOBBY'], [T.up, 'HALL'], [T.near, 'DARK508'], [T.lit, (t) => (flickOn(t, LITW, 5321) ? 'FLICK508' : 'DARK508')],
                                     [T.tv, (t) => (tvLit(t) ? 'TV508' : 'DARK508')], [T.tvoff, 'DARK508'], [T.lobby, 'LOBBY'], [T.morning, 'DAWN']], (t) => {
        hideF(cast.pim); hideF(cast.desmond); hideF(cast.lily); chatOff();
        if (t < T.up) talkF(cast.desmond, DSc.x, DSc.z, faceTo(DSc.x, DSc.z, CARe[0], CARe[2]), t, T, ['ds53D1'], { talk: null });
        else if (t >= T.lobby && t < T.morning) {
          talkF(cast.desmond, DS.x, DS.z, DSry, t, T, ['ds53D4'], { talk: null });
          /* (she speaks in her rest take, as Desmond does in every close single: in her talking take her right elbow pressed
             1.5 cm into her side at the foot of her single, the arm measure on build 26, at 29.0 s) */
          talkF(cast.pim, PIM.x, PIM.z, PIMry, t, T, ['pm53D1'], { talk: null });
        } else if (t >= T.morning && t < T.street) talkF(cast.desmond, DSd.x, DSd.z, DSdry, t, T, ['ds53D5'], { talk: null });
        /* the fifth floor's doors: shut as the car arrives, sliding open */
        WORLD.liftDoors(5, t < T.up || t >= T.lobby ? 1 : smo(c01((t - (T.up + 0.3)) / 1.2)));
        if (t >= T.up && t < T.lobby) WORLD.liftNum('5', t < T.up + 0.6 ? 1 : 0);
        /* 508's door: ajar as they left it, pushed wide as he goes in, slamming shut by itself (0.12 s), shut again by the lobby */
        WORLD.doorOpen(5, 508, t >= T.up && t < T.lobby ? (t < T.slam + 0.3 ? 0.62 + 0.38 * smo(c01((t - (T.room - 0.6)) / 0.8)) : 1 - c01((t - (T.slam + 0.3)) / 0.12)) : 0);
        /* the curtains: blown about as he blows his way in; still; (R53) breathing in and out by themselves after his shout;
           then blown in at him as it comes from the window */
        WORLD.curtainsAt('r508', t >= T.room && t < T.still ? 0.8 * (0.5 + 0.5 * Math.sin(t * 3)) : t >= T.strike && t < T.lobby ? c01((t - T.strike) / 0.4) * (0.9 + 0.1 * Math.sin(t * 7))
                                 : t >= T.zv53D9 && t < T.strike ? 0.14 * (0.5 + 0.5 * Math.sin((t - T.zv53D9) * 1.6)) : 0, t);
        /* (R53) the thing's smoke lying over the floor: thin as he blows his way in, settling as the room falls still,
           thickening from his shout to the strike */
        WORLD.mist508(t >= T.room && t < T.lobby ? (t < T.zv53D9 ? 0.45 + 0.15 * c01((t - T.still) / 3.0) : 0.6 + 0.4 * c01((t - T.zv53D9) / 2.0)) : 0, t);
        /* (R53) its television: static while it is on, its own flicker */
        WORLD.tv508(t >= T.tv && t < T.tvoff ? (tvLit(t) ? 1 : 0.4) : 0, t);
        /* the corridor's tubes: those by 508 failing as he comes, every one flickering and going out after the slam (each its
           own beat), on again for the lobby */
        const F = WORLD.FLOORS[5];
        if (F) for (let i = 0; i < F.tubes.length; i++) { const near = F.tubes[i].z < D.z + 5.5;
          WORLD.tubeK(5, i, t >= T.slam + 0.5 && t < T.lobby ? (t < T.slam + 1.3 + 0.2 * i ? (Math.sin(t * 34 + i * 2.1) > 0.2 ? 1 : 0.08) : 0.05)
                          : t >= T.up && t < T.lobby && near ? (tubeStutter(t, 5331 + i) ? 1 : 0.06) : 1); }
        svStrike(t, T.strike + 0.02, T.thrown, T.thrown + 0.6, FROM, S5);
        EDGE.film = true; edgeK(Math.max(edgeOf(t - (T.thrown + 0.02), 0.95), edgeOf(t - T.wall, 0.85)));
        if (kit && kit.press) kit.press(t >= T.room && t < T.still ? 0.55 : t >= T.tv && t < T.strike ? 0.3 + 0.25 * c01((t - T.zv53D9) / 2.0) : t >= T.strike && t < T.lobby ? 0.75 * (1 - 0.55 * c01((t - T.slam) / 2.0)) : 0, { cine: true });
        /* (R53) the cold of the room: his sight's edges blurred and blue, the colour drained, from the threshold to the lobby */
        if (kit && kit.chill) kit.chill(t >= T.room && t < T.lobby ? 0.5 * c01((t - T.room) / 1.5) : 0, { secs: 0.01, cine: true });
        WORLD.fanAt(t); WORLD.clock(t < T.morning ? '00:15' : '06:25');
      }, post, onEnd);
    }

    const END_PICS = { A: endA, B: endB, C: endC, D: endD };
    function picEnd(k, T) { return END_PICS[k](T); }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, door: picDoor, lift: picLift },
      end: picEnd,
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit }),
      people: () => people, shot: () => F1.shot
    };
    /* ================================================================ THE FRAME, AND THE STAGE HANDED TO THE ENGINE
       (masters/v31.0/parts/d_play.js; from episode 5 chapter 2's) */
    const wallClock = { t: 0 };
    let lastWall0 = 0, lastWall = 0, pausedAt = 0;

    /* the decision's anchor (the engine's pile): the lobby's lift, where the question opens as its doors do (c_play.js
       liftBegin), never by walking up to it; the pile is live only while the question stands, so a decision stepped back
       from is opened again there (a press on the lift's panel) */
    const INTERACT_R = 2.6;
    const PILE_POS = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const _ndc = new THREE.Vector3();
    const pileLive = () => decOpen && phase === 'lift';
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, PILE_POS.y + 1.0, PILE_POS.z).project(camera); }
    function pileInView() { if (!pileLive()) return false; const n = pileScreen(); return n.z < 1 && Math.abs(n.x) < 1.1 && Math.abs(n.y) < 1.1; }
    function pointerHitsPile() { return pileLive() && pileDist() < INTERACT_R; }
    function interactPile() { if (!pileLive() || getState() !== 'play') return false; openDecision(); return true; }

    /* THE FRAME (episode 4's): the chapter's clock runs in play only; a voice plays on under a panel while the clock
       stands still, so its booking comes forward by the time the panel was up, as far as the voice's own end (e3c3's
       v21.21 law); the saved phase is applied on the first frame of play, never before (v9.3) */
    function updateNotes(dt, t) {
      const st = getState();
      const now = wallNow(), raw = lastWall0 ? Math.max(0, now - lastWall0) : 0, wdt = Math.min(0.25, raw); lastWall0 = now;
      wallClock.t += wdt;
      worldFrame(wdt, st);                                     // (the world's hook: its people and their levels)
      fxTick(wdt, st);                                         // (the play's drawn things: c_play.js)
      if (st !== 'play') { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
      if (pausedAt) { const away = Math.max(0, now - pausedAt); pausedAt = 0;
        if (speak.voiceTo > dayClock.t) { const cut = Math.min(away, speak.voiceTo - dayClock.t); speak.until -= cut; speak.voiceTo -= cut; } }
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }
      runTodo(); runSpeak(); runQueue();
      storyTick(Math.min(0.25, wdt));
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    function snap() { return { phase, story: storySnap() }; }
    function restore() {}
    /* A SAME-CHAPTER REPLAY never runs build() again: everything a run changes is put back here (v8.1) */
    function reset() {
      phase = null; booted = false; dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      dayClock.t = 0; wallClock.t = 0; lastWall0 = 0; lastWall = 0; pausedAt = 0;
      storyReset(); worldReset();
    }

    /* what he cannot walk through: every solid of the place, a column from the floor (v5.03) */
    var BX53 = null;   // (each solid's box in the list the engine reads: var, so b_world.js's doors may ask before this part has run)
    function blockers() {
      const out = []; BX53 = new Map();
      /* (a solid taken off the floor before this list is made, put below it at -5 (a door already open, the force not yet
         there), is no column: read as one it stood 1.4 m tall where it had been, and the fifth floor's lift, open from its
         first frame, held him in its car after a Continue: build 9's walk harness, the fifth floor's ground) */
      for (const s of solids) { s.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(s);
        if (bb.max.y < 0) bb.makeEmpty(); else { bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); }
        out.push(bb); BX53.set(s, bb); }
      return out;
    }
    /* A SOLID TAKEN OFF THE FLOOR OR PUT BACK after the build (a door opened, a lift's doors, the force in 508's doorway): its box in the engine's
       list changed in place (the engine reads the list itself, never a copy: main.js BLOCKERS); `gone` empties it (no point is
       in an empty box, and the engine passes empty ones by) */
    function reblock(s, gone) { const bb = BX53 && BX53.get(s); if (!bb) return;
      if (gone) { bb.makeEmpty(); return; }
      s.updateWorldMatrix(true, false); bb.setFromObject(s); if (bb.max.y < 0) { bb.makeEmpty(); return; } bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); }

    function dispose() {
      alive = false;
      /* (R50, F1: the world's hook given back while it is the head) */
      if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR;
      flRestore(true);                                         // (the hands' root as the engine had it, his arms given back: c_play.js R17)
      const geos = new Set(), ms = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) ms.add(m);
      });
      scene.remove(world);
      for (const o of owned) { if (o.parent) o.parent.remove(o); if (o.dispose) o.dispose(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of ms) {
        for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) if (m[k] && m[k].dispose) m[k].dispose();
        m.dispose();
      }
      for (const m of mats) m.dispose();
      for (const t of madeTex) if (t && t.dispose) t.dispose();
      world.clear();
      S = null;
    }

    worldPhase('room', false);
    return (S = {
      world, noteTex, blockers: blockers(),
      /* true only once every model is unpacked and every body that has landed is set up, so all of it is done under the
         curtain and warmed before the black lifts (episode 4 chapter 4's R51; v14.15) */
      ready: () => worldReady(),
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      skyAt: () => worldSkyAt(),
      arrivals: ARRIVALS, keepIn: KEEP, grounds: GROUNDS, groundAt: flatGround, pileVia: PILE_VIA,
      get phase() { return phase; },
      setPhase, applyPhase,
      warmPhase: (p) => warm(String(p || 'room').split(':')[0]),      // (under Continue's card: seam 118)
      presets: PRESETS,
      /* (Spirit Vision opened or shut by the player: c_play.js onVision) */
      onVision,
      plan: { FL3, FL5, LOB, R214, COR, BAYS, CAR, RIN, LB, COUNTER, ST, STATION, SPOT, FILMPLACE, WORLD },
      /* (the body probes' handle: feetscan, jointscan, clipscan, headturn read the cast and every person by it) */
      dbg: { cast, people, clocks: {}, fn: { rest, take, pose, hold, put, gaze, walkTo, blow }, back, BK, THREE,
        /* where the lens is and where it looks (a probe's read: the films' framing measured, never guessed) */
        cam: () => { camera.updateMatrixWorld(true); const e = camera.matrixWorld.elements;
          return [e[12], e[13], e[14], -e[8], -e[9], -e[10], camera.fov, camera.aspect].map(v => +v.toFixed(3)); } },
      info: () => ({ phase, mark: mark(), t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], until: +speak.until.toFixed(2),
                     pending: speak.pending ? speak.pending.name : null, applied: booted, busy: play.busy, decOpen, story: storySnap(), world: WORLD.state() }),
      sayLine, queueLine, queueFn, queueGap, dayClock, after,
      /* (a probe's handle on the script as the chapter holds it) */
      script: { SECS, LINES, SAID, VOICED },
      films: FILMSAPI,
      /* (v35.0, the hundred-and-eleventh seam, z_tail.js LIFE53) whom or what the films' focus goes to by name: one of the cast; the bulbs on the spirit house's eaves */
      filmHead: (n) => (cast[n] ? cast[n].group : n === 'spirit' ? [LOB.x + 3.4, 1.62, LOB.z + 4.3] : null),
      hotspots: worldHotspots(hotspots),
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }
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
    fade(T.wall, T.wall + 0.05, 0, 0.5, '#ffffff');
    fade(T.wall + 0.05, T.wall + 0.35, 0.5, 0, '#ffffff');
    fade(T.lobby - 1.0, T.lobby - 0.1, 0, 1);
    fade(T.lobby - 0.1, T.lobby + 0.6, 1, 0);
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
    fade(T.wall, T.wall + 0.05, 0, 0.6, '#ffffff');
    fade(T.wall + 0.05, T.wall + 0.4, 0.6, 0, '#ffffff');
    fade(T.floor + 1.3, T.floor + 1.55, 0, 0.85);
    fade(T.floor + 1.55, T.floor + 1.95, 0.85, 0);
    fade(T.floor + 2.75, T.floor + 3.0, 0, 0.9);
    fade(T.floor + 3.0, T.floor + 3.4, 0.9, 0);
    fade(T.lobby - 1.1, T.lobby - 0.1, 0, 1);
    fade(T.lobby - 0.1, T.lobby + 0.6, 1, 0);
    fadeOut(T.black - 0.8, T.end - 0.1, 'u53mendD');
    fadeOut(T.black, T.end - 0.1, 'u53bdawn');
  }

  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v31.0/parts/z_tail.js:
     the plan's 5 and 10): the opening, the door and the lift; their pictures are the stage's (c_yfilm.js, reached as
     api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a measured take moves everything after it
     (v5.15). Every line a literal cue the warm scan can read (v10.2), none past its film's last track (v12.3) */

  /* THE OPENING · "Two Stars" (the plan's 5, beat 1): his voice over black; the street at night, the hotel, the spirit
     house; through the glass, the lobby; the lift; his room; the window and the far chedi; play in his room */
  const OP53 = (() => {
    /* (R10, 10 Dec 2026: the street from the first frame, its black lifting in 1.2 s under his first line: v7.7, no long
       black, where it had been 4.9 s of it; the lift's shot 6 s, the number climbing, then its doors opening slowly on the
       third floor's corridor as its lights stutter on) */
    const T = tl(0, [['@street'], [0.9], ['zv53o1', 0.6], [2.2], ['@spirit'], [0.6], ['zv53o2', 0.8], ['@glass'], [3.6], ['@lift'], [6.0],
                     ['@room'], [1.6], ['zv53o3', 0.8], ['@window'], [3.4], ['@black']]);
    T.end = T.black + 1.3;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = OP53, F = stage.films.films.open(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(T.street, T.street + 1.2, 1, 0);                                   // (R10: the street lifting out of black under his first line)
    /* M1 from the black's first second, under his first line (v21.13: music under every film; e5c2's R61) */
    sfx(0.3, 'u53m1open', 1);                                                // M1 Two Stars: an ordinary night far from home (R58: the music up where it is heard, about -19 dBFS on a phone with nobody speaking: tools/probes/mixrender.mjs)
    sfx(T.zv53o1, 'zv53o1', 1);                                              // "By then I had been cultivating for ten years."
    /* THE STREET AT NIGHT: the town's own sounds, then the lobby through the glass, the lift, his room */
    sfx(T.street, 'u53bstreet', 0.4);                                        // the town at night: gecko, insects, a far karaoke
    sfx(T.street + 1.2, 'u53moto', 0.45);                                    // a motorbike passing
    sfx(T.spirit + 0.4, 'u53gecko', 0.45);                                   // the gecko by the spirit house
    sfx(T.spirit + 2.6, 'u53dog', 0.3);                                      // a dog far off
    sfx(T.glass - 0.3, 'u53blobby', 0.35);                                   // the lobby through the glass
    sfxFade(T.glass, T.glass + 1.6, 'u53bstreet');
    sfx(T.lift - 0.1, 'u53blift', 0.35);                                     // the car going up, the numbers climbing
    sfxFade(T.lift, T.lift + 1.2, 'u53blobby');
    sfx(T.lift + 0.9, 'u53click', 1);                                        // the number clicking over to 2
    sfx(T.lift + 1.8, 'u53click', 1);                                        // and to 3
    sfx(T.lift + 2.8, 'u53ding', 1);                                         // the third floor
    sfx(T.lift + 3.0, 'u53lopen', 0.75);                                     // (R10) the doors sliding open, slowly
    sfx(T.lift + 3.35, 'u53tube', 0.5);                                      // (R10) the corridor's tubes stuttering on, far to near
    sfx(T.lift + 4.15, 'u53tube', 0.42);
    sfx(T.room - 0.5, 'u53latch', 1);                                        // his room's door
    sfxFade(T.lift + 2.6, T.lift + 3.4, 'u53blift');
    sfx(T.room, 'u53broom', 0.45);                                           // the window unit's rattle
    sfx(T.window + 0.8, 'u53gecko', 0.6);                                    // the gecko outside his window
    sfxFade(T.black, T.end - 0.1, 'u53broom');
    sfxFade(T.black - 1.0, T.end - 0.1, 'u53m1open');                         // (the music fades with the picture: v14.1)
    sfx(T.zv53o2, 'zv53o2', 1);                                              // "We had organised a temple trip with devotees. ..."
    sfx(T.zv53o3, 'zv53o3', 1);                                              // "Everyone got their rooms and settled in."
    fade(T.black, T.end - 0.2, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* THE DOOR (the plan's 5, beat 5): from play, unskippable the first time (c_play.js openDoor508: kit.film's noSkip); the
     key, the door, the force, his line, the chant through him, the first blow, his line, Desmond; play takes it facing the
     door (BACK AWAY) */
  const DR53 = (() => {
    /* (R20: the key a card: the door opens at 2.55 s, after the card is held to the reader (c_yfilm.js CARD53: the tap at
       0.9, the beep and the lamp at 1.05, the bolt at 2.07) and the lever's turn) */
    /* (R24: his sight forced open for a moment as it comes out at him, T.visOn to T.visOff; it hits him at T.hit; his first
       line on seeing it, "For the first time, I'm not able to make out fully what it is.", once the shove has settled) */
    /* (R41: his grunt as it hits him, T.hit, before his line: the line 0.25 s later than it was, clear of the grunt) */
    const T = tl(2.55, [['@open'], [1.8], ['@force'], [1.95], ['zv53e1', 0.5], ['zv53d1', 0.6], ['@chant'], [2.6], ['@blow'], [0.6], ['zv53d2', 0.4], ['ds53d1', 0.4],
                       ['@gather'], [1.8], ['@stop']]);
    T.end = T.stop + 0.2;
    T.visOn = T.force - 0.18; T.hit = T.force + 0.42; T.visOff = T.force + 0.95;
    return T;
  })();
  function filmDoor(c, s, api) {
    const { tr, step, sfx, sfxFade, rawK, stage } = api, T = DR53, F = stage.films.films.door(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    /* (R26: the film's own music (M11): its first 4.2 s taken off at encode (picks.json), so its swell lands as the force
       comes out (T.force), faded out under the gathering as play's beds take over) */
    sfx(0.55, 'u53mdoor', 1);                                                // (R58: the music up where it is heard, about -19 dBFS on a phone with nobody speaking: tools/probes/mixrender.mjs)
    sfxFade(T.gather, T.end, 'u53mdoor');
    sfx(0.85, 'u53card', 0.6);                                               // (R20) the card on the reader: tap, beep, the lock's motor, the bolt
    sfx(T.open - 0.2, 'u53latch', 0.55);                                     // the lever, the door swinging in
    sfx(T.visOn, 'u53vison', 0.75);                                         // (R24) his sight forced open as it comes
    sfx(T.force - 0.15, 'u53rush', 0.85);                                    // THE FORCE: it comes out of the room at him
    sfx(T.visOn + 0.05, 'u53wail', 0.9);                                    // (R24) its own voice: a woman's wail, rushing at him
    sfx(T.force, 'u53roar', 0.7);
    sfx(T.hit, 'u53hit', 0.95);                                              // (R24) it hits him: the shove
    sfx(T.hit + 0.02, 'zv53g3', 1);                                          // (R41) "Agh!": his grunt as it lands
    sfx(T.visOff - 0.25, 'u53visoff', 0.6);                                  // (R24) and his sight closes again
    /* (R24) what the hit costs: Sanity (never under 25 from it, as in play), and the phone buzzed */
    step(T.hit, () => { const K = api.kit; if (!K) return;
      const san = K.stat ? K.stat('sanity') : NaN;
      if (K.award && Number.isFinite(san) && san > 25) K.award('sanity', -Math.min(6, san - 25));
      if (K.buzz) K.buzz([90, 40, 140]); });
    sfx(T.force + 11.4, 'u53roar', 0.7);                                     // (a second pass: the roar holds to the end)
    sfx(T.force + 0.4, 'u53heart', 0.6);
    /* (R26: a sting as he first sees it, under his line) */
    sfx(T.zv53e1 - 0.35, 'u53ssee', 0.7);
    sfx(T.zv53e1, 'zv53e1', 1);                                              // (R24) "For the first time, I'm not able to make out fully what it is."
    sfx(T.zv53d1, 'zv53d1', 1);                                              // "It did not welcome me. It was chasing me away."
    sfx(T.chant, 'u53chant', 0.6);                                           // the chant through him (R24: a soft whispered murmur; wordless, never captioned)
    sfx(T.blow, 'u53blow', 0.9);                                             // he blows
    sfx(T.blow + 0.2, 'u53push', 0.75);                                      // and it is pushed back
    sfx(T.blow + 0.15, 'u53shriek', 0.8);                                    // (R24) its cry as it is thrown back
    sfxFade(T.gather, T.end, 'u53roar');                                     // (play's own beds take over: c_play.js bedsTick)
    sfxFade(T.gather, T.end, 'u53chant');
    sfx(T.zv53d2, 'zv53d2', 1);                                              // "I was not choosing the words; they simply came out."
    sfx(T.ds53d1, 'ds53d1', 1);                                              // "Brother...!"
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* THE LIFT (the plan's 5, beat 7): the doors close, the roar cut dead; his line; Desmond's question, his answer; the numbers
     down; the lobby; the decision opens from the lift (c_play.js liftBegin) */
  const LF53 = (() => {
    const T = tl(0.8, [['zv53l1', 0.8], ['ds53l1', 0.5], ['zv53l2', 0.6], ['@down'], [3.2], ['@lobby'], [2.2], ['@stop']]);
    T.end = T.stop + 0.2;
    return T;
  })();
  function filmLift(c, s, api) {
    const { tr, step, sfx, sfxFade, rawK, stage } = api, T = LF53, F = stage.films.films.lift(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    sfx(0.0, 'u53lshut', 0.65);                                              // the doors close: the roar cut dead
    sfx(0.3, 'u53breath', 0.6);                                              // his breath
    sfx(0.6, 'u53blift', 0.35);                                              // the car going down
    sfx(T.zv53l1, 'zv53l1', 1);                                              // "The moment the doors closed, the pressure was gone."
    sfx(T.ds53l1, 'ds53l1', 1);                                              // "Brother... what was that?"
    sfx(T.zv53l2, 'zv53l2', 1);                                              // "I don't know. But whatever it is, it doesn't want us there."
    sfx(T.down + 0.2, 'u53click', 1);                                        // the numbers counting down
    sfx(T.down + 1.0, 'u53click', 1);
    sfx(T.down + 1.8, 'u53click', 1);
    sfx(T.down + 2.6, 'u53click', 1);
    sfx(T.lobby - 0.3, 'u53ding', 0.5);                                      // the lobby
    sfx(T.lobby, 'u53lopen', 0.5);
    sfxFade(T.lobby, T.lobby + 1.0, 'u53blift');
    /* (R56: from the doors closing, not at the film's end: the ride down had no music; its low note now carries the lift down
       to the lobby, and play's own (his room's music under the question, c_play.js bedsTick) comes in as the film ends) */
    sfx(0.3, 'u53mlift', 1);                                                 // M4: one low note under the ride down and the question (R58: the music up where it is heard, about -19 dBFS on a phone with nobody speaking: tools/probes/mixrender.mjs)
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E5C3.md 2, "Strength of the hand"): the
     engine's hundred-and-eleventh seam (src/films/over.mjs has every word of it). Laid on the lens only while a picture is drawn: every shot, turn, line and second is as it was.
     Small before the hotel, NONE at 508's door (his own staging: R10, R18), the most in the lift, where the fear arrives after the danger; ending A steadier from place to place until the lens nearly rests; ending B warm and near; C and D are his (R45, R46, R53 to R55, R59, R60): a hand only where their lens stands and somebody talks,
     never in the walked corridor, in 508 or in the throw. The town in his window is his (R16, R20, R23): no look on it.
     The focus is on whoever is near; and once on a thing nobody points at: the spirit house with its bulbs, the hotel gone soft behind it. (A pull from there through to the lobby's glass was tried: on a phone's page the glass is not in that picture, and nothing in it was left sharp.) */
  const LIFE53 = (() => {
    const O = OP53, A = END53.A, C = END53.C, X = END53.D, still = { hand: 0, float: 0, focus: null, place: 0, look: null }, talk = { hand: 0.5, float: 1, focus: true, place: 6 };
    return {
      intro: { hand: 0.6, float: 1, look: { name: 'street', k: 0.4 }, focus: [[0, null], [O.spirit, { on: 'spirit', k: 0.8 }], [O.glass, null]], at: [[O.glass, { look: 'film' }], [O.lift, { look: 'film', hand: 0.3, float: 0 }], [O.room, { look: 'film' }], [O.window, { hand: 0.3, look: 'plain' }]] },      // (in the lift's car the lens stands dead before the doors: the lit line between them as they part is the picture)
      door: 0,
      lift: { hand: 1, float: 1, focus: true, place: 6, look: 'film' },
      endA: { hand: 0.8, float: 1, focus: true, place: 6, look: 'film', at: [[A.r214, { hand: 0.65 }], [A.window, { hand: 0.45, look: 'plain' }], [A.dawn, { hand: 0.4 }], [A.ds53A4, { hand: 0.4, float: 0 }], [A.zv53A6, { hand: 0.3 }]] },      // (while he stands before the lobby's clock the lens does not sway: the clock stood at the picture's edge, and slid out of it and back)
      endB: { hand: 0.6, float: 1, focus: true, place: 6, look: 'film' },
      endC: Object.assign({}, talk, { at: [[C.up, still], [C.lobby, talk]] }),
      endD: Object.assign({}, talk, { at: [[X.up, still], [X.lobby, talk]] })
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c3 = Object.assign(DATA, {
    build,
    intro,
    films: { door: filmDoor, lift: filmLift },
    filmLife: LIFE53,
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
