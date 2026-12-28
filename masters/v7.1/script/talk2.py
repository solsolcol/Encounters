"""v35.0 · THE WORST BED: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it. The encik and the sergeant are given no stage direction (v8.3).
The shouts, the count-off with its tenth man and every order stay as they are.
WHAT IT ADDS TO THE STORY: the boy in the next bed, before anything happens: a joke, and one question in the dark."""
CH = 'e2c1'; V = ('eleven_v3', {})
VOICE = dict(n1=('B6uUx2p7cRgxseOUyP6P',) + V, b1=('ZyIwtt7dzBKVYuXxaRw7',) + V, k1=('FXMPPfJPpDj0GSwJ6ASO',) + V)
WHO = dict(n1='THE RECRUIT', b1='THE BUDDY IN THE NEXT BED', k1='A BUNKMATE', s1='THE SERGEANT', e1='THE ENCIK', c1='THE SECTION')
VO = 'n1pro1 n1pro1b n1pro2 n1pro3 n1pro4 n1voice n1near n1act n1fallin n1late n1bedok n1bedfail n1shower n1board n1lights n1wake n1hear n1rope n1ghost n1A n1B n1C n1D'.split()
S = [
 ('open', "EIGHTEEN (the opening film)", [
  ('=', 'n1pro1'), ('=', 'n1pro1b'), ('=', 'n1pro2'), ('=', 's1bed'), ('=', 'n1pro3'), ('=', 'n1pro4')]),
 ('day', "THE BUNK BY DAY (play)", [
  ('=', 'b1day'),
  ('+', 'n1y1', 'tired', "Thanks ah.", 'play, the bunk: sitting on bed one'),
  ('+', 'b1y1', 'joking', "At least you no need to queue.", 'play, the bunk: the buddy, unlacing his boots'),
  ('=', 'k1board'), ('=', 'k1three'),
  ('+', 'n1y2', 'puzzled', "Heard what?", 'play, the bunk'),
  ('+', 'k1y1', 'evasive', "Tonight you listen lah.", 'play, the bunk: the bunkmate, his back to him')]),
 ('dark', "LIGHTS OUT (play)", [
  ('=', 's1lights'), ('=', 'n1lights'),
  ('+', 'n1y3', 'whispering', "Eh. You miss home?", 'play, lights out: to the next bed'),
  ('+', 'b1y2', 'whispering', "My mother's cooking. ...The food here, wah.", 'play, lights out: the buddy'),
  ('=', 'b1sleep'), ('=', 'n1wake'), ('=', 'n1hear'), ('=', 'n1act')]),
 ('ends', "THE FOUR ANSWERS", [
  ('=', 'n1A1'), ('=', 'n1omg'), ('=', 'n1A2'), ('=', 'n1B1'), ('=', 'n1B2'), ('=', 'n1C1'), ('=', 'b1huh'), ('=', 'n1D1')]),
]
