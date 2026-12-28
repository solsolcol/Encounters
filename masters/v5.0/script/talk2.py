"""v35.0 · THE LESSON: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it. Episode 1 is the reference build: only a boy, his mother and his neighbours say a little more; nothing of how she behaves, sounds or comes is touched.
The tang-ki's morning visit. He says one word more, and it is not a teaching.
WHAT IT ADDS TO THE STORY: his mother asks him where the note came from, and he tells her."""
CH = 'ch5'; V = ('eleven_v3', {})
VOICE = dict(v5=('B6uUx2p7cRgxseOUyP6P',) + V, m5=('XrExE9yKIg1WjnnlVkGX',) + V, t5=('pqHfZKP75CvOlQylNhV4',) + V)
WHO = dict(v5='THE BOY', m5='MA', t5='THE TANG-KI')
VO = 'v5wake1 v5wake2 v5wake3 v5voice v5near v5A v5B v5C v5D v5learnD'.split()
S = [
 ('open', "HE CAME (the opening film)", [
  ('=', 'v5wake1'), ('=', 'v5ma1'),
  ('+', 'm5o1', 'polite', "You want to drink something first, sifu?", 'film, open: Ma, at the kitchen door'),
  ('+', 't5o1', 'calm', "Later. Let me look first.", 'film, open: the tang-ki, already looking'),
  ('=', 'v5wake2'), ('=', 't5note'), ('=', 'v5wake3'),
  ('+', 'm5o2', 'shocked', "Boy. Where you take this from?", 'film, open: Ma, the note on her table'),
  ('+', 'v5o1', 'ashamed', "...Downstairs. The void deck.", 'film, open: his eyes on the table')]),
 ('table', "THE TABLE (play)", [
  ('=', 'v5voice'), ('=', 'v5near'), ('=', 'v5sit')]),
 ('ends', "FOUR ANSWERS", [
  ('=', 't5teachA'), ('=', 't5hallA'), ('=', 't5fearB'), ('=', 'v5fearB1'), ('=', 'v5disC1'), ('=', 't5disC'), ('=', 't5learnD1'), ('=', 'v5ma2'), ('=', 't5learnD2'), ('=', 'v5learnD')]),
]
