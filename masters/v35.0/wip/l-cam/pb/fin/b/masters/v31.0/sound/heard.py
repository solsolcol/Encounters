"""v31.0 · THE WORDLESS CHECK (v25.4): every take of a wordless sound through a transcriber here (faster-whisper small.en,
nothing uploaded; the connector's Scribe beside it for the picks): a take it writes words from is refused.
    python3 -I masters/v31.0/sound/heard.py <file.mp3> [...]     (prints one JSON row a file; heard.json gathers them)"""
import json, os, sys, subprocess
import numpy as np
from faster_whisper import WhisperModel
M = WhisperModel('small.en', device='cpu', compute_type='int8')
HERE = os.path.dirname(os.path.abspath(__file__)); J = os.path.join(HERE, 'heard.json')
H = json.load(open(J)) if os.path.exists(J) else {}
for p in sys.argv[1:]:
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    segs, _ = M.transcribe(x, language='en', beam_size=3, vad_filter=True, no_speech_threshold=0.5)   # the house's (masters/v28.0/sound/measure.py)
    t = ' '.join(s.text.strip() for s in segs if s.no_speech_prob < 0.5).strip()
    H[os.path.basename(p)[:-4]] = t
    print(os.path.basename(p), repr(t), flush=True)
json.dump(H, open(J, 'w'), indent=1, ensure_ascii=False)
