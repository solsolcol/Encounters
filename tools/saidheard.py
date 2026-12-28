# tools/saidheard.py [out.json] [id ...] · WHERE EACH LONG LINE'S PIECES ARE REALLY SAID: a recogniser hears the take and gives every word its second; for each break of tools/said.mjs, where the piece's last word ends and the next one begins.
# Then: HEARD=out.json node tools/said.mjs --cuts   lays each break on the take's own pause at that place. Without it --cuts reckons by the pauses alone, which on 28 Dec 2026 stood within a third of a second of the heard place in 132 breaks of 178 and in the wrong pause in eleven.
# Needs: python -m venv <a folder>; pip install faster-whisper (the model, 140 MB, is fetched once). About four seconds a line on four cores.
import json, re, subprocess, difflib, sys, os
import numpy as np
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = sys.argv[1] if len(sys.argv) > 1 else 'heard.json'; ONLY = set(sys.argv[2:])
lines = json.loads(subprocess.run(['node', 'tools/said.mjs', '--long'], capture_output=True, text=True, cwd=ROOT, check=True).stdout)
M = WhisperModel('base.en', device='cpu', compute_type='int8'); norm = lambda w: re.sub(r"[^a-z0-9']", '', w.lower())
def hear(i, prompt):
    f = next(q for q in (f'{ROOT}/assets/audio/{i}.mp3', f'{ROOT}/assets/audio-opus/{i}.ogg') if os.path.exists(q))
    pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout, dtype=np.int16).astype(np.float32) / 32768
    seg, _ = M.transcribe(pcm, language='en', word_timestamps=True, initial_prompt=prompt, beam_size=3)
    return [(norm(w.word), w.start, w.end) for s in seg for w in s.words if norm(w.word)]
out = json.load(open(OUT)) if os.path.exists(OUT) else {}
for i, ps in lines.items():
    if (ONLY and i not in ONLY) or (not ONLY and i in out): continue
    tok, ends = [], []
    for p in ps:
        tok += [n for n in map(norm, p.split()) if n]; ends.append(len(tok))
    best = None
    for prompt in (' '.join(ps)[:200], None):      # (now and then it says nothing at all when it was told what to expect)
        W = hear(i, prompt); sm = difflib.SequenceMatcher(None, tok, [w[0] for w in W], autojunk=False); mp = {a + x: b + x for a, b, n in sm.get_matching_blocks() for x in range(n)}
        if best is None or len(mp) > len(best[1]): best = (W, mp)
        if len(mp) >= 0.6 * len(tok): break
    W, mp = best; row = []
    for e in ends[:-1]:
        a = next((mp[j] for j in range(e - 1, max(e - 3, -1), -1) if j in mp), None); b = next((mp[j] for j in range(e, min(e + 2, len(tok))) if j in mp), None)
        row.append([None if a is None else round(W[a][2], 2), None if b is None else round(W[b][1], 2)])
    out[i] = row; json.dump(out, open(OUT, 'w')); print(i, row, flush=True)
