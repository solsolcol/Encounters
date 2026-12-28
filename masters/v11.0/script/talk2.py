"""v35.0 · THE PRESSURE: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it. The encik and the sergeant are given no stage direction (v8.3).
A night in which nobody may talk: what is said is whispered, and little. The pressure, the look round, the four answers stay as they are.
WHAT IT ADDS TO THE STORY: two tired boys share a bottle before it gets dark."""
CH = 'e2c3'; V = ('eleven_v3', {})
VOICE = dict(n3=('B6uUx2p7cRgxseOUyP6P',) + V, b3=('XxnXw151E3nb1V85MRlS',) + V, k3=('FXMPPfJPpDj0GSwJ6ASO',) + V)
WHO = dict(n3='THE RECRUIT', b3='THE BUDDY IN THE NEXT SCRAPE', k3='THE MAN BESIDE HIM', s3='THE SERGEANT')
VO = 'n3pro1 n3pro2 n3pro3 n3pro4 n3spot1 n3spot2 n3spot3 n3spot5 n3spot6 n3press n3look n3still n3A1 n3A2 n3B1 n3B2 n3D2 n3A n3B n3C n3D'.split()
S = [
 ('open', "THE FIRST NIGHT OUTFIELD (the film)", [
  ('=', 'n3pro1'), ('=', 'n3pro2'), ('=', 's3brief'), ('=', 'n3pro3'),
  ('+', 'b3f1', 'tired', "Wah, my hand. See.", 'film, open: the buddy, his palm up in the last light; the scrape half dug'),
  ('+', 'n3f1', 'tired', "Mine also. You want water?", 'film, open: holding his bottle over'),
  ('=', 'n3pro4')]),
 ('night', "THE DARK (play)", [
  ('=', 'n3spot1'), ('=', 'n3spot2'), ('=', 'n3spot3'), ('=', 'n3spot5'), ('=', 'n3spot6'), ('=', 'b3here'), ('=', 'k3bush'),
  ('+', 'n3y1', 'whispering', "Where?", 'play, the dark: to the kneeling man'),
  ('+', 'k3y1', 'whispering', "There. ...Stopped already.", 'play, the dark: the kneeling man, not moving his head'),
  ('=', 'n3press'), ('=', 'n3look'), ('=', 'n3still')]),
 ('ends', "THE FOUR ANSWERS", [
  ('=', 'n3A1'), ('=', 'n3A2'), ('=', 'n3B1'), ('=', 'n3B2'), ('=', 'n3C1'), ('=', 'b3C1'), ('=', 'n3C2'), ('=', 'b3C2'), ('=', 'b3C3'), ('=', 'n3D1'), ('=', 'b3D'), ('=', 's3hiss'), ('=', 'n3D2')]),
]
