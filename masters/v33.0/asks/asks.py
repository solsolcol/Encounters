#!/usr/bin/env python3
# asks.py [page.html]: his asks of the past three days, each with its state (R102 and R103 of docs/V33.0-E5C5-PLAN.md). His words are read out of the plan itself, never typed again;
# each message is split here into its separate asks. States: live, now (in the build being made), open, you (waits on him), said (a question answered), rule (kept as a standing rule).
# Writes docs/V33.0-E5C5-ASKS.md, and the page he opens on his phone.
import re, sys, json, html
R = '/home/user/Encounters/'
NOW = '153'
A = {
 13: [('What is not done yet', 'said', '')],
 14: [('Her sitting pose replaced by a proper one we already had', 'live', '122'), ('The "side by side" and snoring talk out', 'live', '122'), ('The carpet line out', 'live', '122')],
 15: [('Her sitting and head turn in the taxi', 'live', '122, again in 152')],
 16: [('Reuse old animations instead of buying new ones', 'rule', '')],
 17: [('An animation library, searched first', 'rule', 'kept in the project'), ('Its newest moves added: her walk, the driver, his shoes', 'open', '')],
 18: [],
 19: [('The exercise-like sitting gone', 'live', '122')],
 20: [('The old armchair pose gone', 'live', '122')],
 21: [('Her hands rest on her legs, not in them', 'live', '123')],
 22: [('Her legs out of the chair', 'live', '124')],
 23: [('Her legs out of the chair, from every side', 'live', '124')],
 24: [('Moved back so she neither clips nor floats', 'live', '124')],
 25: [('The empty space in his room built', 'live', '125')],
 26: [('No more walking on the spot', 'live', '125')],
 27: [('"Zavier" in every line, never "Zav"', 'live', '125')],
 28: [('A better mirror game', 'live', '125'), ('No marching band', 'live', '125'), ('The whispered chant under it', 'live', '125'), ('The two spirit languages answering each other', 'live', '125'), ('More exciting and engaging', 'now', 'hits, misses, streaks, shake and sound')],
 29: [('Your pick: answer it beat for beat', 'live', '125')],
 30: [('The dark oval over the nine Prai film', 'live', '127'), ('Other chapters checked for it', 'live', 'none had it')],
 31: [('Spirit Vision music and sounds back in the tree chapter', 'live', '128'), ('Every other chapter checked and completed', 'live', '128'), ('Why it broke again', 'said', '')],
 32: [('A full review against Until Dawn', 'said', '23 upgrades put to you')],
 33: [('The film look, light and shadow in every room, people lit like film', 'live', '129 to 131'), ('The street alive', 'open', 'cars, signs and people are live; food stalls and motorbikes near the kerb are not'), ('The thing in the glass, the climax\'s camera', 'live', '130'), ('The game on the mirror, DON\'T MOVE by the phone, the room reacting, slow quick-moments', 'live', '131'),
      ('The moth, the decision as a scene, the night\'s map', 'live', '131'), ('The main theme, music that follows the danger, sound in the room', 'live', '132'), ('Faces that act', 'now', 'Cheryl and Zavier; the clerk is next'), ('The season\'s close', 'live', '132')],
 34: [('Why the decision was see-through', 'said', '')],
 35: [('Your pick: solid dark behind the words', 'live', '133')],
 36: [('Blur by distance, natural', 'live', '134')],
 37: [('Strictly platonic, every line and picture', 'live', '135'), ('The new scenes and lines read again for it', 'now', 'a full metre between them, no long looks')],
 38: [('Her properly into the lobby chair', 'live', '137')],
 39: [('The window text more formal', 'live', '136; the whole message taken out later')],
 40: [('The long pause in the intro', 'live', '139'), ('The blur toned down in the corridor and lift', 'live', '136')],
 41: [('The talk and narration of a real drama', 'now', '144 lines, written again and recorded')],
 42: [('Until Dawn\'s gameplay studied', 'live', 'done')],
 43: [('They talk a lot more, and like people', 'now', '')],
 44: [('Camera framing, angles, mood', 'now', 'every film shot again')],
 45: [('Each shot chosen the way a film director would', 'now', '')],
 46: [('Deliberate framing and zooms', 'now', '')],
 47: [('Did I put in that effort', 'said', '')],
 48: [('The banging heard', 'live', '136'), ('Where to go is clear', 'live', '136'), ('The objective can be cleared', 'live', '136')],
 49: [('No gaps around the windows', 'live', '137')],
 50: [('The mirror shakes with each bang, with its sound', 'live', '136')],
 51: [('Framing and panning no longer dry', 'now', '')],
 52: [('The camera follows her fall in slow motion', 'now', 'live since 138, made again now'), ('You make the catch', 'live', '138'), ('Scenes that flow into each other', 'now', '')],
 53: [('Can I make it cinematic', 'said', '')],
 54: [('One connected movie, no jerky cuts or static faces', 'now', '')],
 55: [('No made-up background stories', 'live', '138; the new talk checked for it')],
 56: [('Only what happens that night', 'live', '138')],
 57: [('Built with maximum effort', 'now', '')],
 58: [('Her arms in the fall', 'live', '138')], 59: [('The lumps on her arms', 'live', '138')], 60: [('The same lump, from above', 'live', '138')], 61: [('The same lump, in the old fall', 'live', '138')],
 62: [('Pictures never hold up the work', 'rule', '')], 63: [('Work done in parallel', 'rule', '')],
 64: [('Her arms fixed at once', 'live', '141')],
 65: [('Every message carried to the end', 'now', 'this list')],
 66: [('The stutter in the intro', 'live', '139')],
 67: [('The camera into the title', 'live', '149; the title is on black again since 152, as you asked')],
 68: [('The intro really improved', 'now', 'made again in 151, shot again now')],
 69: [('The taxi\'s inside fully built', 'live', '151'), ('What else is not done', 'said', 'this list')],
 70: [('Context window back to 1M', 'live', 'done')],
 71: [('Faces only if done properly', 'live', '151: Cheryl and Zavier'), ('The clerk\'s face', 'open', '')],
 72: [('Every message really reread', 'now', 'this list')],
 73: [('Zavier shown, the nine Prai model', 'now', 'live in the taxi since 151; now in every film')],
 74: [('Faces move at a natural, eased speed', 'live', '151')],
 75: [('Necks still in the car', 'live', '152')],
 76: [('Not looking at each other, more pensive', 'live', '152')],
 77: [('The longer pause at "I travelled with a friend"', 'live', '152')],
 78: [('The camera eased when it moves and turns', 'live', '152')],
 79: [('"See you tomorrow"', 'live', '152'), ('Her head no longer vibrating', 'live', '152'), ('The breakfast line less cheerful', 'live', '152')],
 80: [('She thanks the clerk', 'live', '152')],
 81: [('Deliberate framing in every shot', 'now', '')],
 82: [('The street picture out of his room', 'live', '152')],
 83: [('"Checked in safely" taken out', 'live', '152'), ('Every line and screen checked for sense', 'now', 'found one more: her suitcase was by the door when she tripped on it')],
 84: [('The "room 916" label gone', 'live', '152')],
 85: [('Wide shots, close-ups, both of them from a distance', 'now', 'every film')],
 86: [('Real cinematography learned', 'now', 'studied, and used shot by shot')],
 87: [('The pillar through the taxi', 'live', '152'), ('The door through her body', 'now', ''), ('Her body no longer snaps between poses', 'live', '152'), ('The fall slower, at one constant speed', 'now', ''), ('Her shriek as she falls', 'now', ''), ('The circle on her arm, not her face', 'now', ''), ('Zoomed out a little', 'now', ''), ('The moment refined further', 'now', 'her heel and the suitcase, the floor\'s view, the thud')],
 88: [('The reflection stays when the mirror drops', 'now', '')],
 89: [('Slow zooms, like on the mirror as it drops', 'now', ''), ('Everything reviewed again by me', 'now', '')],
 90: [('Spam tapping cannot win', 'now', ''), ('Hits and misses, with timing accuracy', 'now', ''), ('Seen on screen: PERFECT, GREAT, GOOD, TOO EARLY, MISSED', 'now', ''), ('Screen shake', 'now', ''), ('A sound for each hit and miss', 'now', '')],
 91: [('Her poses eased at the door', 'live', '152')],
 92: [('The title card on black', 'live', '152')],
 93: [('A natural, slower walk', 'live', '152')],
 94: [('The driver\'s shoulders relaxed', 'live', '152')],
 95: [('"It\'s strange.. come and listen for yourself"', 'live', '152')],
 96: [('Longer, real conversations with nothing skipped', 'now', '')],
 97: [('What they say no longer mechanical', 'now', '')],
 98: [('Her window line', 'now', '')],
 99: [('Quick moments answer a hit', 'live', '152'), ('Quick moments answer a miss', 'live', '152')],
 100: [('His neck straight', 'live', '152')],
 101: [('She turns to what you press, eased', 'live', '152')],
 102: [('Nothing dropped or left half done', 'now', 'this list')],
 103: [('This checklist', 'live', 'done')],
 104: [('Her body bent backwards in two test pictures', 'now', 'fixed, her back measured in every scene')],
 105: [('Motion blur when she falls', 'now', '')],
 106: [('Work done side by side, never waiting', 'rule', '')],
}
LEFT = [('The hotel lit with its real light', 'the lobby, lift, corridor and rooms', 'open'), ('The clerk\'s face moving', '', 'open'), ('Food stalls and motorbikes near the taxi', '', 'open'), ('The visions filmed like the rest', 'the three glimpses', 'open'),
        ('A 4 second hitch as you get control in his room', '', 'open'), ('The full set of checks on the live build', '', 'open'), ('The animation library brought up to date', '', 'open'),
        ('The HUD\'s own checks finished', 'from the café chapter', 'open'), ('Darren\'s hands checked while he is taken', 'from the café chapter', 'open'), ('The last look along the hospital road', 'from the tree chapter', 'open'),
        ('ElevenLabs credits topped up', 'no new voice, sound or music until then', 'you'), ('DON\'T MOVE tried on your own phone', '', 'you'), ('Your ear on the music and voices', '', 'you')]
