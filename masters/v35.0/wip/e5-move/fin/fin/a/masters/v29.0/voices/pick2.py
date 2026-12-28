#!/usr/bin/env python3
"""v29.0 · R68/R69/R72 (1 Dec 2026): THE DRAMATIC PASS PICKED. Every line of prompts2.json has three eleven_v4 takes in
raw2/ (letters d, e, f); one is picked here by the house rule (pick.py's, v18.6 and v25.5: a CLEAN END first, NO ODD
HOLE, NOT RUSHED, no tag spoken, the words heard) and, between those, by HOW MUCH THE VOICE MOVES (R72, Chad: "Will it be
too dramatic"): a take whose pitch moves more than 12 semitones between its 10th and 90th percentile (an overacted read,
or a whisper the measure cannot follow) is set behind one that moves less, and a FLAT take (under 5 semitones, the old
pass's monotone, R68) behind one that moves more; where all three cross the same line the measure does not decide (a
whispered line's pitch cannot be read). Then the read that fits the speaker, as pick.py: the TIGHTER read for him,
Grace and Marcus, the UNHURRIED one for Grandmaster Pho.
Each take is transcribed with word timings (faster-whisper small.en, prompted with the script for the timings; the
unprompted check of the words is finish.py's) and measured by expr.py for its pitch and loudness.
Writes picks2.json (the pick, why, and every measure). Run from the repo root:
    python3 -I masters/v29.0/voices/pick2.py [key ...]
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np
import pick as P1, expr
RAW2 = os.path.join(HERE, 'raw2')
PROMPTS2 = json.load(open(os.path.join(HERE, 'prompts2.json'), encoding='utf-8'))
LO, HI = 5.0, 12.0                                   # semitones: flat under LO; overdone (or unreadable) over HI
# PICKS MADE BY THE WORDS (pick.py's CHOSEN): every pick heard again UNPROMPTED (finish.py); where its word was heard as
# another and another clean take's was heard right, that take is taken
CHOSEN = {'mk51r2': ('e', 'its "Grace" heard unprompted (f "Greece"); e the cleaner end of d and e, equal in length'),
          'zv51n4': ('f', 'its "own" heard unprompted (e "my old footsteps"); a whisper, whose pitch the measure cannot follow (d 21, f 19 semitones): f the tighter of d and f')}

def main():
    out_p = os.path.join(HERE, 'picks2.json')
    res = json.load(open(out_p, encoding='utf-8')) if os.path.exists(out_p) else {}
    only = [a for a in sys.argv[1:] if not a.startswith('--')]
    from faster_whisper import WhisperModel
    model = WhisperModel('small.en', device='cpu', compute_type='int8')
    for o in PROMPTS2:
        lid, who, prompt = o['key'], o['speaker'], o['prompt']
        if only and lid not in only: continue
        if not only and lid in res and '--all' not in sys.argv: continue
        takes = {}
        for k in 'def':
            p = os.path.join(RAW2, '%s_%s.mp3' % (lid, k))
            if not os.path.exists(p): continue
            t = P1.measure(model, p, prompt); e = expr.measure(expr.load(p))
            t.update(pitch=e['pitchSpread'], loud=e['loudSpread']); takes[k] = t
        if not takes: print(lid, 'NO TAKES'); continue
        n = len(P1.norm(prompt)); med = float(np.median([t['e_last'] - t['e_first'] for t in takes.values()])) if len(takes) > 1 else None
        over = {k: t['pitch'] > HI for k, t in takes.items()}; flat = {k: t['pitch'] < LO for k, t in takes.items()}
        use_over = not all(over.values()); use_flat = not all(flat.values())
        def sc(k):
            base = P1.score(takes[k], who, n, med)
            return base[:3] + ((1 if (use_over and over[k]) else 0), (1 if (use_flat and flat[k]) else 0)) + base[3:]
        S = {k: sc(k) for k in takes}
        pk = min(S, key=lambda k: S[k]); rest = [k for k in S if k != pk]; why = 'the one take'
        if rest:
            best = min(rest, key=lambda k: S[k])
            names = ['the only clean and whole take', 'no odd hole', 'not rushed', 'not overdone (its pitch moves %.0f semitones; the others more)' % takes[pk]['pitch'],
                     'not flat (its pitch moves %.0f semitones)' % takes[pk]['pitch'], 'the easier pace', None]
            for i in range(len(S[pk])):
                if S[pk][i] < S[best][i]:
                    why = names[i] if i < len(names) and names[i] else ('the unhurried read' if who == 'ph' else 'the tighter read'); break
            else: why = 'equal by every measure: the first'
        if lid in CHOSEN and CHOSEN[lid][0] in takes: pk, why = CHOSEN[lid]
        t = takes[pk]
        res[lid] = dict(who=who, text=o['text'], prompt=prompt, pick=pk, why=why, med=med, raw='raw2', takes=takes)
        ok = S[pk][:3] == (0, 0, 0)
        print(f"{lid:7} {pk} of {''.join(sorted(takes))}  len {t['len']:5.2f}  wps {t['wps']:4.2f}  sim {t['sim']:.2f}  pitch {t['pitch']:4.1f}  loud {t['loud']:4.1f}  end {t['tail_db']:6.1f}  {why}{'' if ok else '  <-- CHECK'}  | {t['heard'][:60]}", flush=True)
        open(out_p, 'w', encoding='utf-8').write(json.dumps(res, indent=1, ensure_ascii=False))
    bad = [k for k, v in res.items() if P1.score(v['takes'][v['pick']], v['who'], len(P1.norm(v['prompt'])), v.get('med'))[:3] != (0, 0, 0)]
    print(len(res), 'lines picked; needing a look:', bad)

if __name__ == '__main__':
    main()
