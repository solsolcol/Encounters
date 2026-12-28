"""v35.0 · I FINALLY FOUND MY ANSWERS: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the first five scripts.
GRANDMASTER PHO SAYS NOTHING NEW HERE (v26.0: a new line of his is put to Chad before it is voiced). The looking, the breath, the decision and every press stay as they are.
WHAT IT ADDS TO THE STORY: he and Ton tell each other their names, and Ton is a friend by the end of the first day (he says what is needed and nothing more, in his own short English); somebody SEES Master Zavier's hands move before he hides it; the woman at the bench is busy, and kind; who waits outside is said; and he thanks his teacher aloud, once. (A cold reader has been through it, 28 Dec 2026: eighteen of the lines are said otherwise since.) Festive, loud, warm: nobody here is frightened but he."""
CH = 'e4c3'; V = ('eleven_v3', {})
VOICE = dict(q3=('bP8FJDHmWVEgXJDitdQd',) + V, tn=('uI1epevl1X6hqrxEciKt',) + V, ds=('B4NdgwdU97lHqA8Udh2D',) + V)
WHO = dict(q3='ZAVIER', tn='TON', ds='THE WOMAN AT HIS BENCH', ph='GRANDMASTER PHO')
VO = 'q3o1 q3o2 q3o3 q3o4 q3o5 q3o6 q3v q3m0 q3m1 q3w1 q3w2 q3w3 q3u1 q3u2 q3c3 q3t8 q3a1 q3A2 q3A3 q3B3 q3B5 q3C1 q3C4 q3D1 q3D2 q3D3 q3D5 q3z1 q3K1 q3A q3B q3C q3D'.split()
S = [
 ('open', "THE QUESTIONS (the opening film)", [
  ('=', 'q3o1'), ('=', 'q3o2'), ('=', 'q3o3'), ('=', 'q3o4'), ('=', 'q3o5'), ('=', 'q3o6')]),
 ('arrive', "TON, AT A TABLE OF BAI SRI (play, the first press): loudspeakers, children, everybody in white", [
  ('=', 'q3v'), ('=', 'tn3a1'), ('=', 'q3p1'),
  ('+', 'q3p2', 'polite', "I'm Zavier.", 'play, day one: to Ton, over the music'),
  ('+', 'tn3a3', 'cheerful', "Ton. I help here.", 'play, day one: Ton, choosing a bai sri for him'),
  ('=', 'tn3a2'),
  ('+', 'q3p3', 'unsure', "Present it to who?", 'play, day one: the bai sri in his two hands'),
  ('+', 'tn3a4', 'calm', "This is bai sri, for your teacher. No teacher yet? Then you look first.", 'play, day one: Ton')]),
 ('festival', "THE DANCE, THE MASTERS, THE MAN IN WHITE (the film)", [
  ('=', 'tn3d1'), ('=', 'q3m0'),
  ('+', 'q3m2', 'worried', "That lady. She can't stop it, right?", 'film, festival: a woman has gone quite still under the hermit\'s hands'),
  ('+', 'tn3d2', 'calm', "Don't worry. If she falls, her friends catch her.", 'film, festival: Ton, beside him in the line'),
  ('=', 'q3m1'), ('=', 'q3w1'), ('=', 'q3w2'), ('=', 'q3w3')]),
 ('pull', "THE PULL (play): his hands begin to move by themselves", [
  ('=', 'q3u1'), ('=', 'q3u2'),
  ('+', 'tn3m3', 'curious', "Your hands just now. Same like them.", 'play, the pull: Ton, low, behind him in the line'),
  ('+', 'q3u4', 'embarrassed', "...Ya. They do that. I don't know why.", 'play, the pull: he holds the bowl tighter'),
  ('=', 'tn3m1'), ('=', 'q3u3'), ('=', 'tn3m2')]),
 ('check', "THE TWO WHO KNOW HIM (play; in either order, as today)", [
  ('=', 'q3c1'), ('=', 'tn3c1'),
  ('+', 'q3c4', 'curious', "And you? You sat with him?", 'play, the check: to Ton'),
  ('+', 'tn3c3', 'amused', "I'm his student. Of course I say good.", 'play, the check: Ton'),
  ('=', 'q3c2'),
  ('+', 'ds3c2', 'kind', "Yes, yes. Wait, I put this down.", 'play, the check: the woman at the bench, a bai sri in her two hands'),
  ('+', 'q3c5', 'polite', "I help you, Auntie.", 'play, the check'),
  ('+', 'ds3c4', 'amused', "No need, no need.", 'play, the check: it stands on the table already'),
  ('=', 'ds3c1'),
  ('+', 'ds3c3', 'kind', "You eat already? Food is at the back. Go, go.", 'play, the check: she is off again'),
  ('=', 'tn3c2'), ('=', 'q3c3')]),
 ('between', "THE PHOTOGRAPH, THE NIGHT, THE MORNING (the film)", [
  ('+', 'tn3n2', 'calling', "You also! Come, take photo!", 'film, between: Ton, kneeling among his group on the grass'),
  ('+', 'q3n1', 'shy', "No, no, never mind. You all take.", 'film, between: from the side, the bai sri still in his hands'),
  ('=', 'ds3p1'), ('=', 'tn3n1')]),
 ('morning', "THE HALL (play, day two)", [
  ('=', 'tn3h1'),
  ('+', 'q3h1', 'nervous', "What do I say to him?", 'play, the morning: walking beside Ton over yesterday\'s petals'),
  ('+', 'tn3h3', 'calm', "Tell him about your hands.", 'play, the morning: Ton'),
  ('=', 'tn3h2')]),
 ('tell', "HE TELLS HIM, AND IS ANSWERED (the films)", [
  ('=', 'ph3g1'), ('=', 'q3t1'), ('=', 'q3t2'), ('=', 'q3t3'), ('=', 'q3t4'), ('=', 'q3t8'), ('=', 'q3a1'), ('=', 'ph3n1'), ('=', 'ph3n2'), ('=', 'ph3n3'), ('=', 'ph3n4')]),
 ('breath', "OPEN AND CLOSE (play: the breaths exactly as they are; one word of his own when it is over)", [
  ('=', 'ph3b0'), ('=', 'ph3b1'), ('=', 'ph3b2'), ('=', 'ph3b3'), ('=', 'ph3b4'), ('=', 'ph3b5'),
  ('+', 'q3b1', 'amazed', "So I can keep it closed now?", 'play, after the third breath: he looks at his own hands'),
  ('=', 'ph3p1')]),
 ('endA', "A · ACCEPT YOUR PATH", [
  ('=', 'q3A0'), ('=', 'ph3A1'), ('=', 'q3A1'), ('=', 'ph3A2'), ('=', 'tn3A1'),
  ('+', 'q3A4', 'cheerful', "Sure. Put them where?", 'ending A: to Ton, the first mat in his arms'),
  ('+', 'tn3A2', 'cheerful', "That side. Then we eat.", 'ending A: Ton, already rolling the next'),
  ('=', 'q3A2'), ('=', 'q3A3')]),
 ('endB', "B · CHALLENGE THE PATH", [
  ('=', 'q3B0'), ('=', 'ph3B1'), ('=', 'ph3B2'), ('=', 'q3B1'), ('=', 'ph3B3'), ('=', 'q3B2'),
  ('=', 'q3B3'),
  ('+', 'tn3B1', 'kind', "Bro. All day you don't eat.", 'ending B: at the edge of the ground, the light yellow; Ton puts a plate beside him'),
  ('+', 'q3B6', 'tired', "Later. Thanks.", 'ending B: he does not look round'),
  ('+', 'tn3B2', 'calm', "Okay. I leave it here.", 'ending B: Ton, going'),
  ('=', 'q3B4'), ('=', 'ph3B4'), ('=', 'q3B5')]),
 ('endC', "C · ASK WHY", [
  ('=', 'q3C0'), ('=', 'ph3C1'), ('=', 'ph3C2'), ('=', 'q3C1'),
  ('+', 'q3C5', 'quiet', "Who are they?", 'ending C: the people sitting outside the hall, in the morning sun'),
  ('+', 'tn3C1', 'calm', "People with problems. Every morning like this.", 'ending C: Ton, at the door'),
  ('=', 'ph3C3'), ('=', 'q3C2'), ('=', 'q3C3'), ('=', 'q3C4')]),
 ('endD', "D · ASK TO MAKE IT STOP", [
  ('=', 'q3D0'), ('=', 'ph3D1'), ('=', 'ph3D2'), ('=', 'ph3D3'), ('=', 'q3D1'), ('=', 'q3D2'), ('=', 'q3D3'), ('=', 'q3D4'), ('=', 'ph3D4'), ('=', 'q3D5')]),
 ('close', "THE BAI SRI (every ending's last scene)", [
  ('=', 'ph3z0'), ('=', 'ph3z1'), ('=', 'q3z1'),
  ('=', 'ph3z2'),
  ('+', 'q3z2', 'grateful', "Thank you, Master.", 'the close: his head bowed'),
  ('=', 'q3K1')]),
]
