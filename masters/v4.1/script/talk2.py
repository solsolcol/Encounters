"""v35.0 · THE GATHERING: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it. Episode 1 is the reference build: only a boy, his mother and his neighbours say a little more; nothing of how she behaves, sounds or comes is touched.
A tent full of neighbours at ten in the morning.
WHAT IT ADDS TO THE STORY: they know him here, and he is not supposed to be here."""
CH = 'ch3'; V = ('eleven_v3', {})
VOICE = dict(v3=('B6uUx2p7cRgxseOUyP6P',) + V, a3=('Xb7hH8MSUJpSbSDYk0k2',) + V)
WHO = dict(v3='THE BOY', a3='THE AUNTIE AT THE PAPER TABLE')
VO = 'v3wake1 v3wake2 v3wake3 v3chair v3play v3altar v3seen v3grip v3left v3A v3B v3C v3D'.split()
S = [
 ('open', "THE TENT (the opening film)", [
  ('=', 'v3wake1'), ('=', 'v3wake2'), ('=', 'v3wake3'), ('=', 'v3chair'), ('=', 'v3out1'), ('=', 'v3out2')]),
 ('tent', "UNDER THE TENT (play)", [
  ('=', 'v3play'),
  ('+', 'a3y1', 'friendly', "Eh, boy! Your mother never come?", 'play, the tent: the auntie at the paper table, folding'),
  ('+', 'v3y1', 'embarrassed', "She don't know I'm here, Auntie.", 'play, the tent'),
  ('=', 'v3aunt6'), ('=', 'v3altar')]),
 ('endC', "C · HE ASKS HER", [
  ('=', 'v3aunt1'), ('=', 'v3aunt2'), ('=', 'v3ask'), ('=', 'v3aunt3'), ('=', 'v3aunt4')]),
]
