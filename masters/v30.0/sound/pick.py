"""v30.0 · THE PICKS BY MEASURE (picks.json; each pick's line says why). v29.0's pick.py, its rules unchanged. A session has
no ears (v10.4): the measure only screens, and every taste pick waits on Chad's ear (v10.6: the reels in sound/previews).
    python3 -I masters/v30.0/sound/pick.py        (from the repo root; keeps picks.json's _voices and lines)
EFFECTS: no word the transcriber writes (v25.4); not near silent; the share a phone plays (over 150 Hz) within 0.08 of the
best; then the fuller (its loudest 50 ms). Under 35 % for a phone: HARMONISED at encode (HARM). A silent head over 0.12 s
cut. `hit`: the second of its loudest 50 ms (where a cue lands).
BEDS: a place's loop crossfade-looped by hand (encode.py xloop, 2 s equal-power, its seam measured); of two takes the one
a phone plays more of, then the steadier (the smaller swing).
MUSIC: no word; the share a phone plays (v10.4) first; then the fewest HOLES in its body (a second 14 dB under its median,
its first 2 s and last 5 s left out: a fade); a play cue (M3, M6) a loop cut from its body (musicloop, a 2 s crossfade).
COPIES: what the game already has that IS the thing, under this chapter's own name (v7.1), byte for byte."""
import json, os, subprocess
import numpy as np
R = os.path.dirname(os.path.abspath(__file__))
ms = {}
for t in ('sfx', 'music', 'tongues'):
    p = os.path.join(R, f'measures-{t}.json')
    if os.path.exists(p): ms.update(json.load(open(p)))
old = json.load(open(os.path.join(R, 'picks.json'))) if os.path.exists(os.path.join(R, 'picks.json')) else {}
P = {k: v for k, v in old.items() if k.startswith('_')}
def raw(k): return os.path.join(R, 'raw', k + '.mp3')
def hit(k, cut):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', raw(k), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    w = 800; c = np.cumsum(np.concatenate([[0.0], x.astype(np.float64) ** 2])); e = (c[w:] - c[:-w]) / w
    return round(max(0.0, np.argmax(e) / 16000 - cut), 2)
for o in json.load(open(os.path.join(R, 'sfx.json'))):
    n = o['name']; takes = [f"{n}_{'abcd'[i]}" for i in range(o['takes']) if f"{n}_{'abcd'[i]}" in ms]
    if not takes: continue
    refused = {k: ms[k]['words'] for k in takes if ms[k]['words']}
    ok = [k for k in takes if k not in refused and ms[k]['loud'] > -55]
    if not ok: P[n] = dict(kind='none', where=o['where'], why='EVERY TAKE REFUSED: ' + '; '.join(f'{k[-1]} "{v}"' for k, v in refused.items())); continue
    kind = 'bed' if o.get('family') == 'bed' else ('loop' if o['loop'] else 'fx')
    best = max(ms[k]['phone'] for k in ok); near = [k for k in ok if ms[k]['phone'] >= best - 0.08]
    k = min(near, key=lambda k: ms[k].get('swing', 0)) if kind == 'bed' else max(near, key=lambda k: ms[k]['loud']); m = ms[k]
    others = ', '.join(f"{t[-1]} {ms[t]['phone']:.2f}/{ms[t]['loud']}" + (f' REFUSED ("{refused[t]}")' if t in refused else '') for t in takes if t != k)
    d = dict(kind=kind, take=k, where=o['where'])
    why = f"{k[-1]}: {m['phone'] * 100:.0f} % where a phone plays, loudest 50 ms {m['loud']} dBFS" + (f", swing {m.get('swing')} dB" if kind == 'bed' else '') + (f' (others, phone/loudest: {others})' if others else '')
    cut = 0.0
    if kind == 'fx' and m['first'] > 0.12:
        cut = round(m['first'] - 0.03, 2); d['af'] = f'atrim=start={cut},asetpts=PTS-STARTPTS,afade=t=in:d=0.01'; why += f"; its {m['first']:.2f} s silent head cut"
    if m['phone'] < 0.35 and kind != 'bed': d['harm'] = True; why += '; HARMONISED (a phone plays under 35 % of it)'
    if kind == 'fx': d['hit'] = hit(k, cut)
    d['why'] = why; P[n] = d
