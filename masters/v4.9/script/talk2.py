"""v35.0 · BACK HOME: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it. Episode 1 is the reference build: only a boy, his mother and his neighbours say a little more; nothing of how she behaves, sounds or comes is touched.
The evening after. He is alone in the flat until ending D's call.
WHAT IT ADDS TO THE STORY: an ordinary message about rice, played in an empty flat."""
CH = 'ch4'; V = ('eleven_v3', {})
VOICE = dict(v4=('B6uUx2p7cRgxseOUyP6P',) + V, m4=('XrExE9yKIg1WjnnlVkGX',) + V)
WHO = dict(v4='THE BOY', m4='MA (a voice message)')
VO = 'v4wake1 v4wake2 v4wake3 v4voice v4near v4sit v4thinkA1 v4thinkA2 v4thinkA3 v4tired v4wake3am v4A v4B v4C v4D'.split()
S = [
 ('open', "THE LIGHTS ON (the opening film)", [
  ('=', 'v4wake1'), ('=', 'v4wake2'),
  ('+', 'm4o1', 'warm', "Boy, rice is in the cooker. You eat first, don't wait for me.", 'film, open: Ma\'s voice message, out of the telephone on the dining table'),
  ('=', 'v4wake3')]),
 ('endD', "D · HE CALLS HER", [
  ('=', 'v4ma1'), ('=', 'v4call1'), ('=', 'v4call2'), ('=', 'v4ma2'), ('=', 'v4ma3')]),
]
