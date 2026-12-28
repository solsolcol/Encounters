/* Episode 5 · Chapter 4 · "The Thing In The Tree"
   ---------------------------------------------------------------------------
   THE FOURTH CHAPTER OF CASE FILE 5, "The Signal And The Translator": S1·19, case seven, TEN YEARS into his cultivation.
   An outing with the devotees, around ten of them; after dinner at Changi Village someone suggests walking to the outside
   of Old Changi Hospital. They keep to the public road. He leads from the front; his mouth begins chanting on its own and
   he blows forward where the dark is heavy: "Chant. Blow. Keep moving." On the way back one devotee stops under a large
   tree, stares up into it and says it out loud: "eh, there is something sitting on the tree". "Don't look, just walk."
   The next morning that devotee has a high fever; holy water, and a doctor.

   THIS FILE IS GENERATED (masters/v32.0/assemble.py, from masters/v32.0/parts/*.js and the script,
   masters/v32.0/script/lines.json): edit the parts and the script and assemble again, never this file.
   docs/V32.0-E5C4-PLAN.md is the design (its 0 Chad's words, the contract; its 4 the creative direction; its 5 the
   storytelling direction; its 8 the story beat by beat and every line; its 9 the two games; its 10 the decision; its 11
   the four endings; its 12 the lesson card; its 13 the films; its 14 the sound); docs/V32.0-E5C4-BUILD.md is where the
   build stands (read it first).

   CHAD'S DIRECTION (14 Dec 2026, the plan's R2 and R4, his five taps): "Build it, show me when whole"; the four answers
   kept; the walk back's game KEEP THEM WALKING; the lesson card AMANASIKARA (MN 20); two new men, Jason and Ryan.

   THE THREE LAWS (the plan's 4.2; every scene, shot, sound and rule of play obeys them):
     1 THE GAME NEVER LOOKS EITHER. What is in the tree is never a figure on screen, never a face, never named. It is its
       shadow on the road, six tenths of a second of something dark behind leaves in one ending, and a patch Spirit Vision
       cannot make clear.
     2 IT DOES NOTHING. Nothing attacks anyone. Every harm in the chapter comes from people looking, pointing, calling
       out and running.
     3 WARM, THEN DARK, THEN MORNING. The village's light and noise; the road; full morning sun.

   FAIRNESS (the standing rule: no practice and no practitioner is ever the villain; nor a person of the place): nobody in
   any ending is angry with him or with Ryan; Jason is curious, never mocked for it; the old hospital is a real place
   seen from the public road only, its popular ghost stories never told as fact (docs/research/V32.0-CHANGI.md).
   WHAT COMES THROUGH HIM is a chant in his own voice that he does not choose, never captioned (its words are not his to
   tell), and a breath, gold when he blows (his word for the last chapter's, R24 there). Grandmaster Pho is not in this
   chapter.

   EVERY ENDING STOPS THE NEXT DAY, at his door or on his balcony: nothing of what the practice becomes is shown. */

