"""v35.0 · THE CYCLIST: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it. The encik and the sergeant are given no stage direction (v8.3).
The tower's orders, the shouts at the first sight of it and every press stay as they are.
WHAT IT ADDS TO THE STORY: two boys who did not sleep; and in the lorry at dawn, while everybody tells it, one of them is asked and says no."""
CH = 'e2c4'; V = ('eleven_v3', {})
VOICE = dict(n4=('B6uUx2p7cRgxseOUyP6P',) + V, b4=('XxnXw151E3nb1V85MRlS',) + V, k4=('FXMPPfJPpDj0GSwJ6ASO',) + V, r4=('xDM73lGN1cPZSG4X87cj',) + V)
WHO = dict(n4='THE RECRUIT', b4='THE BUDDY IN LANE FIVE', k4='A BUNKMATE', r4='ANOTHER RECRUIT', t4='THE TOWER', e4='THE RANGE SAFETY NCO')
VO = 'n4pro1 n4pro2 n4A n4B n4C n4D n4dawn n4draw'.split()
S = [
 ('open', "NIGHT TWO (the film): the back of the tonner, then the range", [
  ('=', 'n4pro1'),
  ('+', 'b4f1', 'tired', "You slept?", 'film, open: the buddy beside him on the bench, his helmet between his knees'),
  ('+', 'n4f1', 'tired', "No. You?", 'film, open'),
  ('+', 'b4f2', 'tired', "Also no.", 'film, open: the buddy'),
  ('=', 'n4pro2'), ('=', 't4ready')]),
 ('line', "ON THE LINE (play): every order and every shout exactly as they are", [
  ('=', 't4load'), ('=', 't4fire1'), ('=', 't4fire2'), ('=', 't4fire3'), ('=', 't4cease'), ('=', 'b4stag'),
  ('+', 'n4y1', 'evasive', "After range I tell you.", 'play, the wait on the line: to the buddy'),
  ('=', 'b4cyc'), ('=', 'k4cyc'), ('=', 'r4cyc'), ('=', 't4who'), ('=', 'n4notarget'), ('=', 'n4back'), ('=', 'b4float'), ('=', 'n4report'), ('=', 't4roger'), ('=', 't4neg')]),
 ('dawn', "THE LORRY AT DAWN (every ending's last scene)", [
  ('+', 'k4d1', 'excited', "I'm telling you, no wheels touching the ground! Floating!", 'the lorry at dawn: a bunkmate, to everybody'),
  ('+', 'r4d1', 'scared', "Don't say already lah.", 'the lorry at dawn: another'),
  ('+', 'b4d1', 'quiet', "Eh. You never see anything?", 'the lorry at dawn: the buddy, to him alone'),
  ('+', 'n4d1', 'quiet', "...No.", 'the lorry at dawn'),
  ('=', 'n4dawn')]),
]