WHEN = {13: '20 Dec', 32: '21 Dec', 69: '22 Dec'}
plan = open(R + 'docs/V33.0-E5C5-PLAN.md', encoding='utf-8').read(); W = {}
for l in plan.split('\n'):
    m = re.match(r'\| R(\d+) \| (.*)$', l)
    if m and int(m.group(1)) in A: W[int(m.group(1))] = m.group(2).split(' | ')[0].strip()
assert set(W) == set(A), set(A) ^ set(W)
def words(n):
    s = W[n]; m = re.match(r'^"(.*?)"(?: \((.*)\))?$', s, flags=re.S); q = m.group(1) if m else ''
    if not m:
        if s.startswith('(his tap'): return ('', 'your tap: ' + re.sub(r'^.*?"([^"]+)".*$', r'\1', s))
        if s.startswith('(tap)'): return ('', 'your tap: Solid dark behind words')
        return ('', 'three pictures, no words' if s.startswith('(three') else 'a picture, no words')
    x = m.group(2) or ''; return (q, 'with a picture' if 'picture' in x or 'screenshot' in x or 'copy' in x else '')
S = {'live': 'Live', 'now': 'In build ' + NOW, 'open': 'Not done', 'you': 'Needs you', 'said': 'Answered', 'rule': 'Always'}
rows, day = [], ''
for n in sorted(A):
    day = WHEN.get(n, day); q, x = words(n); rows.append({'n': n, 'd': day, 'q': q.replace(' / ', '\n'), 'x': x, 'a': [{'t': t, 's': s, 'b': b} for t, s, b in A[n]]})
