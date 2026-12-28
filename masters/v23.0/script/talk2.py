"""v35.0 · THE CHILDREN ON MY ALTAR: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it.
He is alone with three children for most of this chapter, and that is the chapter: what it lacked is anybody who notices. THE OLD FRIEND AT THE SHOP says one word more, against the very thing Master Zavier does later (Chad, v24.7: "the shop owner talks way too long": so he is given nothing else); HIS MOTHER, on the telephone and once behind his own door, hears more than he tells her; a stranger's voice says what ending B did.
(A cold reader has been through it, 28 Dec 2026: nearly every new line is said otherwise since.) Nothing new of the case file's, nothing new in the children's voices, no new teaching: the monk is only asked for the one he gives. No prices."""
CH = 'e3c5'; V = ('eleven_v3', {})
VOICE = dict(z5=('bP8FJDHmWVEgXJDitdQd',) + V, ow=('rTCcr5snLtTho4KbH96N',) + V, ma=('XrExE9yKIg1WjnnlVkGX',) + V, st=('xDM73lGN1cPZSG4X87cj',) + V, dl=('FXMPPfJPpDj0GSwJ6ASO',) + V)
WHO = dict(z5='ZAVIER', ow='THE SHOP OWNER', ma='MA', mk='THE MONK', st='A STRANGER (a voice message)', dl='A DELIVERY MAN')
VO = 'z5pro1 z5pro2 z5pro3 z5pro4 z5time z5felt z5fasc z5A2 z5A3 z5A5 z5A6 z5B2 z5B3 z5B4 z5B5 z5B6 z5C3 z5C6 z5D3 z5D5 z5D6 z5epi0 z5epi1 z5epi2 z5epi3 z5A z5B z5C z5D z5out'.split()
S = [
 ('counter', "THE COUNTER (the opening film): the owner's shop at closing time, three small ones in a red bundle", [
  ('=', 'z5pro1'), ('=', 'ow5hello'),
  ('=', 'z5yinq'), ('=', 'ow5yin'),
  ('=', 'ow5monk'), ('=', 'ow5red'),
  ('+', 'z5k3', 'sad', "They just gave him back?", 'film, counter: of the red one'),
  ('=', 'ow5shy'), ('=', 'ow5little'), ('=', 'ow5give'), ('=', 'z5children'), ('=', 'ow5never'), ('=', 'ow5wrong'), ('=', 'ow5promise'), ('=', 'z5promise'), ('=', 'ow5careful'),
  ('+', 'z5k5', 'puzzled', "Like what, Uncle?", 'film, counter: the bundle in his arms'),
  ('+', 'ow5k3', 'serious', "Some people like to test, see what happens. You don't go and try, ah.", 'film, counter: the owner, putting out the lamp')]),
 ('home', "HOME (the film): the first dusk, the weeks, tonight", [
  ('=', 'z5pro2'), ('=', 'z5pro3'),
  ('+', 'z5h0', 'hurried', "Wait, wait. It's my ma.", 'film, home: one evening of the weeks, to the three; his telephone rings on the desk'),
  ('+', 'ma5h1', 'warm', "Boy, you home already?", 'film, home: one evening of the weeks; his telephone on the desk, on its speaker, while he pours their water'),
  ('+', 'z5h1', 'distracted', "Home, Ma. Just now.", 'film, home: he sets the bottle down before the little one'),
  ('+', 'ma5h2', 'puzzled', "Then you talking to who?", 'film, home: Ma'),
  ('+', 'z5h2', 'embarrassed', "...Nobody. TV.", 'film, home: the three before him, and no television on'),
  ('+', 'ma5h3', 'warm', "Eat already or not?", 'film, home: Ma'),
  ('=', 'z5pro4')]),
 ('night', "TONIGHT (play): the water, the drinks, the incense, the question", [
  ('=', 'z5water'), ('=', 'z5bag'), ('=', 'z5red'), ('=', 'z5shy'), ('=', 'z5little'), ('=', 'z5stiff'), ('=', 'z5incense'), ('=', 'z5eat'), ('=', 'z5dedic'), ('=', 'z5wonder'), ('=', 'z5ask'),
  ('+', 'z5n1', 'guilty', "Uncle said don't play-play. ...Five minutes only.", 'play, tonight: before he lets his mind loosen'),
  ('=', 'z5loose')]),
 ('open3', "THE THREE OPENINGS (play and film): the children's voices exactly as they are", [
  ('=', 'z5b1'), ('=', 'z5b2'), ('=', 'z5b3'), ('=', 'z5b4'), ('=', 'z5back1'), ('=', 'z5back1b'), ('=', 'z5again1'), ('=', 'z5s1'), ('=', 'z5s2'), ('=', 'z5s3'), ('=', 'z5s4'), ('=', 'z5back2'), ('=', 'z5back2b'), ('=', 'z5again2'),
  ('=', 'z5l1'), ('=', 'z5l2'), ('=', 'z5l3'), ('=', 'z5sob'), ('=', 'z5out'), ('=', 'z5come'), ('=', 'z5gasp'), ('=', 'z5time'), ('=', 'z5felt'), ('=', 'z5fasc')]),
 ('endA', "A · HE GOES BACK EVERY NIGHT", [
  ('=', 'z5A1'), ('=', 'z5A2'), ('=', 'ma5vm'), ('=', 'z5A3'),
  ('+', 'ma5A1', 'worried', "Boy! It's Ma. You inside or not? Open the door!", 'ending A: through his own shut door; a shadow in the light under it'),
  ('=', 'z5Agig'),
  ('+', 'ma5A2', 'frightened', "...Whose child is that?", 'ending A: through the door, after the giggle'),
  ('=', 'z5A4'),
  ('+', 'ma5A3', 'pleading', "Boy, Ma not angry. You open the door first.", 'ending A: through the door; he does not get up'),
  ('=', 'z5A5'), ('=', 'z5A6')]),
 ('endB', "B · HE TELLS EVERYBODY", [
  ('=', 'z5B1'), ('=', 'z5B2'), ('=', 'z5B3'),
  ('+', 'st5B1', 'panicking', "Bro, your post... now got a kid crying in my room. How to stop it?", 'ending B: a stranger\'s voice message, out of his telephone\'s small speaker'),
  ('=', 'z5B4'), ('=', 'z5B5'), ('=', 'z5B6')]),
 ('endC', "C · HE ASKS THEM FOR LUCK", [
  ('=', 'z5C1'), ('=', 'z5C2'), ('=', 'z5C3'),
  ('+', 'dl5C1', 'amused', "Boss, every day like this, my van cannot fit already.", 'ending C: a delivery man at his door, a morning of those days'),
  ('+', 'z5C8', 'impatient', "Then tomorrow you come two times.", 'ending C: the door already closing'),
  ('=', 'z5C4'), ('=', 'z5Clotto'), ('=', 'z5Claugh'), ('=', 'z5C5'), ('=', 'z5C6'), ('=', 'z5C7')]),
 ('endD', "D · HE KEEPS THE DOOR SHUT, AND STAYS", [
  ('=', 'z5D1'), ('=', 'z5D2'), ('=', 'z5D3'), ('=', 'z5D4'),
  ('+', 'z5D7', 'earnest', "Luang Phor, how do I make it up to them?", 'ending D: to the monk'),
  ('=', 'mk5teach'), ('=', 'mk5metta'), ('=', 'z5D5'), ('=', 'z5D6')]),
 ('epi', "THE EPILOGUE (every ending's last scene: the case file's own words)", [
  ('=', 'z5epi0'), ('=', 'z5epi1'), ('=', 'z5epi2'), ('=', 'z5epi3')]),
]
