"""v35.0 · NOBODY THERE: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it. The encik and the sergeant are given no stage direction (v8.3).
Three boys at a breakfast table: each is asked, and now he answers them back. The encik's lines stay as they are.
WHAT IT ADDS TO THE STORY: who believes him, who pities him, and who will not sleep in his bed."""
CH = 'e2c2'; V = ('eleven_v3', {})
VOICE = dict(n2=('B6uUx2p7cRgxseOUyP6P',) + V, k2=('FXMPPfJPpDj0GSwJ6ASO',) + V, r2y1=('XxnXw151E3nb1V85MRlS',) + V, r2y2=('xDM73lGN1cPZSG4X87cj',) + V)
WHO = dict(n2='THE RECRUIT', k2='A BUNKMATE', r2='A RECRUIT AT THE TABLE', e2='THE ENCIK')
VO = 'n2pro1 n2pro2 n2pro n2known n2B1 n2sigh n2C1 n2alone n2A n2B n2C n2D'.split()
S = [
 ('open', "NIGHT AFTER NIGHT (the opening film)", [
  ('=', 'n2pro1'), ('=', 'n2pro2'), ('=', 'n2pro')]),
 ('table', "BREAKFAST (play): he asks the three of them", [
  ('=', 'r2hear'),
  ('+', 'n2y1', 'relieved', "So it's not only me.", 'play, breakfast'),
  ('+', 'r2y1', 'scared', "I put earplug already. Still can hear.", 'play, breakfast: the recruit who heard it'),
  ('=', 'k2three'),
  ('+', 'n2y2', 'uneasy', "I'm bed one.", 'play, breakfast'),
  ('+', 'k2y1', 'embarrassed', "...Ya. I know.", 'play, breakfast: the bunkmate, into his cup'),
  ('=', 'r2siao'),
  ('+', 'n2y3', 'annoyed', "Then tonight you sleep my bed.", 'play, breakfast'),
  ('+', 'r2y2', 'nervous', "Don't want.", 'play, breakfast: the one who laughed'),
  ('=', 'n2known'), ('=', 'e2hurry')]),
 ('ends', "THE ENCIK, FOUR WAYS", [
  ('=', 'n2askA'), ('=', 'e2A'), ('=', 'n2askB'), ('=', 'e2saw'), ('=', 'n2nobut'), ('=', 'e2cock'), ('=', 'n2B1'), ('=', 'n2askC'), ('=', 'e2hmm'), ('=', 'n2sigh'), ('=', 'n2C1'), ('=', 'n2alone'), ('=', 'n2askD'), ('=', 'e2D1'), ('=', 'e2D2')]),
]
