#!/usr/bin/env python3
"""v32.0 · voices/prompts.py: EVERY LINE'S PROMPT, from the script (masters/v32.0/script/lines.json), written to prompts.json.

    python3 -I masters/v32.0/voices/prompts.py [at ...]      (default: open in fence turn game tree)

His prompt rules (v5.28): the script's words exactly, no added capitals, at most one added ellipsis (none is added here),
ONE tag naming an emotion (never only a volume). A master's title is said in full (the script has none abbreviated: the
assembler refuses one). Who says it, on which model:
  Master Zavier   Brian  bP8FJDHmWVEgXJDitdQd  eleven_v3 (his voice since episode 3, as every chapter)
  Desmond         David  XxnXw151E3nb1V85MRlS  eleven_v4, stability 0.8, similarity 0.9 (e5c3 R15: v3 re-rolled him line by line)
  Auntie Lily            7QwDAfHpHjPD14XYTSiq  eleven_v4, 0.8 / 0.9 (the older voice picked in e5c3, R29)
  Ryan            Ivan       HDVDearvsECwhyI3Y21m   eleven_v4, 0.8 / 0.9   } THE FIVE NEW VOICES, cast by measure on 15 Dec 2026
  Jason           Edison     ZyIwtt7dzBKVYuXxaRw7   eleven_v4, 0.8 / 0.9   } (audition.json, AUDITION.txt: three candidates each,
  Uncle Benny     George     JKX4knVxHRiP0doaLdrj   eleven_v4, 0.8 / 0.9   }  two lines, two takes; one person by tools/voiceid.py,
  Auntie Rose     Jacqueline keq9BWrGRYbiHfZFjX0i   eleven_v4, 0.8 / 0.9   }  pitch, the words heard). R37: no question put to him;
  Mei Ling        Lilian     6qpxBH5KUSDb40bij36w   eleven_v4, 0.8 / 0.9   }  the takes are kept for his ear.
The tag of each line: its own in TAG (the story's lines, read one by one), else its pool's in POOL (the game's)."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, '..', 'script', 'lines.json')
CAST = {'zv': ('bP8FJDHmWVEgXJDitdQd', 'eleven_v3', None), 'ds': ('XxnXw151E3nb1V85MRlS', 'eleven_v4', (0.8, 0.9)), 'ly': ('7QwDAfHpHjPD14XYTSiq', 'eleven_v4', (0.8, 0.9)),
        'ry': ('HDVDearvsECwhyI3Y21m', 'eleven_v4', (0.8, 0.9)), 'js': ('ZyIwtt7dzBKVYuXxaRw7', 'eleven_v4', (0.8, 0.9)), 'bn': ('JKX4knVxHRiP0doaLdrj', 'eleven_v4', (0.8, 0.9)),
        'rs': ('keq9BWrGRYbiHfZFjX0i', 'eleven_v4', (0.8, 0.9)), 'ml': ('6qpxBH5KUSDb40bij36w', 'eleven_v4', (0.8, 0.9))}
TAG = {
 'zv54o1': 'calm', 'bn54o1': 'cheerful', 'rs54o1': 'teasing', 'ly54o1': 'fond', 'ry54o1': 'polite', 'ly54o2': 'proud', 'zv54o2': 'warm', 'js54o1': 'restless', 'ml54o1': 'amused',
 'js54o2': 'eager', 'ds54o1': 'alarmed', 'js54o3': 'coaxing', 'ly54o3': 'stern', 'js54o4': 'cheeky', 'zv54o3': 'resigned', 'zv54o4': 'firm', 'ds54o2': 'reluctant', 'ly54o4': 'concerned', 'ry54o2': 'distracted',
 'zv54i1': 'calm', 'rs54i1': 'casual', 'ds54i1': 'earnest', 'bn54i1': 'sheepish', 'zv54i2': 'calm', 'zv54i3': 'calm', 'ry54i1': 'puzzled', 'zv54i4': 'reassuring', 'ds54i2': 'reassuring', 'zv54i5': 'calm',
 'zv54i6': 'calm', 'js54i1': 'bored', 'ly54i1': 'stern', 'ml54i1': 'curious', 'zv54i7': 'calm', 'rs54i2': 'uneasy', 'zv54i8': 'uneasy', 'zv54i9': 'tense', 'zv54i10': 'tense',
 'js54f1': 'disappointed', 'rs54f1': 'uneasy', 'bn54f1': 'nostalgic', 'ml54f1': 'curious', 'zv54f1': 'firm', 'js54f2': 'playful', 'ly54f1': 'angry', 'zv54f2': 'stern', 'zv54f3': 'calm', 'js54f3': 'disappointed',
 'ds54f1': 'relieved', 'zv54f4': 'firm', 'ry54t1': 'dazed', 'zv54t1': 'grave',
}
POOL = {'seePocong': 'grim', 'seeSoldier': 'grim', 'seePonti': 'wary', 'seeLady': 'wary', 'tell': 'tense', 'clear': 'firm', 'perfect': 'relieved', 'hit': 'shaken', 'down': 'calm', 'nine': 'firm',
        'stopMl': 'urgent', 'stopBn': 'urgent', 'stopRs': 'urgent', 'back': 'reassuring', 'lowS': 'strained', 'lowN': 'worried', 'nobreath': 'strained', 'chantUp': 'commanding', 'fake': 'calm',
        'after0': 'calm', 'after1': 'calm', 'after2': 'calm', 'after3': 'calm', 'after4': 'calm', 'treeStart': 'worried', 'snap': 'determined', 'tight': 'alarmed', 'look': 'urgent', 'down2': 'alarmed',
        'through': 'dismayed', 'ladyRyan': 'wary', 'fear': 'frightened', 'early': 'uneasy', 'treeNine': 'frantic', 'ryanHeld': 'dazed',
        'stoppedMl': 'terrified', 'stoppedBn': 'terrified', 'stoppedRs': 'terrified', 'freedMl': 'relieved', 'freedBn': 'relieved', 'freedRs': 'relieved',
        'w_trunk': 'alarmed', 'w_parade': 'uneasy', 'w_overhead': 'alarmed', 'w_tail': 'alarmed', 'w_drain': 'alarmed', 'w_ladyLamp': 'uneasy', 'w_across': 'alarmed', 'w_farLamp': 'uneasy',
        'w_flank': 'alarmed', 'w_bundle': 'puzzled', 'w_sentry': 'uneasy', 'w_crosser': 'startled', 'w_perch': 'alarmed', 'w_sea': 'alarmed', 'w_fake': 'startled', 'w_banana': 'uneasy',
        'w_crown': 'alarmed', 'w_limb': 'alarmed',
        'ugh': 'in pain', 'gasp': 'startled', 'faint': 'in agony', 'cryNine': 'terrified', 'roadEnd': 'uneasy'}
# (a line of a pool that is not said as the pool's others are)
BY_TEXT = {"Namo tassa... namo tassa... aiyah, what comes next.": 'nervous', "My knee. Of all nights, my knee.": 'pained', "Next time we go for supper only. No more walk.": 'nervous',
           "I am too old for this. Really.": 'weary', "I'm not filming. See? Phone in pocket.": 'nervous', "Why I open my big mouth. Why.": 'regretful', "I told his mother I would look after him.": 'anxious',
           "Everybody stay together. Don't anyhow run.": 'stern', "Brother knows what to do. Just follow him.": 'determined', "Benny, walk faster lah.": 'impatient', "Are we near the village yet?": 'anxious',
           "I see nothing leh. You all sure or not?": 'bored', "Jason, you better not say anything now.": 'stern', "Walk off the dinner, good also.": 'cheerful', "It is just a road. Just a road at night.": 'nervous',
           "Good. Like that. Keep going.": 'reassuring', "If you are scared, chant with me.": 'reassuring', "Good. Keep going.": 'relieved', "I'm okay. Keep walking.": 'strained'}


# HIS CRIES AND THE NINE'S (the pools ugh, gasp, faint, cryNine): a cry is a PERFORMANCE, so each is said on eleven_v4, which plays
# a tag as one (e5c3's R52: "the groan is so unemotional, add some pain into it": eleven_v3 read his groan flat); the nine's
# at stability 0.5 (0.8 holds a speaker to one person across lines and flattens a scream; a cry of one word is no line to
# know a person by), similarity 0.9. Three takes of each, picked by its measured strain (tools/crystrain.py), never by the
# tighter read (CLAUDE.md, v31.0 R57).
CRY = {'ugh', 'gasp', 'faint', 'cryNine'}
BY_TEXT.update({'Aaah!': 'screaming', 'Aiyoh!': 'shocked', 'Wah!': 'shocked', 'Aiyah!': 'shocked', 'Wah lau!': 'shocked'})
def main(ats):
    S = json.load(open(SCRIPT, encoding='utf-8'))
    out = {}
    for r in S['lines']:
        if r['at'] not in ats: continue
        k, who, text = r['key'], r['who'], r.get('say') or r['text']
        tag = TAG.get(k) or BY_TEXT.get(r['text']) or POOL.get(r.get('pool', ''))
        if not tag: sys.exit('prompts: %s (%s) has no tag' % (k, r.get('pool', r['at'])))
        voice, model, st = CAST[who]
        if r.get('pool') in CRY: model, st = 'eleven_v4', (None if who == 'zv' else (0.5, 0.9))
        row = {'who': who, 'voice': voice, 'model': model, 'prompt': '[%s] %s' % (tag, text), 'say': text}
        if st: row['settings'] = {'stability': st[0], 'similarity': st[1]}
        out[k] = row
    p = os.path.join(HERE, 'prompts.json')
    old = json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}
    old.update(out)
    open(p, 'w', encoding='utf-8').write(json.dumps(old, indent=1, ensure_ascii=False) + '\n')
    import collections
    c = collections.Counter(v['who'] for v in out.values()); chars = sum(len(v['prompt']) for v in out.values())
    print('%d prompts written (%d in the file): %s; %d characters' % (len(out), len(old), dict(c), chars))


if __name__ == '__main__':
    main(sys.argv[1:] or ['open', 'in', 'fence', 'turn', 'game', 'tree'])