C = {}
for r in rows:
    for a in r['a']: C[a['s']] = C.get(a['s'], 0) + 1
# (what is not done is counted off the one list of it, so the head of the page and the list always agree)
C['open'] = sum(1 for t, b, s in LEFT if s == 'open'); C['you'] = sum(1 for t, b, s in LEFT if s == 'you')
md = ['# The finale: every ask of the past three days, and where each one stands', '', 'R102 and R103 of docs/V33.0-E5C5-PLAN.md. MADE BY masters/v33.0/asks/asks.py (his words read out of the plan; the states kept there): run it again after a change, never edit this file. Build %s is the one being made.' % NOW, '',
      ' · '.join('%s: %d' % (S[k], C.get(k, 0)) for k in ('live', 'now', 'open', 'you', 'said', 'rule')), '', '| R | His words | The ask | State |', '|---|---|---|---|']
for r in rows:
    q = ('"%s"' % r['q'].replace('\n', ' / ')) if r['q'] else '(%s)' % r['x']
    if not r['a']: md.append('| R%d | %s | no ask in it | |' % (r['n'], q))
    for i, a in enumerate(r['a']): md.append('| %s | %s | %s | %s%s |' % ('R%d' % r['n'] if i == 0 else '', q if i == 0 else '', a['t'], S[a['s']], (' (%s)' % a['b']) if a['b'] else ''))
md += ['', '## Still to do, all together', '', '| What | Note | State |', '|---|---|---|'] + ['| %s | %s | %s |' % (t, b, S[s]) for t, b, s in LEFT] + ['']
open(R + 'docs/V33.0-E5C5-ASKS.md', 'w', encoding='utf-8').write('\n'.join(md))
print(C, sum(len(r['a']) for r in rows), 'asks in', len(rows), 'messages')
if len(sys.argv) > 1:
    T = open(R + 'masters/v33.0/asks/page.html', encoding='utf-8').read()
    j = lambda o: json.dumps(o, ensure_ascii=False).replace('<', '\\u003c')
    open(sys.argv[1], 'w', encoding='utf-8').write(T.replace('/*ROWS*/[]', j(rows)).replace('/*LEFT*/[]', j([{'t': t, 'b': b, 's': s} for t, b, s in LEFT])).replace('/*COUNT*/{}', j(C)).replace('/*NAMES*/{}', j(S)))
