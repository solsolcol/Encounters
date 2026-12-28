"""v31.0 · THE PICKS BY MEASURE (picks.json; each pick's line says why): the last chapter's pick.py (masters/v30.0/sound/
pick.py), its rules unchanged. A session has no ears (v10.4): the measure only screens, and every taste pick waits on
Chad's ear (v10.6: the reels in sound/previews).
    python3 -I masters/v31.0/sound/pick.py        (from the repo root)
EFFECTS: no word the transcriber writes (v25.4); not near silent; the share a phone plays (over 150 Hz) within 0.08 of the
best; then the fuller (its loudest 50 ms). Under 35 % for a phone: HARMONISED at encode (HARM). A silent head over 0.12 s
cut. `hit`: the second of its loudest 50 ms (where a cue lands).
BEDS: a place's loop crossfade-looped by hand (encode.py xloop, 2 s equal-power, its seam measured); of two takes the one
a phone plays more of, then the steadier (the smaller swing).
LOOPS (the roar, his chant): levelled as a one-shot and padded as a bed; his chant's takes refused where a word is heard.
MUSIC: no word; the share a phone plays first; then the fewest HOLES in its body (a second 14 dB under its median, its
first 2 s and last 5 s left out: a fade); a play cue (M2, M3) a loop cut from its body (musicloop, a 2 s crossfade).
COPIES: what the game already has that IS the thing, under this chapter's own name (v7.1), byte for byte."""
import json, os, subprocess
import numpy as np
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(R, '..', '..', '..'))
ms = {}
for t in ('sfx', 'music'):
    p = os.path.join(R, f'measures-{t}.json')
    if os.path.exists(p): ms.update(json.load(open(p)))
P = {}
def raw(k): return os.path.join(R, 'raw', k + '.mp3')
def hit(k, cut):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', raw(k), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    w = 800; c = np.cumsum(np.concatenate([[0.0], x.astype(np.float64) ** 2])); e = (c[w:] - c[:-w]) / w
    return round(max(0.0, np.argmax(e) / 16000 - cut), 2)
LEVEL = {'u53chant': -20, 'u53roar': -16}
for o in json.load(open(os.path.join(R, 'sfx.json'))):
    n = o['name']; takes = [f"{n}_{'abcd'[i]}" for i in range(o['takes']) if f"{n}_{'abcd'[i]}" in ms]
    if not takes: continue
    refused = {k: ms[k]['words'] for k in takes if ms[k]['words']}
    ok = [k for k in takes if k not in refused and ms[k]['loud'] > -55]
    if not ok: P[n] = dict(kind='none', where=o['where'], why='EVERY TAKE REFUSED: ' + '; '.join(f'{k[-1]} "{v}"' for k, v in refused.items())); continue
    kind = o['family']
    best = max(ms[k]['phone'] for k in ok); near = [k for k in ok if ms[k]['phone'] >= best - 0.08]
    k = min(near, key=lambda k: ms[k].get('swing', 0)) if kind == 'bed' else max(near, key=lambda k: ms[k]['loud']); m = ms[k]
    others = ', '.join(f"{t[-1]} {ms[t]['phone']:.2f}/{ms[t]['loud']}" + (f' REFUSED ("{refused[t]}")' if t in refused else '') for t in takes if t != k)
    d = dict(kind=kind, take=k, where=o['where'])
    if n in LEVEL: d['level'] = LEVEL[n]
    why = f"{k[-1]}: {m['phone'] * 100:.0f} % where a phone plays, loudest 50 ms {m['loud']} dBFS" + (f", swing {m.get('swing')} dB" if kind == 'bed' else '') + (f' (others, phone/loudest: {others})' if others else '')
    cut = 0.0
    if kind == 'fx' and m['first'] > 0.12:
        cut = round(m['first'] - 0.03, 2); d['af'] = f'atrim=start={cut},asetpts=PTS-STARTPTS,afade=t=in:d=0.01'; why += f"; its {m['first']:.2f} s silent head cut"
    if m['phone'] < 0.35 and kind != 'bed': d['harm'] = True; why += '; HARMONISED (a phone plays under 35 % of it)'
    if kind == 'fx': d['hit'] = hit(k, cut)
    d['why'] = why; P[n] = d