(() => {
  'use strict';

  let S = null;

  /* ---------------------------------------------------- the light (painted, never a lamp added on screen: v15.1)
     The looks of the plan's 4.4, each the sky, the fog and the three global lights; the places' own light is painted
     (b_world.js: the lamps' pools, the tubes, the signs). WARM, THEN DARK, THEN MORNING (Law 3): the hawker centre's
     tubes and the car park's lamps; a road of sodium lamps thirty metres apart with real dark between them; darker
     under the tree; darkest at the hill's foot, the sky lit from below; then his flat in full morning sun */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  /* THE VILLAGE'S EDGE at twenty to ten: the hawker centre's white tubes behind them, warm lamps over the car park */
  const VILLAGE = sky({
    stops: [[0.00, '#3a3038'], [0.44, '#3e3440'], [0.50, '#5c4a4c'], [0.53, '#4a4048'], [0.60, '#2e2c40'], [0.80, '#1a1e34'], [1.00, '#0e1226']],
    bg: 0x181a26, fog: [0x24212a, 0.008],
    hemi: [0xfff0d8, 0x3a3430, 0.66], key: [0xffe6c0, 0.5, -1.2, 3.0, 2.4], fill: [0x7a88b0, 0.22],
    vmHemi: [0xfff0d8, 0x3a3430, 0.66], vmKey: [0xffe6c0, 0.44] });
  /* THE ROAD: sodium lamps far apart, the dark between them real; what the torch finds is all there is */
  const ROAD = sky({
    stops: [[0.00, '#2a2630'], [0.44, '#2c2834'], [0.50, '#40363c'], [0.53, '#34303a'], [0.60, '#222232'], [0.80, '#14182a'], [1.00, '#0a0e1e']],
    bg: 0x0c0d13, fog: [0x121116, 0.015],
    hemi: [0xb8a890, 0x1c1a18, 0.27], key: [0xffa858, 0.2, 1.4, 3.2, 0.6], fill: [0x4a5878, 0.12],
    vmHemi: [0xb8a890, 0x1c1a18, 0.27], vmKey: [0xffa858, 0.18] });
  /* UNDER THE TREE: the crown shuts the sky out; the one lamp's light comes in low from the side */
  const TREE = sky({
    stops: [[0.00, '#201e28'], [0.44, '#22202a'], [0.50, '#2e2a30'], [0.53, '#27252e'], [0.60, '#1a1a28'], [0.80, '#101322'], [1.00, '#080b18']],
    bg: 0x08090d, fog: [0x0c0c10, 0.021],
    hemi: [0xa89880, 0x141312, 0.19], key: [0xff9c48, 0.16, 2.4, 1.6, -1.0], fill: [0x3e4a66, 0.08],
    vmHemi: [0xa89880, 0x141312, 0.19], vmKey: [0xff9c48, 0.14] });
  /* THE HILL'S FOOT: no lamp of its own; the slope black, the sky over the hill lit from below by the airport */
  const HILL = sky({
    stops: [[0.00, '#2c2a36'], [0.44, '#2e2c3a'], [0.50, '#463c44'], [0.53, '#383440'], [0.60, '#242436'], [0.80, '#14182c'], [1.00, '#0a0e20']],
    bg: 0x0a0b11, fog: [0x101014, 0.017],
    hemi: [0x9098b0, 0x161514, 0.2], key: [0x9aa4c4, 0.14, -1.6, 3.0, -0.4], fill: [0x4a5068, 0.1],
    vmHemi: [0x9098b0, 0x161514, 0.2], vmKey: [0x9aa4c4, 0.12] });
  /* THE SAME PLACE AS A FILM SEES IT (28 Dec 2026, two strangers of the film at the stair's foot: "80 to 90 % black"): the same colours, the same hour, a lens that is opened wider: the house, the slope, the path and the far trees are read, and what lights the people is still their own lamps. Given back to the hill's own light on the cut before his own eyes */
  const HILLFILM = Object.assign({}, HILL, {
    stops: [[0.00, '#383544'], [0.44, '#3b3848'], [0.50, '#594c55'], [0.53, '#474250'], [0.60, '#2f2f45'], [0.80, '#1b2038'], [1.00, '#0f142a']],
    bg: 0x0b0c12, fog: [0x15151b, 0.017],
    hemi: [0x9098b0, 0x2a2923, 1.04], key: [0x9aa4c4, 0.66, -1.6, 3.0, -0.4], fill: [0x4a5068, 0.46] });
  /* THE NEXT MORNING, his flat: full sun through the balcony, the first daylight of the chapter */
  const MORNING = sky({
    stops: [[0.00, '#f2e2c4'], [0.10, '#e6dcc8'], [0.30, '#bcd0e0'], [0.60, '#8eb4dc'], [1.00, '#5e94d0']],
    bg: 0xbcd0e0, fog: [0xd6e0e6, 0.0022],
    hemi: [0xfff6e6, 0x8a7a66, 0.98], key: [0xffe4b4, 1.0, 2.2, 2.6, 1.4], fill: [0xa8c0e0, 0.32],
    sun: 0.7,
    vmHemi: [0xfff6e6, 0x8a7a66, 0.98], vmKey: [0xffe4b4, 0.9] });
  const PRESETS = { VILLAGE, ROAD, TREE, HILL, HILLFILM, MORNING };

//@@LINES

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
    id: 4,
    episode: 5,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    /* (the casebook's own title: v23.3) */
    title: 'The Thing In The Tree',
    cardLabel: 'Chapter 4',
    cardTitle: 'The Thing In The Tree',
    /* (mine: the plan writes none; plain words, the opening's own situation) */
    brief: 'You are out for dinner with about ten of your devotees at Changi Village. It is not yet ten o’clock.',
    /* THE DECISION (the plan's 10, Chad's R2: "Keep these four"), at the turning point: the instant after Ryan says it,
       with the thing above them and everyone listening. Its question and its four answers word for word; ranks A best,
       B good, C bad, D worst; not timed. Four KINDS of answer (leave; tend him in place; question the one who saw; show the
       group), all four about how he leads PEOPLE, and four roads to the same place: in all four they get out, the boy is
       ill by morning, and he is bathed with holy water and sent to a doctor. Checked against every earlier decision in the
       plan's 10.
       THE DELTAS are the plan's own (its 10: sanity / awareness / wisdom), D critical.
       EACH `say` is the plan's own line under the card (held to the script's zv54A to zv54D by the assembler).
       EACH `teach` begins with the plan's teaching line (the case file's own sentence), then says plainly what he did in
       that ending: the second part is MINE, added because a lesson that names nothing of the scene "make no sense at all"
       (his R30 of the last chapter); said to him with the build. */
    /* (15 Dec 2026: the question comes at the END of the fight at the tree now, his R26/R28 (9.3.4, THE TURNING POINT):
       its hair on Ryan's shoulders, the nine calling his name behind him. Its words said again for that moment, the four
       answers kept word for word, his "Keep these four" (R2). Mine, R37's default, told in the final report) */
    /* (M9, 16 Dec 2026: "its hair" no longer told the truth of the picture: since his R52 its hold on him is drawn as the dark red
       smoke the objective names, five knots of it on his shoulders and neck, never as hair: v14.2, no line lies) */
    prompt: 'The red smoke is on Ryan’s shoulders and he is still looking up. Everyone is calling his name. What do you do?',
    choices: [
      { k: 'A', text: 'Don’t look. Just walk.',
        d: { sanity: 6, awareness: 6, wisdom: 18 }, verdict: 'best',
        say: 'I told him: don’t look, just walk. And we left.',
        teach: 'If you encounter something you cannot explain, you do not need to acknowledge it. He said one thing to Ryan, looked at nothing himself, and got everyone out from under the tree.' },
      { k: 'B', text: 'Stop everyone. Chant over him right here.',
        d: { sanity: 3, awareness: 6, wisdom: 9 }, verdict: 'good',
        say: 'I stopped to help him, under the very thing he was staring at.',
        teach: 'And most importantly, we left. He was right to help Ryan, but he did it under the tree, and the other eight stood there looking up while he did. Leave first, then see to the person.' },
      { k: 'C', text: 'Ask him what he sees.',
        d: { sanity: -6, awareness: 3, wisdom: -9 }, verdict: 'bad',
        say: 'I asked him what he saw. Then everyone wanted to see it.',
        teach: 'Don’t stare. Don’t point. Don’t deliberately draw its attention. Asking Ryan to describe it did all three: with every word the whole group looked harder, and so did he.' },
      { k: 'D', text: 'Torches up. Show them it’s nothing.',
        d: { sanity: -9, awareness: 0, wisdom: -18 }, verdict: 'worst', critical: true,
        say: 'I told them it was nothing, and pointed ten torches at it.',
        teach: 'Respect what you understand, and respect what you don’t. He could not see it, so he called it nothing, and told ten people to point their lights at it. Four of them had a fever by morning.' }
    ],
    /* THE LESSON CARD (the plan's 12, Chad's R2: "Amanasikāra, MN 20"): the case file's own words first, then the Pali
       naming what the best answer is (a man who could look, and does not), with its sutta (MN 20, the Vitakkasaṇṭhāna
       Sutta, mn20:5.1 and 5.4 to 5.5, read at the source on 14 Dec 2026). THE HONEST NOTE stays in the records, not on
       the card: the sutta teaches this for unskilful thoughts; the card says only what its picture says */
    core: 'If you encounter something you cannot explain, you do not need to acknowledge it. Don’t stare. Don’t point. Don’t challenge it. Stay respectful and keep walking. Respect what you understand, and respect what you don’t.<br><i>Amanasikāra: not giving it your attention; as a man with good eyes, when something he does not want to see comes into view, shuts them or looks away (MN 20).</i>',

    /* THE WORLD (masters/v32.0/parts/b_world.js; the plan's 6): units metres, y up. ONE ROAD, Netheravon Road shortened to
       about 215 m with its things in their real order, laid along a curve (the road's own line: straight, a little to
       the right, then round to the left at the hill): the village's edge, the road past the chalets, the bus stop, the
       tree, the bend, the hill's foot. His flat (the next morning) is a pocket world 300 m out along +x that only the
       endings see. b_world.js sets the spawn, the decision's anchor and the bounds from the road (the numbers below are
       overwritten there) */
    spawn:     { x: 0.0, y: 1.62, z: 80.0, rot: 0.0 },
    shrine:    { x: 0.0, z: 0.0 },               // the engine's anchor (ghost: null): where Ryan stands as the question opens
    ghostHome: { x: 0.0, z: 0.0 },
    bounds:    { minX: -80.0, maxX: 60.0, minZ: -130.0, maxZ: 120.0 },

    ghost: null,
    fireLight: null,
    daylight: ROAD,
    /* (R68, 16 Dec 2026: "This treeline graphic at the back, when walking ahead, this treeline gradually draws in a very
       distracting way. Isnt there a better way? Same for when walking back, the hawker center building starts drawing in":
       the lens drew to 160 m and the road is 305 m long, so the far bands of trees and the hawker centre were cut by the far
       plane, the cut moving as he walked. The lens draws 400 m here (the engine's ninetieth seam): the whole road and both
       its ends, every band whole; his flat, 300 m out, is never drawn from the road (worldTick shows one place at a time)) */
    render: { freePictures: true, far: 400, ownLamps: true },          // (v35.0: no lamp of another chapter's. Chapter 1's burner lamp, orange and sixteen metres wide, burned on in this one for whoever began it from the title: his R230 of the finale; the people here are lit by the lamps one sees: c_castlight.js)
    /* HIS TORCH (the plan's 7 and 9): its light only, no hand of his drawn (R17); on as play begins, his to switch (F or
       its button). The rule of the walk back reads it: a look held in the branches counts in half the time with it on */
    /* (14 Dec 2026, CP3.4: at the engine's own fall-off (1.6) and 22 the torch read 44 on a face 0.65 m off and burnt it
       and a pale shirt to white, photographed on a phone; at a fall-off of 1 and 6 it reads 9 there, 4 at 1.4 m, and a
       little MORE than before from 12 m out, where the road needs it) */
    torch: { on: true, angle: 0.40, intensity: 6, distance: 30, decay: 1.0, penumbra: 0.65, color: 0xfff1dc },
    /* SPIRIT VISION (chapter 4's fiftieth seam, as episode 5's chapters tuned it). Near the tree it shows a patch it
       cannot make clear and shuts by itself (c_play.js). Its own two sounds are this chapter's copies (u54vison,
       u54visoff: v7.1), made with the chapter's sound (M8); until then it opens and closes silently */
    vision: { rmax: 60, sky: 60, outSecs: 2.2, inSecs: 1.6, band: 0.27, line: 0.24,
              front: 0x3a96ff, glow: 0.32, burn: 3.2, laid: 0.55, linger: 0.7, detail: 1,
              /* (R79, 16 Dec 2026: the two sounds named here from the first build were never made, so his sight opened and shut in
                 silence. Made now, the chapter's own copies of episode 4 chapter 4's (u4vison, u4visoff), with what Spirit Vision had
                 where it began and this chapter had left out: its heart, its bed and its music, episode 4's under this chapter's names
                 (u54heart, u54visbed, u54vismus), at episode 4's levels. c_zsight.js: the ring, the patch) */
              heart: { bpm: 112, rest: 76, sound: 'u54heart', vol: 0.55, secs: 2.2, restSecs: 4.5 },
              sound: { on: 'u54vison', off: 'u54visoff', vol: 0.85, bed: ['u54visbed', 0.56], music: ['u54vismus', 0.32], duck: 0.6 } },
    /* (in the run from its first LIVE build, which is its last: Chad's pick of 14 Dec 2026, "show me when whole"; never a
       preview chapter, v27.0. Until then nothing of it is deployed: the tracker's rule 1) */

    assets: [
      'slipper',      // (episode 3's flip-flop, Chad's own model: the one Uncle Benny loses in ending D: c_yfilm.js SLIP54)
      /* >>> this chapter's own keys: written by masters/v32.0/keys.py (edit its table, not this list) >>> */
      'p54ryan', 'p54jason', 'p54benny', 'p54rose', 'p54meiling', 'p54lily', 'p54desmond', 'p54ravi', 'p54mala',
      'p54ryanhf', 'p54jasonhf', 'p53lilyhf', 'p53desmondhf', 'p54bennyhf', 'p54rosehf', 'p54meilinghf', 'p4ravihf',
      'p4malahf', 'p54faces', 'p54gpontianak', 'p54gredlady', 'p54gsoldier', 'p54gsoldierfar',
      'w54rainfar', 'w54angfar', 'w54rain', 'w54rainhd', 'w54ang', 'w54anghd', 'w54stalla', 'w54stallb',
      'w54hawkname', 'w54poster', 'w54view', 'w54carfar', 'w54suvfar', 'w54pocong', 'w54sky', 'w54tree',
      'w54treefar', 'w54bush',
      /* <<< this chapter's own keys <<< */
      /* Desmond and Auntie Lily: the last chapter's two people, the same two here (declared in `reuseInEpisode`): their
         full bodies as they are; their near bodies this chapter's own copies with one take more (p54desmond, p54lily:
         people/keys.json, written between the markers above) */
      /* Ryan's torch, fallen at his feet under the tree (declared in `reuse`) */
      'flashlight',
      /* Master Zavier himself, for the pictures of the films that are not his own eyes (c_zzahim.js; declared in `reuseInEpisode`): asked for last */
      'p55zav', 'p55zavn', 'p55zavsk'
    ],
    /* FRESH (chaptertest): what this chapter takes from episodes 1 to 3, declared (Chad, v17.4): nothing */
    reuse: {
      slipper: "the rubber slipper that comes off Uncle Benny's foot as he falls (ending D): Chad's own flip-flops, met by the dozen at the temples' doors of episode 3 (chapters 1, 2 and 5), here one, in his dark blue; a thing, not a place or a person, and the one real model of a slipper the game has",
      flashlight: "Ryan's torch, fallen on the path at his feet under the tree and still on: Chad's own flashlight of episode 2 chapter 3, the torch the player picked up there; a torch, not a place or a person, and the one real model of one the game has (his R57: a pool of light with nothing to cast it)" },
    /* what it takes from episodes 4 and 5, declared all the same (v17.4: any reuse is declared); b_world.js and c_cast.js
       add theirs (WORLD_REUSE, CAST_REUSE) */
    reuseInEpisode: {
      p53desmond: "Desmond, the devotee of episode 5 chapter 3 (met there only), the same man on this outing: \"After that hotel? I'm not going.\" (his near body here is p54desmond: that body with a relaxed stand laid on his own rig)",
      p53desmondhf: "Desmond's full body with a face that moves (v35.0), drawn near and in close shots",
      p53lily: "Auntie Lily of episode 5 chapter 3 (met there only), the same woman; Ryan is her nephew (her near body here is p54lily: that body with a relaxed stand laid on her own rig)",
      p53lilyhf: "Auntie Lily's full body with a face that moves (v35.0), drawn near and in close shots",
      p55zav: "Master Zavier himself, the body of episode 5 chapter 5 (R73): in the films' pictures that are not his own eyes (v35.0, R291); never in play",
      p55zavn: "his full body with a face that moves, the same way (the finale's, its cloth cut for a phone's film)",
      p55zavsk: "his skin's own lines and shine" },
    /* WHAT WEARS A ROLE UNTIL ITS OWN MODEL LANDS (c_cast.js and b_world.js add theirs: a reminder, each one a stand-in
       that goes the day its model is in the build) */
    placeholders: {},
    /* (his LP Phiboon, asked for at the village's last lamp: the curtain warms its model) */
    items: ['amulet'],

    musicVol: 0,
    /* THE CHAPTER'S OWN MIX from its first build (the engine's 87th seam; his R58 of the last chapter: "The background
       music is all too soft"): the background dips 11 dB under a line and a limiter holds the sum under full scale.
       Measured film by film as the game plays it (tools/probes/mixrender.mjs) before it goes live. (M10, build 100: the
       measure of build 99, the live one, read the films' music with nobody speaking at -22 to -25 dBFS where R58 asks
       about -19 to -21, and six lines under 10 dB over the music. The films' pieces are made 3 dB louder (music.sh) and
       the duck is deeper, 0.2 (-14 dB), so every line keeps its 10 dB over the louder music; the five quiet takes lifted
       in the voice chain, picks.json `level` and `lead`) */
    mix: { duck: 0.2, limit: true },
    /* THE BEDS (the plan's 14) and the play's loops, each declared at 0 and eased by the play's mixer by place and beat
       (c_play.js bedsTick): the village, the road's insects, the tree's hush, the hill; the walk's music in and back; the
       chant through him. A film's own are its sfx cues (z_tail.js, y_endings.js) */
    /* (R99, 16 Dec 2026: the walk back's own bed, u54mback, was never made, by choice (the tracker's 10: from the fence to the
       question the game's score plays); its name stood here and played nothing, which chaptertest now refuses: it is out) */
    ambience: { beds: [['u54bvillage', 0], ['u54broad', 0], ['u54btree', 0], ['u54bhill', 0], ['u54min', 0],
                       ['u54chant', 0]] },
    voiceLine: null,

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to answer',
      interactTouch: 'Tap to answer',
      actLine: 'Press E to answer',
      actLineTouch: 'Tap to answer',
      /* EVERY WORD THE PLAYER READS IS PLAIN, DIRECT, EVERYDAY ENGLISH (Chad, R112 of episode 4 chapter 5; R32 and R33 of
         the last chapter: short steps, one action each, the buttons by the names on them: Inventory, Spirit Vision, BLOW).
         The orders and the two windows' steps are the plan's own (its 8 and 9), word for word */
      objWear: 'Open Inventory and put on your LP Phiboon amulet.',
      objLead: 'Lead the group down the road to the old hospital. Stay in front.',
      objBack: 'Lead everyone back to Changi Village.',
      // (CLEAR THE PATH's window, button and words went with R98: the walk in's heavy places are watched, c_play.js)
      /* THE WAY BACK'S GAME (the plan's 9.3; c_zgame.js): its callouts, the hold's name, what a tap says when it cannot
         be made, and its line on the outcome card. Plain words (R112 of episode 4 chapter 5; his R23: the golden breath) */
      rgBlow: 'BLOW. Tap what is coming.',
      rgKeep: 'KEEP MOVING.',
      rgChant: 'CHANT. Your breath is coming back.',
      rgHold: 'EYES DOWN',
      rgLift: 'Lift your eyes to blow.',
      rgNoBreath: 'No breath left. Hold EYES DOWN.',
      rgPerfect: 'PERFECT',
      rgLine: 'Cleared: {n}. Hit: {h}. Still walking behind you: {w} of 9. Rank {r}.',
      /* its instructions (the plan's 9.3.7), START under them; a phone's line and a desktop's */
      rgTitle: 'CHANT. BLOW. KEEP MOVING.',
      /* (R70, 16 Dec 2026: "Cant you make this game instructions more direct and concise while reading naturally?": four
         points of 86 words cut to 55; the input is the device's own line under them, so "tap" is never said to a mouse) */
      rgBrief: '1. You walk on your own. Blow your golden breath at each ghost before it reaches you.\n2. A red ring means it is about to reach you. Blow first, or hold EYES DOWN to stay safe.\n3. While your eyes are down, chanting refills your breath.\n4. Protect the nine behind you. A ghost that reaches them, or gets past you, frightens them.\n5. Clearing ghosts fills CHANT ALOUD. Save it for when too many come at once.',
      /* (R38 to R40: what one of the nine calls out as something comes for them from behind or from the road) */
      rgBehind: 'Behind us!', rgFlank: 'They are going for your people!', rgWho: 'Who is that at the back?',
      /* (R41: the words the game's own HUD is drawn with: the plate over the nine's flames; under the chant's gauge) */
      rgNine: 'THE NINE', rgChantLbl: 'CHANT',
      rgTouch: 'Tap a ghost to blow. Hold EYES DOWN with your other thumb.',
      rgKey: 'Click a ghost to blow. Hold Space for EYES DOWN.',
      /* its callouts, what the tree's look says, and who of the nine has stopped */
      rgBlowCall: 'BLOW.', rgKeepCall: 'KEEP MOVING.', rgLookCall: 'EYES DOWN!', rgChantBtn: 'CHANT ALOUD', rgChantCall: 'CHANT!',
      rgSeen: 'It saw you.', rgLookOff: 'It looked away.',
      rgBroke: '{who} cannot go on.', rgBack: '{who} is walking again.',
      rgSteady: 'They chant with you. You steady.',
      rgChantNot: 'Not yet. Clear more of them and it fills.',
      /* (R100, 16 Dec 2026: CHANT ALOUD needed: what it is for, the first time it is full; the swarm's call (with it full, and without);
         everyone who had stopped walking again; under the tree, its last hold, which only the chant breaks) */
      rgChantReady: 'CHANT ALOUD is ready. Save it for when they come too many to blow.',
      rgSwarm: 'TOO MANY TO BLOW!', rgSwarmChant: 'TOO MANY TO BLOW. CHANT ALOUD!', rgBackAll: 'Everyone is walking again.',
      rgRank: 'ROAD CLEARED · {r}',
      /* (R97, 16 Dec 2026, his ticks: a miss's word where the finger came down; a soldier's hold, for a finger and for a mouse; the
         hold broken; the streak's plate and what it pays from the third; the way back's results card, its rows and how to go on) */
      rgMiss: 'MISS', rgGrabTap: 'TAP FAST TO BREAK FREE', rgGrabKey: 'CLICK FAST TO BREAK FREE', rgFree: 'BROKE FREE',
      rgRow: 'IN A ROW', rgRowChant: 'CHANT FILLS FASTER',
      rgCardTitle: 'THE WAY BACK', rgCardCleared: 'Ghosts cleared', rgCardPerfect: 'Perfect', rgCardLanded: 'Breaths that landed', rgCardHit: 'Times you were hit',
      rgCardWalking: 'Still walking', rgCardOf: '{n} of 9',      // (each its own word, so each is on the sheet: a list never reaches it)
      rgCardRank: 'RANK', rgCardBest: 'BEST {r}', rgCardNew: 'NEW BEST', rgCardGo: 'Tap to continue', rgCardGoKey: 'Click or press Enter to continue', rgCardBtn: 'CONTINUE',
      /* the loss (begun again at the last stretch reached, the run as it stood there) */
      rgLostNine: 'They cannot go on.', rgLostFaint: 'You could not go on.', rgLostRyan: 'It has him.',
      /* under the tree (the plan's 9.3.4): its hold on Ryan, and its smoke crawling along the ground */
      /* ending A's walk out, played (c_yfilm.js picEndA): its title, and its instructions for a finger and for keys */
      walkLabel: 'Keep your eyes down. Walk Ryan away.',
      walkPrompt: 'DON’T LOOK BACK',
      walkTouch: 'Hold your finger anywhere on the screen to keep your eyes down and walk Ryan away from the tree. If you let go, your eyes come up.',
      walkKey: 'Hold E, Space or the mouse button to keep your eyes down and walk Ryan away from the tree. If you let go, your eyes come up.',
      rbJob1: 'Blow away the red smoke before it reaches Ryan.', rbJob2: 'Blow away the red smoke on the ground before it reaches you.',
      rbHigh: 'Not up there. Only what is near him.', rbDown: 'IT IS COMING DOWN.', rbTight: 'It is pulling him up.',
      rbJob3: 'Your breath cannot break its hold. Press CHANT ALOUD when it is full.', rbHold: 'IT WILL NOT LET HIM GO.',
      rbNoBlow: 'Your breath cannot break it. Chant aloud.', rbFree: 'HE IS FREE.',
      rgLostTeach: 'Clear what comes, and don’t hide too long: what you let past goes for the people behind you.',
      /* each stretch's job, in a sentence (the objective while nothing is coming) */
      rgJobs: ['Walk back to the village. Stay in front.', 'Clear the road round the bend.', 'Clear the road past the dead lamp.', 'Keep going. Watch the trees.', 'Get everyone past the big tree.'],
      /* (the decision's thing to press, Ryan himself, if he steps back from the question: mine) */
      hotPanel: 'Decide'
    },
    captions: 'play',         // (v35.0: its films write every line's words themselves; this: a line said in play where nobody can hear it, the game muted or the sound never here)
    sayPrefix: 'zv54'
  };
