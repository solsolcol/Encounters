"""v35.0 · THE WOMAN WHO ROSE FROM HER WHEELCHAIR: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3.
GRANDMASTER PHO SAYS NOTHING NEW HERE (v26.0: a new line of his is put to Chad before it is voiced). The history, the sight, the blessing and the fight keep every order, press and call they have.
WHAT IT ADDS TO THE STORY: a son who has been promised too much, by everybody; Amma says herself what it is like, in an old woman's plain words; whoever wronged somebody says sorry to him; and when she stands, the first thing she wants is to cook for them. Doctors come first, as ever: nothing here is a promise."""
CH = 'e4c4'; V = ('eleven_v3', {})
VOICE = dict(q4=('bP8FJDHmWVEgXJDitdQd',) + V, rv=('mnlHLlgagNmPlvf52KvT',) + V, ml=('PIuCDYHMakaExG7GFyLU',) + V, am=('cyzr0852QKE5DHnjiRWw',) + V)
WHO = dict(q4='ZAVIER', rv='RAVI', ml='MALA', am='AMMA', ph='GRANDMASTER PHO')
VO = 'q4o1 q4o2 q4h1 q4h2 q4h3 q4s1 q4s2 q4s3 q4f1 q4A1 q4B1 q4C1 q4D1'.split()
S = [
 ('open', "THE FLAT (the opening film): two people who have done this many times", [
  ('=', 'q4o1'), ('=', 'q4o2'), ('=', 'rv4o1'),
  ('+', 'ml4o1', 'polite', "Come in, come in. Sorry, the lift is so slow. You want some water?", 'opening film: at the door, from behind her brother'),
  ('+', 'q4o3', 'polite', "I'm okay, thank you.", 'opening film: at the door'),
  ('+', 'rv4o2', 'uneasy', "Grandmaster, I'll be honest. We've had a lot of people come.", 'opening film: in the hall, low, so that she does not hear')]),
 ('history', "HER STORY (play; each at the thing that is looked at, as today)", [
  ('=', 'rv4h1'),
  ('+', 'q4h4', 'gentle', "Did she fall?", 'play, history: to Ravi'),
  ('+', 'rv4h3', 'puzzled', "No. That's the thing. One morning she just said her legs were heavy.", 'play, history: Ravi'),
  ('=', 'rv4h2'), ('=', 'q4h1'), ('=', 'ml4h1'),
  ('+', 'rv4h4', 'bitter', "And every one of them said can. Confirm can.", 'play, history: Ravi, from across the room'),
  ('=', 'ml4h2'),
  ('+', 'ml4h4', 'proud', "People still stop me downstairs. How's your mother? When is she coming back?", 'play, history: at the photograph'),
  ('=', 'ml4h3'), ('=', 'q4h2'), ('=', 'am4h1'),
  ('+', 'q4h5', 'gentle', "Not yet, Amma. What does it feel like?", 'play, history: down beside her chair'),
  ('+', 'am4h2', 'weary', "Like carrying a big child on my back. All day.", 'play, history: Amma'),
  ('=', 'q4h3'), ('=', 'ph4h1')]),
 ('blessing', "BEFORE THE BLESSING (play)", [
  ('=', 'ph4b0'),
  ('+', 'rv4b1', 'anxious', "Will it hurt her?", 'play, the blessing: as the lamp is lit'),
  ('+', 'q4b1', 'calm', "Stand where she can see you.", 'play, the blessing: to Ravi'),
  ('=', 'ph4k1')]),
 ('trance', "THE TRANCE (the film)", [
  ('=', 'ml4t1'), ('=', 'ml4t2'), ('=', 'rv4t1'),
  ('+', 'ml4t3', 'urgent', "Ravi, wait. Look at her face.", 'film: the trance: her hand on his arm; he pulls it off')]),
 ('endA', "A · HE HOLDS HER SON BACK", [
  ('=', 'rv4A1'), ('=', 'ml4A1'), ('=', 'am4A1'), ('=', 'rv4A2'),
  ('+', 'q4A2', 'ashamed', "Ravi. I'm sorry. I should have talked to you.", 'ending A: he has let go of him'),
  ('+', 'rv4A3', 'exhausted', "It's okay. Just... it's my mother.", 'ending A: Ravi, his eyes on her'),
  ('=', 'ph4A1'), ('=', 'q4A1')]),
 ('endB', "B · HE THROWS THE WATER HIMSELF", [
  ('=', 'ml4B1'), ('=', 'ph4B0'), ('=', 'ml4B2'), ('=', 'ml4B3'),
  ('+', 'q4B2', 'shaken', "I'm okay. Is she okay?", 'ending B: on the floor, to Mala'),
  ('+', 'ml4B4', 'shaken', "She's okay. You scared all of us.", 'ending B: Mala'),
  ('=', 'ph4B1'), ('=', 'q4B1')]),
 ('endC', "C · HE TELLS HIM WHAT HE SEES", [
  ('=', 'q4C0'),
  ('+', 'rv4C2', 'frightened', "You're sure?", 'ending C: Ravi, half turned to his mother'),
  ('+', 'q4C2', 'gentle', "That's what I see. Go on.", 'ending C: to Ravi'),
  ('=', 'rv4C1'), ('=', 'am4C1'), ('=', 'ph4C1'), ('=', 'q4C1')]),
 ('endD', "D · HE KEEPS TO HIS PART", [
  ('=', 'ph4D0'), ('=', 'rv4D1'),
  ('+', 'am4D1', 'tender', "Your hand is so cold, Ravi.", 'ending D: Amma, her eyes opening'),
  ('+', 'rv4D2', 'tearful', "I know, Amma. I know.", 'ending D: Ravi'),
  ('=', 'ph4D1'), ('=', 'q4D1')]),
 ('close', "SHE STANDS (every ending's last scene)", [
  ('=', 'q4R1'), ('=', 'rv4R1'), ('=', 'ml4R1'), ('=', 'ph4z0'), ('=', 'ml4z1'), ('=', 'am4z1'),
  ('+', 'am4z2', 'tender', "They haven't eaten, Mala. Where is my big pot?", 'the close: Amma, looking to the kitchen'),
  ('+', 'rv4z1', 'laughing', "Amma, sit down first!", 'the close: Ravi, laughing and crying'),
  ('+', 'am4z3', 'amused', "Seven years I am sitting.", 'the close: Amma'),
  ('=', 'ph4z1')]),
]
