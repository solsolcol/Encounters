#!/usr/bin/env python3
"""v30.0 · episode 5 chapter 2's spoken lines: THE PROMPTS (CP8.1). His prompt rules (v5.28): the script's words exactly
(a line with `say` is given its `say`: his name said Puu), no capital or ellipsis added, ONE tag naming the line's
emotion, eleven_v3 (Chad, R73 of e5c1: "Now pho's voice and the player's voice are too dramatic, use the previous
versions of their voices": their first-pass reads on eleven_v3, one mild tag; Darren and the maker on the same model,
as they were auditioned). Three takes a line through the ElevenLabs connector (flow GBn18aI5NDURlKcPqTxM).
    python3 -I masters/v30.0/voices/prompts.py      # writes masters/v30.0/voices/prompts.json
"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
L = json.load(open(os.path.join(HERE, '..', 'script', 'lines.json'), encoding='utf-8'))['lines']
# (R28, 5 Dec 2026: "darren's voice sound extremely muffled. Change all of his voicelines to another voice": Darren is Kai,
#  O3B4h9iVPqH69Lunrme0, in place of Adam Faris, 6EYhQ5gVgyv1Z20WprFH, whose takes carried almost nothing over 4 kHz; the
#  old takes kept in raw/adam/)
VOICE = {'zv': 'bP8FJDHmWVEgXJDitdQd', 'ph': 'xYmBpJREC3WfqEFpbPvO', 'dr': 'O3B4h9iVPqH69Lunrme0', 'am': '7DHxEfwQzXWuiEldRcxx'}
TAG = {
 'zv52o1': '[reflective]', 'dr52o1': '[friendly]', 'dr52o2': '[tired]', 'dr52o3': '[hesitant]', 'zv52o2': '[uneasy]',
 'zv52k1': '[uneasy]', 'zv52k2': '[determined]', 'zv52c1': '[exhausted]', 'zv52c2': '[resigned]',
 'ph52c1': '[calm]', 'ph52c2': '[calm]',
 'zv52t1': '[curious]', 'ph52t1': '[patient]', 'ph52t2': '[gentle]', 'ph52t3': '[serious]', 'ph52t4': '[kind]',
 'dr52s1': '[ashamed]',
 'ph52ea1': '[approving]', 'dr52ea1': '[ashamed]', 'dr52ea2': '[embarrassed]', 'zv52ea1': '[kind]', 'zv52ea2': '[reflective]',
 'am52eb1': '[sleepy]', 'ph52eb1': '[concerned]', 'zv52eb1': '[agreeable]', 'dr52eb1': '[embarrassed]', 'am52eb2': '[kindly]', 'zv52eb2': '[regretful]',
 'ph52ec1': '[stern]', 'zv52ec1': '[regretful]',
 # (R115, R117, 9 Dec 2026: ending C's throw, Darren sick, the bin, the call, the bench; ending D's dead line)
 'dr52ec1': '[determined]', 'dr52ec2': '[nauseous]', 'zv52ec2': '[alarmed]', 'zv52ec3': '[determined]', 'zv52ec4': '[serious]',
 'dr52ec3': '[weak]', 'zv52ec5': '[gentle]', 'zv52ed2': '[alarmed]',
 'zv52ed0': '[determined]', 'dr52ed1': '[relieved]', 'dr52ed2': '[frightened]', 'ph52ed1': '[stern]', 'ph52ed2': '[firm]', 'zv52ed1': '[regretful]',
 'zv52A': '[relieved]', 'zv52B': '[regretful]', 'zv52C': '[ashamed]', 'zv52D': '[haunted]',
 # (build 13, R31 to R46: the lines between them, 5 Dec 2026)
 'zv52o3': '[friendly]',
 'dr52o4': '[friendly]',
 'zv52o4': '[warm]',
 'dr52o5': '[tired]',
 'zv52o5': '[curious]',
 'dr52o6': '[evasive]',
 'zv52o6': '[uneasy]',
 'dr52o7': '[friendly]',
 'zv52o7': '[concerned]',
 'dr52o8': '[hesitant]',
 'zv52o8': '[alarmed]',
 'zv52k3': '[urgent]',
 'zv52k4': '[urgent]',
 'zv52k5': '[gentle]',
 'zv52k6': '[worried]',
 'zv52k7': '[uneasy]',
 'zv52k8': '[awed]',
 'zv52k9': '[determined]',
 'zv52g1': '[strained]',
 'zv52g2': '[strained]',
 'zv52g3': '[strained]',
 'zv52g4': '[frustrated]',
 'zv52g5': '[frustrated]',
 'zv52g6': '[desperate]',
 'zv52g7': '[exhausted]',
 'zv52c4': '[desperate]',
 'dr52c1': '[dazed]',
 'zv52c5': '[grateful]',
 'zv52t2': '[tired]',
 'zv52t3': '[curious]',
 'zv52t4': '[humble]',
 'zv52s1': '[concerned]',
 'dr52s2': '[weak]',
 'dr52s3': '[weak]',
 'zv52s2': '[gentle]',
 'zv52s3': '[gentle]',
 'zv52s4': '[uneasy]',
 'dr52s4': '[frightened]',
 'ph52t5': '[patient]',
 'ph52t6': '[serious]',
}
out = []
for r in L:
    k = r['key']; assert k in TAG, 'no tag for ' + k
    words = r.get('say', r['text'])
    out.append(dict(key=k, speaker=r['who'], voice_id=VOICE[r['who']], model='eleven_v3', takes=3, prompt=TAG[k] + ' ' + words, text=r['text']))
assert len(out) == len(TAG)
json.dump(out, open(os.path.join(HERE, 'prompts.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(out), 'lines;', sum(len(o['prompt']) for o in out), 'characters a take')