M = json.load(open(os.path.join(R, 'music.json')))
LOOPS = {'u52m3tug': (36, 2), 'u52m6conf': (40, 3), 'u52m6after': (36, 3), 'u52m1sus': (36, 3), 'u52m2dread': (36, 3)}
for o in M:
    n = o['name']; takes = [f"{n}_{'abcd'[i]}" for i in range(o['takes']) if f"{n}_{'abcd'[i]}" in ms]
    if not takes: continue
    def body(k):
        h = ms[k]['holes']; L = ms[k]['len']; return [s for s in h if 2 <= s < L - 5]
    ok = [k for k in takes if not ms[k]['words']]
    k = max(ok, key=lambda k: (round(ms[k]['phone'] / 0.08), -len(body(k)), ms[k]['phone']))
    why = f"{k[-1]}: {ms[k]['phone'] * 100:.0f} % where a phone plays, median {ms[k]['median']} dBFS, holes in its body {body(k) or 'none'} (" + \
          ', '.join(f"{t[-1]} {ms[t]['phone'] * 100:.0f} %, holes {body(t) or 'none'}" + (f' REFUSED ("{ms[t]["words"]}")' if ms[t]['words'] else '') for t in takes if t != k) + ')'
    if n in LOOPS: P[n] = dict(kind='mbed', take=k, secs=LOOPS[n][0], start=LOOPS[n][1], where=o['where'], why=why + f'; a loop of {LOOPS[n][0]} s cut from its body (musicloop: the flattest window, a 2 s crossfade)')
    else: P[n] = dict(kind='music', take=k, where=o['where'], why=why)
# THE TWO LANGUAGES (tongues.json, measures-tongues.json; v25.4: a take the transcriber writes words from is refused)
P['u52pee'] = dict(kind='loop', take='u52pee_d', level=-20, where=json.load(open(os.path.join(R, 'tongues.json')))[0]['where'],
    why='d: no word (a REFUSED: the transcriber writes "so"; b and c wordless too), 78 % where a phone plays (b 56, c 59), 59 % in the voice band (b 13, c 22): the one whose murmur sits where a phone and an ear hear a voice; the steadiest (swing 11 dB). A short loop (0.5 s crossfade by hand). Its level set lower than an effect (-20 at its loudest 50 ms): it lives under the drone')
P['u52thep'] = dict(kind='fx', take='u52thep2_b', level=-16, af='atrim=start=1.6,asetpts=PTS-STARTPTS,afade=t=in:d=0.05,highpass=f=300:poles=2,highpass=f=300:poles=2,lowpass=f=3400:poles=2,lowpass=f=3400:poles=2,acompressor=threshold=-24dB:ratio=3:attack=5:release=120:makeup=2,afade=t=out:st=8.8:d=0.6',
    where="PHO'S THEP: his murmur through the phone's speaker (the call, after \"Let me see him.\"), the gold reaching the cafe",
    why="u52thep2 b, his OWN voice (xYmBpJREC3WfqEFpbPvO, eleven_v4, a hum), its first 1.6 s cut (where the tag was hummed) and put through the phone's band, the voice chain's own (300 to 3400 Hz, masters/v29.0/voices/chain.py BAND): so the transcriber writes NOTHING (heard.py, the house's settings). WHAT WAS REFUSED, all in his voice: u52thep a/b/c, slow syllables, written as words ('Tare om nasa o tira'); u52thep2 a/b/c whole, written 'hmm'/'Mmm' (as v29.0 refused 'Mm.'); a and c through the band still 'Hmm'/'Mmm... hmm'; u52thep3 a/b, a generated wordless murmur (u52thepsrc b) put through the voice changer into his voice, came back a held 50 Hz hum and a held 175 Hz drone ('Heeee...'), no voice in either. UNSURE: it is a HUM, his ear decides whether it reads as a language (previews/u52thep.mp3, every take)")
P['u52zmurmur'] = dict(kind='copy', **{'from': 'u5murmur3'}, where='the call: under Pho\'s Thep, faintly, his OWN trance murmur from that night (a memory in the sound)',
    why='DECLARED REUSE (the plan\'s 11): episode 4 chapter 5\'s u5murmur3, his own wordless trance murmur, byte for byte under this chapter\'s name (v7.1)')
