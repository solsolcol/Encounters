"""v35.0 · THE LAST QUESTION: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it. The encik and the sergeant are given no stage direction (v8.3).
He is three days from going home, and light for the first time in the episode: he teases a rifle, a clerk, an encik. Then the encik turns. The four answers and the closing stay as they are.
WHAT IT ADDS TO THE STORY: he asks the next question anybody would ask, and is not always answered."""
CH = 'e2c5'; V = ('eleven_v3', {})
VOICE = dict(n5=('B6uUx2p7cRgxseOUyP6P',) + V, c5=('XxnXw151E3nb1V85MRlS',) + V, e5=('klqxhYh2Np93AvKxFz0b',) + V)
WHO = dict(n5='THE RECRUIT', c5='THE CLERK', e5='THE ENCIK')
VO = 'n5pro1 n5pro2 n5pro3 n5pro4 n5A n5B n5C n5D n5close'.split()
S = [
 ('open', "DAYS AWAY FROM ORD (the opening film)", [
  ('=', 'n5pro1'), ('=', 'n5pro2'), ('=', 'n5pro3'), ('=', 'n5pro4')]),
 ('clear', "CLEARING HIS KIT (play)", [
  ('=', 'c5arms'),
  ('+', 'n5y1', 'amused', "Bye ah. Don't miss me.", 'play, the armskote: to the rifle, as it goes into the rack'),
  ('+', 'c5y1', 'laughing', "Siao.", 'play, the armskote: the storeman'),
  ('=', 'c5store'),
  ('+', 'n5y2', 'quiet', "This torch, ah... never mind. Sign where?", 'play, the stores: he has it in his hand a moment too long'),
  ('=', 'c5form'),
  ('+', 'n5y3', 'cheerful', "You leh? How long more?", 'play, the company office'),
  ('+', 'c5y2', 'tired', "One year two months.", 'play, the company office: the clerk, stamping')]),
 ('encik', "THE ENCIK (play)", [
  ('=', 'n5hi'), ('=', 'e5hi'), ('=', 'n5ord'), ('=', 'e5ord'),
  ('+', 'n5e1', 'amused', "My mother also say the same thing.", 'play, the encik'),
  ('=', 'e5turn')]),
 ('endA', "A · WHO WAS IT", [
  ('=', 'n5askA'), ('=', 'e5A1'), ('=', 'e5A2'), ('=', 'e5A3'), ('=', 'e5A4'),
  ('+', 'n5A1', 'quiet', "What was his name, encik?", 'scene A'),
  ('=', 'e5A5')]),
 ('endB', "B · I DON'T THINK ABOUT IT ANYMORE", [
  ('=', 'n5askB'), ('=', 'e5B1'),
  ('+', 'n5B1', 'surprised', "Better than you, encik?", 'scene B'),
  ('=', 'e5B2'), ('=', 'e5B3'), ('=', 'e5B4')]),
 ('endC', "C · I WAS JUST TOO STRESSED", [
  ('=', 'n5askC'), ('=', 'e5C'),
  ('+', 'e5C2', '', "Go home, boy. Three more days.", 'scene C: the encik, getting up'),
  ('+', 'n5C1', 'quiet', "Yes, encik.", 'scene C')]),
 ('endD', "D · WHY DIDN'T YOU TELL ME", [
  ('=', 'n5askD'), ('=', 'e5D1'),
  ('+', 'n5D1', 'quiet', "Where is he now?", 'scene D'),
  ('+', 'e5D4', '', "Okay already. But until now he sleep with the light on.", 'scene D: the encik'),
  ('=', 'e5D2'), ('=', 'e5D3')]),
 ('close', "THE CLOSE", [('=', 'n5close')]),
]
