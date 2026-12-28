"""v35.0 · THE PIECES THAT ANSWERED: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it.
Three shopkeepers talk to him in this chapter and he hardly answers one of them (five answers in 78 lines): here he does. No prices, no claims, nobody blamed; what he holds and feels, the presses and the four answers stay as they are.
WHAT IT ADDS TO THE STORY: the old woman of the Yin shop minds who the girl was; his friend at Golden Mile has been worried about him, and he is too shy to say why; the tea uncle has watched him hold things, and says what he sees; and after the twenty minutes he asks the one question anybody would ask."""
CH = 'e3c4'; V = ('eleven_v3', {})
VOICE = dict(z4=('bP8FJDHmWVEgXJDitdQd',) + V, yk=('v2NF9R77fF8wZRdbGYTg',) + V, ow=('rTCcr5snLtTho4KbH96N',) + V, to=('zkPxBj0FiB6fKlz0dJBS',) + V)
AS = dict(yk='an old woman, soft and slow', to='an old uncle')      # (how each of these two voices was asked for in every line of today: the same person needs the same words)
WHO = dict(z4='ZAVIER', mk='THE MONK', yk='THE KEEPER OF THE YIN SHOP', ow='THE SHOP OWNER AT GOLDEN MILE', sm='HIS STAFF MAN', to='THE TEA UNCLE IN CHINATOWN')
VO = 'z4pro1 z4pro2 z4pro3 z4pro4 z4look1 z4look2 z4look3 z4tem1 z4tem2 z4han0 z4hide z4tray0 z4A1 z4A2 z4A3 z4A4 z4B2 z4B3 z4B4 z4C2 z4C3 z4C4 z4D3 z4D4 z4A z4B z4C z4D'.split()
S = [
 ('open', "THE TOP FLOOR (the opening film)", [
  ('=', 'z4pro1'), ('=', 'z4pro2'), ('=', 'z4pro3'), ('=', 'z4pro4')]),
 ('yin', "THE YIN SHOP (play)", [
  ('=', 'yk4hello'),
  ('+', 'z4y1', 'startled', "Sorry, Auntie. I didn't see you there.", 'play, the Yin shop: she sits so still behind her counter'),
  ('=', 'z4look1'), ('=', 'z4look2'), ('=', 'z4look3'),
  ('+', 'z4y2', 'hesitant', "Auntie, who is she?", 'play, the Yin shop: of the photograph with fresh flowers under it'),
  ('=', 'yk4show'),
  ('+', 'z4y3', 'quiet', "What was her name?", 'play, the Yin shop'),
  ('+', 'yk4y1', 'sad', "Her family asked me not to say.", 'play, the Yin shop: the keeper'),
  ('=', 'z4ask'), ('=', 'yk4gentle'), ('=', 'z4numb'), ('=', 'z4cold'), ('=', 'z4beside'),
  ('+', 'yk4y2', 'firm', "Enough. Put her down.", 'play, the Yin shop: the keeper, who has seen his arm shake'),
  ('=', 'z4yin'), ('=', 'yk4heard'),
  ('+', 'yk4y3', 'gentle', "Most people only ask what she can do for them.", 'play, the Yin shop: the keeper, closing the box'),
  ('=', 'yk4merit')]),
 ('merit', "THE MERIT (the film)", [
  ('=', 'z4tem1'), ('=', 'z4dedicate'), ('=', 'mk4yatha'), ('=', 'z4tem2')]),
 ('hanuman', "THE GOLDEN MILE SHOP (play)", [
  ('=', 'z4han0'), ('=', 'ow4hello'), ('=', 'z4fine'),
  ('+', 'ow4h1', 'concerned', "You ran off like that. I even told my wife about you.", 'play, Golden Mile: the owner'),
  ('+', 'z4h1', 'embarrassed', "Paiseh, Uncle. I didn't know what to say.", 'play, Golden Mile'),
  ('=', 'ow4new'),
  ('+', 'z4h2', 'wary', "I see only, ah. I'm not holding anything.", 'play, Golden Mile: his hands behind him'),
  ('+', 'ow4h2', 'laughing', "See only, see only. Come.", 'play, Golden Mile: the owner'),
  ('=', 'z4roar'), ('=', 'z4urge'), ('=', 'ow4ok'), ('=', 'z4go')]),
 ('runout', "THE CORRIDOR (the film)", [
  ('=', 'sm4what'),
  ('+', 'ow4h3', 'worried', "I don't know. He only touched it.", 'film, the corridor: the owner, behind him'),
  ('=', 'z4hide')]),
 ('tea', "THE CHINATOWN SHOP (play)", [
  ('=', 'z4tray0'), ('=', 'to4hello'),
  ('+', 'z4t1', 'joking', "I only come for the tea, Uncle.", 'play, Chinatown: sitting down'),
  ('+', 'to4t1', 'laughing', "Good! Tea I have plenty.", 'play, Chinatown: the uncle, pouring'),
  ('=', 'to4notice'), ('=', 'z4sense'),
  ('+', 'to4t2', 'kind', "Other people, they look at the piece. You go quiet, like somebody is talking to you.", 'play, Chinatown: the uncle'),
  ('=', 'to4tray'), ('=', 'z4lersi'), ('=', 'to4lersi'), ('=', 'z4wess'), ('=', 'to4wess'), ('=', 'z4naga'), ('=', 'to4naga'), ('=', 'to4unknown'), ('=', 'z4feel'), ('=', 'to4clock')]),
 ('endA', "A · HE OPENS HIMSELF ALL THE WAY", [
  ('=', 'z4A1'), ('=', 'z4A1b'), ('=', 'to4A1'), ('=', 'z4A2b'), ('=', 'to4A3'),
  ('+', 'z4A5', 'frightened', "What did I say?", 'ending A: on the floor, against the counter'),
  ('+', 'to4A4', 'shaken', "I don't know. I never heard that kind of language.", 'ending A: the uncle'),
  ('=', 'to4A2'), ('=', 'z4A2'), ('=', 'z4A3'), ('=', 'z4A4')]),
 ('endB', "B · HE TAKES IT HOME", [
  ('=', 'z4B1'), ('=', 'to4B1'), ('=', 'z4B1b'), ('=', 'z4B2'), ('=', 'z4B3'), ('=', 'z4B5'),
  ('+', 'to4B3', 'worried', "Wah, your eyes. You didn't sleep?", 'ending B: the uncle at his door, his keys in his hand'),
  ('+', 'z4B6', 'tired', "It hums, Uncle. The whole night.", 'ending B: he holds the bag out, away from himself'),
  ('=', 'to4B2'), ('=', 'z4B4')]),
 ('endC', "C · HE PUTS IT DOWN", [
  ('=', 'z4C1'), ('=', 'to4C1'), ('=', 'to4C2'), ('=', 'z4C2'), ('=', 'z4C3'), ('=', 'z4C4')]),
 ('endD', "D · HE ASKS FOR A TEACHER", [
  ('=', 'z4D1'), ('=', 'to4D1'), ('=', 'z4D2'), ('=', 'to4D2'), ('=', 'z4D5'), ('=', 'to4D3'), ('=', 'z4D3'), ('=', 'z4D4')]),
]
