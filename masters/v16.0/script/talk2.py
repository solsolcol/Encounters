"""v35.0 · THE LUCK I WENT LOOKING FOR: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it.
(A cold reader has been through it, 28 Dec 2026: nearly every new line is said otherwise since.) The first chapter of the grown man: nobody is afraid of anything yet. Ordinary life first: a colleague who thinks he is mad, a stall auntie who has seen a thousand like him, the man before him on the mat. Ajahn Krukai says one word more; the monk nothing; the blessing, the needle, the yant and the four questions stay as they are."""
CH = 'e3c1'; V = ('eleven_v3', {})
VOICE = dict(z1=('bP8FJDHmWVEgXJDitdQd',) + V, au=('brM9iIbwDREZaWL8luun',) + V, aj=('RJIgSLB4fDJZtYZRUxqo',) + V, co=('0d0btqUpg5UTLMysAubm',) + V, mn=('eWKcOFrcmRNtJMcUZYOm',) + V)
AS = dict(au='friendly middle-aged woman', aj='old man, calm, Thai accent', mn='Thai accent')
WHO = dict(z1='ZAVIER', au='THE STALL AUNTIE', mk='THE MONK', hp='THE MAN BY THE WALKWAY', aj='AJAHN KRUKAI', co='A COLLEAGUE', mn='THE MAN BEFORE HIM')
VO = 'z1pro1 z1pro2 z1pro3 z1pro4 z1pro5 z1pro6 z1arrive z1wai z1wait z1trance z1warm z1close z1next z1A z1B z1C z1D'.split()
S = [
 ('open', "A JOB, A BUSINESS, A TEMPLE (the opening film)", [
  ('=', 'z1pro1'), ('=', 'z1pro2'), ('=', 'z1pro3'),
  ('+', 'co1o1', 'incredulous', "Wah, you really resigned. For your car cameras.", 'film, open: a colleague at the next desk, his last day at the office; a box in his arms'),
  ('+', 'z1o1', 'cheerful', "Business is good, okay.", 'film, open: with his box'),
  ('=', 'z1pro4'),
  ('+', 'z1o2', 'thoughtful', "How come some people so lucky, ah?", 'film, open: to himself, at his table at night, the orders on the laptop'),
  ('=', 'z1pro5'), ('=', 'z1pro6')]),
 ('yard', "THE TEMPLE AT FIVE (play)", [
  ('=', 'z1arrive'), ('=', 'au1hi'),
  ('+', 'z1y1', 'surprised', "How did you know?", 'play, the stall'),
  ('+', 'au1y1', 'laughing', "So early! Tourist only come this early for Ajarn.", 'play, the stall: the auntie'),
  ('=', 'au1sell'),
  ('+', 'z1y2', 'polite', "Okay. One set, Auntie.", 'play, the stall'),
  ('=', 'au1shoes'), ('=', 'z1wai'), ('=', 'mk1come'), ('=', 'mk1chant'), ('=', 'mk1iti'), ('=', 'mk1teach'), ('=', 'z1sadhu'), ('=', 'hp1room')]),
 ('room', "THE PRIVATE ROOM (play)", [
  ('=', 'z1room'), ('=', 'aj1mat'), ('=', 'z1wait'), ('=', 'z1trance'),
  ('+', 'z1r2', 'nervous', "Just now... you okay?", 'play, the room: to the man who has just been done, his shirt in his hand, going past the mat'),
  ('+', 'mn1r3', 'cheerful', "Okay. Every time like that.", 'play, the room: the man'),
  ('+', 'mn1r1', 'proud', "My ninth yant already.", 'play, the room: the man'),
  ('+', 'z1r1', 'nervous', "Painful?", 'play, the room'),
  ('+', 'mn1r2', 'laughing', "Painful. But he's fast.", 'play, the room: the man, at the door'),
  ('=', 'aj1next'), ('=', 'aj1sit'), ('=', 'aj1which'),
  ('+', 'z1r3', 'polite', "This one, Ajahn.", 'play, the room: as he has chosen'),
  ('=', 'aj1chosen'), ('=', 'aj1breathe'), ('=', 'aj1katha'), ('=', 'aj1done'), ('=', 'z1warm'), ('=', 'aj1ask')]),
 ('ends', "THE FOUR QUESTIONS, AND HIS ANSWERS", [
  ('=', 'z1askA'), ('=', 'aj1A'), ('=', 'z1askB'), ('=', 'aj1B'), ('=', 'z1askC'), ('=', 'aj1C'), ('=', 'z1askD'), ('=', 'aj1D1'), ('=', 'aj1D2'), ('=', 'z1thank'), ('=', 'z1close'), ('=', 'z1next')]),
]
