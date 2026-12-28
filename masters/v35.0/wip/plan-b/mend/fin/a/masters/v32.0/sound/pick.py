"""v32.0 · THE PICKS BY MEASURE (picks.json; each pick's line says why): the last chapter's pick.py (masters/v31.0/sound/
pick.py), its rules unchanged; this chapter's own tables (LEVEL, LOOPS, COPIES); a chapter with no music.json yet is picked
without it. A session has no ears (v10.4): the measure only screens, and every taste pick waits on
Chad's ear (v10.6: the reels in sound/previews).
    python3 -I masters/v32.0/sound/pick.py        (from the repo root)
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
LEVEL = {}   # (a sound's own loudest-50-ms level where -14 dBFS is not its place: filled as the mix is measured)
# (v32.0) A VOICED EFFECT (a laugh, a hum, a cry, a groan, a murmur): the transcriber writing the SOUND ITSELF ("Haha.", "Hmm",
# "Ah") is the take, not a word nobody wrote (v25.4's refusal is for a word: "Tadegauga" still refuses a take)
import re
VOCAL = {'u54plaugh', 'u54lady', 'u54pcry', 'u54cry', 'u54poctell', 'u54chantall', 'u54mflady',
         'u54dpoc', 'u54dsol', 'u54dpon', 'u54dlady'}   # (R97: the four ghosts' deaths, each a voice: a gasp, a groan, a shriek, a wail)
NOISE = re.compile(r'^(?:(?:h+a+)+h*|h+m+|m+|a+h*|o+h*|u+h+|u+g+h+|e+h+|h+u+h+|h+e+h*|o+o+h*|la+)$')
def spoken(n, w):
    if not w: return ''
    if n in VOCAL and all(NOISE.match(t) for t in re.findall(r"[a-z]+", w.lower())): return ''
    return w
# (v32.0) A TAKE NAMED BY ITS OWN MEASURE where the general rule cannot hear what was asked (each line says the measure):
TAKE = {
    'u54lady': ('b', 'b by its tune: three held pitches (about 327, 271, then after a gap 213 Hz), the few notes of a lullaby that stops; a is one glide falling from 271 to 180 Hz, a sigh'),
}
# (v32.0) A TAKE THAT ENDS ON ITS OWN SOUND (endcheck.py: its last 10 ms within 35 dB of its loudest 50 ms; v25.5: an effect
# ends in quiet): its last seconds faded out at encode (encode.py `tail`). Each from endcheck's first reading of the encode
TAIL = {'u54blow': 0.10, 'u54chantall': 0.35, 'u54creak': 0.30, 'u54eyesup': [0.30, 'cub', 0.22], 'u54hair': 0.20, 'u54lampdie': 0.15,
        'u54lookoff': 0.25, 'u54march': 0.35, 'u54plaugh': 0.15, 'u54pochop': 0.08, 'u54rustle': 0.15, 'u54snap': 0.12,
        'u54splash': 0.25, 'u54tight': 0.10}
# (v32.0) A SOUND MADE where no take is the thing (v24.3: "When every generated take fails the measure, make the sound
# instead"): the take, the graph that makes it, and why
MADE = {
    'u54knock': ('b', "[0:a]atrim=start=0.10:end=0.56,asetpts=PTS-STARTPTS,afade=t=in:d=0.005,afade=t=out:st=0.40:d=0.05,asplit=3[k1][k2][k3];"
                      "[k2]asetrate=44100*0.96,aresample=44100,adelay=640|640,volume=-1.5dB[b2];"
                      "[k3]asetrate=44100*1.03,aresample=44100,adelay=1300|1300,volume=-3dB[b3];"
                      "[k1][b2][b3]amix=inputs=3:normalize=0,apad=pad_dur=0.05",
                 'MADE from take b: three knocks were asked and take a holds two (0.52 and 1.18 s), take b one (0.14 s); b\'s one clean knock (0.10 to 0.56 s) laid three times, 0.64 s apart, the second 4 % lower and 1.5 dB under, the third 3 % higher and 3 dB under, so no two are the same blow'),
}
for o in json.load(open(os.path.join(R, 'sfx.json'))):
    n = o['name']; takes = [f"{n}_{'abcdefgh'[i]}" for i in range(o['takes']) if f"{n}_{'abcdefgh'[i]}" in ms]
    if not takes: continue
    refused = {k: spoken(n, ms[k]['words']) for k in takes if spoken(n, ms[k]['words'])}
    ok = [k for k in takes if k not in refused and ms[k]['loud'] > -55]
    if not ok: P[n] = dict(kind='none', where=o['where'], why='EVERY TAKE REFUSED: ' + '; '.join(f'{k[-1]} "{v}"' for k, v in refused.items())); continue
    kind = o['family']
    best = max(ms[k]['phone'] for k in ok); near = [k for k in ok if ms[k]['phone'] >= best - 0.08]
    k = min(near, key=lambda k: ms[k].get('swing', 0)) if kind == 'bed' else max(near, key=lambda k: ms[k]['loud'])
    named = TAKE.get(n) or (MADE.get(n) and (MADE[n][0], MADE[n][2]))
    if named and f'{n}_{named[0]}' in ok: k = f'{n}_{named[0]}'
    m = ms[k]
    others = ', '.join(f"{t[-1]} {ms[t]['phone']:.2f}/{ms[t]['loud']}" + (f' REFUSED ("{refused[t]}")' if t in refused else '') for t in takes if t != k)
    d = dict(kind=kind, take=k, where=o['where'])
    if n in LEVEL: d['level'] = LEVEL[n]
    why = f"{k[-1]}: {m['phone'] * 100:.0f} % where a phone plays, loudest 50 ms {m['loud']} dBFS" + (f", swing {m.get('swing')} dB" if kind == 'bed' else '') + (f' (others, phone/loudest: {others})' if others else '')
    cut = 0.0
    if kind == 'fx' and m['first'] > 0.12:
        cut = round(m['first'] - 0.03, 2); d['af'] = f'atrim=start={cut},asetpts=PTS-STARTPTS,afade=t=in:d=0.01'; d['headcut'] = cut; why += f"; its {m['first']:.2f} s silent head cut"
    if m['phone'] < 0.35 and kind != 'bed': d['harm'] = True; why += '; HARMONISED (a phone plays under 35 % of it)'
    if named and k == f'{n}_{named[0]}': why = named[1] + ' (' + why + ')'
    if n in MADE and k == f'{n}_{MADE[n][0]}':
        d.pop('af', None); d.pop('harm', None); d['fc'] = MADE[n][1]; d['made'] = True
    if kind == 'fx': d['hit'] = hit(k, cut) if n not in MADE else 0.05
    if n in TAIL: d['tail'] = TAIL[n]; why += f"; its last {TAIL[n][0] if isinstance(TAIL[n], list) else TAIL[n]} s faded out (it ended on its own sound)"
    d['why'] = why; P[n] = d
LOOPS = {}   # (a play cue cut to a loop from its body: name: (seconds, start))
# (the pieces music.sh makes into finished wavs: their rows are WAVS, below, never a raw take's)
MADE_MUSIC = {'u54mroad', 'u54mchoir', 'u54mheld', 'u54mfpon', 'u54mtree1', 'u54mtree2', 'u54mchoice', 'u54mswell', 'u54msting', 'u54mlift', 'u54mfall', 'u54mrank', 'u54mchantup', 'u54mout'}
for o in (json.load(open(os.path.join(R, 'music.json'))) if os.path.exists(os.path.join(R, 'music.json')) else []):
    if o['name'] in MADE_MUSIC: continue                       # (made by music.sh: its rows are WAVS, below)
    n = o['name']; takes = [f"{n}_{'abcdefgh'[i]}" for i in range(o['takes']) if f"{n}_{'abcdefgh'[i]}" in ms]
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
# (v32.0) THE GAME'S MUSIC AS MADE (music.sh, stems.py: each a finished wav in $MADE, levelled by what a phone plays of it;
# what was measured as each was made is in music-made.json). name: (wav, channels, a loop?, where it plays, why that take)
WAVS = {
 'u54mlow': ('u54mlow.wav', 1, True, "THE WAY BACK'S SCORE, its first layer, always on: the low and the heart", 'u54mroad take c (the steadiest of three: its seconds within 5.7 dB; all three read 112.00 BPM in every window), everything under 180 Hz, made mono, its harmonics laid in so a phone hears it'),
 'u54mstr': ('u54mstr.wav', 2, True, "the score's second layer, from his first clear: the strings", 'u54mroad take c, what is HELD over 180 Hz (a median along time)'),
 'u54mdrum': ('u54mdrum.wav', 2, True, "the score's third layer, on a run of five clears: the drums", 'u54mroad take c, what is STRUCK over 180 Hz (a median along frequency)'),
 'u54mchoir': ('u54mchoir_a.wav', 2, True, "the score's fourth layer, on a run of ten: voices held high (beatless)", "take a: its loop's seconds lie within 2.4 dB (b: 5.1)"),
 'u54mheld': ('u54mheld.wav', 2, True, "the score thinned to the low, the heart and ONE HELD NOTE (the soldiers' whistle, the tree's look): never silence", 'take b: 6 dB over a, which came at -47 dBFS'),
 'u54mfpon': ('u54mfpon.wav', 2, True, "the pontianak's figure while she is on the road: one high bowed note bending", 'take a: all of it where a phone plays (b came with a bass under it: 56 % under 120 Hz)'),
 'u54mtree1': ('u54mtree1.wav', 2, True, "THE TREE'S PIECE, the fight's first part: heavy and slow", 'take a (a phone plays 18 % of it as it came, 7 % of b): eight of its own bars at 56 BPM'),
 'u54mtree2': ('u54mtree2.wav', 2, True, "the tree's piece, the fight's second part: the full weight", 'take a (47 % where a phone plays, and no gaps: b stops at 3, 7 and 11 s)'),
 'u54mchoice': ('u54mchoice.wav', 2, True, "the choice at the tree: one held note and his heart", 'take a (39 % where a phone plays; b 30 %)'),
 'u54mswell': ('u54mswell.wav', 2, False, "a stretch of the road cleared: the score's swell", 'take a (56 % where a phone plays; b came 16 dB quieter)'),
 'u54msting': ('u54msting.wav', 2, False, "a ghost reaches him: the scare's musical hit, with the scare's own sound", 'take a (59 % where a phone plays; b 39 %)'),
 'u54mlift': ('u54mlift.wav', 2, False, "a strand of the tree's hold snaps: the lift", 'take b (all of it where a phone plays; a 48 %)'),
 'u54mfall': ('u54mfall.wav', 2, False, "the way back lost: a low swell and its tail, so even this is not silent", 'take b (31 % where a phone plays; a 25 % and 12 dB quieter)'),
 'u54mrank': ('u54mrank.wav', 2, False, "a stretch's rank shown", 'take b (39 % where a phone plays; a 20 %)'),
 'u54mchantup': ('u54mchantup.wav', 2, False, "CHANT ALOUD: under the nine's chant", 'take a (50 % where a phone plays; b 8 %)'),
}
_made = json.load(open(os.path.join(R, 'music-made.json'))) if os.path.exists(os.path.join(R, 'music-made.json')) else {}
for n, (w, ch, loop, where, why) in WAVS.items():
    m = _made.get(w[:-4]) or (_made.get('stems', {}).get('layers', {}).get(n) if n in ('u54mlow', 'u54mstr', 'u54mdrum') else None) or {}
    P[n] = dict(kind='stem', wav=w, ch=ch, loop=loop, where=where, why=why + (f"; as made a phone plays it at {m['phone_dbfs']} dBFS, peak {m['peak_dbfs']}" if 'phone_dbfs' in m else ''))
COPIES = {  # (v7.1) byte for byte under this chapter's names: what the game already has that IS the thing (filled as the
            #  films and play ask for them)
}
for n, (src, w) in COPIES.items():
    ok = os.path.exists(os.path.join(ROOT, 'assets', 'audio', src + '.mp3')) and os.path.exists(os.path.join(ROOT, 'assets', 'audio-opus', src + '.ogg'))
    P[n] = dict(kind='copy', **{'from': src}, where=w, why=f'a copy of {src} (v7.1)' + ('' if ok else ' (SOURCE MISSING)'))
# (R26, 11 Dec 2026: a fresh run of this script wrote over every hand-made row: the chant's whisper (R24, its own graph),
#  the spliced endings' music, the card's cut wait, two retired sounds and Spirit Vision's two copies, all found by a diff
#  against the last picks before anything was encoded. A row the hand made or kept is KEPT: one marked retired, one with a
#  cut, splice, fade-in, graph or limit of its own, or a copy this script does not name. Everything else is picked again)
HAND = ('retired', 'splice', 'why_splice', 'fc', 'af', 'cut', 'fadein', 'lim', 'hand', 'wav')   # ('wav': a row stems.py made, the films' music and the walk in: kept, never picked again; 16 Dec 2026, a whole run of this script had turned eleven of them back into plain picks)
pp = os.path.join(R, 'picks.json')
if os.path.exists(pp):
    for n, d in json.load(open(pp)).items():
        if n in MADE: continue
        # (v32.0: a head cut this script made itself, `headcut`, is not a hand's work: such a row is picked again, or a
        #  later rule of this script, a TAIL, would never reach it: the creak and the snap kept their abrupt ends that way)
        if d.get('headcut') is not None and not any(f in d for f in HAND if f != 'af'): continue
        if d.get('kind') == 'retired' or any(f in d for f in HAND) or (d.get('kind') == 'copy' and n not in COPIES and n not in P):
            P[n] = d
json.dump(P, open(pp, 'w'), indent=1)
for n, d in P.items(): print(f"{n:12s} {d['kind']:6s} {d.get('take', d.get('from', ''))}  {d['why'][:150]}")
