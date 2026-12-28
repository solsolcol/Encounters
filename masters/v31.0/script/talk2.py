#!/usr/bin/env python3
"""v35.0 · THE HOTEL CHAPTER'S TALK, WRITTEN AGAIN WHOLE (Chad's R300 and R301, 28 Dec 2026: "ep 5 chp 5 works and feels like until dawn is because i asked for fuller dialogue to feel more like a movie"; docs/V35.0-WHAT-MAKES-A-FILM.md).
THE RULES, the finale's own (masters/v33.0/script/v2.py): a person reacts before they answer; says what they are talking about; gives the reason; each line grows out of the one before; ONLY THIS NIGHT, nobody's past made up (R55); strictly friends (R37); the case file's own sentences wherever he tells it.
AND THE OLDER CHAPTERS' (R241, R242): every line there today stands word for word, in its order ('=' below); what is new is laid round it ('+'). The game in the corridor keeps its calls as they are; no rule, press or choice changes.
WHAT IT ADDS TO THE STORY: Desmond and Auntie Lily are met before anything happens (the keys in the hall); Pim knows something and never says it; he is hurt and it stays; in each ending somebody answers him.
  python3 -I masters/v31.0/script/talk2.py            the whole talk as a script, to be read aloud
  python3 -I masters/v31.0/script/talk2.py --json     talk2.json: every scene in its order, for whoever voices it and whoever shoots it
Each: ('=', key) or ('+', key, tag, words, where). Speakers by the key's first two letters: zv Master Zavier, ds Desmond, ly Auntie Lily, pm Pim, vn a man of the group."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__))
S = [
 ('open', "THE HALL, before anybody goes up (new: between the glass and the lift). He has the group's keys; Desmond, Auntie Lily and two more aunties with their bags; Pim behind the counter", [
  ('=', 'zv53o1'), ('=', 'zv53o2'),
  ('+', 'zv53o4', 'calm', "Okay everybody, your keys are here. Breakfast is from six, and the van leaves at six thirty.", 'the opening: in the hall, to the group'),
  ('+', 'ly53o1', 'complaining playfully', "Six thirty! Aiyo, so early. I'm an old lady, you know.", 'the opening: in the hall, taking her key'),
  ('+', 'zv53o5', 'amused', "You said that yesterday, Auntie. And you were the first one down.", 'the opening: in the hall, to Auntie Lily'),
  ('+', 'ly53o2', 'laughing', "Breakfast is free what. Of course I come down first.", 'the opening: in the hall, going to the lift'),
  ('+', 'pm53o1', 'polite', "Two more key. Three oh four. And... five oh eight.", 'the opening: at the counter, the last two keys'),
  ('+', 'ds53o1', 'cheerful', "Fifth floor? Okay, I'll take that one. Nice and quiet up there.", 'the opening: at the counter, taking 508'),
  ('+', 'pm53o2', 'hesitant', "It's the last room. Sorry.", 'the opening: at the counter; she does not let go of the key at once'),
  ('+', 'ds53o2', 'friendly, puzzled', "Sorry for what? It's got a bed, right?", 'the opening: at the counter'),
  ('+', 'pm53o3', 'quietly', "Two bed.", 'the opening: at the counter'),
  ('+', 'ds53o3', 'cheerful', "Then it's perfect. Good night, brother. If I'm not down by six fifteen, come and bang on my door.", 'the opening: walking backwards to the lift'),
  ('+', 'zv53o6', 'warm', "Okay. Good night, Desmond.", 'the opening: in the hall'),
  ('=', 'zv53o3')]),
 ('room', "HIS ROOM (play: as it is)", [('=', 'zv53r1')]),
 ('knock', "HIS DOOR, Desmond in the corridor (play: said while they stand there)", [
  ('=', 'ds53k1'),
  ('+', 'zv53k2', 'concerned', "Desmond? Slow down. What do you mean, weird?", 'at his door, to Desmond'),
  ('+', 'ds53k2', 'embarrassed, shaken', "I don't know how to say it. You'll laugh at me.", 'at his door'),
  ('+', 'zv53k3', 'calm', "I won't laugh.", 'at his door'),
  ('+', 'ds53k3', 'frightened, low', "It's like somebody is standing right behind me. The whole time. I turn around, and there's nobody.", 'at his door'),
  ('=', 'zv53k1')]),
 ('up', "THE LIFT, GOING UP (play)", [
  ('=', 'zv53u1'), ('=', 'ds53u1'),
  ('+', 'zv53u2', 'serious', "Did you see anything?", 'in the lift going up'),
  ('+', 'ds53u3', 'uneasy', "No. That's the worst part. If I saw something, at least I'd know what it was.", 'in the lift going up'),
  ('+', 'zv53u3', 'calm', "And the room itself? Lights, water, everything okay?", 'in the lift going up'),
  ('+', 'ds53u4', 'baffled', "Everything's okay. It's a nice room, you know. That's what I cannot understand.", 'in the lift going up'),
  ('=', 'ds53u2'),
  ('+', 'zv53u4', 'reassuring', "You did the right thing.", 'in the lift, the doors open on the fifth floor')]),
 ('fifth', "THE CORRIDOR, two metres short of 508 (play)", [
  ('=', 'ds53f1'),
  ('+', 'zv53f1', 'serious', "Stay behind me. And if I tell you to go, you go. Don't wait for me.", 'before the door of 508'),
  ('+', 'ds53f2', 'nervous', "Why would you tell me to go?", 'before the door of 508'),
  ('+', 'zv53f2', 'quietly', "Just stay behind me.", 'before the door of 508')]),
 ('door', "THE DOOR OPENS (the film; the blow, the chant through him, his first breath; then, he is hurt and it stays on him)", [
  ('=', 'zv53e1'), ('=', 'zv53d1'), ('=', 'zv53d2'), ('=', 'ds53d1'),
  ('+', 'ds53d2', 'panicking', "Are you hurt? Can you stand? Hold on to me.", 'the door film: Desmond pulling him up'),
  ('+', 'zv53d3', 'breathless, urgent', "Don't look inside.", 'the door film'),
  ('+', 'ds53d3', 'terrified', "I'm not looking. I'm not looking!", 'the door film'),
  ('+', 'zv53d4', 'urgent, low', "The lift. Go.", 'the door film, into the retreat')]),
 ('lift', "THE LIFT, GOING DOWN (the film: two men in a lit box, nobody else)", [
  ('=', 'zv53l1'), ('=', 'ds53l1'), ('=', 'zv53l2'),
  ('+', 'ds53l2', 'shaken', "I was sitting on that bed, you know. I even took my shoes off.", 'the lift going down'),
  ('+', 'zv53l3', 'serious', "Did you say anything in there? Touch anything?", 'the lift going down'),
  ('+', 'ds53l3', 'frightened, defensive', "No! I only said, wah, so cold. That's all. Is that bad?", 'the lift going down'),
  ('+', 'zv53l4', 'calm', "No. That's not bad.", 'the lift going down'),
  ('+', 'ds53l4', 'worried', "Then why is your hand shaking?", 'the lift going down; he looks down at it, we do not'),
  ('+', 'zv53l5', 'out of breath, honest', "It hit me harder than I thought. Give me a minute.", 'the lift going down'),
  ('+', 'ds53l5', 'gently', "Take your time. ...My bag is still inside.", 'the lift going down'),
  ('+', 'zv53l6', 'tired, firm', "Leave it. We'll ask the hotel.", 'the lift, the doors open on the hall')]),
 ('endA', "A · THEY CHANGE THE ROOM. At the counter; she has the other key in her hand before he has finished asking", [
  ('=', 'zv53A1'),
  ('=', 'pm53A1'),
  ('+', 'ds53A6', 'incredulous', "You're not going to ask us what's wrong with it?", 'A: at the counter, to Pim'),
  ('+', 'pm53A3', 'careful', "You sleep there already? Or not yet?", 'A: at the counter, to Desmond'),
  ('+', 'ds53A7', 'puzzled', "Not yet. I only sat down on the bed.", 'A: at the counter'),
  ('+', 'pm53A5', 'relieved', "Okay. Good.", 'A: at the counter'),
  ('+', 'ds53A15', 'uneasy', "Why is that good?", 'A: at the counter; she does not answer it'),
  ('=', 'pm53A2'),
  ('+', 'ds53A16', 'puzzled', "Tomorrow? He can't go up and get it now?", 'A: at the counter'),
  ('+', 'pm53A4', 'quietly, firm', "Tomorrow. When the sun is up.", 'A: at the counter'),
  ('=', 'ds53A1'), ('=', 'zv53A2'),
  ('+', 'ds53A8', 'relieved, half joking', "Good. Because I'm not going with you.", 'A: walking to the lift'),
  ('~', "ROOM 214. Desmond on the edge of the bed, shoes on"),
  ('+', 'ds53A9', 'nervous', "Can you check this one first?", 'A: room 214'),
  ('+', 'zv53A8', 'calm', "I already did. When we came in.", 'A: room 214'),
  ('+', 'ds53A10', 'anxious', "And?", 'A: room 214'),
  ('+', 'zv53A9', 'warm, amused', "The aircon is noisy. That's all that's wrong with it.", 'A: room 214'),
  ('+', 'ds53A11', 'curious', "I thought you'd do something. You know, chase it out.", 'A: room 214'),
  ('+', 'zv53A10', 'thoughtful', "It's not hurting anybody, as long as nobody goes in.", 'A: room 214'),
  ('=', 'ds53A2'), ('=', 'zv53A3'),
  ('+', 'ds53A12', 'sheepish', "Can I leave the light on?", 'A: room 214, Zavier at the door'),
  ('+', 'zv53A11', 'warm, honest', "Leave it on. I'm leaving mine on too.", 'A: room 214, the door closing'),
  ('~', "HIS WINDOW"), ('=', 'zv53A4'),
  ('~', "DAWN, by the little house"),
  ('+', 'ds53A13', 'cheerful', "I slept like a baby, you know.", 'A: dawn'),
  ('+', 'zv53A12', 'warm', "You look better. Did you get your bag?", 'A: dawn'),
  ('+', 'ds53A14', 'amused, uneasy', "The boy brought it down. He put it on the floor and ran. Didn't even wait for a tip.", 'A: dawn'),
  ('=', 'ds53A4'), ('=', 'zv53A5'), ('=', 'ds53A5'), ('=', 'zv53A6')]),
 ('endB', "B · HE TELLS EVERYBODY. The counter, then the telephone comes out before he has thought", [
  ('=', 'zv53A1'), ('=', 'pm53A1'),
  ('+', 'ds53B2', 'uneasy', "You're telling everybody? Now?", 'B: at the counter, seeing him type'),
  ('+', 'zv53B3', 'tense', "They should know. What if it comes down here?", 'B: at the counter, typing'),
  ('+', 'ds53B3', 'doubtful', "Brother, it's past midnight. They're all asleep. Nobody felt anything.", 'B: at the counter'),
  ('+', 'zv53B4', 'anxious, decided', "They can at least wear their amulets.", 'B: at the counter; he sends it'),
  ('~', "HIS ROOM. The answers"),
  ('=', 'ly53B1'), ('=', 'vn53B1'),
  ('+', 'vn53B2', 'panicky', "Brother, is it serious? Should we all change hotel?", 'B: another voice note'),
  ('+', 'zv53B5', 'flustered', "No, no. Nobody needs to change hotel. Please, everybody, go back to sleep.", 'B: into his phone'),
  ('=', 'ly53B2'),
  ('+', 'zv53B6', 'reassuring', "Auntie, there's nothing on this floor. You're safe here.", 'B: at his door'),
  ('+', 'ly53B5', 'frightened, reasonable', "Then why did you tell us to wear our amulets?", 'B: at his door'),
  ('+', 'zv53B7', 'caught out, gentle', "...Okay. Let's go down. I'll sit with you.", 'B: at his door'),
  ('~', "THE HALL, past midnight"),
  ('=', 'pm53B1'),
  ('+', 'zv53B8', 'embarrassed', "Thank you. I'm sorry about all this.", 'B: the hall, to Pim'),
  ('+', 'pm53B2', 'dry, tired', "Now everybody awake.", 'B: the hall'),
  ('+', 'ds53B4', 'sleepy, amused', "I was finally sleeping, you know. Then my phone went off twenty times.", 'B: the hall, coming out of the lift in his slippers'),
  ('+', 'ly53B6', 'pleading', "Brother, do something for us lah. Then maybe I can sleep.", 'B: the hall, on the sofa'),
  ('=', 'ly53B4'), ('=', 'ds53B1'),
  ('~', "DAWN"), ('=', 'ly53B3'),
  ('+', 'zv53B9', 'regretful, warm', "You're right, Auntie. I should have said it in Singapore. Not in the middle of the night.", 'B: dawn'),
  ('+', 'ly53B7', 'teasing', "In Singapore I would have brought three.", 'B: dawn, going to the van'),
  ('=', 'zv53B2')]),
 ('endC', "C · HE GOES BACK TO ASK IT. In the lift, its doors open on the hall", [
  ('=', 'ds53C1'),
  ('+', 'zv53C8', 'earnest', "I just want to talk to it.", 'C: in the lift'),
  ('+', 'ds53C2', 'disbelieving', "Talk to it? It just threw you across the corridor!", 'C: in the lift'),
  ('+', 'zv53C9', 'thoughtful', "Maybe nobody ever asked it what it wants.", 'C: in the lift'),
  ('+', 'ds53C3', 'pleading', "It wants us out. You said so yourself.", 'C: in the lift, half out of it'),
  ('+', 'zv53C10', 'calm', "Five minutes.", 'C: in the lift'),
  ('=', 'zv53C1'),
  ('~', "THE FIFTH FLOOR. He walks to it alone, his hands where it can see them"),
  ('+', 'zv53C11', 'softly', "It's only me. I came alone.", "C: near 508's open door"),
  ('=', 'zv53C2'),
  ('+', 'zv53C12', 'gently', "If somebody hurt you in here... I can ask my teacher to help you.", 'C: in 508, after he has waited for an answer'),
  ('=', 'zv53C5'), ('=', 'zv53g7'), ('=', 'zv53g8'),
  ('~', "THE HALL. He comes out of the lift holding the wall"),
  ('+', 'ds53C4', 'alarmed', "Brother! Sit down, sit down. What happened?", 'C: the hall'),
  ('+', 'zv53C13', 'winded', "Give me a second.", 'C: the hall, sitting down'),
  ('+', 'ds53C5', 'hushed', "Did it say anything?", 'C: the hall'),
  ('+', 'zv53C14', 'shaken', "It screamed.", 'C: the hall'),
  ('=', 'pm53C1'), ('=', 'zv53C3'), ('=', 'zv53C6'), ('=', 'zv53C4'), ('=', 'zv53C7')]),
 ('endD', "D · HE GOES BACK TO CLEAR IT. In the lift", [
  ('=', 'ds53D1'),
  ('+', 'zv53D10', 'proud, stubborn', "I've been doing this for ten years. I'm not going to run from a hotel room.", 'D: in the lift'),
  ('+', 'ds53D2', 'exasperated', "Nobody said you ran! You got me out. That's enough.", 'D: in the lift'),
  ('+', 'zv53D11', 'stubborn', "And tomorrow somebody else sleeps in there?", 'D: in the lift'),
  ('+', 'ds53D3', 'pleading', "Then tell them to lock it!", 'D: in the lift, half out of it'),
  ('=', 'zv53D1'),
  ('~', "508. He walks in as if it were his"),
  ('=', 'zv53D2'),
  ('+', 'zv53D12', 'challenging', "That's it? You had so much to say just now.", 'D: in 508, into the dark'),
  ('=', 'zv53D9'), ('=', 'zv53g6'), ('=', 'zv53g5'),
  ('~', "THE HALL"),
  ('=', 'ds53D4'), ('=', 'zv53D4'),
  ('+', 'ds53D6', 'upset', "I told you. I told you, don't go!", 'D: the hall'),
  ('+', 'zv53D13', 'ashamed', "I know.", 'D: the hall'),
  ('+', 'ds53D7', 'quietly', "Did you clear it?", 'D: the hall'),
  ('+', 'zv53D14', 'defeated', "No.", 'D: the hall'),
  ('=', 'pm53D1'),
  ('~', "THE NEXT MORNING, by the van"),
  ('=', 'ds53D5'), ('=', 'zv53D5'),
  ('+', 'ds53D8', 'gently', "You don't have to act in front of me, you know.", 'D: the next morning'),
  ('+', 'zv53D15', 'rueful', "...My back hurts.", 'D: the next morning'),
  ('+', 'ds53D9', 'warm', "Give me your bag.", 'D: the next morning'),
  ('=', 'zv53D6'), ('=', 'zv53D3'), ('=', 'zv53D7'), ('=', 'zv53D8')]),
]
WHO = dict(zv='ZAVIER', ds='DESMOND', ly='AUNTIE LILY', pm='PIM', vn='A MAN OF THE GROUP')
if __name__ == '__main__':
    L = {r['key']: r for r in json.load(open(os.path.join(H, 'lines.json'), encoding='utf-8'))['lines']}; seen, new, words = set(), 0, 0; out = []
    for sc, head, R in S:
        o = dict(scene=sc, head=head, lines=[]); out.append(o); print('\n## ' + sc.upper() + ' · ' + head)
        for r in R:
            if r[0] == '~': o['lines'].append(dict(place=r[1])); print('   [' + r[1] + ']'); continue
            if r[0] == '=': k = r[1]; assert k in L, k + ' is not a line of today'; t = L[k]['text']; seen.add(k); o['lines'].append(dict(key=k, who=k[:2], text=t, today=True)); vo = k in ('zv53o1', 'zv53o2', 'zv53o3', 'zv53d1', 'zv53d2', 'zv53e1', 'zv53l1', 'zv53A4', 'zv53B2', 'zv53C4', 'zv53C6', 'zv53C7', 'zv53D3', 'zv53D6', 'zv53D7', 'zv53D8')
            else: _, k, tag, t, where = r; assert k not in L or L[k]['text'] == t, k + ' is taken'; assert k not in seen, k + ' twice'; seen.add(k); new += 1; words += len(t.split()); o['lines'].append(dict(key=k, who=k[:2], tag=tag, text=t, where=where, today=False)); vo = False
            print(('   ' if r[0] == '=' else ' + ') + WHO[k[:2]] + (' (his voice)' if vo else '') + ': ' + t)
    left = [k for k in L if k not in seen]; print('\n%d new lines, %d words. Of today, not named above (the game in the corridor, his groans, the lines under the cards; all stay): %s' % (new, words, ' '.join(left)))
    if '--json' in sys.argv: json.dump(out, open(os.path.join(H, 'talk2.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
