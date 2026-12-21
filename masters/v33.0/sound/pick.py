"""v33.0 · THE PICKS BY MEASURE (picks.json; each pick's line says why): the last chapter's pick.py (masters/v32.0/sound/
pick.py), its rules unchanged; this chapter's own tables (LEVEL, LOOPS, COPIES); a chapter with no music.json yet is picked
without it. A session has no ears (v10.4): the measure only screens, and every taste pick waits on
Chad's ear (v10.6: the reels in sound/previews).
    python3 -I masters/v33.0/sound/pick.py        (from the repo root)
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
LEVEL = {'u55curtain': -16}   # (a sound's own loudest-50-ms level where -14 dBFS is not its place: the curtains' rings at -14 came
# out of the mp3 encoder 0.9 dB OVER full scale, endcheck 18 Dec 2026: 2 dB lower)
# (v32.0, kept) A VOICED EFFECT (a laugh, a hum, a cry, a groan, a murmur): the transcriber writing the SOUND ITSELF ("Haha.", "Hmm",
# "Ah") is the take, not a word nobody wrote (v25.4's refusal is for a word: "Tadegauga" still refuses a take)
import re
VOCAL = {'u55scream', 'u55gasp', 'u55inhale', 'u55exhale'}   # (v33.0: her scream, his breaths: a voice, no word)
NOISE = re.compile(r'^(?:(?:h+a+)+h*|h+m+|m+|a+h*|o+h*|u+h+|u+g+h+|e+h+|h+u+h+|h+e+h*|o+o+h*|la+)$')
def spoken(n, w):
    if not w: return ''
    if n in VOCAL and all(NOISE.match(t) for t in re.findall(r"[a-z]+", w.lower())): return ''
    return w
# (v32.0, kept) A TAKE NAMED BY ITS OWN MEASURE where the general rule cannot hear what was asked (each line says the measure):
TAKE = {   # (a take named over the measure's pick: name: (its letter, why))
    'u55glimhum': ('a', "steady: its level swings 4.2 dB with no hole; b, louder, swings 26.8 dB with two holes in its body, no hum"),
    # (R33, 21 Dec 2026: the AAA pass's E3) a loop's seam first: a's 15 dB jump where its end meets its start would knock every 8 s
    'u55herbreath': ('b', "a clean loop: its seam 1 dB (a's 15 dB jump at the seam would knock every 8 s)"),
}
# (v32.0, kept) A TAKE THAT ENDS ON ITS OWN SOUND (endcheck.py: its last 10 ms within 35 dB of its loudest 50 ms; v25.5: an effect
# ends in quiet): its last seconds faded out at encode (encode.py `tail`). Each from endcheck's first reading of the encode
TAIL = {   # (v33.0, endcheck's first reading of the encode, 18 Dec 2026: each ended within 35 dB of its loudest 50 ms)
    'u55card': 0.2, 'u55catch': 0.15, 'u55creak': 0.4, 'u55door': 0.35, 'u55moth': 0.4, 'u55switch': [0.2, 'tri', 0.12],
    'u55minibar': [1.0, 'tri', 0.1], 'u55plane': [2.0, 'tri', 0.1], 'u55siren': [1.5, 'tri', 0.1], 'u55trainfar': [2.0, 'tri', 0.1],
}
# (v32.0, kept) A SOUND MADE where no take is the thing (v24.3: "When every generated take fails the measure, make the sound
# instead"): the take, the graph that makes it, and why
MADE = {}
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
# (v33.0) THE SAME SOUND FROM MORE THAN ONE TAKE: the banging comes dozens of times in a night, and one take played every time
# is a machine; the plan's 14 asks "never the same twice running". Its other takes under names of their own, each by the
# same rules as the pick (its silent head cut, harmonised under 35 %, its hit): name: (take, where)
ALSO = {'u55bang2': ('u55bang_d', 'the banging, its second voice (the play and the exchange take the three in turn, never one twice running)'),
        'u55bang3': ('u55bang_c', 'the banging, its third voice')}
for n, (k, where) in ALSO.items():
    if k not in ms: continue
    m = ms[k]; d = dict(kind='fx', take=k, where=where); cut = 0.0
    why = f"{k[-1]}: {m['phone'] * 100:.0f} % where a phone plays, loudest 50 ms {m['loud']} dBFS (the pick, u55bang, is {P.get('u55bang', {}).get('take', '?')[-1:]})"
    if m['first'] > 0.12:
        cut = round(m['first'] - 0.03, 2); d['af'] = f'atrim=start={cut},asetpts=PTS-STARTPTS,afade=t=in:d=0.01'; d['headcut'] = cut; why += f"; its {m['first']:.2f} s silent head cut"
    if m['phone'] < 0.35: d['harm'] = True; why += '; HARMONISED (a phone plays under 35 % of it)'
    d['hit'] = hit(k, cut); d['why'] = why; P[n] = d
# (R33, 21 Dec 2026: the AAA pass's E3) A SOUND HEARD FROM FURTHER OFF, made from one the game already has: the take the pick took,
# through a graph that puts it behind a door and down a corridor (its highs gone, a short room's echo). name: (the sound, where, graph)
FAR = {'u55dingfar': ('u55ding', "the hotel at one in the morning: the lift's bell far down the corridor, through his door (the chapter clock)",
                      'lowpass=f=1000,lowpass=f=1000,aecho=0.7:0.5:60|130:0.35|0.22,volume=-3dB')}
for n, (src, where, af) in FAR.items():
    b = P.get(src)
    if not b or not b.get('take'): continue
    d = dict(kind='fx', take=b['take'], where=where, af=(b['af'] + ',' + af) if b.get('af') else af)
    for k in ('hit', 'headcut', 'tail', 'level'):
        if k in b: d[k] = b[k]
    d['why'] = f"{src}'s pick ({b['take'][-1]}) heard from further off: {af}"; P[n] = d
LOOPS = {}   # (a play cue cut to a loop from its body: name: (seconds, start))
# (the pieces music.sh makes into finished wavs: their rows are WAVS, below, never a raw take's)
MADE_MUSIC = {'u55marrive', 'u55mroom', 'u55mknock', 'u55mmirror', 'u55mxlow', 'u55mxhigh', 'u55mxheld', 'u55mendA', 'u55mendB',
              'u55mendC', 'u55mendD', 'u55mcard', 'u55mclose'}   # (v33.0: all thirteen made by music.sh, 18 Dec 2026)
# (R33, 21 Dec 2026: the AAA pass's E1 and E2) the theme's four candidates are for his ear (sound/previews), the game's own made by
# music.sh from the pick, as the rising layer is; neither is a raw take's row
MADE_MUSIC |= {'u55themeA', 'u55themeB', 'u55mrise'}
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
# (v32.0, kept) THE GAME'S MUSIC AS MADE (music.sh, stems.py: each a finished wav in $MADE, levelled by what a phone plays of it;
# what was measured as each was made is in music-made.json). name: (wav, channels, a loop?, where it plays, why that take)
WAVS = {
    'u55marrive': ('u55marrive.wav', 2, False, 'the arrival film (F0), from its first second: the taxi, the porch, the desk, the lift, the corridor, his door',
                   'take a: a phone plays 24 % of it as it came, holes only at its ends (b 8 %, 9 dB softer); stems.py piece at -17'),
    'u55mroom': ('u55mroom.wav', 2, True, 'the play\'s music in his room, her room and under the question (c_play.js bedsTick), under the films that keep the room',
                 'take a: 57 % where a phone plays, nothing under 120 Hz (b 83 % under 120 Hz, its first 2.4 s silent); a loop of 39.6 s from its body'),
    'u55mknock': ('u55mknock.wav', 2, False, 'the knock film (F1, the first), from its first second',
                  'take a: both takes almost all low strings (a phone plays 4 % and 3 %), a 7 dB the louder, holding to 14.5 s; its low end\'s harmonics laid in'),
    'u55mmirror': ('u55mmirror.wav', 2, False, 'the mirror\'s second film (F2b): the rhythm, the familiar feeling, rising into the high white tone, her face',
                   'take a: 22 % where a phone plays (b 7 %, 93 % under 120 Hz)'),
    'u55mxlow': ('u55mxlow.wav', 2, True, 'THE EXCHANGE: the room\'s turn, low and struck, up while he holds his breath and the room turns; under the night\'s mirror shaking',
                 'take b: a hit every 3 to 4 s, no hole in its body (a strikes every 6 s, holes between); a loop of 34.3 s'),
    'u55mxhigh': ('u55mxhigh.wav', 2, True, 'THE EXCHANGE: his answer, the high white pad, up as the voice in his mouth answers',
                  'take b: its seconds within 3.8 dB, no hole (a 49.8 dB of swing); a loop of 34.3 s'),
    'u55mxheld': ('u55mxheld.wav', 2, True, 'THE EXCHANGE: the quiet after the seventh answer, one held note, under the instinct',
                  'take a: its seconds within 10 dB all through (b sinks 12 dB at 16 to 19 s, in the middle of any loop of it); a loop of 25.5 s'),
    'u55mendA': ('u55mendA.wav', 2, False, 'ending A, from the instinct to the black: release and quiet awe',
                 'take a: 52 % where a phone plays; its first 4.5 s near silent, cut and faded in (b has holes at 9 to 12 and 23 to 25 s)'),
    'u55mendB': ('u55mendB.wav', 2, False, 'ending B, from the instinct to the black: relief that does not settle',
                 'take a: 76 % where a phone plays, holes only at its end (b 58 %, holes at both ends)'),
    'u55mendC': ('u55mendC.wav', 2, False, 'ending C, from the instinct to the black: something broken',
                 'take a: 79 % where a phone plays, one quiet second at 19 s (b sinks under -41 dBFS for its last 18 s)'),
    'u55mendD': ('u55mendD.wav', 2, False, 'ending D, from the instinct to the black: guilt',
                 'take b: 80 % where a phone plays, holes only in its last 8 s (a 68 %, holes at 5 to 7 and 22 to 23 s)'),
    'u55mcard': ('u55mcard.wav', 2, True, 'under the cards after an ending (the outcome, the rank, the lesson): a bed, as long as he reads',
                 'take b: 94 % where a phone plays, its body level from 2 to 28 s (a 5 dB softer); a loop of 24.2 s'),
    'u55mclose': ('u55mclose.wav', 2, True, 'the season\'s close, under the episode card that follows the last chapter of the season',
                  'take b: 89 % where a phone plays, its body level from 13 to 46 s (a has a hole at 14 to 16 s); a loop of 28.3 s'),
    'u55theme': ('u55theme.wav', 2, False, 'THE FINALE\'S THEME (R33\'s E1): under the opening\'s titles over Bangkok at night, and the season\'s close at dawn with its credits',
                 'candidate A, take a, until his ear: a phone plays 79 % of it (A b 40 %, B a 31 %, B b 67 %); its quiet first 5 s the khim alone, its body whole to 86 s'),
    'u55mrise': ('u55mrise.wav', 2, True, 'THE EXCHANGE\'s rising layer (R33\'s E2): under ANSWER IT, higher and louder round by round, held down while a round is open',
                 'take d: all of it where a phone plays, nothing under 120 Hz, holes only at its two ends (c holes at 3 and 6 s; a and b, asked for a pulse and a sub drone, 99 % and 86 % under 120 Hz); a loop from its body'),
}
_made = json.load(open(os.path.join(R, 'music-made.json'))) if os.path.exists(os.path.join(R, 'music-made.json')) else {}
for n, (w, ch, loop, where, why) in WAVS.items():
    m = _made.get(w[:-4]) or None or {}
    P[n] = dict(kind='stem', wav=w, ch=ch, loop=loop, where=where, why=why + (f"; as made a phone plays it at {m['phone_dbfs']} dBFS, peak {m['peak_dbfs']}" if 'phone_dbfs' in m else ''))
COPIES = {  # (v7.1) byte for byte under this chapter's names: what the game already has that IS the thing
    # (SPIRIT VISION's own sounds, episode 4 chapter 4's by way of episode 5 chapter 4's copies, at their levels: e5c4's R79,
    #  "Spirit Vision seems broken in this chapter ... its sound effects is missing")
    'u55vison': ('u54vison', 'Spirit Vision opened'),
    'u55visoff': ('u54visoff', 'Spirit Vision closed'),
    'u55visheart': ('u54heart', 'his heart while his sight is open (the engine\'s pulse)'),
    'u55visbed': ('u54visbed', 'Spirit Vision\'s own bed (a loop)'),
    'u55vismus': ('u54vismus', 'Spirit Vision\'s own music (a loop)'),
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
        # (21 Dec 2026: and a row another recipe made, ANSWER IT's twelve (kind 'echo', sound/echo/make.py): a run of this script
        #  for the glimpses' two sounds dropped all twelve from the record, and rows.py would have taken their rows out of the game)
        if d.get('kind') in ('retired', 'echo') or any(f in d for f in HAND) or (d.get('kind') == 'copy' and n not in COPIES and n not in P):
            P[n] = d
json.dump(P, open(pp, 'w'), indent=1)
for n, d in P.items(): print(f"{n:12s} {d['kind']:6s} {d.get('take', d.get('from', ''))}  {d.get('why', '(made by echo/make.py)')[:150]}")
