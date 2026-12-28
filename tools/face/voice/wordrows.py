# tools/face/voice/wordrows.py · A CHAPTER'S ROWS FROM ITS WORDS ALONE (F-CAST, 25 Dec 2026): python3 tools/face/voice/wordrows.py <out.json> @<chapter>|<line> ... [--not zv]
#   Since R187 the lips are made from the words (lips.py); of the voice network's work only the moment of each word and sound is still read. That much needs no network, no graphics card and no download: the script's words laid
#   on the take by the small recogniser (say.py), a second or two a line. Out: rows.py's own shape with nothing on the face yet, for lips.py and engine/pack.mjs (chapter.sh, gzipped as data/<chapter>-rows.json.gz).
#   `--not zv`: whoever is never seen while he speaks (the player). A word in neither list is named: write it in words.txt, never guess.
#   A sound that is no line of the script (u53chant, a murmur with no words in it) may be named too: its sounds are put down as the recogniser hears them, and the lips are made of those.
#   (28 Dec 2026, R300: a chapter's talk written again whole) A NEW RECORDING, before the game knows it: <line>=<file>, made again whatever stands there; its words from --talk <a chapter's script/talk2.json> where that names the line, else the
#   registry's. All of it in one command, from a folder of takes to the game's own file: masters/v34.0/faces/newtakes.sh.
import os, sys, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import say
from net import take, wav
from speak import registry
ARKIT = 'eyeBlinkLeft eyeLookDownLeft eyeLookInLeft eyeLookOutLeft eyeLookUpLeft eyeSquintLeft eyeWideLeft eyeBlinkRight eyeLookDownRight eyeLookInRight eyeLookOutRight eyeLookUpRight eyeSquintRight eyeWideRight jawForward jawLeft jawRight jawOpen mouthClose mouthFunnel mouthPucker mouthLeft mouthRight mouthSmileLeft mouthSmileRight mouthFrownLeft mouthFrownRight mouthDimpleLeft mouthDimpleRight mouthStretchLeft mouthStretchRight mouthRollLower mouthRollUpper mouthShrugLower mouthShrugUpper mouthPressLeft mouthPressRight mouthLowerDownLeft mouthLowerDownRight mouthUpperUpLeft mouthUpperUpRight browDownLeft browDownRight browInnerUp browOuterUpLeft browOuterUpRight cheekPuff cheekSquintLeft cheekSquintRight noseSneerLeft noseSneerRight tongueOut'.split()
A = sys.argv[1:]; no = (A.pop(A.index('--not') + 1), A.remove('--not'))[0].split(',') if '--not' in A else []; talk = (A.pop(A.index('--talk') + 1), A.remove('--talk'))[0] if '--talk' in A else None; out = A.pop(0); V = registry()
NEW = dict(a.split('=', 1) for a in A if '=' in a); A = [a.split('=', 1)[0] for a in A]; SAID = {l['key']: l['text'] for s in json.load(open(talk, encoding='utf-8')) for l in s['lines'] if l.get('key')} if talk else {}
K = [k for a in A for k in ([i for i, r in V.items() if r.get('ch') == a[1:] and r.get('who') and i[:2] not in no] if a.startswith('@') else [a])]; O = json.load(open(out)) if os.path.exists(out) else {}; miss = {}
for k in K:
    if k in O and k not in NEW: continue
    f = NEW.get(k) or take(k)
    if not f: print(f'{k}: no take'); continue
    tx = SAID.get(k) or (V.get(k) or {}).get('text') or ''
    if not tx and k in NEW: sys.exit(f'{k}: nobody says what its words are (neither the registry nor --talk)')
    x = wav(f); L = say.lay(tx, x); n = int(np.ceil(len(x) / 16000 * 30)) + 1; O[k] = dict(names=ARKIT, rate=30, w=[[0] * len(ARKIT)] * n, gap=[0] * n, say=L)
    if L.get('miss'): miss[k] = L['miss']
    print(k, round(len(x) / 16000, 2), len(L['words']), 'words', ' '.join(L.get('miss') or []), flush=True)
    if len(O) % 20 == 0: json.dump(O, open(out + '.t', 'w')); os.replace(out + '.t', out)
json.dump(O, open(out + '.t', 'w')); os.replace(out + '.t', out); print(len(O), 'lines', ('; in neither list: ' + ', '.join(f"{k}: {' '.join(v)}" for k, v in miss.items())) if miss else '')
