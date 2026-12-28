"""v35.0 · THE LOVE SPELL THAT FOLLOWED ME HOME: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3.
GRANDMASTER PHO SAYS NOTHING NEW HERE (v26.0: a new line of his is put to Chad before it is voiced). The looking in the room, the bowl, the night and the thread keep every order, press and beat they have.
WHAT IT ADDS TO THE STORY: Grace answers for herself (she defends him, she does not remember what she asked of her friend, she is afraid he will know); Marcus is a friend and nothing else, tired and faithful; Zavier asks on the stairs what anybody would ask; and in the morning one hears how she slept. Nothing is said of what the man did to her but what the case says."""
import json, os
Z3 = ('bP8FJDHmWVEgXJDitdQd', 'eleven_v3', {})
_R = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'voices', 'prompts.json'), encoding='utf-8')); _P = {r['key']: r for r in _R} if isinstance(_R, list) else _R
_v = lambda k: (_P[k].get('voice_id') or _P[k].get('voice'), _P[k]['model'], _P[k].get('settings') or {})
VOICE = dict(zv=Z3, gr=_v('gr51c1'), mk=_v('mk51c1')); WHO = dict(zv='ZAVIER', gr='GRACE', mk='MARCUS', ph='GRANDMASTER PHO')
VO = 'zv51o1 zv51o2 zv51o3 zv51r1 zv51r2 zv51r3 zv51r4 zv51r6 zv51c1 zv51c2 zv51h1 zv51n1 zv51n2 zv51n3 zv51n4 zv51B2 zv51C2 zv51w2'.split()
S = [
 ('open', "THE SHOPHOUSE (the opening film)", [
  ('=', 'zv51o1'), ('=', 'zv51o2'), ('=', 'mk51o1'), ('=', 'ph51o1'),
  ('~', "THE STAIRS, Marcus ahead, Grandmaster Pho between them"),
  ('+', 'zv51o4', 'calm', "How long has she been like this?", 'the opening, the stairs: to Marcus, low'),
  ('+', 'mk51o3', 'worried', "A month, maybe. She comes to work, she looks at her phone, she goes home. She doesn't tell me things anymore.", 'the opening, the stairs: over his shoulder'),
  ('+', 'zv51o5', 'concerned', "Does she know why we're here?", 'the opening, the stairs'),
  ('+', 'mk51o4', 'uneasy', "I told her you're friends of mine.", 'the opening, the stairs: he stops before the last step'),
  ('=', 'mk51o2'), ('=', 'gr51o1'),
  ('+', 'gr51o2', 'embarrassed', "I wanted to clean up. I don't know where the time went.", 'the opening, the landing: she steps back to let them in'),
  ('=', 'zv51o3')]),
 ('room', "HER ROOM (play; each at the thing that is looked at, as today)", [
  ('=', 'zv51r1'), ('=', 'ph51r1'),
  ('+', 'gr51r4', 'defensive', "It's only him. He's just checking on me.", 'play, the room: after he has looked at her phone'),
  ('=', 'zv51r2'), ('=', 'ph51r2'), ('=', 'zv51r3'),
  ('+', 'mk51r3', 'worried', "Grace, did you eat today?", 'play, the room: after he has looked at her hands'),
  ('+', 'gr51r5', 'annoyed', "I'm fine, Marcus.", 'play, the room: to Marcus, not looking at him'),
  ('=', 'ph51r3'), ('=', 'zv51r4'), ('=', 'ph51r4'), ('=', 'zv51r5'), ('=', 'gr51r1'), ('=', 'mk51r1'),
  ('+', 'gr51r6', 'defensive', "I didn't change.", 'play, the room: to Marcus'),
  ('+', 'mk51r4', 'sad', "You made me promise. You said, don't let me go back to him.", 'play, the room: to Grace'),
  ('+', 'gr51r7', 'confused', "...I said that?", 'play, the room: she looks at him for the first time'),
  ('=', 'zv51r6'), ('=', 'gr51r2'),
  ('+', 'gr51r8', 'anxious', "He's waiting for me.", 'play, the room: standing, the first time'),
  ('+', 'zv51r7', 'gentle', "Let him wait five minutes.", 'play, the room: to Grace, the first time she stands'),
  ('=', 'mk51r2'), ('=', 'ph51r5'), ('=', 'gr51r3')]),
 ('keepsake', "THE KEEPSAKE (the film): his open hand, and a silence", [
  ('=', 'ph51k1'),
  ('+', 'gr51k1', 'frightened', "If I give it to you, he'll know.", 'film, the keepsake: the packet in both her hands'),
  ('+', 'mk51k1', 'gentle', "I'm right here, okay? I'm not going anywhere.", 'film, the keepsake: from where he stands, across the room'),
  ('=', 'ph51k2')]),
 ('cord', "THE CORD (the film): it is over, and she is tired and herself", [
  ('=', 'ph51c1'), ('=', 'gr51c2'),
  ('+', 'gr51c3', 'embarrassed', "Did I say anything stupid?", 'film, the cord: to Marcus, wiping her face'),
  ('+', 'mk51c2', 'amused', "You said you were fine. About ten times.", 'film, the cord: to Grace'),
  ('=', 'zv51c1'),
  ('+', 'gr51c4', 'hesitant', "He'll call again tomorrow.", 'film, the cord: the phone face down before her'),
  ('+', 'zv51c3', 'kind', "Then let it ring. Call Marcus.", 'film, the cord: to Grace'),
  ('=', 'ph51c2'), ('=', 'ph51c3'), ('=', 'mk51c1'), ('=', 'gr51c1'), ('=', 'ph51c4'), ('=', 'ph51c5'), ('=', 'zv51c2')]),
 ('barrier', "THE THREAD (the film; every ending comes through it)", [
  ('=', 'ph51x1'),
  ('+', 'zv51x2', 'scared', "To find out who? Me?", 'film, the barrier: to the phone'),
  ('=', 'ph51x2'),
  ('+', 'zv51x3', 'pained', "Okay. I've got it. I'm sitting down.", 'film, the barrier: the thread in his hand'),
  ('=', 'ph51x3'), ('=', 'ph51x4'), ('=', 'ph51x5'), ('=', 'zv51x1'), ('=', 'ph51x6')]),
 ('endA', "A · CALL HIM AT ONCE", [
  ('=', 'ph51A1'), ('=', 'zv51A1'), ('=', 'ph51A2'),
  ('+', 'zv51A2', 'pained', "I'm listening, Master.", 'ending A: on the phone'),
  ('=', 'ph51A3')]),
 ('endB', "B · LET HIM SLEEP", [
  ('=', 'zv51B1'), ('=', 'zv51B2'),
  ('+', 'zv51B5', 'pained', "Ten more minutes. If it doesn't stop, then I'll call.", 'ending B: on the sofa, to himself; the clock behind him'),
  ('+', 'zv51B6', 'exhausted', "...Okay. Okay. I'm calling.", 'ending B: he feels for the phone'),
  ('=', 'ph51B1'), ('=', 'zv51B3'), ('=', 'ph51B2'), ('=', 'zv51B4'), ('=', 'ph51B3'), ('=', 'ph51B4')]),
 ('endC', "C · IT'S ONLY A MIGRAINE", [
  ('=', 'zv51C1'),
  ('+', 'zv51C4', 'irritated', "Too little sleep, too much coffee. Take two and lie down.", 'ending C: at the sink, to himself'),
  ('=', 'zv51C2'), ('=', 'ph51C1'), ('=', 'zv51C3'), ('=', 'ph51C2'), ('=', 'ph51C3')]),
 ('endD', "D · GO AND SEE WHO IT IS", [
  ('=', 'zv51D1'),
  ('+', 'zv51D3', 'angry', "You want to know who helped her? Come and look at me, then.", 'ending D: to the dark window'),
  ('=', 'ph51D1'), ('=', 'zv51D2'), ('=', 'ph51D2'), ('=', 'ph51D3'), ('=', 'ph51D4')]),
 ('dawn', "BREAKFAST (every ending's last scene)", [
  ('=', 'ph51w1'), ('=', 'zv51w1'), ('=', 'ph51w2'), ('=', 'ph51w3'),
  ('+', 'mk51w1', 'relieved', "Morning. Just to tell you, she slept. The whole night. She's eating toast in front of me now. She says thank you, to both of you.", 'the dawn: a voice note from Marcus, out of the phone on the table'),
  ('=', 'zv51w2')]),
]