COPY = {
 'u52heart': ('u4heart', 'the tug of war: his heart (kit.pulse)', "chapter 4's single heartbeat, lub-dub"),
 'u52breath': ('u51breath', 'the tug of war: his breath shortening as his strength runs down (a loop, its rate raised as it runs down)', "e5c1's breath loop"),
 'u52vison': ('u4vison', 'Spirit Vision opened (play, the call forced open, the amulet)', "chapter 4's own"),
 'u52visoff': ('u4visoff', 'Spirit Vision closed', "chapter 4's own"),
 'u52clock': ('u5clock', 'the wall clock ticking (10:14 to 10:57 across the tug of war; a loop)', "chapter 5's wall clock, a tick a second"),
 'u52gecko': ('u4os5', 'Thailand: a gecko (with u52bthai); the cafe now and then', "chapter 4's gecko chirp at night"),
 'u52koel': ('k5koel', 'ending A: first light, a koel', "episode 3 chapter 5's koel calling"),
 'u52mynah': ('u5mynah', 'ending A: first light, mynas', "chapter 5's mynah birds"),
 # (not generated: what e5c1 already made IS the thing; credits kept for what is new)
 'u52moto': ('u51moto', 'the street: a motorbike passing far off', "e5c1's motorbike passing"),
 'u52tap': ('u51tap', 'sit with him: water from the tap into a glass', "e5c1's tap running"),
 'u52vjoin': ('u51connect', 'the call: the call connecting', "e5c1's call connecting"),
 'u52vcall': ('u51ring', 'the call: a call ringing out', "e5c1's phone ringing"),
 'u52phonering': ('u51ring', 'endings B and D: his phone ringing', "e5c1's phone ringing"),
}
NOTMADE = {   # in sfx.json, never generated (credits kept): each a small sound a film can do without, or take from the bed
 'u52sign': 'the sign flipped to CLOSED: a soft card tap, lost under the bed; the film can cut on it silent',
 'u52chairs': 'chairs going up on the tables: the opening can use the bed alone, or ask for it',
 'u52tslide': 'the table slid away: under the drone, unheard on a phone',
 'u52napkin': 'the napkin folded over it: too soft to carry on a phone speaker',
 'u52msg': 'a message sent: the phone UI cue the engine already has, or none',
 'u52vend': 'the call ending: the film cuts the call on its picture',
}
for n, w in NOTMADE.items(): P[n] = {'kind': 'notmade', 'why': 'NOT MADE: ' + w}
# MADE HERE BY NUMBER, not generated (R117: the dead line's tone; masters/v30.0/sound/hangup.py writes the take): kept as it was picked
for n in ('u52hangup',):
    if n in old: P[n] = old[n]
for n, (f, w, y) in COPY.items(): P[n] = {'kind': 'copy', 'from': f, 'where': w, 'why': y + ": a COPY under this chapter's name, byte for byte (v7.1)"}
for n, t in json.load(open(os.path.join(R, 'tails.json'))).items() if os.path.exists(os.path.join(R, 'tails.json')) else []:
    if n in P: P[n]['tail'] = t; P[n]['why'] += f'; it ended on its own sound: its last {t} s faded'
# (R23: the rhythm game's music is picked by its beat, sound/beat.py, not here: its pick is kept as it stands)
if 'u52m3beat' in old: P['u52m3beat'] = old['u52m3beat']
# HAND DECISIONS KEPT (9 Dec 2026, R115: run again for eight new effects, the rule above would have undone four decisions
# made after it, among them two sounds retired at R46/R58 brought back): a pick retired by hand (kind 'retired'), one
# written over the rule ('picked over' in its why) or given its HARM by hand ('HARM laid in') stays as it was decided.
for n, v in old.items():
    if not n.startswith('_') and (v.get('kind') == 'retired' or 'picked over' in v.get('why', '') or 'HARM laid in' in v.get('why', '')): P[n] = v
# written in the order the file already has (new names after, sorted), so a run changes only what it decides
order = [n for n in old if n in P] + sorted(n for n in P if n not in old)
open(os.path.join(R, 'picks.json'), 'w').write(json.dumps({n: P[n] for n in order}, indent=1, ensure_ascii=False) + '\n')
print(len(P), 'picks;', sum(1 for v in P.values() if v.get('harm')), 'harmonised;', sum(1 for v in P.values() if v.get('kind') == 'copy'), 'copies')
