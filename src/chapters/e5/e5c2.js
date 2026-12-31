/* Episode 5 · Chapter 2 · "The Language I Couldn't Understand"
   ---------------------------------------------------------------------------
   THE SECOND CHAPTER OF CASE FILE 5, "The Signal And The Translator": S1·17, case five, his third year under Grandmaster
   Pho. A friend, Darren, asks him to come by his café after closing; something sometimes takes Darren over, and
   mid-sentence it happens. Pho is in Thailand. He tries anyway to draw it out from the forehead: a tug of war of forty-five
   minutes that nothing wins, and he is spent. He video-calls Thailand; Pho murmurs in a language he has never heard, the
   same one he once murmured himself when his Lersi came (episode 4 chapter 5), and it leaves. Pho explains Thep and Pee;
   Darren admits the Yin amulet by his till and the promise he never kept. "I simply did not have the translator yet."

   THIS FILE IS GENERATED (masters/v30.0/assemble.py, from masters/v30.0/parts/*.js and the script,
   masters/v30.0/script/lines.json): edit the parts and the script and assemble again, never this file.
   docs/V30.0-E5C2-PLAN.md is the design (its 0 Chad's words, the contract; its 5 the story beat by beat and every line,
   its 6 the tug of war, its 7 the decision, its 8 the four endings, its 9 the lesson card, its 10 the films, its 11 the
   sound); docs/V30.0-E5C2-BUILD.md is where the build stands (read it first).

   WHAT THIS FILE IS (begun 4 Dec 2026 as the tracker's M1 skeleton; built since): the places (b_world.js), Darren's own body
   (c_cast.js), the play (c_play.js: the three orders, the tug of war, the water, the confession, the thread in Spirit
   Vision, the question), the films (c_yfilm.js, z_tail.js, y_endings.js), the voices and the sound (a_sounds.js; the play's
   own beds and sounds in c_play.js, build 6). A line whose take has not landed would be shown as a caption for its length,
   so a beat chained on a line never stops (none is missing today).

   CHAD'S DIRECTION (4 Dec 2026, the plan's 0): the café after closing (R8); Darren, no apron (R8: "Darren but no apron");
   a small Yin amulet in a clear case (R8); lesson card 1 (R8); the choice and its four answers as written, Grandmaster
   Pho's lines as written (R9). The plan approved whole: built end to end without stopping for approvals.

   FAIRNESS (the standing rule: no practice and no practitioner is ever the villain). The master who made the amulet is
   kind throughout (ending B: "No problem. Come when you're ready."); the presence is never a body, only a dark glow in
   Spirit Vision and a murmur; the wish and the debt are Darren's own. GOLD is Grandmaster Pho's alone (v25.5).

   THE ENDINGS STOP THAT NIGHT (the latest, A, at first light): Pho's promise to settle it when he is back is never shown. */

(() => {
  'use strict';

  let S = null;

  /* ---------------------------------------------------- the light (painted, never a lamp added on screen: v15.1)
     tuned by WORLD (masters/v30.0/parts/b_world.js builds the places these light). The looks of the plan's 3
     and 10, each the sky, the fog and the three global lights. A key's direction is where its light comes from: the street
     is to the café's +z (its glass front), Thailand's lamp beside Grandmaster Pho. */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  /* THE CAFÉ AFTER CLOSING (10:12 to about 11 PM): its half-off warm service lights over the counter and the one table, the
     street's sodium and white LED through the glass (painted in the world: b_world.js) */
  /* (R54: the sky over a city at night, warmed at the horizon by its lights, as a Singapore night's is (0 under foot, 0.5 the
     horizon, 1 overhead); the haze thinner, so the city round the field is seen to its edge) */
  const CAFE = sky({
    stops: [[0.00, '#262838'], [0.46, '#2e2c40'], [0.50, '#4a3e54'], [0.53, '#3e3850'], [0.58, '#2a2a42'], [0.68, '#1a1e34'], [0.84, '#11152a'], [1.00, '#0c1022']],
    bg: 0x121626, fog: [0x1a1a2c, 0.0048],
    hemi: [0xffe2c0, 0x4a3c30, 0.66], key: [0xffd2a0, 0.56, -1.2, 2.4, -1.6], fill: [0x8090b0, 0.22],
    stars: 0, moon: 0,
    vmHemi: [0xffe2c0, 0x4a3c30, 0.66], vmKey: [0xffd2a0, 0.48] });
  /* THE STREET AT NIGHT (the five-foot way, the road, the bus stop: the opening's outside and ending D): white LED (R52: the
     real street's lamps), the sky the city's glow */
  const STREET = sky({
    stops: [[0.00, '#2a2a3c'], [0.46, '#322e42'], [0.50, '#524458'], [0.53, '#463c54'], [0.58, '#302e46'], [0.68, '#1e2238'], [0.84, '#141830'], [1.00, '#101426']],
    bg: 0x161a2c, fog: [0x201f32, 0.0058],
    hemi: [0xd8b890, 0x2e2a2a, 0.5], key: [0xffb070, 0.42, 0.4, 2.6, 2.0], fill: [0x6a78a8, 0.22],
    stars: 0.03, moon: 0,
    vmHemi: [0xd8b890, 0x2e2a2a, 0.5], vmKey: [0xffb070, 0.4] });
  /* GRANDMASTER PHO'S ROOM IN THAILAND AT NIGHT (the call and the teaching): one warm lamp beside him, the teak dark, the
     garden black through the window */
  const THAI = sky({
    stops: [[0.00, '#1c2030'], [0.30, '#141826'], [0.70, '#0e111e'], [1.00, '#0a0c18']],
    bg: 0x0c0e18, fog: [0x0e1018, 0.008],
    hemi: [0xffd8a8, 0x3a2c20, 0.6], key: [0xffc888, 0.7, 1.4, 1.6, 0.8], fill: [0x6a5a50, 0.18],
    stars: 0, moon: 0,
    vmHemi: [0xffd8a8, 0x3a2c20, 0.6], vmKey: [0xffc888, 0.5] });
  /* THE BACK LANE UNDER ONE LAMP (ending C): the bin, a drain, one lamp's cold white */
  const LANE = sky({
    stops: [[0.00, '#30344a'], [0.30, '#22263a'], [0.70, '#161a2c'], [1.00, '#0e1122']],
    bg: 0x10131f, fog: [0x12141f, 0.009],
    hemi: [0xb8c4d8, 0x24242a, 0.42], key: [0xdce6ff, 0.5, 0.2, 3.0, 0.4], fill: [0x505c88, 0.18],
    stars: 0.02, moon: 0,
    vmHemi: [0xb8c4d8, 0x24242a, 0.42], vmKey: [0xdce6ff, 0.42] });
  /* FIRST LIGHT (ending A: the street starting to get light, a bus heard on Sims Avenue, the coffee shop at the row's end opening,
     the first train sliding into Aljunied station; R52) */
  const FIRST = sky({
    stops: [[0.00, '#e8b890'], [0.10, '#c8a8a0'], [0.30, '#8c90ac'], [0.60, '#5a6890'], [1.00, '#3c4a76']],
    bg: 0x6a7090, fog: [0x7a7c94, 0.004],
    hemi: [0xd8d4e0, 0x5a4e48, 0.72], key: [0xffc8a0, 0.5, 0.4, 1.2, 3.0], fill: [0x8090c0, 0.24],
    stars: 0, moon: 0, sun: 0.2,
    vmHemi: [0xd8d4e0, 0x5a4e48, 0.72], vmKey: [0xffc8a0, 0.46] });
  const PRESETS = { CAFE, STREET, THAI, LANE, FIRST };

  /* LINES BEGIN: written by masters/v30.0/assemble.py from masters/v30.0/script/lines.json (edit that file and
     assemble again: never this block). EVERY LINE THE CHAPTER SPEAKS: its length, its speaker, its place, its words. */
  /* every line's length. PROVISIONAL unless its row in lines.json carries a measured `secs`: a provisional length is
     the line's words / 2.3 a second (a chant's at its own pace), and is REPLACED by the take's measured length when the
     line is voiced (the queue books its window by it and every film's times are built from it, so a measured take moves
     what follows it: v5.15). The names are QUOTED on purpose: build.py gives a sound to a chapter's own pack only when the
     chapter names it in quotes (v21.1). */
  const SECS = {      // 88 of 88 MEASURED from their takes; the other 0 PROVISIONAL (words / 2.3 s)
    /* Master Zavier (the player) */
    'zv52o1': 2.97, 'zv52o2': 3.85, 'zv52k1': 3.45, 'zv52k2': 5.61, 'zv52c1': 6.89, 'zv52c2': 4.41, 'zv52t1': 2.65,
    'zv52ea1': 2.09, 'zv52ea2': 6.89, 'zv52eb1': 1.29, 'zv52eb2': 6.25, 'zv52ec2': 2.49, 'zv52ec3': 2.57,
    'zv52ec4': 1.77, 'zv52ec5': 2.41, 'zv52ec1': 2.41, 'zv52ed0': 4.81, 'zv52ed2': 1.85, 'zv52ed1': 8.17,
    'zv52A': 3.29, 'zv52B': 2.17, 'zv52C': 1.77, 'zv52D': 3.85, 'zv52o3': 1.85, 'zv52o4': 1.85, 'zv52o5': 3.45,
    'zv52o6': 5.13, 'zv52o7': 1.77, 'zv52o8': 1.93, 'zv52k3': 2.41, 'zv52k4': 2.01, 'zv52k5': 2.73, 'zv52k6': 1.51,
    'zv52k7': 7.21, 'zv52k8': 2.33, 'zv52k9': 1.9, 'zv52g1': 1.57, 'zv52g2': 1.29, 'zv52g3': 2.65, 'zv52g4': 1.21,
    'zv52g5': 2.33, 'zv52g6': 1.37, 'zv52g7': 2.87, 'zv52c4': 5.77, 'zv52c5': 1.31, 'zv52t2': 3.21, 'zv52t3': 1.37,
    'zv52t4': 0.89, 'zv52s1': 1.85, 'zv52s2': 5.37, 'zv52s3': 1.41, 'zv52s4': 3.21,
    /* Grandmaster Pho */
    'ph52c1': 2.66, 'ph52c2': 8.47, 'ph52t1': 13.2, 'ph52t2': 11.06, 'ph52t5': 6.25, 'ph52t6': 4.91, 'ph52t3': 4.87,
    'ph52t4': 1.7, 'ph52ea1': 10.2, 'ph52eb1': 8.52, 'ph52ec1': 10.61, 'ph52ed1': 10.01, 'ph52ed2': 4.41,
    /* Darren */
    'dr52o1': 2.54, 'dr52o2': 2.6, 'dr52o3': 17.81, 'dr52s1': 18.31, 'dr52ea1': 3.05, 'dr52ea2': 1.9,
    'dr52eb1': 5.24, 'dr52ec1': 3.79, 'dr52ec2': 3.57, 'dr52ec3': 2.16, 'dr52ed1': 3.28, 'dr52ed2': 3.2,
    'dr52o4': 3.19, 'dr52o5': 3.19, 'dr52o6': 2.25, 'dr52o7': 1.29, 'dr52o8': 1.56, 'dr52c1': 1.62, 'dr52s2': 3.53,
    'dr52s3': 0.65, 'dr52s4': 2.19,
    /* The amulet's maker */
    'am52eb1': 10.01, 'am52eb2': 2.09
  };
  /* every line's words: key: [who, where in the chapter, the words exactly as said] */
  const LINES = {
    'zv52o1': ['zv', 'open', "This was my third year under Grandmaster Pho."],
    'dr52o1': ['dr', 'open', "Thanks for coming, bro. I know it's late."],
    'dr52o2': ['dr', 'open', "Business okay lah. Slow this week."],
    'dr52o3': ['dr', 'open', "Can I tell you something a bit weird? Sometimes I feel... off. Like I'm not really there. I lose time. Ten, fifteen minutes. My mum keeps telling me to see someone. You know about these things, right?"],
    'zv52o2': ['zv', 'open', "While we were still talking, it happened in front of me."],
    'zv52k1': ['zv', 'safe', "It's saying something. I can't make out any of it."],
    'zv52k2': ['zv', 'safe', "Pho was not around. I was still an amateur, but I tried anyway."],
    'zv52c1': ['zv', 'call', "Forty-five minutes later it was still there, and I was completely spent. Like I'd just run five kilometres."],
    'zv52c2': ['zv', 'call', "In the end I had no choice but to video call Pho in Thailand."],
    'ph52c1': ['ph', 'call', "Turn the phone. Let me see him."],
    'ph52c2': ['ph', 'call', "Okay. It's gone. I told it, when I come back, I will settle with it. Whatever it thinks he owes."],
    'zv52t1': ['zv', 'teach', "What was that? What did you say to it?"],
    'ph52t1': ['ph', 'teach', "I talked to it in its own language. There is Thep, for the higher beings. Devas, Lersi. And Phi, for ghosts, lower spirits. This one is Phi."],
    'ph52t2': ['ph', 'teach', "You heard it, right? You can feel them already. You have the connection. But you cannot understand yet. That comes with cultivation."],
    'ph52t5': ['ph', 'teach', "It's not fighting you. It wants something. You cannot understand it, so you just pull."],
    'ph52t6': ['ph', 'teach', "Same thing it kept saying. He promised. He never came back."],
    'ph52t3': ['ph', 'teach', "Next time, don't keep fighting it by yourself. You will only get tired."],
    'ph52t4': ['ph', 'teach', "Stay with him tonight."],
    'dr52s1': ['dr', 'sit', "There's something I didn't tell you. Three years ago the shop almost closed down. A friend brought me to see this master, and he made me this. I asked for one thing, to keep the shop going. After that, business came back. I said I'd go back and thank him properly. Make an offering. I never went."],
    'ph52ea1': ['ph', 'endA', "Okay. Good. Keep it up there. Don't open it, don't pray to it. Two weeks, I'm back. Then we go together."],
    'dr52ea1': ['dr', 'endA', "Three years I just pretended it wasn't there."],
    'dr52ea2': ['dr', 'endA', "Sorry ah, for tonight."],
    'zv52ea1': ['zv', 'endA', "Don't be sorry. Go and sleep."],
    'zv52ea2': ['zv', 'endA', "I had the connection. I could receive the signal. I simply did not have the translator yet."],
    'am52eb1': ['am', 'endB', "Hello? ... Ah, it's you. Long time. Okay, come on Saturday. Bring what you promised."],
    'ph52eb1': ['ph', 'endB', "He called the master already? I told the spirit I will settle it. Let me talk to it first. After that, he can go."],
    'zv52eb1': ['zv', 'endB', "Okay. I'll tell him."],
    'dr52eb1': ['dr', 'endB', "Sorry uncle, can I come a bit later? My friend's teacher wants to help first."],
    'am52eb2': ['am', 'endB', "No problem. Come when you're ready."],
    'zv52eb2': ['zv', 'endB', "I'd asked Pho to step in, and then I tried to go around him. I should have let him finish first."],
    'dr52ec1': ['dr', 'endC', "Okay. Throw already. I don't want this thing in my shop anymore."],
    'dr52ec2': ['dr', 'endC', "Eh... bro... I feel like vomiting."],
    'zv52ec2': ['zv', 'endC', "Darren? Hey. Look at me."],
    'zv52ec3': ['zv', 'endC', "No. We can't leave it in there."],
    'ph52ec1': ['ph', 'endC', "Don't throw it. Throwing doesn't settle anything, it only makes it angry. Bring it in. Put it somewhere high and clean. Don't touch it again until I come back."],
    'zv52ec4': ['zv', 'endC', "Okay. Bringing it in now."],
    'dr52ec3': ['dr', 'endC', "My hands still cannot stop shaking."],
    'zv52ec5': ['zv', 'endC', "I'm here. Just close your eyes."],
    'zv52ec1': ['zv', 'endC', "I should never have told him to throw it away."],
    'zv52ed0': ['zv', 'endD', "Whatever you are, leave him alone. Go back to wherever you came from."],
    'dr52ed1': ['dr', 'endD', "Eh... is it gone? Feels lighter already."],
    'dr52ed2': ['dr', 'endD', "Bro, I don't feel so good. I think it's..."],
    'zv52ed2': ['zv', 'endD', "Darren? Darren!"],
    'ph52ed1': ['ph', 'endD', "You fought it? It was only waiting for what he promised. I already told it I will settle. Now it is angry, and it went for him."],
    'ph52ed2': ['ph', 'endD', "Stay with him tonight. When I come back, we settle it properly."],
    'zv52ed1': ['zv', 'endD', "I had the ability, and no understanding. I took on something I was not ready for, and Darren was the one who paid for it."],
    'zv52A': ['zv', 'card', "He'll keep his promise. Pho will go with him."],
    'zv52B': ['zv', 'card', "I should have let Pho finish first."],
    'zv52C': ['zv', 'card', "Throwing it out made it worse."],
    'zv52D': ['zv', 'card', "I fought it alone. Darren paid for it."],
    'zv52o3': ['zv', 'open', "No problem. What's going on?"],
    'dr52o4': ['dr', 'open', "Come in first. Help me close up, then we talk."],
    'zv52o4': ['zv', 'close', "Still better than before, right?"],
    'dr52o5': ['dr', 'close', "Ya. Three years ago I almost closed down already."],
    'zv52o5': ['zv', 'close', "That amulet by your till. Where's it from?"],
    'dr52o6': ['dr', 'close', "That one? Long story lah."],
    'zv52o6': ['zv', 'close', "There was something around him. Faint. I could almost hear it."],
    'dr52o7': ['dr', 'close', "Thanks. Sit, sit."],
    'zv52o7': ['zv', 'turn', "How long has this been happening?"],
    'dr52o8': ['dr', 'turn', "Few months. Since..."],
    'zv52o8': ['zv', 'turn', "Darren? Darren!"],
    'zv52k3': ['zv', 'safe', "Darren. Darren, can you hear me?"],
    'zv52k4': ['zv', 'safe', "Okay. Okay, I got you."],
    'zv52k5': ['zv', 'safe', "Come. Lie down. Slowly."],
    'zv52k6': ['zv', 'safe', "Stay with me, Darren."],
    'zv52k7': ['zv', 'safe', "His body was ice cold. And it was talking. Not in any language I knew."],
    'zv52k8': ['zv', 'safe', "It's sitting right on his forehead."],
    'zv52k9': ['zv', 'safe', "Okay. Let's try."],
    'zv52g1': ['zv', 'tug', "Come out."],
    'zv52g2': ['zv', 'tug', "Let him go."],
    'zv52g3': ['zv', 'tug', "Come on... come on."],
    'zv52g4': ['zv', 'tug', "It's not moving."],
    'zv52g5': ['zv', 'tug', "It just keeps pulling back."],
    'zv52g6': ['zv', 'tug', "What do you want?"],
    'zv52g7': ['zv', 'tug', "I can't hold it much longer."],
    'zv52c4': ['zv', 'call', "Master, sorry to call so late. Something's got hold of my friend. I can't get it out."],
    'dr52c1': ['dr', 'call', "What... what happened?"],
    'zv52c5': ['zv', 'call', "Thank you, Master."],
    'zv52t2': ['zv', 'teach', "I kept pulling, and it kept pulling back."],
    'zv52t3': ['zv', 'teach', "What does it want?"],
    'zv52t4': ['zv', 'teach', "Yes, Master."],
    'zv52s1': ['zv', 'sit', "Hey. You okay?"],
    'dr52s2': ['dr', 'sit', "Ya... okay. Just very thirsty."],
    'dr52s3': ['dr', 'sit', "Thanks, bro."],
    'zv52s2': ['zv', 'sit', "Darren. Pho says you promised it something. You know what he means?"],
    'zv52s3': ['zv', 'ask', "Can I look at it?"],
    'zv52s4': ['zv', 'ask', "It's still tied to you. Right into your chest."],
    'dr52s4': ['dr', 'ask', "So what do I do now?"]
  };
  /* which lines each place says, in the script's order (a film's builder reads its lines from here) */
  const SAID = {
    open: ['zv52o1', 'dr52o1', 'dr52o2', 'dr52o3', 'zv52o2', 'zv52o3', 'dr52o4'],
    close: ['zv52o4', 'dr52o5', 'zv52o5', 'dr52o6', 'zv52o6', 'dr52o7'],
    turn: ['zv52o7', 'dr52o8', 'zv52o8'],
    safe: ['zv52k1', 'zv52k2', 'zv52k3', 'zv52k4', 'zv52k5', 'zv52k6', 'zv52k7', 'zv52k8', 'zv52k9'],
    tug: ['zv52g1', 'zv52g2', 'zv52g3', 'zv52g4', 'zv52g5', 'zv52g6', 'zv52g7'],
    call: ['zv52c1', 'zv52c2', 'ph52c1', 'ph52c2', 'zv52c4', 'dr52c1', 'zv52c5'],
    teach: ['zv52t1', 'ph52t1', 'ph52t2', 'ph52t5', 'ph52t6', 'ph52t3', 'ph52t4', 'zv52t2', 'zv52t3', 'zv52t4'],
    sit: ['dr52s1', 'zv52s1', 'dr52s2', 'dr52s3', 'zv52s2'],
    ask: ['zv52s3', 'zv52s4', 'dr52s4'],
    endA: ['ph52ea1', 'dr52ea1', 'dr52ea2', 'zv52ea1', 'zv52ea2'],
    endB: ['am52eb1', 'ph52eb1', 'zv52eb1', 'dr52eb1', 'am52eb2', 'zv52eb2'],
    endC: ['dr52ec1', 'dr52ec2', 'zv52ec2', 'zv52ec3', 'ph52ec1', 'zv52ec4', 'dr52ec3', 'zv52ec5', 'zv52ec1'],
    endD: ['zv52ed0', 'dr52ed1', 'dr52ed2', 'zv52ed2', 'ph52ed1', 'ph52ed2', 'zv52ed1'],
    card: ['zv52A', 'zv52B', 'zv52C', 'zv52D']
  };
  /* THE CHANTS' CAPTIONS (the plan's 11.6; v21.31): each chant's lines as [the Pali as chanted, its meaning], in order.
     Timed on the take's breaths from the line's own start once it is voiced (kit.captions, the thirtieth seam) */
  const CHANTS = {
  };
  /* the lines whose takes have landed and been measured (their rows carry `secs`): a line not in it has no take yet,
     and the play shows its words at once rather than wait for a sound that will not come (c_play.js sayLine) */
  const VOICED = new Set(['zv52o1', 'dr52o1', 'dr52o2', 'dr52o3', 'zv52o2', 'zv52k1', 'zv52k2', 'zv52c1', 'zv52c2', 'ph52c1', 'ph52c2', 'zv52t1', 'ph52t1', 'ph52t2', 'ph52t5', 'ph52t6', 'ph52t3', 'ph52t4', 'dr52s1', 'ph52ea1', 'dr52ea1', 'dr52ea2', 'zv52ea1', 'zv52ea2', 'am52eb1', 'ph52eb1', 'zv52eb1', 'dr52eb1', 'am52eb2', 'zv52eb2', 'dr52ec1', 'dr52ec2', 'zv52ec2', 'zv52ec3', 'ph52ec1', 'zv52ec4', 'dr52ec3', 'zv52ec5', 'zv52ec1', 'zv52ed0', 'dr52ed1', 'dr52ed2', 'zv52ed2', 'ph52ed1', 'ph52ed2', 'zv52ed1', 'zv52A', 'zv52B', 'zv52C', 'zv52D', 'zv52o3', 'dr52o4', 'zv52o4', 'dr52o5', 'zv52o5', 'dr52o6', 'zv52o6', 'dr52o7', 'zv52o7', 'dr52o8', 'zv52o8', 'zv52k3', 'zv52k4', 'zv52k5', 'zv52k6', 'zv52k7', 'zv52k8', 'zv52k9', 'zv52g1', 'zv52g2', 'zv52g3', 'zv52g4', 'zv52g5', 'zv52g6', 'zv52g7', 'zv52c4', 'dr52c1', 'zv52c5', 'zv52t2', 'zv52t3', 'zv52t4', 'zv52s1', 'dr52s2', 'dr52s3', 'zv52s2', 'zv52s3', 'zv52s4', 'dr52s4']);
  /* who speaks, as a caption names them (a line whose take has not landed is shown, not lost) */
  const WHO = { zv: "Master Zavier", ph: "Grandmaster Pho", dr: "Darren", am: "The amulet's maker" };
  /* LINES END */

  /* THE PHI'S LANGUAGE (R44 to R46, 5 Dec 2026; docs/V30.0-E5C2-STORY2.md): the spirit's own words, heard through Darren's
     mouth all night (u52phi1..6: his voice taken down, an octave under it, a reversed echo before each phrase:
     masters/v30.0/sound/batch13.py) and, on the call, whispered back by Grandmaster Pho through the phone (u52pho1..3). Made-up
     words (never English or Thai: every take heard by a transcriber, those it wrote English from refused; each phrase's words
     are written at its cue in the films and in masters/v30.0/sound/batch13.py). HEARD, NEVER CAPTIONED (R55, 7 Dec 2026: "There
     is no need for captions for the phi language"; until then its words stood where captions go) and never translated: he
     cannot understand them (the case: "I had the connection ... I simply did not have the translator yet"); the teaching's
     meaning of the one it kept saying is Grandmaster Pho's own line, ph52t6, heard. Each phrase's length, measured
     (assets/audio-opus) */
  const PHI_SECS = { u52phi1: 5.06, u52phi2: 3.38, u52phi3: 2.82, u52phi4: 4.42, u52phi5: 8.66, u52phi6: 3.54,
                     u52pho1: 4.97, u52pho2: 5.05, u52pho3: 2.97 };

  /* A FILM'S TIMES are built from SECS (chapter 3's tl, as episode 4 and episode 5 chapter 1 have it): a list of ['line',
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
    id: 2,
    episode: 5,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    /* (the casebook's own title: v23.3) */
    title: 'The Language I Couldn’t Understand',
    cardLabel: 'Chapter 2',
    cardTitle: 'The Language I Couldn’t Understand',
    /* (mine: the plan writes none; plain words, the opening's own situation) */
    brief: 'A friend asked you to come by his café after closing. He said there was something he wanted to talk about.',
    /* THE DECISION (the plan's 7, Chad's R9: "OK as written"), at the turning point, Darren's confession, as the amulet is
       set down. Its question and its four answers word for word; ranks A best, B good, C bad, D worst; not timed. Four
       KINDS of answer (settle it through the teacher, settle it alone, get rid of it, keep the gain) and four roads to the
       same place: in every one he learns, through his teacher, what is owed. Checked against every earlier decision in the
       plan's 7: none turned on a promise owed to a spirit.
       THE DELTAS are the plan's own (its 7: sanity / awareness / wisdom), D critical.
       EACH `say` is the plan's own line under the card (its 7; held to the script's zv52A to zv52D by the assembler).
       EACH `teach` (the case file's own sentence first, then what he did) is MINE: the plan writes none. */
    prompt: 'He’s told you everything. What should he do about the promise?',
    choices: [
      { k: 'A', text: 'Keep it safe. When Grandmaster Pho is back, go settle it with him.',
        d: { sanity: 6, awareness: 6, wisdom: 18 }, verdict: 'best',
        say: 'He’ll keep his promise. Pho will go with him.',
        teach: 'If you receive, you must return. He will pay what he owes, openly, with the one who has already given his word to settle it.' },
      { k: 'B', text: 'Go back to the one who made it and settle it yourself.',
        d: { sanity: 3, awareness: 6, wisdom: 9 }, verdict: 'good',
        say: 'I should have let Pho finish first.',
        teach: 'If you receive, you must return. Wanting to pay what he owed was right, but Grandmaster Pho had already given his word to settle it, and Darren went around him.' },
      { k: 'C', text: 'Just throw it away.',
        d: { sanity: -6, awareness: 3, wisdom: -9 }, verdict: 'bad',
        say: 'Throwing it out made it worse.',
        teach: 'A debt does not end when the thing is thrown away. Throwing it out was one more way of pretending he owed nothing, and treating it with disrespect only made it worse.' },
      /* (R75, 7 Dec 2026: "option 4 should not be to keep it, but to challenge the amulet directly yourself as the player,
         thats why it caused darren to faint after player leaves the shop": his own challenge to it, there and then) */
      { k: 'D', text: 'Leave it to me. I’ll challenge it myself, right now.',
        d: { sanity: -3, awareness: 0, wisdom: -18 }, verdict: 'worst', critical: true,
        say: 'I fought it alone. Darren paid for it.',
        teach: 'Know your limits, and do not take on what you are not ready for. It was only waiting to be paid, and Grandmaster Pho had already given his word to settle it. Challenging it alone only turned it on Darren.' }
    ],
    /* THE LESSON CARD (R70 to R78, 7 Dec 2026: the teachings had drifted from "real spiritual wisdom, dhamma and pali";
       three options put to him, plan §9.1, and his pick, R77, "Iṇa (debt)", exactly as shown to him): the case file's own
       words first, then the Pali naming what the story turns on, a debt received, hidden and pressed for, with its sutta
       (AN 6.45, the Iṇa Sutta, checked at the source). Was R8's "A gift is not the same as mastery. / If you receive, you
       must return." The four lines under the answers written again around it */
    core: 'If you receive, you must return. Darren pretended for three years that he owed nothing, and that is when it came to collect.<br><i>Iṇa: what is owed and hidden presses, then hounds (AN 6.45).</i>',

    /* THE WORLD (masters/v30.0/parts/b_world.js; the plan's 3 and 10): units metres, y up. Two pocket worlds
       past the lens's far plane (160 m) from each other (v8.9): the café and its street at the origin (the glass front on
       +z, the back lane behind -z, the bus stop round the corner on Sims Avenue: R52, the real Lorong 25A by Aljunied
       station), Grandmaster Pho's room in Thailand 300 m along +x. b_world.js
       sets the spawn, the decision's anchor and the bounds from its places. */
    spawn:     { x: 1.6, y: 1.62, z: -0.2, rot: -1.09 },
    shrine:    { x: 2.3, z: -1.0 },                // the engine's anchor (ghost: null): the one table still down, where the amulet is set
    ghostHome: { x: 2.3, z: -1.0 },
    bounds:    { minX: -60.0, maxX: 312.0, minZ: -20.0, maxZ: 20.0 },

    ghost: null,
    fireLight: null,
    daylight: CAFE,
    render: { freePictures: true },
    /* SPIRIT VISION (chapter 4's fiftieth seam, as episode 4 chapters 4 and 5 and episode 5 chapter 1 tuned it): offered from
       the first play (the plan's 6); the dark glow over Darren, thickest at his forehead (ctx.spiritAura), the thread from the
       amulet (ctx.spirit), Grandmaster Pho's gold in the call. Its reach is the café and the street through its glass.
       Its own two sounds (build 6): chapter 4's, copied under this chapter's names (u52vison, u52visoff: v7.1), as episode 5
       chapter 1 copies them; no bed of its own: the café's and the Pee's murmur play under it (c_play.js) */
    vision: { rmax: 70, sky: 70, outSecs: 2.2, inSecs: 1.6, band: 0.27, line: 0.24,
              front: 0x3a96ff, glow: 0.32, burn: 3.2, laid: 0.55, linger: 0.7, detail: 1,
              /* (R31 of docs/V33.0-E5C5-PLAN.md, 20 Dec 2026, "do every chapter have the proper and complete spirit vision with
                 all of its effects?": what Spirit Vision has where it began, his words of 17 Nov, "its own sounds, ambience and
                 music, the heart rate and its beat rising": its bed, its music and its heart, episode 4 chapter 4's at its levels
                 under this chapter's names (the strain ring's steps still set the rate as the eye stays open)) */
              heart: { bpm: 112, rest: 76, sound: 'u52heart', vol: 0.55, secs: 2.2, restSecs: 4.5 },
              sound: { on: 'u52vison', off: 'u52visoff', vol: 0.85, bed: ['u52visbed', 0.56], music: ['u52vismus', 0.32], duck: 0.6 } },
    /* (in the run from its first build: Chad's rule of v27.0, every build a full release; never a preview chapter) */

    assets: [
      /* >>> this chapter's own keys: written by masters/v30.0/keys.py (edit its table, not this list) >>> */
      'p52darren', 'p52darrenhf', 'p52darreneyes', 'p52darrenheyes', 'p52faces', 'w52counter', 'w52till', 'w52table',
      'w52bench', 'w52shelf', 'w52menu', 'w52clock', 'w52sign', 'w52kopi', 'w52cup', 'w52saucer', 'w52glass',
      'w52napkin', 'w52hook', 'w52bin', 'w52busstop', 'w52chair', 'w52amulet', 'w52jacket', 'w52espresso',
      'w52grinder', 'w52monstera', 'w52pothos', 'w52rubber', 'w52mrtlead', 'w52mrtmid', 'w52signs',
      /* <<< this chapter's own keys <<< */
      /* the shared cast's reuse (masters/v30.0/parts/c_cast.js), declared in `reuseInEpisode`: Grandmaster Pho as episode 4
         and episode 5 chapter 1 cast him seated (his own file, look D), the white cloth over his crossed legs. (Darren's
         stand-in, Ravi, went when Darren's own body landed: 4 Dec 2026) */
      'pho', 'phohf', 'w3pholap'
    ],
    /* FRESH (chaptertest): what this chapter takes from episodes 1 to 3, declared (Chad, v17.4): nothing */
    reuse: {},
    /* what it takes from episode 4, declared all the same (v17.4: any reuse is declared), and what wears a role until its
       own model lands */
    reuseInEpisode: {
      phohf: "Grandmaster Pho's own face, moving: laid over the piece of his model that holds his face and hands, at rest the same to the point (28 Dec 2026, R307)",
      pho: "Grandmaster Pho, Chad's own model, as episode 4 chapters 3 to 5 and episode 5 chapter 1 cast him (his look D): seated cross-legged in his room in Thailand on the call, framed head and shoulders (the plan's 4 and 10)",
      w3pholap: "the white cloth over Grandmaster Pho's crossed legs, episode 4 chapter 3's hall, as episode 5 chapter 1 seats him" },
    placeholders: {},
    items: [],

    musicVol: 0,
    /* THE BEDS (the plan's 11) and the play's loops, each declared at 0 and eased by the play's mixer by place and beat
       (c_play.js bedsTick, build 6): the café after closing, its fridge's hum, the drone and the Pee's murmur while Darren
       is held, the tug of war's music, the wall clock and his breath under it, the confession's music. A film's own are its
       sfx cues (z_tail.js, y_endings.js): under a film every one of these is 0 */
    /* (R63, 7 Dec 2026: the opening's suspense handed from the film's end to its bed, which plays on under the card that follows
       a film (the engine's state stays 'cine' until play: no engine change) into play on one source; R64: the dread after
       the turn, u52m2dread, handed the same way: c_play.js HAND52) */
    ambience: { beds: [['u52bcafe', 0], ['u52fridge', 0], ['u52drone', 0], ['u52pee', 0], ['u52m3tug', 0], ['u52m6conf', 0],
                       ['u52clock', 0], ['u52breath', 0, 0, 1], ['u52m6after', 0], ['u52m1sus', 0], ['u52m2dread', 0]] },
    voiceLine: null,

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to answer',
      interactTouch: 'Tap to answer',
      actLine: 'Press E to answer',
      actLineTouch: 'Tap to answer',
      /* EVERY WORD THE PLAYER READS IS PLAIN, DIRECT, EVERYDAY ENGLISH (Chad, R112 of episode 4 chapter 5). The orders are
         the plan's own (its 5), word for word; the marks' words are mine (each names the thing by what the player sees) */
      // CLOSING UP (build 13, R43: docs/V30.0-E5C2-STORY2.md beat 2; mine, plain words: R112)
      objChairs: 'Put the chairs up on the tables.',
      objCoffee: 'Pick up the two coffees from the counter.',
      objAmulet: 'Look at the amulet on the shelf by the till.',
      objSeeDarren: 'Look at Darren with your Spirit Vision.',
      objCoffeeTable: 'Take the coffees to the table by the bench.',
      hotChair: 'Put the chair up',
      hotCoffee: 'Pick up the coffees',
      hotAmuletShelf: 'Look at the amulet',
      hotCoffeeTable: 'Put them down',
      // KEEP HIM SAFE (the plan's 5, beat 2)
      objTable: 'Move the table away from him.',
      objLay: 'Get him lying on the floor.',
      objCheck: 'Check on him.',
      /* (build 13, R38 and R44: an order of its own, so the language is seen and heard before he pulls) */
      objLookHim: 'Look at him with your Spirit Vision.',
      objDraw: 'Try to draw it out from his forehead.',
      hotTable: 'Move the table',
      hotLay: 'Lay him down',
      hotCheck: 'Check on him',
      hotDraw: 'Draw it out',
      // THE TUG OF WAR (the plan's 6): its window's words, START first (v8.7); the input named for the device (v18.5)
      evTugTitle: 'PULL IT OUT',
      /* (R23, R24: a rhythm game, coming down three lanes from his forehead; R25, R26: drawn as threads of light and dark
         streaks, the words naming what is seen) */
      evTugBrief: 'Something has hold of him. Pull it out: dark streaks of it come down three threads of light toward you. Hold each one as it reaches the circle at the foot of its thread, and let go as it ends. Miss one and it pulls back, and that costs you.',
      evTugTouch: 'Hold a finger down above the circle a streak is coming to. Two can come at once.',
      evTugKey: 'Hold J, K or L for the left, middle or right thread. Two can come at once.',
      // SIT WITH HIM (the plan's 5, beat 6)
      objWater: 'Get him some water.',
      objSit: 'Sit with him.',
      /* (the thread, the plan's 5 beat 6: "Spirit Vision on it: a faint dark thread from the amulet to him"; the order is mine,
         so the beat is guaranteed to be seen before the question opens: v21.17; a press of the eye: v21.9) */
      objThread: 'Look at the amulet with your Spirit Vision.',
      hotTap: 'Fill a glass',
      hotSit: 'Sit down',
      /* (the decision's thing to press, the amulet set on the table between them; mine) */
      hotAmulet: 'The amulet'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'zv52'
  };
  /* ================================================================ THE CHAPTER'S SOUNDS, CLAIMED (v30.0)
     Every one of the chapter's effects, beds and music cues (masters/v30.0/sound: picks.json, make.sh) named here once,
     so build.py gives each to this chapter's own pack: a sound no chapter names falls into the SHARED pack, every
     player's boot download. The films and the play cue each by its literal name; until every one is, this list keeps
     them in the chapter's pack. Their rows in the engine's table: src/main.js, E5C2 FX (masters/v30.0/voices/install.py) */
  const U52_SOUNDS = ['u52bcafe', 'u52bdoor', 'u52bin', 'u52binopen', 'u52blane', 'u52breath', 'u52bstop', 'u52bthai', 'u52bus', 'u52car', 'u52case', 'u52chair', 'u52clock', 'u52creak', 'u52cup', 'u52door', 'u52drone', 'u52espresso', 'u52flicker', 'u52fridge', 'u52gecko', 'u52glass', 'u52grl1', 'u52grl2', 'u52grl3', 'u52grn1', 'u52grn2', 'u52grn3', 'u52grn4', 'u52gust', 'u52hangup', 'u52hawker', 'u52heart', 'u52koel', 'u52lidrat', 'u52m1open', 'u52m1sus', 'u52m2dread', 'u52m2turn', 'u52m3beat', 'u52m3tug', 'u52m4call', 'u52m5lift', 'u52m5teach', 'u52m6after', 'u52m6conf', 'u52m7endA', 'u52m7endB', 'u52m7endC', 'u52m7endD', 'u52m8card', 'u52moan1', 'u52moan2', 'u52moan3', 'u52moto', 'u52mrtin', 'u52mrtout', 'u52mynah', 'u52oof', 'u52pant', 'u52pee', 'u52phi1', 'u52phi2', 'u52phi3', 'u52phi4', 'u52phi5', 'u52phi6', 'u52pho1', 'u52pho2', 'u52pho3', 'u52phonering', 'u52ptype', 'u52rattle', 'u52retch', 'u52rgood1', 'u52rgood2', 'u52rgood3', 'u52rmiss1', 'u52rmiss2', 'u52rmiss3', 'u52roff1', 'u52roff2', 'u52rspawn1', 'u52rspawn2', 'u52rspawn3', 'u52rummage', 'u52run', 'u52scrape', 'u52stback', 'u52stbin', 'u52stcall', 'u52stcold', 'u52stlook', 'u52stspent', 'u52stthread', 'u52sttrans', 'u52sttug', 'u52tap', 'u52throw', 'u52vcall', 'u52visbed', 'u52vismus', 'u52visoff', 'u52vison', 'u52vjoin', 'u52wraith1', 'u52wraith2', 'u52wraith3', 'u52yank', 'zv52o1', 'dr52o1', 'dr52o2', 'dr52o3', 'zv52o2', 'zv52k1', 'zv52k2', 'zv52c1', 'zv52c2', 'ph52c1', 'ph52c2', 'zv52t1', 'ph52t1', 'ph52t2', 'ph52t5', 'ph52t6', 'ph52t3', 'ph52t4', 'dr52s1', 'ph52ea1', 'dr52ea1', 'dr52ea2', 'zv52ea1', 'zv52ea2', 'am52eb1', 'ph52eb1', 'zv52eb1', 'dr52eb1', 'am52eb2', 'zv52eb2', 'dr52ec1', 'dr52ec2', 'zv52ec2', 'zv52ec3', 'ph52ec1', 'zv52ec4', 'dr52ec3', 'zv52ec5', 'zv52ec1', 'zv52ed0', 'dr52ed1', 'dr52ed2', 'zv52ed2', 'ph52ed1', 'ph52ed2', 'zv52ed1', 'zv52A', 'zv52B', 'zv52C', 'zv52D', 'zv52o3', 'dr52o4', 'zv52o4', 'dr52o5', 'zv52o5', 'dr52o6', 'zv52o6', 'dr52o7', 'zv52o7', 'dr52o8', 'zv52o8', 'zv52k3', 'zv52k4', 'zv52k5', 'zv52k6', 'zv52k7', 'zv52k8', 'zv52k9', 'zv52g1', 'zv52g2', 'zv52g3', 'zv52g4', 'zv52g5', 'zv52g6', 'zv52g7', 'zv52c4', 'dr52c1', 'zv52c5', 'zv52t2', 'zv52t3', 'zv52t4', 'zv52s1', 'dr52s2', 'dr52s3', 'zv52s2', 'zv52s3', 'zv52s4', 'dr52s4', 'ph52c1tel', 'ph52c2tel', 'ph52t1tel', 'ph52t2tel', 'ph52t5tel', 'ph52t6tel', 'ph52t3tel', 'ph52t4tel', 'ph52ea1tel', 'ph52eb1tel', 'ph52ec1tel', 'ph52ed1tel', 'ph52ed2tel', 'am52eb1tel', 'am52eb2tel', 'dr52ed2tel'];
    /* ================================================================ THE SEAMS' TWINS, FOUND ONCE WHEN A BODY'S FILE IS MADE (25 Dec 2026, H-LOAD's measure of the wait before each chapter; the finale's own piece, masters/v33.0/parts/a_twins.js, which says it whole)
       mendTwins (a seam's copies of one point must move as one) searched every point of every body for its twins at every loading, on every phone. Here is what it found, written by tools/twins.mjs: for each body's file, for each of its skins in the file's own order, a print of the very numbers the search reads,
       the box round it, and after them the points it mended, two by two (this point takes that one's weights). mendTwins takes the print again and believes the row only where it is the same: a file made again without its row is searched as it always was, never wrong, only slower. MADE AGAIN BY THE ASSEMBLING ITSELF
       THE FILES IT WAS MADE FROM, the first twelve of each one's sha1: e4deva ed9187d902ac, e4devam 70a389489740, e4devb 87fc266a59a3, e4devbm af831755058a, e4devc e042ece5322d, e4devcm 486978c1a48b, e4devd 6e22a0e90a8e, e4devdm 22208965902a, e4deve f4cce444ac9b, e4devem 53911484dc3b, e4devf b08f84e339c0, e4devfm 495ccdf296aa, e4devg 2c6e217dd31e, e4devgm 41f0bfb66e39, e4devh 266691dc6c9d, e4devhm 1429577ea2e8, p4mala 95cd962c6406, p4malam cfb2d5523c68, p4ravi 3026cae5a726, p4ravim 5548c13b8088, p52darren 1a7045049c58, p52darrenh c7777743652a, p52darrenhf 0294f3f484dd, p5jun d1a3b5c4a8ac, p5junm 65b910a78c91, p5koh 63c7a86ddda0, p5kohm 6046873dcd07, pho df95bef025b1, phohf d328ea71fc10 */
    const TWINS52 = {
      e4deva: { 0: [2855623472, [-0.5126499221778008, -1, -0.19922482985930967, 0.5126499221778008, 1, 0.19922482985930967]] },
      e4devam: { 0: [3419466860, [-0.5122837000640889, -1, -0.19885860774559772, 0.5122837000640889, 1, 0.19885860774559772]] },
      e4devb: { 0: [634532872, [-0.5684377574999238, -1, -0.19544053468428602, 0.5684377574999238, 1, 0.19544053468428602]] },
      e4devbm: { 0: [737721658, [-0.5688039796136357, -1, -0.19519638660847805, 0.5688039796136357, 1, 0.19519638660847805]] },
      e4devc: { 0: [570457089, [-0.500442518387402, -1, -0.20203253273110142, 0.500442518387402, 1, 0.20203253273110142]] },
      e4devcm: { 0: [2815317417, [-0.500442518387402, -1, -0.20142216254158146, 0.500442518387402, 1, 0.20142216254158146]] },
      e4devd: { 0: [3595118138, [-0.5554979094821009, -1, -0.22193060090945158, 0.5554979094821009, 1, 0.22193060090945158]] },
      e4devdm: { 0: [1677283765, [-0.5557420575579088, -1, -0.2218085268715476, 0.5557420575579088, 1, 0.2218085268715476]] },
      e4deve: { 0: [1560026928, [-0.8339793084505752, -1, -0.23950926236762596, 0.8339793084505752, 1, 0.23950926236762596]] },
      e4devem: { 0: [3840831221, [-0.8344676046021913, -1, -0.239265114291818, 0.8344676046021913, 1, 0.239265114291818]] },
      e4devf: { 0: [2474222337, [-0.4904019287697989, -1, -0.23902096621601002, 0.4904019287697989, 1, 0.23902096621601002]] },
      e4devfm: { 0: [3305269903, [-0.4882045960875271, -1, -0.23877681814020205, 0.4882045960875271, 1, 0.23877681814020205]] },
      e4devg: { 0: [3706366863, [-0.49052400280770286, -1, -0.17297891170995208, 0.49052400280770286, 1, 0.17297891170995208]] },
      e4devgm: { 0: [809788350, [-0.49052400280770286, -1, -0.1728568376720481, 0.49052400280770286, 1, 0.1728568376720481]] },
      e4devh: { 0: [1160346555, [-0.5517136143070772, -1, -0.22644734031189917, 0.5517136143070772, 1, 0.22644734031189917]] },
      e4devhm: { 0: [2252943380, [-0.5518356883449812, -1, -0.22656941434980316, 0.5518356883449812, 1, 0.22656941434980316]] },
      p4mala: { 0: [3982936393, [-0.5873592333750419, -1, -0.23560289315469832, 0.5873592333750419, 1, 0.23560289315469832]] },
      p4malam: { 0: [37711697, [-0.5876033814508499, -1, -0.23584704123050632, 0.5876033814508499, 1, 0.23584704123050632]] },
      p4ravi: { 0: [3417998648, [-0.5083773308511612, -1, -0.2042298654133732, 0.5083773308511612, 1, 0.2042298654133732]] },
      p4ravim: { 0: [3546897087, [-0.5087435529648732, -1, -0.2042298654133732, 0.5087435529648732, 1, 0.2042298654133732]] },
      p52darren: { 0: [2260149616, [-0.5377971739860226, -1, -0.1825006866664632, 0.5377971739860226, 1, 0.1825006866664632]] },
      p52darrenh: { 0: [964790163, [-0.5375530259102146, -1, -0.18237861262855923, 0.5375530259102146, 1, 0.18237861262855923]] },
      p52darrenhf: { 0: [2739856267, [-0.5375530259102146, -1, -0.18237861262855923, 0.5375530259102146, 1, 0.18237861262855923]], 1: [2710721374, [-0.08972441785943175, 0.6247138889736625, 0.01574755088961455, 0.0990020447401349, 0.8955046235541856, 0.17261268959624013]], 2: [4050743272, [-0.10550248725852229, 0.6228522598956269, -0.03387554551835689, 0.11322367015594959, 0.9185766167180394, 0.28589739677114173]], 3: [1085648086, [-0.051942503128147216, 0.8074282052064577, 0.1238746299630726, 0.05844294564653462, 0.837977233191931, 0.1511276589251381]] },
      p5jun: { 0: [1519760058, [-0.7423932615131077, -1, -0.1944639423810541, 0.7423932615131077, 1, 0.1944639423810541]] },
      p5junm: { 0: [694925017, [-0.7423932615131077, -1, -0.19409772026734215, 0.7423932615131077, 1, 0.19409772026734215]] },
      p5koh: { 0: [1462720217, [-0.6855067598498489, -1, -0.27481917783135473, 0.6855067598498489, 1, 0.27481917783135473]] },
      p5kohm: { 0: [1377143406, [-0.6851405377361369, -1, -0.2738425855281228, 0.6851405377361369, 1, 0.2738425855281228]] },
      pho: { 0: [4219160735, [-0.6475417340617085, -1, -0.21045564134647665, 0.6352122562334056, 0.7400738547929319, 0.24756614886928924]], 1: [683452218, [-0.6472975859859005, -0.13293862727744377, -0.14941862239448225, 0.6475417340617085, 1, 0.2053285317545091]], 2: [4063413996, [-0.27762688070314645, -0.793084505752739, -0.2479323709830012, 0.36490981780449844, 0.19531846064638203, 0.2479323709830012]] },
      phohf: { 0: [1774952062, [-0.1064485610522782, 0.6371654408398694, -0.029541917172765282, 0.09155552842799158, 0.9302957243568224, 0.15051728873561815]], 1: [4268499660, [-0.12649922177800832, 0.6584978789635917, -0.05587939085055086, 0.11331522568437756, 0.9860530411694692, 0.27155369731742296]], 2: [769569748, [-0.05859553819391461, 0.8494521927549059, 0.10025330362865079, 0.046449171422467725, 0.8774376659443953, 0.12491225928525651]] }
    };

  /* ================================================================ THE WORLD'S PLAN (WORLD, the tracker's M5; the plan's 3,
     5, 8 and 10). Read before build(): the numbers the chapter's data and every other part take from the places.
     masters/v30.0/WORLD.md writes every one of them out for PLAY and FILMS. Units metres, y up; a Mixamo body at a turn of
     0 faces +z; the lens at a yaw of 0 looks -z.
     TWO POCKET WORLDS, each past the lens's far plane (160 m) from the other (v8.9):
       THE CAFÉ at the origin: a small modern café in an old shophouse unit (inside x -2.5..2.5, z -6.5..3.0, its ceiling
                 3.6), its glass front in black steel on +z (z 3.0) onto the five-foot way (z 3.06..5.0) under the upper
                 floors; THE REAL PLACE since R52 (6 Dec 2026): No. 84 Lorong 25A Geylang, the third unit from Aljunied
                 station's side, its block a 1970s three-storey row (red brick-tile spandrels, louvred vents, cream ledges),
                 the coffee shop at its end; Lorong 25A beyond (z 5.6..15.2), the open field across it, the station's long
                 ribbed roof running across the view to the right; the back lane behind the row (z -8.2..-12.2), reached
                 through the café's store; the bus stop 81011 round the corner on Sims Avenue (docs/research/V30.0-ALJUNIED.md)
       THAILAND 300 m along +x: Grandmaster Pho's small teak room at night, one warm lamp, an altar of white and gold soft
                 behind him (no sacred figure guessed: none is drawn), the garden dark through a window (the plan's 10)
     WHAT b_world.js CHANGES IN THE SKELETON'S DATA (said in WORLD.md, because the places decide it): the spawn, the
     decision's anchor (Darren's table, the one still down), the bounds of what he walks, and the models of the game the
     places stand, declared with their reasons (v17.4) */
  const HX = 300.0;                                    // Thailand's pocket: Grandmaster Pho's room's middle on x
  const WORLD_AT = {
    stand: { x: 0.6, z: -0.85, ry: -1.24 },            // where he stands as KEEP HIM SAFE begins: up from his chair, looking at Darren on the bench
    /* (build 13, R43: play now begins at the door, closing up: inside it, looking down the café to Darren behind his counter) */
    door: { x: 1.55, z: 2.2, ry: 0.33 },
    /* (x 1.42, not 1.5: its X-shaped foot reached his shoes where he sits, 1.75 against 1.68; R20, measured) */
    table: { x: 1.42, z: -1.45 }                       // Darren's table, the one still down (the cups, the amulet set down): the decision's anchor
  };
  Object.assign(DATA.spawn, { x: WORLD_AT.door.x, z: WORLD_AT.door.z, rot: WORLD_AT.door.ry });
  Object.assign(DATA.shrine, { x: WORLD_AT.table.x, z: WORLD_AT.table.z });
  Object.assign(DATA.ghostHome, { x: WORLD_AT.table.x, z: WORLD_AT.table.z });
  Object.assign(DATA.bounds, { minX: -2.6, maxX: HX + 2.0, minZ: -6.6, maxZ: 3.1 });
  /* the models of the game the places stand (each of episode 4; none of episodes 1 to 3: `reuse` stays empty), and why
     each is the thing itself */
  const WORLD_REUSE = {
    w4angsana: "the angsana trees on the grass by the bus stop and along the far pavement (a Singapore road's shade tree): episode 4 chapter 4's estate tree, never seen in episode 5",
    e4banana: "the banana plants in Grandmaster Pho's garden in Thailand, dark through his window: episode 4 chapter 1's (his Thailand)",
    /* (R49: the people outside, each from its lighter body, its takes read from its near file: b_world.js THE PEOPLE OUTSIDE) */
    p5koh: "Mr Koh's body (episode 4 chapter 5, the devotee in the red polo): only its takes are read, for a man walking the far pavement and one on the station's platform (R49: people outside, no new model)",
    p5kohm: "Mr Koh's lighter body (episode 4 chapter 5), drawn for those two, far from the café and from each other",
    p4ravi: "Ravi's body (episode 4 chapter 4, Amma's son in the navy polo): only its takes are read, for a man waiting at the bus stop (seen only from across the road), one on the platform and one at a stall at first light (R49)",
    p4ravim: "Ravi's lighter body (episode 4 chapter 4), drawn for those three",
    p4mala: "Mala's body (episode 4 chapter 4, Amma's daughter in the yellow kurta): only its takes are read, for a woman walking the far pavement, one on the platform and one at a stall at first light (R49)",
    p4malam: "Mala's lighter body (episode 4 chapter 4), drawn for those three",
    p5jun: "Jun's body (episode 4 chapter 5, the second follower in the white tee): only its takes are read, for a young man walking along the café's side and down the five-foot way past its glass, and one on the platform (R49)",
    p5junm: "Jun's lighter body (episode 4 chapter 5), drawn for those two",
    /* (R52: the real street's parked cars and the station's bicycle park) */
    e4sedanfar: "the cars parked along Lorong 25A's far kerb and in the car park (the satellite pictures' cars), the two taxis at the stand and the sedans in the night's traffic (R53): episode 4 chapter 1's sedan, its lighter file, each its own paint, never seen in episode 5",
    w4bicycle: "the bicycles in the station's bicycle park at the Lorong 25A end (its photograph): episode 4 chapter 4's bicycle against a corridor wall, never seen in episode 5",
    /* (R53, "The outside still feels and looks very empty": the night's traffic, the coffee shop's people, more passers-by) */
    e4suvfar: "the SUVs in the night's traffic on Lorong 25A and Sims Avenue (black, dark grey, blue): episode 4 chapter 1's night-traffic SUV, its lighter file, its own paint each, never seen in episode 5",
    /* (the people: eight of the Wai Kru's crowd, nobody the story turns on (build 16's first cast had Amma, Ton, the woman at
       Grandmaster Pho's bench and a master in red there: people the player knows by name, never passers-by; recast before it
       went live). Each was made for the temple's ground, barefoot: every one stands 12 m and more from any lens that sees
       it (the taxi stand from ending D's run, the nearest), where a foot is a few pixels) */
    e4devg: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the young man in the white polo with orange trim): only its takes are read, for the coffee shop's man at its drinks stall, his polo its staff's",
    e4devgm: "his lighter body (episode 4 chapter 3), behind the coffee shop's drinks stall",
    e4devb: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the woman in the same white polo with orange trim): only its takes are read, for the coffee shop's other hand, among its tables",
    e4devbm: "her lighter body (episode 4 chapter 3), among the coffee shop's tables",
    e4devh: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the old man in glasses, his white shirt): only its takes are read, for a man at the drinks stall's counter waiting for his drink",
    e4devhm: "his lighter body (episode 4 chapter 3), at the coffee shop's counter",
    e4devd: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the old man in the pale lilac shirt and trousers): only its takes are read, for an uncle standing at the coffee shop's front by the road",
    e4devdm: "his lighter body (episode 4 chapter 3), at the coffee shop's front",
    e4devc: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the young man with the sling bag, his white tee and khaki trousers): only its takes are read, for a man waiting at the taxi stand",
    e4devcm: "his lighter body (episode 4 chapter 3), at the taxi stand across the road",
    e4deve: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the auntie with grey curls): only its takes are read, for a woman waiting at the taxi stand",
    e4devem: "her lighter body (episode 4 chapter 3), at the taxi stand across the road",
    e4devf: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the young woman in the white blouse): only its takes are read, for a woman by the station's footpath waiting for her lift",
    e4devfm: "her lighter body (episode 4 chapter 3), at the turning area across the road",
    e4deva: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the young woman with long hair, her white tee): only its takes are read, for one more on the station's platform, waiting for a late train",
    e4devam: "her lighter body (episode 4 chapter 3), on the platform, 7 m up and 30 m off",
    e4moto: "two motorbikes parked on the coffee shop's forecourt: episode 4 chapter 1's underbone with its front basket, never seen in episode 5"
  };
  for (const k of Object.keys(WORLD_REUSE)) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  Object.assign(DATA.reuseInEpisode, WORLD_REUSE);
  /* THE CAFÉ'S THINGS, by the keys THINGS lands them under (masters/v30.0/props/keys.json; keys.py adds a landed one to
     `assets`): each stood now at its place with an invisible stand-in for its collision, drawn the moment its file is in
     the build, so nothing moves when it lands (v4.7). The ones not made yet (Meshy's, after the top-up) are named here
     by the keys this part expects; a different key is one line here */
  const WK = {
    counter: 'w52counter', till: 'w52till', table: 'w52table', bench: 'w52bench', shelf: 'w52shelf', menu: 'w52menu',
    clock: 'w52clock', sign: 'w52sign', hook: 'w52hook', bin: 'w52bin', busstop: 'w52busstop', cup: 'w52cup',
    kopi: 'w52kopi', saucer: 'w52saucer', glass: 'w52glass',
    espresso: 'w52espresso', chair: 'w52chair', jacket: 'w52jacket',
    grinder: 'w52grinder', monstera: 'w52monstera', pothos: 'w52pothos', rubber: 'w52rubber',
    mrtlead: 'w52mrtlead', mrtmid: 'w52mrtmid'
  };

  function build(ctx) {
    /* ================================================================ THE MACHINERY, COPIED (masters/v30.0/assemble.py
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

    /* ================================================================ THE PLACES (WORLD, M5; masters/v30.0/WORLD.md)
       THE CAFÉ: inside x -2.5..2.5 (5 m between its party walls), z -6.5..3.0, the ceiling 3.6 (an old shophouse's ground
         floor). The glass front at z 3.0, its door at x 1.15..2.05; the seating in its front half (the bench seat along the
         +x wall, Darren's table before it, five more tables, three with their chairs up); the counter across its back half
         (x -2.45..-0.05, its customers' face at z -4.225), the till at its -x end and the owner's shelf on the -x wall
         beside it; behind the counter the back bar along the partition (its sink and tap), the fridge; the store behind the
         partition (z -8.0..-6.62, its door at x 1.1..1.95, shut), the back door in its back wall onto the back lane
       THAILAND: x HX-1.8..HX+1.8, z -1.8..1.8, the ceiling 2.6; Grandmaster Pho on his cushion at (HX, -0.8) facing +z */
    const CAFE_IN = { x0: -2.5, x1: 2.5, z0: -6.5, z1: 3.0, ceil: 3.6 };
    const STORE = { x0: -2.5, x1: 2.5, z0: -8.0, z1: -6.62, ceil: 3.0 };
    const COUNTER = { x0: -2.48, x1: -0.02, z0: -4.902, z1: -4.198, top: 1.05, cx: -1.25, cz: -4.55 };   // (w52counter's own: 2.46 x 0.704)
    const BACKBAR = { x0: -2.5, x1: 0.1, z0: -6.5, z1: -5.9, top: 0.9, sink: -1.55 };
    const FRIDGE = { x0: 0.22, x1: 0.92, z0: -6.5, z1: -5.82, h: 1.95 };
    const BENCH = { x0: 2.0, x1: 2.5, z0: -2.35, z1: -0.55, seat: 0.45, cz: -1.45, head: -2.15, foot: -0.75 };
    const TABLE = { x: WORLD_AT.table.x, z: WORLD_AT.table.z, top: 0.75, r: 0.35, away: { x: 1.15, z: 0.45 } };
    const HIS_CHAIR = { x: 0.88, z: -1.45, ry: Math.PI / 2, seat: 0.46 };
    const TABLES = [   // the five other tables: [x, z, chairs up?]
      { x: -1.5, z: 2.25, up: false, name: 'window' }, { x: 0.35, z: 2.25, up: true, name: 't3' },
      { x: -1.8, z: 0.35, up: true, name: 't4' }, { x: -1.8, z: -1.35, up: true, name: 't5' }, { x: 0.05, z: -0.15, up: false, name: 't6' }];
    const WINDOW_SEAT = { x: -1.5, z: 1.6, ry: 0, seat: 0.46 };   // ending A: the chair at the window table, facing the glass
    /* A CHAIR UP ON A TABLE (R48's debug, build 13): its SEAT flat on the top and its back hanging over the edge, as a café puts
       them up. The chair's seat top measured from its own points (assets/w52chair.glb: the whole seat's last slice at 0.453 m,
       its back above from 0.455, its uprights' inner face 0.09 m behind the model's middle); set from its lowest point, as before,
       every chair up stood on the tip of its back with its seat 0.39 m over the marble. UP_OFF: the chair's middle from the
       table's, so its back's uprights clear the top's edge (0.35) by 6.5 cm and two seats on one table meet with 1 cm between */
    const CHAIR_SEAT = 0.455, UP_OFF = 0.325;
    const DOOR_FRONT = { x0: 1.15, x1: 2.05, h: 2.25 }, DOOR_STORE = { x0: 1.1, x1: 1.95, h: 2.1 }, DOOR_BACK = { x0: 1.1, x1: 2.0, h: 2.1 };
    const CLOCK = { x: 2.5, y: 1.6, z: -2.3 };                     // its base on the +x wall over the bench's head end (its face's centre 0.15 higher)
    const TILL = { x: -1.95, y: 1.05, z: -4.6 };
    const SHELF = { x: -2.4, y: 1.22, z: -4.6 };                    // the owner's shelf on the -x wall beside the till (its brackets' foot; its back on the wall at x -2.5)
    const TAP = { x: BACKBAR.sink, y: 1.18, z: -6.33 };
    /* THE STREET (R52, 6 Dec 2026: the real one, Lorong 25A Geylang, measured: docs/research/V30.0-ALJUNIED.md, "R52"). x along
       the row (+x south, toward Sims Avenue), z out of the café's front (+z across the road, west-north-west). The café is No. 84,
       the unit x -2.6..2.6 of the station end's block (Nos. 90 to 82, x -18.2..7.8); the driveway to the back lane x 7.8..15.6;
       block B (Nos. 80 to 64) and the corner block (62 to 56) on to Sims Avenue's kerb near x 101. The road: two lanes z 5.6..12.8,
       the far side's parking bays 12.8..15.2, its kerb, its footpath to 17.0, the open field beyond */
    const GY_WAY = -0.02, GY_KERB = -0.30, GY_ROAD = -0.45, GY_LANE = -0.10;
    const STREET = { z0: 3.06, way: 5.0, drain: 5.45, kerb: 5.6, road: [5.6, 12.8], park: [12.8, 15.2], far: 15.2, path: 17.0,
                     x0: -18.2, x1: 7.8, side: [7.8, 15.6], b0: 15.6, end: 97.0, sims: 101.3,
                     soffit: 3.5, up1: 7.1, up2: 10.5, top: 11.3, unit: 5.2, y: GY_WAY };
    const LANE = { x0: -18.2, x1: 15.6, z0: -12.2, z1: -8.2, y: GY_LANE, lamp: { x: 1.55, y: 2.55, z: -8.32 } };
    /* SIMS AVENUE (ending D): one way, four lanes going east (toward -z here), its middle line through the junction with Lorong 25A
       (traffic lights) at `o`, running along `d`, its north side (the row's) along `n`; its carriageway `half` either side of the
       middle, its pavements `kerbW` wide. THE BUS STOP 81011, "After Aljunied Station", on its north kerb 51 m east of the junction
       (the map's node, the satellite pictures' shelter): the shelter's middle 8 m off the middle line, its open front to the road */
    const SIMS = { o: [110.5, 7.9], d: [-0.3634, -0.9317], n: [-0.9317, 0.3634], half: 6.6, kerbW: 3.4 };
    const BUS = { x: SIMS.o[0] + 51 * SIMS.d[0] + 8.0 * SIMS.n[0], z: SIMS.o[1] + 51 * SIMS.d[1] + 8.0 * SIMS.n[1], y: GY_KERB, seat: 0.42, ry: Math.atan2(-SIMS.n[0], -SIMS.n[1]) };
    const THAIRM = { x0: HX - 1.8, x1: HX + 1.8, z0: -1.8, z1: 1.8, ceil: 2.6 };
    const CUSHION = { x: HX, z: -0.8, top: 0.12 };
    const EYE = 1.62;
    const DEG = Math.PI / 180;
    const world = new THREE.Group(); world.name = 'e5c2'; scene.add(world);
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
       as episode 4 and episode 5 chapter 1 copied them), and the merged pieces of what never moves */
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
        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS52[key] && TWINS52[key][mk];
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
       it and mended it and episode 5 chapter 1 carries it (one skeleton and several skins a person, the takes at weights, the
       films' poses by the clock, the feet set down by their own lowest contact, the head's and the shoulders' restraint, the
       levels by the lens, a Meshy rig's spine read as a Mixamo rig's), and its posture laws for a body sat or stood up
       straight. Every one of its laws was learned on those chapters' bodies; see its own notes. The one change
       (assemble.py EDITS): the bodies drawn without mipmaps are this chapter's (p52) and the stand-ins' as their own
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
    const NOMIP = /^p(52|51|5|4)/;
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
      (i === 0 && FACES52 && /hf$/.test(key) ? FACES52.turn(P, () => parseOnce(key)) : parseOnce(key)).then((r) => (i === 0 && ctx.faces && ctx.faces.opened ? ctx.faces.opened(r, (d) => { parsePend += d; }) : r)).then(({ scene: src, kept = null }) => {
        if (!alive || !P.model) return;
        const made = [];
        src.traverse(sm => { if (!sm.isSkinnedMesh) return;
          const bones = sm.skeleton.bones.map(b => P.bone[b.name]);
          if (bones.some(b => !b)) { console.warn(key + ': a bone of it is not on ' + P.key); return; }
          let mat = sm.material;
          if (!mat.map) { let near = null; for (const q of P.lv[1]) for (const nm of [].concat(q.material)) if (nm.name === mat.name) near = nm; if (near) mat = near; }
          if (mat.map) sheetOf(P.key, mat.map);
          const mesh = new THREE.SkinnedMesh(sm.geometry, mat); if (sm.morphTargetDictionary) { mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }
          else if (kept && mat.name === 'face') { mesh.morphTargetDictionary = Object.fromEntries(kept.names.map((k, j) => [k, j])); mesh.morphTargetInfluences = kept.names.map(() => 0); Object.assign(mesh.userData, sm.userData); mesh.userData.fxL = kept.L; }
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

    /* ---------------------------------------------- THE GROUND. Play stands only on the café's floor (y 0: the walk test
       floods it, stage.keepIn holds it). Outside, each surface's own height, for a film's lens and its people: the five-foot
       way a step down, the drain and the kerbs, the road, the back lane, the bus stop's pavement; Thailand's room y 0 */
    /* (R52) a point inside an outline [[x, z], ...] */
    function inPoly(P, x, z) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, zi] = P[i], [xj, zj] = P[j];
      if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; }
    function flatGround(x, z) {
      if (x > 150) return 0;
      if (x > CAFE_IN.x0 - 0.01 && x < CAFE_IN.x1 + 0.01 && z > STORE.z0 - 0.01 && z < CAFE_IN.z1 + 0.01) return 0;
      /* (R52) Sims Avenue: its carriageway, then its pavements, along its stretch */
      const so = (x - SIMS.o[0]) * SIMS.n[0] + (z - SIMS.o[1]) * SIMS.n[1], st = (x - SIMS.o[0]) * SIMS.d[0] + (z - SIMS.o[1]) * SIMS.d[1];
      if (st > -45 && st < 115) { if (Math.abs(so) < SIMS.half) return GY_ROAD; if (Math.abs(so) < SIMS.half + SIMS.kerbW + 0.5 && (so < 0 || st > 6 || st < -6)) return GY_KERB; }
      if (z < STREET.z0 && z > LANE.z0 - 0.5 && z < LANE.z1 && x > LANE.x0 && x < STREET.side[0]) return GY_LANE;
      /* the driveway to the back lane, from the road back past the lane */
      if (x > STREET.side[0] && x < STREET.side[1] && z < STREET.road[0] && z > LANE.z0 - 4) return GY_ROAD;
      /* the five-foot way (and the coffee shop's forecourt by the row's end), then the kerb strip */
      if (z >= STREET.z0 && z < STREET.way && x > -27 && x < STREET.end) return GY_WAY;
      if (x > -27 && x < -18.2 && z > -6 && z < STREET.kerb) return GY_WAY;
      if (z >= STREET.way && z < STREET.road[0] && x > -18.2 && x < STREET.end) return GY_KERB;
      /* Lorong 25A, its parking bays, its turning area under the station's side */
      if (inPoly(TURN, x, z)) return GY_ROAD;
      if (z >= STREET.road[0] && z < STREET.far && x > -8 && x < 108) return GY_ROAD;
      return GY_KERB;
    }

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
    /* a radial pool of light, a soft-edged rectangle, a glow: pictures of light, never a light */
    const poolTex = (() => { const [c, x] = wCanvas(128, 128);
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
    const rectTex = (() => { const [c, x] = wCanvas(64, 128); x.clearRect(0, 0, 64, 128);
      x.filter = 'blur(4px)'; x.fillStyle = '#ffffff'; x.fillRect(8, 8, 48, 112); return tex(done(THREE, c, false)); })();
    const glowTex = (() => { const [c, x] = wCanvas(64, 64);
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();

    /* the café's surfaces (a night look: each warmed a little by its own emissive, as the service lights would) */
    const mConcrete = M({ map: wPic(wConcrete(52001), 2.4, 2.4), roughness: 0.42, metalness: 0.05, emissive: 0x0e0c0a });
    const mBrick = M({ map: wPic(wBrick(52002), 1.2, 1.2), roughness: 0.92, emissive: 0x1a0e08 });
    const mLime = M({ map: wPic(wPaint('#e4dfd2', 52003, 130, 0.02), 1.4, 1.4), roughness: 0.94, emissive: 0x1c1812 });
    const mDado = M({ map: wPic(wPaint('#2f4a3e', 52004, 90, 0.03), 1.2, 1.2), roughness: 0.5, emissive: 0x060a08 });   // the bench wall's deep green to the dado
    const mSubway = M({ map: wPic(wTiles(512, 512, 4, 8, [236, 234, 226], '#a8a49a', 52005, 0.04, 6, 0.5), 0.6, 0.6), roughness: 0.22, emissive: 0x141412 });
    const mCeil = M({ map: wPic(wBoards(52006, [222, 218, 206], 40, 512, '#b4b0a6'), 2.0, 2.0), roughness: 0.9, emissive: 0x3a362e });   // the upper floor's boards from below, painted
    const mJoist = M({ color: 0xdcd8cc, roughness: 0.85, emissive: 0x141210 });
    const mJoistDark = M({ color: 0x4a3020, roughness: 0.45 });          // the dado's timber rail, oiled
    const mSteel = M({ color: 0x1c1d1e, roughness: 0.45, metalness: 0.5 });             // the glass front's black steel
    const mSteelBr = M({ color: 0xa8acb0, roughness: 0.32, metalness: 0.75 });          // brushed stainless (the back bar's top, the fridge, the sink)
    const mWhiteCab = M({ color: 0xeae8e2, roughness: 0.4 });
    const mOakDark = M({ map: wPic(wBoards(52007, [104, 72, 44], 24), 1.0, 1.0), roughness: 0.5 });
    const mDoorGreen = M({ map: wPic(wPaint('#2c463c', 52008, 60, 0.04), 1.0, 1.0), roughness: 0.55 });
    const mDoorSteel = M({ map: wPic(wPaint('#5a6066', 52009, 90, 0.06), 1.0, 1.0), roughness: 0.55, metalness: 0.3 });
    const mCarton = M({ map: wPic(wPaint('#a88a5c', 52010, 60, 0.05), 0.6, 0.6), roughness: 0.95 });
    const mGlassFront = M({ color: 0x9cb0c0, roughness: 0.06, metalness: 0.3, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
    const mGlassCase = M({ color: 0xd8e4ea, roughness: 0.04, metalness: 0.4, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide, emissive: 0x101418 });
    const mShadeBlack = M({ color: 0x18191a, roughness: 0.35, metalness: 0.4 });
    const mShadeIn = M({ color: 0xf2eee4, roughness: 0.6, emissive: 0x3a3428 });
    const mBrass = M({ color: 0xa88850, roughness: 0.35, metalness: 0.8 });
    const mCord = M({ color: 0x141414, roughness: 0.8 });
    const mBulbOn = B({ color: 0xffe6b8 }), mBulbOff = M({ color: 0x8a847a, roughness: 0.2, emissive: 0x0a0806 });
    const mRubber = M({ color: 0x1a1a1a, roughness: 0.9 });
    /* the street's surfaces */
    const mQuarry = M({ map: wPic(wQuarry(52020), 0.8, 0.8), roughness: 0.62 });
    const mFaces = ['#e8e2d2', '#cfd2cc', '#d9c9a8', '#c6cfc6', '#e2d6c6', '#b9bdb8'].map((h, i) => M({ map: wPic(wWeather(h, 52021 + i), 2.4, 3.4), roughness: 0.92 }));
    const mMould = M({ map: wPic(wPaint('#efece2', 52030, 60, 0.03), 1.0, 1.0), roughness: 0.85 });
    const mSoffit = M({ map: wPic(wPaint('#d4d0c4', 52031, 80, 0.03), 1.6, 1.6), roughness: 0.95, emissive: 0x0e0c0a });
    const mAsphalt = M({ map: wPic(wAsphalt(52032), 3, 3), roughness: 0.92 });
    const mKerb = M({ map: wPic(wPaint('#8e8c86', 52033, 80, 0.05), 0.8, 0.8), roughness: 0.9 });
    const mGrate = M({ map: wPic((() => { const [c, x] = wCanvas(64, 64); x.fillStyle = '#2a2c2e'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#0c0d0e'; for (let i = 0; i < 8; i++) x.fillRect(i * 8 + 2, 0, 4, 64); return c; })(), 0.25, 0.25), roughness: 0.7, metalness: 0.3 });
    const mPave = M({ map: wPic(wTiles(256, 256, 4, 4, [150, 146, 138], '#5e5b55', 52034, 0.1, 30), 1.2, 1.2), roughness: 0.85 });
    const mGrass = M({ map: wPic((() => { const [c, x] = wCanvas(128, 128), r = rng(52035); x.fillStyle = '#26381e'; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 3000; i++) { const g = 40 + r() * 60; x.fillStyle = `rgba(${g * 0.6 | 0},${g | 0},${g * 0.4 | 0},0.5)`; x.fillRect(r() * 128, r() * 128, 1, 2 + r() * 3); } return c; })(), 1.0, 1.0), roughness: 1.0 });
    const mLineW = B({ color: 0xcfcfc6 }), mLineY = B({ color: 0xb8922c });
    const mShutters = [[118, 132, 140], [90, 110, 96], [150, 150, 146], [132, 96, 78]].map((b, i) => M({ map: wPic(wShutter(b, 52040 + i), 0.6, 1.2), roughness: 0.6, metalness: 0.25 }));
    const mGrille = M({ map: wPic(wGrille(52045), 0.5, 1.0), roughness: 0.5, metalness: 0.5, alphaTest: 0.5, side: THREE.DoubleSide });
    const mDarkShop = B({ color: 0x0c0e12 });                                         // a shut shop behind its glass, unlit
    const mPaneOut = M({ color: 0x1a2232, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
    const mDarkRoom = B({ color: 0x141820 });
    const mLitCurt = [B({ map: wPic(wCurtain('#e8b878', 52046), 1, 1), color: 0xc08a50 }), B({ map: wPic(wCurtain('#d8dce8', 52047), 1, 1), color: 0x8a94a8 })];
    const mDarkCurt = M({ map: wPic(wCurtain('#5a5048', 52048), 1, 1), roughness: 0.95 });
    /* a block's window from outside: its frame, its two panes, behind them a curtain (lit or not) */
    function wWindow(cur, seed) { const [c, x] = wCanvas(128, 96), r = rng(seed); x.fillStyle = '#3a3c3e'; x.fillRect(0, 0, 128, 96);
      x.drawImage(wCurtain(cur, seed), 6, 6, 116, 84); x.fillStyle = '#3a3c3e'; x.fillRect(62, 0, 4, 96); x.fillRect(0, 44, 128, 3);
      x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(8, 8, 50, 30); return c; }
    const mLitWin = [B({ map: tex(done(THREE, wWindow('#e8b878', 52057), false)), color: 0xb07a48 }), B({ map: tex(done(THREE, wWindow('#d8dce8', 52058), false)), color: 0x7a8498 })];
    const mDarkWin = B({ map: tex(done(THREE, wWindow('#2a2a30', 52059), false)), color: 0x606068 });
    const mBreeze = M({ map: wPic((() => { const [c, x] = wCanvas(128, 128); x.fillStyle = '#d8d4c8'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#1e1c1a';
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(i * 32 + 16, j * 32 + 16, 11, 0, Math.PI * 2); x.fill(); } return c; })(), 0.6, 0.6), roughness: 0.9 });
    const mRoofTile = M({ map: wPic((() => { const [c, x] = wCanvas(256, 256), r = rng(52049); x.fillStyle = '#4a2a20'; x.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 16; j++) for (let i = -1; i < 13; i++) { const k = 0.75 + r() * 0.3, ox = (j % 2) * 10.7; x.fillStyle = `rgb(${(130 * k) | 0},${(66 * k) | 0},${(48 * k) | 0})`; x.fillRect(i * 21.3 + ox, j * 16 + 1, 19, 13); } return c; })(), 1.6, 1.2), roughness: 0.85 });
    /* (R52) THE REAL PLACE'S SURFACES: block A's face (its red brick-tile spandrels, its louvred vents, its cream concrete, its
       aluminium frames, its flat roof), the coffee shop's inside (white tiles, its floor, its lit ceiling), its red awnings, the
       minimart's lit shelves, the footpaths' concrete paving, the field's worn paths, the church's white walls, the bollards */
    function wBrickTile(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed), TW = 64, TH = 16;
      x.fillStyle = '#b9ad9c'; x.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 16; j++) for (let i = -1; i <= 4; i++) { const ox = (j % 2) * TW / 2, k = 0.82 + r() * 0.3;
        x.fillStyle = `rgb(${(150 * k) | 0},${(62 * k) | 0},${(48 * k) | 0})`; x.fillRect(i * TW + ox + 1.5, j * TH + 1.5, TW - 3, TH - 3); }
      wSpots(x, 256, 256, r, 40, 0.06, 10, 40);
      return c;
    }
    function wLouvre(base, seed) {
      const [c, x] = wCanvas(64, 128), r = rng(seed), [R, G, Bl] = base;
      for (let j = 0; j < 128; j++) { const u = (j % 16) / 16, k = u < 0.3 ? 0.35 : 0.85 + 0.15 * Math.sin(u * Math.PI);
        x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(0, j, 64, 1); }
      wSpots(x, 64, 128, r, 10, 0.05, 4, 16); return c;
    }
    const mCreamA = M({ map: wPic(wWeather('#e4d9c2', 52110), 2.4, 3.4), roughness: 0.9 });
    const mFacesA = M({ map: wPic(wWeather('#d6cbb4', 52111), 2.4, 3.4), roughness: 0.92 });
    const mTileA = M({ map: wPic(wBrickTile(52112), 1.0, 1.0), roughness: 0.8 });
    const mLouvreA = M({ map: wPic(wLouvre([226, 218, 198], 52113), 0.6, 0.52), roughness: 0.85 });
    const mAlu = M({ color: 0xb8bcc0, roughness: 0.4, metalness: 0.6 });
    const mRoofFlat = M({ map: wPic(wConcrete(52114), 3.0, 3.0), roughness: 0.95 });
    const mKopiFloor = M({ map: wPic(wTiles(256, 256, 4, 4, [170, 160, 146], '#6a6258', 52115, 0.06, 20), 1.2, 1.2), roughness: 0.5, emissive: 0x1a1a18 });
    const mKopiTile = M({ map: wPic(wTiles(512, 512, 8, 8, [236, 236, 228], '#a8a49a', 52116, 0.04, 4), 1.2, 1.2), roughness: 0.25, emissive: 0x2a2a28 });
    const mKopiWall = M({ map: wPic(wPaint('#e8e4d6', 52117, 80, 0.03), 1.4, 1.4), roughness: 0.9, emissive: 0x262420 });
    const mKopiCeil = M({ map: wPic(wPaint('#ecebe4', 52118, 60, 0.02), 1.6, 1.6), roughness: 0.9, emissive: 0x2c2c2a });
    const mAwning = M({ map: wPic(wPaint('#8e2a22', 52119, 60, 0.05), 1.2, 1.2), roughness: 0.8, side: THREE.DoubleSide });
    const mMiniLit = B({ map: wPic((() => { const [c, x] = wCanvas(256, 256), r = rng(52120); x.fillStyle = '#e8eef2'; x.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 5; j++) { x.fillStyle = '#9aa2aa'; x.fillRect(0, j * 52 + 44, 256, 6);
        for (let i = 0; i < 22; i++) { const h = 18 + r() * 22; x.fillStyle = `hsl(${(r() * 360) | 0},${(40 + r() * 40) | 0}%,${(40 + r() * 25) | 0}%)`; x.fillRect(i * 11.6 + 1, j * 52 + 44 - h, 9, h); } }
      return c; })(), 2.4, 2.8), color: 0xc8d0d8 });
    const mPaveC = M({ map: wPic(wTiles(256, 256, 2, 2, [150, 148, 142], '#6e6c66', 52121, 0.06, 20), 1.0, 1.0), roughness: 0.9 });
    const mDirt = M({ map: wPic(wPaint('#6a573e', 52122, 120, 0.08), 1.6, 1.6), roughness: 1.0 });
    const mDirtEdge = M({ map: wPic(wPaint('#4e4a32', 52123, 120, 0.08), 1.6, 1.6), roughness: 1.0 });
    const mChurch = M({ map: wPic(wWeather('#e8e6e0', 52124), 3.0, 3.0), roughness: 0.9 });
    /* (R52) the ground beyond the built street, under the far plane; the school's floors (one storey, 3.6 m, tiled along: the
       parapet of its corridor, the dark of the corridor behind it, the slab's edge); its corridors' lights */
    const mFarGround = M({ map: wPic(wPaint('#202a1c', 52441, 160, 0.06), 6.0, 6.0), roughness: 1.0 });
    const mSchoolFace = M({ map: wPic((() => { const [c, x] = wCanvas(128, 128), r = rng(52442); x.fillStyle = '#d8d6cc'; x.fillRect(0, 0, 128, 128);
      x.fillStyle = '#3a3f46'; x.fillRect(0, 10, 128, 62); for (let i = 0; i < 4; i++) { x.fillStyle = '#20252c'; x.fillRect(6 + i * 32, 20, 22, 48); }
      x.fillStyle = '#ebe9e0'; x.fillRect(0, 72, 128, 34); x.fillStyle = '#b8b6ae'; x.fillRect(0, 104, 128, 4); x.fillRect(0, 6, 128, 4);
      wSpots(x, 128, 128, r, 30, 0.05, 6, 20); return c; })(), 4.0, 3.6), roughness: 0.92 });
    const mSchoolLamp = B({ color: 0xe8ecd8 });
    const mBollard = M({ map: wPic((() => { const [c, x] = wCanvas(64, 128); x.fillStyle = '#8e9294'; x.fillRect(0, 0, 64, 128);
      x.fillStyle = '#e07a1c'; x.fillRect(0, 18, 64, 34); x.fillStyle = '#8e9294'; for (let i = -2; i < 6; i++) { x.beginPath(); x.moveTo(i * 16, 52); x.lineTo(i * 16 + 8, 52); x.lineTo(i * 16 + 24, 18); x.lineTo(i * 16 + 16, 18); x.fill(); }
      return c; })(), 0.48, 0.95), roughness: 0.6 });
    const mBollardTop = M({ color: 0x8a8e90, roughness: 0.5 });
    /* THE STREET'S SIGNS AS ONE PICTURE (R49, 5 Dec 2026: "What the hell is even kemuning? Use a real station name, make it look
       more singapore. And the street outside dont even look like singapore"): every board that carries Chinese or Tamil, the
       station's (Aljunied, EW9: R52, its entrance board and its platform boards as its photographs show them), and the shops',
       the coffee shop's, the food court's and the taxi stand's, each in English and Chinese as Singapore's
       are, drawn once by masters/v30.0/props/signs/make.py with the fonts of the machine that drew it (a phone's canvas may have
       no Chinese or Tamil font, and would draw boxes): assets/w52signs.webp, 2048 x 1024. SIGNCELL is its layout, make.py's
       numbers; each board a rectangle of it laid on its quad (signQ), turned the right way up (the picture is an image bitmap,
       never flipped: v 0 its top row). Each material stays unseen until the picture has landed (no blank board is drawn) */
    const SIGNTEX = { W: 2048, H: 1024, tx: null, mats: [] };
    /* (R52: the station's own boards as its photographs show them: its entrance board over Exit A, its two platform boards; the
       boards 0..17 the row's shops, 12 the coffee shop, 18 the corner's food court, 19 the taxi stand's, 20 the pylon's strip) */
    const SIGNCELL = { entrance: [0, 0, 1024, 200], platZh: [1024, 0, 1536, 224], platTa: [1536, 0, 2048, 224],
                       board: (i) => [(i % 4) * 512, 368 + ((i / 4) | 0) * 80, (i % 4) * 512 + 512, 368 + ((i / 4) | 0) * 80 + 80] };
    function signMat(lit, k, emissive = 0x080604) {
      const m = lit ? B({ color: 0xffffff }) : M({ color: 0xffffff, roughness: 0.72, emissive });
      m.color.multiplyScalar(k); m.visible = !!SIGNTEX.tx; if (SIGNTEX.tx) m.map = SIGNTEX.tx; SIGNTEX.mats.push(m); return m;
    }
    if (have('w52signs')) { parsePend++;
      loadImageTexture('w52signs', 'image/webp').then(tx => { parsePend--; if (!alive) return;
        if (!tx) { console.warn('e5c2 world: the street\'s signs (w52signs) did not load: their boards stay unseen'); return; }
        tx.flipY = false; tx.needsUpdate = true; madeTex.push(tx); SIGNTEX.tx = tx;
        for (const m of SIGNTEX.mats) { m.map = tx; m.visible = true; m.needsUpdate = true; } }); }
    /* a board of the sheet on a quad (a, b, c, d: its corners from the bottom left, anticlockwise as seen) */
    function signQ(mat, a, b, c, d, cell) {
      const [x0, y0, x1, y1] = cell, u0 = x0 / SIGNTEX.W, u1 = x1 / SIGNTEX.W, vT = y0 / SIGNTEX.H, vB = y1 / SIGNTEX.H, Bt = batchOf(mat);
      const nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1, P = [a, b, c, a, c, d], U = [[u0, vB], [u1, vB], [u1, vT], [u0, vB], [u1, vT], [u0, vT]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx / nl, ny / nl, nz / nl); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* a board standing in the plane z = Z (x0..x1, y0..y1), facing +z (f 1) or -z (f -1), as vquadZ lays a picture once */
    function signZ(mat, Z, x0, x1, y0, y1, f, cell) {
      signQ(mat, f > 0 ? [x0, y0, Z] : [x1, y0, Z], f > 0 ? [x1, y0, Z] : [x0, y0, Z], f > 0 ? [x1, y1, Z] : [x0, y1, Z], f > 0 ? [x0, y1, Z] : [x1, y1, Z], cell);
    }
    /* (the boards' looks: the shops' at night as the street's paint is painted, half; a lit box left on; the station's own boards
       lit) */
    const mSignRow = signMat(false, 0.5), mSignLit = signMat(true, 0.85), mSignStation = signMat(true, 0.86);
    /* the café's own board over its door: its name (a plain word, no brand) and a cup, white on black */
    const mCafeSign = (() => { const [c, x] = wCanvas(512, 96), r = rng(52056); x.fillStyle = '#141414'; x.fillRect(0, 0, 512, 96); wSpots(x, 512, 96, r, 20, 0.04);
      /* (R52: its words fitted to the board, measured: at 44 px they ran past its edge, "BAKES" cut to "BAKI") */
      x.fillStyle = '#efeae0'; x.font = '600 44px Helvetica, Arial, sans-serif'; const cw = x.measureText('COFFEE  &  BAKES').width;
      x.font = `600 ${Math.min(44, Math.floor(44 * 336 / Math.max(1, cw)))}px Helvetica, Arial, sans-serif`; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('COFFEE  &  BAKES', 150, 50);
      x.strokeStyle = '#efeae0'; x.lineWidth = 4; x.beginPath(); x.moveTo(70, 34); x.lineTo(74, 70); x.lineTo(108, 70); x.lineTo(112, 34); x.stroke(); x.beginPath(); x.arc(118, 48, 9, -Math.PI / 2, Math.PI / 2); x.stroke();
      x.beginPath(); x.moveTo(62, 76); x.lineTo(120, 76); x.stroke();
      return M({ map: tex(done(THREE, c, false)), roughness: 0.5, emissive: 0x101010 }); })();
    /* (R52) the coffee shop's tables and stools, its tubes; the taxi stand's shelter roof (profiled sheet) */
    const mRoofUnder = M({ map: wPic(wShutter([190, 192, 190], 52061), 0.4, 1.6), roughness: 0.7, metalness: 0.2 });
    const mTableTop = M({ map: wPic(wPaint('#e8e6de', 52065, 50, 0.04), 0.8, 0.8), roughness: 0.3 });
    const mStoolTop = M({ color: 0xe4e2d8, roughness: 0.35 });
    const mPedestal = M({ color: 0x4a4c4e, roughness: 0.5, metalness: 0.4 });
    const mTubeOn = B({ color: 0xf2f8ff }), mTubeOff = M({ color: 0xbcc0c4, roughness: 0.3, emissive: 0x060606 });
    /* the back lane's */
    const mLaneFloor = M({ map: wPic((() => { const [c, x] = wCanvas(256, 256), r = rng(52080); x.fillStyle = '#6e6c66'; x.fillRect(0, 0, 256, 256); wSpots(x, 256, 256, r, 70, 0.08, 10, 60);
      for (let i = 0; i < 2600; i++) { const v = 70 + r() * 60; x.fillStyle = `rgba(${v},${v},${v - 4},0.3)`; x.fillRect(r() * 256, r() * 256, 1, 1); } return c; })(), 1.8, 1.8), roughness: 0.9 });
    const mRearWall = M({ map: wPic(wWeather('#c8c0b0', 52081), 2.4, 3.0), roughness: 0.93 });
    const mPipe = M({ color: 0x8c8e8a, roughness: 0.6 }), mPipeBlack = M({ color: 0x232426, roughness: 0.55, metalness: 0.3 });
    const mAC = M({ map: tex(done(THREE, wACFace(52082), false)), roughness: 0.55 });
    const mACside = M({ color: 0xcfcfc8, roughness: 0.55 });
    const mMeter = M({ color: 0x9a9c98, roughness: 0.6, metalness: 0.2 });
    /* Thailand's (teak, his mat, his cushion, the altar's white lacquer and gold, brass) */
    const mTeakWall = M({ map: wPic(wBoardsUp(52090, [112, 70, 40], 42), 1.4, 1.4), roughness: 0.6, emissive: 0x120a04 });
    const mTeakFloor = M({ map: wPic(wBoards(52091, [104, 64, 36], 44), 1.6, 1.6), roughness: 0.45, emissive: 0x0c0703 });
    const mTeakDark = M({ map: wPic(wBoards(52092, [72, 44, 24], 30), 1.0, 1.0), roughness: 0.5 });
    const mMat = M({ map: tex(done(THREE, wReedMat(52093), false)), roughness: 0.9 });
    const mCushion = M({ map: tex(done(THREE, wCushion(52094), false)), roughness: 0.85 });
    const mLacquer = M({ color: 0xeeeae0, roughness: 0.3, emissive: 0x2a2618 });
    const mGold = M({ color: 0xc8a050, roughness: 0.3, metalness: 0.85, emissive: 0x2a1e08 });
    const mCloth = M({ color: 0xf4f0e6, roughness: 0.9, emissive: 0x302a20 });
    const mShade = M({ color: 0xf0dcb0, roughness: 0.9, emissive: 0x806030, side: THREE.DoubleSide });
    const mGarden = M({ color: 0x141a10, roughness: 1.0 });
    const mNightOut = B({ color: 0x0a0e16 });

    /* AT NIGHT THE OUTSIDE IS PAINTED DARKER than the café (the scene's light is one for the whole chapter, and the café's
       look is the one it is set for: CLAUDE.md, a film set painted at half the brightness wanted): the street and the lane
       at 0.5 (R52: the row's real face, the footpaths, the bollards with it), the field and its worn paths at 0.45, the church
       far off at 0.4; the coffee shop's tables under its own tubes a little under its light */
    for (const m of [mQuarry, ...mFaces, mMould, mSoffit, mAsphalt, mKerb, mPave, mGrass, ...mShutters, mBreeze, mRoofTile, mPipe, mPipeBlack,
                     mLaneFloor, mRearWall, mAC, mACside, mMeter, mDoorSteel, mCreamA, mFacesA, mTileA, mLouvreA, mAlu, mRoofFlat, mAwning, mPaveC,
                     mBollard, mBollardTop, mRoofUnder]) m.color.multiplyScalar(0.5);
    for (const m of [mDirt, mDirtEdge]) m.color.multiplyScalar(0.45);
    mChurch.color.multiplyScalar(0.4);
    mSchoolFace.color.multiplyScalar(0.4);                  // (R52: the school's floors, as far off as the church)
    for (const m of [mTableTop, mStoolTop, mPedestal]) m.color.multiplyScalar(0.85);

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
    /* A WALL along x (its middle at z = mid, `d` thick) or along z (at x = mid), from a0 to a1, y0 to y1, with openings
       [{ a0, a1, y0, y1 }] cut through it, each with its reveals; every piece solid where it stands on the floor he walks
       (v5.03). o: solid, sides (1 the +z / +x face, 2 the -z / -x face), mat2 (the second side's paint), reveals */
    function wallRun(mat, along, mid, d, a0, a1, y0, y1, opens = [], o = {}) {
      const solid = o.solid !== false, sides = o.sides || 3, mat2 = o.mat2 || mat, reveals = o.reveals !== false;
      const cuts = opens.slice().sort((p, q) => p.a0 - q.a0); let at = a0; const hd = d / 2;
      const piece = (a, b, ya, yb, sol) => { if (b - a < 0.005 || yb - ya < 0.005) return;
        const c = (a + b) / 2, h = yb - ya, yc = (ya + yb) / 2;
        if (along === 'x') {
          if (sides & 1) boxW(mat, c, yc, mid, b - a, h, d, 1); if (sides & 2) boxW(mat2, c, yc, mid, b - a, h, d, 2); boxW(mat, c, yc, mid, b - a, h, d, 16 | 32);
          if (sol && solid) solidBox(b - a, Math.max(1.2, h), d, c, Math.max(0.6, yc), mid); }
        else {
          if (sides & 1) boxW(mat, mid, yc, c, d, h, b - a, 4); if (sides & 2) boxW(mat2, mid, yc, c, d, h, b - a, 8); boxW(mat, mid, yc, c, d, h, b - a, 16 | 32);
          if (sol && solid) solidBox(d, Math.max(1.2, h), b - a, mid, Math.max(0.6, yc), c); } };
      const reveal = (a, ya, yb, f) => { if (!reveals || yb - ya < 0.005) return;
        if (along === 'x') vquadX(mat, a, mid - hd, mid + hd, ya, yb, f); else vquadZ(mat, a, mid - hd, mid + hd, ya, yb, f); };
      for (const op of cuts) {
        piece(at, op.a0, y0, y1, true); piece(op.a0, op.a1, y0, op.y0, op.y0 > 0.3); piece(op.a0, op.a1, op.y1, y1, false);
        const ya = Math.max(y0, op.y0), yb = Math.min(y1, op.y1); reveal(op.a0, ya, yb, 1); reveal(op.a1, ya, yb, -1);
        at = op.a1; }
      piece(at, a1, y0, y1, true);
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
       lens can see it: Thailand only from inside its pocket; the back lane only from behind the row) */
    const cafeG = new THREE.Group(); cafeG.name = 'the café'; world.add(cafeG);
    const streetG = new THREE.Group(); streetG.name = 'the street'; world.add(streetG);
    const laneG = new THREE.Group(); laneG.name = 'the back lane'; world.add(laneG);
    const thaiG = new THREE.Group(); thaiG.name = 'Thailand'; world.add(thaiG);
    const sideOf = (x) => (x > 150 ? thaiG : cafeG);
    const things = {};

    /* ================================================================ THE CAFÉ (the plan's 3 A): a small modern café in an
       old shophouse unit, after closing. Its floor polished concrete; its -x party wall the old brick laid bare; its +x wall
       lime-washed, a deep green to the dado behind the bench; the partition at the back white tiles behind the back bar;
       the ceiling the upper floor's boards and joists, painted */
    {
      const C = CAFE_IN, H = C.ceil;
      floor(mConcrete, C.x0, C.z0, C.x1, C.z1, 0);
      ceilQ(mCeil, C.x0, STORE.z1, C.x1, C.z1, H);
      for (let z = C.z1 - 0.55; z > STORE.z1 + 0.2; z -= 0.9) boxW(mJoist, 0, H - 0.11, z, C.x1 - C.x0, 0.22, 0.08, 1 | 2 | 32);
      /* the party walls (0.2 thick), their insides */
      vquadX(mBrick, C.x0, STORE.z0, C.z1, 0, H, 1); solidXZ(C.x0 - 0.2, STORE.z0, C.x0, C.z1);
      vquadX(mDado, C.x1, C.z0, C.z1, 0, 1.12, -1); vquadX(mLime, C.x1, C.z0, C.z1, 1.12, H, -1); solidXZ(C.x1, STORE.z0, C.x1 + 0.2, C.z1);
      boxW(mJoistDark, C.x1 - 0.012, 1.13, (C.z0 + C.z1) / 2, 0.024, 0.04, C.z1 - C.z0 - 0.02, 8 | 16 | 32);   // the dado's rail
      /* THE PARTITION (z -6.62..-6.5): the store's door in it at x 1.1..1.95, white tiles to 1.6 behind the back bar */
      wallRun(mLime, 'x', (STORE.z1 + C.z0) / 2, 0.12, C.x0, C.x1, 0, H, [{ a0: DOOR_STORE.x0, a1: DOOR_STORE.x1, y0: 0, y1: DOOR_STORE.h }], { sides: 3 });
      vquadZ(mSubway, C.z0 + 0.003, C.x0, BACKBAR.x1 + 0.1, BACKBAR.top, 1.62, 1);
      things.storeSolid = solidXZ(DOOR_STORE.x0, STORE.z1, DOOR_STORE.x1, C.z0);
      /* the door frame's architrave on the café side */
      for (const xx of [DOOR_STORE.x0 - 0.035, DOOR_STORE.x1 + 0.035]) boxW(mJoist, xx, DOOR_STORE.h / 2, C.z0 + 0.012, 0.07, DOOR_STORE.h, 0.024, 63);
      boxW(mJoist, (DOOR_STORE.x0 + DOOR_STORE.x1) / 2, DOOR_STORE.h + 0.035, C.z0 + 0.012, DOOR_STORE.x1 - DOOR_STORE.x0 + 0.14, 0.07, 0.024, 63);
      /* the skirting along the lime wall */
      boxW(mSteel, C.x1 - 0.008, 0.05, (C.z0 + C.z1) / 2, 0.016, 0.1, C.z1 - C.z0, 8 | 16);
      flush(cafeG);
    }
    /* ---------------------------------------------- THE GLASS FRONT (z 3.0): black steel frames, a black kick panel, the
       door at x 1.15..2.05 (a push bar, a pull handle, the CLOSED sign hung on its glass inside), the transom over the door
       head, the steel fascia to the ceiling; on its outside the café's board over the five-foot way */
    const FZ = CAFE_IN.z1;
    {
      const X0 = CAFE_IN.x0, X1 = CAFE_IN.x1, Hd = DOOR_FRONT.h, Hg = 3.0;
      for (const [a, b] of [[X0, DOOR_FRONT.x0], [DOOR_FRONT.x1, X1]]) {
        vquadZ(mGlassFront, FZ + 0.02, a, b, 0.18, Hd, 1);                          // the fixed panes, sill to door head
        boxW(mSteel, (a + b) / 2, 0.09, FZ + 0.02, b - a, 0.18, 0.05, 63);          // the kick panel
      }
      vquadZ(mGlassFront, FZ + 0.02, X0, X1, Hd + 0.05, Hg, 1);                     // the transom's glass
      boxW(mSteel, 0, Hd + 0.025, FZ + 0.02, X1 - X0, 0.05, 0.08, 63);              // the transom bar
      boxW(mSteel, 0, Hg + 0.02, FZ + 0.02, X1 - X0, 0.04, 0.08, 63);
      boxW(mSteel, 0, (Hg + CAFE_IN.ceil) / 2 + 0.02, FZ + 0.02, X1 - X0, CAFE_IN.ceil - Hg - 0.04, 0.06, 1 | 2);   // the fascia
      for (const xx of [X0 + 0.03, -0.65, DOOR_FRONT.x0 - 0.025, DOOR_FRONT.x1 + 0.025, X1 - 0.03]) boxW(mSteel, xx, Hg / 2, FZ + 0.02, 0.05, Hg, 0.08, 63);
      boxW(mSteel, (X0 - 0.65) / 2, 1.05, FZ + 0.02, -0.65 - X0, 0.035, 0.05, 63);   // a mid rail in the wide pane
      vquadZ(mSteel, FZ + 0.06, X0 - 0.2, X1 + 0.2, GY_WAY - 0.005, 0.0, 1);   // the threshold's edge, down to the five-foot way
      solidXZ(X0, FZ, DOOR_FRONT.x0, FZ + 0.1, 2.4); solidXZ(DOOR_FRONT.x1, FZ, X1, FZ + 0.1, 2.4);
      flush(cafeG);
    }
    /* THE FRONT DOOR'S LEAF on its own pivot (hinge at x 2.05, it opens outward onto the five-foot way: `frontDoor(k)`):
       black steel stiles and rails round one tall pane, a long steel pull outside, a push bar inside */
    {
      const w = DOOR_FRONT.x1 - DOOR_FRONT.x0 - 0.01, h = DOOR_FRONT.h - 0.01;
      const piv = new THREE.Group(); piv.position.set(DOOR_FRONT.x1 - 0.005, 0, FZ + 0.02); cafeG.add(piv); things.frontDoorPivot = piv;
      const g = new THREE.Group(); piv.add(g);
      rbox(mSteel, -w / 2, h - 0.04, 0, w, 0.08, 0.045, 0.006); rbox(mSteel, -w / 2, 0.11, 0, w, 0.22, 0.045, 0.006);
      rbox(mSteel, -0.035, h / 2, 0, 0.07, h, 0.045, 0.006); rbox(mSteel, -w + 0.035, h / 2, 0, 0.07, h, 0.045, 0.006);
      vquadZ(mGlassFront, 0, -w + 0.07, -0.07, 0.22, h - 0.08, 1);
      bar(mSteelBr, [-w + 0.1, 0.7, 0.06], [-w + 0.1, 1.5, 0.06], 0.014, 10);             // the pull outside (by the latch edge)
      bar(mSteelBr, [-w + 0.1, 0.7, 0.035], [-w + 0.1, 0.7, 0.06], 0.01, 8); bar(mSteelBr, [-w + 0.1, 1.5, 0.035], [-w + 0.1, 1.5, 0.06], 0.01, 8);
      bar(mSteelBr, [-w + 0.1, 1.05, -0.06], [-0.12, 1.05, -0.06], 0.014, 10);            // the push bar inside
      flush(g);
      things.frontDoorSolid = solidXZ(DOOR_FRONT.x0, FZ, DOOR_FRONT.x1, FZ + 0.1, 2.4);
    }

    /* ================================================================ THE COUNTER'S SIDE (the back half): the counter
       (w52counter), the till on it at its -x end (w52till), the espresso machine (Meshy's, later), the cake case (made
       here: a glass case on a steel plinth, empty for the night), the owner's shelf on the wall beside the till (w52shelf);
       behind it the back bar along the partition (made here: white cabinets, a brushed steel top, the sink sunk in it and a
       gooseneck tap), the cups' shelf over it, the menu board (w52menu), the fridge (made here); the pendants over the
       counter; the coat hook by the store's door (w52hook) and the jacket on it */
    /* a model at a place, its collision a stand-in box from the floor (w along its own x, d along its own z) that stays
       whether the model has landed or not */
    function place(name, key, x, y, z, ry, o = {}) {
      const g = stand(key, x, y, z, ry, Object.assign({ parent: o.parent || sideOf(x) }, o));
      g.name = name; things[name] = g;
      if (o.solid) { const [w, d, h] = o.solid; things[name + 'Solid'] = solidBox(w, h || 1.2, d, x, (h || 1.2) / 2, z, ry); }
      return g;
    }
    place('counter', WK.counter, COUNTER.cx, 0, COUNTER.cz, 0, { solid: [COUNTER.x1 - COUNTER.x0, COUNTER.z1 - COUNTER.z0, COUNTER.top] });
    /* (the till faces the staff: its screen to -z) */
    place('till', WK.till, TILL.x, TILL.y, TILL.z, Math.PI, { done: (m) => m.traverse(q => { if (!q.isMesh) return;
      for (const mt of [].concat(q.material)) if (mt && /screen/i.test(mt.name || '')) { mt.emissive = new THREE.Color(0x6a90c8); mt.emissiveIntensity = 0.9; things.tillScreen = mt; } }) });
    /* (the machine's body 0.65 deep to its drip tray's front, the group handles 10 cm more: its back 3 cm in from the customers'
       edge, its drip tray 3 cm in from the staff's, the handles out over the staff's side as a real machine's; build 6, measured
       slice by slice) */
    place('espresso', WK.espresso, -1.2, COUNTER.top, -4.60, Math.PI);
    place('shelf', WK.shelf, SHELF.x, SHELF.y, SHELF.z, Math.PI / 2);
    place('menu', WK.menu, -0.55, 1.72, CAFE_IN.z0 + 0.017, 0);
    place('hook', WK.hook, 2.25, 1.6, CAFE_IN.z0 + 0.042, 0);
    /* (its own footprint solid, 0.46 wide and 0.28 out from the wall, 5 cm clear of the store door's frame: build 9's lens
       measure, tools/probes/lensclip.mjs, walked the eye 6 cm into it from the corner beside it, and looking up into the hook) */
    place('jacket', WK.jacket, 2.25, 0.98, CAFE_IN.z0 + 0.145, 0, { solid: [0.46, 0.28, 1.7] });   // (hung on the hook's tip: its top at 1.68)
    {
      /* THE CAKE CASE (empty, its light off for the night): a steel plinth, glass on four sides and its top, two glass shelves */
      const x = -0.45, z = COUNTER.cz, y0 = COUNTER.top, w = 0.62, d = 0.46, h = 0.42;
      rbox(mSteelBr, x, y0 + 0.03, z, w, 0.06, d, 0.006);
      for (const [a, b, c2, dd] of [[x - w / 2 + 0.005, z, 0.01, d], [x + w / 2 - 0.005, z, 0.01, d]]) rbox(mSteel, a, y0 + 0.06 + h / 2, b, c2, h, dd, 0.003);
      vquadZ(mGlassCase, z + d / 2 - 0.005, x - w / 2 + 0.01, x + w / 2 - 0.01, y0 + 0.06, y0 + 0.06 + h, 1);
      vquadZ(mGlassCase, z - d / 2 + 0.005, x - w / 2 + 0.01, x + w / 2 - 0.01, y0 + 0.06, y0 + 0.06 + h, -1);
      quad(mGlassCase, [x - w / 2, y0 + 0.06 + h, z + d / 2], [x + w / 2, y0 + 0.06 + h, z + d / 2], [x + w / 2, y0 + 0.06 + h, z - d / 2], [x - w / 2, y0 + 0.06 + h, z - d / 2]);
      quad(mGlassCase, [x - w / 2 + 0.01, y0 + 0.26, z + d / 2 - 0.01], [x + w / 2 - 0.01, y0 + 0.26, z + d / 2 - 0.01], [x + w / 2 - 0.01, y0 + 0.26, z - d / 2 + 0.01], [x - w / 2 + 0.01, y0 + 0.26, z - d / 2 + 0.01]);
      rbox(mSteel, x, y0 + 0.06 + h + 0.012, z, w, 0.024, d, 0.004);
      /* THE BACK BAR along the partition: white cabinets on a black plinth, a brushed steel top with its upstand, the sink
         sunk in it, a gooseneck tap; a timber shelf over it with the cups (w52cup, w52glass) */
      const B0 = BACKBAR;
      rbox(mSteel, (B0.x0 + B0.x1) / 2, 0.05, (B0.z0 + B0.z1) / 2 + 0.03, B0.x1 - B0.x0 - 0.02, 0.1, B0.z1 - B0.z0 - 0.08, 0.004);
      rbox(mWhiteCab, (B0.x0 + B0.x1) / 2, 0.1 + (B0.top - 0.14) / 2, (B0.z0 + B0.z1) / 2, B0.x1 - B0.x0 - 0.01, B0.top - 0.14, B0.z1 - B0.z0 - 0.02, 0.008);
      for (let xx = B0.x0 + 0.33; xx < B0.x1 - 0.1; xx += 0.6) boxW(mSteelBr, xx, B0.top - 0.12, B0.z1 + 0.003, 0.12, 0.012, 0.012, 63);   // the doors' pulls
      for (let xx = B0.x0 + 0.6; xx < B0.x1 - 0.1; xx += 0.6) boxW(mSteel, xx, 0.1 + (B0.top - 0.14) / 2, B0.z1 + 0.001, 0.004, B0.top - 0.16, 0.004, 1);
      const s0 = B0.sink - 0.24, s1 = B0.sink + 0.24, sz0 = B0.z0 + 0.1, sz1 = B0.z1 - 0.1, ty = B0.top - 0.02;
      boxW(mSteelBr, (B0.x0 + s0) / 2, ty, (B0.z0 + B0.z1) / 2, s0 - B0.x0, 0.04, B0.z1 - B0.z0, 63);
      boxW(mSteelBr, (s1 + B0.x1) / 2, ty, (B0.z0 + B0.z1) / 2, B0.x1 - s1, 0.04, B0.z1 - B0.z0, 63);
      boxW(mSteelBr, B0.sink, ty, (B0.z0 + sz0) / 2, s1 - s0, 0.04, sz0 - B0.z0, 63); boxW(mSteelBr, B0.sink, ty, (sz1 + B0.z1) / 2, s1 - s0, 0.04, B0.z1 - sz1, 63);
      /* the basin: its four sides and its floor, 0.18 deep, a drain */
      const by = ty - 0.2;
      vquadX(mSteelBr, s0, sz0, sz1, by, ty, 1); vquadX(mSteelBr, s1, sz0, sz1, by, ty, -1);
      vquadZ(mSteelBr, sz0, s0, s1, by, ty, 1); vquadZ(mSteelBr, sz1, s0, s1, by, ty, -1); floor(mSteelBr, s0, sz0, s1, sz1, by);
      lathe(mRubber, [[0.0, 0], [0.03, 0], [0.03, 0.002], [0, 0.002]], B0.sink, by + 0.001, (sz0 + sz1) / 2, 16);
      boxW(mSteelBr, (B0.x0 + B0.x1) / 2, B0.top + 0.06, B0.z0 + 0.01, B0.x1 - B0.x0, 0.12, 0.02, 1 | 16);   // the upstand
      /* the tap: a round foot, a gooseneck swung over the basin, its lever */
      lathe(mSteelBr, [[0, 0], [0.028, 0], [0.028, 0.012], [0.018, 0.02], [0.016, 0.2], [0, 0.2]], TAP.x, B0.top, TAP.z - 0.02, 20);
      { const pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI; pts.push([TAP.x, B0.top + 0.2 + Math.sin(a) * 0.09, TAP.z - 0.02 + (1 - Math.cos(a)) * 0.08]); }
        for (let i = 0; i < pts.length - 1; i++) bar(mSteelBr, pts[i], pts[i + 1], 0.011, 10);
        lathe(mSteelBr, [[0, 0], [0.013, 0], [0.013, 0.03], [0, 0.03]], TAP.x, B0.top + 0.17, TAP.z + 0.14, 12);
        bar(mSteelBr, [TAP.x + 0.02, B0.top + 0.16, TAP.z - 0.02], [TAP.x + 0.1, B0.top + 0.2, TAP.z - 0.02], 0.007, 8); }
      /* the cups' shelf: a timber board on two hidden pins, the cups on it upside down in a row */
      rbox(mOakDark, -1.8, 1.82, B0.z0 + 0.13, 1.2, 0.035, 0.24, 0.004);
      /* THE FRIDGE: an upright stainless chiller, a solid door, a recessed handle, its kick grille, a small blue light */
      const F = FRIDGE, fx = (F.x0 + F.x1) / 2, fz = (F.z0 + F.z1) / 2;
      rbox(mSteelBr, fx, F.h / 2 + 0.06, fz, F.x1 - F.x0, F.h - 0.12, F.z1 - F.z0, 0.012);
      rbox(mSteel, fx, 0.04, fz + 0.03, F.x1 - F.x0 - 0.04, 0.08, F.z1 - F.z0 - 0.06, 0.004);
      boxW(mSteel, fx, F.h - 0.1, F.z1 + 0.002, F.x1 - F.x0 - 0.06, 0.004, 0.004, 1);
      rbox(mSteel, F.x0 + 0.06, 1.15, F.z1 + 0.012, 0.03, 0.5, 0.02, 0.008);
      /* the pendants over the counter (three: on) */
      flush(cafeG);
      solidXZ(B0.x0, B0.z0, B0.x1, B0.z1, B0.top); solidXZ(F.x0, F.z0, F.x1, F.z1, F.h);
    }
    /* the tap's spout, where the glass is filled (c_play.js SPOT.tap reads its place) */
    things.tap = new THREE.Object3D(); things.tap.name = 'the tap'; things.tap.position.set(TAP.x, TAP.y, TAP.z); cafeG.add(things.tap);
    /* the cups on their shelf, upside down (THINGS' w52cup), and the glasses (w52glass); the cake case's glass is above */
    { const L = []; for (let i = 0; i < 6; i++) L.push({ x: -2.3 + i * 0.12, y: 1.838 + 0.068, z: BACKBAR.z0 + 0.13, ry: 0.3 * i, rx: Math.PI });
      many(WK.cup, L, cafeG, 0.02);
      const G = []; for (let i = 0; i < 5; i++) G.push({ x: -1.62 + i * 0.09, y: 1.838, z: BACKBAR.z0 + 0.12, ry: 0 });
      many(WK.glass, G, cafeG, 0.02); }
    /* ON THE BACK BAR (build 6): the grinder at its +x end, its fork to the staff (+z), its back 2 cm off the upstand, seen from
       the room in the gap past the counter's end (at x -0.6 the room saw it through the empty cake case's glass, a grinder in
       the case); a pothos at its -x end under the cups' shelf (0.35 tall: its top 0.57 under the shelf) */
    place('grinder', WK.grinder, -0.08, BACKBAR.top, BACKBAR.z0 + 0.04 + 0.2, 0);
    place('pothos', WK.pothos, -2.22, BACKBAR.top, BACKBAR.z0 + 0.05 + 0.17, 0);

    /* ================================================================ THE SEATING (the front half): the bench seat along the
       +x wall (w52bench), Darren's table before it (w52table) with the two cups of kopi on it and his chair across
       (w52chair), five more tables, three with their chairs up for the night, the window table's chair down (ending A);
       the wall clock over the bench's head end (w52clock); plants by the glass (Meshy's, later) */
    place('bench', WK.bench, (BENCH.x0 + BENCH.x1) / 2, 0, BENCH.cz, -Math.PI / 2, { solid: [BENCH.z1 - BENCH.z0, BENCH.x1 - BENCH.x0, BENCH.seat] });
    /* DARREN'S TABLE moves (the first order: "Move the table away from him"): its group, its model, its two cups, its
       collision move together (`WORLD.tableAt(k)`: 0 where it stands, 1 slid clear toward the window) */
    {
      const g = new THREE.Group(); g.name = 'Darren\'s table'; g.position.set(TABLE.x, 0, TABLE.z); cafeG.add(g); things.table = g;
      const m = stand(WK.table, 0, 0, 0, 0, { parent: g }); m.name = 'the table';
      /* (his cup on his left, 22 cm along the table from its middle: where it stood, 0.2 toward him, his hands went into it as he
         talked with his forearms on the table, 6.5 cm in; here his hands keep 12 cm and more from it over every take he sits in:
         tools/probes/e5c2talk.mjs, build 4) */
      things.cupDarren = stand(WK.saucer, 0.0, TABLE.top + 0.001, 0.22, 0, { parent: g });
      stand(WK.kopi, 0, 0.0085, 0, 0.6, { parent: things.cupDarren });
      things.cupHis = stand(WK.saucer, -0.18, TABLE.top + 0.001, -0.1, 0, { parent: g });
      stand(WK.kopi, 0, 0.0085, 0, 2.4, { parent: things.cupHis });
      things.tableSolid = solidBox(TABLE.r * 2, TABLE.top, TABLE.r * 2, TABLE.x, TABLE.top / 2, TABLE.z);
    }
    place('hisChair', WK.chair, HIS_CHAIR.x, 0, HIS_CHAIR.z, HIS_CHAIR.ry, { solid: [0.44, 0.46, 0.9] });
    for (const T of TABLES) {
      place('table_' + T.name, WK.table, T.x, 0, T.z, 0, { solid: [0.7, 0.7, 0.75] });
      if (T.up) for (const s of [-1, 1]) {
        /* a chair upturned on the table: its seat flat on the top (2 mm over it: v19.3), its legs up, its back over the edge */
        const g = place('chairUp_' + T.name + (s > 0 ? 'b' : 'a'), WK.chair, T.x, TABLE.top, T.z + s * UP_OFF, s > 0 ? 0 : Math.PI, {
          done: (m) => { m.rotation.x = Math.PI; m.position.y = CHAIR_SEAT + 0.002; } });
        g.userData.up = true;
      }
    }
    /* (build 13: these two are the chairs he puts up as the café closes: `moves`, so their level is read from where they are) */
    place('windowChair', WK.chair, WINDOW_SEAT.x, 0, WINDOW_SEAT.z, WINDOW_SEAT.ry, { solid: [0.44, 0.46, 0.9], moves: true });
    place('t6chair', WK.chair, 0.05, 0, -0.8, 0, { solid: [0.44, 0.46, 0.9], moves: true });
    place('wallclock', WK.clock, CLOCK.x - 0.02, CLOCK.y, CLOCK.z, -Math.PI / 2, { done: (m) => clockHands(m) });
    place('sign', WK.sign, 0, 1.42, -0.03, 0, { parent: things.frontDoorPivot });
    things.sign.position.set(-(DOOR_FRONT.x1 - DOOR_FRONT.x0) / 2, 1.42, -0.03);   // (in the door's frame: on its glass, inside, CLOSED to the street)
    /* THE PLANTS (build 6): a monstera in the corner by the glass (0.78 by 0.56 by 0.9 tall: turned its narrow way to the -x wall,
       2 cm off it and the glass, 7 cm clear of the window table), a rubber plant by the bench's head end (0.4 by 0.3 by 0.7, 15 cm
       off the bench, clear of Darren's arms where he lies); their collision their pots (measured: 0.3 and 0.22 across) */
    place('monstera', WK.monstera, -2.2, 0, 2.58, Math.PI / 2, { solid: [0.36, 0.36, 0.9] });
    place('rubber', WK.rubber, 2.25, 0, -2.7, Math.PI / 2, { solid: [0.26, 0.26, 0.7] });
    /* THE PENDANTS: black enamel domes on cords from small ceiling roses; three over the counter and the one over Darren's
       table lit (the service lights left on), the four over the other tables off */
    const PENDANTS = [{ x: -2.0, z: COUNTER.cz, y: 2.05, on: 'counter' }, { x: -1.25, z: COUNTER.cz, y: 2.05, on: 'counter' }, { x: -0.5, z: COUNTER.cz, y: 2.05, on: 'counter' },
      { x: TABLE.x, z: TABLE.z, y: 2.1, on: 'seat' }, ...TABLES.slice(0, 4).map(T => ({ x: T.x, z: T.z, y: 2.1, on: null }))];
    for (const P of PENDANTS) {
      const H = CAFE_IN.ceil;
      lathe(mShadeBlack, [[0.02, 0.2], [0.04, 0.19], [0.1, 0.13], [0.15, 0.04], [0.16, 0.0]], P.x, P.y, P.z, 28, true);
      lathe(mShadeIn, [[0.02, 0.198], [0.04, 0.188], [0.1, 0.128], [0.15, 0.038], [0.158, 0.002]], P.x, P.y, P.z, 28);
      lathe(mBrass, [[0.0, 0.2], [0.022, 0.2], [0.022, 0.24], [0.0, 0.24]], P.x, P.y, P.z, 14);
      lathe(P.on ? mBulbOn : mBulbOff, [[0.0, 0.07], [0.03, 0.08], [0.035, 0.11], [0.02, 0.15], [0.0, 0.15]], P.x, P.y, P.z, 14);
      bar(mCord, [P.x, P.y + 0.24, P.z], [P.x, H - 0.03, P.z], 0.004, 6);
      lathe(mShadeBlack, [[0.0, 0], [0.05, 0], [0.05, 0.03], [0.0, 0.03]], P.x, H - 0.03, P.z, 16);
    }
    flush(cafeG);

    /* ================================================================ THE STORE (behind the partition, seen only through its
       doors in ending C's film): a steel rack of cartons, a mop sink, the back door onto the lane */
    {
      const S0 = STORE;
      floor(mConcrete, S0.x0, S0.z0, S0.x1, S0.z1, 0);
      vquadX(mLime, S0.x1, S0.z0, S0.z1, 0, S0.ceil, -1);
      ceilQ(mLime, S0.x0, S0.z0, S0.x1, S0.z1, S0.ceil);
      for (let i = 0; i < 4; i++) { const y = 0.15 + i * 0.5; boxW(mSteelBr, -1.4, y, -7.65, 1.8, 0.025, 0.5, 63);
        for (let k = 0; k < 4; k++) if ((i + k) % 3) rbox(mCarton, -2.1 + k * 0.45, y + 0.16, -7.65, 0.38, 0.28, 0.4, 0.008); }
      for (const xx of [-2.28, -0.52]) for (const zz of [-7.88, -7.42]) bar(mSteelBr, [xx, 0, zz], [xx, 1.9, zz], 0.012, 6);
      rbox(mSteelBr, 0.3, 0.3, -7.7, 0.55, 0.6, 0.5, 0.01);
      /* the back wall (0.2 thick) with its door at x 1.1..2.0: the lane's side is the lane's */
      wallRun(mLime, 'x', S0.z0 - 0.1, 0.2, S0.x0, S0.x1, 0, S0.ceil, [{ a0: DOOR_BACK.x0, a1: DOOR_BACK.x1, y0: 0, y1: DOOR_BACK.h }], { sides: 1, solid: false });
      flush(cafeG);
    }
    /* THE STORE'S DOOR and THE BACK DOOR, each a leaf made here on its own pivot (`storeDoor(k)`, `backDoor(k)`, 1 open):
       the store's a painted timber door with a round vision window and a steel kick plate; the back door a steel door */
    function doorLeaf(mat, w, h, porthole) {
      const g = new THREE.Group();
      rbox(mat, -w / 2, h / 2, 0, w, h, 0.045, 0.008);
      if (porthole) { lathe(mSteelBr, [[0.13, -0.026], [0.15, -0.026], [0.15, 0.026], [0.13, 0.026]], 0, 0, 0, 24); }
      boxW(mSteelBr, -w / 2, 0.12, 0.025, w - 0.04, 0.22, 0.003, 1); boxW(mSteelBr, -w / 2, 0.12, -0.025, w - 0.04, 0.22, 0.003, 2);
      bar(mSteelBr, [-w + 0.08, 1.02, 0.04], [-w + 0.08, 1.02, -0.04], 0.009, 8);
      for (const s of [1, -1]) bar(mSteelBr, [-w + 0.08, 1.02, s * 0.04], [-w + 0.16, 1.02, s * 0.05], 0.009, 8);
      flush(g);
      return g;
    }
    {
      const ws = DOOR_STORE.x1 - DOOR_STORE.x0 - 0.01;
      const piv = new THREE.Group(); piv.position.set(DOOR_STORE.x1 - 0.005, 0, (STORE.z1 + CAFE_IN.z0) / 2); cafeG.add(piv); things.storeDoorPivot = piv;
      piv.add(doorLeaf(mDoorGreen, ws, DOOR_STORE.h - 0.01, false));
      /* (its round window: a ring of steel and its glass, in the leaf's own frame) */
      const ring = new THREE.Group(); ring.position.set(-ws / 2, 1.5, 0); ring.rotation.x = Math.PI / 2; piv.add(ring);
      lathe(mSteelBr, [[0.12, -0.03], [0.145, -0.03], [0.145, 0.03], [0.12, 0.03]], 0, 0, 0, 28); flush(ring);
      const gl = new THREE.Mesh(new THREE.CircleGeometry(0.12, 28), mGlassCase); gl.position.set(-ws / 2, 1.5, 0); piv.add(gl); owned.push(gl.geometry);
      const wb = DOOR_BACK.x1 - DOOR_BACK.x0 - 0.01;
      const pb = new THREE.Group(); pb.position.set(DOOR_BACK.x1 - 0.005, 0, STORE.z0 - 0.1); cafeG.add(pb); things.backDoorPivot = pb;
      pb.add(doorLeaf(mDoorSteel, wb, DOOR_BACK.h - 0.01, false));
    }

    /* ================================================================ THE STREET AND ALL ROUND IT AT NIGHT (R52, 6 Dec 2026: "Match
       the real aljunied, do your research , get photos, and do it properly and accurately"). The real place, measured from the
       map (OpenStreetMap), two satellite pictures, the 2021 street map and forty photographs (docs/research/V30.0-ALJUNIED.md,
       "R52"; the photographs kept on the working machine only): Lorong 25A Geylang, the café its row's No. 84, the third unit
       from Aljunied station's side. Its frame: x along the row (+x south, toward Sims Avenue), z out of the café's front.
         THE ROW (Lorong 25A's east side): the station end's block, Nos. 90 to 82 (x -18.2..7.8), a 1970s row of three storeys
           under a flat roof (red brick-tile spandrels under bands of windows, louvred vents over them, cream ledges, the
           air-conditioners, a cream parapet), its end cut on the station's line, Nos. 88 and 90 the coffee shop; the driveway to
           the back lane (x 7.8..15.6); block B, two-storey shophouses under red clay tiles (Nos. 80 to 64) and the corner block
           (62 to 56, its corner a food court) down to Sims Avenue
         LORONG 25A: two lanes and the far side's parking bays (z 5.6..15.2), double yellow lines at its kerbs, the far footpath
           (z 15.2..17.0); at its north end the turning area under the station's side, hatched in white; the taxi stand
         ACROSS IT: the open field (grass, its worn dirt paths, its clump of trees), the path along the station's foot, Lorong 25
           and the car park toward Sims Avenue, the church far off
         ALJUNIED STATION on its own line (STN, below): from behind the row on the right to straight ahead out of the door
         SIMS AVENUE (ending D): its stretch past the junction, the bus stop 81011 round the corner
       Generic words only on every sign (v9.3); the place's real names kept (R49) */
    const UNITS = [];                        // block A (Nos. 90 to 82): its units' fronts and their backs on the lane
    for (let k = -3; k <= 1; k++) UNITS.push({ cx: k * STREET.unit, x0: k * STREET.unit - 2.6, x1: k * STREET.unit + 2.6, cafe: k === 0, k, no: 84 - 2 * k });
    const ROWB = [];                         // block B (Nos. 80 to 64) and the corner block's units on Lorong 25A (62 to 58)
    for (let i = 0; i < 12; i++) ROWB.push({ x0: STREET.b0 + i * STREET.unit, x1: STREET.b0 + (i + 1) * STREET.unit, cx: STREET.b0 + (i + 0.5) * STREET.unit, i, no: 80 - 2 * i });
    /* where a point is off Sims Avenue's middle line (+ toward its north side, the row's), and how far along it from the junction */
    const simsOff = (x, z) => (x - SIMS.o[0]) * SIMS.n[0] + (z - SIMS.o[1]) * SIMS.n[1];
    const simsAlong = (x, z) => (x - SIMS.o[0]) * SIMS.d[0] + (z - SIMS.o[1]) * SIMS.d[1];
    const simsAt = (t, off) => [SIMS.o[0] + t * SIMS.d[0] + off * SIMS.n[0], SIMS.o[1] + t * SIMS.d[1] + off * SIMS.n[1]];
    /* a strip laid on the ground between two points (a painted line, a path), `w` wide, at height y */
    function strip(mat, a, b, w, y) {
      const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); if (L < 1e-3) return;
      const nx = -dz / L * w / 2, nz = dx / L * w / 2;
      orientQ(mat, [a[0] - nx, y, a[1] - nz], [b[0] - nx, y, b[1] - nz], [b[0] + nx, y, b[1] + nz], [a[0] + nx, y, a[1] + nz], true);
    }
    /* a flat piece of ground of any convex outline [[x, z], ...], facing up */
    /* a flat piece of ground of any outline, facing up: (R52) its way round read from its whole area, never its first corner,
       and cut into triangles that stay inside it (three's ear-clipping), so an outline with a corner turned in is drawn whole
       (the field's first piece, turned in at its second corner, faced down and was never drawn); its picture in metres (x, -z) */
    function groundPoly(mat, pts, y) {
      const V = pts.map(([x, z]) => new THREE.Vector2(x, z)), tris = THREE.ShapeUtils.triangulateShape(V, []), Bt = batchOf(mat);
      for (const [i0, i1, i2] of tris) {
        const a = pts[i0], b = pts[i1], c = pts[i2], up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0;
        for (const q of up ? [a, b, c] : [a, c, b]) { Bt.p.push(q[0], y, q[1]); Bt.n.push(0, 1, 0); Bt.u.push(q[0], -q[1]); }
      }
    }
    /* an upright wall from (x0, z0) to (x1, z1) seen from the side its outward normal `f` points (±1 flips it) */
    function wallXZ(mat, x0, z0, x1, z1, y0, y1, f = 1) { if (f > 0) wall(mat, x0, z0, x1, z1, y0, y1); else wall(mat, x1, z1, x0, z0, y0, y1); }

    /* ---------------------------------------------- BLOCK A, the station end's row (Nos. 90 to 82), as its photographs show it:
       the five-foot way under the upper floors on its piers; above, two storeys (3.5..7.1, 7.1..10.5) each a cream ledge at its
       floor, a band of red brick tiles, a band of aluminium windows (curtains lit or dark behind them), a hood over them and the
       louvred vents above; cream pilasters at the party walls; the parapet; air-conditioners on brackets; the shops' shutters and
       boards below; the café's own glass and board (built with the café) */
    {
      const rr = rng(52100), S0 = STREET, FACE = S0.way, XA = S0.x0, XB = S0.x1;
      floor(mQuarry, XA, CAFE_IN.z1, XB, FACE, GY_WAY);
      ceilQ(mSoffit, XA, S0.z0, XB, FACE, S0.soffit);
      vquadZ(mKerb, FACE, XA, XB, GY_KERB, GY_WAY, 1);
      floor(mGrate, XA, FACE, XB, S0.drain, GY_KERB);
      floor(mKerb, XA, S0.drain, XB, S0.kerb, GY_KERB);
      for (const U of UNITS) {
        /* the pier at its north party wall (the five-foot way's column) */
        boxW(mCreamA, U.x0, (GY_WAY + S0.soffit) / 2, FACE - 0.22, 0.46, S0.soffit - GY_WAY, 0.44, 63 & ~32);
        for (const [y0, y1] of [[S0.soffit, S0.up1], [S0.up1, S0.up2]]) {
          const a = U.x0 + 0.16, b = U.x1 - 0.16, F = FACE + 0.1;
          boxW(mCreamA, U.cx, y0 + 0.13, F + 0.2, 5.2, 0.26, 0.5, 63);                                    // the floor's ledge
          vquadZ(mTileA, F, a, b, y0 + 0.26, y0 + 1.08, 1);                                                // the brick-tile band
          /* the window band: three aluminium windows, each two sliding panes, a curtain or a dark room behind */
          const wy0 = y0 + 1.08, wy1 = y0 + 2.42;
          vquadZ(mAlu, F + 0.005, a, b, wy0, wy0 + 0.06, 1); vquadZ(mAlu, F + 0.005, a, b, wy1 - 0.06, wy1, 1);
          for (let w = 0; w < 3; w++) { const w0 = a + w * (b - a) / 3, w1 = a + (w + 1) * (b - a) / 3, lit = rr();
            const back = lit < 0.3 ? mLitCurt[lit < 0.16 ? 0 : 1] : lit < 0.62 ? mDarkCurt : mDarkRoom;
            vquadZ(back, F - 0.06, w0, w1, wy0 + 0.06, wy1 - 0.06, 1);
            vquadZ(mPaneOut, F - 0.01, w0, w1, wy0 + 0.06, wy1 - 0.06, 1);
            boxW(mAlu, w0 + 0.025, (wy0 + wy1) / 2, F, 0.05, wy1 - wy0, 0.05, 63);
            boxW(mAlu, (w0 + w1) / 2, (wy0 + wy1) / 2, F - 0.02, 0.035, wy1 - wy0 - 0.1, 0.04, 63); }
          boxW(mAlu, b - 0.025, (wy0 + wy1) / 2, F, 0.05, wy1 - wy0, 0.05, 63);
          boxW(mCreamA, U.cx, wy1 + 0.05, F + 0.22, 5.2, 0.1, 0.44, 63);                                   // the hood over them
          vquadZ(mLouvreA, F, a, b, wy1 + 0.1, wy1 + 0.62, 1);                                            // the louvred vents
          vquadZ(mCreamA, F, a, b, wy1 + 0.62, y1, 1);
          /* an air-conditioner on its bracket in front of the tiles (one a floor in most units) */
          /* (R52: on the first floor it hangs at the windows' foot at one side of the unit, clear of the shop's board on the tiles below,
             as the row's own do; the same draws from the stream, so nothing else on the row moves) */
          if (rr() < 0.8) { const r1 = rr(), first = y0 === S0.soffit, ax = first ? (r1 < 0.5 ? U.x0 + 0.78 : U.x1 - 0.78) : U.cx + (r1 - 0.5) * 3.2, ay = first ? y0 + 1.42 : y0 + 0.66;
            boxW(mACside, ax, ay, F + 0.3, 0.8, 0.55, 0.28, 4 | 8 | 16 | 32); vquadZ(mAC, F + 0.442, ax - 0.4, ax + 0.4, ay - 0.275, ay + 0.275, 1, true);
            for (const s of [-1, 1]) bar(mPipeBlack, [ax + s * 0.35, ay - 0.3, F], [ax + s * 0.35, ay - 0.3, F + 0.44], 0.014, 5); }
        }
        /* the pilaster at the party wall, the parapet and its coping */
        boxW(mCreamA, U.x0, (S0.soffit + S0.top) / 2, FACE + 0.16, 0.34, S0.top - S0.soffit, 0.24, 63 & ~32);
        boxW(mCreamA, U.cx, (S0.up2 + S0.top) / 2, FACE + 0.12, 5.2, S0.top - S0.up2, 0.22, 63 & ~32);
        boxW(mMould, U.cx, S0.top + 0.04, FACE + 0.14, 5.2, 0.08, 0.32, 63);
        /* the shop front under it: a roller shutter down or a grille drawn across dark glass; its board (the coffee shop's own
           below; the café's with the café) */
        if (!U.cafe && U.k > -2) {
          const a = U.x0 + 0.24, b = U.x1 - 0.24;
          if (U.k === -1) vquadZ(mShutters[1], S0.z0, a, b, GY_WAY, 2.85, 1);
          else { vquadZ(mDarkShop, S0.z0 - 0.08, a, b, GY_WAY, 2.85, 1); vquadZ(mPaneOut, S0.z0 - 0.04, a, b, 0.1, 2.85, 1); vquadZ(mGrille, S0.z0 + 0.02, a, b, GY_WAY, 2.6, 1); boxW(mSteel, (a + b) / 2, 2.62, S0.z0 + 0.02, b - a, 0.05, 0.06, 63); }
          boxW(mCreamA, (a + b) / 2, 2.97, S0.z0 + 0.06, b - a, 0.24, 0.12, 1 | 16 | 32);
          vquadZ(mCreamA, S0.z0, a, b, 3.09, S0.soffit, 1);
          boxW(mMould, U.cx, 3.95, FACE + 0.23, 3.6, 0.72, 0.06, 63 & ~1); signZ(mSignRow, FACE + 0.262, U.cx - 1.72, U.cx + 1.72, 3.68, 4.22, 1, SIGNCELL.board(U.k === -1 ? 0 : 1));
        } else if (U.cafe) {
          boxW(mSteel, U.cx, 3.95, FACE + 0.23, 3.6, 0.72, 0.06, 63 & ~1); vquadZ(mCafeSign, FACE + 0.262, U.cx - 1.72, U.cx + 1.72, 3.62, 4.28, 1, true);
        }
      }
      /* the party walls' faces along the five-foot way, and the block's south end (at the driveway) */
      for (const xx of UNITS.map(U => U.x0).concat([XB])) boxW(mCreamA, xx, (GY_WAY + S0.soffit) / 2, S0.z0 + 0.05, 0.48, S0.soffit - GY_WAY, 0.1, 63 & ~32);
      boxW(mCreamA, XB, (GY_WAY + S0.soffit) / 2, FACE - 0.22, 0.46, S0.soffit - GY_WAY, 0.44, 63 & ~32);
      /* (R52: back to the shops' fronts at full height; over the five-foot way only from its soffit up, so the way runs out onto
         the driveway, as a five-foot way does) */
      wallRun(mFacesA, 'z', XB + 0.1, 0.2, LANE.z1, S0.z0, GY_WAY, S0.top, [{ a0: -4.2, a1: -3.0, y0: 4.6, y1: 6.0 }, { a0: -4.2, a1: -3.0, y0: 8.1, y1: 9.5 }, { a0: 0.2, a1: 1.4, y0: 4.6, y1: 6.0 }], { solid: false, sides: 1 });
      wallRun(mFacesA, 'z', XB + 0.1, 0.2, S0.z0, FACE + 0.2, S0.soffit, S0.top, [], { solid: false, sides: 1 });
      for (const [a0, y0] of [[-4.2, 4.6], [-4.2, 8.1], [0.2, 4.6]]) { vquadX(mDarkRoom, XB + 0.02, a0, a0 + 1.2, y0, y0 + 1.4, 1); vquadX(mPaneOut, XB + 0.18, a0, a0 + 1.2, y0, y0 + 1.4, 1); }
      /* the flat roof behind the parapet, back to the lane */
      floor(mRoofFlat, XA, LANE.z1, XB + 0.2, FACE, S0.top - 0.35);
      /* THE BLOCK'S NORTH END, cut on the station's line (the real one's end wall runs back from the corner at 45 degrees, its tip a
         couple of metres from the station's side): a plain wall, its windows small, three storeys */
      const NE = [XA, FACE + 0.2], NT = [-26.6, LANE.z1 + 0.2];
      wallXZ(mFacesA, NE[0], NE[1], NT[0], NT[1], GY_WAY, S0.top, -1);
      { const L = Math.hypot(NT[0] - NE[0], NT[1] - NE[1]), ux = (NT[0] - NE[0]) / L, uz = (NT[1] - NE[1]) / L;
        for (const [s, y] of [[2.5, 4.6], [5.5, 4.6], [2.5, 8.1], [5.5, 8.1], [8.5, 8.1]]) { const x0 = NE[0] + ux * s, z0 = NE[1] + uz * s, x1 = x0 + ux * 1.1, z1 = z0 + uz * 1.1;
          wallXZ(mDarkRoom, x0 + uz * 0.02, z0 - ux * 0.02, x1 + uz * 0.02, z1 - ux * 0.02, y, y + 1.3, -1); } }
      tri(mRoofFlat, [NE[0], S0.top - 0.35, NE[1]], [NE[0], S0.top - 0.35, NT[1]], [NT[0], S0.top - 0.35, NT[1]]);
      /* the coffee shop's forecourt by the row's end (paved), between its corner and the station's footpath */
      groundPoly(mPave, [[XA, FACE], [XA, S0.kerb], [-24.6, S0.kerb], [-26.9, -2.0], [NT[0], NT[1]]], GY_WAY + 0.002);
      flush(streetG);
    }

    /* ---------------------------------------------- THE COFFEE SHOP, Nos. 88 and 90 at the station end (the photographs: an
       "eating house" under red awnings, its tables in the open front): open late, its tubes on (the look `kopi`), its round
       marble tables and stools, a drinks stall at the back and its board across both units (a made-up name: v9.3) */
    const KOPI = { x0: -18.2, x1: -7.8, z0: -9.0, z1: STREET.z0, ceil: 3.35 };
    {
      const K = KOPI, rr = rng(52150);
      floor(mKopiFloor, K.x0, K.z0, K.x1, K.z1, GY_WAY + 0.004);
      ceilQ(mKopiCeil, K.x0, K.z0, K.x1, K.z1, K.ceil);
      vquadZ(mKopiTile, K.z0, K.x0, K.x1, GY_WAY, 1.6, 1); vquadZ(mKopiWall, K.z0, K.x0, K.x1, 1.6, K.ceil, 1);
      for (const [xx, f] of [[K.x0, 1], [K.x1, -1]]) { vquadX(mKopiTile, xx, K.z0, K.z1, GY_WAY, 1.6, f); vquadX(mKopiWall, xx, K.z0, K.z1, 1.6, K.ceil, f); }
      /* the drinks stall along the back: its stainless counter, its glass shelves dark, its board */
      boxW(mSteelBr, (K.x0 + K.x1) / 2 - 1.2, 0.5, K.z0 + 0.55, 4.4, 1.0, 1.1, 63 & ~32);
      boxW(mKopiTile, (K.x0 + K.x1) / 2 + 2.6, 0.5, K.z0 + 0.55, 2.2, 1.0, 1.1, 63 & ~32);
      signZ(mSignLit, K.z0 + 0.012, (K.x0 + K.x1) / 2 - 3.2, (K.x0 + K.x1) / 2 + 0.8, 2.25, 2.95, 1, SIGNCELL.board(12));
      /* the fronts open (the middle pier is the block's own): a fascia from its ceiling up to the five-foot way's soffit */
      vquadZ(mCreamA, STREET.z0, K.x0, K.x1, K.ceil, STREET.soffit, 1);
      /* the red awnings over its front (canvas, sloped out over the five-foot way's edge) and its board across both units */
      quad(mAwning, [K.x0 + 0.3, 2.75, STREET.way + 0.95], [K.x1 - 0.3, 2.75, STREET.way + 0.95], [K.x1 - 0.3, 3.3, STREET.way - 0.05], [K.x0 + 0.3, 3.3, STREET.way - 0.05]);
      boxW(mAwning, (K.x0 + K.x1) / 2, 2.62, STREET.way + 0.95, K.x1 - K.x0 - 0.6, 0.26, 0.02, 63);
      boxW(mMould, (K.x0 + K.x1) / 2, 3.95, STREET.way + 0.23, 9.6, 0.86, 0.06, 63 & ~1);
      signZ(mSignLit, STREET.way + 0.262, (K.x0 + K.x1) / 2 - 4.6, (K.x0 + K.x1) / 2 + 4.6, 3.58, 4.32, 1, SIGNCELL.board(12));
      /* its tubes on the ceiling (each a lit batten: the look `kopi`) */
      const tubes = []; for (const x of [K.x0 + 2.2, (K.x0 + K.x1) / 2, K.x1 - 2.2]) for (const z of [K.z0 + 2.5, K.z0 + 6.5, K.z1 - 1.6]) { boxW(mJoist, x, K.ceil - 0.04, z, 1.24, 0.05, 0.12, 63); tubes.push([x, K.ceil - 0.08, z]); }
      flush(streetG);
      const tube = (mat) => { const g = new THREE.Group(); for (const [x, yy, z] of tubes) { _rm.makeRotationZ(Math.PI / 2); _rm.setPosition(x, yy, z); geo(mat, new THREE.CylinderGeometry(0.016, 0.016, 1.2, 8, 1, true), _rm); } flush(g); streetG.add(g); return g; };
      looked.push({ q: tube(mTubeOn), look: 'kopi', on: true }); looked.push({ q: tube(mTubeOff), look: 'kopi', on: false });
      things.kopiTubes = tubes;
      /* ITS TABLES: round marble tops on pedestals, four stools each (made here, turned), inside, the five-foot way kept clear */
      const tset = new THREE.Group(); streetG.add(tset);
      lathe(mTableTop, [[0, 0.74], [0.42, 0.74], [0.44, 0.73], [0.44, 0.71], [0.42, 0.7], [0, 0.7]], 0, 0, 0, 28);
      lathe(mPedestal, [[0.05, 0], [0.05, 0.7], [0.0, 0.7]], 0, 0, 0, 10);
      lathe(mPedestal, [[0.0, 0.0], [0.14, 0.0], [0.14, 0.02], [0.0, 0.02]], 0, 0, 0, 16);
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4, sx = Math.cos(a) * 0.62, sz2 = Math.sin(a) * 0.62;
        lathe(mStoolTop, [[0, 0.46], [0.15, 0.46], [0.16, 0.45], [0.16, 0.43], [0.15, 0.42], [0, 0.42]], sx, 0, sz2, 20);
        lathe(mPedestal, [[0.03, 0], [0.03, 0.42], [0, 0.42]], sx, 0, sz2, 8); }
      flush(tset); tset.visible = false;
      const insts = [[-16.2, -6.0], [-12.9, -6.2], [-9.8, -5.8], [-16.4, -2.4], [-12.8, -2.6], [-9.7, -2.2], [-16.0, 1.1], [-10.0, 1.2]].map(([x, z]) => [x, z, rr() * 1.6]);
      for (const mesh of tset.children) { const im = new THREE.InstancedMesh(mesh.geometry, mesh.material, insts.length);
        insts.forEach(([x, z, r], i) => { _rq.setFromAxisAngle(_ry, r); _rm.compose(_rv.set(x, GY_WAY, z), _rq, _rs); im.setMatrixAt(i, _rm); });
        im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); streetG.add(im); owned.push(im); }
    }

    /* ---------------------------------------------- THE DRIVEWAY to the back lane between block A and block B (x 7.8..15.6: the
       map's service road from Lorong 25A back to the lane), and BLOCK B AND THE CORNER BLOCK: two-storey shophouses under red
       clay tiles on to Sims Avenue (the satellite pictures' red roofs), their five-foot way, their shutters and boards, a minimart
       open all night (its glass lit), the corner unit a food court facing both roads */
    {
      const rr = rng(52200), S0 = STREET, FACE = S0.way, B0 = S0.b0, BE = S0.end, TOPB = 7.4, RIDGE = 9.6;
      /* the driveway: its asphalt from the road back past the lane, its kerbs */
      floor(mAsphalt, S0.side[0], LANE.z0 - 4, S0.side[1], S0.road[0], GY_ROAD);
      for (const [xx, f] of [[S0.side[0], 1], [S0.side[1], -1]]) vquadX(mKerb, xx, LANE.z1, S0.road[0], GY_ROAD, GY_KERB, f);
      /* (R52) the five-foot ways' raised ends where they run out onto it */
      for (const [xx, f] of [[S0.side[0], 1], [S0.side[1], -1]]) vquadX(mKerb, xx, S0.z0, FACE, GY_KERB, GY_WAY, f);
      /* the five-foot way of block B and the corner block, its soffit, its drain and kerb */
      floor(mQuarry, B0, S0.z0 - 0.06, BE, FACE, GY_WAY);
      ceilQ(mSoffit, B0, S0.z0, BE, FACE, S0.soffit);
      vquadZ(mKerb, FACE, B0, BE, GY_KERB, GY_WAY, 1);
      floor(mGrate, B0, FACE, BE, S0.drain, GY_KERB);
      floor(mKerb, B0, S0.drain, BE, S0.kerb, GY_KERB);
      const MINI = 9;                          // (No. 62: the minimart open all night, its glass lit)
      for (const U of ROWB) {
        const mat = mFaces[(rr() * mFaces.length) | 0];
        boxW(mat, U.x0, (GY_WAY + S0.soffit) / 2, FACE - 0.22, 0.46, S0.soffit - GY_WAY, 0.44, 63 & ~32);
        /* its one upper floor: two windows (timber frames, glass, a curtain lit or dark), a ledge over each, the parapet */
        const y0 = S0.soffit, wy0 = y0 + 0.95, wy1 = y0 + 2.5;
        const wins = [-1.2, 1.2].map(o => ({ a0: U.cx + o - 0.6, a1: U.cx + o + 0.6, y0: wy0, y1: wy1 }));
        wallRun(mat, 'x', FACE + 0.1, 0.2, U.x0, U.x1, y0, TOPB, wins, { solid: false, sides: 1 });
        for (const w of wins) { const lit = rr(), back = lit < 0.3 ? mLitCurt[lit < 0.15 ? 0 : 1] : lit < 0.65 ? mDarkCurt : mDarkRoom;
          vquadZ(mPaneOut, FACE + 0.06, w.a0, w.a1, wy0, wy1, 1); vquadZ(back, FACE - 0.05, w.a0, w.a1, wy0, wy1, 1);
          boxW(mMould, (w.a0 + w.a1) / 2, (wy0 + wy1) / 2, FACE + 0.085, 0.03, wy1 - wy0, 0.03, 63);
          boxW(mMould, (w.a0 + w.a1) / 2, wy1 + 0.09, FACE + 0.38, w.a1 - w.a0 + 0.5, 0.08, 0.56, 63);
          boxW(mMould, (w.a0 + w.a1) / 2, wy0 - 0.04, FACE + 0.24, w.a1 - w.a0 + 0.1, 0.06, 0.12, 63); }
        boxW(mMould, U.cx, TOPB + 0.03, FACE + 0.12, 5.2, 0.06, 0.26, 63);
        boxW(mat, U.x0, (S0.soffit + TOPB) / 2, FACE + 0.12, 0.3, TOPB - S0.soffit, 0.24, 63 & ~32);
        /* its shop front: the minimart's lit glass, else a shutter down or a grille over dark glass; its board */
        const a = U.x0 + 0.24, b = U.x1 - 0.24;
        if (U.i === MINI) { vquadZ(mMiniLit, S0.z0 - 0.1, a, b, GY_WAY, 2.85, 1); vquadZ(mPaneOut, S0.z0 - 0.04, a, b, 0.1, 2.85, 1); boxW(mSteel, (a + b) / 2, 1.4, S0.z0 - 0.02, 0.05, 2.8, 0.05, 63); }
        else if (rr() < 0.66) vquadZ(mShutters[(rr() * mShutters.length) | 0], S0.z0, a, b, GY_WAY, 2.85, 1);
        else { vquadZ(mDarkShop, S0.z0 - 0.08, a, b, GY_WAY, 2.85, 1); vquadZ(mPaneOut, S0.z0 - 0.04, a, b, 0.1, 2.85, 1); vquadZ(mGrille, S0.z0 + 0.02, a, b, GY_WAY, 2.6, 1); boxW(mSteel, (a + b) / 2, 2.62, S0.z0 + 0.02, b - a, 0.05, 0.06, 63); }
        boxW(mat, (a + b) / 2, 2.97, S0.z0 + 0.06, b - a, 0.24, 0.12, 1 | 16 | 32);
        vquadZ(mat, S0.z0, a, b, 3.09, S0.soffit, 1);
        const board = U.i === MINI ? 6 : [2, 3, 4, 5, 7, 8, 9, 10, 11, -1, 13, 14][U.i];
        if (board >= 0) { boxW(mMould, U.cx, 3.95, FACE + 0.23, 3.6, 0.72, 0.06, 63 & ~1); signZ(U.i === MINI ? mSignLit : mSignRow, FACE + 0.262, U.cx - 1.72, U.cx + 1.72, 3.68, 4.22, 1, SIGNCELL.board(board)); }
      }
      /* block B's north end at the driveway: its side wall up to its gable */
      wallRun(mFaces[2], 'z', B0 - 0.1, 0.2, LANE.z1, S0.z0, GY_WAY, TOPB, [{ a0: -3.8, a1: -2.6, y0: 4.4, y1: 5.8 }, { a0: 0.4, a1: 1.6, y0: 4.4, y1: 5.8 }], { solid: false, sides: 2 });
      wallRun(mFaces[2], 'z', B0 - 0.1, 0.2, S0.z0, FACE + 0.2, S0.soffit, TOPB, [], { solid: false, sides: 2 });
      tri(mFaces[2], [B0 - 0.2, TOPB - 0.2, LANE.z1 + 0.2], [B0 - 0.2, TOPB - 0.2, FACE - 0.2], [B0 - 0.2, RIDGE, -2.4]);
      /* the clay-tiled roofs, eaves to the ridge and down to the lane */
      quad(mRoofTile, [B0, TOPB - 0.2, FACE - 0.2], [BE, TOPB - 0.2, FACE - 0.2], [BE, RIDGE, -2.4], [B0, RIDGE, -2.4]);
      quad(mRoofTile, [B0, RIDGE, -2.4], [BE, RIDGE, -2.4], [BE, TOPB - 0.6, LANE.z1 - 3.0], [B0, TOPB - 0.6, LANE.z1 - 3.0]);
      /* THE CORNER UNIT at Sims Avenue (the corner block's food court, facing both roads): its shutters down for the night, its
         board; its side along Sims Avenue's pavement back to the back lane's mouth (its shutters, its upper windows) */
      { const x0 = ROWB[ROWB.length - 1].x1, a = x0 + 0.24, b = BE - 0.3;
        boxW(mFaces[0], x0, (GY_WAY + S0.soffit) / 2, FACE - 0.22, 0.46, S0.soffit - GY_WAY, 0.44, 63 & ~32);
        vquadZ(mShutters[2], S0.z0, a, b, GY_WAY, 2.85, 1);
        vquadZ(mFaces[0], S0.z0, a, b, 2.85, S0.soffit, 1);
        wallRun(mFaces[0], 'x', FACE + 0.1, 0.2, x0, BE, S0.soffit, TOPB, [{ a0: x0 + 2.0, a1: x0 + 3.4, y0: 4.45, y1: 6.0 }, { a0: x0 + 7.4, a1: x0 + 8.8, y0: 4.45, y1: 6.0 }, { a0: x0 + 12.8, a1: x0 + 14.2, y0: 4.45, y1: 6.0 }], { solid: false, sides: 1 });
        for (const o of [2.0, 7.4, 12.8]) { vquadZ(mDarkRoom, FACE - 0.05, x0 + o, x0 + o + 1.4, 4.45, 6.0, 1); vquadZ(mPaneOut, FACE + 0.06, x0 + o, x0 + o + 1.4, 4.45, 6.0, 1); }
        boxW(mMould, (x0 + BE) / 2, 3.95, FACE + 0.23, BE - x0 - 1.2, 0.72, 0.06, 63 & ~1);
        signZ(mSignRow, FACE + 0.262, (x0 + BE) / 2 - 3.8, (x0 + BE) / 2 + 3.8, 3.62, 4.28, 1, SIGNCELL.board(18));
        /* its side along Sims Avenue: the building line (10.2 m off its middle line), 26 m back from the corner */
        const t0 = simsAlong(BE, FACE + 0.2), c0 = simsAt(t0, SIMS.half + SIMS.kerbW + 0.2), c1 = simsAt(t0 + 26, SIMS.half + SIMS.kerbW + 0.2);
        wallXZ(mFaces[0], BE, FACE + 0.2, c0[0], c0[1], GY_WAY, TOPB, 1);
        wallXZ(mFaces[0], c0[0], c0[1], c1[0], c1[1], GY_KERB, TOPB, 1);
        { const ux = SIMS.d[0], uz = SIMS.d[1], nx = -SIMS.n[0] * 0.03, nz = -SIMS.n[1] * 0.03;
          for (let s = 1.2; s < 24; s += 4.4) { const p0 = [c0[0] + ux * s + nx, c0[1] + uz * s + nz], p1 = [p0[0] + ux * 3.4, p0[1] + uz * 3.4];
            wallXZ(mShutters[(rr() * 3) | 0], p0[0], p0[1], p1[0], p1[1], GY_KERB, 2.8, 1);
            wallXZ(rr() < 0.3 ? mLitCurt[1] : mDarkRoom, p0[0] + ux * 0.8, p0[1] + uz * 0.8, p0[0] + ux * 2.4, p0[1] + uz * 2.4, 4.45, 6.0, 1); } }
        const r0 = simsAt(t0, SIMS.half + SIMS.kerbW + 14), r1 = simsAt(t0 + 26, SIMS.half + SIMS.kerbW + 14);
        orientQ(mRoofTile, [c0[0], TOPB - 0.2, c0[1]], [c1[0], TOPB - 0.2, c1[1]], [r1[0], RIDGE, r1[1]], [r0[0], RIDGE, r0[1]], true); }
      flush(streetG);
    }

    /* ---------------------------------------------- LORONG 25A ITSELF: its two lanes and the far side's parking bays (z 5.6..15.2)
       from its north end to Sims Avenue; the broken centre line; the double yellow lines along the café's kerb; the white bays
       along the far kerb, the taxi bay in yellow; the far kerb and its footpath; THE TURNING AREA at the north end under the
       station's side (its asphalt out to the station's footpath, its big white-hatched box); the driveway's mouth */
    const TURN = [[-8, STREET.road[0]], [-8, STREET.far], [-11, 19.8], [-15, 21.9], [-18.6, 22.1], [-23.8, 8.4], [-24.6, STREET.road[0]]];
    const BAYS = { y: GY_ROAD + 0.002, taxi: [13.6, 22.4], lots: [[0.4, 6.0], [6.0, 11.6], [24.2, 29.8], [29.8, 35.4], [35.4, 41.0], [41.0, 46.6], [46.6, 52.2]] };
    {
      const S0 = STREET, y = GY_ROAD, X1 = S0.sims;
      /* (its asphalt to Sims Avenue's north kerb, where Sims Avenue's own begins: never two at one height, v19.3) */
      const kerbX = (z) => SIMS.o[0] + (SIMS.half - (z - SIMS.o[1]) * SIMS.n[1]) / SIMS.n[0];
      groundPoly(mAsphalt, [[-8, S0.road[0]], [kerbX(S0.road[0]), S0.road[0]], [kerbX(S0.far), S0.far], [-8, S0.far]], y);
      groundPoly(mAsphalt, TURN, y);
      /* the centre line, broken (3 m of paint, 6 m bare) */
      for (let x = -6; x < X1 - 6; x += 9) boxW(mLineW, x + 1.5, y + 0.002, (S0.road[0] + S0.road[1]) / 2, 3.0, 0.004, 0.12, 16);
      /* the double yellow lines along the café's side (no stopping), broken at the driveway's mouth */
      for (const zo of [0.25, 0.4]) for (const [a, b] of [[-17.8, S0.side[0]], [S0.side[1], X1 - 1]]) boxW(mLineY, (a + b) / 2, y + 0.002, S0.road[0] + zo, b - a, 0.004, 0.08, 16);
      /* the far side's bays: white lots; the taxi bay in yellow, its word painted in it */
      for (const [a, b] of BAYS.lots) { boxW(mLineW, (a + b) / 2, BAYS.y, S0.park[0] + 0.05, b - a, 0.004, 0.1, 16);
        for (const xx of [a, b]) boxW(mLineW, xx, BAYS.y, (S0.park[0] + S0.park[1]) / 2, 0.1, 0.004, S0.park[1] - S0.park[0], 16); }
      { const [a, b] = BAYS.taxi; boxW(mLineY, (a + b) / 2, BAYS.y, S0.park[0] + 0.05, b - a, 0.004, 0.12, 16);
        for (const xx of [a, b]) boxW(mLineY, xx, BAYS.y, (S0.park[0] + S0.park[1]) / 2, 0.12, 0.004, S0.park[1] - S0.park[0], 16); }
      /* the double yellow lines along the far kerb where no bay is */
      for (const zo of [0.25, 0.4]) for (const [a, b] of [[-7.5, 0.4], [11.6, BAYS.taxi[0]], [BAYS.taxi[1], 24.2], [52.2, X1 - 1]]) boxW(mLineY, (a + b) / 2, y + 0.002, S0.far - zo, b - a, 0.004, 0.08, 16);
      /* THE TURNING AREA's big box hatched in white (the photograph from the road's end; the satellite pictures' white marking) */
      { const bx0 = -19.0, bx1 = -9.2, bz0 = 12.6, bz1 = 19.2, w = 0.14, yy = y + 0.003;
        for (const [a, b] of [[[bx0, bz0], [bx1, bz0]], [[bx1, bz0], [bx1, bz1]], [[bx1, bz1], [bx0, bz1]], [[bx0, bz1], [bx0, bz0]]]) strip(mLineW, a, b, w, yy);
        for (let s = 0.9; s < (bx1 - bx0) + (bz1 - bz0); s += 1.4) {
          const p = [bx0 + Math.min(s, bx1 - bx0), bz0 + Math.max(0, s - (bx1 - bx0))], q = [bx0 + Math.max(0, s - (bz1 - bz0)), bz0 + Math.min(s, bz1 - bz0)];
          strip(mLineW, p, q, 0.12, yy); } }
      /* the far kerb's face and its footpath, from the turning area to Sims Avenue's corner */
      vquadZ(mKerb, S0.far, -8, kerbX(S0.far), GY_ROAD, GY_KERB, -1);
      floor(mPaveC, -8, S0.far, X1 - 4, S0.path, GY_KERB);
      /* the far corner at Sims Avenue, paved up to its pavement */
      { const a = simsAt(-6, SIMS.half), b = simsAt(-6, SIMS.half + SIMS.kerbW); groundPoly(mPaveC, [[X1 - 4, S0.far], [kerbX(S0.far), S0.far], [a[0], a[1]], [b[0], b[1]], [X1 - 4, S0.path]], GY_KERB + 0.002); }
      /* the kerb along the café's side (the road up to the kerb strip; at the forecourt, up to its paving) */
      vquadZ(mKerb, S0.kerb, -18.2, S0.side[0], GY_ROAD, GY_KERB, 1); vquadZ(mKerb, S0.kerb, S0.side[1], STREET.end, GY_ROAD, GY_KERB, 1);
      quad(mKerb, [-8, GY_ROAD, S0.far], [-8, GY_KERB, S0.far], [-11, GY_KERB, 19.8], [-11, GY_ROAD, 19.8]);
      quad(mKerb, [-11, GY_ROAD, 19.8], [-11, GY_KERB, 19.8], [-15, GY_KERB, 21.9], [-15, GY_ROAD, 21.9]);
      quad(mKerb, [-15, GY_ROAD, 21.9], [-15, GY_KERB, 21.9], [-18.6, GY_KERB, 22.1], [-18.6, GY_ROAD, 22.1]);
      /* the kerb at the forecourt's edge, the turning area's side */
      vquadZ(mKerb, S0.kerb, -24.6, -18.2, GY_ROAD, GY_WAY, 1);
      flush(streetG);
    }

    /* ---------------------------------------------- ACROSS THE ROAD: THE FIELD (the map's grass; both satellite pictures) with its
       worn dirt paths (the map's informal paths, each where it is), the footpath along the station's foot, Lorong 25 and its
       footpath at the field's far side, the car park toward Sims Avenue, the clump of trees and the trees along the paths
       (the game's angsana, declared), and far off the church and Aljunied Road */
    const FIELD = { y: GY_KERB,
      paths: [[[47.6, 16.6], [35.8, 27.9], [31.5, 37.9], [29.1, 45.2], [21.4, 58.3], [10.3, 73.1]], [[20.4, 71.7], [26.7, 65.8], [63.6, 42.8]], [[35.8, 27.9], [36.3, 25.4], [38.6, 20.7], [40.6, 16.6]]],
      walk: [[-18.6, 22.1], [-16.8, 26.6], [1.9, 76.2], [14.8, 110.7], [28.3, 146.4]],      // the footpath along the station's foot
      l25: [[47.6, 77.2], [81.1, 76.8], [119.0, 77.5], [136.8, 75.1]],                         // Lorong 25 (its middle)
      park: [[53.0, 17.6], [98.7, 16.7], [116.8, 62.2], [68.4, 62.1]] };
    {
      const y = FIELD.y;
      /* the grass, in pieces that are each convex: from the far footpath to Lorong 25 and on to the church's side */
      groundPoly(mGrass, [[-18.6, 22.1], [-11, 19.8], [-8, STREET.path], [53.0, STREET.path], [53.0, 17.6], [68.4, 62.1], [47.6, 74.8], [1.9, 76.2]], y - 0.005);
      groundPoly(mGrass, [[1.9, 76.2], [47.6, 74.8], [140, 74.2], [160, 128], [30, 150]], y - 0.005);
      groundPoly(mGrass, [[98.7, STREET.path], [STREET.sims - 2, STREET.path], [123, 62], [116.8, 62.2]], y - 0.005);
      /* the worn dirt paths: soil a metre wide, its edges thinning into the grass */
      for (const P of FIELD.paths) for (let i = 0; i < P.length - 1; i++) { strip(mDirt, P[i], P[i + 1], 1.15, y + 0.004); strip(mDirtEdge, P[i], P[i + 1], 1.9, y + 0.002); }
      /* the concrete footpath along the station's foot, and Lorong 25's (its road and its footpath at the field's side) */
      for (let i = 0; i < FIELD.walk.length - 1; i++) strip(mPaveC, FIELD.walk[i], FIELD.walk[i + 1], 2.0, y + 0.006);
      /* (Lorong 25 drawn at the field's own height: the field's grass is one piece over it) */
      for (let i = 0; i < FIELD.l25.length - 1; i++) { strip(mAsphalt, FIELD.l25[i], FIELD.l25[i + 1], 7.0, y + 0.003); strip(mPaveC, [FIELD.l25[i][0], FIELD.l25[i][1] - 4.6], [FIELD.l25[i + 1][0], FIELD.l25[i + 1][1] - 4.6], 1.8, y + 0.006); }
      /* the car park: its asphalt, its bays (perpendicular, white), its way in from Lorong 25A */
      groundPoly(mAsphalt, FIELD.park, y - 0.002);
      strip(mAsphalt, [71.6, STREET.path - 0.2], [76.6, 23.0], 6.0, y - 0.001);
      for (let k = 0; k < 9; k++) { const t = k / 8, a = [lp(55.5, 70.5, t), lp(22.0, 58.5, t)];
        strip(mLineW, a, [a[0] + 4.8, a[1] - 0.2], 0.1, y + 0.004); strip(mLineW, [a[0] + 14.0, a[1] - 0.6], [a[0] + 18.8, a[1] - 0.8], 0.1, y + 0.004); }
      /* THE CHURCH far off on the field's other side (the map's: four storeys, long, white): plain white walls, its windows (a few
         lit), a pitched roof */
      { const C0 = [56, 108], C1 = [126, 108], H = 14.5;
        boxW(mChurch, (C0[0] + C1[0]) / 2, H / 2 + y, 123.5, C1[0] - C0[0], H, 31, 63 & ~32);
        for (let x = C0[0] + 3; x < C1[0] - 3; x += 4.2) for (const yy of [2.2, 6.0, 9.8]) vquadZ(rng(x * 7 + yy)() < 0.2 ? mLitCurt[1] : mDarkRoom, 107.98, x, x + 1.6, yy + y, yy + 1.8 + y, -1);
        orientQ(mRoofTile, [C0[0], H + y, 108], [C1[0], H + y, 108], [C1[0], H + 4 + y, 123.5], [C0[0], H + 4 + y, 123.5], true); }
      /* ALJUNIED ROAD at the field's far edge (its six lanes, seen only as a band of road and its lamps' light at the far plane) */
      strip(mAsphalt, [-30, 176], [140, 142], 22, y + 0.003);
      flush(streetG);
      /* the trees: the clump at the field's south-west side, a few along the station's foot and by Lorong 25 */
      /* (R54: the clump as big and as dense as the satellite picture's, its trees grown to a field's angsana (14 to 17 m across)
         and five more among them, clear of the worn path through it and of the car park; a row along the station's foot between
         its path lamps; each group drawn only while it is in view) */
      const night = (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) mt.color.multiplyScalar(0.42); };
      many('w4angsana', [{ x: 44, y, z: 48, ry: 0.6, s: 1.0 }, { x: 52, y, z: 58, ry: 2.2, s: 1.12 }, { x: 61, y, z: 70, ry: 4.4, s: 1.06 }, { x: 38, y, z: 63, ry: 1.3, s: 0.94 },
        { x: 50, y, z: 86, ry: 5.0, s: 1.16 }, { x: 64, y, z: 90, ry: 0.2, s: 1.1 }, { x: 33, y, z: 84, ry: 3.1, s: 0.98 },
        { x: 47, y, z: 66, ry: 2.9, s: 1.15 }, { x: 58, y, z: 52, ry: 5.6, s: 1.05 }, { x: 63, y, z: 60, ry: 0.9, s: 1.0 }, { x: 56, y, z: 78, ry: 3.8, s: 1.2 },
        { x: 42, y, z: 74, ry: 1.7, s: 1.0 }], streetG, 0.03, night);
      { const W = FIELD.walk, at = (d) => { for (let i = 0; i < W.length - 1; i++) { const a = W[i], b = W[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
            if (d <= L) return [a[0] + (b[0] - a[0]) * d / L + (b[1] - a[1]) / L * 3.2, a[1] + (b[1] - a[1]) * d / L - (b[0] - a[0]) / L * 3.2]; d -= L; } return W[W.length - 1]; };
        many('w4angsana', [27, 57, 87, 117].map((d, i) => { const [x, z] = at(d); return { x, y, z, ry: i * 1.7 + 0.4, s: 0.82 + (i % 2) * 0.1 }; }), streetG, 0.03, night); }
      many('w4angsana', [{ x: -6.5, y, z: 52, ry: 1.9, s: 0.62 }, { x: 4.5, y, z: 92, ry: 4.0, s: 0.7 }, { x: 13, y, z: 120, ry: 2.6, s: 0.74 },
        { x: 92, y, z: 70.5, ry: 3.6, s: 0.7 }, { x: 122, y, z: 81, ry: 0.9, s: 0.76 }], streetG, 0.03, night);
    }

    /* ---------------------------------------------- THE CARS PARKED along the far kerb and in the car park (the satellite
       pictures' cars at the kerb; the game's sedan from episode 4 chapter 1, its lighter file, declared): each its own paint,
       painted for the night as the street is */
    /* (R53: the kerb's cars all face the way its lane runs, north, their noses at -z: the turn PI/2 points the nose up the road) */
    const PARKED = [{ x: 8.8, z: 14.0, ry: Math.PI / 2, tint: [0.55, 0.55, 0.55] }, { x: 32.6, z: 14.0, ry: Math.PI / 2, tint: [0.2, 0.2, 0.22] },
      { x: 43.8, z: 14.05, ry: Math.PI / 2, tint: [0.42, 0.46, 0.56] }, { x: 63.0, z: 31.5, ry: 2.8, tint: [0.5, 0.5, 0.5] }, { x: 72.5, z: 48.5, ry: 2.8, tint: [0.25, 0.26, 0.3] },
      /* (R53: the far kerb's lot across from the café's door and one past the taxi stand taken too, as the street is at night:
         a phone sees through the door only the road straight across) */
      { x: 3.2, z: 14.0, ry: Math.PI / 2, tint: [0.8, 0.8, 0.82] }, { x: 27.0, z: 14.0, ry: Math.PI / 2, tint: [0.16, 0.2, 0.3] }];
    for (const C of PARKED) stand('e4sedanfar', C.x, GY_ROAD + 0.01, C.z, C.ry, { parent: streetG, done: (m) => m.traverse(q => { if (!q.isMesh) return;
      for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.setRGB(C.tint[0], C.tint[1], C.tint[2]); }) });
    /* (R53) TWO TAXIS waiting in the stand's bay for fares from the station, nose up the road: the game's sedan in a taxi's blue
       and in white (two of the city's taxi colours, no operator's name or mark: v9.3; a pale yellow-green came out olive
       through the car's own paint, photographed), each with its roof
       sign lit, TAXI on both its faces; and on the coffee shop's forecourt two motorbikes parked, and the row's bins out */
    {
      const mTaxiSign = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(128, 48); x.fillStyle = '#f2ecd2'; x.fillRect(0, 0, 128, 48);
        x.fillStyle = '#1c1c1c'; x.font = 'bold 30px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TAXI', 64, 26); return c; })(), false)), color: 0xd8d4c0 });
      for (const [x, tint] of [[15.9, [0.1, 0.24, 0.62]], [20.7, [0.86, 0.86, 0.87]]]) {
        const g = stand('e4sedanfar', x, GY_ROAD + 0.01, 14.0, Math.PI / 2, { parent: streetG, done: (m) => m.traverse(q => { if (!q.isMesh) return;
          for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.setRGB(tint[0], tint[1], tint[2]); }) });
        const sg = new THREE.Group(); sg.position.set(0, 1.39, 0.15); g.add(sg);
        boxW(mPipeBlack, 0, 0.06, 0, 0.62, 0.12, 0.22, 63 & ~32);
        quadUV(mTaxiSign, [-0.29, 0.03, 0.115], [0.29, 0.03, 0.115], [0.29, 0.21, 0.115], [-0.29, 0.21, 0.115]);
        quadUV(mTaxiSign, [0.29, 0.03, -0.115], [-0.29, 0.03, -0.115], [-0.29, 0.21, -0.115], [0.29, 0.21, -0.115]);
        flush(sg);
      }
      stand('e4moto', -23.0, GY_WAY, 3.4, 0.35, { parent: streetG, done: (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.multiplyScalar(0.55); }) });
      stand('e4moto', -24.3, GY_WAY, 2.2, 0.2, { parent: streetG, done: (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.multiplyScalar(0.5); }) });
      /* (the forecourt lies west of the block's cut end wall, from (-18.2, 5.2) to (-26.6, -8.0): every piece set clear of it) */
      /* (the driveway's bin inside its mouth against block A's end, off the five-foot way's line: at 9.2, 4.4 it stood in the
         middle of ending D's look down the way, photographed on a phone) */
      for (const [x, z, ry] of [[-21.0, 2.8, Math.PI / 2], [-21.4, 1.9, Math.PI / 2], [8.45, 1.2, 0.2]])
        stand(WK.bin || 'w52bin', x, x < 0 ? GY_WAY : GY_ROAD, z, ry, { parent: streetG, done: (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.multiplyScalar(0.6); }) });
    }

    /* ---------------------------------------------- THE TAXI STAND (the map's, "Aljunied Station", on the far footpath by its
       bay): its pole and its yellow board (TAXI and its Chinese), a small shelter on two posts */
    {
      const tx = (BAYS.taxi[0] + BAYS.taxi[1]) / 2, z = STREET.far + 0.6;
      bar(mPipe, [tx - 3.4, GY_KERB, z], [tx - 3.4, GY_KERB + 2.9, z], 0.035, 8);
      boxW(mPipe, tx - 3.4, GY_KERB + 2.55, z, 1.12, 0.32, 0.026, 4 | 8 | 16 | 32);
      for (const f of [-1, 1]) signZ(mSignRow, z + f * 0.016, tx - 3.4 - 0.54, tx - 3.4 + 0.54, GY_KERB + 2.41, GY_KERB + 2.69, f, SIGNCELL.board(19));
      for (const xx of [tx - 1.2, tx + 1.2]) bar(mPipe, [xx, GY_KERB, z + 0.9], [xx, GY_KERB + 2.5, z + 0.9], 0.04, 8);
      boxW(mRoofUnder, tx, GY_KERB + 2.56, z + 0.55, 3.2, 0.06, 1.6, 63);
      flush(streetG);
    }

    /* ---------------------------------------------- THE STREET LAMPS (made here: a tall grey pole, its curved arm, an LED head):
       along the far footpath of Lorong 25A, at the turning area, along Lorong 25, along Sims Avenue's kerbs */
    const LAMPS = [{ x: 2.0, z: 16.6, f: -1 }, { x: 30.0, z: 16.6, f: -1 }, { x: 58.0, z: 16.6, f: -1 }, { x: 86.0, z: 16.6, f: -1 }, { x: -14.0, z: 21.0, f: -1 },
      { x: 60.0, z: 72.8, f: 1, along: 'x' }, { x: 100.0, z: 72.6, f: 1, along: 'x' }, { x: 25.0, z: 154.0, f: 1, along: 'x' }, { x: 75.0, z: 145.5, f: 1, along: 'x' },
      /* (R54: the car park's own, along its rows) */
      { x: 66.0, z: 27.0, f: 1, along: 'x' }, { x: 94.0, z: 27.5, f: 1, along: 'x' }, { x: 84.0, z: 52.0, f: -1, along: 'x' },
      /* (R54: Lorong 25's lamps every twenty metres along the field's far side) */
      { x: 80.0, z: 72.7, f: 1, along: 'x' }, { x: 120.0, z: 72.9, f: 1, along: 'x' }]
      .concat([-30, 0, 30, 60, 90].map((t, i) => { const [x, z] = simsAt(t, SIMS.half + 0.6); return { x, z, sims: 1 }; }))
      .concat([-15, 15, 45, 75].map((t) => { const [x, z] = simsAt(t, -SIMS.half - 0.6); return { x, z, sims: -1 }; }))
      .map(L => Object.assign({ kind: 'led' }, L));
    {
      for (const L of LAMPS) {
        const y0 = GY_KERB, H = 9.0;
        /* its arm reaches out over the road: across z on Lorong 25A, across Sims Avenue's lanes there */
        const ax = L.sims ? -L.sims * SIMS.n[0] : 0, az = L.sims ? -L.sims * SIMS.n[1] : L.f;
        lathe(mPipe, [[0.14, 0], [0.14, 0.5], [0.1, 0.6], [0.075, H - 0.3], [0.06, H]], L.x, y0, L.z, 10);
        const pts = []; for (let i = 0; i <= 6; i++) { const a = i / 6; pts.push([L.x + ax * a * 1.9, y0 + H - 0.2 + Math.sin(a * Math.PI / 2) * 0.5, L.z + az * a * 1.9]); }
        for (let i = 0; i < pts.length - 1; i++) bar(mPipe, pts[i], pts[i + 1], 0.045, 8);
        const hx = L.x + ax * 2.1, hz = L.z + az * 2.1, hy = y0 + H + 0.25;
        rbox(mPipe, hx, hy, hz, 0.34, 0.1, 0.62, 0.03, Math.atan2(ax, az));
        boxW(mTubeOn, hx, hy - 0.052, hz, 0.3, 0.003, 0.3, 32);
        L.head = [hx, hy - 0.06, hz]; L.py = L.along ? GY_KERB + 0.01 : GY_ROAD + 0.006;
      }
      flush(streetG);
    }
    /* (R49, R52) THE ROADS' NAMES, as Singapore names its roads at a corner: white on green (the LTA's plate), on a grey pole, each
       read from both sides: "Lor 25A Geylang" and "Sims Ave" at the junction's corner by the food court, "Lor 25A Geylang" again at
       the turning area */
    {
      const plate = (txt) => { const [c, x] = wCanvas(320, 64); x.fillStyle = '#0e6a45'; x.fillRect(0, 0, 320, 64); x.strokeStyle = '#e6efe9'; x.lineWidth = 3; x.strokeRect(5, 5, 310, 54);
        x.fillStyle = '#f2f6f2'; x.font = 'bold 32px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 160, 35);
        const m = M({ map: tex(done(THREE, c, false)), roughness: 0.55 }); m.color.multiplyScalar(0.62); return m; };
      const mL25 = plate('Lor 25A Geylang'), mSims = plate('Sims Ave');
      const corner = simsAt(simsAlong(STREET.end + 1.4, STREET.kerb + 0.3), SIMS.half + 0.8);
      /* (each blade parallel to the road it names: Lor 25A along x, read from Sims Avenue and the turning area; Sims Ave along
         Sims Avenue, read from Lorong 25A) */
      for (const [px, pz, plates] of [[corner[0], corner[1], [[mL25, 'x'], [mSims, 's']]], [-9.0, 5.35, [[mL25, 'x']]]]) {
        bar(mPipe, [px, GY_KERB, pz], [px, GY_KERB + 3.1, pz], 0.03, 8);
        plates.forEach(([m, along], i) => { const yy = GY_KERB + 2.86 - i * 0.36;
          if (along === 'x') { boxW(mPipe, px, yy, pz, 1.46, 0.32, 0.026, 4 | 8 | 16 | 32); for (const f of [-1, 1]) vquadZ(m, pz + f * 0.016, px - 0.7, px + 0.7, yy - 0.14, yy + 0.14, f, true); }
          else { const dx = SIMS.d[0] * 0.7, dz = SIMS.d[1] * 0.7, nx = SIMS.n[0] * 0.016, nz = SIMS.n[1] * 0.016;
            for (const f of [-1, 1]) { const a = [px - dx + f * nx, yy - 0.14, pz - dz + f * nz], b = [px + dx + f * nx, yy - 0.14, pz + dz + f * nz];
              if (f > 0) quadUV(m, b, a, [a[0], yy + 0.14, a[2]], [b[0], yy + 0.14, b[2]]); else quadUV(m, a, b, [b[0], yy + 0.14, b[2]], [a[0], yy + 0.14, a[2]]); } } });
      }
      flush(streetG);
    }

    /* ---------------------------------------------- SIMS AVENUE (ending D): one way, four lanes going east, from west of the
       junction with Lorong 25A past the bus stop and Lorong 27: its lane lines, the double yellow lines at its kerbs, the bus
       stop's yellow zigzag; its pavements; the traffic lights at the junction; the buildings along its far (south) side, two to
       six storeys (the map's); the row facing Lorong 27 at its corner behind the stop and the back lane's mouth between */
    const simsG = new THREE.Group(); simsG.name = 'Sims Avenue'; world.add(simsG);
    {
      const rr = rng(52350), y = GY_ROAD, T0 = -40, T1 = 110, Hh = SIMS.half, KW = SIMS.kerbW;
      const Q = (t, off, yy) => { const [x, z] = simsAt(t, off); return [x, yy, z]; };
      const band = (mat, t0, t1, o0, o1, yy) => orientQ(mat, Q(t0, o0, yy), Q(t1, o0, yy), Q(t1, o1, yy), Q(t0, o1, yy), true);
      band(mAsphalt, T0, T1, -Hh, Hh, y);
      /* the north pavement (the row's side) and the south one, their kerbs */
      band(mPaveC, 6, T1, Hh, Hh + KW, GY_KERB); band(mPaveC, T0, T1, -Hh - KW, -Hh, GY_KERB);
      band(mPaveC, T0, -6, Hh, Hh + KW, GY_KERB);
      for (const [o, f, t0, t1] of [[Hh, 1, 6, T1], [Hh, 1, T0, -6], [-Hh, -1, T0, T1]]) { const a = Q(t0, o, y), b = Q(t1, o, y);
        if (f > 0) quad(mKerb, a, b, [b[0], GY_KERB, b[2]], [a[0], GY_KERB, a[2]]); else quad(mKerb, b, a, [a[0], GY_KERB, a[2]], [b[0], GY_KERB, b[2]]); }
      /* its lanes: three broken white lines between four lanes */
      for (const o of [-Hh / 2, 0, Hh / 2]) for (let t = T0 + 2; t < T1 - 4; t += 9) strip(mLineW, simsAt(t, o), simsAt(t + 3, o), 0.12, y + 0.002);
      /* the double yellow lines at both kerbs, broken for the bus stop's zigzag (no stopping there but buses) */
      const BT = simsAlong(BUS.x, BUS.z);
      for (const zo of [0.25, 0.4]) { for (const [a, b] of [[T0, -7], [7, BT - 9], [BT + 9, T1]]) strip(mLineY, simsAt(a, Hh - zo), simsAt(b, Hh - zo), 0.08, y + 0.002);
        strip(mLineY, simsAt(T0, -Hh + zo), simsAt(T1, -Hh + zo), 0.08, y + 0.002); }
      for (let i = 0; i < 9; i++) { const ta = BT - 9 + i * 2, o0 = Hh - 0.33 + (i % 2 ? 0.22 : -0.22), o1 = Hh - 0.33 + (i % 2 ? -0.22 : 0.22); strip(mLineY, simsAt(ta, o0), simsAt(ta + 2, o1), 0.1, y + 0.003); }
      /* the stop line and the signalled crossing's two lines at the junction, across the road */
      for (const t of [-9.0, -6.2, -3.6]) strip(mLineW, simsAt(t, -Hh + 0.2), simsAt(t, Hh - 0.2), t < -8 ? 0.4 : 0.16, y + 0.003);
      /* THE TRAFFIC LIGHTS at the junction's corners: black poles, their signal heads (green lit, the bottom lamp, the others dark:
         R53's traffic goes through them; red, it ran the red) */
      for (const [t, o] of [[-2.5, Hh + 0.7], [4.0, -Hh - 0.7], [-8.0, -Hh - 0.7]]) { const [x, z] = simsAt(t, o);
        post(mPipeBlack, x, z, 0.07, GY_KERB, GY_KERB + 3.6, 10);
        rbox(mPipeBlack, x, GY_KERB + 3.1, z, 0.32, 0.92, 0.26, 0.04);
        glow(x - SIMS.d[0] * 0.15, GY_KERB + 2.82, z - SIMS.d[1] * 0.15, 0.55, 0x2cff9a, 0.9, 'street', simsG); }
      /* THE BUILDINGS ALONG ITS SOUTH SIDE (the map's: a church hall, a clinic, a Buddhist centre, offices and flats, two to six
         storeys): each a block with its arcade, its shutters, its windows a few lit */
      for (let t = T0; t < T1 - 6; ) { const w = 10 + rr() * 12, h = 3.6 * (1 + ((rr() * 4) | 0)) + 1.2, d = 14, o0 = -Hh - KW - 0.2;
        const a = Q(t, o0, GY_KERB), b = Q(t + w - 1.2, o0, GY_KERB), mat = mFaces[(rr() * mFaces.length) | 0];
        const ca = simsAt(t + (w - 1.2) / 2, o0 - d / 2), ry = Math.atan2(SIMS.d[0], SIMS.d[1]) + Math.PI / 2;
        box(mat, ca[0], GY_KERB + h / 2, ca[1], w - 1.2, h, d, ry);
        quad(mShutters[(rr() * mShutters.length) | 0], [b[0] + SIMS.n[0] * 0.02, GY_KERB, b[2] + SIMS.n[1] * 0.02], [a[0] + SIMS.n[0] * 0.02, GY_KERB, a[2] + SIMS.n[1] * 0.02], [a[0] + SIMS.n[0] * 0.02, GY_KERB + 2.8, a[2] + SIMS.n[1] * 0.02], [b[0] + SIMS.n[0] * 0.02, GY_KERB + 2.8, b[2] + SIMS.n[1] * 0.02]);
        for (let fl = 1; fl * 3.6 + 1.2 < h; fl++) for (let s = 1.0; s < w - 2.4; s += 2.6) { const p = simsAt(t + s, o0 + 0.03), q = simsAt(t + s + 1.4, o0 + 0.03), yy = GY_KERB + fl * 3.6 + 0.6;
          quad(rr() < 0.22 ? mLitCurt[(rr() * 2) | 0] : mDarkRoom, [q[0], yy, q[1]], [p[0], yy, p[1]], [p[0], yy + 1.5, p[1]], [q[0], yy + 1.5, q[1]]); }
        t += w; }
      /* THE ROW FACING LORONG 27 at its corner, behind the bus stop (the map's building there, two storeys under clay tiles): its
         front on Sims Avenue with its arcade, shutters and upper windows; and the BACK LANE'S MOUTH between it and the corner
         block (the lane between the two rows, as the map has it, opening onto Sims Avenue) */
      { const t0 = simsAlong(STREET.end, STREET.way) + 26 + 6.5, t1 = t0 + 24, o0 = Hh + KW + 0.2, TOPB = 7.4;
        const p0 = simsAt(t0, o0), p1 = simsAt(t1, o0);
        wallXZ(mFaces[3], p0[0], p0[1], p1[0], p1[1], GY_KERB, TOPB, 1);
        for (let s = 0.8; s < 23; s += 4.4) { const a = simsAt(t0 + s, o0 - 0.03), b = simsAt(t0 + s + 3.4, o0 - 0.03);
          wallXZ(mShutters[(rr() * 3) | 0], a[0], a[1], b[0], b[1], GY_KERB, 2.8, 1);
          const c = simsAt(t0 + s + 0.8, o0 - 0.03), d2 = simsAt(t0 + s + 2.4, o0 - 0.03); wallXZ(rr() < 0.3 ? mLitCurt[0] : mDarkRoom, c[0], c[1], d2[0], d2[1], 4.45, 6.0, 1); }
        const q0 = simsAt(t0, o0 + 14), q1 = simsAt(t1, o0 + 14);
        quad(mRoofTile, [p0[0], TOPB, p0[1]], [p1[0], TOPB, p1[1]], [q1[0], 9.4, q1[1]], [q0[0], 9.4, q0[1]]);
        /* its side on the lane's mouth, and the corner block's back across the mouth */
        const m0 = simsAt(t0, o0 + 16);
        wallXZ(mRearWall, m0[0], m0[1], p0[0], p0[1], GY_KERB, TOPB, 1);
        const k0 = simsAt(t0 - 6.5, o0), k1 = simsAt(t0 - 6.5, o0 + 16);
        wallXZ(mRearWall, k0[0], k0[1], k1[0], k1[1], GY_KERB, TOPB, 1);
        /* the lane's floor in its mouth, and its far end shut by a gate (the lane goes on behind it) */
        const g0 = simsAt(t0 - 6.5, o0), g1 = simsAt(t0, o0), g2 = simsAt(t0, o0 + 16), g3 = simsAt(t0 - 6.5, o0 + 16);
        orientQ(mLaneFloor, [g0[0], GY_LANE - 0.2, g0[1]], [g1[0], GY_LANE - 0.2, g1[1]], [g2[0], GY_LANE - 0.2, g2[1]], [g3[0], GY_LANE - 0.2, g3[1]], true);
        wallXZ(mGrille, g3[0], g3[1], g2[0], g2[1], GY_LANE - 0.2, 2.4, 1); }
      flush(simsG);
      /* trees along its south pavement (the game's angsana) */
      many('w4angsana', [[-22, -Hh - 2.4], [8, -Hh - 2.4], [38, -Hh - 2.4], [68, -Hh - 2.4], [96, -Hh - 2.4]].map(([t, o], i) => { const [x, z] = simsAt(t, o); return { x, y: GY_KERB, z, ry: i * 1.7, s: 0.66 }; }), simsG, 0.03,
        (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) mt.color.multiplyScalar(0.42); });
      /* (R52: its photographs, a road under big trees on both sides) more of them: on the north pavement between the junction and the
         stop and past it, on the south one between the first; their own set, so it is drawn only where Sims Avenue is seen */
      many('w4angsana', [[17, Hh + 1.1, 0.74], [37, Hh + 1.1, 0.8], [72, Hh + 1.1, 0.76], [23, -Hh - 2.4, 0.7], [53, -Hh - 2.4, 0.72]].map(([t, o, sc], i) => { const [x, z] = simsAt(t, o); return { x, y: GY_KERB, z, ry: 0.9 + i * 2.3, s: sc }; }), simsG, 0.03,
        (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) mt.color.multiplyScalar(0.42); });
    }
    /* ---------------------------------------------- THE BUS STOP 81011, "After Aljunied Station" (ending D), on Sims Avenue's north
       kerb 51 m east of the junction (the map's node; the satellite pictures' shelter): THINGS' shelter (w52busstop, its route
       panel blank: no operator's name, v9.3) open to the road; its pole at the kerb with the stop's number and its name; the
       bollards along the kerb before it, grey with orange chevrons, as the real stops on this road have them */
    place('busstop', WK.busstop, BUS.x, BUS.y, BUS.z, BUS.ry, { parent: simsG });
    { const [c, x] = wCanvas(128, 160); x.fillStyle = '#f2f2ee'; x.fillRect(0, 0, 128, 160); x.fillStyle = '#1e2a36'; x.fillRect(6, 6, 116, 60);
      x.fillStyle = '#f2f2ee'; x.font = 'bold 26px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BUS', 64, 24); x.fillText('STOP', 64, 50);
      x.fillStyle = '#1e2a36'; x.font = 'bold 34px Arial, Helvetica, sans-serif'; x.fillText('81011', 64, 108); x.font = 'bold 17px Arial, Helvetica, sans-serif'; x.fillText('Aft Aljunied Stn', 64, 140);
      const mSign = M({ map: tex(done(THREE, c, false)), roughness: 0.6 }); mSign.color.multiplyScalar(0.5);
      const tB = simsAlong(BUS.x, BUS.z), [px, pz] = simsAt(tB - 2.8, SIMS.half + 0.45);
      bar(mPipe, [px, GY_KERB, pz], [px, GY_KERB + 2.75, pz], 0.035, 8);
      const nx = SIMS.n[0], nz = SIMS.n[1], dx = SIMS.d[0], dz = SIMS.d[1];
      for (const f of [-1, 1]) { const ox = px + f * dx * 0.014, oz = pz + f * dz * 0.014, a = [ox - nx * 0.25, GY_KERB + 1.96, oz - nz * 0.25], b = [ox + nx * 0.25, GY_KERB + 1.96, oz + nz * 0.25];
        if (f > 0) quadUV(mSign, a, b, [b[0], GY_KERB + 2.58, b[2]], [a[0], GY_KERB + 2.58, a[2]]); else quadUV(mSign, b, a, [a[0], GY_KERB + 2.58, a[2]], [b[0], GY_KERB + 2.58, b[2]]); }
      /* the bollards before the shelter, grey, banded orange */
      for (let s = -3.0; s <= 3.0; s += 1.5) { const [bx, bz] = simsAt(tB + s, SIMS.half + 0.35);
        post(mBollard, bx, bz, 0.075, GY_KERB, GY_KERB + 0.95, 10); lathe(mBollardTop, [[0.075, 0], [0.06, 0.04], [0, 0.05]], bx, GY_KERB + 0.95, bz, 10); }
      flush(simsG); }

    /* ================================================================ ALJUNIED STATION (R52, as its photographs and the map have
       it: docs/research/V30.0-ALJUNIED.md). It stands on its own line, across the view out of the café's door: its island
       platform's middle line from behind the row on the right (its east end) to straight ahead about 120 m off (its west end),
       a group (stnG) turned onto that line, so along its length is the group's x (a, -76..76) and across it the group's z (c,
       + its north side, - the café's), its ground the field's. WHAT STANDS IN IT, each as the photographs show it:
         THE CONCOURSE at the ground, 23 m wide: a plain grey rendered wall, a band of grey louvres in framed panels over it, a pale
           band over them, the platform's dark underside sloping out above; Exit A on its south side near the west end (the opening
           under a deep cream canopy, its granite steps with yellow nosings and handrails, its teal board lit, the concourse dim
           inside, the pylon with the name, the bank's machine dark)
         THE PLATFORM, an island 10.7 m wide at 7.4 m up: granite paving, its yellow line and studs, the half-height screen doors
           (black frames, a green band along their top) along both edges, the deep blue light troughs over them with their
           strip lights and the station's boards hung under them ("Aljunied" over its Chinese, or over its Tamil, as the real
           ones alternate), lit for the night; its tracks either side on their beds; the outer walkways, each ending in a grey-blue
           box with a steel railing (three rails) between the knees; a plant room in the arch at each end
         THE ROOF: 24 shells between 25 cream ribs (each rib the thick lip of a shell); each rib rises from a chunky cream knee that
           hangs below the walkway (4.75..8.35 m up, out to 13.35 m from the middle, its foot cut back), upright at first, then
           arching over (16.2 m at its crown's middle), 1.3 m wide narrowing to 1.0, bowed 2.5 m toward the east end in plan, so
           the roof reads as overlapping segments, the "caterpillar"; each shell from its edge 10.9 m up over the top, weathered
           white metal above, cream below lit from the platform, a cream tube along each edge; open at the sides between the
           railing and the shell's edge
         THE BICYCLE PARK along its south side at the Lorong 25A end (two-tier racks under a teal roof, a few bicycles: the
           game's, declared), and the racks along the footpath
         THE VIADUCTS: each track on its own single-track girder out of each end, the two drawing apart (the map's)
       The trains run on its two tracks on its own frame (trainsAt): the timetable as it was, each car laid on its track */
    const STN = { ox: -23.8, oz: 49.7, ry: Math.atan2(-0.9354, 0.3536), end: 74.4, isl: 5.35, track: 7.0, bed: 9.0, edge: 11.85,
                  wall: 11.5, bow: 2.5, bays: 24, plat: 7.4, rail: 6.35, conc: 4.6, flare: 0.06 };
    STN.cos = Math.cos(STN.ry); STN.sin = Math.sin(STN.ry);
    /* a station point (a along, c across) in the world's x, z; and a world point in the station's a, c */
    const stnW = (a, c) => [STN.ox + a * STN.cos + c * STN.sin, STN.oz - a * STN.sin + c * STN.cos];
    const stnL = (x, z) => { const dx = x - STN.ox, dz = z - STN.oz; return [dx * STN.cos - dz * STN.sin, dx * STN.sin + dz * STN.cos]; };
    /* where a track runs across the station's frame at a (its two tracks drawing apart past each end: the map's viaducts) */
    const trackC = (k, a) => { const s = k === 0 ? -1 : 1, out = Math.max(0, Math.abs(a) - STN.end - 2); return s * (STN.track + out * STN.flare); };
    const trackSlope = (k, a) => { const s = k === 0 ? -1 : 1; return Math.abs(a) - STN.end - 2 > 0 ? s * Math.sign(a) * STN.flare : 0; };
    const mrtG = new THREE.Group(); mrtG.name = 'the MRT'; world.add(mrtG);
    const stnG = new THREE.Group(); stnG.name = 'Aljunied station'; stnG.position.set(STN.ox, GY_KERB, STN.oz); stnG.rotation.y = STN.ry; mrtG.add(stnG);
    const MRT = { rail: STN.rail, x0: -200, x1: 200, s0: -STN.end, s1: STN.end, xs: 0, tz: [trackC(0, 0), trackC(1, 0)] };
    {
      const S = STN, E = S.end, rr = rng(52500);
      /* (painted for the night as the street is: its concrete and its cream at under half; its lit parts unlit pictures) */
      const mCreamS = M({ map: wPic(wWeather('#efede6', 52501), 2.4, 3.0), roughness: 0.85 });
      const mRoofTopS = M({ map: wPic(wShutter([236, 236, 232], 52502), 0.4, 1.6), roughness: 0.5, metalness: 0.25 });
      const mRoofUnderS = B({ map: wPic(wPaint('#d8d6d0', 52503, 60, 0.03), 2.0, 2.0), color: 0x8a8c8e });
      const mPanelS = M({ map: wPic(wPaint('#a8bac4', 52504, 70, 0.04), 1.2, 1.2), roughness: 0.6 });
      const mLouvreS = M({ map: wPic(wLouvre([150, 158, 162], 52505), 0.6, 0.8), roughness: 0.7 });
      const mViaS = M({ map: wPic(wWeather('#c9c4b8', 52506), 3.0, 3.0), roughness: 0.9 });
      const mViaUnderS = M({ map: wPic(wWeather('#9a968e', 52507), 3.0, 3.0), roughness: 0.95 });
      const mRailS = M({ color: 0x74767a, roughness: 0.35, metalness: 0.55 });
      const mPlantS = M({ map: wPic(wPaint('#b4c2c8', 52508, 70, 0.06), 1.2, 1.2), roughness: 0.7 });
      const mTealS = M({ map: wPic(wShutter([40, 128, 128], 52509), 0.4, 1.4), roughness: 0.5, metalness: 0.25 });
      const mGraniteS = M({ map: wPic(wTiles(256, 256, 4, 4, [176, 172, 164], '#8a8680', 52510, 0.06, 40), 1.2, 1.2), roughness: 0.6 });
      /* (R52, its photographs) the grey render of its walls, the platform's dark underside, the pylon's light grey */
      const mWallS = M({ map: wPic(wWeather('#bcc1c2', 52513), 2.4, 3.0), roughness: 0.92 });
      const mSoffitS = M({ map: wPic(wPaint('#8a9196', 52514, 70, 0.05), 2.0, 2.0), roughness: 0.9 });
      const mPylonS = M({ map: wPic(wPaint('#cfd4d6', 52515, 40, 0.03), 1.0, 1.0), roughness: 0.5, metalness: 0.2 });
      for (const m of [mRoofTopS, mLouvreS, mViaS, mViaUnderS, mRailS, mPlantS, mTealS, mGraniteS, mWallS, mSoffitS]) m.color.multiplyScalar(0.45);
      /* (the walkway's grey-blue box the brightest band along its side, as in its photographs; the pylon by the lit entrance) */
      mPanelS.color.multiplyScalar(0.65); mPylonS.color.multiplyScalar(0.75);
      /* (its cream a little brighter for the night than the rest: pale concrete catching the street's and the platform's light) */
      mCreamS.color.multiplyScalar(0.72);
      /* lit for the night: painted, unlit (never a light: v9.4) */
      const mPlatS = B({ map: wPic(wTiles(256, 256, 4, 4, [186, 184, 178], '#7a7872', 52511, 0.05, 30), 1.0, 1.0), color: 0x8e9092 });
      const mTactileS = B({ color: 0x9a8a34 });
      const mPsdS = M({ color: 0xa8c0d8, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
      const mPsdTopS = B({ color: 0x1e8a4e });
      const mTroughS = B({ color: 0x173a78 });
      const mStripS = B({ color: 0xf4f8ff });
      /* (R52: the lit glass panels drawn for Exit A's opening and for shops along its sides went: the photographs show the concourse
         dim through its opening, and no shop fronts on its sides) */
      const mDarkS = B({ color: 0x0c0e12 });
      /* (R52) the ribs' undersides and the shells' lit from the platform; the steps' yellow nosings; the pylon's teal square; the
         concourse seen through Exit A (its ceiling's lights, the trains' board, its columns, the fare gates: a picture, laid once) */
      const mRibInS = B({ map: wPic(wPaint('#e6e0d2', 52516, 60, 0.03), 2.0, 2.0), color: 0x8e8a80 });
      const mNoseS = B({ color: 0x6a5a1a });
      const mTealSqS = B({ color: 0x0c4a4c });
      const mConcInS = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(512, 192), r = rng(52517);
        const g = x.createLinearGradient(0, 0, 0, 192); g.addColorStop(0, '#2c3036'); g.addColorStop(0.6, '#20242a'); g.addColorStop(1, '#3a3e44'); x.fillStyle = g; x.fillRect(0, 0, 512, 192);
        x.fillStyle = '#5a6068'; x.fillRect(0, 0, 512, 10);
        for (let i = 0; i < 9; i++) { x.fillStyle = '#eef3f8'; x.fillRect(18 + i * 56, 16, 34, 4); }
        x.fillStyle = '#0d3b3c'; x.fillRect(96, 44, 320, 18); for (let i = 0; i < 12; i++) { x.fillStyle = r() < 0.5 ? '#79c9b8' : '#e0b060'; x.fillRect(104 + i * 26, 50, 14, 5); }
        for (const cx of [60, 250, 450]) { x.fillStyle = '#181b20'; x.fillRect(cx, 24, 18, 168); }
        for (let i = 0; i < 7; i++) { const gx = 70 + i * 58; x.fillStyle = '#464c54'; x.fillRect(gx, 132, 36, 40); x.fillStyle = r() < 0.8 ? '#36e07a' : '#ff4a3a'; x.fillRect(gx + 4, 128, 8, 4); }
        const f = x.createLinearGradient(0, 172, 0, 192); f.addColorStop(0, 'rgba(220,228,236,0)'); f.addColorStop(1, 'rgba(220,228,236,0.25)'); x.fillStyle = f; x.fillRect(0, 172, 512, 20);
        return c; })(), false)), color: 0xb0b4b8 });
      /* ---- THE CONCOURSE at the ground (c -11.5..11.5, a -E..E, y 0..4.75), its sides as the photographs from Lorong 25A's end
         show them (R52): a plain grey rendered wall, a band of grey louvres over it in framed panels, a pale band over them; then
         the platform's underside sloping out and up to the walkway's grey-blue box (y 6.4..7.75) */
      floor(mGraniteS, -E, -S.wall, E, S.wall, 0.9);
      /* a long face along a on one side (`sd` -1 south, 1 north) from the line (c0, y0) to (c1, y1), facing out from the station
         (and down where it slopes out, up where it runs in); a cap across a at `a` of a flat outline [c, y] facing +a (f 1) or -a */
      const sideQ = (mat, sd, a0, a1, c0, y0, c1, y1) => { const A = sd > 0 ? a0 : a1, Bq = sd > 0 ? a1 : a0;
        quad(mat, [A, y0, sd * c0], [Bq, y0, sd * c0], [Bq, y1, sd * c1], [A, y1, sd * c1]); };
      const capX = (mat, a, prof, sd, f) => { const pts = prof.map(([c, y]) => [a, y, sd * c]);
        const n = (pts[1][1] - pts[0][1]) * (pts[2][2] - pts[0][2]) - (pts[1][2] - pts[0][2]) * (pts[2][1] - pts[0][1]);
        planar(mat, n * f > 0 ? pts : pts.slice().reverse()); };
      const XA = { a0: -E + 20 * (2 * E / S.bays) + 0.4, a1: -E + 22 * (2 * E / S.bays) - 0.4 };      // Exit A's opening (south side)
      for (const sd of [-1, 1]) {
        const C = sd * S.wall;
        for (const [a0, a1] of sd < 0 ? [[-E, XA.a0 - 1.2], [XA.a1 + 1.2, E]] : [[-E, E]]) {
          vquadZ(mWallS, C, a0, a1, 0, 2.9, sd);
          vquadZ(mLouvreS, C, a0, a1, 2.9, 4.25, sd);
          for (let a = a0 + 0.04; a <= a1 - 0.04 + 1e-6; a += (a1 - a0 - 0.08) / Math.max(1, Math.round((a1 - a0) / 1.55))) boxW(mWallS, a, 3.575, C + sd * 0.03, 0.08, 1.35, 0.06, (sd > 0 ? 1 : 2) | 4 | 8);
        }
        boxW(mCreamS, 0, 4.5, C + sd * 0.1, 2 * E, 0.5, 0.2, 63 & ~32);                       // the pale band over them
        sideQ(mSoffitS, sd, -E, E, 11.6, 4.75, 12.3, 6.4);                                       // the platform's underside
      }
      for (const a of [-E, E]) { vquadX(mWallS, a, -S.wall, S.wall, 0, 2.9, a > 0 ? 1 : -1); vquadX(mLouvreS, a, -S.wall, S.wall, 2.9, 4.75, a > 0 ? 1 : -1); }
      /* the structure under the platform's level: the slab and its beams, from the band up to the trackbeds */
      boxW(mViaUnderS, 0, (S.conc + S.rail - 0.5) / 2, 0, 2 * E, S.rail - 0.5 - S.conc, 2 * S.wall, 1 | 2 | 4 | 8 | 32);
      /* ---- THE ROOF (R52, its photographs from the road's end and from above): 25 cream ribs, each the thick lip of one shell of
         the roof, rising from a chunky knee that hangs below the walkway, upright at first and arching over (its line a squarish
         arch: |cos| and |sin| to the power 0.77), bowed 2.5 m toward the east end at its crown, 1.3 m wide at its foot narrowing
         to 1.0 at its crown, 0.8 deep, drawn smooth along its length; between each pair a shell from its edge 3.5 m over the
         walkway up over the top (its top weathered white metal, its underside cream lit from the platform), a cream tube along
         each of its edges; the walkway's grey-blue box and its steel railing between the knees */
      const RIB = { p: 0.77, y0: 8.0, hy: 8.2, rc: 12.8, hd: 0.4 };
      const ribA = (i) => -E + i * (2 * E / S.bays);
      /* the rib's middle line at th (0 its south foot, PI its north): [its shift along a, y, c] */
      const ribLine = (th) => { const s = Math.abs(Math.sin(th)), c = Math.cos(th), k = Math.pow(s, RIB.p);
        return [-S.bow * k, RIB.y0 + RIB.hy * k, -RIB.rc * Math.sign(c) * Math.pow(Math.abs(c), RIB.p)]; };
      /* that line laid out by its length: N + 1 points evenly along it from th0 to th1, each with its tangent T, its outward normal N
         (in the arch's own plane, away from its middle) and its width's way W, and its length s from the first */
      function ribRun(th0, th1, N) {
        const D = 720, raw = [], len = [0];
        for (let j = 0; j <= D; j++) raw.push(ribLine(th0 + (th1 - th0) * j / D));
        for (let j = 1; j <= D; j++) len.push(len[j - 1] + Math.hypot(raw[j][0] - raw[j - 1][0], raw[j][1] - raw[j - 1][1], raw[j][2] - raw[j - 1][2]));
        const L = len[D], out = []; let j = 0;
        for (let k = 0; k <= N; k++) { const want = L * k / N; while (j < D - 1 && len[j + 1] < want) j++;
          const f = Math.min(1, (want - len[j]) / Math.max(1e-9, len[j + 1] - len[j])); out.push({ P: [0, 1, 2].map(q => raw[j][q] + (raw[j + 1][q] - raw[j][q]) * f), s: want }); }
        for (let k = 0; k <= N; k++) { const A = out[Math.max(0, k - 1)].P, Bq = out[Math.min(N, k + 1)].P, P = out[k].P;
          let tx = Bq[0] - A[0], ty = Bq[1] - A[1], tz = Bq[2] - A[2]; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
          let ny = -tz, nz = ty; if (ny * (P[1] - RIB.y0) + nz * P[2] < 0) { ny = -ny; nz = -nz; } const nl = Math.hypot(ny, nz) || 1; ny /= nl; nz /= nl;
          out[k].T = [tx, ty, tz]; out[k].N = [0, ny, nz]; out[k].W = [ny * tz - nz * ty, nz * tx, -ny * tx]; }
        return out;
      }
      /* a strip of surface between two long edges (each a function of a laid-out point), its normals shared along it, turned to face
         `want` (a function of the point); its UVs metres: u its width, v along it (`swap`: u along it, v across) */
      function runStrip(pts, edgeA, edgeB, want, swap = false) {
        const pos = [], uv = [], idx = [];
        pts.forEach((q) => { const a = edgeA(q), b = edgeB(q); pos.push(a[0], a[1], a[2], b[0], b[1], b[2]);
          const wd = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (swap) uv.push(q.s, 0, q.s, wd); else uv.push(0, q.s, wd, q.s); });
        for (let k = 0; k < pts.length - 1; k++) { const i0 = 2 * k; idx.push(i0, i0 + 1, i0 + 3, i0, i0 + 3, i0 + 2); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        g.setIndex(idx); g.computeVertexNormals();
        const nA = g.attributes.normal, w = want(pts[1]);
        if (nA.getX(2) * w[0] + nA.getY(2) * w[1] + nA.getZ(2) * w[2] < 0) { for (let t = 0; t < idx.length; t += 3) { const s = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = s; } g.setIndex(idx); g.computeVertexNormals(); }
        return g;
      }
      const add3 = (P, U, k, V, m) => [P[0] + U[0] * k + V[0] * m, P[1] + U[1] * k + V[1] * m, P[2] + U[2] * k + V[2] * m];
      const neg = (V) => [-V[0], -V[1], -V[2]];
      const RN = 44, ribPts = ribRun(0, Math.PI, RN);
      const hwAt = (q) => 0.65 - 0.15 * Math.max(0, Math.min(1, (q.P[1] - RIB.y0) / RIB.hy));
      const RIBG = {
        out: runStrip(ribPts, q => add3(q.P, q.N, RIB.hd, q.W, -hwAt(q)), q => add3(q.P, q.N, RIB.hd, q.W, hwAt(q)), q => q.N),
        inn: runStrip(ribPts, q => add3(q.P, q.N, -RIB.hd, q.W, -hwAt(q)), q => add3(q.P, q.N, -RIB.hd, q.W, hwAt(q)), q => neg(q.N)),
        sA: runStrip(ribPts, q => add3(q.P, q.N, -RIB.hd, q.W, hwAt(q)), q => add3(q.P, q.N, RIB.hd, q.W, hwAt(q)), q => q.W),
        sB: runStrip(ribPts, q => add3(q.P, q.N, -RIB.hd, q.W, -hwAt(q)), q => add3(q.P, q.N, RIB.hd, q.W, -hwAt(q)), q => neg(q.W)) };
      const KNEE = [[11.5, 4.75], [12.45, 4.75], [13.35, 5.65], [13.35, 8.35], [11.5, 8.35]];
      for (let i = 0; i <= S.bays; i++) {
        const ax = ribA(i);
        _rm.makeTranslation(ax, 0, 0);
        geo(mCreamS, RIBG.out.clone(), _rm); geo(mRibInS, RIBG.inn.clone(), _rm); geo(mCreamS, RIBG.sA.clone(), _rm); geo(mCreamS, RIBG.sB.clone(), _rm);
        /* its knees: a block hanging below the walkway on each side, its foot cut back toward the wall */
        for (const sd of [-1, 1]) {
          for (let e = 0; e < KNEE.length - 2; e++) sideQ(mCreamS, sd, ax - 0.8, ax + 0.8, KNEE[e][0], KNEE[e][1], KNEE[e + 1][0], KNEE[e + 1][1]);
          sideQ(mCreamS, sd, ax - 0.8, ax + 0.8, KNEE[3][0], KNEE[3][1], KNEE[4][0], KNEE[4][1]);
          capX(mCreamS, ax - 0.8, KNEE, sd, -1); capX(mCreamS, ax + 0.8, KNEE, sd, 1); }
      }
      for (const g of Object.values(RIBG)) g.dispose();
      /* the shells: on the ribs' middle line, its top 0.12 out from it, its underside on it, from its edge on one side to the other */
      const SY = 10.9, thS = Math.asin(Math.pow((SY - RIB.y0) / RIB.hy, 1 / RIB.p)), shPts = ribRun(thS, Math.PI - thS, 30);
      for (let i = 0; i < S.bays; i++) {
        const aL = ribA(i) + 0.6, aR = ribA(i + 1) - 0.6, X = [1, 0, 0];
        geo(mRoofTopS, runStrip(shPts, q => add3(q.P, q.N, 0.12, X, aL), q => add3(q.P, q.N, 0.12, X, aR), q => q.N, true), _rm.identity());
        geo(mRoofUnderS, runStrip(shPts, q => add3(q.P, q.N, 0.0, X, aL), q => add3(q.P, q.N, 0.0, X, aR), q => neg(q.N), true), _rm.identity());
        /* the tube along each edge, under its lip */
        for (const q of [shPts[0], shPts[shPts.length - 1]]) { const P = add3(q.P, q.N, 0.1, [0, -1, 0], 0.16);
          bar(mCreamS, [aL + P[0] - 0.05, P[1], P[2]], [aR + P[0] + 0.05, P[1], P[2]], 0.19, 10); }
        /* the walkway's box between the knees on each side: its grey-blue face, its top, its steel railing (three rails, posts) */
        for (const sd of [-1, 1]) {
          const bL = ribA(i) + 0.8, bR = ribA(i + 1) - 0.8;
          sideQ(mPanelS, sd, bL, bR, 12.3, 6.4, 12.3, 7.75);
          sideQ(mPanelS, sd, bL, bR, 12.3, 7.75, 11.85, 7.75);
          for (const y of [8.05, 8.45, 8.85]) bar(mSteelBr, [bL, y, sd * 12.1], [bR, y, sd * 12.1], 0.022, 6);
          const n = Math.max(2, Math.round((bR - bL) / 1.6)); for (let k = 0; k <= n; k++) { const a = bL + (bR - bL) * k / n; bar(mSteelBr, [a, 7.75, sd * 12.1], [a, 8.87, sd * 12.1], 0.026, 6); }
        }
      }
      /* ---- THE PLATFORM LEVEL: the island's top (lit), its edges' yellow line and studs, the screen doors, the trackbeds and their
         rails, the outer walkways with their grey-blue panels and rail, the plant rooms at each end */
      boxW(mPlatS, 0, S.plat, 0, 2 * E - 6, 0.0, 2 * S.isl, 16);
      boxW(mViaS, 0, S.plat - 0.55, 0, 2 * E - 6, 1.1, 2 * S.isl, 1 | 2 | 4 | 8);
      for (const sd of [-1, 1]) {
        const ce = sd * S.isl;
        boxW(mTactileS, 0, S.plat + 0.003, ce - sd * 0.45, 2 * E - 6, 0.0, 0.3, 16);
        /* the half-height screen doors: a post every 2 m, the glass between, the green band along their top */
        for (let a = -E + 4; a <= E - 4 + 1e-6; a += 2) boxW(mSteel, a, S.plat + 0.78, ce - sd * 0.14, 0.08, 1.56, 0.14, 63 & ~32);
        vquadZ(mPsdS, ce - sd * 0.14, -E + 4, E - 4, S.plat, S.plat + 1.5, sd);
        boxW(mPsdTopS, 0, S.plat + 1.56, ce - sd * 0.14, 2 * E - 8, 0.09, 0.18, 63);
        /* the trackbed and its rails, the outer walkway, its panels and rail */
        boxW(mViaS, 0, S.rail - 0.45, sd * (S.isl + S.bed) / 2, 2 * E, 0.3, S.bed - S.isl, 16);
        for (const o of [-0.7175, 0.7175]) boxW(mRailS, 0, S.rail - 0.15, sd * S.track + o, 2 * E, 0.3, 0.07, 1 | 2 | 16);
        boxW(mViaS, 0, S.plat - 0.4, sd * (S.bed + S.edge) / 2, 2 * E, 0.8, S.edge - S.bed, 16 | 32);
        /* (R52: the walkway's box, its face and its railing, are built between the knees above; here its inner face, the walkway's side) */
        sideQ(mPanelS, sd, -E, E, S.edge, S.plat + 0.35, S.edge, S.plat);
        /* the blue light troughs over the screen doors, their lit strips under them, and the station's boards hung below */
        boxW(mTroughS, 0, S.plat + 2.85, sd * (S.isl - 0.4), 2 * E - 10, 0.62, 0.86, 1 | 2 | 4 | 8 | 16);
        boxW(mStripS, 0, S.plat + 2.53, sd * (S.isl - 0.4), 2 * E - 12, 0.0, 0.3, 32);
        for (let a = -E + 16, n = 0; a < E - 10; a += 24, n++) {
          const zh = (n + (sd > 0 ? 1 : 0)) % 2 === 0, cell = zh ? SIGNCELL.platZh : SIGNCELL.platTa;
          boxW(mSteel, a, S.plat + 2.42, sd * (S.isl - 0.2), 1.62, 0.04, 0.05, 63);
          signZ(mSignStation, sd * (S.isl - 0.165), a - 0.8, a + 0.8, S.plat + 1.66, S.plat + 2.36, sd, cell);
          signZ(mSignStation, sd * (S.isl - 0.235), a - 0.8, a + 0.8, S.plat + 1.66, S.plat + 2.36, -sd, cell); }
      }
      /* the plant rooms in the arch at each end, light grey-blue, a rail along their tops */
      for (const sd of [-1, 1]) { const a = sd * (E - 1.6);
        boxW(mPlantS, a, S.plat + 2.6, 0, 3.2, 5.2, 2 * S.isl - 1.0, 63 & ~32);
        boxW(mSteelBr, a, S.plat + 5.75, 0, 3.2, 0.05, 2 * S.isl - 1.0, 1 | 2 | 16); }
      /* ---- EXIT A on the south side near the west end, as its photographs show it (R52): the opening under a deep cream canopy that
         runs along the face either side of it, its lit board hung under the canopy's front, six granite steps up to the concourse
         with their yellow nosings and three steel handrails, the concourse dim inside (its lights, its fare gates); the pylon with
         the name (light grey, its square for the network's mark left plain, teal: v9.3; its name on green), the bank's machine dark
         (no bank's name) */
      { const a0 = XA.a0, a1 = XA.a1, am = (a0 + a1) / 2, C = -S.wall, w = a1 - a0;
        /* the opening: its reveals, its ceiling, the concourse inside (a picture of it, 3.6 m in) */
        vquadZ(mConcInS, C + 3.6, a0 - 1.2, a1 + 1.2, 0.9, 4.25, -1, true);
        vquadX(mWallS, a0 - 1.2, C, C + 3.6, 0, 4.25, 1); vquadX(mWallS, a1 + 1.2, C, C + 3.6, 0, 4.25, -1);
        ceilQ(mSoffitS, a0 - 1.2, C, a1 + 1.2, C + 3.6, 4.25);
        /* the steps, each filled to the ground (its front, its sides, its tread), its yellow nosing */
        for (let s = 0; s < 6; s++) { const yt = (s + 1) * 0.15, cf = C - 2.88 + s * 0.48;
          boxW(mGraniteS, am, yt / 2, (cf + C) / 2, w, yt, C - cf, 2 | 4 | 8 | 16);
          boxW(mNoseS, am, yt + 0.003, cf + 0.035, w - 0.06, 0.006, 0.06, 16); }
        /* its handrails: a post at each end, a rail along the steps' slope */
        for (const ra of [a0 + 0.25, am, a1 - 0.25]) {
          bar(mSteelBr, [ra, 0, C - 3.05], [ra, 0.95, C - 3.05], 0.03, 8); bar(mSteelBr, [ra, 0.9, C + 0.2], [ra, 1.85, C + 0.2], 0.03, 8);
          bar(mSteelBr, [ra, 0.95, C - 3.05], [ra, 1.85, C + 0.2], 0.026, 8); }
        /* the canopy: a deep cream band along the face either side of the opening, out over the steps; its downlights; the board */
        boxW(mCreamS, am, 3.95, C - 1.25, w + 9.0, 1.1, 2.7, 63);
        for (let k = 0; k < 5; k++) boxW(mStripS, a0 + 0.6 + k * (w - 1.2) / 4, 3.395, C - 1.9, 0.16, 0.0, 0.16, 32);
        signZ(mSignStation, C - 2.62, am - 2.4, am + 2.4, 2.78, 3.38, -1, SIGNCELL.entrance);
        boxW(mDarkS, am, 3.08, C - 2.6, 4.9, 0.66, 0.03, 63);
        /* the pylon: its teal square near the top, its name strip lit, both faces */
        const pa = a0 - 2.2, pc = C - 3.4;
        boxW(mPylonS, pa, 2.1, pc, 1.1, 4.2, 0.34, 63 & ~32);
        for (const f of [-1, 1]) { vquadZ(mTealSqS, pc + f * 0.172, pa - 0.36, pa + 0.36, 3.15, 3.87, f);
          signZ(mSignStation, pc + f * 0.172, pa - 0.5, pa + 0.5, 2.0, 2.28, f, SIGNCELL.board(20)); }
        boxW(mDarkS, a1 + 1.4, 1.0, C - 0.4, 1.1, 2.0, 0.6, 63 & ~32); }
      flush(stnG);
      /* the platform's light on its floor, and on the tracks' beds either side */
      pool(0, S.plat + 0.012, 0, 2 * E - 8, 2 * S.isl - 0.4, 0xe4ecff, 0.3, { map: rectTex, look: 'mrt', parent: stnG });
      for (const sd of [-1, 1]) pool(0, S.rail - 0.28, sd * (S.isl + S.bed) / 2, 2 * E - 8, S.bed - S.isl, 0xc8d4e8, 0.16, { map: rectTex, look: 'mrt', parent: stnG });
      /* Exit A's light thrown down its steps and out onto the path */
      { const am = -E + 21 * (2 * E / S.bays); pool(am, 0.012, -S.wall - 3.0, 9, 5.5, 0xdce6f0, 0.22, { look: 'mrt', parent: stnG }); }
      /* ---- THE VIADUCTS: each track's single girder out of each end (on its piers every 25 m), drawing apart from the other;
         a parapet along each side, the rails on top */
      for (const k of [0, 1]) for (const sd of [-1, 1]) {
        const segs = 16, A0 = sd * E, A1 = sd * 200;
        for (let j = 0; j < segs; j++) {
          const aA = lp(A0, A1, j / segs), aB = lp(A0, A1, (j + 1) / segs), cA = trackC(k, aA), cB = trackC(k, aB), hw = 2.3, yT = S.rail - 0.45, yB = yT - 1.7;
          const P = (a, c, y) => [a, y, c];
          orientQ(mViaS, P(aA, cA - hw, yT), P(aB, cB - hw, yT), P(aB, cB + hw, yT), P(aA, cA + hw, yT), true);
          orientQ(mViaUnderS, P(aA, cA - hw * 0.8, yB), P(aB, cB - hw * 0.8, yB), P(aB, cB + hw * 0.8, yB), P(aA, cA + hw * 0.8, yB), false);
          for (const s of [-1, 1]) { quad(mViaS, P(aA, cA + s * hw, yT + 0.9), P(aB, cB + s * hw, yT + 0.9), P(aB, cB + s * hw * 0.8, yB), P(aA, cA + s * hw * 0.8, yB));
            quad(mViaS, P(aB, cB + s * hw, yT + 0.9), P(aA, cA + s * hw, yT + 0.9), P(aA, cA + s * hw * 0.8, yB), P(aB, cB + s * hw * 0.8, yB)); }
          for (const o of [-0.7175, 0.7175]) bar(mRailS, [aA, S.rail - 0.1, cA + o], [aB, S.rail - 0.1, cB + o], 0.05, 4);
          if (j % 2 === 1) { const ap = aB, cp = trackC(k, ap); boxW(mViaS, ap, (yB - 0.3) / 2, cp, 1.6, yB + 0.3, 1.8, 63 & ~32); boxW(mViaS, ap, yB - 0.35, cp, 1.8, 0.7, 4.2, 63 & ~16); }
        }
      }
      flush(stnG);
    }
    /* ---------------------------------------------- (R52) BEYOND THE STATION: the ground runs on under the far plane everywhere (a
       dark apron below the roads' own level, so nothing over it is ever hidden, and the view never looks through the world into
       the sky's lower half); grass on the station's north side (the map's open land and the school's fields); and the SCHOOL
       there, as the map has it (Geylang Methodist School's blocks: their outlines, their storeys), pale walls with a corridor
       along each floor, dark for the night but for a few of the corridors' lights */
    {
      floor(mFarGround, -200, -230, 200, 230, GY_ROAD - 0.05);
      groundPoly(mGrass, [stnW(-STN.end - 12, 11.0), stnW(STN.end + 12, 11.0), stnW(STN.end + 12, 125), stnW(-STN.end - 12, 125)], GY_KERB - 0.005);
      /* each block: [its middle x, z, its length, its depth, the way its length runs (its angle), its storeys] (OSM) */
      const SCHOOL = [[-100.5, 89.3, 76.1, 19.8, 0.242, 6], [-120.5, 18.8, 67.2, 23.3, 0.247, 4], [-103.8, 32.2, 26.8, 15.1, -2.897, 3],
        [-135.5, 86.1, 56.0, 9.4, -1.320, 2], [-146.8, 69.9, 37.1, 25.4, -2.893, 2], [-140.9, -42.3, 58.7, 26.7, 0.238, 4],
        [-105.2, -70.9, 37.0, 20.0, -2.926, 4], [-100.7, -33.5, 30.9, 38.2, -1.346, 4], [-82.3, -44.5, 11.0, 21.2, 1.838, 3]];
      const rr = rng(52440);
      for (const [cx, cz, w, d, ang, lv] of SCHOOL) {
        const H = lv * 3.6 + 1.1, ry = ang - Math.PI / 2, c = Math.cos(ry), sn = Math.sin(ry);
        box(mChurch, cx, GY_KERB + H / 2, cz, w, H, d, ry);
        const P = (lx, ly, lz) => [cx + lx * c + lz * sn, GY_KERB + ly, cz - lx * sn + lz * c];
        /* its long faces: the floors' picture laid on them (a corridor's parapet, the dark of the corridor behind it), and a few
           of the corridors' lights */
        for (const f of [-1, 1]) { const z0 = f * (d / 2 + 0.03), A = P(-f * w / 2, 0.4, z0), B2 = P(f * w / 2, 0.4, z0);
          quad(mSchoolFace, A, B2, [B2[0], GY_KERB + H - 0.7, B2[2]], [A[0], GY_KERB + H - 0.7, A[2]], 0, 0.4);
          for (let k = 1; k <= lv; k++) for (let x = -w / 2 + 2.0; x < w / 2 - 2.0; x += 6.5) if (rr() < 0.22) {
            const L0 = P(-f * (x - 0.3), k * 3.6 - 0.75, f * (d / 2 + 0.05)), L1 = P(-f * (x + 0.3), k * 3.6 - 0.75, f * (d / 2 + 0.05));
            quad(mSchoolLamp, L0, L1, [L1[0], L1[1] + 0.12, L1[2]], [L0[0], L0[1] + 0.12, L0[2]]); } }
      }
      flush(streetG);
    }

    /* ---------------------------------------------- (R54) THE CITY ALL ROUND (his R54, 7 Dec 2026: "When i say empty i mean the
       streets and environments itself, not the people. The environment is still not fully built up with many empty space. And
       not properly lit"). Every building of the map round the station (OpenStreetMap, ODbL: masters/v30.0/osm/, credited in the
       credits panel), each a block at its place, its storeys the map's (or its kind's), drawn as the night shows it: a housing
       block's corridors lit floor by floor and its void deck under its tubes, a share of its windows; a car park's decks lit;
       flats, shophouses and houses a share of their windows; the factories and offices mostly dark; the temples warm. One past
       150 m (the engine draws to 160 m from the lens) is PULLED IN along its line from the café and made smaller by the same
       share, so from the café it stands where it does and looks the size it does (masters/v30.0/osm/city.py, which laid the list
       below, leaving out what the chapter builds itself and what would stand in the station, its viaducts, the church, the
       school or Sims Avenue). Its faces are painted pictures in their real metres (a pulled block's windows smaller by its
       share), unlit (the night's own colours: v9.4, no lamp added), under the scene's fog */
    /* each of the city's materials with its own colour, [material, colour] (the looks multiply it) */
    const cityMats = [];
    const cityRing = new THREE.Group(); cityRing.name = 'the city to the horizon';
    {
      /*@@CITY (masters/v30.0/osm/city.py --paste lays the next line from the map: never edit it by hand) */
      const CITY = [[-2.8,-83.4,21.7,15.1,-1.57,12.0,"shop",1.0,7112],[12.7,-83.3,21.7,15.8,-1.571,12.0,"shop",1.0,4400],[-21.4,-82.8,22.6,22.5,-3.127,12.0,"shop",1.0,7182],[11.3,-120.1,54.2,27.8,1.955,33.9,"hdb",0.91,8209],[125.2,-49.3,29.1,22.2,-4.494,11.9,"temple",0.992,9341],[-26.4,-119.4,48.5,32.5,1.98,32.7,"hdb",0.88,7509],[136.1,-22.4,18.0,10.6,-1.385,11.5,"temple",0.955,67],[130.1,-46.1,22.4,10.4,-1.351,10.9,"shop",0.908,397],[116.1,-73.8,17.6,5.8,-2.887,10.8,"shop",0.9,7541],[101.3,-88.4,34.9,9.3,1.932,10.4,"shop",0.866,2661],[130.3,-47.3,25.4,4.5,1.79,10.4,"shop",0.864,5603],[138.4,-18.5,23.6,14.8,0.21,10.1,"shop",0.842,2260],[130.9,-46.8,24.6,4.7,1.782,10.1,"shop",0.84,7316],[131.5,-46.4,24.0,4.2,-1.36,9.8,"shop",0.816,153],[132.2,-46.7,8.9,8.8,1.835,9.3,"temple",0.771,4502],[141.0,11.8,20.8,14.3,-2.965,9.2,"shop",0.766,2762],[109.8,-86.2,21.7,11.7,0.193,9.1,"shop",0.755,4382],[139.1,31.9,9.4,5.4,1.81,8.7,"shop",0.724,5954],[133.7,-46.2,14.9,8.4,0.213,8.4,"shop",0.7,698],[142.5,8.4,16.7,8.6,1.795,8.3,"shop",0.694,9000],[140.4,27.9,13.2,3.5,1.792,5.4,"house",0.695,7681],[-38.1,140.4,15.1,3.8,-1.268,3.3,"ind",0.692,5203],[45.0,138.4,10.5,8.6,1.89,10.7,"ind",0.686,3763],[-41.1,139.8,14.9,3.6,-1.268,3.3,"ind",0.683,297],[140.8,26.7,13.0,3.4,-1.35,5.3,"house",0.681,2614],[-44.1,139.0,14.7,4.0,1.874,3.2,"ind",0.674,7553],[141.3,25.5,12.7,3.3,1.792,5.2,"house",0.667,4855],[141.7,24.3,12.5,3.3,-1.349,5.1,"house",0.654,2232],[143.4,4.7,18.4,9.4,-4.488,7.8,"shop",0.65,418],[-5.3,-140.4,16.1,10.5,-1.564,6.6,"flat",0.648,1578],[136.1,-42.4,13.1,10.6,-1.354,7.8,"shop",0.647,240],[-16.0,-139.7,20.2,8.6,1.584,16.1,"hdb",0.64,2926],[142.2,22.8,11.4,3.2,1.793,5.0,"house",0.642,2885],[142.6,21.4,10.5,3.2,1.792,4.9,"house",0.63,291],[-29.2,143.9,13.7,3.4,-1.268,3.0,"ind",0.627,3529],[-32.1,143.4,13.5,3.2,1.874,3.0,"ind",0.62,4263],[143.0,20.2,9.8,3.1,1.792,4.8,"house",0.619,8760],[144.0,-2.1,9.1,7.5,0.225,7.4,"temple",0.615,9134],[-35.0,142.8,13.4,3.6,1.874,2.9,"ind",0.614,6980],[143.4,18.6,8.4,3.0,1.792,4.7,"house",0.608,5819],[143.7,17.2,7.0,2.3,1.792,4.7,"house",0.599,6560],[-41.4,-123.9,36.4,19.8,-4.343,20.5,"hdb",0.552,6238],[136.7,-41.1,18.2,11.9,-2.925,7.0,"shop",0.586,6456],[144.0,16.0,6.0,2.8,1.793,4.6,"house",0.591,7077],[144.4,14.0,6.3,4.4,-2.511,4.5,"house",0.582,9593],[141.7,32.8,9.0,5.4,0.407,7.0,"shop",0.58,1472],[144.9,-0.3,12.2,7.5,-4.526,6.9,"temple",0.577,5666],[-45.2,139.7,19.1,10.6,-2.842,27.4,"ind",0.572,9375],[19.3,-141.0,7.6,5.6,-0.036,5.7,"flat",0.558,3568],[143.8,24.8,10.6,6.8,-1.134,6.6,"shop",0.552,8707],[145.4,-1.6,16.1,7.5,1.764,6.6,"shop",0.549,4861],[-58.8,136.3,13.9,6.0,-1.305,2.6,"temple",0.543,9333],[144.8,19.8,7.0,3.4,2.029,6.5,"shop",0.538,9814],[18.4,-141.7,6.7,6.5,-1.508,6.4,"shop",0.531,9585],[26.9,-139.4,17.0,7.5,1.619,6.3,"shop",0.526,1907],[117.0,90.5,6.7,5.9,1.845,6.3,"shop",0.522,5858],[131.0,-62.0,13.1,7.2,0.393,6.2,"shop",0.516,6639],[133.9,-55.8,13.1,6.6,0.393,6.2,"shop",0.517,4523],[136.8,-39.3,17.9,13.7,1.966,11.5,"office",0.506,8850],[17.5,-142.3,5.5,4.2,0.011,6.1,"shop",0.512,6458],[32.7,-139.7,13.4,5.8,-1.575,6.1,"shop",0.507,8056],[144.0,14.5,16.0,12.6,-1.172,6.0,"shop",0.499,8109],[113.6,-74.4,31.3,12.4,1.978,10.9,"office",0.476,573],[8.1,-142.3,17.1,8.2,-1.583,6.6,"flat",0.501,5837],[143.3,-21.9,13.3,12.8,0.382,6.0,"shop",0.502,8713],[-66.8,131.2,18.9,6.9,-2.897,16.6,"ind",0.495,3565],[-36.4,-129.7,28.3,16.5,-1.241,17.4,"hdb",0.468,3226],[146.3,-8.3,8.6,6.6,-2.941,6.0,"shop",0.496,9623],[-15.9,-127.8,45.3,5.9,-1.188,5.9,"flat",0.444,5715],[17.5,-142.7,6.1,5.4,1.584,5.9,"shop",0.493,8838],[46.8,142.2,14.3,6.8,2.021,18.2,"ind",0.49,6713],[143.5,29.2,14.2,10.2,0.375,5.8,"shop",0.482,1748],[-113.6,-90.2,7.9,4.3,0.237,2.3,"shop",0.483,5169],[97.9,-98.7,24.5,11.8,1.917,10.4,"office",0.456,7533],[143.2,9.2,19.7,8.8,-1.148,5.5,"shop",0.457,5893],[-44.6,138.3,18.7,16.7,-2.924,13.4,"ind",0.448,2852],[108.7,87.1,31.8,10.9,0.303,9.8,"office",0.429,760],[89.9,-114.1,9.8,7.5,0.315,5.5,"shop",0.455,8742],[134.0,-59.2,10.1,2.0,-2.767,5.4,"shop",0.45,9041],[133.1,-61.0,10.1,2.1,0.375,5.4,"shop",0.45,8135],[139.2,-46.5,10.9,2.2,-2.762,5.4,"shop",0.449,5039],[132.4,-62.7,10.1,1.5,-2.767,5.4,"shop",0.45,8321],[140.0,-44.3,10.9,2.5,-2.762,5.4,"shop",0.449,6731],[138.4,-48.7,10.9,2.5,0.379,5.4,"shop",0.449,8608],[137.5,-51.0,10.9,2.3,0.379,5.4,"shop",0.449,432],[130.8,-65.8,10.1,2.2,0.375,5.4,"shop",0.449,5205],[131.7,-64.1,10.1,1.6,-2.767,5.4,"shop",0.449,6186],[142.2,-37.2,10.8,3.2,0.379,5.4,"shop",0.447,3598],[141.4,-39.8,10.9,2.4,0.379,5.4,"shop",0.448,9601],[140.7,-42.0,10.9,2.2,-2.763,5.4,"shop",0.448,327],[128.9,-69.3,10.1,1.9,-2.767,5.4,"shop",0.447,8075],[129.8,-67.6,10.1,2.0,0.375,5.4,"shop",0.448,7002],[143.1,-34.2,10.8,3.1,-2.762,5.4,"shop",0.446,8268],[127.9,-71.2,10.0,2.4,0.375,5.4,"shop",0.446,314],[143.7,-31.6,10.8,2.3,0.379,5.3,"shop",0.445,5084],[126.8,-73.1,10.0,2.0,-2.767,5.3,"shop",0.445,8889],[125.8,-74.8,10.0,2.0,0.375,5.3,"shop",0.444,7701],[146.2,25.0,8.8,8.7,-1.18,5.3,"shop",0.444,1087],[85.8,-117.4,10.5,7.5,0.201,5.3,"shop",0.444,6970],[21.4,-143.3,9.9,5.5,-1.179,8.5,"shop",0.444,2776],[124.7,-76.6,10.0,2.4,0.375,5.3,"shop",0.443,1786],[123.5,-78.5,9.9,2.2,-2.767,5.3,"shop",0.442,4831],[122.3,-80.2,9.9,2.1,0.375,5.3,"shop",0.441,4372],[121.2,-81.8,9.9,2.0,-2.767,5.3,"shop",0.439,4015],[120.0,-83.6,9.8,2.4,0.375,5.3,"shop",0.438,7242],[26.5,-142.7,9.8,6.8,-1.179,5.2,"shop",0.435,8880],[81.0,-121.1,11.1,7.2,-2.941,5.2,"shop",0.432,7592],[-48.7,142.9,8.4,5.0,-2.915,2.1,"temple",0.431,5821],[145.9,-16.9,10.8,9.6,0.334,5.1,"shop",0.422,5704],[-37.8,144.3,14.8,5.8,-2.915,6.5,"ind",0.42,9417],[138.8,-49.4,9.0,2.2,-1.247,5.1,"shop",0.422,8760],[132.2,-62.2,13.0,3.0,-1.211,5.0,"shop",0.418,9447],[126.5,-74.7,7.2,2.7,0.229,5.0,"shop",0.418,2720],[0.5,-141.5,19.7,6.3,-1.171,4.9,"temple",0.406,2464],[139.0,-49.3,8.9,2.2,1.895,5.0,"shop",0.416,3930],[128.3,-71.8,3.2,3.0,1.797,5.0,"shop",0.416,1483],[125.2,-76.9,7.1,2.8,-2.913,5.0,"shop",0.416,1210],[132.5,-61.9,12.8,2.3,-1.199,4.9,"shop",0.412,1513],[-70.3,131.6,14.6,4.7,0.238,12.3,"ind",0.409,8334],[-33.0,-140.8,11.1,8.7,1.142,17.7,"hdb",0.411,270],[118.7,-86.3,9.7,5.4,0.264,5.0,"shop",0.413,7903],[123.6,-79.4,7.1,3.5,0.229,5.0,"shop",0.413,7163],[148.2,14.8,8.3,4.8,-1.283,4.9,"shop",0.411,3879],[132.8,-61.6,12.6,2.3,1.939,4.9,"shop",0.406,4647],[111.2,-95.7,10.1,7.2,-2.867,9.3,"office",0.408,4607],[-64.2,134.9,14.4,4.2,-2.902,6.3,"ind",0.401,6917],[7.7,-142.5,14.9,9.8,-1.167,4.8,"shop",0.398,4322],[96.9,-107.3,11.2,9.7,-2.9,4.8,"shop",0.398,7549],[106.3,-101.2,8.2,5.2,-1.304,4.8,"shop",0.401,3144],[13.6,-144.4,12.2,4.5,1.975,4.7,"shop",0.392,3633],[123.4,-75.3,15.5,6.4,-1.309,7.3,"flat",0.381,6194],[108.2,-99.6,7.9,5.3,1.838,4.7,"shop",0.39,8497],[109.0,89.4,26.0,15.4,1.904,8.3,"office",0.362,1327],[-62.5,138.5,9.4,5.1,0.232,6.0,"ind",0.385,6859],[101.1,-105.5,11.1,6.9,-2.881,4.5,"shop",0.378,4883],[-43.8,-117.7,49.7,10.5,-1.149,4.2,"flat",0.322,255],[112.2,-91.2,13.0,9.5,1.821,13.6,"hdb",0.365,8905],[-38.6,135.0,32.9,5.6,-2.691,13.7,"hdb",0.342,7096],[104.6,-104.0,7.4,2.6,1.968,4.4,"shop",0.368,1963],[105.6,-103.1,7.6,2.0,-1.148,4.4,"shop",0.364,3585],[-91.1,120.6,9.9,7.5,-1.375,20.9,"hdb",0.359,9142],[106.4,-102.4,7.4,2.5,-1.185,4.3,"shop",0.36,5931],[107.3,-101.6,7.4,2.1,-1.158,4.3,"shop",0.355,4822],[116.0,98.4,7.7,4.6,-2.809,4.1,"shop",0.342,8306],[-103.3,108.0,11.9,6.3,2.155,18.1,"hdb",0.329,6608],[-91.1,120.2,9.5,6.7,0.42,17.9,"hdb",0.325,1762],[-78.0,129.3,8.5,7.8,-1.123,17.7,"hdb",0.321,8259],[-29.0,146.7,16.1,4.4,-2.701,2.6,"office",0.314,1047],[75.5,-127.3,7.6,2.5,1.939,6.2,"flat",0.321,4964],[76.9,-126.5,7.5,1.9,-1.202,6.1,"flat",0.318,51],[114.2,101.3,6.5,2.0,1.917,2.5,"house",0.317,2966],[92.0,-112.6,10.2,9.3,-1.338,11.5,"hdb",0.31,2153],[78.1,-125.9,7.4,1.7,-1.201,6.1,"flat",0.315,7695],[115.4,99.9,6.4,2.0,1.917,2.5,"house",0.315,8917],[-71.4,133.5,9.0,7.6,-1.113,17.1,"hdb",0.311,3634],[116.5,98.6,6.4,2.0,1.917,2.4,"house",0.313,7030],[79.2,-125.3,7.3,1.9,1.94,6.0,"flat",0.313,6961],[-94.4,118.0,9.9,7.5,-2.721,17.0,"hdb",0.307,4961],[117.6,97.3,6.3,2.0,-1.225,2.4,"house",0.311,4803],[80.5,-124.5,7.3,2.4,1.934,5.9,"flat",0.31,1500],[81.8,-123.8,7.1,2.1,1.908,5.9,"flat",0.307,4011],[119.3,95.3,4.0,2.1,-1.226,2.4,"house",0.307,2111],[120.4,94.0,3.9,2.1,1.916,2.4,"house",0.305,5635],[-61.8,136.4,12.5,6.8,2.023,16.1,"hdb",0.291,7882],[117.4,96.6,7.7,4.6,0.353,3.5,"shop",0.29,6868],[118.4,87.1,16.5,7.3,-1.244,6.3,"office",0.278,9523],[-82.0,124.1,14.2,6.7,-0.982,15.4,"hdb",0.278,2249],[114.1,100.9,6.5,4.0,-2.829,5.3,"flat",0.278,1058],[-71.4,132.0,13.5,6.5,-0.999,14.9,"hdb",0.269,2012]];
      /*@@CITY*/
      /* a window's light as Singapore's homes are lit late at night: most a cool white tube, some warm, a few a television's blue */
      const litOf = (r) => { const k = r(); return k < 0.36 ? '#eef3ff' : k < 0.62 ? '#fff0d2' : k < 0.84 ? '#ffd79c' : k < 0.94 ? '#dde4f2' : '#a8b8ff'; };
      /* a soft round light (a lamp, a lantern) on a facade's picture */
      const blob = (x, cx, cy, rad, rgb, a) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, rad); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.35, `rgba(${rgb},${a * 0.4})`); g.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = g; x.fillRect(cx - rad, cy - rad, 2 * rad, 2 * rad); };
      const pic = (c, tw, th) => { const t = tex(done(THREE, c, true)); t.anisotropy = 4; return { t, tw, th }; };
      /* each picture a whole number of storeys high and of bays wide, so it repeats with no seam; tw, th its size in metres */
      const P = {
        /* A HOUSING BLOCK'S CORRIDOR SIDE (eight floors of 3 m, 48 m): the slab's edge, the corridor's ceiling lit by its lamp at
           each unit, the units' gates and kitchen windows behind it, the parapet lit from above */
        hdbC: (() => { const [c, x] = wCanvas(512, 256), r = rng(54101); x.fillStyle = '#3a3c44'; x.fillRect(0, 0, 512, 256);
          for (let f = 0; f < 8; f++) { const y0 = f * 32;
            x.fillStyle = '#58595f'; x.fillRect(0, y0, 512, 3);
            const g = x.createLinearGradient(0, y0 + 3, 0, y0 + 20); g.addColorStop(0, '#8c8e8a'); g.addColorStop(0.3, '#4c4e52'); g.addColorStop(1, '#2a2b30'); x.fillStyle = g; x.fillRect(0, y0 + 3, 512, 17);
            for (let u = 0; u < 8; u++) { const ux = u * 64; x.fillStyle = '#1a1b20'; x.fillRect(ux + 6, y0 + 7, 11, 13);
              x.fillStyle = r() < 0.52 ? litOf(r) : '#202329'; x.fillRect(ux + 40, y0 + 8, 18, 7); }
            for (let u = 0; u < 8; u++) { const lx = u * 64 + 30; blob(x, lx, y0 + 5, 15, '255,255,244', 0.8); x.fillStyle = '#ffffff'; x.fillRect(lx - 3, y0 + 3, 6, 2); }
            const p = x.createLinearGradient(0, y0 + 20, 0, y0 + 32); p.addColorStop(0, '#8e8a80'); p.addColorStop(1, '#5a5a5e'); x.fillStyle = p; x.fillRect(0, y0 + 20, 512, 12); }
          return pic(c, 48, 24); })(),
        /* ITS WINDOWS' SIDE: each unit a bedroom's window with its air-conditioner's ledge, the living room's, the service yard's */
        hdbW: (() => { const [c, x] = wCanvas(512, 256), r = rng(54102); x.fillStyle = '#44464e'; x.fillRect(0, 0, 512, 256);
          for (let f = 0; f < 8; f++) { const y0 = f * 32; x.fillStyle = '#50525a'; x.fillRect(0, y0, 512, 3);
            for (let u = 0; u < 8; u++) { const ux = u * 64, lit = r() < 0.48, col = lit ? litOf(r) : null;
              for (const [wx, ww] of [[6, 14], [24, 20], [48, 10]]) { const on = lit && (ww > 12 || r() < 0.5);
                x.fillStyle = on ? col : '#1c2028'; x.fillRect(ux + wx, y0 + 10, ww, 13); if (on) { x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(ux + wx, y0 + 10, ww, 2); } }
              x.fillStyle = '#5e6066'; x.fillRect(ux + 5, y0 + 24, 16, 2); } }
          return pic(c, 48, 24); })(),
        /* its gable end: a plain wall, a column of small windows */
        hdbE: (() => { const [c, x] = wCanvas(128, 256), r = rng(54103); x.fillStyle = '#3e4048'; x.fillRect(0, 0, 128, 256);
          for (let f = 0; f < 8; f++) { const y0 = f * 32; x.fillStyle = '#484a52'; x.fillRect(0, y0, 128, 2);
            for (const wx of [30, 90]) { x.fillStyle = r() < 0.25 ? litOf(r) : '#1c2028'; x.fillRect(wx, y0 + 12, 8, 9); } }
          return pic(c, 12, 24); })(),
        /* the void deck: the open ground floor under its tubes, seen through to its far side between its columns */
        void: (() => { const [c, x] = wCanvas(128, 32); const g = x.createLinearGradient(0, 0, 0, 32); g.addColorStop(0, '#e8ece4'); g.addColorStop(0.14, '#b2b6b0'); g.addColorStop(0.6, '#7a7c78'); g.addColorStop(1, '#5c5c58');
          x.fillStyle = g; x.fillRect(0, 0, 128, 32); for (const px of [0, 64]) { x.fillStyle = '#3a3a3e'; x.fillRect(px, 0, 8, 32); x.fillStyle = '#58585c'; x.fillRect(px + 8, 0, 2, 32); }
          x.fillStyle = '#ffffff'; for (const tx of [24, 88]) x.fillRect(tx, 1, 16, 2); return pic(c, 12, 3); })(),
        /* flats (six floors of 3 m): balconies' sliding doors and bedroom windows */
        flat: (() => { const [c, x] = wCanvas(256, 192), r = rng(54104); x.fillStyle = '#4a4a50'; x.fillRect(0, 0, 256, 192);
          for (let f = 0; f < 6; f++) { const y0 = f * 32; x.fillStyle = '#5a5a60'; x.fillRect(0, y0, 256, 3);
            for (let u = 0; u < 4; u++) { const ux = u * 64, lit = r() < 0.45, col = lit ? litOf(r) : null;
              x.fillStyle = lit ? col : '#1e222a'; x.fillRect(ux + 8, y0 + 8, 30, 16); x.fillStyle = lit && r() < 0.6 ? col : '#1e222a'; x.fillRect(ux + 46, y0 + 10, 12, 12);
              x.fillStyle = '#6a6a70'; x.fillRect(ux + 4, y0 + 22, 38, 4); } }
          return pic(c, 24, 18); })(),
        /* a shophouse's upper floors (two of 3.6 m, four bays of 4 m), each bay its own paint, two tall windows to each floor */
        shop: (() => { const [c, x] = wCanvas(192, 86), r = rng(54105);
          for (let b = 0; b < 4; b++) { x.fillStyle = `hsl(${(r() * 360) | 0},${(16 + r() * 22) | 0}%,${(24 + r() * 10) | 0}%)`; x.fillRect(b * 48, 0, 48, 86);
            for (let f = 0; f < 2; f++) { const y0 = f * 43; x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(b * 48, y0, 48, 3);
              for (const wx of [8, 28]) { x.fillStyle = r() < 0.42 ? litOf(r) : '#1e2026'; x.fillRect(b * 48 + wx, y0 + 10, 12, 24); x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(b * 48 + wx + 5, y0 + 10, 2, 24); } } }
          return pic(c, 16, 7.2); })(),
        /* its ground floor: the five-foot way's columns, the shops' boards (a colour, no words), most shutters down, a few open */
        shopG: (() => { const [c, x] = wCanvas(192, 43), r = rng(54106); x.fillStyle = '#2a2a2e'; x.fillRect(0, 0, 192, 43);
          for (let b = 0; b < 4; b++) { const bx = b * 48, open = r() < 0.32;
            x.fillStyle = `hsl(${(r() * 360) | 0},${(40 + r() * 40) | 0}%,${open ? 44 : 22}%)`; x.fillRect(bx + 3, 2, 42, 8);
            if (open) { const g = x.createLinearGradient(0, 10, 0, 43); g.addColorStop(0, '#f4f6f0'); g.addColorStop(1, '#aaaca6'); x.fillStyle = g; x.fillRect(bx + 5, 12, 38, 31); }
            else { x.fillStyle = '#4a4c50'; x.fillRect(bx + 5, 12, 38, 31); x.fillStyle = 'rgba(0,0,0,0.25)'; for (let k = 14; k < 43; k += 3) x.fillRect(bx + 5, k, 38, 1); }
            x.fillStyle = '#3a3a3e'; x.fillRect(bx, 10, 4, 33); x.fillStyle = 'rgba(255,250,235,0.95)'; x.fillRect(bx + 20, 10, 8, 2); }
          return pic(c, 16, 3.6); })(),
        /* an office (four floors of 3.6 m): its glass mostly dark, a few lights left on */
        office: (() => { const [c, x] = wCanvas(256, 154), r = rng(54107); x.fillStyle = '#262a32'; x.fillRect(0, 0, 256, 154);
          for (let f = 0; f < 4; f++) { const y0 = Math.round(f * 38.4); x.fillStyle = '#3c4048'; x.fillRect(0, y0, 256, 5);
            for (let k = 0; k < 16; k++) { x.fillStyle = r() < 0.12 ? (r() < 0.7 ? '#e6eefc' : '#fff0d0') : (r() < 0.5 ? '#1a1f28' : '#20262f'); x.fillRect(k * 16 + 1, y0 + 6, 14, 30); } }
          return pic(c, 24, 14.4); })(),
        /* a factory (four floors of 3.6 m): concrete, a strip of windows to each floor, nearly all dark, its security lamps */
        ind: (() => { const [c, x] = wCanvas(256, 154), r = rng(54108); x.fillStyle = '#3c3c40'; x.fillRect(0, 0, 256, 154); wSpots(x, 256, 154, r, 20, 0.05, 6, 20);
          for (let f = 0; f < 4; f++) { const y0 = Math.round(f * 38.4); x.fillStyle = '#48484c'; x.fillRect(0, y0, 256, 4); x.fillStyle = '#1c1e22'; x.fillRect(0, y0 + 14, 256, 10);
            for (let k = 0; k < 8; k++) if (r() < 0.1) { x.fillStyle = '#eef2f8'; x.fillRect(k * 32 + 4, y0 + 14, 24, 10); } }
          for (const lx of [64, 192]) blob(x, lx, 128, 13, '255,248,230', 0.9);
          return pic(c, 24, 14.4); })(),
        /* a temple: warm walls lit from below, its door open and lit, red lanterns, its eave's lights */
        temple: (() => { const [c, x] = wCanvas(128, 77); const g = x.createLinearGradient(0, 0, 0, 77); g.addColorStop(0, '#5e3e2c'); g.addColorStop(1, '#8a5a34'); x.fillStyle = g; x.fillRect(0, 0, 128, 77);
          x.fillStyle = '#ffcf88'; x.fillRect(48, 40, 32, 37); for (const lx of [20, 108]) blob(x, lx, 34, 9, '255,70,36', 1); x.fillStyle = '#ffc070'; x.fillRect(0, 0, 128, 2);
          return pic(c, 12, 7.2); })(),
        /* a multi-storey car park (decks of 3 m): each open deck lit by its tubes, a car's flank here and there, its parapet */
        park: (() => { const [c, x] = wCanvas(256, 128), r = rng(54109); x.fillStyle = '#505256'; x.fillRect(0, 0, 256, 128);
          for (let f = 0; f < 4; f++) { const y0 = f * 32; const g = x.createLinearGradient(0, y0, 0, y0 + 20); g.addColorStop(0, '#dcdfd8'); g.addColorStop(0.3, '#8c8e8a'); g.addColorStop(1, '#5a5c5a');
            x.fillStyle = g; x.fillRect(0, y0, 256, 20); x.fillStyle = '#ffffff'; for (let k = 0; k < 8; k++) x.fillRect(k * 32 + 8, y0 + 1, 16, 2);
            for (let k = 0; k < 6; k++) if (r() < 0.6) { const v = 30 + r() * 60; x.fillStyle = `rgb(${v | 0},${v | 0},${(v + 6) | 0})`; x.fillRect((r() * 230) | 0, y0 + 13, 22, 7); }
            x.fillStyle = '#6a6c6e'; x.fillRect(0, y0 + 20, 256, 12); x.fillStyle = '#3a3c40'; for (let k = 0; k < 4; k++) x.fillRect(k * 64, y0, 4, 32); }
          return pic(c, 24, 12); })(),
        /* a house (two floors of 3 m) */
        house: (() => { const [c, x] = wCanvas(128, 64), r = rng(54110); x.fillStyle = '#58544e'; x.fillRect(0, 0, 128, 64);
          for (let f = 0; f < 2; f++) for (const wx of [14, 54, 94]) { x.fillStyle = r() < 0.5 ? litOf(r) : '#1e2026'; x.fillRect(wx, f * 32 + 9, 20, 14); }
          return pic(c, 12, 6); })()
      };
      const mat = {};
      for (const k of Object.keys(P)) { mat[k] = B({ map: P[k].t }); cityMats.push([mat[k], mat[k].color.clone()]); }
      const mRoof = B({ color: 0x1e1f24 }), mTop = B({ color: 0x2a2b30 }); cityMats.push([mRoof, mRoof.color.clone()], [mTop, mTop.color.clone()]);
      /* the faces each kind wears: its two long sides (the first toward the café), its ends, its ground floor's band and height */
      const KIND = { hdb: ['hdbC', 'hdbW', 'hdbE', 'void', 3.0], flat: ['flat', 'flat', 'flat', null, 0], shop: ['shop', 'shop', 'shop', 'shopG', 3.6],
                     office: ['office', 'office', 'office', null, 0], ind: ['ind', 'ind', 'ind', null, 0], temple: ['temple', 'temple', 'temple', null, 0],
                     park: ['park', 'park', 'park', null, 0], house: ['house', 'house', 'house', null, 0], school: ['office', 'office', 'office', null, 0] };
      /* a quad with its picture's coordinates given (a, b, c, d anticlockwise from its front's bottom left) */
      const quadT = (m, a, b, c2, d2, u0, v0, u1, v1) => { const Bt = batchOf(m), U = [[u0, v0], [u1, v0], [u1, v1], [u0, v0], [u1, v1], [u0, v1]], Q = [a, b, c2, a, c2, d2];
        for (let i = 0; i < 6; i++) { Bt.p.push(Q[i][0], Q[i][1], Q[i][2]); Bt.n.push(0, 1, 0); Bt.u.push(U[i][0], U[i][1]); } };
      const y0 = GY_ROAD - 0.12;
      for (const [cx, cz, w, d, ry, h, kind, s, seed] of CITY) {
        /* (s: the share it was made smaller by, 1 where it stands where it is; its pictures laid in its real metres) */
        const K = KIND[kind] || KIND.shop, c = Math.cos(ry), sn = Math.sin(ry), r = rng(seed + 54000);
        const Pt = (lu, lv, y) => [cx + lu * c + lv * sn, y, cz - lu * sn + lv * c];
        /* its front (+v) the corridor's side when it faces the café */
        const front = (sn * (0 - cx) + c * (3 - cz)) > 0;
        const faces = [[-w / 2, d / 2, w / 2, d / 2, w, front ? K[0] : K[1]], [w / 2, -d / 2, -w / 2, -d / 2, w, front ? K[1] : K[0]],
                       [w / 2, d / 2, w / 2, -d / 2, d, K[2]], [-w / 2, -d / 2, -w / 2, d / 2, d, K[2]]];
        const gb = K[3] && h > (K[4] + 1.5) * s ? K[4] * s : 0, top = y0 + h;
        for (const [au, av, bu, bv, len, key] of faces) {
          const T = P[key], ou = r() * 8, ov = (((r() * 8) | 0) * 3) / T.th;
          if (gb) { const G = P[K[3]]; quadT(mat[K[3]], Pt(au, av, y0), Pt(bu, bv, y0), Pt(bu, bv, y0 + gb), Pt(au, av, y0 + gb), ou, 0, ou + len / s / G.tw, 1); }
          quadT(mat[key], Pt(au, av, y0 + gb), Pt(bu, bv, y0 + gb), Pt(bu, bv, top), Pt(au, av, top), ou, ov, ou + len / s / T.tw, ov + (h - gb) / s / T.th);
        }
        orientQ(mRoof, Pt(-w / 2, -d / 2, top), Pt(w / 2, -d / 2, top), Pt(w / 2, d / 2, top), Pt(-w / 2, d / 2, top), true);
        /* a housing block's roof: its lift's motor room and its water tank */
        if (kind === 'hdb' && w > 8 * s) { const hh = 3.2 * s; box(mTop, cx, top + hh / 2, cz, Math.min(w * 0.14, 7 * s), hh, d * 0.55, ry); }
      }
      flush(streetG);

      /* THE CITY TO THE HORIZON, all round past the map's: a painted band of far housing estates and towers with their corridors'
         and windows' lights, cut out against the sky; a few slim towers to the south-west (the city's) and the north-east, a red
         light on each top. Always 157 m from the lens (the world's tick moves it with the lens, as the engine moves the sky), so it
         stands behind everything drawn and hides where the far plane cuts the ground and the blocks beyond it; under no fog, the
         distance's haze painted in (the farthest rows the palest). Its picture once round (4096 x 256: 30 m of height, from 3 m
         under the ground; a column of it a bearing from the café's door, clockwise toward the south) */
      const RING = { r: 157, h: 30, below: 3 };
      const ringPic = (() => { const W = 4096, H = 256, [c, x] = wCanvas(W, H), r = rng(54120), pxm = H / RING.h, base = H - (RING.below + 0.8) * pxm;
        x.clearRect(0, 0, W, H);
        /* a block drawn whole even where it runs over the picture's end (it wraps round) */
        const rect = (x0, y0, w, h) => { x.fillRect(x0, y0, w, h); if (x0 + w > W) x.fillRect(x0 - W, y0, w, h); if (x0 < 0) x.fillRect(x0 + W, y0, w, h); };
        const lights = (x0, top, w, rowH, colW, share, rgb, a, corridor) => {
          for (let yy = top + 3; yy < base - 2; yy += rowH) {
            if (corridor) { x.fillStyle = `rgba(${rgb},${a * 0.35})`; rect(x0 + 1, yy, w - 2, 1); }
            for (let xx = x0 + 2; xx < x0 + w - 2; xx += colW) if (r() < share) { x.fillStyle = `rgba(${rgb},${a})`; rect(xx, yy, corridor ? 1 : 2, corridor ? 1 : 2); } } };
        /* the far rows (palest), then the nearer estates (darker, their lights brighter) */
        const bearing = (deg) => deg / 360 * W;
        for (let xx = 0; xx < W;) { const w = 18 + r() * 56, hgt = (4 + r() * 9) * pxm, top = base - hgt;
          x.fillStyle = '#322c3c'; rect(xx, top, w, base - top + 2); lights(xx, top, w, 3, 4, 0.32, '255,226,184', 0.5, r() < 0.5); xx += w + (r() < 0.3 ? r() * 24 : 0); }
        const estates = [[8, 30], [52, 26], [96, 34], [150, 40], [205, 30], [250, 22], [292, 36], [330, 24]];
        for (const [b0, span] of estates) { let xx = bearing(b0); const x1 = bearing(b0 + span);
          while (xx < x1) { const slab = r() < 0.55, w = slab ? 50 + r() * 90 : 22 + r() * 26, hgt = (slab ? 7 + r() * 6 : 10 + r() * 7) * pxm, top = base - hgt;
            x.fillStyle = '#242230'; rect(xx, top, w, base - top + 2);
            lights(xx, top, w, slab ? 6 : 5, slab ? 4 : 3, slab ? 0.62 : 0.4, '255,246,226', 0.78, slab);
            xx += w + 6 + r() * 40; } }
        /* the slim towers: the city's to the south-west, a few to the north-east; a red light on each */
        for (const [bd, n] of [[44, 7], [226, 4]]) for (let i = 0; i < n; i++) { const xx = bearing(bd + (r() - 0.5) * 16), w = 12 + r() * 16, hgt = (13 + r() * 9) * pxm, top = base - hgt;
          x.fillStyle = '#1e1e2a'; rect(xx, top, w, base - top + 2); lights(xx, top, w, 4, 3, 0.3, '226,236,255', 0.7, false);
          x.fillStyle = 'rgba(255,40,30,0.95)'; rect(xx + w / 2 - 1, top - 2, 3, 3); }
        /* the ground under them all: the nearer roofs and trees, dark */
        for (let xx = 0; xx < W; xx += 6) { const h2 = (0.6 + r() * 1.6) * pxm; x.fillStyle = '#16151c'; rect(xx, base - h2, 6, H - base + h2); }
        const t = tex(done(THREE, c, false)); t.anisotropy = 4; return t; })();
      const mRing = B({ map: ringPic, side: THREE.BackSide, alphaTest: 0.5, fog: false });
      cityMats.push([mRing, mRing.color.clone()]);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(RING.r, RING.r, RING.h, 160, 1, true), mRing);
      owned.push(ring.geometry); ring.position.y = GY_KERB - RING.below + RING.h / 2; ring.name = 'the city to the horizon';
      cityRing.add(ring); streetG.add(cityRing);
      /* THE NIGHT'S LOW CLOUD over the city, lit from under by it (a Singapore night's sky is seldom clear): soft warm-grey patches
         high round the sky, on the same ring (they go with the lens), above every roof the lens sees; gone at first light */
      const cloudPic = (() => { const [c, x] = wCanvas(256, 128), r = rng(54140); x.clearRect(0, 0, 256, 128);
        for (let i = 0; i < 14; i++) { const bx = 256 * (0.15 + r() * 0.7), by = 128 * (0.35 + r() * 0.3), br = 16 + r() * 34;
          const g = x.createRadialGradient(bx, by, 0, bx, by, br); g.addColorStop(0, 'rgba(255,255,255,0.3)'); g.addColorStop(0.7, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          x.fillStyle = g; x.fillRect(0, 0, 256, 128); }
        return tex(done(THREE, c, false)); })();
      for (let i = 0; i < 11; i++) { const rr = rng(54150 + i), az = i / 11 * Math.PI * 2 + rr() * 0.4, el = (17 + rr() * 22) * Math.PI / 180, R = 135, w = 70 + rr() * 60;
        const m = new THREE.SpriteMaterial({ map: cloudPic, color: 0x7e6c76, transparent: true, opacity: 1, depthWrite: false, fog: false }); mats.push(m);
        const sp = new THREE.Sprite(m); sp.position.set(Math.sin(az) * Math.cos(el) * R, GY_KERB + 1.6 + Math.sin(el) * R, Math.cos(az) * Math.cos(el) * R);
        sp.scale.set(w, w * (0.3 + rr() * 0.12), 1); cityRing.add(sp); pools.push({ q: sp, m, o0: 1, look: 'clouds' }); }
    }

    /* THE BICYCLE PARK along the station's south side at the Lorong 25A end (the photograph from the road's end: two-tier racks
       under a teal roof, bollards banded yellow), and a few bicycles in it (the game's bicycle, declared) */
    {
      const S = STN, a0 = -46, a1 = -20, c = -S.wall - 1.6;
      for (let a = a0; a <= a1; a += 3.25) bar(mPipe, [a, 0, c - 1.1], [a, 2.6, c - 1.1], 0.04, 8);
      /* (R52: its roof drawn from below as the road sees it, a low ridge over the racks, its teal edge along the front) */
      const mTealRoof = M({ map: wPic(wShutter([70, 150, 140], 52520), 0.4, 1.4), roughness: 0.5, metalness: 0.2, color: 0x8a8a8a, side: THREE.DoubleSide });
      const RF = [[c - 1.55, 2.5], [c - 0.2, 2.82], [c + 1.35, 2.7]];
      for (let k = 0; k < 2; k++) quad(mTealRoof, [a0, RF[k][1], RF[k][0]], [a1, RF[k][1], RF[k][0]], [a1, RF[k + 1][1], RF[k + 1][0]], [a0, RF[k + 1][1], RF[k + 1][0]]);
      boxW(M({ color: 0x2c6e66, roughness: 0.5 }), (a0 + a1) / 2, 2.42, c - 1.57, a1 - a0, 0.2, 0.04, 2 | 16 | 32);
      for (let a = a0 + 0.6; a < a1; a += 0.62) { bar(mSteelBr, [a, 0.05, c - 0.6], [a, 0.05, c + 0.9], 0.02, 4); bar(mSteelBr, [a, 1.05, c - 0.4], [a, 1.05, c + 0.9], 0.02, 4); }
      const mBollardY = M({ map: wPic((() => { const [cv, x] = wCanvas(32, 128); x.fillStyle = '#c8a020'; x.fillRect(0, 0, 32, 128); x.fillStyle = '#161616'; for (const y of [8, 44, 80]) x.fillRect(0, y, 32, 16); return cv; })(), 0.44, 0.9), roughness: 0.5 });
      mBollardY.color.multiplyScalar(0.6);
      for (let a = a0; a <= a1; a += 2.6) { post(mBollardY, a, c - 1.7, 0.07, 0, 0.85, 10); }
      flush(stnG);
      for (const [a, cc, ry] of [[-41.2, c + 0.2, Math.PI / 2], [-37.5, c + 0.25, Math.PI / 2], [-29.9, c + 0.2, -Math.PI / 2]]) stand('w4bicycle', a, 0, cc, ry, { parent: stnG,
        done: (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.multiplyScalar(0.5); }) });
    }

    /* THE TRAINS: two, one on each track, six cars each (a cab car at each end, four between), in the station's own frame (R52:
       its x along the station, a), each car laid every frame where its track runs at its own place along it (the tracks draw
       apart past each end, trackC), turned along it; the train going +a (west) keeps to the south track, the café's, as trains
       keep left here; the other turned half round. Each car its own model (stand():
       nothing drawn if its file never lands), its windows lit (a pane of light laid on each of its windows, both sides, at its
       side's own width there, measured once a model), its cab's two lamps (white at the front, red at the back), its paint
       lit a little by the station's light while it is under the roof. THE TIMETABLE (trainsAt, a pure function of its clock):
       a train every 150 s each way, offset by 75 s: in at 19 m/s, braking at 1 m/s/s to its stop in the station, 24 s there,
       out again the same way; drawn only within 240 m of the station */
    const TT = { period: 150, dwell: 24, vmax: 19, acc: 1.0, hide: 240 };
    const TRAINS = [{ track: 0, d: 1, stopAt: 26 }, { track: 1, d: -1, stopAt: 101 }];
    const CARS = ['mrtlead', 'mrtmid', 'mrtmid', 'mrtmid', 'mrtmid', 'mrtlead'];
    const CARLEN = { mrtlead: 15.058, mrtmid: 13.991 };          // (masters/v30.0/props/prop.sh's contract for each, measured at prep)
    /* each window's pane (its x a share of the car's length from its middle, its height a share of the car's), read from the
       model's own photographs (masters/v30.0/props: shootmodel, front and back at 1100 px): the cab car's cab at -x */
    const PANES = {
      mrtlead: { y: [0.476, 0.724], x: [[-0.436, -0.395], [-0.342, -0.319], [-0.305, -0.281], [-0.238, -0.155], [-0.116, -0.091], [-0.078, -0.054],
                                       [-0.014, 0.054], [0.097, 0.122], [0.135, 0.159], [0.200, 0.275], [0.316, 0.340], [0.353, 0.376], [0.412, 0.450]] },
      mrtmid: { y: [0.483, 0.739], x: [[-0.456, -0.405], [-0.370, -0.347], [-0.331, -0.306], [-0.273, -0.181], [-0.145, -0.123], [-0.108, -0.078],
                                      [-0.047, 0.049], [0.082, 0.102], [0.119, 0.143], [0.181, 0.268], [0.308, 0.331], [0.345, 0.370], [0.403, 0.444]] } };
    const mTrainWin = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(32, 64); const g = x.createLinearGradient(0, 0, 0, 64);
      g.addColorStop(0, '#ffffff'); g.addColorStop(0.18, '#f4f8fc'); g.addColorStop(0.55, '#dce4ec'); g.addColorStop(1, '#c4ccd6'); x.fillStyle = g; x.fillRect(0, 0, 32, 64);
      x.fillStyle = 'rgba(70,78,88,0.35)'; x.fillRect(9, 10, 2, 54); x.fillRect(22, 10, 2, 54); return c; })(), false)), color: 0xe2eaf2 });
    const mHeadLamp = new THREE.SpriteMaterial({ map: glowTex, color: 0xf4f8ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const mTailLamp = new THREE.SpriteMaterial({ map: glowTex, color: 0xff3020, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    mats.push(mHeadLamp, mTailLamp);
    const paneGeo = {}, carHalf = {}, carMats = [];
    function carDress(m, key, end, Tn) {
      const L = CARLEN[key], H = 3.9, P = PANES[key];
      m.updateMatrixWorld(true);
      /* (its side's half-width at the windows' height, between its ends: measured once a model, from its own vertices) */
      if (carHalf[key] == null) {
        const inv = new THREE.Matrix4().copy(m.matrixWorld).invert(), M4 = new THREE.Matrix4(), v = new THREE.Vector3(); let hw = 0;
        m.traverse(q => { if (!q.isMesh) return; const pa = q.geometry.attributes.position; M4.multiplyMatrices(inv, q.matrixWorld);
          for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(M4);
            if (v.y > P.y[0] * H && v.y < P.y[1] * H && Math.abs(v.x) < 0.42 * L) hw = Math.max(hw, Math.abs(v.z)); } });
        carHalf[key] = hw > 0.5 ? hw : 1.1;
      }
      if (!paneGeo[key]) {
        const hw = carHalf[key] + 0.03, pos = [], uv = [], y0 = P.y[0] * H, y1 = P.y[1] * H;
        for (const [a, b] of P.x) { const x0 = a * L, x1 = b * L;
          pos.push(x0, y0, hw, x1, y0, hw, x1, y1, hw, x0, y0, hw, x1, y1, hw, x0, y1, hw); uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
          pos.push(x1, y0, -hw, x0, y0, -hw, x0, y1, -hw, x1, y0, -hw, x0, y1, -hw, x1, y1, -hw); uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        g.computeBoundingSphere(); paneGeo[key] = g; owned.push(g);
      }
      const panes = new THREE.Mesh(paneGeo[key], mTrainWin); panes.name = 'lit windows'; m.add(panes);
      if (end) for (const s of [-1, 1]) { const sp = new THREE.Sprite(end === 'head' ? mHeadLamp : mTailLamp);
        sp.position.set(-L / 2 - 0.06, 0.95, s * 0.62); sp.scale.set(end === 'head' ? 0.9 : 0.55, end === 'head' ? 0.9 : 0.55, 1); m.add(sp); }
      m.traverse(q => { if (!q.isMesh || q === panes) return;
        for (const mt of [].concat(q.material)) if (mt && mt.map && mt.emissive) { mt.emissiveMap = mt.map; mt.emissive.setScalar(0.06); mt.needsUpdate = true; carMats.push({ mt, Tn, g: m.parent }); } });
    }
    for (const Tn of TRAINS) {
      const tg = new THREE.Group(); tg.name = 'a train'; tg.visible = false; stnG.add(tg); Tn.g = tg; Tn.cars = [];
      let at = CARS.reduce((a, k) => a + CARLEN[k], 0) / 2;
      CARS.forEach((key, i) => { const L = CARLEN[key], off = at - L / 2; at -= L;
        const end = i === 0 ? 'head' : i === CARS.length - 1 ? 'tail' : null;
        const cg = new THREE.Group(); cg.name = 'a car'; tg.add(cg); Tn.cars.push({ g: cg, off });
        stand(WK[key], 0, 0, 0, key === 'mrtlead' && i === 0 ? Math.PI : 0, { parent: cg, done: (m) => carDress(m, key, end, Tn) }); });
    }
    function trainRun(tau) { const T1 = TT.vmax / TT.acc; return tau <= T1 ? 0.5 * TT.acc * tau * tau : 0.5 * TT.acc * T1 * T1 + TT.vmax * (tau - T1); }
    /* where a train's middle is at time t (null: out of the world) */
    function trainX(Tn, t) {
      const u = ((t - Tn.stopAt) % TT.period + TT.period) % TT.period;
      if (u <= TT.dwell) return MRT.xs;
      const away = trainRun(u - TT.dwell), near = trainRun(TT.period - u);
      if (away < TT.hide) return MRT.xs + Tn.d * away;
      if (near < TT.hide) return MRT.xs - Tn.d * near;
      return null;
    }
    /* THE TRAINS AT TIME t (null: none drawn): each one placed, its paint lit while it is under the station's roof */
    let trainT = null; const _mrtV = new THREE.Vector3();
    function trainsAt(t) {
      trainT = Number.isFinite(t) ? t : null;
      for (const Tn of TRAINS) { const mid = trainT == null ? null : trainX(Tn, trainT);
        Tn.g.visible = mid != null; if (mid == null) continue;
        for (const C of Tn.cars) { const a = mid + Tn.d * C.off; C.g.position.set(a, STN.rail, trackC(Tn.track, a)); C.g.rotation.y = (Tn.d > 0 ? 0 : Math.PI) - Math.atan(trackSlope(Tn.track, a)); } }
      for (const C of carMats) { if (!C.Tn.g.visible) continue; C.g.getWorldPosition(_mrtV);
        /* (0.06 out on the viaduct to 0.2 under the roof: photographed, 0.32 drew the body as bright as its lit windows) */
        const ca = stnL(_mrtV.x, _mrtV.z)[0], inside = Math.min(ca - (MRT.s0 - 6), (MRT.s1 + 6) - ca), k = 0.06 + 0.14 * Math.max(0, Math.min(1, inside / 6));
        if (Math.abs(C.mt.emissive.r - k) > 0.002) C.mt.emissive.setScalar(k); }
    }
    /* THE SOUNDS THE TIMETABLE ASKS FOR between two times (a train heard from 13 s before it stops, and as it pulls out),
       each with the side it comes from or goes to: the play cues them (c_play.js mrtTick) */
    function trainCues(t0, t1) {
      const out = []; if (!(t1 > t0)) return out;
      for (const Tn of TRAINS) for (const [off, arrive] of [[-13, true], [TT.dwell - 0.3, false]]) {
        const e0 = Tn.stopAt + off; let e = e0 + Math.ceil((t0 - e0) / TT.period) * TT.period; if (e <= t0) e += TT.period;
        for (; e <= t1; e += TT.period) { const a = arrive ? MRT.xs - Tn.d * 60 : MRT.xs + Tn.d * 40, [x, z] = stnW(a, trackC(Tn.track, a)); out.push({ arrive, d: Tn.d, x, z }); }
      }
      return out;
    }
    /* a film's own trains: its clock for them (null, none), set by the film; the play's frame lays them from its own */
    let trainFilmT = null;
    function trainFilm(t) { trainFilmT = Number.isFinite(t) ? t : null; }

    /* ================================================================ THE PEOPLE OUTSIDE (R49, 5 Dec 2026: "why are there totally
       no people outside at all? Dont generate any new person models outside, use existing ones"). Four bodies the game already
       has, each declared (v17.4) with where the player met it (WORLD_REUSE above): Mr Koh in his red polo (episode 4 chapter 5),
       Ravi in his navy polo and Mala in her yellow kurta (episode 4 chapter 4), Jun in his white tee (episode 4 chapter 5).
       Each is drawn from its LIGHTER body (its own `m` file, 8,300 triangles, its sheet 1024), never its near one: the near
       file is read only for its takes (Walking, Idle_3, on the same bones by name) and its sheets let go at once, so no 2048
       sheet is ever sent to a phone's graphics for a passer-by. A walker walks ON THE SPOT, as the people machinery walks
       its people (the take's travel taken out of its hips), carried along its way at the pace its own take covers ground,
       its feet on the ground under it; a stander stands in its Idle_3. Where each is, is a PURE FUNCTION OF A CLOCK
       (extrasAt): the play's own (c_play.js mrtTick: the trains' clock), or a film's, laid by the film's own frame, so a
       seek, a skip and a slow phone land on one picture (v6.4). Nobody is drawn until both of its files have landed (v21.16).
       WHERE (R52, the real street): Mr Koh from Sims Avenue past the bus stop, over Lorong 25A's mouth and up its far footpath to
       the station; Mala the other way down it; Jun along the five-foot way past the café's glass to the coffee shop and on to
       the station's footpath; Ravi waiting at the bus stop on Sims Avenue; four on the station's platform behind its screen
       doors; and at first light two walking to the first train (the station's foot, the field's worn path). The same body
       twice is never near itself: a platform's figure is 7 m up and 30 m off */
    const XT = { list: [], clipOf: {}, t: null };
    const XBODY = { koh: ['p5koh', 'p5kohm'], ravi: ['p4ravi', 'p4ravim'], mala: ['p4mala', 'p4malam'], jun: ['p5jun', 'p5junm'],
      /* (R53: the Wai Kru's crowd from episode 4, each with its lighter body: episodes 1 to 3 stay their own, FRESH) */
      deva: ['e4deva', 'e4devam'], devb: ['e4devb', 'e4devbm'], devc: ['e4devc', 'e4devcm'], devd: ['e4devd', 'e4devdm'],
      deve: ['e4deve', 'e4devem'], devf: ['e4devf', 'e4devfm'], devg: ['e4devg', 'e4devgm'], devh: ['e4devh', 'e4devhm'] };
    const XPT = STN.plat;                                      // (the platform's top, in the station's own frame)
    const XWAYS = {
      /* (R52) Jun: along the five-foot way from block B past the café's glass to the coffee shop, out over its forecourt and the
         turning area to the station's footpath, and along it toward Exit A (started 2 m further than the old way, so he reaches the
         café's door at the same moment of the opening) */
      way: [[66.1, 4.1], [-14.6, 4.1], [-19.6, 8.2], [-17.6, 24.0], [-6.2, 54.0]],
      /* Mr Koh: from Sims Avenue's north pavement, past the bus stop, over Lorong 25A's mouth at the junction, up the far footpath
         to the turning area and along the station's footpath to Exit A (on Sims Avenue 9.45 m off its middle, behind the bus
         stop's shelter, whose back stands at 8.9: at 8.3 he walked through it, measured, build 16) */
      far: [simsAtW(96, 9.45), simsAtW(9, 9.45), [100.6, 16.2], [-7.6, 16.2], [-16.0, 22.8], [-15.6, 26.0], [-2.0, 62.0]],
      /* Mala: from the station's footpath down the far footpath toward Sims Avenue, over Lorong 25A's mouth and east along Sims
         Avenue's north pavement past the bus stop (build 16: her way ended on the far footpath by the junction, where ending D's
         look down the five-foot way saw her vanish, measured; it ends now where Koh's begins, behind the row and the bus
         stop's lens) */
      back: [[-2.4, 62.4], [-16.1, 25.6], [-12.0, 20.4], [-7.5, 16.0], [97.0, 16.0], [100.6, 16.2], simsAtW(9, 9.45), simsAtW(96, 9.45)],
      /* at first light: two walking along the station's foot to its first train, one by the field's worn path */
      dawn1: [[-6.0, 16.1], [-16.0, 22.6], [-15.6, 25.8], [-0.6, 65.0], [2.6, 74.0]],
      dawn2: [[47.6, 16.6], [35.8, 27.9], [31.5, 37.9], [29.1, 45.2], [21.4, 58.3], [10.3, 73.1], [2.4, 76.0]]
    };
    function simsAtW(t, off) { return [SIMS.o[0] + t * SIMS.d[0] + off * SIMS.n[0], SIMS.o[1] + t * SIMS.d[1] + off * SIMS.n[1]]; }
    const XROLES = [
      /* (the nearest role goes to Jun, the one body made in shoes (the others were made barefoot for their homes): the five-foot
         way, which the opening sees from a few metres and the play through the glass, photographed; the barefoot ones stand or
         walk where no foot is read: the far footpath across the road, the bus stop on Sims Avenue, the platform) */
      { who: 'koh', kind: 'walk', path: XWAYS.far, phase: 12, gap: 30, parent: streetG },
      { who: 'mala', kind: 'walk', path: XWAYS.back, phase: 71, gap: 26, parent: streetG },
      { who: 'jun', kind: 'walk', path: XWAYS.way, phase: 18, gap: 38, parent: streetG },
      /* (Ravi waiting at the bus stop on Sims Avenue, before the shelter under its roof, looking up the road for his bus) */
      { who: 'ravi', kind: 'stand', x: BUS.x - SIMS.n[0] * 0.9 + SIMS.d[0] * 0.6, y: GY_KERB, z: BUS.z - SIMS.n[1] * 0.9 + SIMS.d[1] * 0.6, ry: Math.atan2(-SIMS.d[0], -SIMS.d[1]), phase: 2.0, parent: simsG },
      /* (four on the platform, in the station's own frame, waiting back from the screen doors on the café's side) */
      { who: 'koh', kind: 'stand', x: -9.0, y: XPT, z: -2.7, ry: Math.PI, phase: 0.7, parent: stnG },
      { who: 'jun', kind: 'stand', x: -2.4, y: XPT, z: -3.1, ry: Math.PI - 0.3, phase: 3.1, parent: stnG },
      { who: 'ravi', kind: 'stand', x: 3.6, y: XPT, z: -2.6, ry: Math.PI + 0.2, phase: 5.3, parent: stnG },
      { who: 'mala', kind: 'stand', x: 9.4, y: XPT, z: -3.0, ry: Math.PI, phase: 1.6, parent: stnG },
      /* (at first light: two walking to the station's first train, the bodies not otherwise in ending A's window) */
      { who: 'mala', kind: 'walk', path: XWAYS.dawn1, phase: 4.2, gap: 14, when: 'dawn', parent: streetG },
      { who: 'ravi', kind: 'walk', path: XWAYS.dawn2, phase: 30.4, gap: 20, when: 'dawn', parent: streetG },
      /* (R53: THE COFFEE SHOP'S PEOPLE, open late: its two hands in their white polos, one at its drinks stall and one among
         its tables, an old man in glasses at the stall's counter waiting for his drink, an uncle at its front by the road. Nobody
         sits: of the bodies the game has, only people the story turns on (Amma, two of the Wai Kru's masters) were made with a
         seated take, and a take is never laid on another body (R35 to R37)) */
      { who: 'devg', kind: 'stand', x: -14.2, y: GY_WAY, z: -7.6, ry: 0, phase: 1.3, parent: streetG },
      { who: 'devh', kind: 'stand', x: -13.4, y: GY_WAY, z: -6.55, ry: Math.PI + 0.3, phase: 2.6, parent: streetG },
      { who: 'devb', kind: 'stand', x: -11.4, y: GY_WAY, z: -4.1, ry: 1.1, phase: 0.6, parent: streetG },
      { who: 'devd', kind: 'stand', x: -11.7, y: GY_WAY, z: 2.3, ry: 0.35, phase: 2.0, parent: streetG },
      /* (a young woman by the station's footpath waiting for her lift; at the taxi stand an auntie and a young man with his sling
         bag, facing the road and the way the taxis come) */
      { who: 'devf', kind: 'stand', x: -17.6, y: GY_KERB, z: 23.3, ry: 2.2, phase: 0.2, parent: streetG },
      { who: 'deve', kind: 'stand', x: (BAYS.taxi[0] + BAYS.taxi[1]) / 2 - 1.3, y: GY_KERB, z: STREET.far + 1.2, ry: Math.PI - 0.2, phase: 3.4, parent: streetG },
      { who: 'devc', kind: 'stand', x: (BAYS.taxi[0] + BAYS.taxi[1]) / 2 - 2.4, y: GY_KERB, z: STREET.far + 0.9, ry: Math.PI - 0.35, phase: 0.9, parent: streetG },
      /* (one more on the platform, toward Exit A's end, away from the four) */
      { who: 'deva', kind: 'stand', x: 15.2, y: XPT, z: -2.8, ry: Math.PI - 0.15, phase: 2.4, parent: stnG }
    ];
    /* a body's takes, from its near file (its body never stood in the scene, its sheets let go at once) */
    function xtraClips(who) {
      if (!XT.clipOf[who]) XT.clipOf[who] = parseOnce(XBODY[who][0]).then(({ scene: src, animations }) => {
        src.traverse(q => { if (!q.isMesh) return; for (const m of [].concat(q.material)) if (m) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) {
          const tx = m[k]; if (!tx) continue; if (tx.image && typeof tx.image.close === 'function') tx.image.close(); tx.dispose(); m[k] = null; } });
        return animations || []; });
      return XT.clipOf[who];
    }
    const pathLen = (P) => { let L = 0; for (let i = 0; i < P.length - 1; i++) L += Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); return L; };
    function xtraAlong(P, d) {
      let acc = 0;
      for (let i = 0; i < P.length - 1; i++) { const A = P[i], B2 = P[i + 1], L = Math.hypot(B2[0] - A[0], B2[1] - A[1]);
        if (d <= acc + L || i === P.length - 2) { const u = c01((d - acc) / Math.max(1e-6, L)); return [lp(A[0], B2[0], u), lp(A[1], B2[1], u), Math.atan2(B2[0] - A[0], B2[1] - A[1])]; }
        acc += L; }
      return [P[0][0], P[0][1], 0];
    }
    function mkExtra(R) {
      const g = new THREE.Group(); g.name = 'outside: ' + R.who + ' (' + R.kind + ')'; g.visible = false; (R.parent || streetG).add(g);
      const X = Object.assign({ g, ready: false, mixer: null, act: null, len: 1, speed: 1.25, L: R.path ? pathLen(R.path) : 0 }, R); XT.list.push(X);
      const [near, mid] = XBODY[R.who];
      if (!have(near) || !have(mid)) { waiting.add(have(near) ? mid : near); return X; }
      Promise.all([parseOnce(mid), xtraClips(R.who)]).then(([body, clips]) => {
        if (!alive) return;
        const m = cloneSkinned(body.scene); let hips = null;
        m.traverse(q => {
          if (q.isSkinnedMesh) { q.castShadow = false; q.receiveShadow = false; q.frustumCulled = false; for (const mm of [].concat(q.material)) if (mm && mm.map) sheetOf(mid, mm.map); }
          if (q.isBone && /^(mixamorig:?)?Hips$/.test(q.name)) hips = q; });
        g.add(m); X.model = m; X.mixer = new THREE.AnimationMixer(m);
        const want = R.kind === 'stand' ? 'Idle_3' : 'Walking', c0 = clips.find(c => c.name === want);
        if (!c0) { console.warn('e5c2 outside: ' + near + ' has no take ' + want + ' (it has: ' + clips.map(c => c.name).join(', ') + ')'); return; }
        let clip = c0;
        if (R.kind !== 'stand') {
          /* (walked on the spot: the hips' travel over the take taken out of its own copy, their sway and rise kept; the pace is
             that travel over the take's length, in metres through the armature's own frame) */
          clip = c0.clone(); const tr = clip.tracks.find(t => /Hips\.position$/.test(t.name));
          if (tr && hips && hips.parent) { const v = tr.values, n = v.length / 3, dx = v[(n - 1) * 3] - v[0], dz = v[(n - 1) * 3 + 2] - v[2];
            for (let i = 0; i < n; i++) { const k = n > 1 ? i / (n - 1) : 0; v[i * 3] -= dx * k; v[i * 3 + 2] -= dz * k; }
            m.updateMatrixWorld(true); const dv = new THREE.Vector3(dx, 0, dz).applyMatrix3(new THREE.Matrix3().setFromMatrix4(hips.parent.matrixWorld));
            const sp = Math.hypot(dv.x, dv.z) / Math.max(0.1, c0.duration); X.speed = sp > 0.6 && sp < 2.2 ? sp : 1.25; X.paceRead = +sp.toFixed(3); }
        }
        const a = X.mixer.clipAction(clip); a.play(); X.act = a; X.len = clip.duration;
        /* (these Walking takes are the library's, walked on the spot already (no travel in their hips: measured, 0): the pace is
           read from the PLANTED FOOT, as the rule for an on-the-spot take has it (v26.0): sampled through one length of the
           take, the lower foot's speed backward under the body while it stays the lower, its median the walking speed, so
           the feet keep their hold on the ground) */
        if (R.kind !== 'stand') {
          const feet = []; m.traverse(q => { if (q.isBone && /^(mixamorig:?)?(Left|Right)Foot$/.test(q.name)) feet.push(q); });
          if (feet.length === 2) { const N = 48, v3 = new THREE.Vector3(), rows = [];
            for (let i = 0; i <= N; i++) { a.time = clip.duration * i / N; X.mixer.update(0); m.updateMatrixWorld(true);
              const ps = feet.map(f => { f.getWorldPosition(v3); g.worldToLocal(v3); return [v3.y, v3.z]; }); rows.push(ps[0][0] < ps[1][0] ? [0, ps[0][1]] : [1, ps[1][1]]); }
            const vs = []; for (let i = 1; i < rows.length; i++) if (rows[i][0] === rows[i - 1][0]) vs.push(-(rows[i][1] - rows[i - 1][1]) / (clip.duration / N));
            vs.sort((p, q) => p - q); const sp = vs.length ? vs[vs.length >> 1] : 0;
            if (sp > 0.6 && sp < 2.2) { X.speed = sp; X.paceRead = +sp.toFixed(3); } else X.paceRead = -(+sp.toFixed(3) || 0.001); }
        }
        X.ready = true;
        if (XT.t != null) extrasAt(XT.t);
      }).catch(err => { console.warn('e5c2 outside: ' + near + ' / ' + mid + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(mid, err); });
      return X;
    }
    for (const R of XROLES) mkExtra(R);
    /* THE PEOPLE OUTSIDE AT TIME t (null: nobody): each placed and posed from t alone */
    function extrasAt(t) {
      XT.t = Number.isFinite(t) ? t : null;
      trafficAt(XT.t);                                         // (R53: the traffic on the people's own clock)
      const dawn = lightK('dawn') > 0.5;
      for (const X of XT.list) {
        if (!X.ready) continue;
        const on = XT.t != null && (X.when === 'dawn' ? dawn : true);
        if (!on) { X.g.visible = false; continue; }
        const T = XT.t + (X.phase || 0);
        if (X.kind === 'stand') { X.g.position.set(X.x, X.y, X.z); X.g.rotation.y = X.ry; X.act.time = ((T % X.len) + X.len) % X.len; }
        else {
          const P = X.L / X.speed + (X.gap || 0), u = ((T % P) + P) % P, d = u * X.speed;
          if (d > X.L) { X.g.visible = false; continue; }
          const [x, z, ry] = xtraAlong(X.path, d), [xa, za] = xtraAlong(X.path, Math.max(0, d - 0.35)), [xb, zb] = xtraAlong(X.path, Math.min(X.L, d + 0.35));
          /* (the ground under him, its steps eased over a stride: a kerb is climbed, never popped) */
          const y = (flatGround(xa, za) + flatGround(x, z) + flatGround(xb, zb)) / 3;
          /* (a turn eased round its corner: the heading a little ahead and behind averaged) */
          const [, , ra] = xtraAlong(X.path, Math.max(0, d - 0.6)), [, , rb] = xtraAlong(X.path, Math.min(X.L, d + 0.6));
          X.g.position.set(x, y, z); X.g.rotation.y = ra + angTo(ra, rb) * 0.5;
          X.act.time = ((u % X.len) + X.len) % X.len;
        }
        X.mixer.update(0); X.g.visible = true;
      }
    }
    const extrasT = () => XT.t;
    /* (a probe's read: who is outside, where, and whether each has landed) */
    function extrasRead() { return XT.list.map(X => ({ who: X.who, kind: X.kind, ready: X.ready, shown: X.g.visible, speed: X.paceRead || null,
      at: X.g.visible ? [+X.g.position.x.toFixed(2), +X.g.position.y.toFixed(2), +X.g.position.z.toFixed(2)] : null })); }

    /* ================================================================ THE TRAFFIC (R53, 6 Dec 2026: "The outside still feels and
       looks very empty"): Lorong 25A at night as the real one is, the station's set-down: cars up its northbound lane from
       Sims Avenue, slowing into the turning area under the station, stopping a few seconds by the station's footpath, round
       the turning area and back down the southbound lane; and Sims Avenue's cars going east past the bus stop. The game's own
       cars (the sedan and the SUV, their lighter files, as episode 4 chapter 1's night traffic: declared), each its own paint,
       its lamps lit (white ahead, red behind, its white thrown on the road before it); their glass is dark at night, as
       episode 4's night traffic's was, so no one inside is drawn. Where each is, A PURE FUNCTION OF THE PEOPLE'S CLOCK
       (extrasAt: play's own, or a film's), so a seek, a skip and a slow phone land on one picture (v6.4); the model's nose at
       -z (measured: episode 4 chapter 1 laid them so) */
    const TRAF = { list: [], t: null };
    /* a way through points, smoothed (Catmull-Rom, a point every half metre), with its lengths along; its long straight runs first
       cut into pieces of 6 m at most (trafDense): a uniform Catmull-Rom through points spaced unevenly overshoots and folds back on
       itself where a short turn meets a long run (measured at the junction's turn, build 16: 176 degrees in a metre; evened, the
       sharpest anywhere is the turning area's 26 degrees a metre, at walking pace) */
    function trafDense(ctrl, step) {
      const out = [ctrl[0]];
      for (let i = 1; i < ctrl.length; i++) { const a = ctrl[i - 1], b = ctrl[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
        for (let k = 1; k <= n; k++) out.push([lp(a[0], b[0], k / n), lp(a[1], b[1], k / n)]); }
      return out;
    }
    function trafWay(ctrl0) {
      const ctrl = trafDense(ctrl0, 6), P = [];
      for (let i = 0; i < ctrl.length - 1; i++) {
        const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
        const n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 0.5));
        for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u;
          const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
          P.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); }
      }
      P.push(ctrl[ctrl.length - 1]);
      const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      return { P, S, L: S[S.length - 1] };
    }
    function trafAt(W, s) {
      const S = W.S, P = W.P; s = Math.max(0, Math.min(W.L, s));
      let lo = 0, hi = S.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; }
      const u = (s - S[lo]) / Math.max(1e-6, S[hi] - S[lo]); return [lp(P[lo][0], P[hi][0], u), lp(P[lo][1], P[hi][1], u)];
    }
    /* the way's clock: distance along it against time, from a speed for each place on it (vOf), braking into a stop (at `stop`,
       for `wait` s) and pulling away from it at 1.6 m/s/s; a table laid once, read by a halving search */
    function trafClock(W, vOf, stop, wait) {
      const ts = [0], ss = [0]; let t = 0, s = 0, held = stop == null;
      while (s < W.L - 1e-6) {
        let v = vOf(s);
        if (!held) { const d = stop - s; if (d <= 0.04) { held = true; t += wait; ts.push(t); ss.push(s); continue; } v = Math.min(v, Math.max(0.45, Math.sqrt(2 * 1.6 * d))); }
        else if (stop != null) v = Math.min(v, Math.max(0.45, Math.sqrt(2 * 1.6 * Math.max(0, s - stop))));
        s = Math.min(W.L, s + v * 0.05); t += 0.05; ts.push(t); ss.push(s);
      }
      return { ts, ss, T: t };
    }
    function trafS(C, u) {
      const ts = C.ts; if (u >= C.T) return null;
      let lo = 0, hi = ts.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ts[m] <= u) lo = m; else hi = m; }
      const k = (u - ts[lo]) / Math.max(1e-6, ts[hi] - ts[lo]); return lp(C.ss[lo], C.ss[hi], k);
    }
    /* LORONG 25A: in from Sims Avenue (its north kerb lane, turning left), up the northbound lane (z 11.0), round the turning
       area under the station (its stop by the station's footpath), back down the southbound lane (z 7.4) and left onto Sims
       Avenue again, east. Every way BEGINS AND ENDS OUT OF SIGHT (build 16's measure of ending D: a car stopped short at the
       junction and one at Sims Avenue's west end, each vanishing on screen): far west on Sims Avenue, past the far plane from
       every lens that looks that way, and far east, behind the row and behind the bus stop's lens */
    const TRAF_LOOP = trafWay([simsAtW(-125, 4.95), simsAtW(-40, 4.95), simsAtW(-14, 4.95), simsAtW(-7, 4.95), [106.2, 12.3], [102.5, 11.0],
                               [99, 11.0], [40, 11.0], [-2, 11.0], [-8.5, 12.2], [-12.8, 16.2], [-16.0, 18.6], [-19.4, 17.0], [-21.2, 12.8],
                               [-19.6, 8.6], [-15.6, 6.9], [-10.5, 7.1], [-4, 7.4], [40, 7.4], [97, 7.4], [101.0, 7.0], [103.4, 4.6],
                               simsAtW(10, 4.95), simsAtW(40, 4.95), simsAtW(190, 4.95)]);
    const TRAF_LOOP_STOP = (() => { let best = 0, bd = 1e9; TRAF_LOOP.P.forEach((p, i) => { const d = Math.hypot(p[0] + 16.0, p[1] - 18.6); if (d < bd) { bd = d; best = TRAF_LOOP.S[i]; } }); return best; })();
    /* (its speed by where it is: on Sims Avenue 11.5 m/s, slowing to 5.5 for the turn at the junction; on Lorong 25A 8.5, slowing
       to 5.5 for the junction's turn and to 4.2 in the turning area; every change spread over 14 m or more) */
    function trafLoopV(s) {
      const [x, z] = trafAt(TRAF_LOOP, s), dx = x - SIMS.o[0], dz = z - SIMS.o[1];
      const st = dx * SIMS.d[0] + dz * SIMS.d[1], so = dx * SIMS.n[0] + dz * SIMS.n[1];
      if (Math.abs(so) < SIMS.half + 1) return lp(5.5, 11.5, c01((Math.abs(st) - 8) / 30));
      return Math.min(lp(4.2, 8.5, c01((x + 3) / 14)), lp(5.5, 8.5, c01((99 - x) / 18)));
    }
    const TRAF_LOOP_CLOCK = trafClock(TRAF_LOOP, trafLoopV, TRAF_LOOP_STOP, 5.5);
    /* SIMS AVENUE: ONE WAY, EAST (along d), four lanes, as the real one is (the map; docs/research/V30.0-ALJUNIED.md: build 16's
       first cut ran two of its lanes west, which the street never does): its three outer lanes the avenue's own traffic, its north
       kerb lane (the bus stop's) the cars turning into and out of Lorong 25A; each lane from far west to far east, out of sight
       at both ends */
    const SIMS_LANES = [-4.95, -1.65, 1.65];
    const TRAF_SIMS = SIMS_LANES.map(o => trafWay([simsAtW(-125, o), simsAtW(-40, o), simsAtW(36, o), simsAtW(110, o), simsAtW(190, o)]));
    const TRAF_SIMS_CLOCK = TRAF_SIMS.map(W => trafClock(W, () => 12.5, null, 0));
    /* (one clock a way and a period a lane, the cars of a lane spaced by their phases alone: two in one lane on one clock never
       meet; Lorong 25A's five 19 s apart, so one is coming or going most of the time, none closer than its stop allows) */
    const TRAF_CARS = [
      { key: 'e4sedanfar', tint: [0.62, 0.62, 0.64], way: 'loop', period: 96, phase: 0, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.1, 0.1, 0.11], way: 'loop', period: 96, phase: 19, half: 2.4, lamp: 0.86 },
      { key: 'e4sedanfar', tint: [0.44, 0.07, 0.06], way: 'loop', period: 96, phase: 38, half: 2.2, lamp: 0.72 },
      { key: 'e4sedanfar', tint: [0.82, 0.82, 0.84], way: 'loop', period: 96, phase: 58, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.26, 0.27, 0.3], way: 'loop', period: 96, phase: 77, half: 2.4, lamp: 0.86 },
      /* (Sims Avenue busier than the lane, as the real one is at eleven: eight in its three lanes, each 25 s on its 315 m, spaced
         11 to 20 s in a lane: about two cars at a time on the stretch the bus stop sees) */
      { key: 'e4sedanfar', tint: [0.8, 0.8, 0.82], way: 0, period: 36, phase: 2, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.1, 0.1, 0.11], way: 0, period: 36, phase: 14, half: 2.4, lamp: 0.86 },
      { key: 'e4sedanfar', tint: [0.88, 0.88, 0.9], way: 0, period: 36, phase: 26, half: 2.2, lamp: 0.72 },
      { key: 'e4sedanfar', tint: [0.42, 0.43, 0.46], way: 1, period: 33, phase: 8, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.18, 0.22, 0.32], way: 1, period: 33, phase: 19, half: 2.4, lamp: 0.86 },
      { key: 'e4sedanfar', tint: [0.55, 0.47, 0.36], way: 1, period: 33, phase: 30, half: 2.2, lamp: 0.72 },
      { key: 'e4sedanfar', tint: [0.3, 0.3, 0.32], way: 2, period: 40, phase: 5, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.6, 0.6, 0.62], way: 2, period: 40, phase: 25, half: 2.4, lamp: 0.86 }
    ];
    const mCarHead = new THREE.PointsMaterial({ map: glowTex, color: 0xfff4e4, size: 1.5, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const mCarTail = new THREE.PointsMaterial({ map: glowTex, color: 0xff3424, size: 0.85, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const mCarBeam = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xdfe8f4, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending });
    mats.push(mCarHead, mCarTail, mCarBeam);
    for (const R of TRAF_CARS) {
      const g = new THREE.Group(); g.name = 'traffic: ' + R.key; g.visible = false; (R.way === 'loop' ? streetG : simsG).add(g);
      const lamps = (z, y, mat) => { const gl = new THREE.BufferGeometry(); gl.setAttribute('position', new THREE.Float32BufferAttribute([-0.62, y, z, 0.62, y, z], 3)); owned.push(gl);
        const p = new THREE.Points(gl, mat); p.frustumCulled = false; g.add(p); };
      lamps(-R.half + 0.06, R.lamp, mCarHead); lamps(R.half - 0.05, R.lamp + 0.1, mCarTail);
      const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 7.5), mCarBeam); owned.push(beam.geometry); beam.rotation.x = -Math.PI / 2; beam.position.set(0, 0.03, -R.half - 3.6); beam.renderOrder = 2; g.add(beam);
      stand(R.key, 0, 0, 0, 0, { parent: g, done: (m) => m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.setRGB(R.tint[0], R.tint[1], R.tint[2]); }) });
      TRAF.list.push(Object.assign({ g }, R, { W: R.way === 'loop' ? TRAF_LOOP : TRAF_SIMS[R.way], C: R.way === 'loop' ? TRAF_LOOP_CLOCK : TRAF_SIMS_CLOCK[R.way] }));
    }
    /* THE TRAFFIC AT TIME t (null: none): each car where its way's clock puts it, its nose along the way, on the road */
    function trafficAt(t) {
      TRAF.t = Number.isFinite(t) ? t : null;
      for (const R of TRAF.list) {
        if (TRAF.t == null) { R.g.visible = false; continue; }
        const u = (((TRAF.t + R.phase) % R.period) + R.period) % R.period, s = trafS(R.C, u);
        if (s == null) { R.g.visible = false; continue; }
        const [x, z] = trafAt(R.W, s), [xa, za] = trafAt(R.W, s - 1.2), [xb, zb] = trafAt(R.W, s + 1.2);
        R.g.position.set(x, GY_ROAD, z); R.g.rotation.y = Math.atan2(-(xb - xa), -(zb - za)); R.g.visible = true;
      }
    }
    /* the cars heard passing the café between two times (play's: c_play.js mrtTick): a car on Lorong 25A cued as it comes up the
       northbound lane 20 m short of the café, or pulls out of the turning area southbound 6 m short of it (the sound's own swell
       then falls as it passes the glass), from where it is */
    const TRAF_CUE_S = (() => { const c = [], P = TRAF_LOOP.P;
      for (let i = 1; i < P.length; i++) { if ((P[i - 1][0] - 20) * (P[i][0] - 20) <= 0 && P[i][0] < P[i - 1][0]) c.push(TRAF_LOOP.S[i]);
        if ((P[i - 1][0] + 6) * (P[i][0] + 6) <= 0 && P[i][0] > P[i - 1][0]) c.push(TRAF_LOOP.S[i]); }
      return c; })();
    function trafficCues(t0, t1) {
      const out = []; if (!(t1 > t0) || t1 - t0 > 1) return out;
      for (const R of TRAF.list) { if (R.way !== 'loop') continue;
        const s0 = trafS(R.C, (((t0 + R.phase) % R.period) + R.period) % R.period), s1 = trafS(R.C, (((t1 + R.phase) % R.period) + R.period) % R.period);
        if (s0 == null || s1 == null || s1 <= s0) continue;
        for (const sx of TRAF_CUE_S) if (s0 < sx && sx <= s1) { const [x, z] = trafAt(R.W, sx); out.push({ x, z, key: R.key }); } }
      return out;
    }
    const trafficRead = () => TRAF.list.map(R => ({ key: R.key, way: R.way, shown: R.g.visible, at: R.g.visible ? [+R.g.position.x.toFixed(1), +R.g.position.z.toFixed(1)] : null }));

    /* ================================================================ THE BACK LANE (ending C): narrow and concrete, a drain
       along it, the backs of both rows: grimy plaster, back doors of painted steel, barred windows, downpipes and the
       soil stacks, the air-conditioners' outdoor units on their brackets, meter boxes; the café's back door with ONE lamp
       over it, and the bin under it (w52bin) */
    {
      const L0 = LANE, rr = rng(52400), y = L0.y;
      floor(mLaneFloor, L0.x0, L0.z0, STREET.side[0], L0.z1, y);
      floor(mGrate, L0.x0, L0.z0 + 0.3, STREET.side[0], L0.z0 + 0.65, y + 0.004);
      for (const [face, f, mat0] of [[L0.z1, -1, mRearWall], [L0.z0, 1, mRearWall]]) {
        for (const U of UNITS) {
          const mine = U.cafe && f < 0;
          const opens = [];
          const dx = mine ? (DOOR_BACK.x0 + DOOR_BACK.x1) / 2 : U.cx + (rr() - 0.5) * 2.4;
          opens.push({ a0: dx - 0.45, a1: dx + 0.45, y0: 0, y1: DOOR_BACK.h + y });
          const wx = dx < U.cx ? U.cx + 1.2 : U.cx - 1.6;
          if (!mine) opens.push({ a0: wx, a1: wx + 0.8, y0: 1.3, y1: 2.1 });
          for (const yy of [4.4, 7.8]) opens.push({ a0: U.cx - 1.6, a1: U.cx - 0.6, y0: yy, y1: yy + 1.4 }, { a0: U.cx + 0.6, a1: U.cx + 1.6, y0: yy, y1: yy + 1.4 });
          /* (the café's own: a skin 2 cm thick on its store's back wall, which stands behind it to z -8.0 with its own reveals) */
          const dd = mine ? 0.02 : 0.2;
          wallRun(mat0, 'x', face + (mine ? f * 0.01 : -f * 0.1), dd, U.x0, U.x1, y, STREET.top, opens, { solid: false, sides: f > 0 ? 1 : 2 });
          /* the door (painted steel, set in its opening) and the barred window, a dark room behind each */
          if (!mine) { vquadZ(mDoorSteel, face - f * 0.08, dx - 0.45, dx + 0.45, y, y + DOOR_BACK.h, f); }
          if (!mine) vquadZ(mDarkRoom, face - f * 0.12, wx, wx + 0.8, 1.3, 2.1, f);
          if (!mine) for (let b = 0; b < 6; b++) bar(mPipeBlack, [wx + 0.07 + b * 0.13, 1.3, face + f * 0.04], [wx + 0.07 + b * 0.13, 2.1, face + f * 0.04], 0.008, 5);
          for (const yy of [4.4, 7.8]) for (const xo of [-1.6, 0.6]) { const lit = rr() < 0.15; vquadZ(lit ? mLitCurt[1] : mDarkRoom, face - f * 0.12, U.cx + xo, U.cx + xo + 1.0, yy, yy + 1.4, f); vquadZ(mPaneOut, face - f * 0.04, U.cx + xo, U.cx + xo + 1.0, yy, yy + 1.4, f); }
          /* the pipes: a grey downpipe and a black soil stack, each with its brackets */
          const px = U.x0 + 0.45 + rr() * 0.3;
          post(mPipe, px, face + f * 0.12, 0.05, y, STREET.top, 8); post(mPipeBlack, px + 0.22, face + f * 0.13, 0.06, y, STREET.top - 1, 8);
          lathe(mPipe, [[0.0, 0], [0.09, 0], [0.09, 0.06], [0.0, 0.06]], px, y, face + f * 0.12, 10);
          /* the air-conditioners' outdoor units on their brackets (one to three a unit) */
          const n = 1 + ((rr() * 3) | 0);
          for (let k = 0; k < n; k++) { const ax = U.cx - 1.5 + rr() * 2.8, ay = k === 0 ? 2.5 : 4.0 + rr() * 5;
            if (mine && Math.abs(ax - L0.lamp.x) < 1.0 && ay < 3.2) continue;
            boxW(mACside, ax, ay, face + f * 0.22, 0.8, 0.55, 0.28, 4 | 8 | 16 | 32);
            vquadZ(mAC, face + f * 0.36, ax - 0.4, ax + 0.4, ay - 0.275, ay + 0.275, f, true);
            for (const s of [-1, 1]) bar(mPipeBlack, [ax + s * 0.35, ay - 0.3, face], [ax + s * 0.35, ay - 0.3, face + f * 0.4], 0.015, 5);
            bar(mPipe, [ax + 0.3, ay, face + f * 0.08], [ax + 0.3, y + 0.3, face + f * 0.08], 0.012, 5); }
          /* a meter box by the door */
          rbox(mMeter, dx + 0.75, 1.5, face + f * 0.08, 0.36, 0.5, 0.14, 0.01);
        }
      }
      /* the café's back wall from the lane (its door's opening: the store's back door) */
      flush(laneG);
      /* the lane's west end: a wall and a gate across it */
      boxW(mRearWall, L0.x0, 1.3, (L0.z0 + L0.z1) / 2, 0.2, 2.6, L0.z1 - L0.z0, 63);
    }
    /* (build 4: the bin's LID is its own six pieces in the model (the plate, its four ribs and its front lip, all above the tub's
       rim at 1.02 m): at landing they are drawn as a mesh of their own on a hinge at the lid's back edge, so ending C can stand
       it open for the amulet to go in and come back out; the tub keeps every other piece. Pieces found by what joins them
       (each vertex welded by place, every triangle joining its corners), never by a height that would cut the rim) */
    place('bin', WK.bin, 0.35, LANE.y, LANE.z1 - 0.5, Math.PI, { parent: laneG, done: (m) => binLidSplit(m) });
    function binLidSplit(m) {
      let mesh = null; m.traverse(q => { if (q.isMesh && !mesh) mesh = q; });
      if (!mesh || !mesh.geometry || !mesh.geometry.index) return;
      const G = mesh.geometry, P = G.attributes.position, I = G.index, n = P.count, ids = new Int32Array(n), weld = new Map();
      mesh.updateMatrix(); const v = new THREE.Vector3(), Y = new Float32Array(n);
      for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(mesh.matrix); Y[i] = v.y;
        const k = Math.round(v.x * 2000) + ',' + Math.round(v.y * 2000) + ',' + Math.round(v.z * 2000); if (!weld.has(k)) weld.set(k, weld.size); ids[i] = weld.get(k); }
      const par = new Int32Array(weld.size); for (let i = 0; i < par.length; i++) par[i] = i;
      const f = (a) => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
      for (let t = 0; t < I.count; t += 3) { const a = f(ids[I.getX(t)]), b = f(ids[I.getX(t + 1)]), c = f(ids[I.getX(t + 2)]); par[a] = b; par[f(b)] = f(c); }
      const low = new Map(); for (let i = 0; i < n; i++) { const r = f(ids[i]); low.set(r, Math.min(low.has(r) ? low.get(r) : 9, Y[i])); }
      const lidIdx = [], tubIdx = [];
      for (let t = 0; t < I.count; t += 3) { const tri = [I.getX(t), I.getX(t + 1), I.getX(t + 2)]; (low.get(f(ids[tri[0]])) > 1.008 ? lidIdx : tubIdx).push(...tri); }
      if (!lidIdx.length || !tubIdx.length) return;
      const part = (idx) => { const g = new THREE.BufferGeometry(); for (const nm in G.attributes) g.setAttribute(nm, G.attributes[nm]); g.setIndex(idx);
        g.boundingBox = G.boundingBox ? G.boundingBox.clone() : null; g.boundingSphere = G.boundingSphere ? G.boundingSphere.clone() : null; owned.push(g); return g; };
      mesh.geometry = part(tubIdx);
      /* the hinge: the lid's back edge (the model's -z, its lip at +z), at the plate's height */
      const piv = new THREE.Object3D(); piv.name = 'the bin\'s lid (its hinge)'; piv.position.set(0, 1.04, -0.37); mesh.parent.add(piv);
      const lid = new THREE.Mesh(part(lidIdx), mesh.material); lid.name = 'the bin\'s lid';
      lid.position.copy(mesh.position).sub(piv.position); lid.quaternion.copy(mesh.quaternion); lid.scale.copy(mesh.scale); piv.add(lid);
      things.binLid = piv; binLid(binLidK);
    }
    /* the lid open by k (0 shut, 1 stood up on its hinge, 92 degrees: clear of the wall behind) */
    let binLidK = 0;
    function binLid(k) { binLidK = k; if (things.binLid) things.binLid.rotation.x = -k * 92 * DEG; }

    /* ================================================================ THAILAND (the plan's 10): Grandmaster Pho's small teak
       room at night. Teak boards on its walls and floor, a teak ceiling on its beams; his reed mat and his cushion; behind
       him to his left (the phone's right) an altar of white lacquer and gold, two tiers, a white cloth, brass candlesticks
       and a bowl, lit candles soft (NO sacred figure: none is guessed, none is drawn); the window in the same wall to his
       right (the phone's left), its shutters open on the dark garden (banana plants, a fence, the night: built with depth,
       never painted); one warm lamp beside him on a low table */
    const THAI = { lamp: { x: HX - 0.72, y: 0.86, z: -0.62 }, altar: { x: HX + 0.62, z: -1.55, top: 0.98 }, window: { x0: HX - 0.78, x1: HX - 0.16, y0: 1.0, y1: 2.05 } };
    {
      const T = THAIRM, H = T.ceil, W = THAI.window;
      floor(mTeakFloor, T.x0, T.z0, T.x1, T.z1, 0);
      ceilQ(mTeakDark, T.x0, T.z0, T.x1, T.z1, H);
      for (const xx of [HX - 0.9, HX + 0.9]) boxW(mTeakDark, xx, H - 0.09, 0, 0.12, 0.18, T.z1 - T.z0, 4 | 8 | 32);
      vquadX(mTeakWall, T.x0, T.z0, T.z1, 0, H, 1); vquadX(mTeakWall, T.x1, T.z0, T.z1, 0, H, -1); vquadZ(mTeakWall, T.z1, T.x0, T.x1, 0, H, -1);
      wallRun(mTeakWall, 'x', T.z0 - 0.06, 0.12, T.x0, T.x1, 0, H, [{ a0: W.x0, a1: W.x1, y0: W.y0, y1: W.y1 }], { solid: false, sides: 1 });
      for (const [xx, f] of [[T.x0, 1], [T.x1, -1]]) boxW(mTeakDark, xx + f * 0.02, 0.06, 0, 0.04, 0.12, T.z1 - T.z0, f > 0 ? 4 | 16 : 8 | 16);
      /* the window's frame, its sill, its two shutters folded open against the outside wall, its bars */
      boxW(mTeakDark, (W.x0 + W.x1) / 2, W.y0 - 0.03, T.z0 - 0.02, W.x1 - W.x0 + 0.16, 0.06, 0.22, 63);
      boxW(mTeakDark, (W.x0 + W.x1) / 2, W.y1 + 0.04, T.z0 - 0.02, W.x1 - W.x0 + 0.16, 0.08, 0.16, 63);
      for (const xx of [W.x0 - 0.04, W.x1 + 0.04]) boxW(mTeakDark, xx, (W.y0 + W.y1) / 2, T.z0 - 0.02, 0.08, W.y1 - W.y0, 0.16, 63);
      for (let b = 1; b < 5; b++) bar(mTeakDark, [W.x0 + b * (W.x1 - W.x0) / 5, W.y0, T.z0 - 0.06], [W.x0 + b * (W.x1 - W.x0) / 5, W.y1, T.z0 - 0.06], 0.012, 6);
      for (const [xx, s] of [[W.x0, -1], [W.x1, 1]]) rbox(mTeakDark, xx + s * 0.24, (W.y0 + W.y1) / 2, T.z0 - 0.2, 0.44, W.y1 - W.y0, 0.03, 0.006, s * 0.35);
      /* the outside wall round the window (the house's teak, seen from the garden only through the window) and the night */
      vquadZ(mTeakWall, T.z0 - 0.12, T.x0 - 0.4, T.x1 + 0.4, -0.9, H + 0.4, -1);
      floor(mGarden, HX - 16, -24, HX + 16, T.z0 - 0.12, -0.95);
      for (let x = HX - 15; x < HX + 15; x += 1.6) { boxW(mTeakDark, x, -0.35, -9.0, 0.08, 1.2, 0.08, 63); }
      boxW(mTeakDark, HX, -0.2, -9.0, 30, 0.06, 0.05, 63); boxW(mTeakDark, HX, -0.6, -9.0, 30, 0.06, 0.05, 63);
      vquadZ(mNightOut, -24, HX - 16, HX + 16, -0.95, 14, 1);
      /* HIS MAT AND HIS CUSHION (its top 0.12: c_cast seats him on it) */
      quadUV(mMat, [HX - 0.75, 0.004, -0.15], [HX + 0.75, 0.004, -0.15], [HX + 0.75, 0.004, -1.45], [HX - 0.75, 0.004, -1.45]);
      rbox(mCushion, CUSHION.x, CUSHION.top / 2 + 0.004, CUSHION.z, 0.62, CUSHION.top - 0.004, 0.62, 0.035);
      /* the triangle cushion behind him, against the wall (a Thai floor cushion, plain) */
      { const sh = new THREE.Shape(); sh.moveTo(-0.22, 0); sh.lineTo(0.22, 0); sh.lineTo(0, 0.38); sh.lineTo(-0.22, 0);
        const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.36, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 }); eg.translate(0, 0.03, -0.18);
        _rq.setFromAxisAngle(_ry, Math.PI / 2); _rm.compose(_rv.set(HX - 0.35, 0.004, -1.55), _rq, _rs); geo(mCushion, eg, _rm); }
      /* THE ALTAR (white lacquer, gold edging), two tiers, its white cloth, two brass candlesticks with their candles, a
         brass bowl, a small brass vase of jasmine-white flowers; nothing on its top step: no figure is guessed */
      const A = THAI.altar;
      for (const [w, h, d, z] of [[0.95, 0.62, 0.46, A.z], [0.7, 0.36, 0.3, A.z - 0.06]]) {
        const y0 = z === A.z ? 0 : 0.62;
        rbox(mLacquer, A.x, y0 + h / 2, z, w, h, d, 0.012);
        boxW(mGold, A.x, y0 + h - 0.015, z + d / 2 + 0.002, w - 0.02, 0.022, 0.004, 1);
        boxW(mGold, A.x, y0 + 0.04, z + d / 2 + 0.002, w - 0.02, 0.022, 0.004, 1);
      }
      quad(mCloth, [A.x - 0.36, 0.625, A.z + 0.24], [A.x + 0.36, 0.625, A.z + 0.24], [A.x + 0.36, 0.625, A.z - 0.2], [A.x - 0.36, 0.625, A.z - 0.2]);
      quad(mCloth, [A.x - 0.36, 0.42, A.z + 0.245], [A.x + 0.36, 0.42, A.z + 0.245], [A.x + 0.36, 0.625, A.z + 0.245], [A.x - 0.36, 0.625, A.z + 0.245]);
      for (const s of [-1, 1]) {
        lathe(mBrass, [[0, 0], [0.05, 0], [0.05, 0.01], [0.015, 0.03], [0.012, 0.16], [0.03, 0.17], [0.03, 0.18], [0, 0.18]], A.x + s * 0.3, 0.625, A.z + 0.15, 16);
        lathe(mLacquer, [[0, 0], [0.012, 0], [0.012, 0.11], [0, 0.11]], A.x + s * 0.3, 0.805, A.z + 0.15, 10);
      }
      lathe(mBrass, [[0, 0], [0.04, 0], [0.07, 0.03], [0.085, 0.07], [0.08, 0.075], [0, 0.075]], A.x, 0.625, A.z + 0.15, 20);
      lathe(mBrass, [[0, 0], [0.03, 0], [0.035, 0.02], [0.02, 0.1], [0.035, 0.15], [0, 0.15]], A.x + 0.12, 0.98, A.z - 0.06, 14);
      lathe(mCloth, [[0, 0.15], [0.05, 0.16], [0.07, 0.2], [0.04, 0.25], [0, 0.26]], A.x + 0.12, 0.98, A.z - 0.06, 12);
      /* THE LAMP on its low teak table: a turned brass base, a pleated paper shade (lit: the look 'thai') */
      const Lp = THAI.lamp;
      rbox(mTeakDark, Lp.x, 0.21, Lp.z, 0.42, 0.04, 0.42, 0.01);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) rbox(mTeakDark, Lp.x + sx * 0.17, 0.1, Lp.z + sz * 0.17, 0.04, 0.2, 0.04, 0.006);
      lathe(mBrass, [[0, 0], [0.07, 0], [0.07, 0.02], [0.03, 0.05], [0.025, 0.2], [0.04, 0.24], [0.012, 0.3], [0, 0.3]], Lp.x, 0.23, Lp.z, 18);
      lathe(mShade, [[0.11, 0.3], [0.16, 0.5], [0.155, 0.52], [0.105, 0.32]], Lp.x, 0.23, Lp.z, 24);
      /* a low cabinet on the +x wall, closed */
      rbox(mTeakDark, T.x1 - 0.22, 0.4, 0.6, 0.42, 0.8, 1.2, 0.012);
      boxW(mBrass, T.x1 - 0.43, 0.55, 0.45, 0.004, 0.06, 0.02, 8); boxW(mBrass, T.x1 - 0.43, 0.55, 0.75, 0.004, 0.06, 0.02, 8);
      flush(thaiG);
      /* the garden: banana plants dark beyond the fence and nearer the window (the game's own: WORLD_REUSE) */
      /* (e4banana is baked to the one-metre contract, as episode 4 chapter 1 grows its own: s is the plant's height) */
      many('e4banana', [{ x: HX - 2.6, y: -0.95, z: -4.5, ry: 0.3, s: 2.8 }, { x: HX - 0.4, y: -0.95, z: -7.2, ry: 2.2, s: 3.4 }, { x: HX + 2.8, y: -0.95, z: -5.6, ry: 4.1, s: 2.6 },
        { x: HX - 6.5, y: -0.95, z: -12, ry: 1.0, s: 3.6 }, { x: HX + 5.5, y: -0.95, z: -13, ry: 3.3, s: 3.2 }], thaiG, 0.03);
    }

    /* ================================================================ THE PAINTED LIGHT (v9.4: no lamp is added): each a
       picture of light where a lamp, a tube, a screen or the street would lay it, shown by the look it belongs to */
    {
      /* the pendants: a glow under each lit shade, its warm pool on the counter or the table, the floor and the ceiling */
      for (const P of PENDANTS) if (P.on) {
        glow(P.x, P.y + 0.09, P.z, 0.55, 0xffcf90, 0.75, P.on);
        const top = P.on === 'counter' ? COUNTER.top + 0.003 : TABLE.top + 0.004;
        if (P.on === 'counter') pool(P.x, top, COUNTER.cz + 0.05, 0.9, 0.62, 0xffb870, 0.45, { look: P.on });
        pool(P.x, 0.004, P.on === 'counter' ? COUNTER.z1 + 0.6 : P.z, 2.3, 2.3, 0xffb070, 0.22, { look: P.on });
        pool(P.x, CAFE_IN.ceil - 0.012, P.z, 1.0, 1.0, 0xffc890, 0.06, { look: P.on, rx: Math.PI / 2 });
      }
      /* Darren's table's own pool rides the table (it moves with it), and the bench under the lamp */
      things.seatPool = pool(0, TABLE.top + 0.004, 0, 0.9, 0.9, 0xffb070, 0.45, { look: 'seat', parent: things.table });
      pool(BENCH.x0 + 0.27, BENCH.seat + 0.006, BENCH.cz, 0.7, 1.6, 0xffb070, 0.18, { look: 'seat' });
      pool(CAFE_IN.x1 - 0.004, 1.5, BENCH.cz, 2.2, 1.6, 0xffb070, 0.12, { look: 'seat', rx: 0, ry: -Math.PI / 2 });
      /* the counter's light on the wall behind it, the partition */
      pool(-1.25, 1.6, CAFE_IN.z0 + 0.006, 3.4, 1.8, 0xffb070, 0.12, { look: 'counter', rx: 0 });
      /* the till's small screen (its glow, before and after its model lands) */
      things.tillGlow = glow(TILL.x, TILL.y + 0.2, TILL.z - 0.05, 0.4, 0x8ab0ff, 0.35, 'till');
      /* the fridge's small blue light by its handle */
      glow(FRIDGE.x0 + 0.12, 1.75, FRIDGE.z1 + 0.02, 0.07, 0x60a0ff, 0.8, 'counter');
      /* THE STREET THROUGH THE GLASS: the lamps' white laid on the floor inside in the panes' shapes, and the café's own warmth
         thrown out across the five-foot way */
      for (const [x0, x1] of [[CAFE_IN.x0 + 0.1, -0.7], [-0.6, DOOR_FRONT.x0 - 0.05], [DOOR_FRONT.x0 + 0.05, DOOR_FRONT.x1 - 0.05]])
        pool((x0 + x1) / 2, 0.003, FZ - 0.75, x1 - x0, 1.4, 0xb8c8e0, 0.07, { map: rectTex, look: 'street' });
      pool(0, GY_WAY + 0.004, (STREET.z0 + STREET.way) / 2, 5.0, 1.9, 0xffb878, 0.14, { look: 'counter' });
      /* the street lamps: their glows and their pools on the road and the pavements */
      /* (R54: their white strong under each lamp and falling off far round it, as an LED street lamp lays it; the damp air lit round
         its head) */
      for (const L of LAMPS) { const [hx, hy, hz] = L.head, G = L.sims ? simsG : streetG;
        glow(hx, hy, hz, 1.4, 0xe8f0ff, 0.85, 'street', G);
        glow(hx, hy - 0.4, hz, 5.5, 0xc8d6f0, 0.11, 'street', G);
        pool(hx, L.py, hz, 9, 9, 0xdae6f8, 0.42, { look: 'street', parent: G });
        pool(hx, L.py + 0.002, hz, 24, 24, 0xc4d2ea, 0.13, { look: 'street', parent: G }); }
      /* (R54) THE FIVE-FOOT WAY'S OWN TUBES left on along the row at night (the café's, the coffee shop's and the minimart's have
         their own light), each its light on the way's floor, on the shutters and out onto the kerb */
      { const rr = rng(54130);
        for (const x of [-5.2, 5.2].concat(ROWB.filter(U => U.i !== 9).map(U => U.cx))) { if (rr() > 0.74) continue;
          boxW(mTubeOn, x, STREET.soffit - 0.03, 4.1, 1.2, 0.035, 0.05, 63 & ~16);
          glow(x, STREET.soffit - 0.08, 4.1, 0.9, 0xeef4ff, 0.45, 'street', streetG);
          pool(x, GY_WAY + 0.007, 4.03, 4.6, 1.9, 0xe4ecf8, 0.2, { look: 'street', parent: streetG });
          pool(x, 1.6, STREET.z0 + 0.012, 4.6, 3.0, 0xe4ecf8, 0.06, { look: 'street', parent: streetG, rx: 0 });
          pool(x, GY_ROAD + 0.008, 6.4, 5.0, 2.4, 0xd8e2f0, 0.05, { look: 'street', parent: streetG }); }
        flush(streetG); }
      /* (R54) THE FIELD'S PATH LAMPS: park lamps along the footpath at the station's foot every thirty metres, each its lantern's
         warm light on the path and the grass */
      { const W = FIELD.walk, y = FIELD.y; let acc = 12;
        for (let i = 0; i < W.length - 1; i++) { const a = W[i], b = W[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / L, nz = -(b[0] - a[0]) / L;
          for (; acc < L; acc += 30) { const x = a[0] + (b[0] - a[0]) * acc / L + nx * 1.5, z = a[1] + (b[1] - a[1]) * acc / L + nz * 1.5;
            lathe(mPipeBlack, [[0.08, 0], [0.08, 0.3], [0.055, 0.4], [0.05, 3.8], [0.06, 3.84]], x, y, z, 8);
            boxW(mTubeOn, x, y + 4.0, z, 0.26, 0.3, 0.26, 63); rbox(mPipeBlack, x, y + 4.19, z, 0.4, 0.08, 0.4, 0.02);
            glow(x, y + 4.0, z, 1.1, 0xfff0d8, 0.7, 'street', streetG); glow(x, y + 3.6, z, 4.5, 0xffe6c4, 0.1, 'street', streetG);
            pool(x, y + 0.012, z, 11, 11, 0xffe4c0, 0.3, { look: 'street', parent: streetG }); }
          acc -= L; }
        flush(streetG); }
      /* (R54) THE CITY'S GLOW on the field: a Singapore night's sky, lit from under by the city, lays a faint light on open grass */
      pool(62, GY_KERB + 0.008, 84, 170, 140, 0x98a890, 0.05, { look: 'clouds', parent: streetG });
      /* (R54) THE STATION'S LIGHT spilt onto the field along its south side, and onto its footpath */
      pool(0, 0.016, -STN.wall - 7.5, 2 * STN.end + 10, 15, 0xd8e2f0, 0.08, { map: rectTex, look: 'street', parent: stnG });
      /* (R54) THE CHURCH LIT: its face toward the field washed by its floodlights, its cross lit on the gable end */
      pool(91, GY_KERB + 7.0, 107.9, 72, 15, 0xffe4c4, 0.08, { look: 'street', parent: streetG, rx: 0, ry: Math.PI });
      /* (the cross between its windows' columns, under its roof's edge) */
      { const cx = 61.9, cy = GY_KERB + 12.0, Z = 107.86;
        vquadZ(mTubeOn, Z, cx - 0.2, cx + 0.2, cy - 1.9, cy + 1.9, -1, true); vquadZ(mTubeOn, Z - 0.005, cx - 1.0, cx + 1.0, cy + 0.5, cy + 0.9, -1, true);
        glow(cx, cy, Z - 0.3, 6.0, 0xf4f6ff, 0.22, 'street', streetG); flush(streetG); }
      /* (R52) THE COFFEE SHOP's tubes' light on its floor, its white light out over its five-foot way and onto the road; the
         minimart's glass lit onto its five-foot way */
      for (const [x, , z] of things.kopiTubes) pool(x, GY_WAY + 0.008, z, 3.0, 2.6, 0xe8f2ff, 0.18, { look: 'kopi', parent: streetG });
      pool(-13.0, GY_WAY + 0.006, 4.05, 10.4, 1.9, 0xe8f2ff, 0.22, { look: 'kopi', parent: streetG });
      pool(-13.0, GY_ROAD + 0.007, 8.0, 12.0, 6.0, 0xd8e4f0, 0.12, { look: 'kopi', parent: streetG });
      pool(ROWB[9].cx, GY_WAY + 0.006, 4.05, 5.0, 1.9, 0xf0f6ff, 0.2, { look: 'street', parent: streetG });
      /* the back lane's ONE lamp over the café's back door: a caged bulkhead, its glow, its pool on the lane and the bin, and
         on the wall round it */
      { const Lm = LANE.lamp;
        rbox(mACside, Lm.x, Lm.y, Lm.z, 0.26, 0.16, 0.12, 0.03);
        boxW(mBulbOn, Lm.x, Lm.y, Lm.z - 0.062, 0.2, 0.1, 0.002, 2);
        for (let b = 0; b < 4; b++) bar(mPipeBlack, [Lm.x - 0.1 + b * 0.066, Lm.y - 0.06, Lm.z - 0.07], [Lm.x - 0.1 + b * 0.066, Lm.y + 0.06, Lm.z - 0.07], 0.004, 4);
        flush(laneG);
        glow(Lm.x, Lm.y, Lm.z - 0.1, 0.9, 0xdce8ff, 0.8, 'lane', laneG);
        pool(Lm.x - 0.4, LANE.y + 0.008, LANE.z1 - 1.2, 4.6, 3.2, 0xd0dcf0, 0.3, { look: 'lane', parent: laneG });
        pool(Lm.x, 1.6, LANE.z1 - 0.035, 3.6, 3.4, 0xd0dcf0, 0.14, { look: 'lane', parent: laneG, rx: 0, ry: Math.PI }); }
      /* THAILAND: the lamp's glow, its warmth on the floor, the wall behind it and the ceiling; the altar's two candles
         (soft flames, their warmth on the lacquer) */
      { const Lp = THAI.lamp, A = THAI.altar;
        glow(Lp.x, Lp.y - 0.08, Lp.z, 0.9, 0xffc080, 0.7, 'thai', thaiG);
        pool(Lp.x + 0.2, 0.006, Lp.z, 2.6, 2.6, 0xffa860, 0.3, { look: 'thai', parent: thaiG });
        pool(THAIRM.x0 + 0.006, 1.2, Lp.z, 2.4, 2.2, 0xffa860, 0.22, { look: 'thai', parent: thaiG, rx: 0, ry: Math.PI / 2 });
        pool(Lp.x + 0.6, THAIRM.ceil - 0.006, Lp.z, 2.6, 2.6, 0xffa860, 0.14, { look: 'thai', parent: thaiG, rx: Math.PI / 2 });
        pool(HX, 1.3, THAIRM.z0 + 0.006, 3.4, 2.2, 0xffa860, 0.12, { look: 'thai', parent: thaiG, rx: 0 });
        const flameTex = (() => { const [c, x] = wCanvas(32, 64);
          const g = x.createRadialGradient(16, 44, 1, 16, 40, 22); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(0.35, 'rgba(255,190,90,0.95)'); g.addColorStop(1, 'rgba(255,120,30,0)');
          x.fillStyle = g; x.beginPath(); x.moveTo(16, 2); x.quadraticCurveTo(30, 40, 16, 62); x.quadraticCurveTo(2, 40, 16, 2); x.fill(); return tex(done(THREE, c, false)); })();
        for (const s of [-1, 1]) { const fm = new THREE.SpriteMaterial({ map: flameTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(fm);
          const fl = new THREE.Sprite(fm); fl.position.set(A.x + s * 0.3, 0.935, A.z + 0.15); fl.scale.set(0.02, 0.04, 1); thaiG.add(fl); pools.push({ q: fl, m: fm, o0: 1, look: 'thai' });
          glow(A.x + s * 0.3, 0.935, A.z + 0.15, 0.26, 0xffb060, 0.8, 'thai', thaiG); }
        pool(A.x, 1.1, THAIRM.z0 + 0.007, 1.3, 1.0, 0xffa050, 0.16, { look: 'thai', parent: thaiG, rx: 0 }); }
    }

    /* ================================================================ THE LOOKS of the world (the head's PRESETS, by name):
       what each shows of the painted light. The world follows the sky by itself (the scene's background is a preset's
       `bg`); `worldLook(name)` forces one; `worldLight(what, k)` sets one light from a film or the play (null gives it back) */
    const LOOKS_ON = {
      /* (R52: `kopi` the coffee shop at the row's end, open late and open again at first light; `dawn` the first light's own) */
      CAFE:   { counter: 1, seat: 1, till: 1, street: 1, kopi: 1, dawn: 0, lane: 1, thai: 0, city: 1, clouds: 1 },
      STREET: { counter: 1, seat: 1, till: 1, street: 1, kopi: 1, dawn: 0, lane: 1, thai: 0, city: 1, clouds: 1 },
      LANE:   { counter: 1, seat: 1, till: 1, street: 1, kopi: 1, dawn: 0, lane: 1, thai: 0, city: 1, clouds: 1 },
      THAI:   { counter: 0, seat: 0, till: 0, street: 0, kopi: 0, dawn: 0, lane: 0, thai: 1, city: 1, clouds: 0 },
      FIRST:  { counter: 1, seat: 0.6, till: 1, street: 0.35, kopi: 1, dawn: 1, lane: 0.6, thai: 0, city: 1.35, clouds: 0 }
    };
    let lookNameW = 'CAFE';
    const lookOver = {};
    function lightK(what) { const L = LOOKS_ON[lookNameW] || {}; return lookOver[what] != null ? lookOver[what] : (L[what] != null ? L[what] : 1); }
    function worldLook(name) {
      if (!LOOKS_ON[name]) return false;
      lookNameW = name;
      for (const p of pools) if (p.look) { const k = lightK(p.look); p.m.opacity = p.o0 * k; p.q.visible = k > 0.001; }
      for (const L of looked) if (L) { const k = lightK(L.look); L.q.visible = L.on ? k > 0.5 : k <= 0.5; }
      if (things.tillScreen) things.tillScreen.emissiveIntensity = 0.9 * lightK('till');
      /* (R54: the city's painted night, lighter at first light: each material's own colour times the look's, so a plain-coloured
         one (a roof, a lift's room) keeps its colour; a bare setScalar turned them white) */
      for (const [m, c0] of cityMats) m.color.copy(c0).multiplyScalar(lightK('city'));
      return true;
    }
    function worldLight(what, k) { if (k == null) delete lookOver[what]; else lookOver[what] = k; worldLook(lookNameW); }
    const BG_OF = Object.fromEntries(Object.entries(PRESETS).map(([n, P]) => [P.bg, n]));

    /* ================================================================ THE WALL CLOCK (the plan's 3: it reads 10:12 to 10:57
       across the tug of war). THINGS' clock carries its two hands as nodes of their own (`hourHand`, `minuteHand`, each drawn
       pointing at 12); the moment it lands each is hung on a pivot at the face's middle (where its own bounds say the
       centre is), so a turn about the face's axis sweeps it clockwise. `wallClockAt('10:14')` sets them; a time set before
       it lands is kept and laid on as it lands */
    let clockText = '10:12';
    const CLOCKHANDS = { hour: null, minute: null };
    function clockHands(m) {
      m.updateMatrixWorld(true);
      for (const [k, re] of [['hour', /hour/i], ['minute', /minute/i]]) {
        let node = null; m.traverse(q => { if (!node && re.test(q.name || '')) node = q; });
        if (!node) { console.warn('e5c2 world: the clock has no ' + k + ' hand node'); continue; }
        const bb = new THREE.Box3().setFromObject(node), inv = new THREE.Matrix4().copy(m.matrixWorld).invert();
        /* the face's centre in the model's own frame: the hand's width centred on x 0, its pivot at y 0.150 (the script's),
           its depth the hand's own */
        const c = new THREE.Vector3(0, 0.15, 0).applyMatrix4(m.matrixWorld);
        const z = bb.getCenter(new THREE.Vector3()); const piv = new THREE.Group(); piv.name = k + ' pivot';
        const cl = c.clone(); cl.applyMatrix4(inv); const zl = z.clone().applyMatrix4(inv); piv.position.set(cl.x, cl.y, zl.z);
        m.add(piv); piv.updateMatrixWorld(true); piv.attach(node); CLOCKHANDS[k] = piv;
      }
      wallClockAt(clockText);
    }
    function wallClockAt(text) {
      clockText = text;
      const mm = /^(\d+):(\d+)$/.exec(String(text)); if (!mm) return;
      const h = +mm[1], m = +mm[2];
      if (CLOCKHANDS.minute) CLOCKHANDS.minute.rotation.z = -2 * Math.PI * m / 60;
      if (CLOCKHANDS.hour) CLOCKHANDS.hour.rotation.z = -2 * Math.PI * ((h % 12) + m / 60) / 12;
    }

    /* ================================================================ THE WORLD'S OWN TICK: run by the renderer before each
       drawing of the scene, so it sees the lens the frame is drawn from, in play and in a film alike: each place drawn only
       while the lens can see it, and the look following the sky */
    const _camW = new THREE.Vector3();
    function worldTick(cam) {
      cam.getWorldPosition(_camW);
      const thai = _camW.x > 150;
      thaiG.visible = thai; cafeG.visible = streetG.visible = simsG.visible = mrtG.visible = !thai;
      /* (R54: the city to the horizon stands 157 m from the lens, as the sky does) */
      cityRing.position.set(_camW.x, 0, _camW.z);
      laneG.visible = !thai && (_camW.z < CAFE_IN.z0 - 0.05 || _camW.x > STREET.x1 - 0.5);
      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
    }
    /* (R50's code review, F1: a hook let go only while it is the HEAD of the chain. rebuildStage builds the next chapter with no
       frame after the last one's dispose, so the next chapter wraps a dead hook; the old test, `!== prevBR`, then set the
       chain back past the NEW chapter's hook at its first frame: arriving from episode 5 chapter 1, this world stopped
       following its lens after one frame (dbg-hookchain, measured). Episode 4 chapter 5's test, `=== its own`; and dispose
       gives it back while it is the head (d_play.js)) */
    const prevBR = scene.onBeforeRender;
    const worldBR = function (r, s, cam, rt) {
      if (!alive) { if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR; return prevBR.call(this, r, s, cam, rt); }
      try { worldTick(cam); } catch (e) { console.warn('e5c2 worldTick', e); }
      return prevBR.call(this, r, s, cam, rt);
    };
    scene.onBeforeRender = worldBR;
    worldLook('CAFE');

    /* ---------------------------------------------- the things the films and the play turn (each a pure setting of its
       argument, so a film's track can drive it from its own clock: v6.4) */
    const doorTo = (piv, deg) => { if (piv) piv.rotation.y = deg * DEG; };
    function frontDoor(k) { doorTo(things.frontDoorPivot, k * 95); things.frontDoorSolid.position.y = k > 0.05 ? -5 : 1.2; }      // opens out onto the five-foot way
    function storeDoor(k) { doorTo(things.storeDoorPivot, -k * 95); things.storeSolid.position.y = k > 0.05 ? -5 : 1.1; }           // swings into the store
    function backDoor(k) { doorTo(things.backDoorPivot, -k * 100); }                                                               // opens out into the lane
    /* Darren's table, moved by the first order: 0 where it stands before the bench, 1 slid clear toward the window (its
       cups and its pool with it, its collision with it) */
    function worldTableAt(k) {
      const x = lp(TABLE.x, TABLE.away.x, c01(k)), z = lp(TABLE.z, TABLE.away.z, c01(k));
      things.table.position.set(x, 0, z); things.tableSolid.position.set(x, TABLE.top / 2, z);
      /* (his own chair pushed back with it, so the floor before the bench is clear for Darren to lie on: R20, photographed with
         his arm under it) */
      const u = c01(k), cx = HIS_CHAIR.x - 0.30 * u, cz = HIS_CHAIR.z + 0.15 * u, cr = HIS_CHAIR.ry + 0.35 * u;
      if (things.hisChair) { things.hisChair.position.set(cx, 0, cz); things.hisChair.rotation.y = cr; }
      if (things.hisChairSolid) { things.hisChairSolid.position.set(cx, things.hisChairSolid.position.y, cz); things.hisChairSolid.rotation.y = cr; }
    }
    /* ================================================================ CLOSING UP (build 13, R43): THE TWO CHAIRS STILL DOWN put up
       on their tables, as the other three tables' are (seat flat on the top, legs up: their own `done`), and THE TWO COFFEES'
       places. `chairUp(name, k)`: 0 where it stands on the floor, 1 up on its table; between, it rises in an arc and turns over
       (its model about the group's own base: no hand drawn, R17); its collision taken off the floor as it goes up (reblock,
       d_play.js: the engine reads the list in place) and put back as it comes down. The table each goes on, and the side */
    const CHAIRUP = { t6chair: { table: TABLES.find(T => T.name === 't6'), side: -1 }, windowChair: { table: TABLES.find(T => T.name === 'window'), side: -1 } };
    for (const k in CHAIRUP) { const g = things[k]; CHAIRUP[k].home = { x: g.position.x, y: g.position.y, z: g.position.z, ry: g.rotation.y }; CHAIRUP[k].k = 0; }
    function chairUp(name, k) {
      const C = CHAIRUP[name], g = things[name]; if (!C || !g) return;
      const u = c01(k), H = C.home, T = C.table, m = g.userData.model;
      const ux = T.x, uz = T.z + C.side * UP_OFF;
      /* (turned as the café's other chairs up are, `side` > 0 facing 0, else half a turn, so its back hangs over the table's
         edge and never through its top: photographed, the first try left the window chair's back through the marble) */
      const uRy = C.side > 0 ? 0 : Math.PI;
      /* (R48's debug, build 13: put up as a person puts a chair up, its every point measured against its table at each twentieth
         of the lift: drawn out from under the table's edge, raised clear, turned over above the top about its own middle, set
         down on its seat. The old arc turned it about its feet as it came across, and its seat and back went through the
         marble for a fifth of the lift. A chair turned about its middle (PIV) reaches 0.1 m under that middle's height at most) */
      const dx = H.x - T.x, dz = H.z - T.z, dl = Math.hypot(dx, dz) || 1;
      const sA = smo(c01(u / 0.3)), sB = smo(c01((u - 0.1) / 0.35)), sH = smo(c01((u - 0.35) / 0.4)), sF = smo(c01((u - 0.3) / 0.45)), sD = smo(c01((u - 0.75) / 0.25));
      const PIV = 0.43, CLEAR = TABLE.top + 0.12, REST = TABLE.top + CHAIR_SEAT + 0.002 - 2 * PIV;
      const ox = H.x + dx / dl * 0.14 * sA, oz = H.z + dz / dl * 0.14 * sA;
      g.position.set(lp(ox, ux, sH), lp(lp(H.y + 0.06 * sA, CLEAR, sB), REST, sD), lp(oz, uz, sH));
      g.rotation.y = H.ry + angTo(H.ry, uRy) * sH;
      if (m) {
        /* (its seat's top onto the table's at the end, as the others are laid: CHAIR_SEAT; the turn about the middle carries it
           2 PIV up inside its group, so the group stands at REST) */
        const th = Math.PI * sF;
        m.rotation.x = th; m.position.y = PIV - PIV * Math.cos(th); m.position.z = -PIV * Math.sin(th);
      }
      const s = things[name + 'Solid'];
      if (s && (u > 0.5) !== (C.k > 0.5)) { if (typeof reblock === 'function') reblock(s, u > 0.5); }
      C.k = u;
    }
    /* THE TWO COFFEES (things.cupDarren, things.cupHis: each a saucer with its cup): on his table, in its group (where the films
       have always had them); on the counter by the till as play begins (Darren made them: closing up); or carried (hidden: the
       play floats its own two, R17). `cupsAt('table' | 'counter' | 'carried')` */
    const CUPS_HOME = { d: things.cupDarren.position.clone(), h: things.cupHis.position.clone() };
    const CUPS_COUNTER = { d: [-1.635, COUNTER.top + 0.001, -4.36], h: [-1.625, COUNTER.top + 0.001, -4.6] };
    let cupsWhere = 'table';
    function cupsAt(where) {
      const counterG = things.counter.parent || world;
      for (const [c, k] of [[things.cupDarren, 'd'], [things.cupHis, 'h']]) {
        if (where === 'counter') { if (c.parent !== counterG) counterG.add(c); c.position.set(CUPS_COUNTER[k][0], CUPS_COUNTER[k][1], CUPS_COUNTER[k][2]); c.visible = true; }
        else { if (c.parent !== things.table) things.table.add(c); c.position.copy(CUPS_HOME[k]); c.visible = where !== 'carried'; }
      }
      cupsWhere = where;
    }
    /* THE LIGHT OVER THE COUNTER FLICKERING (build 13, R37: the café wrong once it has him): its painted pools dip and catch,
       `secs` long, and are given back (worldLight; the bulbs themselves stay as they are) */
    const flick = { t: -1, secs: 0 };
    function flicker(secs) { flick.t = 0; flick.secs = Math.max(0.3, +secs || 1.2); }
    function flickTick(wdt) {
      if (flick.t < 0) return;
      flick.t += wdt || 0;
      if (flick.t >= flick.secs) { flick.t = -1; worldLight('counter', null); return; }
      const t = flick.t, k = 0.25 + 0.75 * (Math.sin(t * 37) > 0.2 ? 1 : 0.15) * (0.6 + 0.4 * Math.sin(t * 11.3));
      worldLight('counter', Math.max(0.12, Math.min(1, k)));
    }
    frontDoor(0); storeDoor(0); backDoor(0); worldTableAt(0); wallClockAt('10:12'); cupsAt('counter');

    /* ================================================================ THE AMULET, THE GLASS AND THE PARCEL (the plan's 5, beat 6;
       its 8): Darren's Yin amulet (THINGS' w52amulet, 0.105 tall) stands on the lower board of the owner's shelf by the till
       until he brings it to the table; set on the table it lies on its back between them. The glass of water he brings
       (w52glass) on the table by Darren once he sits. Ending A's parcel: the amulet wrapped in a paper napkin, a small white
       bundle made in code (a few rounded shapes, the napkin's paper white). The heights are the boards' and the table's own
       tops, measured (tools/probes/e5c2top.mjs: the shelf's boards 1.415 and 1.775, the table 0.754) */
    const SET = { shelfLow: 1.415, shelfTop: 1.775, table: 0.754 };
    things.amulet = stand('w52amulet', SHELF.x, SET.shelfLow, -4.62, Math.PI / 2, { parent: cafeG });
    things.amulet.name = "Darren's Yin amulet";
    /* THE WATER IN THE GLASS (build 6: the glass on the table was the café's empty tumbler, and the one he carries a plain
       cylinder): a column of clear water inside w52glass, measured (0.10 tall, its thick foot to 0.012, its inside 0.0275 across
       at the foot to 0.033 at 0.072), its top the water's surface; one look for both glasses */
    const mWater = M({ color: 0xd6e9ef, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.38, depthWrite: false });
    function glassWater(g) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.0325, 0.0272, 0.06, 28, 1, false), mWater);
      w.position.set(0, 0.042, 0); w.renderOrder = 2; w.name = 'the water in the glass'; owned.push(w.geometry); g.add(w); return w;
    }
    /* (build 9, measured: tools/probes/e5c2talk.mjs GLASS: at TABLE.x + 0.16 Darren's talking hand went 3.6 cm into it at 35
       moments of his take, and his own phone in ending B lay 2.8 cm from its foot, under it; on the table's middle line his
       nearest hand is 10.4 cm clear over every take he sits in (talking, resting, dozing), his phone 14 cm off) */
    things.glassT = stand(WK.glass, TABLE.x, SET.table + 0.001, TABLE.z - 0.14, 0, { parent: cafeG, done: (m, g) => glassWater(g) });
    things.glassT.name = 'the glass of water (on the table)'; things.glassT.visible = false;
    /* (R20's pictures: a parcel made in code read as a grey block. The amulet stands instead on a clean paper napkin, THINGS'
       w52napkin folded again to three fifths of its square, which fits the top board's one clear gap between the plates and the
       books, measured: z -4.74 to -4.88) */
    things.parcel = stand('w52napkin', TABLE.x + 0.06, SET.table + 0.001, TABLE.z + 0.04, 0.5, { parent: cafeG, done: (m) => { m.scale.x *= 0.6; m.scale.z *= 0.6; } });
    things.parcel.name = 'the napkin under the amulet'; things.parcel.visible = false;
    /* where the amulet is: 'shelf' (the lower board by the till), 'table' (on its back between them), 'top' (the top board,
       away from everything), 'none' (in the bin, or away); the parcel likewise ('table', 'top', 'none') */
    function amuletAt(where) { const a = things.amulet; if (!a) return;
      a.visible = where !== 'none';
      if (where === 'table') { a.position.set(TABLE.x + 0.06, SET.table + 0.011, TABLE.z + 0.06); a.rotation.set(-Math.PI / 2, 0, 0.5); }
      /* (R127, 10 Dec 2026: "when putting the amulet back on the shelf, it also clips into other objects": at x -2.395 it stood
         flush against the wooden box's side and came down past the box's lid (tools/probes/e5c2shelf.mjs MAP=top: the box
         z -4.96..-4.835, its lid out to x -2.347; the plates from z -4.766); here, 7 cm forward and 1 cm toward the plates,
         4 mm clear of everything at rest and all the way down from 12 cm above) */
      else if (where === 'top') { a.position.set(SHELF.x + 0.07, SET.shelfTop, -4.80); a.rotation.set(0, Math.PI / 2, 0); }
      else { a.position.set(SHELF.x + 0.005, SET.shelfLow, -4.62); a.rotation.set(0, Math.PI / 2, 0); } }
    /* the napkin with the amulet standing on it: on the table, or up on the top board (the amulet's own place set with it) */
    function parcelAt(where) { const g = things.parcel, a = things.amulet; g.visible = where !== 'none'; if (where === 'none') return;
      if (where === 'table') { g.position.set(TABLE.x + 0.06, SET.table + 0.001, TABLE.z + 0.04); g.rotation.set(0, 0.5, 0); g.scale.set(1, 1, 1); }
      /* (R127: on the crowded top board the napkin lay under the wooden box's corner: folded again into a strip, 9 by 5 cm,
         square to the board, in the one clear gap between the box and the plates, the amulet standing on it) */
      else { g.position.set(SHELF.x + 0.05, SET.shelfTop + 0.001, -4.80); g.rotation.set(0, 0, 0); g.scale.set(0.84, 1, 0.463); }
      if (a) { a.visible = true; a.position.set(where === 'table' ? g.position.x : SHELF.x + 0.07, g.position.y + 0.003, g.position.z); a.rotation.set(0, Math.PI / 2, 0); } }
    function glassOn(on) { if (things.glassT) things.glassT.visible = !!on; }
    amuletAt('shelf');

    /* ================================================================ WHERE EACH PHASE PUTS HIM AND THE PEOPLE (the
       plan's 5: each phase a save, a Continue lands at its start). `at` is where he stands at the phase's start; a person's
       station is where that person is while the phase is played (y: a seat's height; `lie`: lying on his side on the bench,
       his head at the bench's -z end, BENCH.head; null: not in the place) */
    /* (4 Dec 2026, R20, measured against the bench, tools/probes/e5c2bench.mjs: at (x0 + x1) / 2 + 0.03 his back stood 7 cm into
       the backrest and his heels 5 to 9 cm into its front. His hips 14 cm forward of that, at 2.14, clear both: the back
       4 to 10 cm off the backrest in every take he sits in, the heels 5 to 9 cm in front of the bench) */
    const DARREN_SIT = { x: (BENCH.x0 + BENCH.x1) / 2 - 0.11, z: BENCH.cz, ry: -Math.PI / 2, y: BENCH.seat, sit: true };
    /* (Meshy's lying take lays both his arms out on the floor, 1.1 m hand to hand: between the bench's front (x 2.0) and his own
       chair (x 0.88, z -1.67..-1.23) his middle at x 1.45, 20 cm further toward the bench's head end than the chair, so his
       left arm passes behind the chair: R20, measured and photographed) */
    const FLOOR_LIE = { x: 1.45, z: -1.68 };
    /* (his body lying is solid to the player: a box over him while he lies on the floor, put away when he does not) */
    things.darrenSolid = solidBox(0.62, 1.2, 1.85, FLOOR_LIE.x, -5, FLOOR_LIE.z + 0.08);
    const STATION = {
      safe:  { at: { x: WORLD_AT.stand.x, z: WORLD_AT.stand.z, ry: WORLD_AT.stand.ry }, darren: DARREN_SIT },
      /* (LYING ON THE FLOOR before the bench, where the table stood (R20, measured: the bench's 32 cm seat holds no lying take of
         Meshy's; each hung off its front or went through its backrest by 9 to 73 cm). FLOOR_LIE his hips' spot */
      /* (he stands at Darren's head, on the side away from the bench, his head at his feet's end of the floor: R20) */
      tug:   { at: { x: 0.8, z: -2.55, ry: -2.0 }, darren: { x: FLOOR_LIE.x, z: FLOOR_LIE.z, ry: -Math.PI / 2, y: 0, lie: true } },
      /* (build 13, closing up: he at the door; Darren behind his counter, between the espresso machine and the cake case,
         facing the café, standing) */
      close: { at: { x: WORLD_AT.door.x, z: WORLD_AT.door.z, ry: WORLD_AT.door.ry }, darren: { x: -1.0, z: -5.3, ry: 0, y: 0 } },
      sit:   { at: { x: WORLD_AT.stand.x, z: WORLD_AT.stand.z, ry: WORLD_AT.stand.ry }, darren: DARREN_SIT },
      ask:   { at: { x: HIS_CHAIR.x - 0.02, z: HIS_CHAIR.z, ry: -Math.PI / 2 }, darren: DARREN_SIT },
      open:  { at: { x: WORLD_AT.stand.x, z: WORLD_AT.stand.z, ry: WORLD_AT.stand.ry }, darren: DARREN_SIT },
      /* (Thailand: Grandmaster Pho on his cushion, facing +z; the call's phone sees him from 1.2 m) */
      thai:  { pho: { x: CUSHION.x, z: CUSHION.z, ry: 0 } }
    };
    /* THE FILMS' PLACES (the plan's 10; WORLD.md names each and what it sees): an eye and the point it looks at */
    const FILMPLACE = {
      outside: { eye: [0.4, GY_ROAD + 1.6, 9.2], at: [1.2, 1.3, 3.0] },             // the opening: the café's last lights from the road
      door:    { eye: [1.6, GY_WAY + 1.55, 6.0], at: [1.6, 1.45, 3.0] },            // the opening: the sign turned to CLOSED, from the five-foot way
      inside:  { eye: [HIS_CHAIR.x, 1.2, HIS_CHAIR.z], at: [2.25, 1.0, BENCH.cz] },  // his eyes in his chair, on Darren across the table
      cups:    { eye: [TABLE.x - 0.65, 1.05, TABLE.z + 0.39], at: [TABLE.x + 0.0, 0.78, TABLE.z + 0.22] },   // the cup rattling on its saucer (Darren's cup; the shot moved with it, build 4)
      floor:   { eye: [-0.45, 0.92, -3.95], at: [2.2, 0.55, BENCH.cz] },             // the call: on the floor, his back to the counter
      tug:     { eye: [1.12, 1.1, -2.05], at: [2.2, 0.62, BENCH.head] },             // kneeling by Darren's head (the clock over him)
      phone:   { eye: [HX, 0.95, 0.4], at: [HX, 0.92, -0.8] },                       // Thailand: what the phone sees of Grandmaster Pho
      tap:     { eye: [TAP.x, EYE, -5.35], at: [TAP.x, 1.0, TAP.z] },                // behind the counter at the sink
      till:    { eye: [-1.1, EYE, -3.2], at: [-2.4, 1.4, -4.6] },                    // the till and the owner's shelf beside it
      window:  { eye: [WINDOW_SEAT.x, 1.2, WINDOW_SEAT.z], at: [-9.0, 6.4, 20.0] },  // ending A: at the window, the station on the right across the field
      lane:    { eye: [3.6, GY_LANE + 1.6, -11.6], at: [1.0, 1.0, LANE.z1] },       // ending C: the back lane, the back door, the bin under the one lamp
      backdoor:{ eye: [1.55, 1.6, -7.2], at: [0.6, 0.5, -9.0] },                      // ending C: through the store to the back door
      bus:     { eye: [BUS.x - SIMS.n[0] * 1.2 + SIMS.d[0] * 3.2, GY_KERB + 1.62, BUS.z - SIMS.n[1] * 1.2 + SIMS.d[1] * 3.2], at: [SIMS.o[0] - SIMS.n[0] * 3, 1.2, SIMS.o[1] - SIMS.n[1] * 3] }, // ending D: at the bus stop on Sims Avenue, looking back to the junction
      glass:   { eye: [-1.15, GY_WAY + 1.6, 4.3], at: [-1.9, 0.35, -3.9] }            // ending D: back through the glass, Darren on the floor by the till
    };
    /* where the walk test starts from (the spawn and each phase's own place), what he may walk in (the café, behind the
       counter included: stage.keepIn), the grounds (one: the café's floor) */
    const ARRIVALS = [{ what: 'the spawn (closing up, inside the door)', x: STATION.close.at.x, z: STATION.close.at.z }, { what: 'keep him safe (up from his chair)', x: STATION.safe.at.x, z: STATION.safe.at.z },
      { what: 'the tug of war (by his head)', x: STATION.tug.at.x, z: STATION.tug.at.z },
      { what: 'the tap (behind the counter)', x: TAP.x, z: -5.35 }, { what: 'the window table', x: WINDOW_SEAT.x + 0.5, z: WINDOW_SEAT.z - 0.3 }];
    const KEEP = { what: 'the café (behind the counter included)', minX: CAFE_IN.x0, maxX: CAFE_IN.x1, minZ: CAFE_IN.z0, maxZ: CAFE_IN.z1 };
    const GROUNDS = [];
    /* (R52: the street now runs 100 m and more from the café, so the sky stands WHERE THE LENS IS, in play and in a film alike: a
       dome of 150 m left at the origin was cut by the far plane at 160 m once the lens was 10 m off it, its cut part drawn as a
       dark disc in every view looking north; Thailand keeps its own) */
    function worldSkyAt() { return yaw.position.x > 150 ? { x: HX, z: 0 } : { x: yaw.position.x, z: yaw.position.z }; }
    /* (the world's hotspots are the play's: c_play.js hotspots) */
    function worldHotspots(list) { return list; }
    const WORLD = { things, look: worldLook, light: worldLight, clock: wallClockAt, frontDoor, storeDoor, backDoor, tableAt: worldTableAt, amuletAt, parcelAt, glassOn, SET, binLid,
                    chairUp, cupsAt, flicker, flickTick, cups: () => cupsWhere,
                    trainsAt, trainCues, trainFilm, trainFilmT: () => trainFilmT, trainT: () => trainT, MRT, STN, stnW, stnL, extrasAt, extrasT, extrasRead,
                    trafficCues, trafficRead,
                    place: { CAFE_IN, STORE, COUNTER, BACKBAR, FRIDGE, BENCH, TABLE, HIS_CHAIR, WINDOW_SEAT, CLOCK, TILL, SHELF, TAP, STREET, SIMS, LANE, BUS, KOPI, THAIRM, CUSHION, THAI },
                    state: () => ({ look: lookNameW, over: Object.assign({}, lookOver), clock: clockText, waiting: [...waiting], hands: !!CLOCKHANDS.minute }) };

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as episode 4 and
       episode 5 chapter 1 have them) */
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function noMip(THREE, t) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v30.0/parts/c_cast.js)
       Begun by WORDS (M1) as the skeleton's cast; CAST (M3) lands Darren's own body (p52darren) and PLAY swaps it in, and
       the FILMS and PLAY pieces pose them. ONE BODY EACH, so nothing is cast twice (two bodies of one man cost a phone twice
       and drift apart). Each is a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the
       play's wall clock (take, hold, rest, talk):
         cast.pho     Grandmaster Pho SEATED cross-legged on his cushion in his room in Thailand, in his look D (Chad's pick,
                      v24.52: "unlit, except for the robe"), as episode 5 chapter 1 seats him at Grace's table: framed head
                      and shoulders on the call, his hands never in the picture (the plan's 4: R17)
         cast.darren  DARREN (the plan's 4), his own body (p52darren, made here at Meshy, R12): seated on the bench, lying on
                      it, sitting up; his takes Meshy's own on his own rig
       Nobody is a block figure: a body is not drawn at all until its model has landed (v21.16). */

    /* ---------------------------------------------------------------- GRANDMASTER PHO'S LAWS, copied from episode 5
       chapter 1 as it stands (assemble.py pins its sha1), itself copied from episode 4 chapter 5: his robe's flecks, his
       posture numbers, his look D, the dark specks painted over his robe's cover (its R33), and chapter 3's numbers for him
       seated cross-legged */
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

    /* ---------------------------------------------------------------- A BODY'S ELBOW LIFT (episode 5 chapter 1's R104, which
       its people's machinery lays after the shoulders' hold and takes off before the mixer: copied with it). Each forearm
       turned up about its own elbow's hinge, the hand carried as the take holds it, no hand, wrist or finger bone touched
       (R35 to R37); laid only on a body given `P.lift5` (liftInit5): nobody here yet */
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
    /* GRANDMASTER PHO SEATED CROSS-LEGGED on his cushion in Thailand: chapter 3's hall seat, its numbers (CROSS) and its
       cloth (w3pholap, a declared reuse), as episode 5 chapter 1 seats him. The cushion in his room is built to this height
       (b_world.js CUSHION.top, chapter 1's 0.12 m) */
    const CUSHION_TOP = 0.12;
    { const S0 = at0('thai', 'pho');
      cast.pho = mkPerson('pho', S0.x, S0.z, S0.ry, { y: CUSHION_TOP, take: 'Sit_to_Stand_Transition_M', centre: true,
        win: { Sit_to_Stand_Transition_M: [0.02, 0.3, PHO_BREATH] }, seat: { y: 0, over: CROSS.hips, takes: /^Sit/ }, skins: have('phohf') ? { 0: 'phohf' } : false, look: lookD, blobW: 1.05, blobD: 0.85,
        talk: 'Sitting_Answering_Questions', headDamp: PHO_TALK_HEAD, cross: CROSS });
      cast.pho.home = { x: S0.x, z: S0.z, ry: S0.ry, y: CUSHION_TOP }; }
    /* DARREN (the plan's 4; R8, "Darren but no apron"; R12, his second body made from the clean picture, every take Meshy's
       own on his own rig, NO finger bones, played as they come; his hair smoothed here: people/hairsmooth.mjs MODE=radial,
       masters/v30.0/people/RECORD.md). SEATED on the bench by his own body (episode 5 chapter 1's seatDown, as Grace on her
       sofa): his group on the floor, each sitting take set down by his skin onto the bench's top (BENCH.seat), his soles on
       the floor. LYING on his side on it (Lie_Side): his group on the bench's top, the take turned so his head lies at the
       bench's -z end (BENCH.head) and set down by the lowest of his skin (darrenLie). His full body within 2.2 m and in close
       shots (v26.5); no code pass on his hands (`ht` null: R43 of e5c1) */
    const DARREN_SITS = /^(Sit_Rest|Chair_Sit_Idle_M|Sitting_Answering_Questions|TalkRest|Taken|Taken2|Sit_and_Doze_Off)$/;
    const DARREN_REST = 'Chair_Sit_Idle_M';
    /* (v35.0, R291) HIS FULL BODY IS THE ONE WHOSE FACE MOVES, `p52darrenhf` (c_zface.js); where its file is not in the build, the full body as it was */
    const FULL52 = have('p52darrenhf') ? 'p52darrenhf' : 'p52darrenh';
    /* (R20, measured against the bench: Meshy's Chair_Sit_Idle_M is upright with his hands on his thighs only in its first
       second and a half; from 2 s to 9 s he hunches forward with a hand raised. His rest is that first stretch, played there
       and back (REST_WIN: from, length, period). Meshy's Taken (his taking-over, a text-to-motion clip) leans him back 55
       degrees from 5.5 s on, his head 0.42 m into the backrest: he is held in its stretch 2.6 to 3.3 s, sitting stiff, his
       face turned up, which clears the backrest and the wall behind his head by measure (past 3.6 s the back of his head is on
       the wall: TAKEN_WIN). winT: a window's time on a clock, there and back) */
    const REST_WIN = [0.2, 1.0, 6.0], TAKEN_WIN = [2.6, 0.7, 4.0];
    /* (build 13, R30: Meshy's Taken2, the arms dropped limp beside the bench; its still stretch from 3 s, where the drop is done:
       measured against the bench and his legs before it was cast, tools/probes/e5c2bench.mjs HANDS=1) */
    const TAKEN2_WIN = [3.2, 5.6, 12.0];   // (REST to 1.2, not 1.4: at 1.4 his hands rose under the table's edge, 2.8 cm in: build 4)
    /* (build 13's R48 debug: held on the seat where he sat before, Taken2's limp hands hung beside his hips INTO the bench's seat,
       11.7 cm at their deepest (tools/probes/e5c2bench.mjs HANDS=1, 1,144 points of his skin in the seat at 4.4 s); slid
       16 cm forward on it, toward its front edge, they hang clear in front of it, his seat still on the cushion (37 to 74
       points 0.5 to 1.4 cm into it: a body sinks a little into what it rests on, v9.3), nothing in his legs or the table:
       the place fitted to the take, R35 to R37's rule) */
    const TAKEN2_DX = -0.16;
    /* (R28, 5 Dec 2026, Chad: "his talking animations seem to loop in a very abrupt jerky manner". His talk is Meshy's whole
       take, looped as it comes: its end meets its start (0.4 degrees summed over his 24 bones, tools/probes/e5c2loop.mjs).
       Each time he starts talking it starts DTALK_FROM in, where its head faces his front (the take turns his head about 56
       degrees aside at 0.2 to 1.8 s and about 30 at 5.0 to 8.2, halved by his head damp). The slice the films played before,
       0.4 to 3.6 s jumped back to its start every 3.2 s, threw his head about 26 degrees and every bone with it, 286 degrees
       summed, in one frame) */
    const DTALK_FROM = 2.0;
    const winT = (W, t) => W[0] + W[1] * (0.5 - 0.5 * Math.cos(2 * Math.PI * Math.max(0, t) / W[2]));
    { const S0 = at0('open', 'darren');
      cast.darren = mkPerson('p52darren', S0.x, S0.z, S0.ry, { y: 0, take: DARREN_REST, centre: true,
        talk: 'Sitting_Answering_Questions', skins: { 0: FULL52 }, blobW: 0.8, blobD: 0.6,
        /* (build 5: his talk's head turns laid half way back toward his rest's (the head damp Pho's talk has): at the far end
           of the talk's turn, his face up and to one side, the skin of his throat folded over (a pale two-triangle patch in
           every close shot of him talking: about 55 triangles within 14 cm of his neck turned inside out, tools/probes/
           e5c2films.mjs FOLDS=1; his paint clean there, his seams holding). Smoothing his rig's weights at the throat moved
           the fold to his collar each way it was tried (tools/wzone.mjs, kept for a rig that needs it) */
        headDamp: { Sitting_Answering_Questions: [0.5], TalkRest: [0.5] }, hdBones: ['Spine', 'neck', 'Head'],   // (about the talk's own middle; his rig's upper chest, neck and head)
        /* (R74, 7 Dec 2026: his rest AT THE TABLE, TalkRest: Meshy's own talk, its legs held where it begins (DTALK_FROM), so the
           films can blend his talk with its own quiet start: his hands stay on the table's top as the take has them, never
           carried up through it from his thighs. c_yfilm.js darrenSits) */
        mix: [['TalkRest', 'Sitting_Answering_Questions', 'Sitting_Answering_Questions', DTALK_FROM]],
        /* (v35.0, docs/V35.0-MOTION-FIRST.md) two of his takes did not close: his Idle ended with his hips 23 mm from where it begins and put them back in one picture, every six seconds he stood; his Walking begins with the same picture twice, so once a cycle he
           stood dead still for a thirtieth of a second. The Idle's last 0.4 s are eased onto its start, the walk's cycle is cut from its second picture to its last, which is its first again */
        loops: { Idle: [0, 179 / 30, 0.4], Walking: [1 / 30, 32 / 30, 0] },
        /* (hipOver 0.18, not the monks' 0.11: this body's trousers hang 19 cm under his hip joints, and set 11 cm over the
           seat they went 8 to 10 cm into the cushion; at 0.18 his talking hands rest on the table's top, not 2 cm into it: R20,
           measured) */
        seat: { y: BENCH.seat, takes: DARREN_SITS, down: Object.assign({}, MASTER_DOWN, { hipOver: 0.18 }) } });
      cast.darren.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      cast.darren.ht = null;
      whenReady(cast.darren, (P) => darrenLie(P)); }
    /* LYING ON HIS SIDE ON THE BENCH: Lie_Side measured once on his own body (its moment LIE_AT): the way his head lies from
       his hips in his own frame (P.lieTurn: the turn that lays his head toward -z) and the lowest of his skin (its first
       hundredth, so a hand hanging off is not the bench), brought to the bench's top less a centimetre of give */
    /* (4 Dec 2026, R20, measured against the bench (tools/probes/e5c2bench.mjs): Meshy's library Sleep_Normally, 267, on his
       back, his hands on his chest: the narrowest of his lying takes, nothing out to the side. Wake_Up_and_Look_Up (271) holds
       one arm out, 0.73 m through the backrest; Lie_Side, the text-to-motion clip the plan first named, holds his hips nine
       centimetres over the line of his head and feet. Both stay in his file unused) */
    let LIE_TAKE = 'Wake_Up_and_Look_Up', LIE_AT = 0.3, LIE_WIN = [0.1, 0.6, 6.0];
    const LIE_SINK = 0.0;                                   // (a tiled floor gives nothing: his lowest skin on it)
    /* (a probe's choice among his lying takes, each laid by the same measure: stage.dbg.fn.lieTake(name, at, win)) */
    function lieTake(name, at, win) { const P = cast.darren; if (!P || !P.acts[name]) return false;
      LIE_TAKE = name; LIE_AT = at; LIE_WIN = win; darrenLie(P); standAt(P, STATION.tug.darren); return P.lieRead; }
    /* (4 Dec 2026, photographed on the bench: Meshy's Lie_Side lays him about fifteen degrees head-down in its own frame, his
       head drooping off the bench's end and his hips in the air. The whole body is LEVELLED, never a bone bent: the turn
       that lays his head-to-hips line flat (P.lieQuat), on his model while he lies (lieTilt), measured with it on) */
    function darrenLie(P) {
      if (!P.acts[LIE_TAKE] || !P.lv[1] || !P.head || !P.hips) return;
      const keepW = Object.assign({}, P.w), keepT = {}; for (const k in P.acts) keepT[k] = P.acts[k].time;
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === LIE_TAKE ? 1 : 0);
      P.acts[LIE_TAKE].time = LIE_AT; P.mixer.update(0); P.model.position.set(0, 0, 0); P.model.quaternion.identity(); P.group.updateMatrixWorld(true);
      const v = new THREE.Vector3(), hd = new THREE.Vector3(), hp = new THREE.Vector3();
      P.head.getWorldPosition(hd); P.group.worldToLocal(hd); P.hips.getWorldPosition(hp); P.group.worldToLocal(hp);
      /* (4 Dec 2026, measured on the bench, R20: levelled by his head and hips BONES, Meshy's sleeping take tipped his feet
         down and the lowest of his skin (a heel) held his whole body some fifteen centimetres over the seat. He is laid by
         what TOUCHES: the lowest of his head's skin and the lowest of his lower legs', each found along his length, made
         level; then set down by the lowest of what rests (head, back, hips, legs), a centimetre into the cushion) */
      const ax = new THREE.Vector3(hd.x - hp.x, 0, hd.z - hp.z); if (ax.lengthSq() < 1e-6) ax.set(0, 0, -1); ax.normalize();
      const partOf = (nm) => /Head|Neck/.test(nm) ? 'head' : /Hand|Arm|Shoulder/.test(nm) ? 'arm' : /UpLeg/.test(nm) ? 'thigh' : /Leg|Foot|Toe/.test(nm) ? 'leg' : 'trunk';
      const pts = [];
      for (const q of P.lv[1]) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const roles = q.skeleton.bones.map(b => partOf(b.name));
        for (let i = 0; i < pos.count; i += 2) { let bi = 0, bw = -1; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > bw) { bw = w; bi = si.getComponent(i, c); } }
          q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v); pts.push([v.x, v.y, v.z, roles[bi] || 'trunk']); } }
      let H = null, L = null;
      for (const p of pts) { if (p[3] === 'head' && (!H || p[1] < H[1])) H = p; if (p[3] === 'leg' && (!L || p[1] < L[1])) L = p; }
      let q0 = new THREE.Quaternion();
      if (H && L) { const sH = (H[0] - hp.x) * ax.x + (H[2] - hp.z) * ax.z, sL = (L[0] - hp.x) * ax.x + (L[2] - hp.z) * ax.z;
        const ang = Math.atan2(H[1] - L[1], sH - sL), side = new THREE.Vector3(0, 1, 0).cross(ax).normalize();
        q0 = new THREE.Quaternion().setFromAxisAngle(side, ang); P.lieTilt = +(ang * 180 / Math.PI).toFixed(1); }
      P.lieQuat = q0;
      /* measured again with the levelling on: where his hips lie (brought onto his spot) and the lowest of what rests */
      P.model.quaternion.copy(P.lieQuat); P.group.updateMatrixWorld(true);
      P.head.getWorldPosition(hd); P.group.worldToLocal(hd); P.hips.getWorldPosition(hp); P.group.worldToLocal(hp);
      P.lieTurn = Math.PI - Math.atan2(hd.x - hp.x, hd.z - hp.z);
      P.off[LIE_TAKE] = [hp.x, hp.z];
      const ys = []; let low = Infinity;
      for (const q of P.lv[1]) { const pos = q.geometry.attributes.position; if (!pos) continue;
        for (let i = 0; i < pos.count; i += 2) { q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v); ys.push(v.y); if (v.y < low) low = v.y; } }
      if (ys.length > 100) { ys.sort((a, b) => a - b); P.offY[LIE_TAKE] = ys[Math.floor(ys.length * 0.004)] + LIE_SINK; }
      P.model.quaternion.identity();
      for (const k in P.acts) { P.acts[k].setEffectiveWeight(keepW[k] || 0); P.acts[k].time = keepT[k]; }
      P.mixer.update(0); personSettle(P);
      P.lieRead = { take: LIE_TAKE, turn: +P.lieTurn.toFixed(3), tilt: P.lieTilt, offY: P.offY[LIE_TAKE] != null ? +P.offY[LIE_TAKE].toFixed(3) : null,
                    head: H ? +H[1].toFixed(3) : null, leg: L ? +L[1].toFixed(3) : null, low: +low.toFixed(3) };
    }
    /* ================================================================ DARREN'S EYES ROLLED UP (the plan's 5, beat 1: "his
       eyes roll up (the whites)"): each of his two bodies' sheets swapped for its own copy with the irises painted out to
       his whites (people/eyes.py: p52darreneyes for the near body, p52darrenheyes for the full one, each in its own layout);
       given back at once (the original sheets are kept, never disposed) */
    const EYES = { tex: {}, orig: new Map(), want: false, asked: false, pend: 0 };
    /* (24 Dec 2026: both sheets were asked for the moment the film first needed them, in the middle of the shot his eyes roll up in: two 2,048 pictures fetched, unpacked and sent to the graphics chip on screen, the whites late.
       They come in under the curtain now, as soon as both his bodies have landed, and lie on his materials as `whites`, where the engine's warm-up finds every picture; drawn with the same filters as the sheet they stand in for) */
    function eyesLoad() {
      const P = cast.darren; if (EYES.asked || !P || !P.ready || !P.lv[0] || !P.lv[1]) return; EYES.asked = true;
      for (const [lv, key] of [[1, 'p52darreneyes'], [0, 'p52darrenheyes']]) { if (!have(key)) continue; EYES.pend++;
        loadImageTexture(key, 'image/webp').then(tx => { if (!alive || !tx) return; const skin = P.lv[lv].flatMap(q => [].concat(q.material)).filter(m => m && m.name !== 'lid' && m.name !== 'mouth'), was = skin[0] && skin[0].map;
          tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace; if (was) { tx.minFilter = was.minFilter; tx.magFilter = was.magFilter; tx.anisotropy = was.anisotropy; tx.generateMipmaps = was.generateMipmaps; } tx.needsUpdate = true;
          madeTex.push(tx); EYES.tex[key] = tx; for (const m of skin) m.whites = tx; if (EYES.want) darrenEyes(true); }).catch((e) => { console.warn(key + ' failed to load', e); }).finally(() => { EYES.pend--; }); }
    }
    function darrenEyes(on) {
      EYES.want = !!on;
      const P = cast.darren; if (!P || !P.ready) return;
      for (const [lv, key] of [[1, 'p52darreneyes'], [0, 'p52darrenheyes']]) {
        const skins = P.lv[lv]; if (!skins || !skins.length) continue;
        const tx = EYES.tex[key];
        for (const q of skins) for (const m of [].concat(q.material)) { if (!m || m.name === 'lid' || m.name === 'mouth') continue;      // (his lashes and the inside of his mouth have paint of their own)
          if (!EYES.orig.has(m)) EYES.orig.set(m, m.map);
          const want = on && tx ? tx : EYES.orig.get(m);
          if (want && m.map !== want) { m.map = want; m.needsUpdate = true; } }
      }
    }

    /* (R48's debug, build 13: his bodies come from Meshy marked to be drawn from both sides, so where his arm presses into his
       side in the seated talk, the inside of his skin pushed out through it: a pale jagged patch under his left arm in ending
       B's close shot, there since build 12 at least (photographed; gone with his faces drawn from the front only, nothing
       opened behind it: a closed body has no inside to show). Every level of his body drawn from the front: read each frame
       (fxTick), as the full body is added only when a film first comes close to him (the copied people's fullOn) */
    function frontFaces(P) {
      if (!P || !P.ready || !P.lv) return;
      for (const L of P.lv) if (L) for (const q of L) for (const m of [].concat(q.material)) if (m && m.name !== 'lid' && m.name !== 'mouth' && m.side !== THREE.FrontSide) { m.side = THREE.FrontSide; m.needsUpdate = true; }
    }

    /* his model levelled while he lies (and given back for every other take): called wherever Lie_Side is put on or off */
    function lieTilt(P, on) { if (!P || !P.model) return; if (on && P.lieQuat) P.model.quaternion.copy(P.lieQuat); else P.model.quaternion.identity(); }

    /* ================================================================ WHAT SPIRIT VISION SEES ON HIM (the plan's 5, beats 2 to
       4): the thing that holds him as a dark glow over his body (the Pee: a deep bruised violet, flickering, seen only in
       Spirit Vision: ctx.spiritAura, the fiftieth seam's own glow), and in the call Grandmaster Pho's GOLD laid over him as the
       dark lifts (gold is Pho's alone: v25.5). Each laid once on his body when it is ready, both drawn only where Spirit
       Vision reaches; auraOf(dark, gold) sets how much of each (0..1): play's phases and the call's clock call it */
    const AURA = { dark: null, gold: null, want: [1, 0] };
    const PEE_VIOLET = 0x6a2fb0, PHO_GOLD = 0xffd27a;
    whenReady(cast.darren, (P) => {
      if (!ctx.spiritAura) return;
      AURA.dark = ctx.spiritAura(P.model, { color: PEE_VIOLET, fill: 0.1, rim: 1.6, power: 2.2, flicker: 0.22, xray: 0.25, slack: 0.010 });
      AURA.gold = ctx.spiritAura(P.model, { color: PHO_GOLD, fill: 0.08, rim: 1.7, power: 1.9, flicker: 0.08, xray: 0.35, slack: 0.010 });
      auraOf(AURA.want[0], AURA.want[1]); });
    function auraOf(dark, gold) {
      AURA.want = [dark, gold];
      if (AURA.dark) { AURA.dark.set('uAlpha', dark); AURA.dark.set('uFill', 0.1 * dark); }
      if (AURA.gold) { AURA.gold.set('uAlpha', gold); AURA.gold.set('uFill', 0.08 * gold); }
    }

    /* ================================================================ R57 (Chad, 7 Dec 2026: "When looking at darren in spirit
       vision there needs to be some black smoke surrounding darren's head. Player says there is something on his forehead but
       there is nothibg"): BLACK SMOKE ROUND HIS HEAD, seen only through Spirit Vision. Each puff a sprite (it always faces the
       lens) on the vision's own layer (ctx.visionLayer), drawn into the vision's spirit picture as the spirits are (added,
       its colour black and its strength its alpha), which the vision LAYS over its negative by that strength (src/vision.js:
       "LAID ON, never added"), with the soft halo of that picture's smaller levels round it: a black puff lays black. As
       thick as the dark over him (AURA.want[0]: faint behind his counter, full once it has him, swelling as it speaks,
       thinning as Pho's gold lifts it in the call, gone after): eight torn puffs curling off his forehead and twenty wound
       round his head as the lens sees it, each drifting a little out as it fades, on their own clock (wall time in play; the call's clock in the
       call, so a seek lands on the same picture: v6.4). Read from his head's own bones as headSpot reads the forehead
       (c_play.js): Head, its crown (head_end) and his face (headfront). Never drawn outside the vision: the world's lens
       draws layer 0 */
    const SMOKE = { g: null, puffs: [], t: 0, k: 0 };
    const _smH = new THREE.Vector3(), _smE = new THREE.Vector3(), _smF = new THREE.Vector3(), _smU = new THREE.Vector3(), _smO = new THREE.Vector3(),
          _smP = new THREE.Vector3(), _smC = new THREE.Vector3(), _smFh = new THREE.Vector3(), _smEye = new THREE.Vector3(),
          _smV = new THREE.Vector3(), _smR = new THREE.Vector3(), _smQ = new THREE.Vector3(), _smUp = new THREE.Vector3();
    const SMOKE_LIFE = 4.2, SMOKE_N = 28, SMOKE_FRONT = 8;
    /* its puffs' pictures: three ragged wisps, value noise in four octaves under a soft round edge, so a puff reads as smoke
       (torn, uneven, its own holes), never a blot; white, the shape in the alpha (the colour is the material's black) */
    function smokeTexture(seed) {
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
      return new THREE.CanvasTexture(cv);
    }
    function smokeMake() {
      if (SMOKE.g || ctx.visionLayer == null) return;
      const texs = [smokeTexture(52), smokeTexture(777), smokeTexture(4093)];
      let q = 91; const rnd = () => ((q = (q * 9301 + 49297) % 233280) / 233280);
      SMOKE.g = new THREE.Group(); SMOKE.g.name = 'the smoke round his head (R57)'; SMOKE.g.visible = false;
      for (let i = 0; i < SMOKE_N; i++) {
        const m = new THREE.SpriteMaterial({ map: texs[i % 3], color: 0x000000, transparent: true, depthTest: false, depthWrite: false, fog: false });
        m.toneMapped = false;
        m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneFactor; m.blendEquation = THREE.AddEquation;
        m.blendSrcAlpha = THREE.OneFactor; m.blendDstAlpha = THREE.OneFactor; m.blendEquationAlpha = THREE.AddEquation;
        m.rotation = rnd() * Math.PI * 2;
        const sp = new THREE.Sprite(m); sp.layers.set(ctx.visionLayer); sp.frustumCulled = false;
        SMOKE.g.add(sp);
        const front = i < SMOKE_FRONT;
        SMOKE.puffs.push({ sp, m, front, ph: (front ? i / SMOKE_FRONT : (i - SMOKE_FRONT) / (SMOKE_N - SMOKE_FRONT)) + rnd() * 0.06,
                           a: rnd() * Math.PI * 2, spin: (rnd() < 0.5 ? -1 : 1) * (0.18 + rnd() * 0.22),
                           dx: (rnd() - 0.5) * 2, dy: (rnd() - 0.5) * 2, rot: m.rotation, turn: (rnd() - 0.5) * 1.2, grow: 0.8 + rnd() * 0.5 });
      }
      world.add(SMOKE.g);
    }
    /* the smoke at a moment `time` (seconds on its own clock) and a strength `k` (0..1.6): held round his head AS THE LENS SEES
       IT (the first picture, 7 Dec, drew it as it rose: from above his face the puffs rose into the lens, two great blots), so
       wherever the eye is it surrounds his head and never stands between: a ring of puffs in the plane square to the eye's line
       through the skull's middle, just outside his head's edge, turning slowly, each drifting a little outward and up the
       picture as it fades; and the forehead's own, on it, curling off it */
    function smokeAt(time, k) {
      if (!SMOKE.g) return;
      const P = cast.darren, v = kit && kit.vision ? kit.vision() : null;
      const on = !!(P && P.ready && P.head && !P.hidden && P.group.visible && k > 0.01 && v && v.r > 0.01);
      SMOKE.g.visible = on; if (!on) return;
      P.head.getWorldPosition(_smH);
      const be = P.bone && (P.bone.head_end || P.bone.Head_end), bf = P.bone && (P.bone.headfront || P.bone.HeadFront);
      if (be && bf) { be.getWorldPosition(_smE); bf.getWorldPosition(_smF); }
      else { _smE.copy(_smH); _smE.y += 0.25; _smF.copy(_smH); _smF.z += 0.1; }
      _smU.copy(_smE).sub(_smH);                                                     // up the head, to its crown
      _smO.copy(_smF).sub(_smH); _smO.addScaledVector(_smU, -_smO.dot(_smU) / Math.max(1e-6, _smU.lengthSq()));   // out of the face
      _smC.copy(_smH).addScaledVector(_smU, 0.55).addScaledVector(_smO, 0.35);       // the skull's middle
      _smFh.copy(_smH).addScaledVector(_smU, 0.687).addScaledVector(_smO, 0.944);    // his forehead (headSpot's measure)
      const lu = Math.max(0.18, Math.min(0.32, _smU.length())), rHead = lu * 0.52;   // (his head's half-width, about 13 cm)
      /* the picture's own frame at his head: V along the eye's line, R across it, Q up it (the world's up laid in that plane) */
      camera.getWorldPosition(_smEye);
      _smV.copy(_smC).sub(_smEye); const d = _smV.length() || 1; _smV.divideScalar(d);
      _smUp.set(0, 1, 0).addScaledVector(_smV, -_smV.y);
      if (_smUp.lengthSq() < 0.02) { camera.updateMatrixWorld(); _smUp.setFromMatrixColumn(camera.matrixWorld, 1).addScaledVector(_smV, -_smV.dot(_smUp)); }
      _smQ.copy(_smUp).normalize(); _smR.crossVectors(_smQ, _smV).normalize();
      /* the vision's wave reaching his head reveals it, as it does every spirit (src/vision.js sv_reveal) */
      const rev = 1 - Math.min(1, Math.max(0, (d - (v.r - 0.35)) / 0.7)), kk = Math.max(0, Math.min(1.5, k));
      for (const f of SMOKE.puffs) {
        const u = ((time / SMOKE_LIFE + f.ph) % 1 + 1) % 1, env = Math.pow(Math.sin(Math.PI * u), 1.4);
        if (f.front) {
          /* on his forehead, curling off it: a little out of the face and toward the eye, across it, held on it (the second
             picture, 7 Dec: drifting 4 cm up the picture as they faded, they stood above his hairline, not on his brow) */
          _smP.copy(_smFh).addScaledVector(_smO, 0.01 + 0.02 * u).addScaledVector(_smV, -0.03)
              .addScaledVector(_smR, 0.035 * f.dx + 0.015 * Math.sin(time * f.spin * 3 + f.a)).addScaledVector(_smQ, 0.02 * f.dy + 0.012 * u);
        } else {
          /* round his head as the eye sees it, just outside its edge, turning */
          const a = f.a + f.spin * time + 0.6 * u, r = rHead * (1.0 + 0.1 * f.dx) + 0.025 * u;
          _smP.copy(_smC).addScaledVector(_smR, Math.cos(a) * r).addScaledVector(_smQ, Math.sin(a) * r + 0.015 * u).addScaledVector(_smV, -0.04);
        }
        f.sp.position.copy(_smP);
        const sz = (f.front ? 0.06 + 0.06 * u : 0.09 + 0.08 * u) * f.grow * (0.9 + 0.15 * Math.min(1, kk));
        f.sp.scale.set(sz, sz, 1);
        f.m.rotation = f.rot + f.turn * u;
        /* (the second picture, 7 Dec: at 0.34 and 0.24 the smoke was a faint smudge in play from where he stands; each puff's
           picture thicker too, its noise taken from 0.3 not 0.38) */
        f.m.opacity = Math.min(1, kk * rev * env * (f.front ? 0.62 : 0.52));
      }
    }
    /* in play: on wall time, its strength eased toward the dark over him */
    function smokeTick(wdt) {
      if (!SMOKE.g) return;
      const w = Math.min(0.1, Math.max(0, wdt || 0));
      SMOKE.t += w; SMOKE.k += (AURA.want[0] - SMOKE.k) * (1 - Math.exp(-w / 0.45));
      smokeAt(SMOKE.t, SMOKE.k);
    }
    function smokeReset() { SMOKE.t = 0; SMOKE.k = 0; if (SMOKE.g) SMOKE.g.visible = false; }
    smokeMake();

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Grandmaster Pho is always in
       his room in Thailand (only the call's shots see it); Darren is at his station of the phase */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st || (P.standOnly && (st.sit || st.lie))) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false;
      /* (Darren seated: his group on the floor, the seat his takes' own (seatDown); lying: on the bench's top, turned so his
         head lies at its -z end, in Lie_Side) */
      if (P === cast.darren && st.sit) { put(P, st.x, st.z, st.ry, 0); hold(P, DARREN_REST, REST_WIN[0], REST_WIN[1], 0.4, REST_WIN[2]); lieTilt(P, false); }
      else if (P === cast.darren && st.lie) { put(P, st.x, st.z, P.lieTurn != null ? P.lieTurn : st.ry, st.y != null ? st.y : BENCH.seat); hold(P, LIE_TAKE, LIE_WIN[0], LIE_WIN[1], 0, LIE_WIN[2]); lieTilt(P, true); }
      else put(P, st.x, st.z, st.ry, st.y != null ? st.y : (P.home && P.home.y) || 0);
      if (P.ready) P.group.visible = true;
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.safe; worldAt = p;
      standAt(cast.pho, Object.assign({ y: CUSHION_TOP }, STATION.thai.pho));
      standAt(cast.darren, st.darren || null);
      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry; pitch.rotation.x = -0.12; }
    }
    function worldFrame(wdt, st) {
      flickTick(st === 'play' ? wdt : 99);                    // (build 13: the light over the counter flickering, play only)
      /* (R57: the smoke round his head in play; a film draws its own, or none) */
      if (st !== 'cine') smokeTick(wdt);
      if (FACES52) FACES52.before(); peopleTick(wdt, st !== 'cine');                // (his face: c_zface.js)
      if (st !== 'cine') { if (FACES52) FACES52.near(); peopleLevels(); if (FACES52) FACES52.mid(); lodTick(); }
      faceTick(wdt, st);
    }
    function worldReset() { worldAt = null; worldPhase('safe', false); smokeReset(); }
    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15); and his face's own pieces laid on his full body as it lands, so that its programs are made there too */
    function worldReady() { eyesLoad(); return parsePend === 0 && EYES.pend === 0 && people.every(P => P.ready || !have(P.key)) && (!FACES52 || FACES52.stand()); }
    /* ================================================================ THE PLAY (masters/v30.0/parts/c_play.js: PLAY's, M6;
       the plan's 5 and 6, its 7; begun by WORDS as the skeleton's play, built by build 6)
       THE PHASES (the plan's 5: each a save; build 13 put CLOSE before them): close -> safe -> tug -> sit -> ask.
         close  CLOSING UP (build 13, R43: docs/V30.0-E5C2-STORY2.md beat 2): from inside the door, Darren behind the counter
                talking as he works: the two chairs still down put up on their tables, the two coffees picked up from the
                counter by the till, the amulet on the shelf there, Spirit Vision on Darren (the faint dark round him and the
                Phi's whisper, first heard), the coffees to his table; the film of the turn (`turn`) hands to safe
         safe   KEEP HIM SAFE (beat 2): Darren half-slumped on the bench, shaking. The orders one at a time, each a press:
                move the table away from him, get him lying on the floor (R20), check on him; then "Try to draw it out from his
                forehead.", a press at his forehead. Spirit Vision offered (the dark glow over him: c_cast.js, ctx.spiritAura;
                the murmur in the drone, his line once)
         tug    THE TUG OF WAR (beat 3, the plan's 6): the clock 10:14 to 10:57 across it; never won; ends when his strength
                is gone: the engine's own kind (`tug`, ENGINE's eighty-third seam) at the engine's numbers until PLAY tunes it
         sit    SIT WITH HIM (beat 6): get him some water (a press at the tap; the glass carried floating, no hand: R17), sit
                with him (a press at the chair): the confession, the amulet set on the table, the thread in Spirit Vision
         ask    the decision (the plan's 7), opened as the amulet is set down; opened again at the table after a step back
       A Continue lands at the START of its phase, and what was done rides the phase string ('safe:t,l': the table moved, him
       laid down). The phase string is the save's only receipt (v7.3).
       BETWEEN THE PHASES, the films (z_tail.js, FILMS): the opening before `safe`; THE CALL and THE TEACHING (beats 4 and 5)
       from the tug of war's end into `sit`. The next phase is BOOKED before its film begins (a film from play saves first:
       v21.1), so a game closed in the middle of a film comes back at the start of the phase the film hands to. */
    const W = DATA.words;
    const PHASES = ['close', 'safe', 'tug', 'sit', 'ask'];
    /* THE RECEIPTS a phase can carry on the phase string:
         close  a, b the two chairs up, k the coffees picked up (carried), m the amulet asked about, v Darren seen through
                Spirit Vision (the coffees set down ends the phase: the turn's film, `safe` booked before it)
         safe   t the table moved, l him laid on the floor, c him checked on, v Spirit Vision opened on him (an order since
                build 13: R38, R44)
         tug    (none: the event is one beat, and a Continue opens its brief again)
         sit    w the water brought, s sat with him (the confession heard, the amulet on the table)
         ask    e the thread seen through Spirit Vision (the question then opens; a Continue after it opens the question) */
    const RECEIPTS = { close: ['a', 'b', 'k', 'm', 'v'], safe: ['t', 'l', 'c', 'v'], tug: [], sit: ['w', 's'], ask: ['e'] };
    const play = { run: 0, busy: false, found: new Set() };
    let phase = null, booted = false, decOpen = false, lookName = 'CAFE';
    const live = (run) => alive && run === play.run;
    const myX = () => yaw.position.x, myZ = () => yaw.position.z;
    const distTo = (x, z) => Math.hypot(myX() - x, myZ() - z);

    function mark() { return (RECEIPTS[phase] || []).filter(c => play.found.has(c)).join(','); }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'close', f = new Set(tag.split(',').filter(Boolean));   // (build 13: a chapter-start save, no phase, begins at closing up)
      return { p, found: RECEIPTS[p].filter(c => f.has(c)) };
    }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }
    /* something done in this phase: its receipt and the save */
    function got(c) { play.found.add(c); saveMark(); }
    /* A PHASE BOOKED: the phase string says it from now, with nothing done in it yet; the order that was up is done, and
       the new phase's order waits for whatever hands off to it (v21.21) */
    function book(p) {
      phase = p; play.found = new Set();
      if (kit) { kit.setPhase(p + ':'); kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
      strain.urge = false;
    }

    /* ---------------------------------------------------------------- the light of each phase (the chapter's own presets) */
    const LOOK_OF = { close: 'CAFE', safe: 'CAFE', tug: 'CAFE', sit: 'CAFE', ask: 'CAFE' };
    function lookAt0(name, secs = 0) { lookName = name; worldLook(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || CAFE, secs); }

    /* ---------------------------------------------------------------- the chapter's clock and its one voice at a time
       (chapter 3's queue, as episode 4 and episode 5 chapter 1 copy it). The clock runs in play only, on wall time, so a
       panel stands it still while a voice plays on (v21.21); the line queue and every timer of the play run on it. */
    const dayClock = { t: 0 };
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();
    const speak = { until: 0, pending: null, voiceTo: 0 };
    function speakReset() { speak.until = 0; speak.pending = null; speak.voiceTo = 0; }
    const lineBusy = () => dayClock.t < speak.until || !!speak.pending || lineQ.length > 0;
    /* A LINE WHOSE TAKE HAS NOT LANDED IS SHOWN: its words at the foot of the screen for its length, under who says them */
    function showLine(name) {
      const L = LINES[name];
      if (!L || !kit || !kit.captions) return;
      kit.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.4, text: L[2], sub: WHO[L[0]] || '' }]);
    }
    /* WHO SAYS IT TALKS FROM THE LINE'S OWN START and rests after (v11.4), and looks at the lens */
    const SPEAKER = { ph: () => cast.pho, dr: () => cast.darren };
    function speakerStarts(name) {
      const L = LINES[name], f = L && SPEAKER[L[0]]; if (!f) return;
      const P = f(); if (!P || !P.ready || P.hidden) return;
      /* (build 13: standing behind his counter in `close`, Darren is never given his talk, which is a seated take: he only looks) */
      if (P.talkTake && !(P === cast.darren && phase === 'close')) { const fresh = P.cur !== P.talkTake && !(P.w[P.talkTake] >= 0.01); talk(P, SECS[name] || 2.5);
        if (fresh && P === cast.darren && P.acts[P.talkTake]) P.acts[P.talkTake].time = DTALK_FROM; }   // (R28: his talk begins where its head faces his front)
      gaze(P, 'lens', { secs: 0.7, reach: 0.7 });
      after((SECS[name] || 2.5) + 0.6, () => { if (P.gaze && P.gaze.target === 'lens') gaze(P, null, { secs: 1.0 }); });
    }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length; a line with no take
       yet (not in VOICED) is shown at once; a voiced line whose bytes have not landed is held a while and then shown, so a
       beat chained on a line never stops */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = (silent) => { speak.voiceTo = dayClock.t + (SECS[name] || 2.5); speak.until = speak.voiceTo + 0.25; heard.add(name); speakerStarts(name); faceSay(name); if (silent) showLine(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if (!VOICED.has(name)) { start(true); return true; }
      if ((soundOff && soundOff()) || !worldSfx) { start(false); return true; }
      if (worldSfx(name, vol, 1, pan)) { start(false); return true; }
      speak.pending = { name, vol, start, pan, give: dayClock.t + 6.0 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (soundOff && soundOff()) { speak.pending = null; q.start(false); return; }
      if (dayClock.t > q.give) { speak.pending = null; q.start(true); return; }
      if (worldSfx(q.name, q.vol, 1, q.pan)) { speak.pending = null; q.start(false); }
      else speak.until = dayClock.t + 0.2;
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
    /* a line of the script, by its key */
    function say(name) { if (!LINES[name]) console.warn('e5c2: no line ' + name + ' in the script'); queueLine(name); }
    /* (build 13: a line of Darren's heard from where he is, his voice panned to him; his own two places: behind his counter in
       `close`, before him on the bench or the floor after) */
    function sayDarren(name) { if (!LINES[name]) console.warn('e5c2: no line ' + name + ' in the script'); queueLine(name, null, 1, darrenPan()); }
    function darrenPan() { const P = cast.darren; if (!P || !P.group) return 0; return panTo(P.group.position.x, P.group.position.z); }
    /* THE PHI'S LANGUAGE AS A VOICE (build 13, R44 to R46; its lengths a_head.js PHI_SECS): a phrase through Darren's mouth on
       the line queue (one voice at a time: v5.30), from where he is; heard, never captioned (R55, 7 Dec 2026: "There is no
       need for captions for the phi language") and never translated (he cannot understand it: the case's "the signal" with
       no "translator"), its glow over him swelling with it in Spirit Vision (phi52.k). Muted or not landed, its length still
       passes (a beat is never lost) */
    const phi52 = { k: 0, until: 0 };
    function phiSay(name, vol = 0.9, gap = 0.35) {
      queueFn(() => {
        const s = PHI_SECS[name] || 3.0;
        if (!(soundOff && soundOff()) && worldSfx) worldSfx(name, vol, 1, darrenPan());
        faceSay(name); speak.voiceTo = dayClock.t + s; speak.until = speak.voiceTo + gap;
        phi52.until = wallClock.t + s;
      });
    }
    /* what follows the lines now queued, once every one of them is done (v21.21); dropped if the phase has been left */
    function andThen(fn) { const run = play.run; queueFn(() => { if (live(run)) fn(); }); }

    /* ---------------------------------------------------------------- the orders (one at a time, after the lines that
       hand off to them: v21.21; COMPLETE only for what he did: v8.7), each marked where it lives (v14.8) */
    function objectiveFor(opts) {
      if (!kit || play.busy) return;                           // a line is handing off: the order waits for it
      let o = null, wp = null;
      if (phase === 'close') {
        if (!play.found.has('a') || !play.found.has('b')) { o = W.objChairs; wp = play.found.has('a') ? SPOT.chairB : SPOT.chairA; }
        else if (!play.found.has('k')) { o = W.objCoffee; wp = SPOT.coffee; }
        else if (!play.found.has('m')) { o = W.objAmulet; wp = SPOT.amuletShelf; }
        else if (!play.found.has('v')) { o = W.objSeeDarren; wp = SPOT.darrenCounter; }
        else { o = W.objCoffeeTable; wp = SPOT.table; }
      }
      else if (phase === 'safe') {
        if (!play.found.has('t')) { o = W.objTable; wp = SPOT.table; }
        else if (!play.found.has('l')) { o = W.objLay; wp = SPOT.bench; }
        else if (!play.found.has('c')) { o = W.objCheck; wp = SPOT.head; }
        else if (!play.found.has('v')) { o = W.objLookHim; wp = SPOT.head; }
        else { o = W.objDraw; wp = SPOT.head; }
      }
      else if (phase === 'sit') {
        if (!play.found.has('w')) { o = W.objWater; wp = SPOT.tap; }
        else if (!play.found.has('s')) { o = W.objSit; wp = SPOT.chair; }
      }
      kit.objective(o, opts);
      kit.waypoint(wp);
    }

    /* ---------------------------------------------------------------- a film from play, and what it hands to. A film
       the engine will not play (not in play, or no such film) costs the film, never the story: its hand-off runs */
    function film(key, next) {
      const run = play.run, go = () => { if (live(run)) next(); };
      if (!kit || !kit.film || !kit.film(key, { onDone: go, layFirst: true })) go();
    }

    /* ================================================================ WHERE HE IS AND WHAT HE PRESSES (each mark at the
       height it is read at: v7.5; each a press on the thing itself: v14.7), at WORLD's places */
    const SPOT = {
      table: { x: TABLE.x, y: TABLE.top + 0.1, z: TABLE.z },
      bench: { x: DARREN_SIT.x - 0.12, y: BENCH.seat + 0.55, z: BENCH.cz },               // on him where he sits (his chest)
      head:  { x: STATION.tug.darren.x, y: 0.18, z: -2.25 },                            // his forehead, lying on the floor (R20; laid: read from his head, headSpot)
      tap:   { x: things.tap.position.x, y: COUNTER.top + 0.2, z: things.tap.position.z },
      chair: { x: TABLE.x - 0.8, y: 0.6, z: TABLE.z },
      amulet: { x: TABLE.x, y: TABLE.top + 0.05, z: TABLE.z },
      /* (build 13, closing up: each at the height it is read at) */
      chairA: { x: 0.05, y: 0.85, z: -0.8 },                                            // the chair still down by the middle table
      chairB: { x: WINDOW_SEAT.x, y: 0.85, z: WINDOW_SEAT.z },                           // the chair still down at the window table
      coffee: { x: -1.63, y: COUNTER.top + 0.1, z: -4.48 },                              // the two coffees on the counter by the till
      amuletShelf: { x: SHELF.x + 0.02, y: 1.47, z: -4.62 },                             // the amulet on the shelf's lower board
      darrenCounter: { x: -1.0, y: 1.55, z: -5.3 }                                       // Darren behind the counter, his face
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
       through the engine's right arm, as episode 5 chapter 1 floats its bowl and his phone (its flRoot, flShow, flPutAway);
       the arms the root holds are hidden while a thing floats, and given back when nothing does. Under a film nothing is
       floated: the film draws its own. FLOAT52's places chapter 1's numbers (its floated bowl and phone), the glass's photographed */
    const FL = { root: null, hid: new Set(), rootVis: null, held: new Map() };
    const FLOAT52 = { phone: { at: [0.03, -0.10, -0.40], tilt: -0.9 }, glass: { at: [0.02, -0.12, -0.42], tilt: 0.05 },
                      cups: { at: [0.0, -0.21, -0.64], tilt: 0.36 } };   // (photographed: at 0.44 m the two filled half the screen's foot)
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
      /* (his arms stay out of the root while the chapter plays: flNoArms; given back only as the chapter is left) */
      if (FL.root && FL.rootVis != null) FL.root.visible = FL.rootVis; FL.rootVis = null;
    }
    /* (build 6: AND NO HAND OF HIS AT REST. The engine draws his right hand at its walking rest in every chapter's play; here,
       sitting across the table from Darren, it hung flat at the foot of the picture, fingers out, a hand nobody holds so (R17:
       shown right, or not shown; this part's own word above: no hand of his is drawn). So on every frame but a film's his arms
       are kept out of the hands' root (derived on the frame, v11.1: the engine shows them again after a film, and this hides
       them again before a frame of play is drawn); a film hides them itself (noHands); they are given back as the chapter is
       left (flRestore(true)). No light of the root is touched, so the light count never changes on screen: v15.1) */
    function flNoArms(st) {
      if (st === 'cine') return;
      const root = FL.root || (st === 'play' ? flRoot() : null); if (!root) return;
      for (const c of root.children) if (!FL.held.has(c) && c.visible && !hasLight(c)) { FL.hid.add(c); c.visible = false; }
    }
    /* a thing floated before him: `name` its place in FLOAT52; null puts it away */
    function carry(g, name) { if (!g) return; if (name) FL.held.set(g, { at: FLOAT52[name], k: 0 }); else flPutAway(g); }
    function flTick(wdt, st) {
      flNoArms(st);
      for (const [g, H] of FL.held) { H.k = Math.min(1, H.k + (wdt || 0) / 0.5); if (st === 'cine') g.visible = false; else flShow(g, H.at, H.k); }
    }
    function flRestore(leaving) {
      for (const g of [...FL.held.keys()]) flPutAway(g);
      if (leaving) { for (const c of FL.hid) c.visible = true; FL.hid.clear(); }
    }
    /* the glass of water he brings: the café's own glass (w52glass, its full level: it is only ever seen close, before him)
       with the water in it (b_world.js glassWater), floated as R17 floats a carried thing (build 6: it was a plain cylinder) */
    const glass52 = (() => { const g = new THREE.Group(); g.name = 'the glass of water he carries';
      stand(WK.glass, 0, -0.05, 0, 0, { parent: g, near: true, done: (m, gg) => glassWater(gg) }); return g; })();
    /* THE TWO COFFEES HE CARRIES (build 13, closing up): the café's own cups on their saucers, as they stand on the table, floated
       before him as R17 floats a carried thing (the real two hidden while he carries them: WORLD.cupsAt) */
    const cups52 = (() => { const g = new THREE.Group(); g.name = 'the two coffees he carries';
      for (const [x, z, ry] of [[-0.07, 0.0, 0.6], [0.075, -0.05, 2.4]]) { const s = stand(WK.saucer, x, -0.03, z, 0, { parent: g, near: true }); stand(WK.kopi, 0, 0.0085, 0, ry, { parent: s, near: true }); }
      return g; })();
    /* HIS PHONE, its screen to him (the call's phone is the film's: this is the play's, for a film that hands to play with it,
       and for the endings' stubs): the clock and the name lit, as chapter 1's three o'clock lights its screen */
    const phone52 = { g: null };
    function holdPhone(on, time = '10:57') {
      if (!on) { if (phone52.g) { const g = phone52.g; phone52.g = null; carry(g, null); } return; }
      if (phone52.g) return;
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const x = cv.getContext('2d'); x.fillStyle = '#070b12'; x.fillRect(0, 0, 256, 512);
      x.fillStyle = '#dfe8f4'; x.textAlign = 'center'; x.font = '300 74px sans-serif'; x.fillText(time, 128, 150);
      x.font = '22px sans-serif'; x.fillStyle = '#9fb0c6'; x.fillText('Grandmaster Pho', 128, 300);
      x.fillStyle = '#2f9e5a'; x.beginPath(); x.arc(128, 420, 34, 0, Math.PI * 2); x.fill();
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; madeTex.push(tx);
      const sm = new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }); mats.push(sm);
      const g = new THREE.Group(), body = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.136), sm); owned.push(body.geometry); g.add(body);
      phone52.g = g; carry(g, 'phone');
    }

    /* ================================================================ PLAY 0 · CLOSING UP (build 13: R43, "It feels like there isnt
       really any meat in this chapter"; R42, what passes between them; R44, the language first heard; docs/V30.0-E5C2-STORY2.md
       beat 2). From inside the door, where the opening leaves him, Darren behind his counter: the two chairs still down go up
       on their tables (a press on each: the chair rises and turns over onto its table, no hand drawn: R17), Darren talking as
       he works (the shop slow this week, almost closed three years ago: the seed of his confession); the two coffees he has
       made, on the counter by the till (a press: carried floating, R17); the amulet on the shelf beside them (a press: his
       question, "Long story lah."); Spirit Vision on Darren (an order, the eye asking for it: the faint dark round his head and
       the whisper he can almost hear, the Phi's language first heard); the coffees to his table (a press there). Darren:
       "Thanks. Sit, sit." and the film of the turn (z_tail.js `turn`), `safe` booked before it (a film from play saves first) */
    const CLOSE52 = { chairs: { a: 't6chair', b: 'windowChair' }, k: { a: 0, b: 0 } };
    /* Darren behind his counter: standing, his own Idle (Meshy's, on his own rig), the counter hiding his hands; the faint dark
       round him that only Spirit Vision sees */
    function darrenCounter() { const P = cast.darren; if (!P) return; standAt(P, STATION.close.darren); hold(P, 'Idle', 0.2, 5.4, 0.4, 11.0);
      darrenEyes(false); lyingSolid(false); auraOf(AURA_FAINT, 0); }
    const AURA_FAINT = 0.24;
    function closeBegin(found) {
      lookAt0(LOOK_OF.close); warm('close');
      WORLD.glassOn(false); WORLD.amuletAt('shelf'); WORLD.parcelAt('none');
      for (const c of found) play.found.add(c);
      for (const s of ['a', 'b']) { CLOSE52.k[s] = play.found.has(s) ? 1 : 0; WORLD.chairUp(CLOSE52.chairs[s], CLOSE52.k[s]); }
      WORLD.cupsAt(play.found.has('k') ? 'carried' : 'counter');
      if (play.found.has('k')) carry(cups52, 'cups');
      darrenCounter();
      if (kit && kit.vision) kit.vision(false);
      objectiveFor({ complete: false });
      /* (a Continue after the amulet: the eye asks for Darren again) */
      const run = play.run;
      if (play.found.has('m') && !play.found.has('v')) after(0.4, () => { if (live(run)) sightTick(); });
    }
    /* A CHAIR PUT UP: it rises off the floor, turns over and lands on its table's top (WORLD.chairUp, 0.75 s on the wall clock),
       a wooden knock as it lands; the first sets Darren talking (the shop) */
    function chairPut(s) {
      if (phase !== 'close' || play.busy || play.found.has(s)) return false;
      got(s); kit.objective(null, { complete: play.found.has('a') && play.found.has('b') });
      const run = play.run, t0 = wallClock.t, name = CLOSE52.chairs[s], at = s === 'a' ? SPOT.chairA : SPOT.chairB;
      sfx52('u52chair', 0.5, panTo(at.x, at.z));
      const step = () => { if (!live(run)) return; const k = c01((wallClock.t - t0) / 0.75); CLOSE52.k[s] = k; WORLD.chairUp(name, k);
        if (k < 1) after(0.02, step); };
      step();
      /* (R50's code review, F2: Darren's lines about the shop come with the first chair; a Continue saved after it, before they
         were heard, put the second chair up in silence and the seed of his confession was lost: they are said with it now) */
      if (play.found.has('a') && play.found.has('b') && !heard.has('dr52o2')) { play.busy = true;
        after(0.5, () => { if (!live(run)) return; sayDarren('dr52o2'); say('zv52o4'); sayDarren('dr52o5'); andThen(() => { play.busy = false; objectiveFor(); }); }); }
      else if (play.found.has('a') && play.found.has('b')) { play.busy = true; after(0.9, () => { if (!live(run)) return; andThen(() => { play.busy = false; objectiveFor(); }); }); }
      else if (!heard.has('dr52o2')) {
        /* (the first chair: Darren from behind his counter, the shop; his friend answering; three years ago) */
        play.busy = true;
        after(0.5, () => { if (!live(run)) return;
          sayDarren('dr52o2'); say('zv52o4'); sayDarren('dr52o5');
          andThen(() => { play.busy = false; objectiveFor(); }); });
      }
      else objectiveFor();
      return true;
    }
    /* THE TWO COFFEES picked up (the real two hidden, his two floated: R17); then the amulet beside them on the shelf */
    function coffeePick() {
      if (phase !== 'close' || play.busy || !play.found.has('a') || !play.found.has('b') || play.found.has('k')) return false;
      got('k'); kit.objective(null, { complete: false });
      sfx52('u52cup', 0.35, panTo(SPOT.coffee.x, SPOT.coffee.z));
      WORLD.cupsAt('carried'); carry(cups52, 'cups');
      objectiveFor();
      return true;
    }
    /* THE AMULET BY THE TILL: his question; "That one? Long story lah."; then the eye asks for Darren */
    function amuletLook() {
      if (phase !== 'close' || play.busy || !play.found.has('k') || play.found.has('m')) return false;
      got('m'); kit.objective(null, { complete: true });
      play.busy = true; const run = play.run;
      say('zv52o5'); sayDarren('dr52o6');
      andThen(() => { play.busy = false; objectiveFor(); sightTick(); });
      return true;
    }
    /* SPIRIT VISION ON DARREN (the order "Look at Darren with your Spirit Vision."): the faint dark round him swelling a little,
       the Phi's mutter under his breath, heard and not understood (u52phi5: no words a transcriber could write, so no caption:
       a whisper you can almost hear); his own thought */
    function seenDarren() {
      if (phase !== 'close' || play.busy || !play.found.has('m') || play.found.has('v')) return;
      got('v'); kit.objective(null, { complete: true });
      play.busy = true; const run = play.run;
      sfx52('u52stlook', 0.35, 0);
      after(0.3, () => { if (!live(run)) return; phi52.until = wallClock.t + 6.0; if (worldSfx && !(soundOff && soundOff())) worldSfx('u52phi5', 0.32, 1, darrenPan()); });
      queueGap(1.6); say('zv52o6');
      andThen(() => { play.busy = false; objectiveFor(); });
    }
    /* THE COFFEES SET DOWN ON HIS TABLE: Darren comes round ("Thanks. Sit, sit."), and the turn's film */
    function coffeeDown() {
      if (phase !== 'close' || play.busy || !play.found.has('v')) return false;
      kit.objective(null, { complete: true });
      play.busy = true; const run = play.run;
      carry(cups52, null); WORLD.cupsAt('table');
      sfx52('u52cup', 0.4, panTo(TABLE.x, TABLE.z));
      sayDarren('dr52o7');
      andThen(() => { if (!live(run)) return;
        if (kit.fade) kit.fade(1, 0.5);
        after(0.6, () => { if (!live(run)) return;
          play.busy = false; book('safe');
          film('turn', () => { worldPhase('safe'); safeBegin([]); if (kit && kit.fade) kit.fade(0, 0.6); }); }); });
      return true;
    }

    /* ================================================================ PLAY I · KEEP HIM SAFE (the plan's 5, beat 2) */
    const safe52 = { tableK: 0 };
    /* DARREN AS THE TAKING-OVER LEFT HIM (the plan's 5, beat 2: "half-slumped on the bench seat, shaking, eyes half open,
       white"): his Taken take held in its stretch that clears the backrest (TAKEN_WIN, c_cast.js: R20), his eyes rolled up;
       laid on the bench, his lying (c_cast.js standAt), his eyes still rolled up, until the call brings him back */
    /* (build 13, R30: "His hands are clipping through his legs": Taken's hands sank 8 cm into his thighs in the stretch he was held
       in; Meshy's Taken2 (bought for it: his arms dropped limp beside the bench, trembling) in its still stretch TAKEN2_WIN, his
       hands clear of his legs and his back of the backrest, measured (tools/probes/e5c2bench.mjs HANDS=1); Taken where his file
       has no Taken2) */
    function darrenTaken() { const P = cast.darren; if (!P) return; standAt(P, DARREN_SIT);
      whenReady(P, () => { if (P.acts.Taken2) { hold(P, 'Taken2', TAKEN2_WIN[0], TAKEN2_WIN[1], 0.4, TAKEN2_WIN[2]); P.group.position.x = DARREN_SIT.x + TAKEN2_DX; }
                           else hold(P, 'Taken', TAKEN_WIN[0], TAKEN_WIN[1], 0.4, TAKEN_WIN[2]); });
      darrenEyes(true); lyingSolid(false); auraOf(1, 0); }
    function darrenLaid() { const P = cast.darren; if (!P) return; standAt(P, STATION.tug.darren); darrenEyes(true); lyingSolid(true); auraOf(1, 0); whenReady(P, headSpot); after(0.3, () => headSpot(cast.darren)); }
    /* (his forehead where he lies, read from his own head as the take lays it: the marks and the tug's line end there) */
    /* (build 7: ON HIS FOREHEAD, read from his head's own bones as his take lays them: his rig's Head (the skull's foot),
       head_end (its crown) and headfront (his face). MEASURED as he lies (tools/probes/e5c2head.mjs, his head's own skin, 41,404
       points): it runs from 0.032 below Head to 0.267 along the crown, and its forehead (two thirds of that, the skin furthest
       out on the face's side) is 0.171 along the crown and 0.143 out: 0.687 of head_end's way and 0.944 of headfront's, laid
       1 cm proud of the skin. It had been his Head bone 9 cm straight up and 4 cm along -z: as he lies face up that hung over
       his face, and the tug's lens, at his head's end, drew it on his neck below his chin) */
    const _hH = new THREE.Vector3(), _hE = new THREE.Vector3(), _hF = new THREE.Vector3();
    function headSpot(P) { if (!P || !P.head) return; if (P.mixer) P.mixer.update(0); P.group.updateMatrixWorld(true); P.head.getWorldPosition(_hH);
      const be = P.bone && (P.bone.head_end || P.bone.Head_end), bf = P.bone && (P.bone.headfront || P.bone.HeadFront);
      if (be && bf) { be.getWorldPosition(_hE); bf.getWorldPosition(_hF);
        const up = _hE.clone().sub(_hH), out = _hF.clone().sub(_hH); out.addScaledVector(up, -out.dot(up) / Math.max(1e-6, up.lengthSq()));
        const v = _hH.clone().addScaledVector(up, 0.687).addScaledVector(out, 0.944);
        SPOT.head.x = v.x; SPOT.head.y = v.y; SPOT.head.z = v.z; return; }
      SPOT.head.x = _hH.x; SPOT.head.y = _hH.y + 0.09; SPOT.head.z = _hH.z - 0.04; }
    function darrenBack() { const P = cast.darren; if (!P) return; standAt(P, DARREN_SIT); darrenEyes(false); lyingSolid(false); auraOf(0, 0); }
    function lyingSolid(on) { if (things.darrenSolid) things.darrenSolid.position.y = on ? 0.6 : -5; }
    function safeBegin(found) {
      lookAt0(LOOK_OF.safe); warm('safe');
      WORLD.glassOn(false); WORLD.amuletAt('shelf'); WORLD.parcelAt('none');
      for (const c of found) play.found.add(c);
      if (play.found.has('t')) safe52.tableK = 1;
      tableAt(safe52.tableK);
      if (play.found.has('l')) darrenLaid(); else darrenTaken();
      if (kit && kit.vision) kit.vision(false);
      objectiveFor({ complete: false });
      groan52.next = dayClock.t + 2.5;
      /* (a Continue after he was checked on: the eye asks for him again) */
      const run = play.run;
      if (play.found.has('c') && !play.found.has('v')) after(0.4, () => { if (live(run)) sightTick(); });
    }
    /* the table slides clear of him (no hands drawn: R17), on the wall clock */
    /* (WORLD's own: the table slid clear toward the window with its cups, its pool and its collision; c_play's first one slid
       it 0.9 m along -x, onto his chair) */
    function tableAt(k) { if (WORLD.tableAt) WORLD.tableAt(k); }
    function moveTable() {
      if (phase !== 'safe' || play.busy || play.found.has('t')) return false;
      got('t'); kit.objective(null, { complete: true });
      const run = play.run, t0 = wallClock.t;
      sfx52('u52scrape', 0.45, panTo(TABLE.x, TABLE.z));
      const step = () => { if (!live(run)) return; const k = c01((wallClock.t - t0) / 0.8); safe52.tableK = k; tableAt(k); if (k < 1) after(0.05, step);
        else { play.busy = true; say('zv52k4'); andThen(() => { play.busy = false; objectiveFor(); }); } };   // "Okay. Okay, I got you." (build 13)
      step();
      return true;
    }
    function layDown() {
      if (phase !== 'safe' || play.busy || !play.found.has('t') || play.found.has('l')) return false;
      got('l'); kit.objective(null, { complete: true });
      /* (from sitting to lying is no take of his: the change is made in a short dip to black, never in view: v24.12. Build 13,
         R31 and R32: his words to Darren as he lays him down, Darren's groan in the dark, and from here the brooding music) */
      play.busy = true; const run = play.run;
      say('zv52k5');                                           // "Come. Lie down. Slowly."
      if (kit.fade) kit.fade(1, 0.3);
      after(0.9, () => { if (live(run)) sfx52('u52grn2', 0.55, darrenPan()); });
      after(1.0, () => { if (!live(run)) return; darrenLaid(); safe52.music = true;
        /* (build 7: in the same black his eyes go down to Darren where he now lies, his head and chest in the picture, where the
           next order is: from the bench he had looked at, Darren was under the foot of the picture, the order's mark at its edge) */
        { const L = STATION.tug.darren, dx = L.x - yaw.position.x, dz = (L.z - 0.25) - yaw.position.z; yaw.rotation.y = Math.atan2(-dx, -dz);
          pitch.rotation.x = Math.max(-1.0, Math.atan2(0.2 - EYE, Math.hypot(dx, dz))); }
        if (kit.fade) kit.fade(0, 0.6);
        say('zv52k6');                                         // "Stay with me, Darren."
        andThen(() => { play.busy = false; objectiveFor(); }); });
      return true;
    }
    function checkOn() {
      if (phase !== 'safe' || play.busy || !play.found.has('l') || play.found.has('c')) return false;
      got('c'); kit.objective(null, { complete: true });
      play.busy = true; const run = play.run;
      /* (build 13, R42 and R44: he speaks to Darren and IT answers, in its own language, not him; ice cold to the touch) */
      say('zv52k3');                                           // "Darren. Darren, can you hear me?"
      queueFn(() => { sfx52('u52stcold', 0.45, 0); shake52.jolt = 1; });
      queueGap(0.5);
      phiSay('u52phi4', 0.85);                                 // "Ngoh khruam... motuu ngaa." (it, through him)
      say('zv52k7');                                           // "His body was ice cold. And it was talking. Not in any language I knew."
      say('zv52k2');                                           // "Pho was not around. I was still an amateur, but I tried anyway."
      andThen(() => { play.busy = false; objectiveFor(); sightTick(); });
      return true;
    }
    /* SPIRIT VISION ON HIM (build 13: an order, R38 and R44): the dark over him swelling, thickest at his forehead; it speaks
       again (u52phi1, the phrase it keeps saying, captioned as heard); his two lines */
    function seenHim() {
      if (phase !== 'safe' || play.busy || !play.found.has('c') || play.found.has('v')) return;
      got('v'); kit.objective(null, { complete: true });
      play.busy = true;
      sfx52('u52stlook', 0.5, 0);
      queueGap(0.6);
      phiSay('u52phi1', 0.9);                                  // "Ngarueh tosa... khalim nureh. Ngarueh tosa."
      say('zv52k1');                                           // "It's saying something. I can't make out any of it."
      say('zv52k8');                                           // "It's sitting right on his forehead."
      andThen(() => { play.busy = false; objectiveFor(); });
    }
    function drawOut() {
      if (phase !== 'safe' || play.busy || !play.found.has('c') || !play.found.has('v')) return false;
      kit.objective(null, { complete: true });
      play.busy = true; const run = play.run;
      say('zv52k9');                                           // "Okay. Let's try." (build 13)
      andThen(() => { if (!live(run)) return; play.busy = false; book('tug'); tugBegin(); });
      return true;
    }
    /* Spirit Vision opened on him: the murmur he cannot make out (his line, once) */
    function onVision(on) {
      if (on && phase === 'ask' && thread.asked && !play.found.has('e')) { threadSeen(); return; }
      /* (build 13: each sight of Darren an order of its own, seen when the order stands AND he is in view: opened facing the
         shelf, the first try spent the moment on the wall (photographed); sightTick below waits for him to be looked at) */
      sightTick();
    }
    const _dv = new THREE.Vector3();
    function darrenInView() {
      const P = cast.darren; if (!P || !P.ready || P.hidden) return false;
      if (P.head) P.head.getWorldPosition(_dv); else _dv.set(P.group.position.x, 1.2, P.group.position.z);
      camera.updateMatrixWorld(); _dv.project(camera);
      return _dv.z < 1 && Math.abs(_dv.x) < 0.75 && Math.abs(_dv.y) < 0.8;
    }
    function sightTick() {
      if (play.busy || !visOpen() || getState() !== 'play') return;
      if (phase === 'close' && play.found.has('m') && !play.found.has('v') && darrenInView()) seenDarren();
      else if (phase === 'safe' && play.found.has('c') && !play.found.has('v') && darrenInView()) seenHim();
    }

    /* ================================================================ PLAY II · THE TUG OF WAR (the plan's 6): the engine's
       own kind, `tug` (ENGINE, M2: the eighty-third seam, docs/V30.0-E5C2-SEAMS.md): the line from the foot of the screen
       to his forehead, the warned pull-backs, the cost through evCut, the strength that always runs out. The wall clock runs
       10:14 to 10:57 with the strength he spends (1 - ts: the seam's own suggestion). Its numbers the seam's own (about
       45 s of holding to spend him: drain 0.025 a second, a pull-back every 3.6 to 6 s warned 0.9 s). Build 6, the plan's 11:
       the taut line's creak as a hold begins, the yank's snap on every pull-back and the breath knocked out of him on one held
       through, his heart (kit.pulse) quicker as his strength runs down, his breath shortening under the music with it (the
       beds: bedsTick); Darren trembling as a pull-back is warned and jolted as it comes. His sight is shut as it begins (an
       event takes every input: the eye could not be shut again until it ends) */
    const TUG = { from: [10, 14], to: [10, 57] };
    /* (after the call: the phone says 'Call ended' at 10:58 as the teaching ends, so the café's clock reads 10:59 while he
       sits with Darren and through the question, whichever way he came there (played through, sitBegin had put it back to
       10:57, a minute behind the phone; a Continue into the question left the reset's 10:12: build 9, e5c2save.mjs) */
    const AFTER_CALL = '10:59';
    function clockOf(k) { const m0 = TUG.from[0] * 60 + TUG.from[1], m1 = TUG.to[0] * 60 + TUG.to[1], m = Math.round(m0 + (m1 - m0) * c01(k)); return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); }
    function tugBegin() {
      lookAt0(LOOK_OF.tug); warm('tug');
      if (kit && kit.vision) kit.vision(false);
      tug52.held = false; tug52.creakAt = 0; tug52.bpm = 0; tug52.yankAt = 0; tug52.oofAt = 0; tugMix.ts = 1; tugMix.warnK = 0; tugMix.on = false; tugMix.live = false;
      worldPhase('tug'); darrenLaid();
      /* (looking down at his forehead from where he stands at Darren's head) */
      { const H = SPOT.head, dx = H.x - yaw.position.x, dz = H.z - yaw.position.z; yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(H.y - EYE, Math.hypot(dx, dz)); }
      if (WORLD.clock) WORLD.clock(clockOf(0));
      objectiveFor({ complete: false });
      const run = play.run;
      after(0.6, () => { if (!live(run) || !kit || !kit.event) return;
        const brief = W.evTugBrief + ' ' + (TOUCHY ? W.evTugTouch : W.evTugKey);
        /* (R23, 4 Dec 2026: "more like a music rhythm game ... 3 colour bars ... hold the keys for each long bar that comes
           down, hit and release at the proper timing. And it gets progressively harder and harder until the end"; R24: three
           keys on a desktop, a finger on each lane on a phone): the engine's rhythm game (the eighty-fourth seam), its bars
           coming down from his forehead, on its own music's beat (sound/beat.py: u52m3beat at 120.02 beats a minute, the first
           at 0.4791 s), faster and closer to the end of its 92 s; it cannot be won (the knot never past two thirds) and his
           strength runs out first for nearly everyone: the call to Thailand follows either way. R25, R26 (the same day: "Tweak
           the minigame so it doesn't look that out of place in this spiritual game"; "Now it looks too cartoonish like guitar
           hero"): the engine draws it as threads of light from his forehead with dark streaks coming down them, its colours
           soft (the engine's own, RH_COLORS) */
        /* (build 13, R33, Chad: "a sound as each bar comes down ... right, wrong and miss sounds with variations ... player
           voicelines as it gets harder ... every miss or imperfect: Darren growls and sways side to side, the screen shakes, a
           short red vignette, damage to all three stats ... a wraith's sound for each bar cleared": tugFx below. The engine's
           own clean-release sound is off (good: false): a bar cleared is the wraith's cry) */
        sfx52('u52sttug', 0.5, 0);
        kit.event({ kind: 'rhythm', label: W.evTugTitle, brief, at: () => SPOT.head, music: 'u52m3beat', musicVol: 0.85,
                    bpm: TUGR.bpm, beat0: TUGR.beat0, first: TUGR.first, len: TUGR.len, seed: 52,
                    good: false,
                    onSpawn: (rep) => { if (live(run)) tugSpawn(rep); },
                    onHit: (rep) => { if (live(run)) tugHit(rep); },
                    onRelease: (rep) => { if (live(run)) tugClear(rep); },
                    onLevel: (tm, ts, held, state, info) => { if (!live(run)) return;
                      if (WORLD.clock) WORLD.clock(clockOf(Math.max(1 - ts, ((info && info.t) || 0) / TUGR.len))); tugLevel(ts, held, state, info); },
                    onMiss: (rep) => { if (live(run)) tugYank(rep); } })
          .then(r => { if (!live(run) || !r || r.aborted) return; tugDone(r); }); });
    }
    /* THE TUG OF WAR'S ANSWERS (build 13, R33). Every sound one of its variations, taken in turn from a seeded stream (so a
       replay hears the same), each at most so often (near the end several bars a second come and go: a din otherwise):
         a bar coming into view   u52rspawn1..3, panned to its thread (left, middle, right)
         caught on time           u52rgood1..3 (the cord of light thrums); a PERFECT or GREAT
         caught off time          u52roff1..2 (it slips): a GOOD or SLIGHT, and a bar let go too soon: tugHurt(0.5)
         lost (let pass, held through)   u52rmiss1..3 (it yanks back): tugHurt(1)
         cleared (let go on time)  u52wraith1..3: a piece of it torn away, its cry
       tugHurt: Darren growls through it (u52grl1..3, the Phi's chain) or groans (u52grn1..4) and jerks side to side (laid on his
       place as a few centimetres and a few degrees about his length, taken off again: never a pose), the picture shakes (laid
       on the look as deltas and taken off again: v11.1), a short red edge (kit.flash), and all three stats down (Chad's own
       word for this game, R33: Wisdom too, the exception to v7.0), through evCut, a little each time and never past TUGCOST's
       caps; the engine's own price (Sanity, its `cost` and `costMax`) stays as it was. Now and then, on a lost bar, it shouts
       in its own language (u52phi3, "Let go!" to him; its words where captions go) */
    const TUGFX = { q: 52, spawnAt: -9, goodAt: -9, offAt: -9, missAt: -9, clearAt: -9, growlAt: -9, phiAt: -9, voiceTo: -9, lineI: 0,
                    paid: { sanity: 0, awareness: 0, wisdom: 0 }, sway: 0, swayDir: 1, swayT: 0, shake: 0, shakeT: 0 };
    const TUGCOST = { miss: { sanity: 0, awareness: 1.0, wisdom: 0.5 }, off: { sanity: 0.6, awareness: 0.4, wisdom: 0.2 },
                      cap: { sanity: 8, awareness: 12, wisdom: 6 } };
    const tugRnd = () => ((TUGFX.q = (TUGFX.q * 9301 + 49297) % 233280) / 233280);
    const tugPick = (list) => list[Math.floor(tugRnd() * list.length) % list.length];
    const lanePan = (l) => [-0.45, 0, 0.45][l] || 0;
    function tugSpawn(rep) {
      const now = wallClock.t; if (now < TUGFX.spawnAt) return; TUGFX.spawnAt = now + 0.22;
      sfx52(tugPick(['u52rspawn1', 'u52rspawn2', 'u52rspawn3']), 0.3, lanePan(rep.lane));
    }
    function tugHit(rep) {
      const now = wallClock.t, g = rep && rep.grade;
      if (g === 'perfect' || g === 'great') { if (now >= TUGFX.goodAt) { TUGFX.goodAt = now + 0.18; sfx52(tugPick(['u52rgood1', 'u52rgood2', 'u52rgood3']), 0.42, lanePan(rep.lane)); } return; }
      if (now >= TUGFX.offAt) { TUGFX.offAt = now + 0.25; sfx52(tugPick(['u52roff1', 'u52roff2']), 0.45, lanePan(rep.lane)); }
      tugHurt(0.5, 'off');
    }
    function tugClear(rep) {
      const now = wallClock.t; if (now < TUGFX.clearAt) return; TUGFX.clearAt = now + 0.4;
      sfx52(tugPick(['u52wraith1', 'u52wraith2', 'u52wraith3']), 0.4, lanePan(rep.lane) * 0.6);
    }
    function tugHurt(k, kind) {
      const now = wallClock.t;
      shake52.jolt = Math.max(shake52.jolt, k);
      TUGFX.sway = Math.max(TUGFX.sway, k); TUGFX.swayDir = -TUGFX.swayDir; TUGFX.swayT = 0;
      TUGFX.shake = Math.max(TUGFX.shake, k); TUGFX.shakeT = 0;
      if (kit && kit.flash) kit.flash({ color: 'rgba(150,14,10,' + (0.16 + 0.1 * k).toFixed(2) + ')', secs: 0.28 });
      if (now >= TUGFX.growlAt && now >= TUGFX.voiceTo) { TUGFX.growlAt = now + 1.6 + tugRnd() * 1.4;
        sfx52(tugPick(k >= 1 ? ['u52grl1', 'u52grl2', 'u52grl3', 'u52grn1', 'u52grn3'] : ['u52grn2', 'u52grn4', 'u52grl2']), k >= 1 ? 0.55 : 0.42, darrenPan()); }
      const C = TUGCOST[kind] || TUGCOST.miss;
      for (const st of ['sanity', 'awareness', 'wisdom']) {
        const room = TUGCOST.cap[st] - TUGFX.paid[st], c = Math.min(C[st] || 0, room);
        if (c > 0 && kit && kit.award) { TUGFX.paid[st] += c; kit.award(st, -c, { minigame: true }); }
      }
    }
    /* HIS LINES CLIMBING AS IT GETS HARDER (R33: "There should be player voicelines as it gets harder and harder"), each once,
       on the rhythm game's own clock (its share of the chart) or as his strength runs low, never over another voice (the
       engine's beat sounds aside); after "What do you want?" it answers him in its own language (u52phi2, "It is owed.") */
    const TUG_LINES = [[0.07, 'zv52g1'], [0.2, 'zv52g2'], [0.33, 'zv52g3'], [0.47, 'zv52g4'], [0.6, 'zv52g5'], [0.72, 'zv52g6'], [0.86, 'zv52g7']];
    function tugLines(u, ts) {
      const now = wallClock.t; if (now < TUGFX.voiceTo || TUGFX.lineI >= TUG_LINES.length) return;
      const [at, name] = TUG_LINES[TUGFX.lineI];
      if (u < at && !(name === 'zv52g7' && ts < 0.25)) return;
      TUGFX.lineI++;
      if (soundOff && soundOff()) showLine(name); else if (worldSfx) worldSfx(name, 1, 1, 0);
      heard.add(name); TUGFX.voiceTo = now + (SECS[name] || 2) + 0.5;
      if (name === 'zv52g6') { const run = play.run; after(SECS[name] + 0.5, () => { if (!live(run) || !(kit && kit.eventActive && kit.eventActive())) return;
        if (!(soundOff && soundOff()) && worldSfx) worldSfx('u52phi2', 0.85, 1, darrenPan()); faceSay('u52phi2'); phi52.until = wallClock.t + PHI_SECS.u52phi2;
        TUGFX.voiceTo = wallClock.t + PHI_SECS.u52phi2 + 0.4; }); }
    }
    /* the picture shaken and Darren jerked side to side, every frame of the tug (taken off again when it ends) */
    const tugShake = { yaw: 0, pitch: 0 };
    function tugShakeTick(wdt, st) {
      /* (the last frame's delta off first, so the look stays his: v11.1) */
      if (tugShake.yaw || tugShake.pitch) { yaw.rotation.y -= tugShake.yaw; pitch.rotation.x -= tugShake.pitch; tugShake.yaw = 0; tugShake.pitch = 0; }
      TUGFX.shake = Math.max(0, TUGFX.shake - (wdt || 0) / 0.35); TUGFX.shakeT += wdt || 0;
      TUGFX.sway = Math.max(0, TUGFX.sway - (wdt || 0) / 0.9); TUGFX.swayT += wdt || 0;
      if (phase !== 'tug' || st !== 'play' || !(TUGFX.shake > 0.001)) return;
      const a = 0.011 * TUGFX.shake * TUGFX.shake, t = TUGFX.shakeT;
      tugShake.yaw = a * Math.sin(t * 97); tugShake.pitch = a * 0.8 * Math.sin(t * 83 + 1.1);
      yaw.rotation.y += tugShake.yaw; pitch.rotation.x += tugShake.pitch;
    }
    function tugShakeOff() { if (tugShake.yaw || tugShake.pitch) { yaw.rotation.y -= tugShake.yaw; pitch.rotation.x -= tugShake.pitch; } tugShake.yaw = 0; tugShake.pitch = 0; TUGFX.shake = 0; TUGFX.sway = 0; }
    function tugFxReset() { Object.assign(TUGFX, { q: 52, spawnAt: -9, goodAt: -9, offAt: -9, missAt: -9, clearAt: -9, growlAt: -9, phiAt: -9, voiceTo: -9, lineI: 0,
      paid: { sanity: 0, awareness: 0, wisdom: 0 }, sway: 0, swayDir: 1, swayT: 0, shake: 0, shakeT: 0 }); tugShakeOff(); }
    /* the tug's sound and his body, every frame of it (its numbers: the seam's report) */
    const tug52 = { held: false, creakAt: 0, bpm: 0 };
    /* (the rhythm game's grid: its music measured by sound/beat.py; its first streak on the 7th beat, 3.48 s in, so the first
       come the whole length of their threads into view before they are held; its chart to 92 s of the music's 100) */
    const TUGR = { bpm: 120.02, beat0: 0.4791, first: 3.48, len: 92 };
    function tugLevel(ts, held, state, info) {
      tugMix.ts = ts; tugMix.on = state !== 'lead' && state !== 'done'; tugMix.live = state !== 'done';
      if (tugMix.on) tugLines(((info && info.t) || 0) / TUGR.len, ts);
      /* (a bar lost jolts the line, Darren and the drone; `warnK` is the game's jolt, 1 falling to 0 over half a second) */
      tugMix.warnK = (info && info.warnK) || 0;
      shake52.k = tugMix.warnK > 0.02 ? 0.35 + 0.65 * tugMix.warnK : 0;
      /* (the creak as a hold begins: its take rises over 3.9 s, so one at most every 2.4 s) */
      if (held && !tug52.held && dayClock.t >= tug52.creakAt) { sfx52('u52creak', 0.16, 0); tug52.creakAt = dayClock.t + 3.2; }
      tug52.held = !!held;
      /* (his heart: 96 a minute as it begins, 160 as his strength runs out) */
      const bpm = Math.round(96 + 64 * (1 - ts));
      /* (R23: his heart is drawn on the HUD but not heard while the rhythm game's music plays: a heartbeat at its own rate
         beat against the music's 120, and the bars are played to the music) */
      if (kit && kit.pulse && Math.abs(bpm - tug52.bpm) >= 4) { tug52.bpm = bpm; kit.pulse({ bpm, secs: 1.5, sound: null }); }
    }
    function tugYank(rep) {
      /* (a bar missed or held past its end: the line yanked back and the breath knocked out of him; one let go too soon only
         slips, a smaller sound) */
      if (rep && rep.result === 'dropped') { sfx52('u52creak', 0.12, 0); if (wallClock.t >= TUGFX.offAt) { TUGFX.offAt = wallClock.t + 0.25; sfx52(tugPick(['u52roff1', 'u52roff2']), 0.45, lanePan(rep.lane)); } tugHurt(0.5, 'off'); return; }
      shake52.jolt = 1;
      if (wallClock.t >= TUGFX.missAt) { TUGFX.missAt = wallClock.t + 0.3; sfx52(tugPick(['u52rmiss1', 'u52rmiss2', 'u52rmiss3']), 0.5, lanePan(rep.lane)); }
      tugHurt(1, 'miss');
      /* (now and then it shouts at him in its own language: "Let go!") */
      if (wallClock.t >= TUGFX.phiAt && wallClock.t >= TUGFX.voiceTo && tugRnd() < 0.35) { TUGFX.phiAt = wallClock.t + 9 + tugRnd() * 6;
        const run = play.run; after(0.35, () => { if (!live(run)) return; if (!(soundOff && soundOff()) && worldSfx) worldSfx('u52phi3', 0.8, 1, darrenPan()); faceSay('u52phi3');
          phi52.until = wallClock.t + PHI_SECS.u52phi3; TUGFX.voiceTo = wallClock.t + PHI_SECS.u52phi3 + 0.3; }); }
      /* (the yank once in 0.6 s at most and his breath knocked out once in 1.5 s: near the end bars are lost several a second) */
      if (dayClock.t >= (tug52.yankAt || 0)) { tug52.yankAt = dayClock.t + 0.6; sfx52('u52yank', 0.32, 0); if (kit && kit.pulse) kit.pulse({ kick: true }); }
      if (dayClock.t >= (tug52.oofAt || 0)) { tug52.oofAt = dayClock.t + 1.5; const run = play.run; after(0.08, () => { if (live(run)) sfx52('u52oof', 0.36, 0); }); }
    }
    function tugDone(r) {
      if (kit && kit.pulse) kit.pulse(null);
      tugMix.on = false; tugMix.live = false; shakeOff(); tugShakeOff();
      /* (his strength spent: the sting; build 13) */
      sfx52('u52stspent', 0.55, 0);
      if (WORLD.clock) WORLD.clock(clockOf(1));
      book('sit');
      /* (the teaching ends on its own black, handed to the kit's fade (z_tail.js keepFade): it is lifted here once Darren is
         back on the bench and he is at his place, 0.8 s. Build 7, found by the real play-through (tools/probes/e5c2play.mjs):
         nothing lifted it, so from build 3 on the water was fetched in the dark, the picture back only as he sat down) */
      film('call', () => film('teach', () => { worldPhase('sit'); sitBegin([]); if (kit && kit.fade) kit.fade(0, 0.8); }));
    }

    /* ================================================================ PLAY III · SIT WITH HIM (the plan's 5, beat 6) */
    function sitBegin(found) {
      lookAt0(LOOK_OF.sit); warm('sit'); darrenBack();
      /* (the table and his chair back between them, in the black after the call: build 8, found by the real play-through.
         Only a Continue (applyPhase) put them back; played through, the table stayed slid clear from the tug of war, and at
         the question the amulet and the glass stood in the air where its top should be) */
      safe52.tableK = 0; tableAt(0);
      WORLD.glassOn(found.includes('s')); WORLD.amuletAt(found.includes('s') ? 'table' : 'shelf'); WORLD.parcelAt('none');
      for (const c of found) play.found.add(c);
      if (WORLD.clock) WORLD.clock(AFTER_CALL);
      if (kit && kit.vision) kit.vision(false);
      /* (a Continue after the water: the glass back before him until he sits; build 7, e5c2save.mjs: it was put away, the order
         "Sit with him." standing with nothing carried) */
      if (play.found.has('w') && !play.found.has('s')) carry(glass52, 'glass');
      if (play.found.has('s')) { confessed(); return; }
      /* (build 13, R35 and R36: as the black lifts, he asks; Darren, weak, is thirsty: the order follows them) */
      if (!play.found.has('w')) {
        play.busy = true; const run = play.run;
        after(0.9, () => { if (!live(run)) return;
          say('zv52s1');                                       // "Hey. You okay?"
          sayDarren('dr52s2');                                 // "Ya... okay. Just very thirsty."
          andThen(() => { play.busy = false; objectiveFor({ complete: false }); }); });
        return;
      }
      objectiveFor({ complete: false });
    }
    function fetchWater() {
      if (phase !== 'sit' || play.busy || play.found.has('w')) return false;
      got('w'); kit.objective(null, { complete: true });
      sfx52('u52tap', 0.45, panTo(SPOT.tap.x, SPOT.tap.z));    // (the tap run into the glass: build 6)
      carry(glass52, 'glass');                                 // (the glass floats before him: R17)
      objectiveFor();
      return true;
    }
    function sitDown() {
      if (phase !== 'sit' || play.busy || !play.found.has('w') || play.found.has('s')) return false;
      kit.objective(null, { complete: true });
      /* (he sits down across the table from Darren in a short dip to black: the glass set down by Darren, the amulet he has
         brought from the shelf on the table between them; his place at his chair, his eyes on Darren: v24.12) */
      play.busy = true; const run = play.run;
      if (kit.fade) kit.fade(1, 0.3);
      after(0.4, () => { if (!live(run)) return;
        carry(glass52, null); WORLD.glassOn(true); WORLD.amuletAt('table');
        sfx52('u52glass', 0.4, 0);                             // (the glass set down by him, in the dark)
        seatHim();
        if (kit.fade) kit.fade(0, 0.6);
        after(0.7, () => { if (!live(run)) return;
          /* (build 13, R42: what passes between them before he admits it; the music turns to the confession's as he starts) */
          sayDarren('dr52s3');                                 // "Thanks, bro."
          say('zv52s2');                                       // "Darren. Pho says you promised it something. You know what he means?"
          queueFn(() => { sit52.conf = true; });
          sayDarren('dr52s1');                                 // the confession
          andThen(() => { got('s'); play.busy = false; confessed(); }); }); });
      return true;
    }
    const sit52 = { conf: false };
    /* the amulet on the table between them (w52amulet), the thread in Spirit Vision (build 6: THE THREAD, below), the decision */
    function confessed() {
      if (phase !== 'sit') return;
      book('ask'); askBegin();
    }

    /* ================================================================ THE DECISION (the plan's 7): opened as the amulet is
       set down. Not timed; the world is held while the panel is open (v11.4). It opens here, and again at the table after a
       step back (d_play.js: the pile is live only while the question stands) */
    function openDecision() {
      decOpen = true;
      /* (build 9, the real play-through: his sight stayed open as the question opened, so it was read over his sight's grey
         with his heart still beating from its strain. The thread has been seen: his sight is shut as the question opens and
         the strain's heart let go, nothing of play left running under the panel, v11.4) */
      if (kit && kit.vision && visOpen()) kit.vision(false);
      if (kit && kit.pulse) kit.pulse(null); strain.step = -1;
      if (getState() === 'play') startDecision();
    }
    /* (build 6, the plan's 5 beat 6: "Spirit Vision on it: a faint dark thread from the amulet to him". A beat that matters is
       guaranteed to be seen (v21.17): the question opens only once he has looked at the amulet through his sight, by a press of
       the eye (v21.9: never a timer for looking), the eye asking for it; his sight already open, it is seen at once. The thread
       stands 3.6 s, then the order is done and the question opens. A Continue after it (`ask:e`) opens the question) */
    /* SEATED IN HIS CHAIR ACROSS THE TABLE (build 6: "Sit with him" stood him at his chair's place at standing height, 1.62,
       the table and the amulet under the foot of the picture). As episode 5 chapter 1 seats him (kit.pose 'lying' holds the eye
       low, kit.root keeps him there): his eyes at the films' own height in that chair (c_yfilm.js TABLE_EYE, 1.18), looking
       down on the amulet with Darren above it, the look free about the table and the bench; let go by playClear */
    /* (the look as he sits: on a desk -0.3, the amulet low in the picture, Darren's face above it; on a phone -0.14, as the stats
       stand over the picture's top fifth there: at -0.36 his face stood under them, the amulet then at the foot of the picture.
       Measured from his chair: his face 1.28 m off at +5 degrees, the amulet 0.62 m off at -34) */
    const SEAT52 = { y: 1.18, span: 1.15, lo: -0.95, hi: 0.5, get pitch() { return isNarrow() ? -0.14 : -0.3; } };
    let seated52 = false;
    function seatHim() {
      if (!kit) return;
      const A = STATION.ask.at;
      yaw.position.set(A.x, SEAT52.y, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = SEAT52.pitch;
      if (kit.pose) kit.pose('lying', { y: SEAT52.y, yaw: A.ry, span: SEAT52.span, pitchLo: SEAT52.lo, pitchHi: SEAT52.hi, secs: 0.05 });
      if (kit.root) kit.root(true);
      seated52 = true;
    }
    function unseat52() { if (seated52 && kit && kit.root) kit.root(false); seated52 = false; }
    function askBegin() {
      lookAt0(LOOK_OF.ask); warm('ask');
      if (!seated52) seatHim();
      WORLD.glassOn(true); WORLD.amuletAt('table'); WORLD.parcelAt('none');
      if (WORLD.clock) WORLD.clock(AFTER_CALL);
      if (kit) { kit.objective(null, { complete: false }); kit.waypoint(null); }
      thread.asked = false; thread.shown = false;
      const run = play.run;
      if (play.found.has('e')) { after(1.2, () => { if (live(run)) openDecision(); }); return; }
      /* (build 13, R38: "After darren admits about not going back, the player should also say something before objective asks to
         open spirit vision") */
      play.busy = true;
      after(0.8, () => { if (!live(run)) return;
        say('zv52s3');                                         // "Can I look at it?"
        andThen(() => { if (!live(run)) return; play.busy = false;
          thread.asked = true;
          if (visOpen()) { threadSeen(); return; }
          thread.shown = true;
          if (kit) { kit.objective(W.objThread); kit.waypoint(SPOT.amulet); } }); });
    }
    function threadSeen() {
      if (play.busy || play.found.has('e')) return;
      play.busy = true; const run = play.run;
      if (kit) kit.waypoint(null);
      /* (build 13, R39 and R44: the thread's sting; from the amulet its whisper in its own language, the phrase it kept saying
         quieter now, its words where captions go; his line; Darren's question, and then the decision) */
      sfx52('u52stthread', 0.45, 0);
      /* (R58, 7 Dec 2026: "There should be no more spirit voices after pho is done": the amulet's whisper is gone; the sting
         and his line stay) */
      const done = () => { if (!live(run)) return;
        if (thread.hold) { after(0.5, done); return; }         // (a probe's hold, to photograph the thread: stage.dbg.thread)
        got('e');
        if (kit) kit.objective(null, thread.shown ? { complete: true } : undefined);
        say('zv52s4');                                         // "It's still tied to you. Right into your chest."
        sayDarren('dr52s4');                                   // "So what do I do now?"
        andThen(() => { play.busy = false; after(0.4, () => { if (live(run)) openDecision(); }); }); };
      after(4.6, done);
    }

    /* ================================================================ THE PLAY'S SOUND (the plan's 11; build 6: until then the
       play was silent but for its voices, every sound the films'). The sounds each phase can ask for are warmed as it begins
       (v10.2), its lines with them.
       THE BEDS (a_head.js `ambience`), eased by phase and beat: the café after closing; in `safe` under it the low drone that
       took the fridge's place at the turn, up once he has checked on him (the plan's 5 beat 2), and while his sight is open
       the Pee's murmur in it; in the tug of war its music, the wall clock, the drone and the murmur up as each pull-back is
       warned, his breath shortening as his strength runs down (its rate raised with it); after the call the fridge's hum back
       (the room a room again) and the confession's music, under the question too. Under a film, and under the cards after an
       ending (e5c1's R107), every one is 0: a film's own are its cues. LEVELS (v5.26): the café's where the opening film leaves
       it (0.5); the rest by their measured loudness (masters/v30.0/sound/measures-out.json: about -14.5 dBFS each, the café's
       -27.3, the murmur's -20.4, the tug's music -12.2, the confession's -13.0) to sit at -31 to -37 dBFS, the music at about
       -27; every bed is ducked under a voice by the engine */
    /* (a bed's short name is never a sound's name: the assembler reads quoted names: the clock's is episode 1's) */
    const BED_NAMES = ['cafe', 'fridge', 'drone', 'pee', 'm3', 'm6', 'wallclk', 'brth', 'm6a', 'sus', 'm2d'];
    const BED_SND = { cafe: 'u52bcafe', fridge: 'u52fridge', drone: 'u52drone', pee: 'u52pee', m3: 'u52m3tug', m6: 'u52m6conf', wallclk: 'u52clock', brth: 'u52breath', m6a: 'u52m6after', sus: 'u52m1sus', m2d: 'u52m2dread' };
    const BED_EASE = { cafe: 1.2, fridge: 1.5, drone: 1.0, pee: 0.6, m3: 1.5, m6: 2.0, wallclk: 1.0, brth: 0.6, m6a: 2.5, sus: 2.0, m2d: 2.0 };
    /* (R63, R64, 7 Dec 2026: A FILM'S MUSIC HANDED TO PLAY WITH NO GAP: "there should be a smoother music transition into the
       gameplay , now the music feels abruptly cut off". A film names the bed play goes on with and how far in it is (`HAND52`,
       set by the film's own track from its clock: z_tail.js), and under the film and under the chapter's card that bed stands
       at the level its phase will give it, times k, laid straight on (the film's track is the curve); play then takes it at
       the same level, on the same source. The card after a film keeps it heard: the engine's state stays 'cine' until play.
       Let go the moment play's own beds take over. LEVELS, measured (the encoded files' level where they sound): the
       suspense -21.2 dB at 0.55 is -26.4, as the film had it (0.62, -25.4; R56 set 0.2, -35.2: ten decibels quieter than the
       film, the cut he heard); the dread -15.6 dB, a third of it where a phone plays (HARM at encode), at 0.38 is -24.0,
       -28.7 where a phone plays, beside the brooding music's -28.7 at 0.15) */
    const HAND52 = { bed: '', k: 0 };
    const HAND_LVL = { sus: 0.55, m2d: 0.38 };
    const BED_ON = new Set(['play', 'decide', 'menu', 'inventory', 'ledger', 'unlock', 'picture']);
    const BEDS = { mix: {}, at: {} };
    for (const k of BED_NAMES) BEDS.mix[k] = 0;
    DATA.ambience.beds.forEach((b, i) => { for (const k in BED_SND) if (BED_SND[k] === b[0]) BEDS.at[k] = i; });
    const tugMix = { ts: 1, warnK: 0, on: false, live: false };
    const visOpen = () => { const v = kit && kit.vision ? kit.vision() : null; return !!(v && (v.on || v.held)); };
    function bedsTick(wdt, st) {
      if (!(wdt > 0)) return;
      const want = {}; for (const k of BED_NAMES) want[k] = 0;
      const B = DATA.ambience.beds;
      let hand = '';
      if (BED_ON.has(st) && phase) {
        HAND52.bed = ''; HAND52.k = 0;
        const sight = visOpen();
        /* (build 13: closing up, the café after closing and its fridge, a breath of the Pee's murmur under his sight; R56, 7 Dec
           2026: under it the suspense the opening film ended on (u52m1sus, mean -23.2 dB), as loud as the safe phase's music;
           KEEP HIM SAFE, the brooding music from the moment he lays Darren down, R32) */
        if (phase === 'close') { want.cafe = 0.5; want.fridge = 0.09; want.pee = sight ? 0.05 : 0; want.sus = HAND_LVL.sus; }
        /* (R61: before he lays him down, music; R64, 7 Dec 2026: "there should be a dramatic suspenseful music playing and not
           the calm ambient music": the dread, handed over from the turn's end) */
        else if (phase === 'safe') { want.cafe = 0.5; want.drone = play.found.has('c') ? 0.16 : 0.11; want.pee = sight ? 0.3 : 0.04; if (safe52.music) want.m3 = 0.15; else want.m2d = HAND_LVL.m2d; }
        else if (phase === 'tug') {
          const spent = 1 - tugMix.ts;
          /* (R23: the rhythm game plays its own music, u52m3beat; the old tug's bed is silent under it, the café low, the wall
             clock's tick down so it never fights the beat. R61, 7 Dec 2026: "Silent meaning no music": until its music begins,
             under its briefing, the brooding music laying him down began goes on, `live` the game's first frame) */
          want.cafe = 0.22; want.drone = 0.08 + 0.1 * tugMix.warnK; want.pee = 0.08 + 0.14 * tugMix.warnK; want.m3 = tugMix.live ? 0 : 0.15;
          want.wallclk = 0.03; want.brth = tugMix.on ? 0.04 + 0.08 * spent : 0;
          if (B[BEDS.at.brth]) B[BEDS.at.brth][3] = 1 + 0.35 * spent;
        }
        /* (after the call: the tired calm, R42, until he starts to admit it; then the confession's music, under the question too) */
        else { want.cafe = 0.5; want.fridge = 0.07; want.wallclk = 0.05; if (phase === 'sit' && !sit52.conf) want.m6a = 0.16; else want.m6 = 0.18; }
      }
      /* (R63, R64: under a film's end and the card, the bed the film hands to: HAND52) */
      else if ((st === 'cine' || st === 'chapter') && HAND52.bed && HAND_LVL[HAND52.bed] != null) {
        hand = HAND52.bed; want[hand] = HAND_LVL[hand] * Math.max(0, Math.min(1, +HAND52.k || 0));
      }
      /* (R31 of docs/V33.0-E5C5-PLAN.md: Spirit Vision now draws the world's beds back as it opens, as it does where it began;
         the Pee's murmur is what his sight is opened to hear here, so it keeps its own level: the duck divided out of it) */
      const vk52 = kit && kit.vision ? ((kit.vision() || {}).k || 0) : 0, vdk52 = (DATA.vision && DATA.vision.sound && DATA.vision.sound.duck) || 0;
      const peeKeep = 1 / Math.max(0.4, 1 - vdk52 * vk52);
      for (const n of BED_NAMES) { BEDS.mix[n] += (want[n] - BEDS.mix[n]) * (n === hand ? 1 : (1 - Math.exp(-wdt / BED_EASE[n]))); if (B[BEDS.at[n]]) B[BEDS.at[n]][1] = n === 'pee' ? BEDS.mix[n] * peeKeep : BEDS.mix[n]; }
    }
    /* THE PLACE'S OWN SMALL SOUNDS (v21.13): one at a time from a seeded stream on the play's clock, each panned to where it
       comes from, held back while a voice speaks, only in the phases they fit, rewound by reset(): the espresso machine
       ticking as it cools, a motorbike and a far bus through the glass, now and then a gecko on the wall outside (where each
       comes from: atMachine the machine on the counter, atStreet the road through the glass) */
    const AMB_AT = { atMachine: () => [-1.2, -4.6], atStreet: () => [0.6, 7.0], atPendant: () => [-0.5, -4.55], atCups: () => [TABLE.x, TABLE.z] };
    const AMB52 = {
      close: { gap: [5.0, 9.0], list: [['u52espresso', 0.22, 'atMachine'], ['u52moto', 0.16, 'atStreet'], ['u52bus', 0.12, 'atStreet'], ['u52gecko', 0.13, 'atStreet']] },
      /* (build 13, R37: the café wrong once it has him: a light flickering, the cups rattling on their own) */
      safe: { gap: [5.0, 9.0], list: [['u52espresso', 0.2, 'atMachine'], ['u52moto', 0.15, 'atStreet'], ['u52flicker', 0.3, 'atPendant'], ['u52rattle', 0.3, 'atCups'], ['u52bus', 0.11, 'atStreet'], ['u52gecko', 0.13, 'atStreet']] },
      sit:  { gap: [7.0, 13.0], list: [['u52espresso', 0.18, 'atMachine'], ['u52moto', 0.13, 'atStreet'], ['u52bus', 0.1, 'atStreet']] },
      ask:  { gap: [8.0, 14.0], list: [['u52moto', 0.11, 'atStreet'], ['u52bus', 0.09, 'atStreet']] }
    };
    const amb52 = { next: -1, q: 1, phase: '' };
    const ambRnd = () => ((amb52.q = (amb52.q * 9301 + 49297) % 233280) / 233280);
    function ambTick() {
      const A = AMB52[phase]; if (!A) return;
      if (amb52.phase !== phase) { amb52.phase = phase; amb52.q = 1 + phase.length * 17; amb52.next = dayClock.t + 3 + ambRnd() * 3; }
      if (dayClock.t < amb52.next) return;
      if (lineBusy()) { amb52.next = dayClock.t + 1.5; return; }
      const it = A.list[Math.floor(ambRnd() * A.list.length) % A.list.length], at = AMB_AT[it[2]] ? AMB_AT[it[2]]() : null;
      sfx52(it[0], it[1], at ? panTo(at[0], at[1]) : 0);
      /* (the light that flickers with its sound: the pendant over the counter dips, eased back: WORLD.light) */
      if (it[0] === 'u52flicker' && WORLD.flicker) WORLD.flicker(1.6);
      amb52.next = dayClock.t + A.gap[0] + ambRnd() * (A.gap[1] - A.gap[0]);
    }
    /* a one-shot of the play (a literal name, warmed with its phase: v10.2), panned to where it comes from */
    function sfx52(name, vol, pan = 0) { faceSay(name); if (worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, 1, pan); }
    function panTo(x, z) { const dx = x - myX(), dz = z - myZ(), a = Math.atan2(dx, -dz) + yaw.rotation.y; return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75); }
    function soundReset() {
      for (const k of BED_NAMES) BEDS.mix[k] = 0;
      HAND52.bed = ''; HAND52.k = 0;
      for (const b of DATA.ambience.beds) { b[1] = 0; if (b.length > 3) b[3] = 1; }
      amb52.next = -1; amb52.q = 1; amb52.phase = '';
      tugMix.ts = 1; tugMix.warnK = 0; tugMix.on = false; tugMix.live = false; tug52.held = false; tug52.creakAt = 0; tug52.bpm = 0;
    }
    const LINE_WARM = { close: /^(zv52o[4-6]|dr52o[2567])$/, safe: /^zv52k/, tug: /^zv52g/, sit: /^(dr52s[123]|zv52s[12])$/, ask: /^(zv52s[34]|dr52s4|zv52[A-D])$/ };
    const WARM52 = {
      close: ['u52chair', 'u52cup', 'u52espresso', 'u52moto', 'u52bus', 'u52car', 'u52gecko', 'u52vison', 'u52visoff', 'u52stlook', 'u52phi5', 'u52heart',
              'u52mrtin', 'u52mrtout'],                                      // (the night's trains, fourteen seconds each: the first of them went by without a sound)
      safe: ['u52mrtin', 'u52mrtout', 'u52scrape', 'u52espresso', 'u52moto', 'u52bus', 'u52car', 'u52gecko', 'u52vison', 'u52visoff', 'u52heart', 'u52stcold', 'u52stlook', 'u52phi1', 'u52phi4',
             'u52grn1', 'u52grn2', 'u52grn3', 'u52grn4', 'u52moan1', 'u52moan2', 'u52moan3', 'u52flicker', 'u52rattle', 'u52sttug'],
      tug: ['u52mrtin', 'u52mrtout', 'u52creak', 'u52yank', 'u52oof', 'u52heart', 'u52car', 'u52m3beat', 'u52tap', 'u52sttug', 'u52stspent', 'u52rspawn1', 'u52rspawn2', 'u52rspawn3',
            'u52rgood1', 'u52rgood2', 'u52rgood3', 'u52roff1', 'u52roff2', 'u52rmiss1', 'u52rmiss2', 'u52rmiss3', 'u52wraith1', 'u52wraith2', 'u52wraith3',
            'u52grl1', 'u52grl2', 'u52grl3', 'u52grn1', 'u52grn2', 'u52grn3', 'u52grn4', 'u52phi2', 'u52phi3'],
      sit: ['u52mrtin', 'u52mrtout', 'u52tap', 'u52glass', 'u52espresso', 'u52moto', 'u52bus', 'u52car', 'u52vison', 'u52visoff', 'u52heart'],
      ask: ['u52mrtin', 'u52mrtout', 'u52moto', 'u52bus', 'u52car', 'u52vison', 'u52visoff', 'u52heart', 'u52stthread']
    };
    function warm(p) {
      if (!warmSounds) return;
      const L = Object.keys(LINES).filter(k => LINE_WARM[p] && LINE_WARM[p].test(k) && VOICED.has(k));
      warmSounds([...L, ...(WARM52[p] || [])]);
    }

    /* ================================================================ THE THREAD (the plan's 5, beat 6: "Spirit Vision on it:
       a faint dark thread from the amulet to him"; build 6). Seen only through Spirit Vision (ctx.spirit: the vision's own
       layer, drawn nowhere else), from the amulet where he set it on the table to Darren's chest (his rig's upper spine, a
       little before it), sagging a little; a slow beat runs along it from the amulet to him, and a small dark knot holds it at
       the amulet. Drawn only while the question stands (`ask`, not under a film or the cards after it); its pieces rebuilt only
       when his chest or the amulet has moved a millimetre (e5c1's red line's way). Never made where the vision has no picture
       (a plain tube must never be drawn in the world) */
    const THREAD_N = 12, THREAD_R = 0.005, THREAD_LOOK = { color: 0x5a2696, fill: 0.75, rim: 1.1, flicker: 0.12, xray: 0.6 };
    const thread = { segs: [], fx: [], knot: null, knotFx: null, key: '', k: 0, t: 0, asked: false, shown: false, dead: false, hold: false };
    const _ta = new THREE.Vector3(), _tc = new THREE.Vector3(), _tf = new THREE.Vector3();
    function threadEnds() {
      const a = WORLD.things.amulet; if (!a || !a.visible) return false;
      a.getWorldPosition(_ta); _ta.y += 0.012;
      const P = cast.darren, b = P && P.ready && !P.hidden && P.bone && (P.bone.Spine || P.bone.Spine01 || P.bone.neck);
      if (b) { b.getWorldPosition(_tc); _tf.set(0, 0, 1).applyQuaternion(P.group.quaternion); _tf.y = 0; if (_tf.lengthSq() > 1e-6) _tf.normalize(); _tc.addScaledVector(_tf, 0.09); _tc.y -= 0.05; }
      else _tc.set(DARREN_SIT.x - 0.1, BENCH.seat + 0.55, DARREN_SIT.z);
      return true;
    }
    function threadMake() {
      if (!ctx.spirit) { thread.dead = true; return; }
      for (let i = 0; i < THREAD_N; i++) {
        const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial()); m.visible = false; m.frustumCulled = false; m.name = 'the thread ' + i;
        world.add(m); thread.segs.push(m);
        const sp = ctx.spirit(m, THREAD_LOOK); if (!sp) { thread.dead = true; return; } thread.fx.push(sp);
      }
      const km = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 10), new THREE.MeshBasicMaterial()); km.visible = false; km.frustumCulled = false; km.name = 'the thread\'s knot';
      world.add(km); thread.knot = km; thread.knotFx = ctx.spirit(km, Object.assign({}, THREAD_LOOK, { fill: 0.5, rim: 1.4, flicker: 0.25 }));
      if (!thread.knotFx) thread.dead = true;
    }
    function threadShape() {
      const d = _tc.clone().sub(_ta), mid = (u, sag) => _ta.clone().addScaledVector(d, u).add(new THREE.Vector3(0, sag, 0));
      const C = new THREE.CatmullRomCurve3([_ta.clone(), mid(0.33, -0.022), mid(0.66, -0.016), _tc.clone()]);
      for (let i = 0; i < THREAD_N; i++) {
        const pts = []; for (let j = 0; j <= 4; j++) pts.push(C.getPoint((i + j / 4) / THREAD_N));
        const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 6, THREAD_R, 8, false), m = thread.segs[i];
        m.geometry.dispose(); m.geometry = g;
      }
      thread.knot.position.copy(_ta);
    }
    function threadTick(wdt, st) {
      if (thread.dead) return;
      const want = phase === 'ask' && BED_ON.has(st) ? 1 : 0;
      thread.k += (want - thread.k) * (1 - Math.exp(-(wdt || 0) / 0.5)); thread.t += wdt || 0;
      const on = thread.k > 0.01 && threadEnds();
      if (!on) { if (thread.knot && thread.knot.visible) { for (const m of thread.segs) m.visible = false; thread.knot.visible = false; } return; }
      if (!thread.segs.length) { threadMake(); if (thread.dead) return; }
      const key = [_ta.x, _ta.y, _ta.z, _tc.x, _tc.y, _tc.z].map(v => v.toFixed(3)).join(',');
      if (key !== thread.key) { thread.key = key; threadShape(); }
      /* (the beat along it: a soft swell from the amulet to him every 3.2 s) */
      const front = (thread.t / 3.2) % 1 * 1.6 - 0.3;
      for (let i = 0; i < THREAD_N; i++) {
        const u = i / (THREAD_N - 1), b = Math.exp(-Math.pow((u - front) / 0.14, 2));
        thread.segs[i].visible = true; thread.fx[i].set('uAlpha', thread.k * (0.55 + 0.45 * b));
      }
      thread.knot.visible = true; thread.knotFx.set('uAlpha', thread.k * (0.7 + 0.3 * Math.sin(thread.t * 2.1)));
    }
    function threadReset() { thread.k = 0; thread.t = 0; thread.key = ''; thread.asked = false; thread.shown = false; for (const m of thread.segs) m.visible = false; if (thread.knot) thread.knot.visible = false; }

    /* ================================================================ SPIRIT VISION'S STRAIN (the plan's 6: "strained as
       there", episode 4 chapter 4's, build 6): his heart climbs while his sight is open and settles while it is shut, drawn as
       the ring on the eye (the fifty-ninth seam), red from 0.85, where the eye asks him to close it; past full his nerve
       (Sanity) drains a point a second, never under 20. A full ring is 40 s of sight; shut, it empties in 3 s. The eye asks him
       to OPEN while the order to look at the amulet stands. Never in the tug of war (his sight is shut as it begins; the
       tug's heart is its own) */
    const STRAIN = { up: 1 / 40, down: 1 / 3.0, drain: 1.0, floor: 20, warn: 0.85 };
    const strain = { heat: 0, step: -1, urge: false };
    function strainTick(wdt) {
      if (!kit || !kit.vision) return;
      if (phase === 'tug') { strain.heat = Math.max(0, strain.heat - STRAIN.down * wdt); strain.step = -1; if (kit.visionStrain) kit.visionStrain(null); return; }
      const open = visOpen();
      strain.heat = Math.max(0, Math.min(1.2, strain.heat + (open ? STRAIN.up : -STRAIN.down) * wdt));
      const step = !open ? -1 : strain.heat >= 1 ? 3 : strain.heat >= 0.75 ? 2 : strain.heat >= 0.45 ? 1 : 0;
      if (step !== strain.step) {
        if (kit.pulse) kit.pulse(step < 0 ? null : { bpm: [100, 116, 134, 156][step], secs: 2, erratic: step === 3 ? 0.35 : 0, sound: 'u52heart', vol: 0.28 });
        strain.step = step;
      }
      if (open && strain.heat >= 1 && getState() === 'play') {
        const v = kit.stat ? kit.stat('sanity') : null, room = (Number.isFinite(v) ? v : 100) - STRAIN.floor;
        if (room > 0) kit.award('sanity', -Math.min(room, STRAIN.drain * wdt), { minigame: true });
      }
      if (kit.visionStrain) kit.visionStrain(strain.heat > 0.002 ? Math.min(1, strain.heat) : null, { warn: STRAIN.warn });
      if (kit.visionUrge) {
        /* (build 13: the eye asks to open for each order to look: the thread's, and Darren's in closing up and keep him safe) */
        const asks = !play.busy && !open && ((phase === 'ask' && thread.asked && !play.found.has('e')) || (phase === 'close' && play.found.has('m') && !play.found.has('v'))
                     || (phase === 'safe' && play.found.has('c') && !play.found.has('v')));
        const want = open && strain.heat >= STRAIN.warn ? 'close' : asks ? 'open' : false;
        if (want !== strain.urge) { strain.urge = want; kit.visionUrge(want); }
      }
    }
    function strainReset() { strain.heat = 0; strain.step = -1; strain.urge = false; if (kit && kit.visionStrain) kit.visionStrain(null); }

    /* ================================================================ DARREN IN THE TUG OF WAR (build 6): trembling as a
       pull-back is warned and jolted as it comes, laid on his group's place as a few millimetres and taken off again (never a
       pose: his take is left as it is); off under a film and whenever the phase is left */
    const shake52 = { k: 0, jolt: 0, base: null, t: 0, last: null };
    /* (build 13: whoever else puts him somewhere (laying him down, a phase's station) has moved his base: a place that is not
       the one this wrote last is taken as the new base, and the old one is never put back over it. Built first with the
       base kept, the tremble that runs all through `safe` held him at his seat's place as he was laid, and he lay inside the
       bench: the play's probe, measured from his bones) */
    function shakeMoved(P) { return !!(shake52.base && shake52.last && P.group.position.distanceToSquared(shake52.last) > 1e-12); }
    function shakeTick(wdt, st) {
      const P = cast.darren; if (!P || !P.group) return;
      shake52.jolt = Math.max(0, shake52.jolt - (wdt || 0) / 0.3);
      const on = (phase === 'tug' || phase === 'safe') && st === 'play' && (shake52.k > 0.001 || shake52.jolt > 0.001 || TUGFX.sway > 0.001);
      if (shakeMoved(P)) shake52.base = null;
      if (!on) { if (shake52.base) { P.group.position.copy(shake52.base); shake52.base = null; } return; }
      if (!shake52.base) shake52.base = P.group.position.clone();
      shake52.t += wdt || 0;
      /* (R48's debug, R34: "his body should have some shaking": 0.0028 a unit of k was 1.3 mm at `safe`'s 0.45, under a pixel
         of a phone at the distance he is met; 0.008 is 3.6 mm there, about four pixels, a shiver, and 8 mm as the tug's line
         darkens) */
      const t = shake52.t, a = 0.008 * shake52.k, j = 0.012 * shake52.jolt * shake52.jolt, B = shake52.base;
      /* (build 13, R33: jerked side to side on a lost bar, across his length, dying away in under a second) */
      const sw = 0.035 * TUGFX.sway * Math.sin(TUGFX.swayT * 13) * TUGFX.swayDir;
      P.group.position.set(B.x + a * Math.sin(t * 83) + a * 0.6 * Math.sin(t * 131 + 1.3) + j + sw, B.y, B.z + a * Math.sin(t * 97 + 0.7));
      shake52.last = (shake52.last || P.group.position.clone()).copy(P.group.position);
    }
    function shakeOff() { const P = cast.darren; if (shake52.base && P && P.group && !shakeMoved(P)) P.group.position.copy(shake52.base); shake52.base = null; shake52.last = null; shake52.k = 0; shake52.jolt = 0; }

    /* ---------------------------------------------------------------- the things he can press (each offered only in its
       phase, only while no line is handing off, and never once it is done: derived, so a replay needs nothing put back) */
    const hotspots = [
      /* (build 13, closing up) */
      { id: 'chairA', pos: SPOT.chairA, radius: 1.8, prompt: W.hotChair, markY: 0, hits: markHit(() => SPOT.chairA),
        enabled: () => phase === 'close' && !play.busy && !play.found.has('a'), onInteract() { return chairPut('a'); } },
      { id: 'chairB', pos: SPOT.chairB, radius: 1.8, prompt: W.hotChair, markY: 0, hits: markHit(() => SPOT.chairB),
        enabled: () => phase === 'close' && !play.busy && !play.found.has('b'), onInteract() { return chairPut('b'); } },
      { id: 'coffee', pos: SPOT.coffee, radius: 1.8, prompt: W.hotCoffee, markY: 0, hits: markHit(() => SPOT.coffee),
        enabled: () => phase === 'close' && !play.busy && play.found.has('a') && play.found.has('b') && !play.found.has('k'), onInteract() { return coffeePick(); } },
      { id: 'amuletShelf', pos: SPOT.amuletShelf, radius: 1.9, prompt: W.hotAmuletShelf, markY: 0, hits: markHit(() => SPOT.amuletShelf),
        enabled: () => phase === 'close' && !play.busy && play.found.has('k') && !play.found.has('m'), onInteract() { return amuletLook(); } },
      { id: 'coffeeTable', pos: SPOT.table, radius: 1.8, prompt: W.hotCoffeeTable, markY: 0, hits: markHit(() => SPOT.table),
        enabled: () => phase === 'close' && !play.busy && play.found.has('v'), onInteract() { return coffeeDown(); } },
      { id: 'table', pos: SPOT.table, radius: 1.8, prompt: W.hotTable, markY: 0, hits: markHit(() => SPOT.table),
        enabled: () => phase === 'safe' && !play.busy && !play.found.has('t'), onInteract() { return moveTable(); } },
      { id: 'lay', pos: SPOT.bench, radius: 1.8, prompt: W.hotLay, markY: 0, hits: markHit(() => SPOT.bench),
        enabled: () => phase === 'safe' && !play.busy && play.found.has('t') && !play.found.has('l'), onInteract() { return layDown(); } },
      { id: 'check', pos: SPOT.head, radius: 1.8, prompt: W.hotCheck, markY: 0, hits: markHit(() => SPOT.head),
        enabled: () => phase === 'safe' && !play.busy && play.found.has('l') && !play.found.has('c'), onInteract() { return checkOn(); } },
      { id: 'draw', pos: SPOT.head, radius: 1.8, prompt: W.hotDraw, markY: 0, hits: markHit(() => SPOT.head),
        enabled: () => phase === 'safe' && !play.busy && play.found.has('c') && play.found.has('v'), onInteract() { return drawOut(); } },
      { id: 'tap', pos: SPOT.tap, radius: 1.8, prompt: W.hotTap, markY: 0, hits: markHit(() => SPOT.tap),
        enabled: () => phase === 'sit' && !play.busy && !play.found.has('w'), onInteract() { return fetchWater(); } },
      { id: 'besidehim', pos: SPOT.chair, radius: 1.8, prompt: W.hotSit, markY: 0, hits: markHit(() => SPOT.chair),
        enabled: () => phase === 'sit' && !play.busy && play.found.has('w') && !play.found.has('s'), onInteract() { return sitDown(); } }
    ];

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    /* DARREN WHILE IT HAS HIM (build 13, R34: "his body should have some shaking and he should groan from time to time"): a fine
       tremble all through `safe` (shake52.k), and every 5 to 9 s, when nobody is speaking, a groan or a moan from him with a
       jolt through his body (seated, his groans; lying, softer) */
    const groan52 = { next: 0, q: 7 };
    function groanTick() {
      if (phase !== 'safe') return;
      shake52.k = 0.45;
      if (dayClock.t < groan52.next) return;
      if (lineBusy()) { groan52.next = dayClock.t + 1.2; return; }
      groan52.q = (groan52.q * 9301 + 49297) % 233280; const u = groan52.q / 233280;
      const laid = play.found.has('l'), list = laid ? ['u52moan1', 'u52moan2', 'u52moan3', 'u52grn4'] : ['u52grn1', 'u52grn2', 'u52grn3', 'u52moan2'];
      sfx52(list[Math.floor(u * list.length) % list.length], laid ? 0.4 : 0.5, darrenPan());
      shake52.jolt = laid ? 0.6 : 1;
      groan52.next = dayClock.t + 5 + 4 * u;
    }
    /* THE PHI'S GLOW WITH ITS WORDS (build 13, R44: how the language is seen): while it speaks the dark over Darren swells in
       Spirit Vision and settles after (eased; in play only: a film sets its own) */
    function phiGlowTick(wdt, st) {
      phi52.k += ((wallClock.t < phi52.until ? 1 : 0) - phi52.k) * (1 - Math.exp(-(wdt || 0) / 0.35));
      if (st !== 'play' || !(phase === 'close' || phase === 'safe' || phase === 'tug')) return;
      const base = phase === 'close' ? AURA_FAINT : 1;
      auraOf(base * (1 + 0.6 * phi52.k), 0);
    }
    /* THE MRT'S TRAINS IN PLAY (build 13, R41): their own clock, wall time while the café is played (a tenth of a second a frame
       at most: a hidden tab's time never counts), the world's timetable laid from it every frame (b_world.js trainsAt); under a
       film the film's own clock for them, or none; each train heard as it comes in and as it pulls out, from its side,
       softer under the tug of war */
    const mrt52 = { t: 0 };
    function mrtTick(wdt, st) {
      if (!WORLD.trainsAt) return;
      if (st === 'play') {
        const t0 = mrt52.t; mrt52.t += Math.min(0.1, wdt || 0); WORLD.trainFilm(null); WORLD.trainsAt(mrt52.t); if (WORLD.extrasAt) WORLD.extrasAt(mrt52.t);
        for (const c of WORLD.trainCues(t0, mrt52.t)) {
          const v = phase === 'tug' ? 0.3 : 0.45, pan = panTo(c.x, c.z);
          if (c.arrive) sfx52('u52mrtin', v, pan); else sfx52('u52mrtout', v, pan); }
        /* (R53: each of the night's cars on Lorong 25A heard as it passes the glass, from its side, softer under the tug of war) */
        if (WORLD.trafficCues) for (const c of WORLD.trafficCues(t0, mrt52.t)) sfx52('u52car', phase === 'tug' ? 0.2 : 0.34, panTo(c.x, c.z));
      } else if (st === 'cine') WORLD.trainsAt(WORLD.trainFilmT());
    }
    function storyTick(wdt) { ambTick(); strainTick(wdt); groanTick(); sightTick(); }
    function fxTick(wdt, st) { flTick(wdt, st); shakeTick(wdt, st); tugShakeTick(wdt, st); phiGlowTick(wdt, st); bedsTick(wdt, st); threadTick(wdt, st); mrtTick(wdt, st); frontFaces(cast.darren); }

    /* ---------------------------------------------------------------- a phase set from outside (a probe; the walk
       test's later grounds) and a phase applied from the save (a Continue, the selector, a replay: every phase is
       covered, and anything else is the first) */
    function setPhase(p) { applyPhase(PHASES.includes(p) ? p : 'close'); saveMark(); }
    function playClear() {
      if (!kit) return;
      if (kit.pulse) kit.pulse(null); if (kit.hush) kit.hush(0, { secs: 0 }); if (kit.lens) kit.lens(null, { secs: 0 });
      if (kit.visionUrge) kit.visionUrge(false);
      shakeOff(); tugShakeOff(); strainReset(); threadReset(); unseat52();
      flRestore();
      if (kit.pose) kit.pose('standing', { secs: 0.05 });
    }
    function applyPhase(saved) {
      const R = readMark(saved);
      /* (a jump from one phase to another drops what the last one had queued: its lines, its timers, its busy hand-off:
         the v21.25 law, a phase jump leaves the line queue full) */
      phase = R.p; play.run++; play.busy = false; play.found = new Set(R.found); decOpen = false;
      lineQ.length = 0; speakReset(); dropTodo();
      if (kit && kit.captions) kit.captions(null);
      if (kit && kit.eventActive && kit.eventActive() && kit.abortEvent) kit.abortEvent();
      playClear();
      /* (the table: where it stands in `safe` until he moves it; slid clear while Darren lies on the floor (`tug`); back between
         them once he sits up again (`sit`, `ask`: put back in the black after the call) */
      safe52.tableK = R.p === 'tug' ? 1 : 0; tableAt(safe52.tableK);
      /* (build 13: the chairs put up and the coffees on his table from `safe` on; closing up sets its own from its receipts) */
      for (const s of ['a', 'b']) { CLOSE52.k[s] = R.p === 'close' ? 0 : 1; WORLD.chairUp(CLOSE52.chairs[s], CLOSE52.k[s]); }
      WORLD.cupsAt(R.p === 'close' ? 'counter' : 'table');
      safe52.music = R.p === 'safe' && R.found.includes('l'); sit52.conf = false; phi52.until = 0; tugFxReset();
      worldPhase(R.p);
      if (R.p === 'close') closeBegin(R.found);
      else if (R.p === 'safe') safeBegin(R.found);
      else if (R.p === 'tug') tugBegin();
      else if (R.p === 'sit') sitBegin(R.found);
      else { phase = 'ask'; worldPhase('ask'); askBegin(); }
    }
    function storyReset() {
      play.run++; play.busy = false; play.found = new Set(); decOpen = false;
      mrt52.t = 0; if (WORLD.trainFilm) { WORLD.trainFilm(null); WORLD.trainsAt(null); } if (WORLD.extrasAt) WORLD.extrasAt(null);
      soundReset();
      if (kit && kit.captions) kit.captions(null);
      playClear();
      safe52.tableK = 0; tableAt(0);
      /* (build 13: the café as the opening leaves it: the two chairs still down, the coffees on the counter) */
      for (const s of ['a', 'b']) { CLOSE52.k[s] = 0; WORLD.chairUp(CLOSE52.chairs[s], 0); }
      WORLD.cupsAt('counter');
      safe52.music = false; sit52.conf = false; phi52.k = 0; phi52.until = 0; groan52.next = 0; groan52.q = 7; tugFxReset();
      if (WORLD.clock) WORLD.clock('10:12');
      lookAt0('CAFE');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, table: +safe52.tableK.toFixed(2), held: FL.held.size }; }
    /* ================================================================ THE FILMS' PICTURES (masters/v30.0/parts/c_yfilm.js:
       FILMS', M7; begun by WORDS as the skeleton's held shots, directed since build 3). Each frame of each
       film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock asks for, every place, light
       and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE CLOCKS are z_tail.js's and
       y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (episode 5 chapter 1's, the plan's 10): every shot is HIS EYES, but for the opening's outside
       and Thailand's (the phone's eye on Grandmaster Pho, framed as a video call frames a face); a shot is a track of keys
       (each key's eye, its aim and its lens for a phone, fp, and a desk, fd), eased between keys; a key marked `cut` is
       jumped to; a key may name what it must HOLD on this screen (chapter 5's solve, R25).
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved
       for this screen and eased between keys, the tilt, the track with its flowing runs, the head of a person where the
       film stands him, never his living head), by the pinned range below; the one change (assemble.py EDITS): this
       chapter's looks for Grandmaster Pho's look D */
    const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };
    const PLAYFOV1 = 72;
    /* his look D's face and hands unlit at the level the light asks (chapter 5's R33 measure: night 0.55, the evening 0.7,
       dusk 0.8, day 1), wherever a film sets the light; the play's own light is PLAY's (said in FILMS.md) */
    const PHO_LEVEL1 = { CAFE: 0.7, STREET: 0.6, THAI: 0.6, LANE: 0.55, FIRST: 0.85 };
    function f1PhoLevel(name) { if (typeof phoLook === 'object' && phoLook && phoLook.level) phoLook.level.value = PHO_LEVEL1[name] != null ? PHO_LEVEL1[name] : 1; }
    function f1Look(name, secs = 0) { if (F1.lit !== name) { F1.lit = name; f1PhoLevel(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || CAFE, secs); } }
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
        else if (!f1Short.has(K0)) { f1Short.add(K0); console.warn('e5c2 film: the hold of shot "' + K.name + '" at ' + K.t.toFixed(1) + ' s needs ' + fn.toFixed(1) + ' degrees, past its fmax ' + (K.fmax || 76) + ': the lens left as asked'); }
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
        if (!f1Bad.has(w)) { f1Bad.add(w); console.error('e5c2: a film\'s camera keys run backwards in time: ' + w); } }
      let i = 0; while (i < K.length - 1 && t >= K[i + 1].t) i++;
      { let s = i; while (s > 0 && !K[s].cut) s--; F1.seg = s; F1.segT = K[s].t; }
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
      const x0 = c01((t - A.t) / Math.max(1e-3, B.t - A.t)), u = B.ease === 'in' ? x0 * x0 : B.ease === 'lin' ? x0 : smo(x0);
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

    /* ---------------------------------------------------------------- THE FILMS (begun as the skeleton's held shots at the
       film's places; each now the film the plan's 5, 8 and 10 describe, directed shot by shot: build 3 on). A film here is { begin(api, s), frame(t), end() }; its clock is z_tail.js's or y_endings.js's */
    /* (R49: THE PEOPLE OUTSIDE by each film's own clock (b_world.js extrasAt): each film its own start on their clock, so a seek,
       a skip and a slow phone land on one picture, and its walkers are where its shots look) */
    /* (open 24.8: Jun, coming along the five-foot way, crosses before the café's door as the opening's first picture comes up
       (in a phone's narrow frame from 4.9 to 6.5 s; at 26.5 he had passed it before the picture was up, measured; R52: his way
       now starts 2 m further down block B, so he reaches the door at the same moment) and is gone left of the door's frame by
       the door's shot (8.6 s), never through its talk; endA 1: at first light two walk to the station's first train (their own
       dawn roles); endD 47: Jun already down the row at the coffee shop as the door opens and he steps out (at 300 Jun was at
       the door the moment it swung out: worked through his clock), gone before the glass shot; R52: Mr Koh on Sims Avenue's
       pavement ahead of the bus stop's look back toward the junction; Ravi waiting behind its eye) */
    const XFILM = { stub: 0, open: 24.8, turn: 40, call: 80, teach: 140, endA: 1, endB: 240, endC: 260, endD: 47 };
    function xtraFilm(name, t) { if (WORLD.extrasAt) WORLD.extrasAt((XFILM[name] || 0) + t); }
    const FP = FILMPLACE;
    const key0 = (t, name, P, o = {}) => Object.assign({ t, name, eye: P.eye, at: P.at, fp: 60, fd: 50, cut: true }, o);
    function stubFilm(name, keys, looks, onFrame) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; },
        frame(t) {
          xtraFilm('stub', t);
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          f1Levels();
        },
        end() { F1.film = ''; }
      };
    }
    /* ================================================================ THE OPENING, "AFTER CLOSING" (the plan's 5, beat 1;
       its clock OP52 is z_tail.js's). BUILD 13 (R43) ends it at the door, Darren holding it open and his friend following him
       in; the café is closed up in play; the table, the talk, the cup and the taking-over are the film of THE TURN below (its
       clock TN52). As it was before build 13: black, his voice ("This was my third year under Grandmaster Pho."); then from across the
       road the café's last lights, the CLOSED sign on the door's glass still swinging where Darren has just turned it, Darren
       behind it; the door close: he turns and goes back in (his walk, Meshy's own); INSIDE, his eyes from his chair across
       the table: Darren on the bench, his three lines (his seated talk, Meshy's own, in its quieter stretch), a slow push in;
       the cup on its saucer rattling (his arm out of the picture: R17, no hand drawn); back on Darren: the take of the
       taking-over (stills, shakes, his head tipping back), his eyes rolling up to the whites as it does, the lens closing on
       his face; then his own eyes (play's place and look), his line, the black. Every frame a function of the clock (v6.4) */
    const opOrig = { cup: null, sign: null };
    function opRattle(t, on) {
      const c = things.cupDarren; if (!c) return;
      if (!opOrig.cup) opOrig.cup = { x: c.position.x, y: c.position.y, z: c.position.z, ry: c.rotation.y };
      const O = opOrig.cup;
      if (!on) { c.position.set(O.x, O.y, O.z); c.rotation.y = O.ry; return; }
      /* (a hand's tremor through the cup: a few millimetres, several frequencies, the saucer's chatter; a function of t) */
      const a = 0.0016 * on;
      c.position.set(O.x + a * (Math.sin(t * 71.0) + 0.6 * Math.sin(t * 43.7)), O.y + 0.0006 * on * Math.abs(Math.sin(t * 59.3)), O.z + a * (Math.sin(t * 63.1 + 1.3) + 0.5 * Math.sin(t * 37.9)));
      c.rotation.y = O.ry + 0.02 * on * Math.sin(t * 29.7);
    }
    function opSign(t, swing) {
      const g = things.sign; if (!g) return;
      if (!opOrig.sign) opOrig.sign = { rz: g.rotation.z };
      g.rotation.z = opOrig.sign.rz + (swing > 0 ? 0.16 * Math.exp(-swing / 1.6) * Math.sin(swing * 5.2) : 0);
    }
    /* Darren, by the film's clock (build 13: the opening ends at the door, R43): in his door, which he holds open for his
       friend, his Idle; then going in ahead of him, past the tables and round the end of his counter (his rig's own walk, eased
       out of his Idle over 0.4 s as he turns: R28's checks), the eyes following him in through the door */
    /* (photographed: his hand brushed the middle table's chair as he passed it at x 0.6; his way now keeps 0.3 m and more off it) */
    /* (R63, 7 Dec 2026: "when darren says help me close and walks back into the cafe, he clips through a chair": his way to the
       counter ran straight through his friend's chair at the table (HIS_CHAIR, 0.88, -1.45: the path at x 0.73 there), reached
       as the picture faded. The lane between that chair and t6's (0.38 m) is narrower than a man; he goes in by the left aisle
       instead: past t3 (0.38 m off its corner), across in front of t6 (0.34 m off its corner), down between t4, t5 and t6 (0.6
       to 0.7 m clear each side), round the counter's open end to behind it, as before. Each clearance measured to the things'
       own boxes, his body 0.25 m round his middle) */
    const OPWALK = [[1.55, 2.75], [0.95, 1.55], [0.1, 0.9], [-0.75, 0.3], [-0.85, -0.6], [-0.8, -2.9], [0.35, -3.9], [0.3, -5.25], [-1.0, -5.3]];
    function walkAt(path, d) {
      let acc = 0;
      for (let i = 0; i < path.length - 1; i++) { const A = path[i], B = path[i + 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
        if (d <= acc + L || i === path.length - 2) { const u = c01((d - acc) / Math.max(1e-6, L)); return { x: lp(A[0], B[0], u), z: lp(A[1], B[1], u), ry: Math.atan2(B[0] - A[0], B[1] - A[1]) }; }
        acc += L; }
      return { x: path[0][0], z: path[0][1], ry: 0 };
    }
    /* ROUND A CORNER AS A MAN GOES ROUND IT (v35.0, docs/V35.0-MOTION-FIRST.md). His way in is straight lines, and at each corner his whole body was turned to the next one in one picture (48 degrees by t3: 1,450 a second, his hands thrown 30 cm). His middle is now the mean of the way over
       16 cm either side of him (a corner is cut by 3 cm at the most: the clearances measured above stand), and he turns into the next stretch over 45 cm of the way, as eyes and shoulders go before the feet */
    function walkRound(path, d) {
      const r = Math.min(0.16, d), R = 0.45, h = d + 0.12, S = (s) => { const q = Math.max(-R, Math.min(R, s)); return q - q * q * q / (3 * R * R); };      // (both read off the way exactly, stretch by stretch: a mean of so many points went round in little steps)
      let a = 0, x = 0, z = 0, sx = 0, sz = 0;
      for (let i = 0; i < path.length - 1; i++) { const A = path[i], B = path[i + 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1e-6, dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L, last = i === path.length - 2;
        const p = Math.max(a, d - r), q = last ? d + r : Math.min(a + L, d + r); if (q > p) { const m = Math.min(L, (p + q) / 2 - a); x += (A[0] + dx * m) * (q - p); z += (A[1] + dz * m) * (q - p); }
        const k = S(last ? R : a + L - h) - S(i ? a - h : -R); if (k > 0) { sx += dx * k; sz += dz * k; }
        a += L; }
      const at = r > 1e-4 ? null : walkAt(path, d); return { x: at ? at.x : x / (2 * r), z: at ? at.z : z / (2 * r), ry: Math.atan2(sx, sz) };
    }
    function opDarren(t) {
      const P = cast.darren; if (!P || !P.ready) return;
      const T = OP52, D = OPWALK[0];
      if (t < T.walk) { put(P, D[0], D[1], 0, 0); f1Show(P, true); lieTilt(P, false); darrenEyes(false); pose(P, 'Idle', t, true); return; }
      /* (R48's debug: the walk eased in over half a second, as a man sets off; begun at full pace in one frame, his hips went
         from standing to 1.15 m a second between two rows of the film's measure, a slide before his legs took it up. The take's
         clock follows the ground covered, so his feet keep their hold as he gathers pace: v7.1) */
      const w = t - T.walk, wu = Math.max(0, w - 0.3), RAMP = 0.5, wd = wu < RAMP ? wu * wu / (2 * RAMP) : wu - RAMP / 2;
      const at = walkRound(OPWALK, wd * 1.15), turn = smo(c01(w / 1.05));       // (v35.0: round the corners; and he turns about in a second, not in 0.6)
      put(P, at.x, at.z, angTo(0, at.ry) * turn, 0); f1Show(P, true); lieTilt(P, false); darrenEyes(false);
      const kIdle = 1 - smo(c01(w / 0.4)), dI = P.acts.Idle ? P.acts.Idle.getClip().duration : 1;
      pose(P, 'Walking', w < 0.3 ? w : 0.3 + wd, true, 'Idle', kIdle, ((t % dI) + dI) % dI);
    }
    const TAKEN_EYES = 2.2;
    const picOpen = {
      begin(api, s) { F1.s = s; F1.film = 'open'; F1.lit = ''; F1.api = api; noHands(); if (WORLD.frontDoor) WORLD.frontDoor(0); if (WORLD.tableAt) WORLD.tableAt(0); if (WORLD.clock) WORLD.clock('10:12');
        /* (the café as closing up finds it: the two chairs still down, his two coffees on the counter, Darren made them) */
        if (WORLD.chairUp) { WORLD.chairUp('t6chair', 0); WORLD.chairUp('windowChair', 0); } if (WORLD.cupsAt) WORLD.cupsAt('counter'); },
      frame(t) {
        xtraFilm('open', t);
        /* (build 4: his first-person hand was drawn all through the opening, from the street shot on; R17: none in a film) */
        noHands();
        const T = OP52;
        f1Look(t < T.in ? 'STREET' : 'CAFE');
        opSign(t, t >= 0 ? t + 1.2 : 0);
        /* (the door: opened by Darren as the shot comes to it, held open while they talk, swung to behind them as they go in) */
        if (WORLD.frontDoor) WORLD.frontDoor(t < T.door ? 0 : t < T.in ? smo(c01((t - T.door - 0.1) / 0.6)) : 0);
        opDarren(t);
        f1Show(cast.pho, false);
        f1Track(t, OP_KEYS());
        f1Levels();
      },
      end() { F1.film = ''; opSign(0, 0); darrenEyes(false); if (WORLD.frontDoor) WORLD.frontDoor(0);
        /* (and given back for play, which always shows them: the engine does so after a film from play, not after the opening) */
        const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = true; }
    };
    /* the opening's camera (a function, so the keys read OP52 and the people where the film has put them) */
    let opKeysMemo = null;
    function OP_KEYS() {
      if (opKeysMemo) return opKeysMemo;
      const T = OP52, DH = [OPWALK[0][0], 1.58, OPWALK[0][1]], D0 = WORLD_AT.door;
      opKeysMemo = [
        /* across the road, the café's front, a slow drift in (black until T.up) */
        { t: 0, name: 'road', eye: [0.25, GY_ROAD + 1.6, 9.4], at: [1.25, 1.35, 3.0], fp: 58, fd: 46, cut: true },
        { t: T.door, name: 'road2', eye: [0.55, GY_ROAD + 1.6, 8.0], at: [1.4, 1.35, 3.0], fp: 54, fd: 43 },
        /* at the door on the five-foot way: Darren in it, holding it open; his three lines, his friend's one */
        { t: T.door, name: 'door', eye: [1.42, GY_WAY + 1.6, 5.0], at: [DH[0], DH[1] - 0.12, DH[2]], fp: 50, fd: 40, cut: true },
        { t: T.walk, name: 'door2', eye: [1.45, GY_WAY + 1.6, 4.45], at: [DH[0], DH[1] - 0.06, DH[2]], fp: 46, fd: 37 },
        /* he turns and goes in */
        { t: T.walk + 1.4, name: 'door3', eye: [1.48, GY_WAY + 1.6, 4.1], at: [1.2, 1.4, 1.4], fp: 48, fd: 38 },
        /* inside the door, his own eyes as play will have them: Darren going on ahead toward his counter */
        /* (R63: his eyes follow Darren as he goes, now by the left aisle round the tables: from the door his friend is 0.6 to 0.9
           rad left of play's look until he is past t6, out of a phone's frame (half 0.33) the whole shot. The look starts 0.45 to
           the left and comes back 0.2 as he turns down the aisle toward his counter, holding him within 0.2 of the middle; play
           begins after the card at its own look) */
        { t: T.in, name: 'in', eye: [D0.x, EYE, D0.z], yaw: D0.ry + 0.45, pitch: -0.08, fp: PLAYFOV1, fd: PLAYFOV1, cut: true },
        { t: T.end, name: 'in2', eye: [D0.x, EYE, D0.z], yaw: D0.ry + 0.25, pitch: -0.08, fp: PLAYFOV1, fd: PLAYFOV1 }
      ];
      return opKeysMemo;
    }
    /* ================================================================ THE TURN (build 13, R43 and R44; its clock TN52 is z_tail.js's):
       from play, the coffees set down, in the black after "Thanks. Sit, sit.". INSIDE, his eyes from his chair across the
       table: Darren on the bench, his question (his seated talk, Meshy's own), the second voice faint under his; his friend's
       question, "Few months. Since..." and he stops; a slow push in; the cup on its saucer rattling (his arm out of the
       picture: R17, no hand drawn); back on Darren: Meshy's Taken2 (his arms dropping limp beside the bench, rigid, shaking:
       R30, nothing through his legs), his eyes rolling up to the whites as it does, the lens closing on his face; IT speaks
       through him (its words where captions go); "Darren? Darren!"; his own eyes (play's place and look), his line, the black.
       Every frame a function of the clock (v6.4) */
    function opDarrenTurn(t) {
      const P = cast.darren; if (!P || !P.ready) return;
      const T = TN52;
      if (t < T.turn) { darrenSits(t, [[T.dr52o3, SECS.dr52o3], [T.dr52o8, SECS.dr52o8]]); return; }
      /* THE TAKING-OVER: Meshy's own take from its start, until the stretch play holds (TAKEN2_WIN), then there and back in it;
         a fine tremble laid on his place (millimetres, a function of the clock), his eyes rolling up as his head goes back; he
         slides forward on the seat as his arms drop (TAKEN2_DX, eased over the drop: where play holds him, his hands clear of
         the bench) */
      const tk = t - T.turn, k2 = P.acts.Taken2 ? 'Taken2' : 'Taken', W = k2 === 'Taken2' ? TAKEN2_WIN : TAKEN_WIN;
      put(P, DARREN_SIT.x + (k2 === 'Taken2' ? TAKEN2_DX * smo(c01(tk / 2.6)) : 0), DARREN_SIT.z, DARREN_SIT.ry, 0); f1Show(P, true); lieTilt(P, false);
      pose(P, k2, tk < W[0] ? tk : winT(W, tk - W[0]), false);
      /* (R48's debug, R34: a shiver the eye can see, as play's) */
      const a = 0.0045 * smo(c01(tk / 0.8));
      P.group.position.x += a * (Math.sin(t * 83) + 0.6 * Math.sin(t * 131 + 1.3)); P.group.position.z += a * Math.sin(t * 97 + 0.7);
      /* (v34.0: his eyes GO up, under lids coming down; the whites are laid behind his shut lids, and his lids open on them, half way and trembling: c_zface.js) */
      darrenEyes(tk > TAKEN_EYES); faceTaken(smo(c01((tk - TAKEN_EYES + 1.1) / 1.0)), tk < TAKEN_EYES + 1 ? lidsShut(tk, TAKEN_EYES - 0.06, TAKEN_EYES + 0.12, 0.16, 0.55) : 0);
    }
    const picTurn = {
      begin(api, s) { F1.s = s; F1.film = 'turn'; F1.lit = ''; F1.api = api; noHands(); if (WORLD.frontDoor) WORLD.frontDoor(0); if (WORLD.tableAt) WORLD.tableAt(0); if (WORLD.clock) WORLD.clock('10:13');
        if (WORLD.chairUp) { WORLD.chairUp('t6chair', 1); WORLD.chairUp('windowChair', 1); } if (WORLD.cupsAt) WORLD.cupsAt('table'); opOrig.cup = null; auraOf(1, 0); },
      frame(t) {
        xtraFilm('turn', t);
        noHands();
        const T = TN52;
        f1Look('CAFE');
        opRattle(t, t >= T.cup && t < T.turn + 1.2 ? smo(c01((t - T.cup) / 0.3)) * (1 - smo(c01((t - T.turn - 0.6) / 0.6))) : 0);
        opDarrenTurn(t);
        f1Show(cast.pho, false);
        f1Track(t, TURN_KEYS());
        f1Levels();
      },
      end() { F1.film = ''; opRattle(0, 0); }
    };
    let turnKeysMemo = null;
    function TURN_KEYS() {
      if (turnKeysMemo) return turnKeysMemo;
      const T = TN52, sitHead = [DARREN_SIT.x, 1.22, DARREN_SIT.z - 0.025], chair = [HIS_CHAIR.x - 0.05, 1.18, HIS_CHAIR.z + 0.02];
      turnKeysMemo = [
        /* his eyes from his chair, Darren across the table on the bench */
        { t: 0, name: 'table', eye: chair, at: [DARREN_SIT.x, 1.0, DARREN_SIT.z], fp: 54, fd: 44, cut: true },
        { t: T.dr52o3, name: 'table2', eye: chair, at: [DARREN_SIT.x, 1.10, DARREN_SIT.z], fp: 50, fd: 40 },   // (R28's checks: his crown clear of a desktop's top bar)
        { t: T.zv52o7, name: 'table3', eye: chair, at: [DARREN_SIT.x, 1.10, DARREN_SIT.z], fp: 50, fd: 40 },
        { t: T.reach, name: 'face', eye: [chair[0] + 0.1, 1.2, chair[2]], at: sitHead, fp: 48, fd: 33 },     // (R28's checks: a phone's lens that holds his whole head through his talk: HOLDHEAD)
        /* the cup on its saucer */
        { t: T.cup, name: 'cup', eye: FILMPLACE.cups.eye, at: FILMPLACE.cups.at, fp: 40, fd: 32, cut: true },
        { t: T.turn, name: 'cup2', eye: [TABLE.x - 0.52, 1.02, TABLE.z + 0.34], at: FILMPLACE.cups.at, fp: 36, fd: 29 },
        /* back on him: the taking-over, the lens closing on his face; it speaks through him */
        { t: T.turn, name: 'taken', eye: [chair[0] + 0.05, 1.2, chair[2]], at: [DARREN_SIT.x, 1.12, DARREN_SIT.z], fp: 46, fd: 36, cut: true },
        { t: T.phi, name: 'taken2', eye: [chair[0] + 0.2, 1.22, chair[2]], at: [DARREN_SIT.x - 0.05, 1.28, DARREN_SIT.z], fp: 34, fd: 27 },
        { t: T.eyes, name: 'taken3', eye: [chair[0] + 0.22, 1.22, chair[2]], at: [DARREN_SIT.x - 0.05, 1.3, DARREN_SIT.z], fp: 30, fd: 24 },
        /* his own eyes: where KEEP HIM SAFE begins (STATION.safe), looking at Darren on the bench */
        { t: T.eyes, name: 'his', eye: [WORLD_AT.stand.x, EYE, WORLD_AT.stand.z], yaw: WORLD_AT.stand.ry, pitch: -0.12, fp: PLAYFOV1, fd: PLAYFOV1, cut: true },
        { t: T.end, name: 'his2', eye: [WORLD_AT.stand.x, EYE, WORLD_AT.stand.z], yaw: WORLD_AT.stand.ry, pitch: -0.12, fp: PLAYFOV1, fd: PLAYFOV1 }
      ];
      return turnKeysMemo;
    }
    /* ================================================================ A PERSON TALKING OVER HIS LINES IN A FILM (episode 5 chapter
       1's f1Speak and its rest's clock, copied: c_yfilm.js of masters/v29.0): `lines` [[t0, secs, take, weight], ...] each from
       the line's own start, eased in over 0.35 s and out over the half second after it; `rest` [take, from, rate, loop, win] */
    function restTime2(rest, t) {
      const W = rest[4];
      if (W) return W[0] + W[1] * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / W[2]));
      return (rest[1] != null ? rest[1] : 0) + (rest[2] ? t * rest[2] : 0);
    }
    function f2Speak(P, t, rest, lines) {
      if (!P || !P.ready) return;
      const rT = restTime2(rest, t), S = [];
      for (const [t0, secs, take0, wmax] of lines.slice().sort((a, b) => a[0] - b[0])) { const tk = take0 || P.talkTake; if (!tk || !P.acts[tk]) continue;
        const last = S[S.length - 1];
        if (last && t0 - last.t1 < 1.0) { last.t1 = Math.max(last.t1, t0 + secs); if (last.seg[last.seg.length - 1].tk !== tk) last.seg.push({ tk, t0 }); }
        else S.push({ t0, t1: t0 + secs, seg: [{ tk, t0 }], wmax: wmax || 1 }); }
      const sg = S.find(q => t >= q.t0 && t < q.t1 + 0.45);
      if (!sg || !P.acts[rest[0]]) { if (P.acts[rest[0]]) pose(P, rest[0], rT, !!rest[3]); return; }
      const W = (sg.wmax || 1) * smo(c01((t - sg.t0) / 0.35)) * (1 - smo(c01((t - sg.t1 + 0.1) / 0.5)));
      let i = 0; while (i < sg.seg.length - 1 && t >= sg.seg[i + 1].t0) i++;
      const A = sg.seg[i], d = P.acts[A.tk].getClip().duration, tt = (((t - sg.t0) % d) + d) % d;
      if (A.tk === rest[0]) { pose(P, rest[0], rT, !!rest[3]); return; }
      pose(P, A.tk, tt, true, rest[0], 1 - W, rT);
    }
    const PHO_REST = ['Sit_to_Stand_Transition_M', 0.02, 0, false, [0.02, 0.3, PHO_BREATH]];

    /* ================================================================ HIS PHONE IN A FILM (R17: no hand of his is drawn; it floats
       where a hand would hold it, in front of the film's own lens). Made in code (CLAUDE.md v29.0, R13: a thing simple enough):
       a black glass slab with rounded corners and a satin edge, its camera on the back, its screen lit (drawn on a canvas:
       words drawn into the world are art: v14.5). phone2At(dx, dy, dz, away, tilt): its place in the lens's frame (x right, y
       up, -z ahead), turned to face him or away from him (away: its back to the lens, its screen to what it is held to) */
    /* (two of them: his, and Darren's on the table in ending B: each its own body, canvas and glow) */
    const PHONES = {};
    function phoneObj(who = 'his') {
      if (PHONES[who]) return PHONES[who];
      const o = { g: null, cv: null, ctx2: null, tx: null, key: '', aura: null };
      const g = new THREE.Group(); g.name = who === 'his' ? 'his phone (the films)' : "Darren's phone";
      const W = 0.0715, H = 0.152, R = 0.0095, sh = new THREE.Shape();
      sh.moveTo(-W / 2 + R, -H / 2); sh.lineTo(W / 2 - R, -H / 2); sh.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + R); sh.lineTo(W / 2, H / 2 - R);
      sh.quadraticCurveTo(W / 2, H / 2, W / 2 - R, H / 2); sh.lineTo(-W / 2 + R, H / 2); sh.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - R);
      sh.lineTo(-W / 2, -H / 2 + R); sh.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + R, -H / 2);
      const bg = new THREE.ExtrudeGeometry(sh, { depth: 0.0058, bevelEnabled: true, bevelThickness: 0.0011, bevelSize: 0.0011, bevelSegments: 3, curveSegments: 8 });
      bg.translate(0, 0, -0.0029); owned.push(bg);
      const body = new THREE.Mesh(bg, M({ color: who === 'his' ? 0x15171b : 0x2a2f3a, metalness: 0.55, roughness: 0.32 })); g.add(body);
      /* the camera on its back: a raised square with two dark lenses */
      const cb = new THREE.BoxGeometry(0.024, 0.024, 0.0016); owned.push(cb);
      const bump = new THREE.Mesh(cb, M({ color: 0x1d2026, metalness: 0.6, roughness: 0.3 })); bump.position.set(-0.0185, 0.054, -0.0045); g.add(bump);
      const lg = new THREE.CircleGeometry(0.0045, 20); owned.push(lg);
      for (const [x, y] of [[-0.0235, 0.0585], [-0.0235, 0.0495]]) { const l = new THREE.Mesh(lg, M({ color: 0x050608, metalness: 0.2, roughness: 0.05 })); l.position.set(x, y, -0.00535); l.rotation.y = Math.PI; g.add(l); }
      /* its screen */
      o.cv = document.createElement('canvas'); o.cv.width = 288; o.cv.height = 612; o.ctx2 = o.cv.getContext('2d');
      o.tx = new THREE.CanvasTexture(o.cv); o.tx.colorSpace = THREE.SRGBColorSpace; madeTex.push(o.tx);
      const sm = new THREE.MeshBasicMaterial({ map: o.tx, toneMapped: false }); mats.push(sm);
      const sg = new THREE.PlaneGeometry(W - 0.004, H - 0.004); owned.push(sg);
      const scr = new THREE.Mesh(sg, sm); scr.position.z = 0.0043; g.add(scr);   // (in front of the body's bevel, 0.0040)
      o.scr = scr; o.sm = sm;
      /* (R21: his phone's screen on the video call: Grandmaster Pho live, drawn by phvDraw into the call's own picture the
         frame this screen is drawn showing it, the call's words laid over it from a canvas of their own) */
      if (who === 'his') {
        phvInit();
        o.cv2 = document.createElement('canvas'); o.cv2.width = 288; o.cv2.height = 612; o.ctx3 = o.cv2.getContext('2d'); o.key2 = '';
        o.tx2 = new THREE.CanvasTexture(o.cv2); o.tx2.colorSpace = THREE.SRGBColorSpace; madeTex.push(o.tx2);
        o.vm = phvMaterial(o.tx2); mats.push(o.vm);
        scr.onBeforeRender = (r, sc, cam) => { if (scr.material === o.vm && PHV.want) { PHV.want = false; phvDraw(r, PHV.rt, cam, false); } };
      }
      g.visible = false; world.add(g); o.g = g;
      if (who === 'his' && ctx.spiritAura) { o.aura = ctx.spiritAura(body, { color: PHO_GOLD, fill: 0.5, rim: 1.6, power: 1.6, flicker: 0.1, xray: 0.6 }); if (o.aura) o.aura.set('uAlpha', 0); }
      PHONES[who] = o; return o;
    }
    const PH2 = { get g() { return phoneObj('his').g; }, get aura() { return phoneObj('his').aura; } };
    function phone2() { return phoneObj('his').g; }
    /* the screen, drawn again only when what it shows changes (state, the words, the pulse's step) */
    function phone2Screen(state, o = {}, who = 'his') {
      const P = phoneObj(who);
      /* (R21: the video call: the picture of Grandmaster Pho, asked for this frame, his name and the minutes over it) */
      const vid = state === 'video' && !!P.vm;
      if (P.scr) P.scr.material = vid ? P.vm : P.sm;
      if (vid) { PHV.want = true; phvWords(P, o); return; }
      const key = state + '|' + (o.name || '') + '|' + (o.sub || '') + '|' + (o.text || '') + '|' + (o.step || 0) + '|' + (o.clock || '');
      if (key === P.key) return; P.key = key;
      const x = P.ctx2, w = P.cv.width, h = P.cv.height;
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#16202c'); gr.addColorStop(1, '#06090e'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.textAlign = 'center'; x.fillStyle = '#9fb0c6'; x.font = '500 20px sans-serif'; x.fillText(o.clock || '10:57', w / 2, 34);
      if (state === 'dark') { x.fillStyle = '#020305'; x.fillRect(0, 0, w, h); }
      else if (state === 'calling' || state === 'incoming') {
        const pulse = (o.step || 0) / 8;
        x.strokeStyle = 'rgba(120,200,140,' + (0.55 - 0.5 * pulse).toFixed(3) + ')'; x.lineWidth = 6; x.beginPath(); x.arc(w / 2, 210, 62 + 34 * pulse, 0, Math.PI * 2); x.stroke();
        x.fillStyle = '#2b3a4c'; x.beginPath(); x.arc(w / 2, 210, 58, 0, Math.PI * 2); x.fill();
        x.fillStyle = '#dfe8f4'; x.font = '600 44px sans-serif'; x.fillText((o.initials || 'GP'), w / 2, 226);
        x.font = '600 30px sans-serif'; x.fillText(o.name || 'Grandmaster Pho', w / 2, 340);
        x.fillStyle = '#9fb0c6'; x.font = '22px sans-serif'; x.fillText(o.sub || (state === 'calling' ? 'Video calling…' : 'Incoming call…'), w / 2, 380);
        if (state === 'incoming') { x.fillStyle = '#2f9e5a'; x.beginPath(); x.arc(w / 2 + 70, 520, 34, 0, Math.PI * 2); x.fill(); }
        x.fillStyle = '#c8423e'; x.beginPath(); x.arc(state === 'incoming' ? w / 2 - 70 : w / 2, 520, 34, 0, Math.PI * 2); x.fill();
      } else if (state === 'message') {
        x.fillStyle = '#dfe8f4'; x.font = '600 26px sans-serif'; x.fillText(o.name || 'Grandmaster Pho', w / 2, 80);
        const bx = 40, by = 130, bw = w - 60, lines = wrap2(x, o.text || ' ', bw - 28, '22px sans-serif');
        x.fillStyle = '#2f6f52'; const bh = 26 + lines.length * 30; roundRect2(x, bx, by, bw, bh, 16); x.fill();
        x.fillStyle = '#eef6f1'; x.font = '22px sans-serif'; x.textAlign = 'left'; lines.forEach((ln, i) => x.fillText(ln, bx + 14, by + 34 + i * 30));
        if (o.sub) { x.textAlign = 'left'; x.font = '20px sans-serif'; x.fillStyle = '#2b3a4c'; roundRect2(x, 20, by + bh + 26, Math.min(w - 40, Math.max(w - 90, x.measureText(o.sub).width + 28)), 58, 16); x.fill(); x.fillStyle = '#dfe8f4'; x.fillText(o.sub, 34, by + bh + 62); }      // (v35.0: as wide as what it says: "0:10" ran out of its end)
      } else {
        x.fillStyle = '#dfe8f4'; x.font = '600 28px sans-serif'; x.fillText(o.name || 'Grandmaster Pho', w / 2, 300); x.fillStyle = '#9fb0c6'; x.font = '22px sans-serif'; x.fillText(o.sub || '', w / 2, 340);
      }
      P.tx.needsUpdate = true;
    }
    function wrap2(x, text, maxW, font) { x.font = font; const out = []; let cur = ''; for (const wd of text.split(' ')) { const t = cur ? cur + ' ' + wd : wd; if (x.measureText(t).width > maxW && cur) { out.push(cur); cur = wd; } else cur = t; } if (cur) out.push(cur); return out; }
    function roundRect2(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.lineTo(a + w - r, b); x.quadraticCurveTo(a + w, b, a + w, b + r); x.lineTo(a + w, b + h - r); x.quadraticCurveTo(a + w, b + h, a + w - r, b + h); x.lineTo(a + r, b + h); x.quadraticCurveTo(a, b + h, a, b + h - r); x.lineTo(a, b + r); x.quadraticCurveTo(a, b, a + r, b); x.closePath(); }
    const _p2v = new THREE.Vector3(), _p2q = new THREE.Quaternion(), _p2e = new THREE.Euler(), _p2r = new THREE.Quaternion();
    /* (R17: no hand of his drawn in these films: a film from play keeps the hands' pass as play left it unless it hides it,
       and play's last pose was the tug's reach; hidden on every frame, so a seek and a skip land on the same picture) */
    function noHands() { const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = false; }
    function phone2At(on, dx = 0.07, dy = -0.07, dz = -0.36, away = false, tilt = 0.12) {
      const g = phone2(); g.visible = !!on; if (!on) return;
      camera.updateMatrixWorld(true); camera.getWorldPosition(_p2v); camera.getWorldQuaternion(_p2q);
      g.position.set(dx, dy, dz).applyQuaternion(_p2q).add(_p2v);
      g.quaternion.copy(_p2q).multiply(_p2r.setFromEuler(_p2e.set(away ? -tilt : tilt, away ? Math.PI : 0, 0)));
    }
    function phone2Off() { if (PH2.g) PH2.g.visible = false; if (PH2.aura) PH2.aura.set('uAlpha', 0); }

    /* ================================================================ R21 (Chad, 4 Dec 2026: "Shouldn't video call show pho's
       face"): HIS PHONE'S SCREEN ON THE VIDEO CALL SHOWS GRANDMASTER PHO LIVE, as Pho's own phone sees him in his room in
       Thailand (where the film's own Thailand shots stand: those ARE that phone's camera, so the screen and the cut to his
       room show one picture): a camera there draws his room into a picture of its own, the screen's shape (a render target,
       sRGB so the night's darks keep their steps, four samples for its edges), in HIS ROOM'S OWN LIGHT (the THAI preset's
       background, fog and three lights, his room's painted lamps, which the world's tick lays on by the background, Pho's
       own level and his full body at that distance), every frame the screen is drawn showing the call and only then (the
       screen's own onBeforeRender, once a frame: the film asks for it), everything it changes put back before it returns
       (three's nested render, as its mirrors do). The call's words (his name, the minutes) on a canvas laid over it. Under
       the curtain a mesh never shown (the engine's warm passes alone draw it) draws his room once into the picture and once
       to the canvas, so every program either needs is built before the black lifts (v14.15) */
    const PHV = { rt: null, cam: null, want: false, busy: false, warmed: false, lit: null, sc: null };
    const PHV_W = 320, PHV_H = 700, PHV_FOV = 54;
    const PHV_EYE = [HX, 0.98, 0.18], PHV_AT = [HX, 0.76, -0.8];        // (the film's 'thai' shot, [HX, 0.99, 0.22] to [HX, 0.9, -0.8], tipped down so his face stands in the screen's upper third, clear of the film's bar where the phone runs under it)
    function phvInit() {
      if (PHV.rt) return;
      /* (v35.0: drawn at twice its size each way and drawn into the screen at half: his teacher's beads, robe and shoulders had stood in it in steps on a phone, like a picture cut out with scissors; 7 MB while the chapter is on, a phone's four samples would take as much and leave his robe's painted edges as they are) */
      const rt = new THREE.WebGLRenderTarget(PHV_W * 2, PHV_H * 2, { samples: LOW ? 0 : 4, colorSpace: THREE.SRGBColorSpace, depthBuffer: true, stencilBuffer: false,
        generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
      madeTex.push(rt); PHV.rt = rt;
      const C = new THREE.PerspectiveCamera(PHV_FOV, PHV_W / PHV_H, 0.05, 30);
      C.position.set(PHV_EYE[0], PHV_EYE[1], PHV_EYE[2]); C.lookAt(PHV_AT[0], PHV_AT[1], PHV_AT[2]); C.updateMatrixWorld(true); PHV.cam = C;
    }
    /* the screen's material on the call: the picture, tone-mapped as the world is (so his room on the screen is his room in
       the cut), and the call's words over it as drawn (not tone-mapped: the screen's own white, as every other screen state) */
    function phvMaterial(ui) {
      return new THREE.ShaderMaterial({
        uniforms: { uVid: { value: PHV.rt.texture }, uUI: { value: ui } },
        vertexShader: 'varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: ['uniform sampler2D uVid; uniform sampler2D uUI; varying vec2 vUv;',
          'void main() {',
          '  vec3 v = texture2D(uVid, vUv).rgb;',
          '#ifdef TONE_MAPPING',
          '  v = toneMapping(v);',
          '#endif',
          '  vec4 ui = texture2D(uUI, vUv);',
          '  gl_FragColor = vec4(mix(v, ui.rgb, ui.a), 1.0);',
          '  #include <colorspace_fragment>',
          '}'].join('\n'),
        toneMapped: true, fog: false });
    }
    /* the engine's three lights (its hemisphere, its key: the one that casts, its fill), found once among the scene's own
       children, so his room's light can be laid on them for the picture and taken off again */
    function phvLights() {
      if (PHV.lit) return PHV.lit;
      let hemi = null, key = null, fill = null;
      for (const q of scene.children) {
        if (q.isHemisphereLight) { if (!hemi) hemi = q; }
        else if (q.isDirectionalLight) { if (q.castShadow) { if (!key) key = q; } else if (!fill) fill = q; }
      }
      return (PHV.lit = { hemi, key, fill });
    }
    const PHVK = { bg: 0, fc: 0, fd: 0, hc: 0, hg: 0, hi: 0, kc: 0, ki: 0, kp: new THREE.Vector3(), lc: 0, li: 0, lv: null };
    function phvDraw(r, target, outerCam, warm) {
      if (PHV.busy || !PHV.cam) return;
      PHV.busy = true;
      const L = phvLights(), D = PRESETS.THAI, K = PHVK, fog = scene.fog;
      const bgc = scene.background && scene.background.isColor ? scene.background : null;
      const prevT = r.getRenderTarget(), ar = r.info.autoReset, su = r.shadowMap.autoUpdate, sn = r.shadowMap.needsUpdate, mwa = scene.matrixWorldAutoUpdate;
      const PL = (typeof phoLook === 'object' && phoLook && phoLook.level) ? phoLook.level : null;
      if (bgc) K.bg = bgc.getHex();
      if (fog) { K.fc = fog.color.getHex(); K.fd = fog.density; }
      if (L.hemi) { K.hc = L.hemi.color.getHex(); K.hg = L.hemi.groundColor.getHex(); K.hi = L.hemi.intensity; }
      if (L.key) { K.kc = L.key.color.getHex(); K.ki = L.key.intensity; K.kp.copy(L.key.position); }
      if (L.fill) { K.lc = L.fill.color.getHex(); K.li = L.fill.intensity; }
      K.lv = PL ? PL.value : null;
      try {
        if (bgc) bgc.setHex(D.bg);
        if (fog) { fog.color.setHex(D.fog[0]); fog.density = D.fog[1]; }
        if (L.hemi) { L.hemi.color.setHex(D.hemi[0]); L.hemi.groundColor.setHex(D.hemi[1]); L.hemi.intensity = D.hemi[2]; }
        if (L.key) { L.key.color.setHex(D.key[0]); L.key.intensity = D.key[1]; L.key.position.set(D.key[2], D.key[3], D.key[4]); L.key.updateMatrixWorld(); }
        if (L.fill) { L.fill.color.setHex(D.fill[0]); L.fill.intensity = D.fill[1]; }
        f1PhoLevel('THAI');
        /* (and whoever has a moving face is put together for this lens too: from 28 to 31 December 2026 his level alone was chosen for it, which is his face, and the rest of him, cut out for the face to stand in, was put round it only for the main lens: a face hung in the phone with no head and no body) */
        if (!warm) { peopleLevels(PHV.cam); if (FACES52) FACES52.mid(PHV.cam); }
        /* (Pho's body taken off the main lens by the engine's sphere culling (v15: his meshes' layers emptied while his
           sphere is outside that lens, 300 m away in the café) is put on this lens's for the picture, and off again after) */
        { const u = cast.pho && cast.pho.group && cast.pho.group.userData.__sc;
          if (u && u.out && u.meshes && u.masks) { PHV.sc = u; u.meshes.forEach((m, i) => { m.layers.mask = u.masks[i]; }); } }
        r.info.autoReset = false; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false;
        if (!warm) scene.matrixWorldAutoUpdate = false;           // (every matrix is this frame's already: the outer drawing made them)
        r.setRenderTarget(target);
        r.render(scene, PHV.cam);
      } catch (e) { console.warn('e5c2: the phone\'s picture of the call', e); }
      finally {
        r.setRenderTarget(prevT);
        if (PHV.sc) { const u = PHV.sc; PHV.sc = null; if (u.out) u.meshes.forEach((m) => { m.layers.mask = 0; }); }
        scene.matrixWorldAutoUpdate = mwa; r.info.autoReset = ar; r.shadowMap.autoUpdate = su; r.shadowMap.needsUpdate = sn;
        if (bgc) bgc.setHex(K.bg);
        if (fog) { fog.color.setHex(K.fc); fog.density = K.fd; }
        if (L.hemi) { L.hemi.color.setHex(K.hc); L.hemi.groundColor.setHex(K.hg); L.hemi.intensity = K.hi; }
        if (L.key) { L.key.color.setHex(K.kc); L.key.intensity = K.ki; L.key.position.copy(K.kp); L.key.updateMatrixWorld(); }
        if (L.fill) { L.fill.color.setHex(K.lc); L.fill.intensity = K.li; }
        if (PL && K.lv != null) PL.value = K.lv;
        if (!warm) { peopleLevels(camera); if (FACES52) FACES52.mid(); }
        try { worldTick(outerCam || camera); } catch (e) { /* (the places shown and the look follow the frame's own lens again) */ }
        PHV.busy = false;
      }
    }
    /* the warm: a mesh that is never shown, so only the engine's warm passes (which show everything for one drawing, under
       the curtain) ever draw it; the first such pass with the world ready draws his room into the picture and to the canvas */
    {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3)); owned.push(g);
      const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }); mats.push(m);
      const q = new THREE.Mesh(g, m); q.name = 'the phone call\'s warm (drawn only by the engine\'s warm passes)';
      q.visible = false; q.frustumCulled = false; world.add(q);
      q.onBeforeRender = (r, sc, cam) => {
        if (PHV.warmed || PHV.busy || !worldReady() || !(cast.pho && cast.pho.ready)) return;
        PHV.warmed = true; phvInit(); phoneObj('his');
        phvDraw(r, PHV.rt, cam, true); phvDraw(r, null, cam, true);
      };
    }
    /* the call's words over the picture: his name and the call's minutes at the top on a soft dark band, the call's three
       buttons at the foot (the microphone, the camera, the red one that ends it); drawn again only when the minutes change */
    function phvWords(P, o) {
      const key = (o.name || '') + '|' + (o.clock || '');
      if (key === P.key2) return; P.key2 = key;
      const x = P.ctx3, w = P.cv2.width, h = P.cv2.height;
      x.clearRect(0, 0, w, h);
      let gr = x.createLinearGradient(0, 0, 0, 130); gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, 130);
      gr = x.createLinearGradient(0, h - 140, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.5)'); x.fillStyle = gr; x.fillRect(0, h - 140, w, 140);
      x.textAlign = 'center'; x.fillStyle = '#f2f5f8'; x.font = '600 24px sans-serif'; x.fillText(o.name || 'Grandmaster Pho', w / 2, 54);
      x.fillStyle = '#d6dde6'; x.font = '19px sans-serif'; x.fillText(o.clock || '0:00', w / 2, 82);
      const by = h - 62, round = (cx, col) => { x.fillStyle = col; x.beginPath(); x.arc(cx, by, 27, 0, Math.PI * 2); x.fill(); };
      round(w / 2 - 82, 'rgba(255,255,255,0.22)'); round(w / 2, 'rgba(255,255,255,0.22)'); round(w / 2 + 82, '#d9413b');
      x.strokeStyle = '#ffffff'; x.fillStyle = '#ffffff'; x.lineWidth = 3; x.lineCap = 'round';
      /* the microphone */
      const mx = w / 2 - 82; roundRect2(x, mx - 6, by - 15, 12, 20, 6); x.fill();
      x.beginPath(); x.arc(mx, by + 1, 10, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke(); x.beginPath(); x.moveTo(mx, by + 11); x.lineTo(mx, by + 16); x.stroke();
      /* the camera */
      const cx = w / 2; roundRect2(x, cx - 14, by - 8, 19, 16, 3); x.fill();
      x.beginPath(); x.moveTo(cx + 6, by - 2); x.lineTo(cx + 14, by - 7); x.lineTo(cx + 14, by + 7); x.lineTo(cx + 6, by + 2); x.closePath(); x.fill();
      /* the handset, laid down: the call's end */
      const ex = w / 2 + 82; x.lineWidth = 7; x.beginPath(); x.arc(ex, by + 9, 13, 1.2 * Math.PI, 1.8 * Math.PI); x.stroke();
      P.tx2.needsUpdate = true;
    }
    const callClock = (s) => { const k = Math.max(0, Math.floor(s)); return Math.floor(k / 60) + ':' + String(k % 60).padStart(2, '0'); };

    /* ================================================================ THE CALL (the plan's 5, beat 4; its clock CL52, z_tail.js).
       On the floor against the counter, spent, his breath; the clock over the bench at 10:57; his phone up before him, the
       video call ringing out to Thailand; Grandmaster Pho's room at night, Pho answering, as the phone's own camera sees
       him; the phone turned to Darren on the floor (its back to us, its screen to him); Pho's murmur through it, and Spirit
       Vision forced open: the dark over Darren and Pho's gold coming out of the phone and laid over him as the dark thins
       away; once more Pho in his room, murmuring; Darren's eyes come back. Every frame a function of the clock (v6.4) */
    const CALLSPOT = { eye: [-0.3, 0.9, -3.9], head: () => [SPOT.head.x, SPOT.head.y + 0.02, SPOT.head.z] };
    function callVision(t) {
      const T = CL52;
      if (callThai(t)) return 0;
      const open = smo(c01((t - T.murmur - 0.2) / 2.2)), shut = 1 - smo(c01((t - T.lift - 0.8) / 1.6));
      return 70 * open * shut;
    }
    /* (build 13, R44 to R46: the conversation in its language, cut between them: Darren on the floor while IT speaks, Pho in his
       room as the phone sees him while he whispers back) */
    const callThai = (t) => { const T = CL52; return (t >= T.thai && t < T.turn) || (t >= T.phoA && t < T.phiB) || (t >= T.phoB && t < T.phiC) || (t >= T.phoC && t < T.lift); };
    /* (the dark over Darren swelling while IT speaks: each of its three phrases, eased in and out) */
    const callPhi = (t) => { const T = CL52; let k = 0;
      for (const [a, n] of [[T.phiA, 'u52phi1'], [T.phiB, 'u52phi2'], [T.phiC, 'u52phi6']]) k = Math.max(k, smo(c01((t - a) / 0.4)) * (1 - smo(c01((t - a - PHI_SECS[n]) / 0.6))));
      return k; };
    const picCall = {
      begin(api, s) { F1.s = s; F1.film = 'call'; F1.lit = ''; F1.api = api; noHands();
        if (WORLD.tableAt) WORLD.tableAt(1); if (WORLD.clock) WORLD.clock('10:57');
        standAt(cast.darren, STATION.tug.darren); darrenEyes(true); auraOf(1, 0); phone2(); PHV.filmWarm = false; },
      frame(t) {
        xtraFilm('call', t);
        noHands(); const T = CL52, thai = callThai(t);
        f1Look(thai ? 'THAI' : 'CAFE');
        /* Darren on the floor: his lying's still stretch; his eyes back at the lift, his look on Zavier */
        const P = cast.darren;
        /* (v34.0: he comes back as a sleeper does: his lids shut, his own eyes come down behind them, and they open slowly on the room) */
        if (P && P.ready) { f1Show(P, true); pose(P, LIE_TAKE, winT(LIE_WIN, t), false); darrenEyes(t < T.lift + 0.95); faceTaken(1 - smo(c01((t - T.lift - 0.75) / 0.35)), lidsShut(t, T.lift + 0.75, T.lift + 1.25, 0.45, 0.9)); }
        /* Grandmaster Pho in his room: his lines, his whispers (a little of his talking take), his rest between */
        f2Speak(cast.pho, t, PHO_REST, [[T.ph52c1, SECS.ph52c1, 'Sitting_Answering_Questions', 0.6], [T.phoA, PHI_SECS.u52pho1, 'Sitting_Answering_Questions', 0.22],
                                        [T.phoB, PHI_SECS.u52pho2, 'Sitting_Answering_Questions', 0.22], [T.phoC, PHI_SECS.u52pho3, 'Sitting_Answering_Questions', 0.22],
                                        [T.ph52c2, SECS.ph52c2, 'Sitting_Answering_Questions', 0.6]]);
        f1Show(cast.pho, true);
        /* the dark swelling as it speaks and thinning as Pho answers, Pho's gold laid over him (seen in Spirit Vision only) */
        const gold = smo(c01((t - T.phoA) / Math.max(1, T.lift - T.phoA))) * (1 - 0.85 * smo(c01((t - T.lift - 0.5) / 2.5)));
        const dark = (1 - smo(c01((t - T.phoB) / Math.max(1, T.lift + 0.5 - T.phoB)))) * (1 + 0.45 * callPhi(t));
        auraOf(dark, gold);
        if (kit && kit.vision) kit.vision({ r: callVision(t) });
        /* (R57: the black smoke round his head as thick as the dark, on the call's own clock) */
        smokeAt(t, dark);
        f1Track(t, CALL_KEYS());
        /* his phone: up before him, the call ringing out; turned to Darren; lowered after "Okay. It's gone." */
        const up = smo(c01((t - T.zv52c2 - 0.9) / 0.7)), down = smo(c01((t - T.ph52c2 - 2.0) / 0.8)), turned = t >= T.turn;
        if (thai || up <= 0.001 || down >= 0.999) phone2At(false);
        else if (!turned) { phone2At(true, 0.02, -0.115 - 0.16 * (1 - up), -0.45, false, 0.18);
          phone2Screen('calling', { step: Math.floor(((t * 1.3) % 1) * 8), clock: '10:57' }); }
        else { const reach = smo(c01((t - T.turn) / 1.2));
          /* (R59, 7 Dec 2026: "after pho is done and the video call phone is held up to the screen again, it came up in a very
             abrupt way": at the cut back from his room to Darren's face as it lets go, the phone stood there at once, large
             before the lens. Now that shot opens on Darren alone and the phone rises in from under the frame as a hand brings
             it up, eased over 1.2 s from half a second in, well before Pho speaks again) */
          const rise = t >= T.lift ? smo(c01((t - T.lift - 0.5) / 1.2)) : 1;
          /* (and in that close shot it settles 5.5 cm lower than before the lift, its top under his eye, not over it: photographed
             on a phone, 7 Dec, it stood over a third of his face; the step is made at the cut, where it is out of the frame) */
          const settle = t >= T.lift ? 0.055 : 0;
          phone2At(true, 0.025 + 0.02 * reach, -0.1 - 0.02 * reach - 0.18 * down - 0.26 * (1 - rise) - settle, -0.46 - 0.04 * reach, true, 0.25);
          phone2Screen('live', { name: 'Grandmaster Pho', sub: 'On a video call' }); }
        /* (R21: under the film's opening black, its first frame, the call's own screen drawn once in front of the lens: its
           program and Pho's picture are made where nothing is seen, before the teaching shows them) */
        if (!PHV.filmWarm && t < 0.05) { PHV.filmWarm = true; phone2At(true, 0.02, -0.115, -0.45, false, 0.18); phone2Screen('video', { name: 'Grandmaster Pho', clock: '0:00' }); }
        if (PH2.aura) PH2.aura.set('uAlpha', thai ? 0 : smo(c01((t - T.phoA) / 1.5)) * (1 - smo(c01((t - T.lift) / 2.0))));
        f1Levels();
      },
      end() { F1.film = ''; phone2Off(); if (kit && kit.vision) kit.vision(null); }
    };
    let callKeysMemo = null;
    function CALL_KEYS() {
      if (callKeysMemo) return callKeysMemo;
      const T = CL52, E = CALLSPOT.eye, H = CALLSPOT.head();
      const ph = [HX, 0.99, 0.22], phAt = [HX, 0.9, -0.8], pa = [phAt[0], phAt[1] + 0.01, phAt[2]];
      callKeysMemo = [
        /* spent on the floor against the counter: Darren on the floor before the bench, the clock over it */
        { t: 0, name: 'floor', eye: E, at: [H[0] + 0.15, 0.35, H[2] + 0.25], fp: 54, fd: 44, cut: true },
        { t: T.zv52c1 + 1.0, name: 'floor1', eye: [E[0] + 0.03, E[1] - 0.01, E[2] + 0.04], at: [H[0] + 0.15, 0.35, H[2] + 0.25], fp: 50, fd: 41 },
        /* "Forty-five minutes later": the clock over the bench at 10:57 */
        { t: T.zv52c1 + 1.0, name: 'wallclock', eye: [1.72, 1.6, -2.05], at: [CLOCK.x - 0.02, CLOCK.y + 0.15, CLOCK.z], fp: 28, fd: 22, cut: true },
        { t: T.zv52c1 + 3.6, name: 'wallclock2', eye: [1.75, 1.6, -2.08], at: [CLOCK.x - 0.02, CLOCK.y + 0.15, CLOCK.z], fp: 25, fd: 20 },
        /* back on the floor; his phone comes up */
        { t: T.zv52c1 + 3.6, name: 'floor2', eye: [E[0] + 0.03, E[1] - 0.01, E[2] + 0.04], at: [H[0] + 0.1, 0.4, H[2] + 0.2], fp: 50, fd: 41, cut: true },
        { t: T.thai, name: 'floor3', eye: [E[0] + 0.05, E[1] - 0.01, E[2] + 0.06], at: [H[0] + 0.05, 0.42, H[2] + 0.15], fp: 48, fd: 40 },
        /* THAILAND: as his phone's camera sees Grandmaster Pho, close, a little wide; he hears what has happened */
        { t: T.thai, name: 'thai', eye: ph, at: phAt, fp: 56, fd: 46, cut: true },
        { t: T.turn, name: 'thai2', eye: [ph[0], ph[1] - 0.005, ph[2] - 0.02], at: phAt, fp: 55, fd: 45 },
        /* the phone turned to Darren; IT speaks through him; the push in toward him */
        { t: T.turn, name: 'turn', eye: [E[0] + 0.1, E[1], E[2] + 0.1], at: [H[0], 0.3, H[2] + 0.2], fp: 48, fd: 40, cut: true },
        { t: T.phoA, name: 'turn2', eye: [E[0] + 0.32, E[1] - 0.02, E[2] + 0.42], at: [H[0], 0.25, H[2] + 0.15], fp: 44, fd: 37 },
        /* Pho whispering back in its language */
        { t: T.phoA, name: 'thai3', eye: [ph[0] + 0.02, ph[1] - 0.01, ph[2] - 0.12], at: pa, fp: 52, fd: 43, cut: true },
        { t: T.phiB, name: 'thai3b', eye: [ph[0] + 0.02, ph[1] - 0.01, ph[2] - 0.15], at: pa, fp: 51, fd: 42 },
        /* IT again, through him: closer */
        { t: T.phiB, name: 'dar', eye: [H[0] + 0.02, 1.0, H[2] + 0.62], at: [H[0], H[1] - 0.04, H[2] + 0.1], fp: 46, fd: 38, cut: true },
        { t: T.phoB, name: 'dar2', eye: [H[0] + 0.02, 0.96, H[2] + 0.54], at: [H[0], H[1] - 0.035, H[2] + 0.07], fp: 44, fd: 37 },
        /* Pho */
        { t: T.phoB, name: 'thai4', eye: [ph[0] + 0.02, ph[1] - 0.01, ph[2] - 0.15], at: pa, fp: 51, fd: 42, cut: true },
        { t: T.phiC, name: 'thai4b', eye: [ph[0] + 0.02, ph[1] - 0.012, ph[2] - 0.19], at: pa, fp: 50, fd: 41 },
        /* IT, quieter now; the gold over him */
        { t: T.phiC, name: 'gold', eye: [H[0] + 0.02, 1.0, H[2] + 0.62], at: [H[0], H[1] - 0.04, H[2] + 0.1], fp: 46, fd: 38, cut: true },
        { t: T.phoC, name: 'gold1', eye: [H[0] + 0.02, 0.95, H[2] + 0.5], at: [H[0], H[1] - 0.03, H[2] + 0.06], fp: 43, fd: 36 },
        /* Pho: "Ruunga. Ruunga, nureh." */
        { t: T.phoC, name: 'thai5', eye: [ph[0] + 0.01, ph[1] - 0.01, ph[2] - 0.2], at: pa, fp: 50, fd: 41, cut: true },
        { t: T.lift, name: 'thai5b', eye: [ph[0] + 0.01, ph[1] - 0.012, ph[2] - 0.23], at: pa, fp: 49, fd: 40 },
        /* it lets go: closer, his face; his eyes come back; "What... what happened?" */
        { t: T.lift, name: 'gold2', eye: [H[0] + 0.02, 0.88, H[2] + 0.34], at: [H[0], H[1] - 0.02, H[2] - 0.02], fp: 40, fd: 33, cut: true },
        { t: T.dr52c1, name: 'face', eye: [H[0] + 0.02, 0.84, H[2] + 0.28], at: [H[0], H[1] - 0.01, H[2] - 0.03], fp: 37, fd: 31 },
        /* "Okay. It's gone.": back on the floor, the phone lowered; his thanks */
        { t: T.ph52c2 + 3.2, name: 'after', eye: [E[0] + 0.32, E[1] - 0.02, E[2] + 0.42], at: [H[0], 0.3, H[2] + 0.25], fp: 48, fd: 40, cut: true },
        { t: T.end, name: 'after2', eye: [E[0] + 0.34, E[1] - 0.02, E[2] + 0.44], at: [H[0], 0.3, H[2] + 0.25], fp: 47, fd: 39 }
      ];
      return callKeysMemo;
    }

    /* ================================================================ THE TEACHING (the plan's 5, beat 5; its clock TC52): Pho
       still on the call, Darren on the floor breathing, his eyes his own. His question from the floor; Pho's answers in his
       room as the phone sees him; Darren once between; "Stay with him tonight." and the call ends, into the black */
    /* (build 13, R44 and R46: his two new questions and Pho's two new answers; the phrase it kept saying heard once more over
       the two of them on the floor, and its meaning under its words as Pho says it) */
    const teachThai = (t) => { const T = TC52; return (t >= T.ph52t1 - 0.2 && t < T.ph52t2 + 3.6) || (t >= T.ph52t5 - 0.2 && t < T.zv52t3) || (t >= T.ph52t6 - 0.2 && t < T.zv52t4); };
    const picTeach = {
      begin(api, s) { F1.s = s; F1.film = 'teach'; F1.lit = ''; F1.api = api; noHands();
        if (WORLD.tableAt) WORLD.tableAt(1); if (WORLD.clock) WORLD.clock('10:58');
        standAt(cast.darren, STATION.tug.darren); darrenEyes(false); auraOf(0, 0.12); phone2(); },
      frame(t) {
        xtraFilm('teach', t);
        noHands(); const T = TC52, thai = teachThai(t);
        f1Look(thai ? 'THAI' : 'CAFE');
        const P = cast.darren;
        if (P && P.ready) { f1Show(P, true); pose(P, LIE_TAKE, winT(LIE_WIN, t + 3), false); darrenEyes(false); }
        f2Speak(cast.pho, t, PHO_REST, [[T.ph52t1, SECS.ph52t1, 'Sitting_Answering_Questions', 0.6], [T.ph52t2, SECS.ph52t2, 'Sitting_Answering_Questions', 0.6],
                                        [T.ph52t5, SECS.ph52t5, 'Sitting_Answering_Questions', 0.6], [T.ph52t6, SECS.ph52t6, 'Sitting_Answering_Questions', 0.6],
                                        [T.ph52t3, SECS.ph52t3, 'Sitting_Answering_Questions', 0.6], [T.ph52t4, SECS.ph52t4, 'Sitting_Answering_Questions', 0.5]]);
        f1Show(cast.pho, true);
        auraOf(0, 0.12 * (1 - smo(c01((t - T.ph52t2) / 3))));
        f1Track(t, TEACH_KEYS());
        if (thai) phone2At(false);
        else {
          /* (R65, 7 Dec 2026: "after pho is done, and player asks 'what was that', the phone just suddenly popped into view
             abruptly, it should be smoother": the call film ends with it lowered out of the frame, so the teaching's first frame
             had it up at once; it rises in from under the frame as he asks, eased over 1.1 s from a quarter of a second in) */
          const rise = smo(c01((t - 0.25) / 1.1));
          phone2At(true, 0.02, -0.12 - 0.28 * (1 - rise), -0.45, false, 0.2);
          /* (R21: Grandmaster Pho live on the screen, the call a minute and five seconds in as the teaching begins; then ended) */
          if (t >= T.ph52t4 + SECS.ph52t4) phone2Screen('live', { name: 'Grandmaster Pho', sub: 'Call ended', clock: '10:58' });
          else phone2Screen('video', { name: 'Grandmaster Pho', clock: callClock(65 + t) }); }
        f1Levels();
      },
      end() { F1.film = ''; phone2Off(); auraOf(0, 0); }
    };
    let teachKeysMemo = null;
    function TEACH_KEYS() {
      if (teachKeysMemo) return teachKeysMemo;
      const T = TC52, E = CALLSPOT.eye, H = CALLSPOT.head();
      const ph = [HX, 0.99, 0.22], phAt = [HX, 0.9, -0.8];
      const floorA = (dx, dz, fp, fd) => ({ eye: [E[0] + dx, E[1] - 0.02, E[2] + dz], at: [H[0], 0.35, H[2] + 0.25], fp, fd });
      teachKeysMemo = [
        /* his question, from the floor, Darren breathing before the bench, the phone before him */
        Object.assign({ t: 0, name: 'ask', cut: true }, floorA(0.32, 0.42, 48, 40)),
        Object.assign({ t: T.ph52t1 - 0.2, name: 'ask2' }, floorA(0.34, 0.44, 47, 39)),
        /* Pho in his room, as the phone sees him; slowly closer over his answer */
        { t: T.ph52t1 - 0.2, name: 'pho1', eye: ph, at: phAt, fp: 56, fd: 46, cut: true },
        { t: T.ph52t2 + 3.6, name: 'pho2', eye: [ph[0], ph[1] - 0.005, ph[2] - 0.1], at: phAt, fp: 53, fd: 44 },
        /* Darren on the floor while Pho tells him what he has */
        { t: T.ph52t2 + 3.6, name: 'dar', eye: [H[0] + 0.02, 0.9, H[2] + 0.38], at: [H[0], H[1] - 0.02, H[2] - 0.02], fp: 42, fd: 35, cut: true },
        { t: T.zv52t2, name: 'dar2', eye: [H[0] + 0.02, 0.88, H[2] + 0.35], at: [H[0], H[1] - 0.02, H[2] - 0.02], fp: 40, fd: 33 },
        /* "I kept pulling, and it kept pulling back.": the two of them on the floor, the phone before him */
        Object.assign({ t: T.zv52t2, name: 'ask3', cut: true }, floorA(0.34, 0.44, 47, 39)),
        Object.assign({ t: T.ph52t5 - 0.2, name: 'ask4' }, floorA(0.35, 0.45, 46, 38)),
        /* Pho: "It's not fighting you. It wants something." */
        { t: T.ph52t5 - 0.2, name: 'pho3', eye: [ph[0] + 0.01, ph[1] - 0.01, ph[2] - 0.12], at: phAt, fp: 52, fd: 43, cut: true },
        { t: T.zv52t3, name: 'pho3b', eye: [ph[0] + 0.01, ph[1] - 0.01, ph[2] - 0.15], at: phAt, fp: 51, fd: 42 },
        /* "What does it want?"; the phrase it kept saying, once more, over the two of them */
        Object.assign({ t: T.zv52t3, name: 'ask5', cut: true }, floorA(0.35, 0.45, 46, 38)),
        Object.assign({ t: T.ph52t6 - 0.2, name: 'ask6' }, floorA(0.38, 0.5, 43, 36)),
        /* Pho says what it means; "Next time, don't keep fighting it by yourself." */
        { t: T.ph52t6 - 0.2, name: 'pho4', eye: [ph[0] + 0.01, ph[1] - 0.01, ph[2] - 0.16], at: phAt, fp: 51, fd: 42, cut: true },
        { t: T.zv52t4, name: 'pho4b', eye: [ph[0] + 0.01, ph[1] - 0.01, ph[2] - 0.2], at: phAt, fp: 50, fd: 41 },
        /* "Yes, Master." "Stay with him tonight.": his eyes on Darren; the call ends */
        { t: T.zv52t4, name: 'stay', eye: [E[0] + 0.34, E[1] - 0.02, E[2] + 0.44], at: [H[0], 0.32, H[2] + 0.2], fp: 47, fd: 39, cut: true },
        { t: T.end, name: 'stay2', eye: [E[0] + 0.36, E[1] - 0.02, E[2] + 0.46], at: [H[0], 0.32, H[2] + 0.2], fp: 46, fd: 38 }
      ];
      return teachKeysMemo;
    }
    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 8; their clocks END52,
       y_endings.js). Each a whole story (v21.30), every person posed by the clock, every thing where the story has put it */
    const TABLE_EYE = [HIS_CHAIR.x - 0.02, 1.18, HIS_CHAIR.z];                    // his eyes in his chair, across the table
    /* A FACE STOOD WHERE A FILM STANDS IT (v35.0, R240; docs/research/V34.0-LENS.md, 306 pictures of Until Dawn's: the eyes a third of the way down, off the middle, room on the other side). The aim that puts `eyes` (a place in the room) `u` of the half-width across and `v` of the half-height up, for the
       lens the shot has on a phone and on a desktop ([phone, desktop] each), whatever the page's shape. The good ending's shots across this table were aimed at his phone and the table's edge: a desktop's top bar cut Darren's head off for up to fourteen seconds, a phone's took his eyes. Nothing else of
       them is changed: the same place in his chair, the same lens, the same phone held up at the frame's foot */
    const faceStand = (eye, eyes, f, u, v) => () => { const n = isNarrow() ? 0 : 1, th = Math.tan(f[n] * Math.PI / 360), dx = eyes[0] - eye[0], dz = eyes[2] - eye[2], ya = Math.atan2(-dx, -dz) + Math.atan(u[n] * th * camera.aspect), pt = Math.atan2(eyes[1] - eye[1], Math.hypot(dx, dz)) - Math.atan(v[n] * th);
      return [eye[0] - Math.sin(ya) * Math.cos(pt), eye[1] + Math.sin(pt), eye[2] - Math.cos(ya) * Math.cos(pt)]; };
    const DEYES = [DARREN_SIT.x + 0.02, 1.265, DARREN_SIT.z + 0.065];               // Darren's eyes as he sits and listens (read from his head, second by second, through both endings: it moves 1 cm)
    const DHEAD = [DARREN_SIT.x - 0.06, 1.18, DARREN_SIT.z - 0.04];                // Darren's head where he sits (R28's checks: 4 cm toward where his talk leans it, -z, the middle of its travel, and 5 cm up, 1.13 before, his crown clear of a desktop's top bar: HOLDHEAD)
    /* (R28: his talk on ONE clock through each stretch of his speaking, so a new line inside it never jumps the take back:
       each line's window from its start - 0.15 s to its end + 0.5 s, the blend's own, and windows that overlap one stretch;
       each stretch from DTALK_FROM (c_cast.js), where the take faces his front, as a fresh talk in play begins. Between two
       stretches his talk's weight is nothing, so beginning it again there is never seen. It played a slice there and back
       before: 0.4 to 3.6 s and back again in 6.4 s) */
    /* HOLDHEAD (R28's checks, 5 Dec 2026): the close shots on Darren while he talks, on a PHONE, take the lens that holds his
       whole head through his talk's travel (a fit holds where a man sits, his take's travel beside it): read from his head's
       own bones on the screen every 0.05 s (tools/probes/e5c2films.mjs HEADX=1), his head had reached past a phone's edge in
       every one of them, in build 10 as well (its slice: ending A to 1.17, B 1.08, the opening 1.02) and with his whole take
       (A 1.13, B 1.20, D 1.15, the opening 1.08). His talk leans his head to the frame's left (the head damp holds it toward
       the take's own middle, which is turned to his right) and leaves the right side empty: so these shots aim 4 cm toward
       -z (the opening's 2.5), the middle of his head's travel as the phone's pictures show it, and their phone lenses open
       to 48 to 50 so the whole travel fits; checked by full-size phone pictures at each shot's worst moment (the bones' read
       on the screen came out about 0.15 of the half-width to the right of the drawn head, so the pictures decide). On a
       desktop, whose frame is wide, the lean took his crown into the top bar (ending A at 22.45 s): its lenses 3 degrees
       wider (the 4 cm moves him 8 % of its half-width) */
    function talkClock(t, lines) {
      const W = lines.map(([t0, secs]) => [t0 - 0.15, t0 + secs + 0.5]).sort((a, b) => a[0] - b[0]);
      let g = null, e = -Infinity;
      for (const [a, b] of W) { if (a > t) break; if (a > e) g = a; e = Math.max(e, b); }
      return DTALK_FROM + (g == null ? 0 : Math.max(0, t - g));
    }
    /* Darren on the bench: his rest, or talking over his lines (eased in and out of his talk), or asleep sitting up */
    /* (R74, 7 Dec 2026, Chad: "darren hands clips through the table when calling the other master on the phone". His rest,
       Meshy's Chair_Sit_Idle_M, holds his hands on his thighs UNDER the table's top; his talk holds them ON it; every blend of
       the two carried them up through it, 3 to 5 cm (endings A, B and D and his talk before the turn: tools/probes/
       e5c2films.mjs HANDX=1; neither take alone goes in more than 2 mm, tools/probes/e5c2talk.mjs). At the table his rest is
       now his talk's own quiet start (TalkRest, c_cast.js: Meshy's talk from DTALK_FROM, there and back over a quarter second,
       his hands on the table's top as the take has them), so a line begun or ended never moves his hands through it. Asleep,
       the doze is taken on a cut (each caller's step), never eased in front of the lens: it holds them on his thighs) */
    const TALK_REST_WIN = [DTALK_FROM, 0.25, 7.0];
    /* (v35.0) his sleep runs on from the moment the film finds him asleep (`from`): it was read off the film's own clock every twelve seconds, and at the thirty-sixth and the forty-eighth his head was thrown back 7 cm in one picture */
    const DOZE_AT = (t, from) => 2.0 + (from % 12) + (t - from);
    function darrenSits(t, lines = [], asleep = 0, from = 0) {
      const P = cast.darren; if (!P || !P.ready) return;
      put(P, DARREN_SIT.x, DARREN_SIT.z, DARREN_SIT.ry, 0); lieTilt(P, false); f1Show(P, true); darrenEyes(false); if (asleep > 0.5) P.faceDoze = true;
      const rT = winT(REST_WIN, t), tab = !!P.acts.TalkRest, restN = tab ? 'TalkRest' : DARREN_REST, restT = tab ? winT(TALK_REST_WIN, t) : rT;
      if (asleep > 0.001) { pose(P, 'Sit_and_Doze_Off', DOZE_AT(t, from), true, DARREN_REST, 1 - asleep, rT); return; }
      let W = 0;
      for (const [t0, secs] of lines) { const w = smo(c01((t - t0 + 0.15) / 0.35)) * (1 - smo(c01((t - t0 - secs) / 0.5))); if (w > W) W = w; }
      if (W > 0.001) pose(P, 'Sitting_Answering_Questions', talkClock(t, lines), true, restN, 1 - W, restT);
      else pose(P, restN, restT, false);
    }
    /* Darren standing (his Idle) at a place, turned to face a point */
    function darrenStands(t, x, z, tx, tz) {
      const P = cast.darren; if (!P || !P.ready) return;
      put(P, x, z, faceTo(x, z, tx, tz), 0); lieTilt(P, false); f1Show(P, true); darrenEyes(false); pose(P, 'Idle', t, true);
    }
    /* Darren lying on the floor (his lying take as play lays him), his head toward `ry`'s quarter: a turn from play's */
    function darrenLies(t, x, z, turn = 0, eyes = true) {
      const P = cast.darren; if (!P || !P.ready) return;
      put(P, x, z, (P.lieTurn != null ? P.lieTurn : 0) + turn, 0); pose(P, LIE_TAKE, winT(LIE_WIN, t), false); lieTilt(P, true); f1Show(P, true); darrenEyes(eyes); faceTaken(eyes ? 1 : 0);
    }
    /* the café as the decision left it: the table in place with the glass and the amulet, Darren at the bench */
    function endBase(look) { if (WORLD.tableAt) WORLD.tableAt(0); WORLD.glassOn(true); WORLD.amuletAt('table'); WORLD.parcelAt('none'); if (WORLD.frontDoor) WORLD.frontDoor(0); if (WORLD.backDoor) WORLD.backDoor(0); auraOf(0, 0); }

    /* A · "Keep it safe. When Grandmaster Pho is back, go settle it with him." */
    function endA(T) {
      const keys = [
        { t: 0, name: 'table', eye: TABLE_EYE, at: [TABLE.x + 0.35, 0.95, TABLE.z], fp: 50, fd: 42, cut: true },
        /* the amulet on the table, and then in its napkin */
        { t: T.wrap, name: 'amulet', eye: [TABLE.x - 0.32, 1.05, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 34, fd: 28, cut: true },
        { t: T.wrap + 1.3, name: 'amulet2', eye: [TABLE.x - 0.31, 1.04, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 33, fd: 27.5 },
        /* (a cut: the amulet in its napkin, from his other side) */
        { t: T.wrap + 1.3, name: 'parcel', eye: [TABLE.x - 0.3, 1.02, TABLE.z + 0.22], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.03], fp: 32, fd: 27, cut: true },
        { t: T.shelf, name: 'parcel2', eye: [TABLE.x - 0.29, 1.01, TABLE.z + 0.2], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.03], fp: 31, fd: 26 },
        /* up on the top shelf, away from everything else */
        { t: T.shelf, name: 'shelf', eye: [-1.35, 1.55, -3.95], at: [SHELF.x + 0.02, 1.83, -4.81], fp: 30, fd: 25, cut: true },
        { t: T.msg, name: 'shelf2', eye: [-1.4, 1.57, -4.02], at: [SHELF.x + 0.02, 1.83, -4.81], fp: 27, fd: 23 },
        /* his message, his phone before him at the table; Pho's voice note */
        { t: T.msg, name: 'msg', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [50, 42], [-0.10, -0.15], [0.26, 0.26]), fp: 50, fd: 42, cut: true },
        { t: T.ph52ea1 + 1.2, name: 'msg2', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [49, 41], [-0.10, -0.15], [0.26, 0.26]), fp: 49, fd: 41 },
        /* Pho's voice note playing; Darren listening across the table */
        /* (his eyes lift from the phone to Darren, the phone lowered out of the frame as they do: build 9's film measure found
           the cut here moved a desktop's lens 16 cm and 8 degrees with Darren where he was, a jolt) */
        { t: T.ph52ea1 + 2.2, name: 'listen', eye: [TABLE_EYE[0] + 0.05, 1.17, TABLE_EYE[2] - 0.15], at: faceStand([TABLE_EYE[0] + 0.05, 1.17, TABLE_EYE[2] - 0.15], DEYES, [46, 38], [-0.08, -0.13], [0.25, 0.26]), fp: 46, fd: 38 },
        { t: T.dr52ea1, name: 'listen2', eye: [TABLE_EYE[0] + 0.12, 1.17, TABLE_EYE[2] - 0.15], at: faceStand([TABLE_EYE[0] + 0.12, 1.17, TABLE_EYE[2] - 0.15], DEYES, [43, 34], [-0.06, -0.12], [0.24, 0.25]), fp: 43, fd: 34 },
        /* Darren: "Three years I just pretended it wasn't there." ... his own: "Don't be sorry. Go and sleep." */
        { t: T.dr52ea1, name: 'darren', eye: [TABLE_EYE[0] + 0.1, 1.17, TABLE_EYE[2] + 0.05], at: DHEAD, fp: 50, fd: 35, cut: true },   // (R28's checks: fp 38 and 35 before, fd 32 and 30; HOLDHEAD)
        { t: T.zv52ea1, name: 'darren2', eye: [TABLE_EYE[0] + 0.14, 1.17, TABLE_EYE[2] + 0.05], at: DHEAD, fp: 48, fd: 33 },
        { t: T.zv52ea1, name: 'table2', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [50, 42], [0.08, 0.14], [0.25, 0.26]), fp: 50, fd: 42, cut: true },
        /* asleep on the bench */
        { t: T.sleep, name: 'sleep', eye: [0.45, 1.5, -0.6], at: [DARREN_SIT.x - 0.1, 0.85, DARREN_SIT.z], fp: 46, fd: 38, cut: true },
        { t: T.window, name: 'sleep2', eye: [0.5, 1.5, -0.65], at: [DARREN_SIT.x - 0.1, 0.85, DARREN_SIT.z], fp: 44, fd: 37 },
        /* at the window until the street begins to get light: across Lorong 25A, the parked cars and the field */
        { t: T.window, name: 'window', eye: [WINDOW_SEAT.x, 1.2, WINDOW_SEAT.z], at: [-3.0, 1.9, 20.0], fp: 54, fd: 44, cut: true },
        /* (R52: his eyes lift slowly from the street and turn to Aljunied station on his right across the field (the real one's
           long ribbed roof, 37 m off where he looks), where the morning's first train slides in along its platform and stops as
           he sits there: 22 degrees right and 15 up by the black, the station's foot and the people walking to it at the frame's
           foot) */
        { t: T.end, name: 'window2', eye: [WINDOW_SEAT.x + 0.04, 1.2, WINDOW_SEAT.z + 0.18], at: [-9.0, 6.4, 20.0], fp: 50, fd: 41 }
      ];
      return {
        begin(api, s) { F1.s = s; F1.film = 'endA'; F1.lit = ''; F1.api = api; noHands(); endBase(); if (WORLD.clock) WORLD.clock('11:20'); },
        frame(t) {
          xtraFilm('endA', t);
          noHands();
          const dawn = t >= T.window;
          f1Look(dawn ? 'FIRST' : 'CAFE');
          if (WORLD.clock) WORLD.clock(dawn ? '6:42' : t >= T.sleep ? '11:40' : '11:20');
          /* (build 13: the window table's chair, put up as the café closed, taken down again to sit by the glass at first light:
             changed on the cut to the window, never in view: v24.12) */
          if (WORLD.chairUp) WORLD.chairUp('windowChair', dawn ? 0 : 1);
          /* (build 13, R41; R52: the morning's trains running again: one slides into Aljunied station along its platform on the
             café's side as he sits at the window, its stop 7 s into the shot; the timetable's own train, laid by the film's clock) */
          { const tt = dawn ? 26 + (t - T.window - 7) : null; if (WORLD.trainFilm) { WORLD.trainFilm(tt); WORLD.trainsAt(tt); } }
          /* the amulet, then the parcel on the table, then the parcel up on the top shelf */
          if (t < T.wrap + 1.3) { WORLD.parcelAt('none'); WORLD.amuletAt('table'); } else WORLD.parcelAt(t < T.shelf ? 'table' : 'top');
          darrenSits(t, [[T.dr52ea1, SECS.dr52ea1], [T.dr52ea2, SECS.dr52ea2]], t >= T.sleep ? 1 : 0, T.sleep);   // (R74: asleep on the cut to him asleep)
          f1Track(t, keys);
          /* his phone: the message typed and sent, Pho's voice note under it */
          /* (R62, 7 Dec 2026: typed over 2.45 s, the keyboard's taps under it (y_endings.js u52ptype): the last letter lands on
             the last tap, sent at 2.6) */
          if (t >= T.msg - 0.3 && t < T.ph52ea1 + 2.2) {
            const n = Math.floor(MSG_A.length * c01((t - T.msg) / 2.45)), sent = t >= T.msg + 2.6, down = smo(c01((t - T.ph52ea1 - 1.2) / 0.9));
            phone2At(true, 0.02, -0.11 - 0.22 * (1 - smo(c01((t - T.msg + 0.3) / 0.6))) - 0.36 * down, -0.42, false, 0.2);
            phone2Screen('message', { name: 'Grandmaster Pho', text: MSG_A.slice(0, Math.max(1, n)), sub: t >= T.ph52ea1 - 0.5 ? '▶  Voice message  0:10' : sent ? '' : '', clock: '11:22' });
          } else phone2At(false);
          f1Levels();
        },
        end() { F1.film = ''; phone2Off(); WORLD.parcelAt('none'); }
      };
    }

    /* B · "Go back to the one who made it and settle it yourself." */
    function endB(T) {
      const keys = [
        { t: 0, name: 'table', eye: TABLE_EYE, at: [TABLE.x + 0.35, 0.92, TABLE.z], fp: 50, fd: 42, cut: true },
        /* Darren's phone on the table, on speaker */
        { t: T.dial, name: 'speaker', eye: [TABLE.x - 0.35, 1.08, TABLE.z + 0.12], at: [TABLE.x + 0.1, 0.76, TABLE.z - 0.12], fp: 36, fd: 30, cut: true },
        { t: T.pho, name: 'speaker2', eye: [TABLE.x - 0.33, 1.06, TABLE.z + 0.1], at: [TABLE.x + 0.1, 0.76, TABLE.z - 0.12], fp: 34, fd: 28 },
        /* his own phone: Pho */
        { t: T.pho, name: 'pho', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [50, 42], [-0.10, -0.15], [0.26, 0.26]), fp: 50, fd: 42, cut: true },
        { t: T.back, name: 'pho2', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [48, 39], [-0.09, -0.14], [0.26, 0.26]), fp: 48, fd: 39 },
        /* Darren calls the maker back */
        { t: T.back, name: 'darren', eye: [TABLE_EYE[0] + 0.1, 1.17, TABLE_EYE[2] + 0.05], at: DHEAD, fp: 50, fd: 36, cut: true },   // (R28's checks: fp 40 and 37 before, fd 33 and 31; HOLDHEAD)
        { t: T.after, name: 'darren2', eye: [TABLE_EYE[0] + 0.14, 1.17, TABLE_EYE[2] + 0.05], at: DHEAD, fp: 48, fd: 34 },
        /* the table: the phone dark, the amulet still on it */
        { t: T.after, name: 'after', eye: TABLE_EYE, at: [TABLE.x + 0.45, 0.99, TABLE.z], fp: 54, fd: 45, cut: true },
        { t: T.end, name: 'after2', eye: [TABLE_EYE[0] + 0.05, 1.17, TABLE_EYE[2]], at: [TABLE.x + 0.45, 0.99, TABLE.z], fp: 51, fd: 43 }
      ];
      const DP = () => phoneObj('darren');
      return {
        begin(api, s) { F1.s = s; F1.film = 'endB'; F1.lit = ''; F1.api = api; noHands(); endBase(); if (WORLD.clock) WORLD.clock('11:20');
          const g = DP().g; g.position.set(TABLE.x + 0.14, WORLD.SET.table + 0.0045, TABLE.z - 0.16); g.rotation.set(-Math.PI / 2, 0, 1.9 + Math.PI); g.visible = true; },
        frame(t) {
          xtraFilm('endB', t);
          noHands();
          f1Look('CAFE');
          darrenSits(t, [[T.dr52eb1, SECS.dr52eb1], [T.dial, 1.2]]);
          /* Darren's phone on the table: ringing out to the maker, then on the call, then again, then dark */
          const st = t < T.dial ? 'dark' : t < T.am52eb1 ? 'calling' : t < T.am52eb1 + SECS.am52eb1 + 0.3 ? 'live' : t < T.back ? 'dark' : t < T.am52eb2 + SECS.am52eb2 + 0.3 ? (t < T.dr52eb1 - 0.2 ? 'calling' : 'live') : 'dark';
          phone2Screen(st, { name: 'Master', initials: 'M', sub: st === 'live' ? 'On speaker' : 'Calling…', step: Math.floor(((t * 1.3) % 1) * 8), clock: '11:21' }, 'darren');
          f1Track(t, keys);
          /* his phone: Pho calling, answered */
          /* (R48's debug: it rose from inside the frame's foot and vanished 0.3 s before the cut; now it comes up from under
             the frame and is lowered out of it as the call ends, as a hand does) */
          if (t >= T.pho - 0.2 && t < T.back - 0.3) {
            phone2At(true, 0.02, -0.11 - 0.22 * (1 - smo(c01((t - T.pho + 0.2) / 0.5))) - 0.36 * smo(c01((t - T.back + 0.8) / 0.5)), -0.43, false, 0.2);
            phone2Screen(t < T.ph52eb1 - 0.3 ? 'incoming' : 'live', { name: 'Grandmaster Pho', sub: t < T.ph52eb1 - 0.3 ? 'Incoming call…' : 'On a call', step: Math.floor(((t * 1.3) % 1) * 8), clock: '11:22' });
          } else phone2At(false);
          f1Levels();
        },
        end() { F1.film = ''; phone2Off(); const D = PHONES.darren; if (D && D.g) D.g.visible = false; }
      };
    }

    /* C · "Just throw it away." */
    /* (R115) u52lidrat's own bursts (the strongest 20 ms frames' onsets in its file, in seconds from its cue at T.drop + 0.6):
       each lifts the shut lid a few degrees and lets it drop, as something pushing from inside would */
    const LIDRAT = [0.06, 0.28, 1.84, 2.26, 2.58];
    function lidRat(s) { let k = 0; for (const b of LIDRAT) { const u = s - b; if (u >= 0 && u < 0.16) k = Math.max(k, 0.05 * Math.sin(Math.PI * u / 0.16)); } return k; }
    /* (R115) the lane lamp catching from the cold gust on: in steps of a fourteenth of a second, a hash of the step deciding
       whether it is dipped (often in the first 2.6 s of the pressure, now and then after it) */
    const flickH = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    let cLane = 1;                                                                  // (the lane lamp's level the film last set)
    function laneFlick(t) { if (t < T52C.press - 0.1 || t >= T52C.fetch) return 1; const n = Math.floor((t - T52C.press + 0.1) * 14), w = t < T52C.press + 2.6 ? 0.45 : 0.12;
      return flickH(n) < w ? Math.round((0.2 + 0.35 * flickH(n + 97)) * 20) / 20 : 1; }
    let T52C = null;
    function endC(T) {
      T52C = T;
      const BIN = { x: 0.35, z: LANE.z1 - 0.5 }, DLANE = { x: 1.0, z: LANE.z1 - 1.05 };
      const LANEEYE = [-0.1, GY_LANE + 1.55, LANE.z1 - 2.7];
      const keys = [
        /* the back lane under its one lamp: Darren at the bin */
        { t: 0, name: 'lane', eye: LANEEYE, at: [0.82, GY_LANE + 1.1, BIN.z - 0.4], fp: 56, fd: 45, cut: true },
        { t: T.drop - 0.75, name: 'lane2', eye: [LANEEYE[0] + 0.05, LANEEYE[1], LANEEYE[2] + 0.2], at: [0.78, GY_LANE + 1.05, BIN.z - 0.35], fp: 52, fd: 42 },
        /* (build 4) the drop, close: into the open bin from above its front, the amulet falling in from over the frame and the
           lid coming down on it (R17: his hand out of the picture) */
        { t: T.drop - 0.75, name: 'drop', eye: [BIN.x - 0.55, GY_LANE + 2.05, BIN.z - 1.05], at: [BIN.x, GY_LANE + 1.0, BIN.z], fp: 46, fd: 38, cut: true },
        { t: T.press, name: 'drop2', eye: [BIN.x - 0.5, GY_LANE + 1.98, BIN.z - 0.97], at: [BIN.x, GY_LANE + 1.0, BIN.z], fp: 44, fd: 36 },
        /* the pressure: the lens trembling, closing in on him */
        { t: T.press, name: 'press', eye: [LANEEYE[0] + 0.15, LANEEYE[1], LANEEYE[2] + 0.45], at: [DLANE.x - 0.05, GY_LANE + 1.5, DLANE.z], fp: 42, fd: 35, cut: true },
        { t: T.dr52ec2 - 0.4, name: 'press2', eye: [LANEEYE[0] + 0.24, LANEEYE[1] - 0.015, LANEEYE[2] + 0.62], at: [DLANE.x - 0.05, GY_LANE + 1.51, DLANE.z], fp: 39, fd: 33 },
        /* (R115) Darren close as he is sick, three-quarters before him (his face toward the bin) */
        { t: T.dr52ec2 - 0.4, name: 'sick', eye: [DLANE.x - 1.25, GY_LANE + 1.62, DLANE.z + 0.13], at: [DLANE.x, GY_LANE + 1.58, DLANE.z], fp: 40, fd: 32, cut: true },
        { t: T.fetch, name: 'sick2', eye: [DLANE.x - 1.15, GY_LANE + 1.62, DLANE.z + 0.12], at: [DLANE.x, GY_LANE + 1.58, DLANE.z], fp: 38, fd: 31 },
        /* it comes back up out of the bin */
        { t: T.fetch, name: 'bin', eye: [BIN.x + 0.85, GY_LANE + 1.55, BIN.z - 0.35], at: [BIN.x, GY_LANE + 1.15, BIN.z], fp: 42, fd: 35, cut: true },
        { t: T.call, name: 'bin2', eye: [BIN.x + 0.8, GY_LANE + 1.55, BIN.z - 0.32], at: [BIN.x + 0.2, GY_LANE + 1.35, BIN.z - 0.1], fp: 44, fd: 36 },
        /* Pho on the phone, the lane behind it */
        { t: T.call, name: 'call', eye: [DLANE.x - 0.35, GY_LANE + 1.6, DLANE.z - 1.25], at: [DLANE.x, GY_LANE + 1.4, DLANE.z], fp: 50, fd: 42, cut: true },
        { t: T.shelf, name: 'call2', eye: [DLANE.x - 0.33, GY_LANE + 1.6, DLANE.z - 1.15], at: [DLANE.x, GY_LANE + 1.42, DLANE.z], fp: 47, fd: 39 },
        /* inside: on the top shelf, away from everything */
        { t: T.shelf, name: 'shelf', eye: [-1.35, 1.55, -3.95], at: [SHELF.x + 0.02, 1.83, -4.81], fp: 30, fd: 25, cut: true },
        { t: T.bench, name: 'shelf2', eye: [-1.4, 1.57, -4.02], at: [SHELF.x + 0.02, 1.83, -4.81], fp: 27, fd: 23 },
        /* (R115) Darren on the bench, awake and still shaking: from where the sleep's shot sees him, a little nearer (across the
           table from his chair was too near: his head cut, his talking hands big on the table) */
        { t: T.bench, name: 'bench', eye: [0.7, 1.42, -0.82], at: [DARREN_SIT.x - 0.05, 1.0, DARREN_SIT.z], fp: 44, fd: 36, cut: true },
        { t: T.sleep, name: 'bench2', eye: [0.78, 1.41, -0.86], at: [DARREN_SIT.x - 0.05, 1.0, DARREN_SIT.z], fp: 42, fd: 35 },
        /* Darren on the bench, asleep at last (cut in the dip to black: a later hour) */
        { t: T.sleep, name: 'sleep', eye: [0.45, 1.5, -0.6], at: [DARREN_SIT.x - 0.1, 0.85, DARREN_SIT.z], fp: 46, fd: 38, cut: true },
        { t: T.end, name: 'sleep2', eye: [0.5, 1.5, -0.66], at: [DARREN_SIT.x - 0.1, 0.85, DARREN_SIT.z], fp: 43, fd: 36 }
      ];
      return {
        begin(api, s) { F1.s = s; F1.film = 'endC'; F1.lit = ''; F1.api = api; noHands(); endBase(); WORLD.amuletAt('none'); if (WORLD.clock) WORLD.clock('11:25'); cLane = 1; WORLD.light('lane', null); },
        frame(t) {
          xtraFilm('endC', t);
          noHands();
          const lane = t < T.shelf;
          f1Look(lane ? 'LANE' : 'CAFE');
          if (WORLD.clock) WORLD.clock(t >= T.sleep ? '1:40' : '11:30');
          WORLD.amuletAt(lane ? 'none' : 'top');
          /* (R126, 10 Dec 2026: "there is a door that swings out that clips into darren. No need to have that swing": the back
             door they came out by stands shut from the first frame; its swing (R115) and the sound that went with it are gone) */
          if (WORLD.backDoor) WORLD.backDoor(0);
          /* (R115) the lane's one lamp catching as the cold comes (its painted light and pools dipped by WORLD.light, a pure
             function of the film's clock; set only when it changes, and given back) */
          { const k = lane ? laneFlick(t) : 1; if (k !== cLane) { WORLD.light('lane', k === 1 ? null : k); cLane = k; } }
          if (lane) { if (t < T.call) darrenStands(t, DLANE.x, DLANE.z, BIN.x, BIN.z); else darrenStands(t, DLANE.x, DLANE.z, DLANE.x - 0.3, DLANE.z - 2); }
          else {
            /* (R115) awake on the bench and still shaking, saying so (a tremor of millimetres on his whole body, never a bone
               bent: the hands' rule), then asleep from the dip to black on */
            darrenSits(t, [], t >= T.sleep ? 1 : 0, T.sleep);                    // (his rest as he says it, weak: no talking take's hands; v35.0: asleep ON the cut: two pictures before it his hands were thrown 30 cm in front of the lens)
            const P = cast.darren;
            if (P && P.ready && t >= T.bench - 0.3 && t < T.sleep) { P.group.position.x += 0.0028 * Math.sin(t * 43.0); P.group.position.z += 0.0022 * Math.sin(t * 37.0 + 1.3); }
          }
          /* the pressure: the picture pressed in from the edges, the lens trembling with it */
          const pr = f1Env(t, T.press, T.fetch + 0.8, 0.8, 1.2);
          if (kit && kit.press) kit.press(0.55 * pr, { cine: true });
          f1Track(t, keys);
          if (pr > 0.001) { yaw.position.x += 0.004 * pr * Math.sin(t * 37.0); yaw.position.y += 0.003 * pr * Math.sin(t * 29.0 + 1.0); }
          /* the amulet: dropped into the bin and coming back up out of it (it floats: R17). Build 4: the bin's lid (its own
             mesh on a hinge, b_world's binLidSplit) stands open in the lane; in the close shot into the bin the amulet falls in from
             above the frame, the lid comes down on it (u52bin at T.drop + 0.35, as the sound was written), and at the cut to the
             bin again (T.fetch) the lid is open and it rises out through the open top. It went through the shut lid before */
          const lidU = c01((t - T.drop - 0.05) / 0.3);                     // (the lid falling shut: faster as it goes)
          /* (R115) shut, it knocks by itself on u52lidrat's own bursts (LIDRAT); at the fetch it is flipped open again on
             u52binopen's knock (its sound at T.fetch + 0.1, the knock 0.3 s in) */
          if (WORLD.binLid) WORLD.binLid(!lane ? 0 : t < T.drop + 0.05 ? 1 : t < T.fetch + 0.1 ? (1 - lidU * lidU) + lidRat(t - T.drop - 0.6) : smo(c01((t - T.fetch - 0.1) / 0.3)));
          const a = things.amulet;
          if (a && lane) {
            /* (R48's debug: after the drop it was taken away, and came back 0.4 s into the fetch's shot in the air over the bin;
               now it lies where it fell, in the bin, and rises out of it from there) */
            if (t >= T.drop - 0.55 && t < T.fetch + 0.3) { const u = c01((t - T.drop + 0.55) / 0.5); a.visible = true; a.position.set(BIN.x + 0.03, GY_LANE + 1.75 - 1.4 * u * u, BIN.z - 0.02); a.rotation.set(0.5 * u, 1.2, 0.3 * u); }
            else if (t >= T.fetch + 0.3 && t < T.call) { const u = smo(c01((t - T.fetch - 2.0) / 1.4)); a.visible = true; a.position.set(BIN.x + 0.03 + 0.37 * u, GY_LANE + 0.35 + 1.07 * u, BIN.z - 0.02 - 0.18 * u); a.rotation.set(0.5 * (1 - u), 1.2 + 0.4 * u, 0.3 * (1 - u)); }
            else a.visible = false;
          }
          /* (R115) on the top board: set down there, its click as it comes to rest (u52case at T.shelf + 1.26, the click 0.34 s in) */
          if (a && !lane) { const u = smo(c01((t - T.shelf - 0.6) / 1.0)); a.position.y += 0.12 * (1 - u); }
          /* his phone to Pho: (R115) a VIDEO call as the night's call was, ringing out to Thailand, then Pho live in his room as
             his own phone sees him (phvDraw), the lane behind it; lowered as he answers */
          if (t >= T.call - 0.2 && t < T.shelf - 0.2) { phone2At(true, 0.02, -0.115 - 0.22 * (1 - smo(c01((t - T.call + 0.2) / 0.5))) - 0.36 * smo(c01((t - T.shelf + 0.7) / 0.5)), -0.45, false, 0.18);
            if (t < T.call + 1.4) phone2Screen('calling', { name: 'Grandmaster Pho', initials: 'GP', sub: 'Video calling…', step: Math.floor(((t * 1.3) % 1) * 8), clock: '11:31' });
            else phone2Screen('video', { name: 'Grandmaster Pho', clock: callClock(t - T.call - 1.4) }); }
          else phone2At(false);
          if (t < T.shelf) f2Speak(cast.pho, t, PHO_REST, [[T.ph52ec1, SECS.ph52ec1, 'Sitting_Answering_Questions', 0.6]]);
          f1Levels();
        },
        end() { F1.film = ''; phone2Off(); if (kit && kit.press) kit.press(0); if (WORLD.binLid) WORLD.binLid(0); if (WORLD.backDoor) WORLD.backDoor(0); WORLD.light('lane', null); cLane = 1; }
      };
    }

    /* (R116, 9 Dec 2026: "Option d , when player runs back to the shop, it should have a more natural camera shake and bob that looks
       like running"): HIS HEAD AS A RUNNER'S, in time with the running feet heard. RUN_STEPS are u52run's own footfalls, read off
       its file (the strongest strikes of its 20 ms envelope, every 0.30 to 0.32 s: a sprint's 3.2 steps a second), in seconds
       from the sound's start, which is the run shot's (cued at T.run). At each footfall the head drops to its lowest just after it
       (the knee taking the weight), with a jolt as the foot lands; the push-off lifts it to its highest in the flight between;
       it sways toward the foot it stands on, a step to the left and a step to the right, rolling with the sway; a small nod at
       each landing; the hands' small unsteadiness on top. Laid on the shot's own track as offsets in the lens's own frame, eased
       in over its first quarter second and out before the cut: a smooth function of the film's clock (v6.4), and nothing kept
       between frames (f1Track writes the lens whole every frame). Then at the glass, out of breath: the chest heaving, slower,
       dying away */
    const RUN_STEPS = [0.045, 0.339, 0.659, 0.978, 1.292, 1.581, 1.901, 2.200, 2.509, 2.819, 3.123, 3.432, 3.737, 4.026];
    const _rbF = new THREE.Vector3(), _rbR = new THREE.Vector3();
    function runHead(s, dur) {
      const S = RUN_STEPS; let i = 0; while (i < S.length - 1 && s >= S[i + 1]) i++;
      const pre = s < S[0], a = pre ? S[0] - 0.31 : S[i], b = pre ? S[0] : (i < S.length - 1 ? S[i + 1] : S[i] + 0.31);
      const u = c01((s - a) / Math.max(0.05, b - a)), side = ((pre ? i + 1 : i) & 1) ? 1 : -1, since = s - a;
      const env = smo(c01(s / 0.25)) * (1 - smo(c01((s - dur + 0.12) / 0.12)));
      const up = -0.030 * Math.cos(2 * Math.PI * (u - 0.12)) - 0.012 * Math.exp(-since / 0.035) * (1 - Math.exp(-since / 0.008));
      const lat = 0.022 * side * Math.sin(Math.PI * u), fwd = 0.010 * Math.sin(2 * Math.PI * (u - 0.2));
      const roll = 0.021 * side * Math.sin(Math.PI * u + 0.3), nod = -0.013 * Math.exp(-since / 0.06) + 0.004 * Math.cos(2 * Math.PI * (u - 0.12));
      const sway = 0.007 * side * Math.sin(Math.PI * u), shake = 0.0022 * Math.sin(s * 45.9) + 0.0016 * Math.sin(s * 69.7 + 1.3);
      const yw = yaw.rotation.y;
      _rbF.set(-Math.sin(yw), 0, -Math.cos(yw)); _rbR.set(Math.cos(yw), 0, -Math.sin(yw));
      yaw.position.addScaledVector(_rbR, lat * env).addScaledVector(_rbF, fwd * env); yaw.position.y += up * env;
      yaw.rotation.y += (sway + 0.6 * shake) * env; pitch.rotation.x += (nod + shake) * env; camera.rotation.z += roll * env;
    }
    function breathHead(s) {
      const env = smo(c01(s / 0.2)) * Math.exp(-s / 3.0), w = 2 * Math.PI * s / 1.05;
      yaw.position.y += -0.012 * Math.cos(w) * env; pitch.rotation.x += 0.008 * Math.sin(w) * env;
    }

    /* D · "Leave it to me. I'll challenge it myself, right now." (R75, 7 Dec 2026: "option 4 should not be to keep it, but to
       challenge the amulet directly yourself as the player, thats why it caused darren to faint after player leaves the
       shop": it opens on his challenge to the amulet on the table, and the rest is what that brought on Darren) */
    function endD(T) {
      /* (R52: the real stop, 81011 on Sims Avenue round the corner, 51 m east of the junction with Lorong 25A: he waits on its
         pavement past the shelter's west end, clear of its posts, looking back along Sims Avenue to the junction, where a bus would
         come from and where he will run back round the corner) */
      const tB = simsAlong(BUS.x, BUS.z), STP = simsAt(tB - 3.4, SIMS.half + 1.3), JN = simsAt(-4, 1.5);
      const STOP = [STP[0], GY_KERB + 1.62, STP[1]];
      const DFLOOR = { x: -1.35, z: -3.45 };
      let dLit = false;                                                              // (R75: the counter's lamp is the film's while it catches)
      const keys = [
        /* (R75) HIS CHALLENGE: the amulet on the table between them, close, from his chair, as he says it ("Whatever you are,
           leave him alone."); the push, closer in, the picture pressing in from its edges and the lamp over the counter
           catching; the snap, and the café still again over it a moment before Darren speaks */
        { t: 0, name: 'chal', eye: [TABLE.x - 0.32, 1.05, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 36, fd: 30, cut: true },
        { t: T.push, name: 'chal2', eye: [TABLE.x - 0.31, 1.04, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 33, fd: 27.5 },
        { t: T.hit, name: 'chal3', eye: [TABLE.x - 0.3, 1.03, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 29, fd: 24 },
        { t: T.hit + 0.8, name: 'chal4', eye: [TABLE.x - 0.3, 1.03, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 28.5, fd: 23.6 },
        /* "Eh... is it gone? Feels lighter already.": Darren at the table */
        { t: T.hit + 0.8, name: 'table', eye: [TABLE_EYE[0] + 0.1, 1.17, TABLE_EYE[2] + 0.05], at: DHEAD, fp: 48, fd: 36, cut: true },   // (R28's checks: fp 40 and fd 33 before; HOLDHEAD)
        /* kept by the till: back on its shelf */
        { t: T.hang, name: 'shelf', eye: [-1.2, 1.45, -3.5], at: [SHELF.x + 0.02, 1.45, -4.6], fp: 36, fd: 30, cut: true },
        { t: T.leave, name: 'shelf2', eye: [-1.25, 1.46, -3.58], at: [SHELF.x + 0.02, 1.45, -4.6], fp: 33, fd: 28 },
        /* out of the door onto the empty street: down Lorong 25A's five-foot way toward Sims Avenue (R52: the lens in the way's middle,
           clear of its piers, which stand at its kerb side from z 4.56) */
        { t: T.leave, name: 'out', eye: [2.2, GY_WAY + 1.58, 3.85], at: [40.0, 1.6, 4.1], fp: 60, fd: 50, cut: true },
        { t: T.stop, name: 'out2', eye: [4.2, GY_WAY + 1.6, 3.85], at: [42.0, 1.6, 4.1], fp: 58, fd: 48 },
        /* the bus stop round the corner on Sims Avenue, the cold */
        { t: T.stop, name: 'stop', eye: STOP, at: [JN[0], 1.4, JN[1]], fp: 56, fd: 46, cut: true },
        { t: T.ring, name: 'stop2', eye: [STOP[0] + 0.06, STOP[1] - 0.02, STOP[2] + 0.08], at: [JN[0], 1.4, JN[1]], fp: 50, fd: 42 },
        { t: T.run, name: 'stop3', eye: [STOP[0] + 0.07, STOP[1] - 0.02, STOP[2] + 0.1], at: [JN[0], 1.4, JN[1]], fp: 49, fd: 41 },
        /* running back round the corner and up Lorong 25A's five-foot way, the station's long lit roof at the street's end */
        { t: T.run, name: 'run', eye: [32.0, GY_WAY + 1.6, 3.9], at: [-12, 2.4, 4.1], fp: 60, fd: 50, cut: true, ease: 'lin' },
        { t: T.glass, name: 'run2', eye: [6.0, GY_WAY + 1.6, 3.9], at: [-12, 2.4, 4.1], fp: 60, fd: 50, ease: 'lin' },
        /* through the glass: Darren on the floor by the till */
        { t: T.glass, name: 'glass', eye: [-1.15, GY_WAY + 1.6, 4.3], at: [DFLOOR.x - 0.1, 0.35, DFLOOR.z], fp: 40, fd: 33, cut: true },
        { t: T.inside, name: 'glass2', eye: [-1.17, GY_WAY + 1.58, 4.0], at: [DFLOOR.x - 0.1, 0.3, DFLOOR.z], fp: 36, fd: 30 },
        /* inside, at his side: his phone held to him, Pho's murmur */
        { t: T.inside, name: 'inside', eye: [DFLOOR.x - 0.1, 1.0, DFLOOR.z + 0.62], at: [DFLOOR.x - 0.5, 0.16, DFLOOR.z - 0.02], fp: 48, fd: 40, cut: true },
        { t: T.zv52ed1, name: 'inside2', eye: [DFLOOR.x - 0.14, 0.95, DFLOOR.z + 0.55], at: [DFLOOR.x - 0.52, 0.16, DFLOOR.z - 0.02], fp: 44, fd: 37 },
        { t: T.end, name: 'inside3', eye: [DFLOOR.x - 0.16, 0.93, DFLOOR.z + 0.52], at: [DFLOOR.x - 0.52, 0.16, DFLOOR.z - 0.02], fp: 42, fd: 35 }
      ];
      return {
        begin(api, s) { F1.s = s; F1.film = 'endD'; F1.lit = ''; F1.api = api; noHands(); endBase(); if (WORLD.clock) WORLD.clock('11:20'); dLit = true; },
        frame(t) {
          xtraFilm('endD', t);
          noHands();
          const out = t >= T.leave && t < T.glass;
          f1Look(out || t >= T.glass && t < T.inside ? 'STREET' : 'CAFE');
          WORLD.amuletAt(t < T.hang ? 'table' : 'shelf');
          /* (R75) THE PUSH, a function of the film's clock: the picture pressed in from its edges as he pushes (to 0.55 over
             the push, let go in 0.4 s at the snap), and the lamp over the counter catching for two seconds of it (the play's
             own flicker, its pools dipped by WORLD.light, given back after) */
          { const pr = smo(c01((t - T.push) / 3.2)) * (1 - smo(c01((t - T.hit) / 0.4)));
            if (kit && kit.press) kit.press(0.55 * pr, { cine: true });
            const ft = t - T.push - 0.9, on = ft >= 0 && ft < 2.0;
            if (on) { const k = 0.25 + 0.75 * (Math.sin(ft * 37) > 0.2 ? 1 : 0.15) * (0.6 + 0.4 * Math.sin(ft * 11.3)); WORLD.light('counter', Math.max(0.12, Math.min(1, k))); dLit = true; }
            else if (dLit) { WORLD.light('counter', null); dLit = false; } }
          if (WORLD.frontDoor) WORLD.frontDoor(f1Env(t, T.leave - 0.3, T.leave + 1.2, 0.3, 0.5) + f1Env(t, T.inside - 0.4, T.inside + 1.0, 0.3, 0.5));
          if (t < T.hang) darrenSits(t, [[T.dr52ed1, SECS.dr52ed1]]);
          else if (t < T.glass) { const P = cast.darren; if (P) f1Show(P, false); }
          else { darrenLies(t, DFLOOR.x, DFLOOR.z, Math.PI / 2, t < T.free + 0.45); faceTaken(1 - smo(c01((t - T.free - 0.25) / 0.35)), lidsShut(t, T.free + 0.25, T.free + 0.75, 0.45, 0.9)); }   // (R58: his eyes his own at T.free, with no whisper now; v34.0: behind his shut lids, as in the call)
          /* the cold at the stop */
          const cold = f1Env(t, T.cold, T.run, 0.8, 0.4);
          if (kit && kit.chill) kit.chill(0.6 * cold, { cine: true });
          f1Track(t, keys);
          /* (R116) the run back: his head as a runner's; at the glass, out of breath */
          if (t >= T.run && t < T.glass) runHead(t - T.run, T.glass - T.run);
          else if (t >= T.glass && t < T.inside) breathHead(t - T.glass);
          /* (R116) Grandmaster Pho in his room, alive on the video call (his own phone's camera draws him there: phvDraw) */
          if (t >= T.inside) f2Speak(cast.pho, t, PHO_REST, [[T.ph52ed1, SECS.ph52ed1, 'Sitting_Answering_Questions', 0.6], [T.ph52ed2, SECS.ph52ed2, 'Sitting_Answering_Questions', 0.6]]);
          /* his phone: Darren calling at the stop; held to Darren on the floor while Pho murmurs */
          /* (R48's debug: the phone came up from 7 cm inside the frame's foot, and went 0.2 s before the cut to the run, then came
             and went at his side in the middle of a shot: each now rises in from under the frame and goes on the cut or down out
             of it, as a hand brings a phone up and lowers it: v24.12) */
          if (t >= T.ring - 0.2 && t < T.run) { phone2At(true, 0.02, -0.11 - 0.2 * (1 - smo(c01((t - T.ring + 0.2) / 0.5))), -0.43, false, 0.2);
            /* (R117: and once the line drops, the call's end on its screen) */
            phone2Screen(t < T.dr52ed2 - 0.3 ? 'incoming' : 'live', { name: 'Darren', initials: 'D', sub: t < T.dr52ed2 - 0.3 ? 'Incoming call…' : t < T.drop ? 'On a call' : 'Call ended', step: Math.floor(((t * 1.3) % 1) * 8), clock: '11:41' }); }
          /* (R116, 9 Dec 2026: "when the phone call to pho shows up, the screen is black, it should have something on the screen": it
             was held out to Darren, its back to the lens. Now a VIDEO call, the phone up before him, its screen to him: ringing out
             to Thailand, then Pho live in his room as his own phone sees him, Darren on the floor beyond it) */
          else if (t >= T.inside + 0.3 && t < T.zv52ed1) { const up = smo(c01((t - T.inside - 0.3) / 0.5)) * (1 - smo(c01((t - T.zv52ed1 + 0.6) / 0.6)));
            phone2At(true, 0.02, -0.115 - 0.22 * (1 - up), -0.45, false, 0.18);
            if (t < T.murmur) phone2Screen('calling', { name: 'Grandmaster Pho', initials: 'GP', sub: 'Video calling…', step: Math.floor(((t * 1.3) % 1) * 8), clock: '11:46' });
            else phone2Screen('video', { name: 'Grandmaster Pho', clock: callClock(t - T.murmur) }); }
          else phone2At(false);
          f1Levels();
        },
        end() { F1.film = ''; phone2Off(); if (kit && kit.chill) kit.chill(0); if (kit && kit.press) kit.press(0); WORLD.light('counter', null); dLit = false; if (WORLD.frontDoor) WORLD.frontDoor(0); }
      };
    }
    const END_PICS = { A: endA, B: endB, C: endC, D: endD };
    function picEnd(k, T) { return END_PICS[k](T); }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, turn: picTurn, call: picCall, teach: picTeach },
      end: picEnd,
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels, head: f1Head, show: f1Show, bone: f1Bone, run: f1Run, env: f1Env, tilt: f1Tilt, floatAt: FLOAT52 },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit }),
      /* (the films' probe handle: tools/probes/e5c2films.mjs reads every person and the shot) */
      people: () => people, shot: () => F1.shot
    };
    /* ================================================================ DARREN'S FACE (masters/v30.0/parts/c_zface.js; begun 24 Dec 2026, R170 of episode 5 chapter 5: "How do you ensure this can be applied across the entire game across all chapters and episodes?"; taken up again 28 Dec 2026, R291: "Faces that animate across
       all characters like how it was done in ep 5 chp 5"). HIS FACE IS TWO PEOPLE (docs/V35.0-E5C2.md, 2). HIMSELF: a big easy face that hides things, that looks down before it says what hurts and asks to be believed. THE OTHER, while the Phi has him: the brow quite still, the lids half down and level, the eyes gone up; his mouth on every phrase
       of it a breath behind its words, and on the murmur that never stops (u52pee); it never sneers and it never smiles. And between them one breath where nobody is there: his lids come down on the one and open on the other, and the changes of his eyes' sheet (his whites: darrenEyes) are made behind them, never in view.
       Whose face moves at a moment, which body stands under it, his hair without shine, his head going part of the way to what he looks at: the engine's (src/faces/folk.mjs). What he feels on each line, and what his eyes go to: his lines' notes (masters/v34.0/faces/notes/e5c2.txt). What is said here is this chapter's own.
       A body whose file with a moving face is not in the build is drawn as it always was, and nothing here is asked of it */
    const FACED52 = [...(/hf$/.test(FULL52) ? ['darren'] : []), ...(have('phohf') ? ['pho'] : [])], MOODP52 = { close: ['tired', 0.4], taken: ['taken', 0.5], after: ['tired', 0.7] }, GLINT52 = { CAFE: 0.24, STREET: 0.24, LANE: 0.2 };
    /* where the things his notes name stand (none named: his friend, who is the lens) */
    const _pcV = new THREE.Vector3(), whereIs = (o, dy = 0) => { if (!o) return null; o.getWorldPosition(_pcV); return [_pcV.x, _pcV.y + dy, _pcV.z]; };
    const PLACE52 = {
      'his cup': () => whereIs(things.cupDarren, 0.05), 'the cups': () => [SPOT.coffee.x, SPOT.coffee.y, SPOT.coffee.z], 'the glass': () => whereIs(things.glassT, 0.05), 'the amulet': () => whereIs(things.amulet, 0.02),
      'the table': () => [TABLE.x + 0.12, TABLE.top, TABLE.z - 0.1], 'the counter': () => [-1.2, COUNTER.top, -4.6], 'the café': () => [-0.6, 1.1, -3.0], 'the shelf': () => [SHELF.x + 0.05, 1.83, -4.8],
      'the phone': () => [TABLE.x + 0.1, 0.77, TABLE.z - 0.12], 'the bin': () => whereIs(things.binLid, 0) || [0.35, 0.9, LANE.z1 - 0.5], 'the ground': () => { const g = cast.darren.group.position; return [g.x - 0.2, g.y, g.z - 0.5]; },
      'his hands': () => { const P = cast.darren, b = P.bone && (P.bone.LeftHand || P.bone.RightHand); return whereIs(b, 0.02); }, 'the ceiling': () => { const g = cast.darren.group.position; return [g.x + 0.2, 3.1, g.z + 0.5]; }
    };
    const FACES52 = ctx.faces && ctx.faces.folk && FACED52.length ? ctx.faces.folk(THREE, {
      names: FACED52, person: (n) => cast[n], code: { darren: 'dr', pho: 'ph' }, num: '52', beside: { pho: /\(face and hands\)$/ }, unlit: { pho: phoLook }, load: have('p52faces') ? 'p52faces' : null, lines: LINES, secs: SECS, thinks: /^zv52(o1|o2|o6|k1|k2|k7|k8|c1|c2|ea2|eb2|ec1|ed1|A|B|C|D)$/,
      /* (his second line at the end of D comes down a telephone: nobody's lips there) */
      who: { darren: { re: /^(dr52(?!ed2)|u52(phi|grn|grl|moan|retch))/, murmur: 'u52pee' } },
      films: [FILMSAPI.films, ['open', 'turn', 'call', 'teach'], FILMSAPI], times: { open: () => OP52, turn: () => TN52, call: () => CL52, teach: () => TC52 }, on: () => !!F1.film, track: () => [F1.seg, F1.segT],
      cuts: (n) => { const L = LIFE52[n === 'open' ? 'intro' : /^[A-D]$/.test(n) ? 'end' + n : n]; return L && L.shots ? L.shots.filter(q => !q.only || (q.only === 'phone') === isNarrow()).map(q => q.t) : null; },
      camera, lookSave: (P) => lookSave(P), levels: () => f1Levels(), wait: (d) => { parsePend += d; }, made: (t) => madeTex.push(t), held: (g) => owned.push(g), startle: { darren: 0.9 }, place: (what) => { const f = PLACE52[what]; return f ? f() : null; }, nod: { pho: 0 }, gaze: (who) => (who === 'pho' ? 0 : 0.85), glint: () => GLINT52[F1.film ? F1.lit : 'CAFE'] || 0.24, glintWide: true, teeth: 0.72,
      self: { darren: { seed: 13, lead: 'right', shows: 0.85, hold: 0.4, smile: 0.7, blink: 3.9, apart: 1.8, bed: 0.3, low: 0.4, side: 0.75, lift: 0.7, head: 0.6, rest: { eyeWideLeft: 0.38, eyeWideRight: 0.38 } },
        /* GRANDMASTER PHO: still, awake, kind; his brows hardly go (28 Dec 2026, R307: his own model as he sent it, a face that moves laid over it: masters/v35.0/people/pho.sh) */
        pho: { seed: 3, lead: 'left', shows: 0.6, hold: 0.5, smile: 0.35, frown: 0.25, knit: 0.2, lift: 0.4, blink: 5.6, apart: 2.3, bed: 0.15, low: 0.25, side: 0.7, head: 0.4 } }, hair: { own: { darren: 0.0200 }, ball: { darren: 0.19 } }, jaw: { darren: [0.010, 0.6] },
      /* the seconds in which nobody blinks: as it takes him, and as he comes back to himself, his lids are the scene's own */
      awake: { turn: { darren: [['turn', 0.4, 3.6]] } },
      says: { turn: [['turn', 0.2, 'u52grn1'], ['phi', 0, 'u52phi1']], call: [['phiA', 0, 'u52phi1'], ['phiB', 0, 'u52phi2'], ['phiC', 0, 'u52phi6']], C: [['press', 0.25, 'u52retch', 'dr52ec2']] },
      moods: { open: { darren: [['tired', 0.35]] }, turn: { darren: [['tired', 0.3], ['dr52o3', 1.2, 'uneasy', 0.4], ['turn', 0.2, 'taken', 0.6]] }, call: { darren: [['taken', 0.6], ['phoC', 0, 'taken', 0.3, 2.5], ['lift', 0.6, 'tired', 0.7, 1.4]] }, teach: { darren: [['tired', 0.6]] },
        A: { darren: [['ashamed', 0.25], ['dr52ea2', 1.6, 'tired', 0.5]] }, B: { darren: [['polite', 0.4], ['am52eb2', 0.5, 'relieved', 0.45]] }, C: { darren: [['uneasy', 0.5], ['press', 0.5, 'sick', 0.6], ['bench', -0.2, 'tired', 0.75]] }, D: { darren: [['uneasy', 0.45], ['glass', -1, 'taken', 0.6], ['free', 0.6, 'tired', 0.7, 1.4]] },
        play: () => MOODP52[phase === 'close' ? 'close' : phase === 'safe' || phase === 'tug' ? 'taken' : 'after'] }
    }) : null;
    /* (by this name the standing motion check reads every face of a chapter, tools/filmcheck/page.js `facesAt`) */
    const faceOf = FACES52 ? FACES52.of : () => null, faceSay = (name) => { if (FACES52) FACES52.say(name); };
    /* THE PHI HAS HIM: `k` how far it has him (his eyes going up), `shut` his lids closed over the change of his eyes. Said every frame by whatever poses him. His whites' sheet has his eyes painted rolled up, the lower edge of each iris a thin dark crescent under the lid (Chad, R19 of docs/V30.0-E5C2-PLAN.md: rolled up, never painted blank): the
       lids hang over it now, so while that sheet is on him his eyes stand lower by as much, and the crescent is seen under the lid's own edge */
    const ROLL52 = [-0.9, 0.75];
    function faceTaken(k, shut = 0) { const P = cast.darren; if (P) { P.faceTaken = k; P.faceShut = shut; P.faceRoll = EYES.want ? ROLL52 : null; } }
    /* closed from a to b of a clock, coming down over `d` before and up over `u` after */
    const lidsShut = (t, a, b, d = 0.14, u = 0.4) => t < a ? smo(c01((t - a + d) / d)) : t < b ? 1 : 1 - smo(c01((t - b) / u));
    /* in play it has him from the turn until Grandmaster Pho has sent it off, every change of it in a black: eased only so that nothing can be seen to jump */
    const FTK = { k: 0 };
    function faceTick(wdt, st) { if (!FACES52) return;
      if (st !== 'cine') { const w = Math.min(0.1, wdt || 0), on = EYES.want ? 1 : 0; FTK.k += (on - FTK.k) * (1 - Math.exp(-w / 0.25)); if (Math.abs(FTK.k - on) < 0.004) FTK.k = on; faceTaken(FTK.k); }
      FACES52.play(wdt, st); }
    /* ================================================================ THE FRAME, AND THE STAGE HANDED TO THE ENGINE
       (masters/v30.0/parts/d_play.js: PLAY's from M6; begun by WORDS as the skeleton's) */
    const wallClock = { t: 0 };
    let lastWall0 = 0, lastWall = 0, pausedAt = 0;

    /* the decision's anchor (the engine's pile): the one table still down, where Darren sets the amulet. The decision is
       opened by the confession's end (c_play.js confessed), never by walking up to it; the pile is live only while the
       question stands, so a decision stepped back from is opened again there */
    const INTERACT_R = 2.6;
    const PILE_POS = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const _ndc = new THREE.Vector3();
    const pileLive = () => decOpen && phase === 'ask';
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
    var BX52 = null;   // (each solid's box in the list the engine reads: var, so b_world.js's chairUp may ask before this part has run)
    function blockers() {
      const out = []; BX52 = new Map();
      for (const s of solids) { s.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(s); bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); BX52.set(s, bb); }
      return out;
    }
    /* (build 13) A SOLID TAKEN OFF THE FLOOR OR PUT BACK after the build (a chair put up on its table): its box in the engine's
       list changed in place (the engine reads the list itself, never a copy: main.js BLOCKERS); `gone` empties it (no point is
       in an empty box, and the engine passes empty ones by) */
    function reblock(s, gone) { const bb = BX52 && BX52.get(s); if (!bb) return;
      if (gone) { bb.makeEmpty(); return; }
      s.updateWorldMatrix(true, false); bb.setFromObject(s); bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); }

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

    worldPhase('safe', false);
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
      arrivals: ARRIVALS, keepIn: KEEP, grounds: GROUNDS, groundAt: flatGround,
      get phase() { return phase; },
      setPhase, applyPhase,
      warmPhase: (p) => warm(String(p || 'close').split(':')[0]),      // (under Continue's card: seam 118)
      presets: PRESETS,
      /* (Spirit Vision opened or shut by the player: c_play.js onVision) */
      onVision,
      plan: { CAFE_IN, COUNTER, BENCH, TABLE, STREET, LANE, BUS, THAIRM, STATION, SPOT, FILMPLACE, WORLD },
      /* (the body probes' handle: feetscan, jointscan, clipscan, headturn read the cast and every person by it) */
      dbg: { cast, people, clocks: {}, fn: { rest, take, pose, hold, put, gaze, lieTake },
             /* (a probe holds the question back while it photographs the thread: thread.hold; nothing in play sets it) */
             thread,
             /* (build 13: the trains' clock in play, which a probe sets to photograph a train where it wants one) */
             mrt: mrt52 },
      info: () => ({ phase, mark: mark(), t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], until: +speak.until.toFixed(2),
                     pending: speak.pending ? speak.pending.name : null, applied: booted, busy: play.busy, decOpen, story: storySnap(), world: WORLD.state() }),
      sayLine, queueLine, queueFn, queueGap, dayClock, after,
      /* (a probe's handle on the script as the chapter holds it) */
      script: { SECS, LINES, SAID, VOICED },
      films: FILMSAPI,
      /* (v35.0, the hundred-and-eleventh seam, z_tail.js LIFE52) whom or what the films' focus goes to by name: one of the cast; his phone as it is held up; the cup, the amulet and Darren's phone on the table; the bin in the lane */
      filmHead: (n) => (cast[n] ? cast[n].group : n === 'phone' ? (phone2().visible ? phone2() : null) : n === 'cup' ? FILMPLACE.cups.at : n === 'amulet' ? [TABLE.x + 0.06, 0.78, TABLE.z + 0.04] : n === 'speaker' ? [TABLE.x + 0.1, 0.77, TABLE.z - 0.12] : n === 'bin' ? [0.35, GY_LANE + 1.1, LANE.z1 - 0.5] : null),
      /* (R63, R64: the bed a film hands its music to, and how far in: c_play.js HAND52, set by the films' tracks) */
      hand: HAND52,
      filmCut: (n, how) => { if (FACES52) FACES52.cut(n, how); if (how !== 'draw') return; lodTick(); peopleLevels(); if (FACES52) FACES52.mid(); },      // (a picture laid over a film, taken by another lens: whose face moves and who stands there whole is chosen anew by it)
      hotspots: worldHotspots(hotspots),
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }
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
    /* (R115, 9 Dec 2026: "option to throw it away, throwing should have a sound, and when darren feels sick after throwing it, he
       should have a voiceline or sound too, etc, that whole cutscene is lacking sounds and voices and effects"): out through
       the back door into the lane; Darren at the bin, his line as he throws it in (dr52ec1); the case clattering in, the lid
       slammed on it and rattling by itself; the cold gust down the lane and its lamp flickering; Darren retching, sick
       (dr52ec2), and him to Darren (zv52ec2); the lid flipped open again and the bags dug through (zv52ec3); the VIDEO call to
       Pho ringing out, Pho live on the phone, and his answer (zv52ec4); in through the back door, the case set on the top
       shelf with a click; Darren on the bench, still shaking (dr52ec3), and him beside him (zv52ec5); the dip of a late hour;
       asleep at last, and his thought. No spirit's voice (R58): the lid, the gust, the lamp and Darren's body carry it */
    C: (() => { const T = tl(0.6, [['@lane'], [1.7], ['dr52ec1', 0.3], ['@drop'], [1.2], ['@press'], [2.4], ['dr52ec2', 0.2], ['zv52ec2', 0.4], ['@fetch'], [0.3],
                                   ['zv52ec3', 1.0], ['@call'], [1.6], ['ph52ec1', 0.3], ['zv52ec4', 0.5], ['@shelf'], [2.2], ['@bench'], [0.5], ['dr52ec3', 0.4],
                                   ['zv52ec5', 0.9], ['@sleep'], [1.6], ['zv52ec1', 1.8], ['@black']]); T.end = T.black + 1.6; return T; })(),
    /* D: kept by the till; the empty street; the bus stop and the cold; Darren's call; running back; through the glass; Pho's
       murmur through the phone until it lets go; his thought */
    /* (build 13, R44 to R46: back inside, IT speaks through Darren on the floor by the till, and Pho WHISPERS BACK IN ITS
       LANGUAGE through the phone, twice, until it lets go: the hum is gone; every phrase's words where captions go)
       (R58, 7 Dec 2026: no spirit's voice after Pho is done: Pho on the phone held to him, quiet, until his eyes are his own
       at @free; the exchange in its language is the call's alone) */
    /* (R75: it opens on his challenge: his words to it, the push (the café pressing in, the lamp catching, the glass
       trembling), the snap and the stillness; then Darren, not sure it is gone, and the rest as it was) */
    /* (R117, 9 Dec 2026: "darren's call should end abruptly with the call busy sound or something for more dramatic effect": his
       line cut 2.9 s in, in the middle of the word his voice turns on (@drop), and two seconds of the dead line at Zavier's ear
       before he runs, his "Darren? Darren!" into it (zv52ed2). R116, the same day: "when the phone call to pho shows up, the screen is black": the call to Pho is a VIDEO
       call, his phone up before him with Pho on its screen, and it rings out first: @inside to @murmur 1.6 s, was 1.0) */
    D: (() => { const T = tl(0.6, [['@chal'], [0.5], ['zv52ed0', 0.4], ['@push'], [3.4], ['@hit'], [1.4], ['dr52ed1', 0.6], ['@hang'], [2.4], ['@leave'], [2.6], ['@stop'], [2.6], ['@cold'], [2.6], ['@ring'], [2.2], ['dr52ed2', -0.3],
                                   ['@drop'], [0.5], ['zv52ed2', 0.1], ['@run'], [3.6], ['@glass'], [2.8], ['@inside'], [1.6], ['@murmur'], [2.6], ['@free'], [1.0], ['ph52ed1', 0.8], ['ph52ed2', 1.2], ['zv52ed1', 2.2], ['@black']]);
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
    sfx(T.dr52ec1, 'dr52ec1', 1);                                              // "Okay. Throw already. I don't want this thing in my shop anymore."
    sfx(T.drop - 0.12, 'u52throw', 0.8);                                       // (R115) the case clattering in onto the bags (its strike 0.04 s in, as it lands: c_yfilm.js)
    sfx(T.drop + 0.35, 'u52bin', 0.9);                                         // the lid comes down on it
    sfx(T.drop + 0.5, 'u52stbin', 0.45);                                       // (a sting as it shuts: build 13)
    sfx(T.drop + 0.6, 'u52lidrat', 0.4);                                       // (R115) the shut lid knocking by itself (its bursts drawn on the lid: c_yfilm.js LIDRAT)
    /* (R58, 7 Dec 2026: no spirit's voice once Pho is done: the murmur and its voice from the bin are gone; the pressure is
       the drone and his heart; since R115 the lid, a cold gust, the lane's lamp and Darren's body too) */
    sfx(T.press - 0.1, 'u52gust', 0.6);                                        // (R115) a cold gust down the lane as the pressure comes (its peak 0.18 s in)
    sfx(T.press + 0.2, 'u52drone', 0.5);
    sfx(T.press + 0.25, 'u52retch', 0.9);                                      // (R115) Darren retching (its heave 1.03 s in; done by 2.15 s, before his line)
    sfx(T.press + 0.4, 'u52heart', 0.6);
    sfx(T.press + 1.4, 'u52heart', 0.6);
    sfx(T.press + 2.4, 'u52heart', 0.6);
    sfx(T.dr52ec2, 'dr52ec2', 1);                                              // "Eh... bro... I feel like vomiting."
    sfx(T.zv52ec2, 'zv52ec2', 1);                                              // "Darren? Hey. Look at me."
    sfxFade(T.fetch + 0.6, T.call + 1.0, 'u52drone');
    sfx(T.fetch + 0.1, 'u52binopen', 0.6);                                     // (R115) the lid flipped open again (its knock 0.3 s in, as it is drawn)
    sfx(T.zv52ec3, 'zv52ec3', 1);                                              // "No. We can't leave it in there."
    sfx(T.fetch + 1.0, 'u52rummage', 0.6);                                     // (R115) the bags dug through for it (its loudest 1.42 s in)
    sfx(T.call + 0.1, 'u52vcall', 0.55);                                       // (R115) the video call ringing out to Thailand
    sfx(T.call + 1.4, 'u52vjoin', 0.6);                                        // connected: Pho live on the phone
    sfx(T.ph52ec1, 'ph52ec1tel', 1);                                           // "Don't throw it. Throwing doesn't settle anything, ..."
    sfx(T.zv52ec4, 'zv52ec4', 1);                                              // "Okay. Bringing it in now."
    sfx(T.shelf - 0.9, 'u52bdoor', 0.45);                                      // (R115) in through the back door (swung shut 1.1 s into the shelf's shot)
    sfxFade(T.shelf - 0.4, T.shelf + 0.4, 'u52blane');
    sfx(T.shelf, 'u52fridge', 0.3);
    sfx(T.shelf + 1.26, 'u52case', 0.7);                                       // (R115) the case set on the top board (its click 0.34 s in: at rest at T.shelf + 1.6)
    sfx(T.dr52ec3, 'dr52ec3', 1);                                              // "My hands still cannot stop shaking."
    sfx(T.zv52ec5, 'zv52ec5', 1);                                              // "I'm here. Just close your eyes."
    fade(T.sleep - 0.45, T.sleep, 0, 1);                                       // (R115) a later hour: a dip to black and back as he sleeps
    fade(T.sleep, T.sleep + 0.55, 1, 0);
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
    /* (R117) cut off in the middle of the word, and the line dead at his ear: its crackle, then the dropped call's tone four times
       (u52hangup, made by number: masters/v30.0/sound/hangup.py); his breath catching under it; the tone cut as he runs */
    sfxFade(T.drop - 0.05, T.drop, 'dr52ed2tel');
    sfx(T.drop, 'u52hangup', 0.8);
    sfx(T.zv52ed2, 'zv52ed2', 1);                                              // (R117) "Darren? Darren!" into the dead line (his breath's catch gone: his voice holds it)
    sfxFade(T.run - 0.12, T.run + 0.05, 'u52hangup');
    sfx(T.run, 'u52run', 0.85);
    /* (R116) his feet stop at the glass, and he is out of breath there (the run's sound ran 1.4 s on past the cut before) */
    sfxFade(T.glass - 0.08, T.glass + 0.05, 'u52run');
    sfx(T.glass, 'u52pant', 0.55);
    sfxFade(T.murmur, T.murmur + 1.2, 'u52pant');
    sfxFade(T.glass - 0.4, T.glass + 0.4, 'u52bstop');
    sfx(T.inside, 'u52door', 0.6);
    sfx(T.inside + 0.4, 'u52fridge', 0.3);
    /* (R116) the video call ringing out to Thailand as the phone comes up, then connecting */
    sfx(T.inside + 0.45, 'u52vcall', 0.55);
    sfxFade(T.murmur - 0.12, T.murmur, 'u52vcall');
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
  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v30.0/parts/z_tail.js:
     FILMS', M7; begun by WORDS as the skeleton's stubs, directed and voiced since build 3): the opening, the call and the teaching; their pictures
     are the stage's (c_yfilm.js, reached as api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a
     measured take moves everything after it (v5.15). Every line is cued by its literal name, its measured length in SECS
     (all forty voiced), every cue a literal call of the film language's sound verb (v10.2), none past the film's last
     track (v12.3). */

  /* THE OPENING · "After Closing" (the plan's 5, beat 1; the picture c_yfilm.js's picOpen; build 13 ends it at the door, R43:
     the café closed up in play before the turn): his voice over black; across the road the café's last lights, the CLOSED
     sign still swinging on the door's glass, a motorbike; the door opened, Darren in it: "Thanks for coming, bro. I know it's
     late." "No problem. What's going on?" "Come in first. Help me close up, then we talk."; he goes in ahead toward his
     counter, the eyes following him in through the door; the black. Every line and sound a literal cue of the film language
     (v10.2), none past its last track */
  const OP52 = (() => {
    const T = tl(0.9, [['zv52o1', 0.5], ['@up'], [1.0], ['@moto'], [3.2], ['@door'], [1.0], ['dr52o1', 0.45], ['zv52o3', 0.4], ['dr52o4', 0.3],
                       ['@walk'], [1.4], ['@in'], [2.8], ['@black']]);
    T.end = T.black + 1.3;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = OP52, F = stage.films.films.open;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(T.up, T.up + 1.1, 1, 0);                                              // (black, his voice, then the picture)
    /* THE STREET AT NIGHT, then the café after closing */
    sfx(0.2, 'u52hawker', 0.25);                                              // (R52) down the row, the coffee shop clearing its tables
    sfx(T.zv52o1, 'zv52o1', 1);                                                // "This was my third year under Grandmaster Pho."
    /* (R61, 7 Dec 2026: "Silent meaning no music": M1 from the black's first second, under his first line, not as the
       picture comes up) */
    sfx(0.3, 'u52m1open', 0.6);                                                // M1: an ordinary night, warm, sparse
    sfx(T.up + 0.6, 'u52bus', 0.4);                                            // a far bus along the road
    sfx(T.moto, 'u52moto', 0.6);                                               // a motorbike passing
    sfx(T.door + 0.2, 'u52door', 0.4);                                         // the door opened, its small bell
    sfx(T.dr52o1, 'dr52o1', 1);                                                // "Thanks for coming, bro. I know it's late."
    sfx(T.zv52o3, 'zv52o3', 1);                                                // "No problem. What's going on?"
    sfx(T.dr52o4, 'dr52o4', 1);                                                // "Come in first. Help me close up, then we talk."
    /* (R56, 7 Dec 2026: "Use a more suspense music when ending the intro cutscene and entering the gameplay section": as Darren
       puts him off, the warm M1 goes and the suspense comes in under it, and stays as he follows him in; play's closing-up
       carries it on as its bed: c_play.js bedsTick) */
    sfxFade(T.dr52o4 + 0.6, T.walk + 1.4, 'u52m1open');
    /* (R63, 7 Dec 2026: "there should be a smoother music transition into the gameplay , now the music feels abruptly cut
       off": the suspense is the closing-up's own BED from here, not the film's cue: brought up under the film over 1.6 s (a
       track, so a seek and a skip land on the same level), kept under the chapter's card (the engine's state stays 'cine'
       until play begins, and a bed is heard in it) and taken on by play at the same level on the same source: no fade with the black, no
       silence under the card. c_play.js HAND52) */
    tr(T.dr52o4 + 0.8, T.end, (k, t) => { const H = stage.hand; if (!H) return;
      const u = Math.max(0, Math.min(1, (t - (T.dr52o4 + 0.8)) / 1.6)); H.bed = 'sus'; H.k = u * u * (3 - 2 * u); }, rawK);
    sfxFade(T.in - 0.4, T.in + 0.2, 'u52hawker');
    sfx(T.in - 0.3, 'u52bcafe', 0.55);                                         // inside: the café after closing
    sfx(T.in, 'u52fridge', 0.45);                                              // the fridge's hum
    sfx(T.in + 1.0, 'u52espresso', 0.4);                                       // the espresso machine ticking as it cools
    fade(T.black, T.end - 0.2, 0, 1);
    sfxFade(T.black, T.end - 0.2, 'u52m1open');                                // (the music goes down with the picture: v15.3)
    sfxFade(T.black, T.end - 0.2, 'u52bcafe');
    sfxFade(T.black, T.end - 0.2, 'u52fridge');
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* THE TURN (build 13, R43 and R44; the plan's 5, beat 1's end; its pictures c_yfilm.js picTurn): from play, the coffees on
     his table, in the black after "Thanks. Sit, sit.": his eyes from his chair across the table, Darren on the bench, his
     question ("Can I tell you something a bit weird? ...") with a second voice faint under his (the Phi's mutter); "How long
     has this been happening?" "Few months. Since..." and he stops; the cup rattling; the taking-over (Meshy's Taken2: his arms
     drop, he goes rigid and shakes, his eyes roll up); IT speaks through him, its words where captions go, not understood;
     "Darren? Darren!"; his own eyes, his line; the black, into KEEP HIM SAFE */
  const TN52 = (() => {
    const T = tl(0.6, [[0.5], ['@in'], [0.5], ['dr52o3', 0.4], ['zv52o7', 0.4], ['dr52o8', 0.0], ['@reach'], [0.5], ['@cup'], [2.0], ['@turn'], [1.6],
                       ['@phi'], [PHI_SECS.u52phi1 + 0.3], ['zv52o8', 0.6], ['@eyes'], [0.4], ['zv52o2', 1.2], ['@black']]);
    T.end = T.black + 1.3;
    return T;
  })();
  function filmTurn(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = TN52, F = stage.films.films.turn;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0, T.in + 0.4, 1, 0);
    sfx(0.0, 'u52bcafe', 0.5);
    sfx(0.0, 'u52fridge', 0.42);
    sfx(T.in, 'u52m1open', 0.42);                                              // M1 again, low: an ordinary night, still
    sfx(T.dr52o3, 'dr52o3', 1);                                                // "Can I tell you something a bit weird? ..."
    sfx(T.dr52o3 + 9.0, 'u52phi5', 0.2);                                       // (a second voice under his, faint: the Phi's mutter)
    sfx(T.zv52o7, 'zv52o7', 1);                                                // "How long has this been happening?"
    sfx(T.dr52o8, 'dr52o8', 1);                                                // "Few months. Since..."
    /* THE TURN: the cup on its saucer, the fridge going out under a low drone, M2 */
    sfxFade(T.cup - 0.6, T.cup + 0.3, 'u52m1open');
    sfx(T.cup + 0.1, 'u52cup', 0.75);                                          // the cup rattling on its saucer
    sfx(T.cup + 0.3, 'u52m2turn', 0.6);                                        // M2: dread
    sfxFade(T.cup + 0.4, T.cup + 1.4, 'u52fridge');                            // (the fridge's hum drops out)
    sfx(T.cup + 0.6, 'u52drone', 0.55);                                        // the low drone under it
    sfx(T.turn + 0.2, 'u52grn1', 0.5);                                         // his groan as it takes him
    sfx(T.turn + 1.2, 'u52pee', 0.28);                                         // the murmur, faint, as his head goes back
    sfx(T.phi, 'u52phi1', 0.95);                                               // IT, through him: "Ngarueh tosa... khalim nureh. Ngarueh tosa."
    sfx(T.zv52o8, 'zv52o8', 1);                                                // "Darren? Darren!"
    sfx(T.zv52o2, 'zv52o2', 1);                                                // "While we were still talking, it happened in front of me."
    fade(T.black, T.end - 0.2, 0, 1);
    sfxFade(T.black, T.end - 0.2, 'u52m2turn');                                // (the music goes down with the picture: v15.3)
    /* (R64, 7 Dec 2026: "After the cutscene where darren flips his eyes, and goes back into gameplay there should be a dramatic
       suspenseful music playing and not the calm ambient music": the dread (M2b, u52m2dread), KEEP HIM SAFE's own bed, brought
       up under the film's last second and its black as M2 goes down with the picture, and taken on by play at the same level:
       c_play.js HAND52, R63's hand-over) */
    tr(T.black - 1.0, T.end, (k, t) => { const H = stage.hand; if (!H) return;
      const u = Math.max(0, Math.min(1, (t - (T.black - 1.0)) / 1.8)); H.bed = 'm2d'; H.k = u * u * (3 - 2 * u); }, rawK);
    sfxFade(T.black, T.end - 0.2, 'u52bcafe');
    sfxFade(T.black, T.end - 0.2, 'u52drone');
    sfxFade(T.black, T.end - 0.2, 'u52pee');
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* THE CALL (the plan's 5, beat 4): from the tug of war's end, into the teaching. Its pictures c_yfilm.js picCall. Build 13
     (R44 to R46): he tells Pho what has happened; Pho has the phone turned to Darren; IT speaks through Darren and Pho WHISPERS
     BACK IN ITS OWN LANGUAGE, three times each way (never a hum again: R45), every phrase's words where captions go, never
     translated (a conversation he watches and cannot read); it goes quiet and lets go under Pho's gold; Darren comes back
     ("What... what happened?"), Pho's promise, his thanks. "It was the same language I'd murmured myself, the night my Lersi
     came in" is gone: with Pho speaking the Phi's language (R46) it would say his Lersi spoke Phi (said to Chad). T.murmur
     stays the name of the exchange's start (the pictures read it) */
  const CL52 = (() => {
    const T = tl(0.6, [[0.9], ['zv52c1', 0.7], ['zv52c2', 0.3], [2.4], ['@thai'], [0.6], ['zv52c4', 0.5], ['ph52c1', 0.6], ['@turn'], [1.2],
                       ['@murmur'], ['@phiA'], [PHI_SECS.u52phi1 + 0.4], ['@phoA'], [PHI_SECS.u52pho1 + 0.45], ['@phiB'], [PHI_SECS.u52phi2 + 0.4],
                       ['@phoB'], [PHI_SECS.u52pho2 + 0.45], ['@phiC'], [PHI_SECS.u52phi6 + 0.35], ['@phoC'], [PHI_SECS.u52pho3 + 0.7],
                       ['@lift'], [2.6], ['dr52c1', 0.6], ['ph52c2', 0.6], ['zv52c5', 1.0]]);
    return T;
  })();
  function filmCall(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = CL52, F = stage.films.films.call;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0, 0.7, 1, 0);
    /* the café spent and quiet: the fridge, his breath, the music of the call under it until the murmur */
    sfx(0.0, 'u52fridge', 0.45);
    sfx(0.2, 'u52pant', 0.85);
    sfx(0.6, 'u52m4call', 0.55);
    sfx(T.zv52c1, 'zv52c1', 1);                                                // "Forty-five minutes later it was still there, and I was completely spent. ..."
    sfx(T.zv52c1 + 1.0, 'u52clock', 0.6);                                     // (the clock over the bench: its tick)
    sfx(T.zv52c2, 'zv52c2', 1);                                                // "In the end I had no choice but to video call Pho in Thailand."
    sfx(T.zv52c2 + 1.9, 'u52vcall', 0.7);                                     // the call ringing out
    sfx(T.zv52c2 + 3.1, 'u52vcall', 0.7);
    sfx(T.zv52c2 + 4.3, 'u52vcall', 0.7);
    sfx(T.zv52c2 + 5.5, 'u52vcall', 0.7);
    /* THAILAND: Pho answers, his room at night */
    sfx(T.thai, 'u52vjoin', 0.8);
    sfx(T.thai + 0.1, 'u52stcall', 0.45);                                      // (a sting as the call connects: build 13)
    sfx(T.thai, 'u52bthai', 0.55);
    sfx(T.thai + 0.9, 'u52gecko', 0.5);
    sfx(T.zv52c4, 'zv52c4', 1);                                                // "Master, sorry to call so late. Something's got hold of my friend. I can't get it out."
    sfx(T.ph52c1, 'ph52c1', 1);                                                // "Turn the phone. Let me see him."
    /* THE CONVERSATION IN ITS LANGUAGE: it through Darren, Pho whispering back through the phone; the gold */
    /* (R60, R61: the call's music no longer goes as the murmur starts, which left four seconds with none before the lift's
       came in: it stays under IT's first phrase and goes as Pho answers, while the lift's music rises from its hush) */
    sfxFade(T.phoA - 0.2, T.phoA + 2.2, 'u52m4call');
    sfx(T.murmur - 0.3, 'u52vison', 0.7);
    sfx(T.murmur + 0.2, 'u52pee', 0.22);
    sfx(T.phiA, 'u52phi1', 0.95);                                              // it: "Ngarueh tosa... khalim nureh. Ngarueh tosa."
    sfx(T.phoA, 'u52pho1', 0.95);                                              // Pho: "Ngarueh. Tosa, iya... Khalim moreh, sawiang thila."
    sfx(T.phoA + 0.4, 'u52m5lift', 0.45);
    sfx(T.phiB, 'u52phi2', 0.9);                                               // it: "Khaem thoruu... tosa, tosa."
    sfx(T.phoB, 'u52pho2', 0.95);                                              // Pho: "Saruem... saruem. Sawiang thila. Ruunga nureh."
    sfx(T.phiC, 'u52phi6', 0.75);                                              // it, quieter: "Tosa... khalim... tosa."
    sfx(T.phoC, 'u52pho3', 0.95);                                              // Pho: "Ruunga. Ruunga, nureh."
    /* (R58: the murmur gone by the time he is done, not a breath of it after) */
    sfxFade(T.phoB, T.lift - 0.2, 'u52pee');
    /* his eyes come back */
    sfx(T.lift, 'u52stback', 0.45);
    sfx(T.lift + 0.1, 'u52breath', 0.8);
    sfx(T.lift + 0.8, 'u52visoff', 0.6);
    sfx(T.dr52c1, 'dr52c1', 1);                                                // "What... what happened?"
    sfx(T.ph52c2, 'ph52c2tel', 1);                                             // "Okay. It's gone. I told it, when I come back, I will settle with it. ..." (through the phone)
    sfx(T.zv52c5, 'zv52c5', 1);                                                // "Thank you, Master."
    sfxFade(T.end - 1.0, T.end, 'u52m5lift');
    sfxFade(T.end - 1.0, T.end, 'u52bthai');
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keep.view = true;
  }

  /* THE TEACHING (the plan's 5, beat 5): Pho still on the call, before Darren is up; into sit with him. Its pictures picTeach */
  /* (build 13, R44 and R46, docs/V30.0-E5C2-STORY2.md beat 7: Pho's first answer said again (he spoke the Phi's own language);
     why the pulling never worked; what it wants. THE TRANSLATOR SEEN: the phrase it kept saying all night heard once more and
     its words where captions go, as he heard them; as Pho says what it means, the meaning appears under the same words) */
  /* (R58, 7 Dec 2026: "There should be no more spirit voices after pho is done": the phrase is no longer heard again here;
     Pho answers "What does it want?" himself. @trans keeps its name, a short breath after the question) */
  const TC52 = (() => {
    const T = tl(0.4, [['zv52t1', 0.6], ['ph52t1', 0.9], ['ph52t2', 0.8], ['zv52t2', 0.5], ['ph52t5', 0.8], ['zv52t3', 0.6], ['@trans'],
                       [0.6], ['ph52t6', 1.2], ['ph52t3', 0.8], ['zv52t4', 0.5], ['ph52t4', 1.0], ['@black']]);
    T.end = T.black + 1.0;
    return T;
  })();
  function filmTeach(c, s, api) {
    const { tr, step, sfx, sfxFade, fade, rawK, stage } = api, T = TC52, F = stage.films.films.teach;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    sfx(0.0, 'u52fridge', 0.4);
    sfx(0.0, 'u52bthai', 0.45);
    /* (R60, 7 Dec 2026: "There is still many silent parts in this chapter such as when pho is talking over video call"; R61:
       "Silent meaning no music": the teaching's own music, M5b, under Pho's whole talk, going down with the black) */
    /* (its level measured: median -13.9 dBFS, 47 % where a phone plays; at 0.26 the part a phone plays sits at -28.9, between
       the lift's -30.4 and ending A's -24.4, under Pho talking without a break) */
    sfx(0.2, 'u52m5teach', 0.26);
    sfx(T.zv52t1, 'zv52t1', 1);                                                // "What was that? What did you say to it?"
    sfx(T.ph52t1, 'ph52t1', 1);                                                // "I talked to it in its own language. There is Thep, ... This one is Phi."
    sfx(T.ph52t1 + 6.0, 'u52gecko', 0.4);
    sfx(T.ph52t2, 'ph52t2', 1);                                                // "You heard it, right? ..."
    sfx(T.ph52t2 + 4.0, 'u52breath', 0.5);
    sfx(T.zv52t2, 'zv52t2', 1);                                                // "I kept pulling, and it kept pulling back."
    sfx(T.ph52t5, 'ph52t5', 1);                                                // "It's not fighting you. It wants something. ..."
    sfx(T.zv52t3, 'zv52t3', 1);                                                // "What does it want?"
    /* THE TRANSLATOR: Pho says what it kept saying (R58: its phrase no longer heard again once he is done) */
    sfx(T.ph52t6 - 0.2, 'u52sttrans', 0.45);
    sfx(T.ph52t6, 'ph52t6', 1);                                                // "Same thing it kept saying. He promised. He never came back."
    sfx(T.ph52t3, 'ph52t3', 1);                                                // "Next time, don't keep fighting it by yourself. ..."
    sfx(T.zv52t4, 'zv52t4', 1);                                                // "Yes, Master."
    sfx(T.ph52t4, 'ph52t4tel', 1);                                             // "Stay with him tonight." (through the phone)
    sfx(T.ph52t4 + SECS.ph52t4 + 0.2, 'u52vjoin', 0.6);                       // (the call ends)
    fade(T.black, T.end - 0.15, 0, 1);
    sfxFade(T.black, T.end - 0.15, 'u52fridge');
    sfxFade(T.black, T.end - 0.15, 'u52bthai');
    sfxFade(T.black, T.end - 0.15, 'u52m5teach');
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* v35.0 · THE HAND OF SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-E5C2.md 2): the engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it), laid on the lens only while a picture is drawn: every shot, turn, line and second is as it was.
     THE ONE RULE OF THIS CHAPTER'S LENS: while Darren is himself somebody's hand is on it and it breathes; from the moment IT has him there is no hand, no drift, nothing: he is dead centre and the picture stands. Nobody is told why the room went wrong. When he comes back the hand comes back with him.
     Grandmaster Pho in his room is what his own phone sees, standing on his table: no hand, no look laid on him, no soft focus.
     WHERE A PHONE IS HELD UP IN THE PICTURE NOTHING IS SOFT (28 Dec 2026, a blind judge: today's picture, three times of four). The focus had gone from the call to Darren and back as the words did: his teacher's face on the screen came out as a smear inside a crisp black rim, "a call that has not loaded", and the room behind a sharp phone
     as "a low-quality picture, not a lens". Both faces are to be read: both stay sharp */
  const LIFE52 = (() => {
    const O = OP52, T = TN52, C = CL52, H = TC52, A = END52.A, B = END52.B, X = END52.C, Y = END52.D;
    const it = { hand: 0, focus: true }, held = { hand: 0, focus: null }, pho = { hand: 0, focus: null, look: null }, thing = (on, hand = 0.35) => ({ hand, focus: on ? [[0, on]] : null });
    const cafe = (hand) => ({ hand, focus: true, look: 'film' });
    return {
      intro: Object.assign(cafe(0.6), { look: { name: 'street', k: 0.4 }, at: [[O.in, { hand: 0.3, focus: null, look: 'film' }]] }),
      turn: Object.assign(cafe(0.8), { at: [[T.reach, { hand: 0.6 }], [T.cup, thing('cup', 0.4)], [T.turn, it], [T.eyes, { hand: 0.9, focus: null }]] }),
      call: Object.assign(cafe(0.4), { at: [[C.zv52c1 + 1, thing(null, 0.25)], [C.thai, pho], [C.turn, held],
        [C.phoA, pho], [C.phiB, held], [C.phoB, pho], [C.phiC, held], [C.phoC, pho], [C.lift, held], [C.dr52c1 - 0.3, {}]] }),
      teach: Object.assign(cafe(0.6), { focus: null,
        at: [[H.ph52t1 - 0.2, pho], [H.ph52t2 + 3.6, {}], [H.ph52t5 - 0.2, pho], [H.zv52t3, {}], [H.ph52t6 - 0.2, pho], [H.zv52t4, {}]] }),
      endA: Object.assign(cafe(0.6), { at: [[A.wrap, thing('amulet')], [A.shelf, thing(null)], [A.msg, { hand: 0.5, focus: null }], [A.dr52ea1, { hand: 0.45 }], [A.sleep, { hand: 0.35 }], [A.window, { hand: 0.3, focus: null }]] }),
      endB: Object.assign(cafe(0.8), { at: [[B.dial, thing('speaker', 0.5)], [B.pho, { hand: 0.7, focus: null }], [B.back, {}], [B.after, { hand: 0.4 }]] }),
      endC: { hand: 1.2, focus: true, look: { name: 'night', k: 0.5 }, at: [[X.drop - 0.75, thing('bin', 1)], [X.press, {}], [X.fetch, thing('bin', 1)], [X.call, { hand: 1, focus: null }],
        [X.shelf, Object.assign(thing(null), { look: 'film' })], [X.bench, cafe(0.6)], [X.sleep, cafe(0.35)]] },
      endD: Object.assign(cafe(0.7), { at: [[0, thing('amulet', 0.5)], [Y.hit + 0.8, {}], [Y.hang, thing(null)], [Y.leave, { hand: 1.2, look: { name: 'street', k: 0.4 } }], [Y.run, { hand: 0, focus: null, look: { name: 'street', k: 0.4 } }],      // (the run has his own steps in it already: R116)
        [Y.glass, { hand: 1.2, look: { name: 'street', k: 0.4 } }], [Y.inside, held], [Y.free + 0.9, { hand: 0.5, focus: null }]] })
    };
  })();

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c2 = Object.assign(DATA, {
    build,
    intro,
    films: { turn: filmTurn, call: filmCall, teach: filmTeach },
    filmLife: LIFE52,
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
