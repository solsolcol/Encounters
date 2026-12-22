#!/usr/bin/env python3
"""v33.0 · voices/prompts.py: EVERY LINE'S PROMPT, from the script (masters/v33.0/script/lines.json), written to prompts.json.

    python3 -I masters/v33.0/voices/prompts.py

His prompt rules (v5.28): the script's words exactly, no added capitals, at most one added ellipsis (none is added here),
ONE tag naming an emotion (never only a volume). Who says it, on which model (the cast: masters/v33.0/voices/audition.json,
picked by measure on 18 Dec 2026, the takes kept for his ear):
  Master Zavier   Brian  bP8FJDHmWVEgXJDitdQd  eleven_v3 (his voice since episode 3, as every chapter)
  Cheryl          iHoo   2OnsxUxIkaYycmpSRm1E  eleven_v4, stability 0.8, similarity 0.9 (one person across her lines: e5c3 R15)
  the night clerk Pat    6x3qYeG3xkaxgXoc66dE  eleven_v4, 0.8 / 0.9 (a Thai voice; his one Thai line said in Thai)
  the driver      Ham    KweYBDvFRBxyw4W6LgGm  eleven_v4, 0.8 / 0.9
Each line's tag read one by one against where it is said (the script's `where`)."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, '..', 'script', 'lines.json')
CAST = {'zv': ('bP8FJDHmWVEgXJDitdQd', 'eleven_v3', None), 'ch': ('2OnsxUxIkaYycmpSRm1E', 'eleven_v4', (0.8, 0.9)),
        'ck': ('6x3qYeG3xkaxgXoc66dE', 'eleven_v4', (0.8, 0.9)), 'dr': ('KweYBDvFRBxyw4W6LgGm', 'eleven_v4', (0.8, 0.9))}
TAG = {
 # the opening (the taxi, the desk, the corridor, their doors)
 # (R14 of the finale took seven lines out: ch55o1 to ch55o5, zv55o2, zv55o3, the carpet talk and the snoring banter)
 'zv55o1': 'calm', 'dr55o1': 'tired', 'ck55o1': 'polite',
 'ck55o2': 'friendly', 'ch55o6': 'cheerful',
 'zv55o4': 'warm', 'zv55o5': 'calm',
 # his room, the knock, her room, the mirror
 'zv55r1': 'calm', 'zv55r2': 'uneasy', 'zv55r3': 'nervous',
 'ch55k1': 'nervous', 'ch55k0': 'frightened', 'zv55k1': 'puzzled', 'ch55k2': 'uneasy', 'zv55k2': 'serious', 'ch55k3': 'scared',
 'zv55k3': 'reassuring', 'ch55k4': 'relieved', 'zv55k4': 'uneasy',
 'ch55h1': 'nervous', 'ch55h2': 'uneasy', 'zv55h1': 'thoughtful', 'ch55h3': 'nervous', 'zv55h2': 'reassuring',
 'ch55m1': 'urgent', 'zv55m1': 'uneasy', 'ch55m2': 'flustered', 'ch55m3': 'pained', 'zv55m2': 'solemn', 'ch55m4': 'worried',
 # the exchange's lines and the quiet (every ending)
 'zv55l1': 'awed', 'zv55l2': 'reflective', 'zv55l3': 'calm', 'zv55q1': 'reflective', 'zv55q2': 'firm',
 # THE THEVADA'S VOICE through his mouth (the plan's 4.5 and 14): steady and measured in every answer; calm, close, to the shape
 'zv55v1': 'solemn', 'zv55v2': 'solemn', 'zv55v3': 'solemn', 'zv55v4': 'solemn', 'zv55v5': 'solemn', 'zv55v6': 'solemn',
 'zv55v7': 'solemn', 'zv55v9': 'solemn', 'zv55v10': 'solemn', 'zv55v11': 'calm', 'zv55v12': 'calm',
 # A
 'ch55a1': 'uncertain', 'ch55a2': 'worried', 'zv55a1': 'firm', 'ch55a9': 'confused', 'zv55a9': 'urgent', 'zv55a2': 'calm',
 'ch55a3': 'shaken', 'zv55a3': 'tired', 'ch55a4': 'stunned', 'zv55a4': 'firm', 'ck55a1': 'polite', 'ck55a2': 'kind',
 'ck55a3': 'weary', 'ch55a5': 'uneasy', 'ch55a6': 'tired', 'zv55a5': 'tired', 'ch55a7': 'relieved', 'zv55a6': 'warm',
 # B
 'ch55b1': 'panicked', 'ch55b2': 'frantic', 'ch55b3': 'pleading', 'ch55b4': 'shaken', 'zv55b1': 'tired', 'ch55b5': 'worried',
 'zv55b2': 'subdued', 'ck55b1': 'polite', 'ck55b2': 'kind', 'zv55b3': 'regretful', 'ch55b6': 'strained',
 # C
 'ch55c1': 'nervous', 'zv55c1': 'serious', 'ch55c2': 'panicked', 'ch55c3': 'crying', 'zv55c2': 'gentle', 'ch55c4': 'scared',
 'zv55c3': 'regretful',
 # D
 'ch55d1': 'doubtful', 'zv55d1': 'casual', 'ch55d2': 'tired', 'ch55d9': 'puzzled', 'ch55d8': 'tired', 'ch55d3': 'terrified',
 'ch55d4': 'shaken', 'zv55d2': 'ashamed', 'ch55d5': 'polite', 'ck55d1': 'polite', 'zv55d3': 'remorseful', 'ch55d6': 'tired',
 # under the four cards
 'zv55A': 'calm', 'zv55B': 'regretful', 'zv55C': 'regretful', 'zv55D': 'ashamed',
 # (R33, the AAA pass: F2, her first message in his room and his reply; F4, his last thought at the season's dawn)
 'ch55t1': 'cheerful', 'zv55t1': 'warm', 'zv55e1': 'reflective', 'zv55e2': 'reflective',
 # (R55 to R57, 21 Dec 2026: "There is no need to fabricate those fake background story details." / "Focus on whats really
 # happening in that chapter" / "And build it all out with maximum effort to reach a truly cinematic quality": the people
 # talk more, about the night itself)
 'ch55o7': 'tired', 'zv55o7': 'calm', 'ch55o8': 'curious', 'zv55o8': 'calm', 'ch55o9': 'relieved', 'ch55o10': 'tired', 'zv55o9': 'warm',
 'zv55r4': 'uneasy', 'zv55k5': 'uneasy', 'ch55k6': 'pleading', 'ch55h4': 'embarrassed',
 'ch55m7': 'nervous', 'zv55m5': 'serious', 'ch55m5': 'frightened', 'zv55m3': 'urgent', 'ch55m6': 'shaken', 'zv55m4': 'concerned',
 'ch55a10': 'shaken', 'zv55a7': 'tired', 'ch55a11': 'surprised', 'zv55a8': 'firm',
 'ch55b7': 'unsettled', 'zv55b4': 'tired', 'ch55c5': 'thoughtful', 'zv55c4': 'reflective', 'ch55d10': 'gentle',
}


def main():
    S = json.load(open(SCRIPT, encoding='utf-8'))
    out = {}
    for r in S['lines']:
        k, who, text = r['key'], r['who'], r.get('say') or r['text']
        tag = TAG.get(k)
        if not tag: sys.exit('prompts: %s has no tag' % k)
        if 'LP' in text.split() or 'L.P.' in text: sys.exit('prompts: %s abbreviates a title (v21.8)' % k)
        voice, model, st = CAST[who]
        row = {'who': who, 'voice': voice, 'model': model, 'prompt': '[%s] %s' % (tag, text), 'say': text}
        if st: row['settings'] = {'stability': st[0], 'similarity': st[1]}
        out[k] = row
    extra = sorted(set(TAG) - set(out))
    if extra: sys.exit('prompts: tags for lines the script has not: %s' % extra)
    p = os.path.join(HERE, 'prompts.json')
    open(p, 'w', encoding='utf-8').write(json.dumps(out, indent=1, ensure_ascii=False) + '\n')
    import collections
    c = collections.Counter(v['who'] for v in out.values()); chars = sum(len(v['prompt']) for v in out.values())
    print('%d prompts written: %s; %d characters' % (len(out), dict(c), chars))


if __name__ == '__main__':
    main()