LOOPS = {'u53mwalk': (36, 3), 'u53mback': (32, 3), 'u53mroom': (36, 3)}   # (R26: his room's music, M10, a loop like the corridors')
for o in json.load(open(os.path.join(R, 'music.json'))):
    n = o['name']; takes = [f"{n}_{'abcd'[i]}" for i in range(o['takes']) if f"{n}_{'abcd'[i]}" in ms]
    if not takes: continue
    def body(k):
        h = ms[k]['holes']; L = ms[k]['len']; return [s for s in h if 2 <= s < L - 5]
    ok = [k for k in takes if not ms[k]['words']] or takes
    k = max(ok, key=lambda k: (round(ms[k]['phone'] / 0.08), -len(body(k)), ms[k]['phone']))
    why = f"{k[-1]}: {ms[k]['phone'] * 100:.0f} % where a phone plays, median {ms[k]['median']} dBFS, holes in its body {body(k) or 'none'} (" + \
          ', '.join(f"{t[-1]} {ms[t]['phone'] * 100:.0f} %, holes {body(t) or 'none'}" + (f' REFUSED ("{ms[t]["words"]}")' if ms[t]['words'] else '') for t in takes if t != k) + ')'
    if n in LOOPS:
        P[n] = dict(kind='mbed', take=k, secs=LOOPS[n][0], start=LOOPS[n][1], where=o['where'], why=why + f'; a loop of {LOOPS[n][0]} s cut from its body (musicloop: the flattest window, a 2 s crossfade)')
        # (the last chapter's build 19, R64: a music bed whose low end a phone cannot play takes HARM, its own low end's
        #  harmonics laid in under it, the take kept whole)
        if ms[k]['phone'] < 0.35: P[n]['harm'] = True; P[n]['why'] += '; HARMONISED (a phone plays under 35 % of it)'
    else: P[n] = dict(kind='music', take=k, where=o['where'], why=why)
COPIES = {  # (v7.1) byte for byte under this chapter's names: what the game already has that IS the thing
    'u53gecko': ('u51gecko', 'a tokay gecko calling (the street, his room\'s window)'),
    'u53moto': ('u51moto', 'a motorbike passing (the opening\'s street)'),
    'u53heart': ('u51heart', 'his heart in the force (the door, BACK AWAY)'),
    'u53breath': ('u51breath', 'his breath after a rush lands, and in the lift'),
    'u53mynah': ('u51mynah', 'mynahs at dawn (endings A, B, D)'),
    'u53ding': ('k5liftding', 'the lift\'s ding'),
    'u53motor': ('k5liftmotor', 'the lift\'s motor starting'),
    'u53lopen': ('u5liftopen', 'the lift doors opening'),
    'u53lshut': ('u5liftshut', 'the lift doors closing'),
    'u53keys': ('u51keys', 'the key on its plastic tag'),
    'u53latch': ('u51door', 'a room door\'s lock and swing'),
    'u53tube': ('u51tube', 'a fluorescent tube\'s buzz and flicker'),
    'u53flick': ('u51flick', 'a light switch'),
    # (R31: 'u53tap', the copy of u51tap, retired: his phone's own keyboard is generated for it, sfx.json)
    'u53ping': ('k5ping', 'a message arriving (ending B, D)'),
    'u53dog': ('k5dog', 'a dog far off (the street at night)'),
    'u53tbell': ('k5templebell', 'a temple bell far off (dawn)'),
    'u53step': ('u51tilestep', 'a step on tile'),
    'u53click': ('x2click', 'the lift\'s floor number clicking over'),
}
for n, (src, w) in COPIES.items():
    ok = os.path.exists(os.path.join(ROOT, 'assets', 'audio', src + '.mp3')) and os.path.exists(os.path.join(ROOT, 'assets', 'audio-opus', src + '.ogg'))
    P[n] = dict(kind='copy', **{'from': src}, where=w, why=f'a copy of {src} (v7.1)' + ('' if ok else ' (SOURCE MISSING)'))
# (R26, 11 Dec 2026: a fresh run of this script wrote over every hand-made row: the chant's whisper (R24, its own graph),
#  the spliced endings' music, the card's cut wait, two retired sounds and Spirit Vision's two copies, all found by a diff
#  against the last picks before anything was encoded. A row the hand made or kept is KEPT: one marked retired, one with a
#  cut, splice, fade-in, graph or limit of its own, or a copy this script does not name. Everything else is picked again)
HAND = ('retired', 'splice', 'why_splice', 'fc', 'af', 'cut', 'fadein', 'lim', 'hand')
pp = os.path.join(R, 'picks.json')
if os.path.exists(pp):
    for n, d in json.load(open(pp)).items():
        if d.get('kind') == 'retired' or any(f in d for f in HAND) or (d.get('kind') == 'copy' and n not in COPIES and n not in P):
            P[n] = d
json.dump(P, open(pp, 'w'), indent=1)
for n, d in P.items(): print(f"{n:12s} {d['kind']:6s} {d.get('take', d.get('from', ''))}  {d['why'][:150]}")
