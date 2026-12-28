"""v35.0 · THE HOUSE WITH NINE PRAI AND THE COLLECTOR: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3.
GRANDMASTER PHO SAYS NOTHING NEW HERE (v26.0: a new line of his is put to Chad before it is voiced). The walkway's smelling, the hunt, the fight and the table keep every order, press and call they have.
WHAT IT ADDS TO THE STORY: Ton and Jun are two men with mouths of their own; Mr Koh is asked what anybody would ask, and answers like a tired man who knows himself; the collector loves his pieces, so giving them up costs him something; in B he is asked the two questions the ending is about, so that one hears them. No price, no shop's talk (v21.22)."""
K = ('eleven_v3', {})
VOICE = dict(q5=('bP8FJDHmWVEgXJDitdQd',) + K, tn=('uI1epevl1X6hqrxEciKt',) + K, ju=('c86brOBXdSSYxT5FqIUS',) + K, ko=('76X7rrvQajZEHM3u9zcd',) + K, co=('eWKcOFrcmRNtJMcUZYOm',) + K)
WHO = dict(q5='ZAVIER', tn='TON', ju='JUN', ko='MR KOH', co='THE COLLECTOR', ph='GRANDMASTER PHO')
VO = 'q5o1 q5o2 q5w2 q5w3 q5w4 q5h1 q5h2 q5h3 q5h4 q5h5 q5p1 q5t1 q5A2 q5B2 q5C1 q5D1 q5z1'.split()
S = [
 ('open', "THE LIFT (the opening film)", [
  ('=', 'q5o1'), ('=', 'ju5o1'), ('=', 'tn5o1'),
  ('+', 'q5o3', 'amused', "With everybody?", 'opening film: inside the lift car'),
  ('+', 'ju5o2', 'joking', "The electrician also. That's why he came three times.", 'opening film: inside the lift car'),
  ('=', 'q5o2')]),
 ('walk', "THE WALKWAY (play; the asking and the smelling as today)", [
  ('=', 'q5w1'), ('=', 'tn5w1'),
  ('+', 'q5w5', 'puzzled', "Something rotten. And sweet at the same time. You really can't smell it?", 'play, the walkway: to Ton'),
  ('=', 'tn5w2'), ('=', 'ju5w1'), ('=', 'ph5w1'), ('=', 'ph5w2'), ('=', 'q5w2'), ('=', 'ju5w2'), ('=', 'ph5w4'), ('=', 'ph5w5'), ('=', 'q5w3'),
  ('+', 'tn5w5', 'worried', "You don't look so good. You want to wait by the lift?", 'play, the walkway: at the gate'),
  ('+', 'q5w6', 'determined', "No. I'm okay. Let's go in.", 'play, the walkway: at the gate')]),
 ('devotee', "MR KOH (the film): he has not slept for three weeks", [
  ('=', 'ko5d1'),
  ('+', 'ko5d5', 'embarrassed', "Mind the step, that light is dead. That one also.", 'film, the devotee: leading them in through the dark'),
  ('=', 'ko5d2'),
  ('+', 'q5d1', 'concerned', "What kind of knocking?", 'film, the devotee: his living room'),
  ('+', 'ko5d6', 'uneasy', "Three times. Then nothing. I lie down again, three times.", 'film, the devotee: his living room'),
  ('=', 'ko5d3'), ('=', 'ko5d4'),
  ('+', 'q5d2', 'gentle', "Anybody in particular?", 'film, the devotee: to Mr Koh'),
  ('+', 'ko5d7', 'rueful', "You got the whole night?", 'film, the devotee: he almost laughs'),
  ('=', 'ph5d1'), ('=', 'ph5d2')]),
 ('hunt', "THE HUNT (play; one exchange more, at the first stain)", [
  ('=', 'q5h1'),
  ('+', 'ko5h1', 'nervous', "What is it? What did you find?", 'play, the hunt: from his doors, as the first stain is found'),
  ('+', 'tn5h1', 'calm', "Let him look first, Mr Koh.", 'play, the hunt: beside Mr Koh'),
  ('=', 'q5h2'), ('=', 'q5h3')]),
 ('prepare', "BEHIND THE THREAD (the film)", [
  ('=', 'ph5p1'), ('=', 'ko5p1'),
  ('+', 'ju5p1', 'calm', "Don't worry, Mr Koh. I'm sitting with you.", 'film, the preparation: Jun, behind the thread beside him'),
  ('=', 'ph5p2'), ('=', 'q5p1')]),
 ('bagtied', "THE BAG TIED (the film)", [
  ('=', 'tn5b1'),
  ('+', 'ju5b2', 'amused', "You shouted, you know. The whole block heard you.", 'film, the bag tied: to Ton'),
  ('+', 'tn5b2', 'embarrassed', "You hold it next time. Then we see who shouts.", 'film, the bag tied: to Jun'),
  ('=', 'q5b1'), ('=', 'ko5b1'), ('=', 'ph5b1'), ('=', 'ph5b2'),
  ('+', 'ko5b2', 'ashamed', "Some of them won't pick up my call.", 'film, the bag tied: to Grandmaster Pho; it is his student who answers'),
  ('+', 'q5b3', 'kind', "Call anyway, Mr Koh.", 'film, the bag tied: to Mr Koh'),
  ('=', 'ph5b3'),
  ('~', "THE LIFT"),
  ('=', 'q5b2'), ('=', 'ph5b4'), ('=', 'ph5b5'), ('=', 'ju5b1'), ('=', 'ph5b6')]),
 ('table', "THE TABLE (the film in, and play)", [
  ('=', 'co5t1'),
  ('+', 'q5t2', 'curious', "How long did it take you to find all of these?", 'film in, the collector: to him'),
  ('+', 'co5t8', 'proud', "Eight years. My wife wants the cupboard back.", 'film in, the collector: setting one straight in its row'),
  ('=', 'co5t2'),
  ('+', 'q5t3', 'concerned', "What kind of smell?", 'film in, the collector'),
  ('+', 'co5t9', 'embarrassed', "Like something died behind the cupboard. I moved the cupboard. Nothing.", 'film in, the collector'),
  ('=', 'q5t1'), ('=', 'co5t3'), ('=', 'ph5t4'), ('=', 'co5t4'), ('=', 'co5t5'), ('=', 'co5t6')]),
 ('endA', "A · LET THEM ALL GO", [
  ('=', 'co5A1'), ('=', 'q5A1'),
  ('+', 'co5A3', 'pleading', "This one my wife gave me. This one also?", 'ending A: one held back in his hand'),
  ('+', 'q5A3', 'hesitant', "...That one also.", 'ending A: he is not sure'),
  ('=', 'co5A2'), ('=', 'ph5A1'), ('=', 'ph5A2'), ('=', 'q5A2')]),
 ('endB', "B · WHAT IS EACH ONE", [
  ('+', 'q5B3', 'calm', "Take the first one. Where did you get it? And what is it?", 'ending B: he pushes the first row back to him'),
  ('=', 'co5B1'),
  ('+', 'q5B4', 'calm', "Strong for what?", 'ending B'),
  ('+', 'co5B6', 'puzzled', "He didn't say.", 'ending B: he looks at it as if for the first time'),
  ('=', 'co5B2'), ('=', 'co5B3'), ('=', 'co5B4'), ('=', 'co5B5'), ('=', 'q5B1'), ('=', 'ph5B1'), ('=', 'q5B2')]),
 ('endC', "C · THESE THREE SMELL, THE REST ARE FINE", [
  ('+', 'q5C2', 'confident', "This one. This one. And that one at the back. The rest don't smell of anything.", 'ending C: his finger along the rows'),
  ('=', 'co5C1'),
  ('+', 'co5C3', 'happy', "I told my wife. I told her most of them are okay.", 'ending C: already packing'),
  ('=', 'ph5C1'), ('=', 'co5C2'), ('=', 'ph5C2'),
  ('+', 'q5C3', 'ashamed', "...No, Grandmaster.", 'ending C: he takes his hand off the table'),
  ('=', 'q5C1')]),
 ('endD', "D · ONLY BLESSED ONES", [
  ('+', 'q5D2', 'firm', "Let these go. From now on only keep pieces that were blessed in a temple.", 'ending D: to the collector'),
  ('=', 'co5D1'), ('=', 'ph5D1'),
  ('+', 'co5D2', 'confused', "But he said blessed ones are okay.", 'ending D: from one to the other'),
  ('=', 'ph5D2'), ('=', 'q5D1')]),
 ('close', "THE BLACK BAG (every ending's last scene)", [
  ('=', 'co5z1'),
  ('+', 'co5z2', 'hesitant', "Next time, before I buy anything. Can I come and ask you first?", 'every ending, after the rite: at the door'),
  ('+', 'q5z2', 'warm', "Come. Bring your wife.", 'every ending, after the rite: to the collector'),
  ('=', 'q5z1')]),
]
