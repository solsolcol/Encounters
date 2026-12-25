#!/usr/bin/env python3
"""v29.0 · R68/R69 (1 Dec 2026): THE DRAMATIC PASS. Chad: "the voices are not dramatic and very monotone"; "Proceed with
elevenlabs". Every spoken line voiced again on eleven_v4 (the newest; its tags carry the performance, and both chants are
already on it, so his teacher's chant and his speech come from one model), three takes a line, through the ElevenLabs
connector (flow kQ7qGOmZn5pfSnjeWIUP). THE PROMPTS keep his rules (v5.28): the script's words exactly, no capital or
ellipsis added, ONE tag naming the line's emotion, now a stronger one and placed on the moment, with at most one tag of
DELIVERY beside it (how it is said: low, hushed, whispered, breathless, trembling) where the moment asks for it.
    python3 -I masters/v29.0/voices/prompts2.py      # writes masters/v29.0/voices/prompts2.json
"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
L = json.load(open(os.path.join(HERE, '..', 'script', 'lines.json'), encoding='utf-8'))['lines']
VOICE = {'zv': 'bP8FJDHmWVEgXJDitdQd', 'ph': 'xYmBpJREC3WfqEFpbPvO', 'gr': 'KdGcLjKviIhd1TJjgsuv', 'mk': 'PHS7Re4X5gu9oeMk7Pms'}
TAG = {
  'zv51o1': '[ominous]', 'zv51o2': '[uneasy] [low voice]', 'mk51o1': '[nervous] [breathless]', 'ph51o1': '[gravely]',
  'mk51o2': '[anxious] [softly]', 'gr51o1': '[drained] [quietly]', 'zv51o3': '[uneasy] [hushed]',
  'zv51r1': '[tense] [hushed]', 'ph51r1': '[gravely] [low voice]', 'zv51r2': '[chilled] [whispers]', 'ph51r2': '[gravely] [low voice]',
  'zv51r3': '[disturbed] [hushed]', 'ph51r3': '[compassionate] [softly]', 'zv51r4': '[suspicious] [hushed]', 'ph51r4': '[intense] [low voice]',
  'zv51r5': '[gentle] [cautiously]', 'gr51r1': '[defensive] [trembling voice]', 'mk51r1': '[worried] [quietly]', 'zv51r6': '[shaken] [breathless]',
  'gr51r2': '[restless] [distant]', 'gr51r3': '[desperate] [urgent]', 'mk51r2': '[desperate] [pleading]', 'ph51r5': '[firm] [low voice]',
  'ph51k1': '[gentle] [softly]', 'ph51k2': '[intense] [low voice]', 'ph51s1': '[firm] [urgent]',
  'ph51c1': '[tender] [softly]', 'zv51c1': '[relieved] [quietly]', 'ph51c2': '[warm] [softly]', 'ph51c3': '[serious] [firmly]',
  'mk51c1': '[grateful] [voice breaking]', 'gr51c1': '[tearful] [whispers]', 'ph51c4': '[warm]', 'ph51c5': '[proud] [warmly]',
  'zv51c2': '[humble] [quietly]', 'zv51h1': '[ominous] [low voice]',
  'zv51n1': '[pained] [strained voice]', 'zv51n2': '[pained] [breathless]', 'zv51n3': '[afraid] [whispers]', 'zv51n4': '[terrified] [whispers]',
  'ph51x1': '[urgent] [low voice]', 'ph51x2': '[urgent] [firmly]', 'ph51x3': '[commanding]', 'ph51x4': '[firm] [low voice]',
  'ph51x5': '[relieved] [softly]', 'zv51x1': '[exhausted] [breathless]', 'ph51x6': '[calm] [softly]',
  'ph51A1': '[calm] [steady voice]', 'zv51A1': '[pained] [breathless]', 'ph51A2': '[urgent] [firmly]', 'ph51A3': '[warm] [proudly]',
  'zv51B1': '[stubborn] [tired voice]', 'zv51B2': '[regretful] [quietly]', 'ph51B1': '[concerned] [urgent]', 'zv51B3': '[exhausted] [weak voice]',
  'ph51B2': '[worried] [stern voice]', 'zv51B4': '[ashamed] [quietly]', 'ph51B3': '[tender] [softly]', 'ph51B4': '[stern] [low voice]',
  'zv51C1': '[dismissive] [tired voice]', 'zv51C2': '[pained] [breathless]', 'ph51C1': '[calm] [low voice]', 'zv51C3': '[pained] [strained voice]',
  'ph51C2': '[grave] [firmly]', 'ph51C3': '[wise] [thoughtfully]',
  'zv51D1': '[determined] [low voice]', 'ph51D1': '[steady] [low voice]', 'zv51D2': '[terrified] [whispers]', 'ph51D2': '[commanding] [urgent]',
  'ph51D3': '[grave] [low voice]', 'ph51D4': '[stern]',
  'ph51w1': '[warm] [gently]', 'zv51w1': '[tired] [quietly]', 'ph51w2': '[grave] [low voice]', 'ph51w3': '[serious] [firmly]', 'zv51w2': '[reflective] [quietly]',
  'zv51A': '[relieved] [quietly]', 'zv51B': '[regretful] [low voice]', 'zv51C': '[ashamed] [quietly]', 'zv51D': '[haunted] [whispers]',
}
out = []
for r in L:
    k = r['key']
    if k in ('ph51ratana', 'ph51jina'): continue
    assert k in TAG, 'no tag for ' + k
    out.append(dict(key=k, speaker=r['who'], voice_id=VOICE[r['who']], model='eleven_v4', takes=3, prompt=TAG[k] + ' ' + r['text'], text=r['text']))
assert len(out) == len(TAG), (len(out), len(TAG))
json.dump(out, open(os.path.join(HERE, 'prompts2.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(out), 'lines;', sum(len(o['text']) for o in out), 'characters a take')
