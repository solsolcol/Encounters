"""v35.0 · THE HELL NOTE: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it. Episode 1 is the reference build: only a boy, his mother and his neighbours say a little more; nothing of how she behaves, sounds or comes is touched.
He is a boy on his way home, late. WHAT IT ADDS TO THE STORY: somebody is waiting for him upstairs."""
CH = 'ch1'; V = ('eleven_v3', {})
VOICE = dict(v1=('B6uUx2p7cRgxseOUyP6P',) + V, m1=('XrExE9yKIg1WjnnlVkGX',) + V)
WHO = dict(vp='THE BOY', v1='THE BOY', m1='MA (on the telephone)', vo='THE BOY', vn='THE BOY', vg='THE BOY', vs='THE BOY', vr='THE BOY', vA='THE BOY', vB='THE BOY', vC='THE BOY', vD='THE BOY')
VO = 'vpro1 vpro2 vpro3 vpro4 vpro5 voice vpile vnote vA vB vC vD'.split()
S = [
 ('open', "THINGS ON THE GROUND (the opening film)", [
  ('=', 'vpro1'), ('=', 'vpro2'), ('=', 'vpick1'), ('=', 'vpro3'), ('=', 'vpick2'), ('=', 'vpro4'), ('=', 'vpick3'),
  ('+', 'm1p1', 'worried', "Boy, you still outside? Know what time already?", 'film, open: Ma, out of his telephone\'s small speaker; the lift lobby of his own block, at night'),
  ('+', 'v1p1', 'casual', "Coming, Ma. Downstairs already.", 'film, open: walking'),
  ('=', 'vpro5')]),
 ('deck', "THE VOID DECK (play)", [
  ('=', 'voice'), ('=', 'vpile'), ('=', 'vnote')]),
]
