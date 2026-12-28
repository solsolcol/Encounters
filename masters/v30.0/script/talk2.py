"""v35.0 · THE LANGUAGE I COULDN'T UNDERSTAND: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3.
GRANDMASTER PHO SAYS NOTHING NEW HERE (v26.0: a new line of his is put to Chad before it is voiced). The closing up, the keeping safe, the tug of war and the call keep every order, press and beat they have.
WHAT IT ADDS TO THE STORY: Darren dodges twice before he tells the truth (the shop's luck, the amulet), so that the confession costs him something; what losing time is like (a cup gone cold in his hand); in each ending he answers back: he is a friend, not a patient."""
Z3 = ('bP8FJDHmWVEgXJDitdQd', 'eleven_v3', {})
VOICE = dict(zv=Z3, dr=None, am=None)      # (his and the maker's own: masters/v30.0/voices/prompts.json, read by tools/talk.py's caller below)
import json, os
_P = {r['key']: r for r in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'voices', 'prompts.json'), encoding='utf-8'))}
VOICE['dr'] = (_P['dr52ec1']['voice_id'], _P['dr52ec1']['model'], _P['dr52ec1'].get('settings') or {}); VOICE['am'] = (_P['am52eb1']['voice_id'], _P['am52eb1']['model'], _P['am52eb1'].get('settings') or {})
WHO = dict(zv='ZAVIER', dr='DARREN', am='THE MAKER', ph='GRANDMASTER PHO')
VO = 'zv52o1 zv52o2 zv52o6 zv52k1 zv52k2 zv52k7 zv52k8 zv52c1 zv52c2 zv52ea2 zv52eb2 zv52ec1 zv52ed1'.split()
S = [
 ('open', "THE DOOR (the opening film's end): Darren lets him in", [
  ('=', 'zv52o1'), ('=', 'dr52o1'), ('=', 'zv52o3'), ('=', 'dr52o4'),
  ('+', 'zv52o9', 'amused', "You called me out at this hour to stack chairs?", 'the street: at the door, going in'),
  ('+', 'dr52o9', 'joking', "Free labour what. I pay you in kopi.", 'the street: at the door, letting him past')]),
 ('close', "CLOSING UP (play; each at the thing that is pressed, as today)", [
  ('=', 'dr52o2'), ('=', 'zv52o4'), ('=', 'dr52o5'),
  ('+', 'zv52o10', 'curious', "And now look. What did you do?", 'closing up: as the chairs go up'),
  ('+', 'dr52o10', 'evasive', "Luck, I guess.", 'closing up: he wipes a counter that is clean already'),
  ('=', 'zv52o5'), ('=', 'dr52o6'),
  ('+', 'zv52o11', 'calm', "I've got time.", 'closing up: the amulet by the till'),
  ('+', 'dr52o11', 'awkward', "Another day, okay?", 'closing up: the amulet by the till; he turns away'),
  ('=', 'zv52o6'), ('=', 'dr52o7')]),
 ('turn', "THE TURN (the film): two cups at the one table still down", [
  ('+', 'zv52o12', 'calm', "Okay. The chairs are done. What is it?", 'the turn: at the table'),
  ('+', 'dr52o12', 'nervous', "It's nothing serious. Maybe I'm just tired.", 'the turn: he looks into his cup'),
  ('=', 'dr52o3'),
  ('+', 'zv52o13', 'concerned', "Lose time how? You fall asleep?", 'the turn: to Darren'),
  ('+', 'dr52o13', 'uneasy', "No. I'm standing there making coffee, and then the cup is cold, and I'm still holding it.", 'the turn: to Master Zavier'),
  ('=', 'zv52o7'), ('=', 'dr52o8'), ('=', 'zv52o2'), ('=', 'zv52o8')]),
 ('call', "THE CALL (the film: as it is; one line more as he comes back)", [
  ('=', 'zv52c1'), ('=', 'zv52c2'), ('=', 'zv52c4'), ('=', 'ph52c1'), ('=', 'ph52c2'), ('=', 'zv52c5'), ('=', 'dr52c1'),
  ('+', 'zv52c6', 'gentle', "It's okay. It's gone. Don't get up yet.", 'the call: to Darren, on the floor')]),
 ('sit', "SIT WITH HIM (play)", [
  ('=', 'zv52s1'), ('=', 'dr52s2'), ('=', 'dr52s3'),
  ('+', 'dr52s5', 'embarrassed', "Did I say anything? Just now.", 'sit with him: the glass empty in his hands'),
  ('+', 'zv52s5', 'calm', "You did. A lot.", 'sit with him'),
  ('+', 'dr52s6', 'scared', "What did I say?", 'sit with him'),
  ('+', 'zv52s6', 'serious', "I don't know. I never heard that language before.", 'sit with him'),
  ('=', 'zv52s2'), ('=', 'dr52s1'),
  ('+', 'zv52s7', 'gentle', "Three years, Darren.", 'sit with him: after the confession'),
  ('+', 'dr52s7', 'ashamed', "I know. Every month I told myself, next month. Then the shop got busy.", 'sit with him: he cannot look up'),
  ('=', 'zv52s3'), ('=', 'zv52s4'),
  ('+', 'dr52s8', 'scared', "Bro, don't say it like that.", 'the thread: his hand on his own chest'),
  ('=', 'dr52s4')]),
 ('endA', "A · KEEP IT SAFE TILL PHO IS BACK", [
  ('+', 'zv52ea3', 'calm', "We don't open it, and we don't throw it away. We put it somewhere high and clean, and we wait for Pho.", 'A: as he wraps it'),
  ('+', 'dr52ea3', 'worried', "That's all?", 'A: Darren'),
  ('+', 'zv52ea4', 'calm', "For tonight, that's all.", 'A: the top shelf'),
  ('=', 'ph52ea1'),
  ('+', 'dr52ea4', 'nervous', "Two weeks. What if it comes before that?", 'A: after the voice note'),
  ('+', 'zv52ea5', 'reassuring', "He told it he's coming. It will wait, and so will we.", 'A: to Darren'),
  ('=', 'dr52ea1'),
  ('+', 'zv52ea6', 'gentle', "At least now you've said it.", 'A: to Darren'),
  ('=', 'dr52ea2'), ('=', 'zv52ea1'),
  ('+', 'dr52ea5', 'sleepy', "You're not going home?", 'A: already lying down on the bench'),
  ('+', 'zv52ea7', 'warm', "I'm staying. Pass me that chair.", 'A: to Darren'),
  ('=', 'zv52ea2')]),
 ('endB', "B · CALL THE MAN WHO MADE IT", [
  ('+', 'dr52eb2', 'nervous', "What do I even tell him? It's been three years.", 'B: his phone in his hand'),
  ('+', 'zv52eb3', 'calm', "Start with sorry.", 'B: to Darren'),
  ('=', 'am52eb1'),
  ('+', 'dr52eb3', 'relieved', "He wasn't angry at all.", 'B: the call ended'),
  ('+', 'zv52eb4', 'warm', "He sounded happy to hear from you.", 'B: to Darren'),
  ('=', 'ph52eb1'), ('=', 'zv52eb1'),
  ('+', 'zv52eb5', 'embarrassed', "Darren. Pho wants to settle it first. Before you go.", 'B: the phone still in his hand'),
  ('+', 'dr52eb4', 'confused', "But I just told him Saturday.", 'B: Darren'),
  ('+', 'zv52eb6', 'ashamed', "I know. I should have asked Pho before you called.", 'B: to Darren'),
  ('=', 'dr52eb1'), ('=', 'am52eb2'), ('=', 'zv52eb2')]),
 ('endC', "C · THROW IT AWAY", [
  ('+', 'zv52ec6', 'firm', "You don't want it anymore, right? Then we throw it. Tonight.", 'C: at the back door'),
  ('+', 'dr52ec4', 'unsure', "Can, ah? Just like that?", 'C: in the lane, the amulet in his hand'),
  ('=', 'dr52ec1'), ('=', 'dr52ec2'), ('=', 'zv52ec2'), ('=', 'zv52ec3'), ('=', 'ph52ec1'), ('=', 'zv52ec4'), ('=', 'dr52ec3'),
  ('+', 'dr52ec5', 'weak', "The moment the lid closed, bro. The very moment.", 'C: on the bench'),
  ('+', 'zv52ec7', 'ashamed', "I know. I saw. I'm sorry.", 'C: beside him'),
  ('=', 'zv52ec5'), ('=', 'zv52ec1')]),
 ('endD', "D · CHALLENGE IT", [
  ('=', 'zv52ed0'), ('=', 'dr52ed1'),
  ('+', 'zv52ed3', 'proud', "I think so. Close up. Go home and sleep.", 'D: the café still again'),
  ('+', 'dr52ed3', 'unsure', "You sure? Pho said don't fight it.", 'D: Darren'),
  ('+', 'zv52ed4', 'confident', "I'm sure.", 'D: to Darren, his bag on his shoulder already'),
  ('=', 'dr52ed2'), ('=', 'zv52ed2'), ('=', 'ph52ed1'), ('=', 'ph52ed2'),
  ('+', 'dr52ed4', 'weak', "You said you were sure.", 'D: Darren, his eyes his own again'),
  ('+', 'zv52ed5', 'ashamed', "I know.", 'D: beside him on the floor'),
  ('=', 'zv52ed1')]),
]
