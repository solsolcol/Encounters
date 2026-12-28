"""v35.0 · THE HANDS THAT MOVED: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the scripts before it.
A full hall at the evening chant: everybody here whispers. What the chapter lacked is that he has to say something to somebody afterwards, and lies. The fight with his own hands and every press stay as they are; nobody here knows better than he does, and nobody is unkind.
WHAT IT ADDS TO THE STORY: the woman beside him is kind to him the whole evening, has seen his hands, and he cannot tell her. (A cold reader has been through it, 28 Dec 2026: nearly every new line is said otherwise since.)"""
CH = 'e3c2'; V = ('eleven_v3', {})
VOICE = dict(z2=('bP8FJDHmWVEgXJDitdQd',) + V, lw=('OSCkDOqeWrrCkMiFPGB3',) + V, ya=('wMBr6SfqQVuOqplK01NE',) + V)
AS = dict(lw2h='whispers', lw2s='whispers', lw2A='whispers', lw2D='whispers', ya='whispers')      # (outside, on the steps, she may speak)
WHO = dict(z2='ZAVIER', lw='THE WOMAN BESIDE HIM', ya='YAI, THE GRANDMOTHER IN FRONT')
VO = 'z2pro1 z2pro2 z2pro3 z2pro4 z2pro5 z2pro6 z2arrive z2A1 z2B1 z2C1 z2D1 z2close z2next z2A z2B z2C z2D'.split()
S = [
 ('open', "ANOTHER YANT, THEN ANOTHER (the opening film)", [
  ('=', 'z2pro1'), ('=', 'z2pro2'), ('=', 'z2pro3'), ('=', 'z2pro4'), ('=', 'z2pro5'), ('=', 'z2pro6')]),
 ('hall', "THE HALL (play): the chant has begun; he finds a place in the rows", [
  ('=', 'z2arrive'), ('=', 'z2join'),
  ('+', 'lw2h1', 'kind', "Nong. Page twelve.", 'play, the hall: the woman beside him, moving her mat a little; her finger on his book'),
  ('+', 'z2h1', 'whispers', "Khop khun krap.", 'play, the hall: kneeling down'),
  ('=', 'z2kneel'), ('=', 'z2slip1'), ('=', 'lw2what'), ('=', 'z2slip2'), ('=', 'yai2dance'),
  ('+', 'lw2s1', 'worried', "Shh. I don't know.", 'play, the hall: the woman beside him, to Yai'),
  ('=', 'z2peak')]),
 ('endA', "A · HE FORCES IT DOWN", [
  ('=', 'z2A1'), ('=', 'lw2look'),
  ('+', 'z2A2', 'whispers', "Okay, okay. My hand cramp only.", 'ending A: his hands under his thighs'),
  ('+', 'lw2A1', 'kind', "Put your hands down, na. Just listen.", 'ending A: the woman')]),
 ('endB', "B · HE GOES OUT", [
  ('=', 'z2B1'),
  ('+', 'lw2B1', 'concerned', "Nong! Your shoes! You not well?", 'ending B: the woman, who has come out after him to the steps'),
  ('+', 'z2B2', 'embarrassed', "No, no. Very hot in there.", 'ending B: on the steps, barefoot'),
  ('+', 'lw2B2', 'kind', "Smell this, na. Feel better.", 'ending B: the woman, her little inhaler held out')]),
 ('endC', "C · HE LETS IT RUN", [
  ('=', 'lw2pull'), ('=', 'z2C1'),
  ('+', 'yai2C1', 'scolding', "Nong, stop. People chanting.", 'ending C: Yai, the boy behind her'),
  ('+', 'z2C2', 'panicking', "Sorry, Auntie. I can't stop it.", 'ending C')]),
 ('endD', "D · HE KEEPS STILL", [
  ('=', 'z2D1'),
  ('+', 'z2D2', 'hesitant', "Sorry... is there somebody here I can ask?", 'ending D: to the woman, as people get up and roll their mats'),
  ('+', 'lw2D1', 'gentle', "About your hands?", 'ending D: the woman'),
  ('+', 'z2D3', 'embarrassed', "...Never mind.", 'ending D')]),
 ('close', "THE CLOSE (every ending)", [
  ('=', 'z2close'), ('=', 'z2next')]),
]
