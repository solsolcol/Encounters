"""v35.0 · THE PRESENCE: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it. Episode 1 is the reference build: only a boy, his mother and his neighbours say a little more; nothing of how she behaves, sounds or comes is touched.
One mother, one bed, one gap beside it. In answer B she must not be told what is wrong (the card says that she did not ask), so she is not.
WHAT IT ADDS TO THE STORY: the evening before the night: she sees that he is quiet, and he does not say why."""
CH = 'ch2'; V = ('eleven_v3', {})
VOICE = dict(v2=('B6uUx2p7cRgxseOUyP6P',) + V, m2=('XrExE9yKIg1WjnnlVkGX',) + V)
WHO = dict(v2='THE BOY', m2='MA')
VO = 'v2wake1 v2wake3 v2near v2gap v2A v2B v2C v2D'.split()
S = [
 ('open', "IT FOLLOWED ME HOME (the opening film)", [
  ('+', 'm2o1', 'concerned', "Why you so quiet today? Eat also never finish.", 'film, open: Ma, from his bedroom door, the light of the living room behind her'),
  ('+', 'v2o1', 'evasive', "Nothing, Ma. Tired.", 'film, open: from his bed, his face to the wall'),
  ('+', 'm2o2', 'tired', "Sleep. Tomorrow got school.", 'film, open: Ma, putting out the light'),
  ('=', 'v2wake1'), ('=', 'v2wake2'), ('=', 'v2wake3')]),
 ('room', "THE ROOM (play)", [
  ('=', 'v2near'), ('=', 'v2gap')]),
 ('endB', "B · HE CALLS HER", [
  ('=', 'v2call'), ('=', 'v2ma')]),
]
