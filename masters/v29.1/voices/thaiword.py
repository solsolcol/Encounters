# R113: how each take says its Thai word (Phra Ngan, Somdej): the span the English model times for it, cut out and
# heard again by the multilingual model told the language is Thai (so it writes the sound in Thai letters: พระ is "pra",
# a "fra" comes out with ฟ), and by the English model on that span alone; plus each take's words a second and its holes
import subprocess, sys, json, numpy as np
from faster_whisper import WhisperModel
en = WhisperModel('small.en', device='cpu', compute_type='int8'); mu = WhisperModel('small', device='cpu', compute_type='int8')
SPANS = {'pg1nk': (0, 2), 'pg1Ank': (None, None), 'q2D2': (None, None)}
def load(path):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(pcm, dtype=np.float32).copy()
for path in sys.argv[1:]:
    a = load(path); sr = 16000; name = path.split('/')[-1]
    segs, _ = en.transcribe(a, language='en', word_timestamps=True, beam_size=5, vad_filter=False)
    w = [x for s in segs for x in (s.words or [])]
    words = [(x.word.strip(), round(x.start, 2), round(x.end, 2)) for x in w]
    holes = [(words[i][0], words[i + 1][0], round(words[i + 1][1] - words[i][2], 2)) for i in range(len(words) - 1) if words[i + 1][1] - words[i][2] > 0.35]
    # the Thai word's span: pg1nk its first word(s) before "very"; pg1Ank between "the" and "keep"; q2D2 between "one?" and "from"
    lo = hi = None
    low = [x[0].lower().strip('.,?!') for x in words]
    if name.startswith('pg1nk'): lo, hi = 0.0, words[low.index('very')][1]
    elif name.startswith('pg1Ank'): i = max(j for j, t in enumerate(low) if t == 'the'); k = low.index('keep'); lo, hi = words[i][2], words[k][1]
    elif name.startswith('q2D2'): i = low.index('one'); k = low.index('from'); lo, hi = words[i][2], words[k][1]
    seg = a[int(lo * sr): int(hi * sr)]
    th = ' '.join(s.text.strip() for s in mu.transcribe(seg, language='th', beam_size=5, vad_filter=False)[0])
    e2 = ' '.join(s.text.strip() for s in en.transcribe(seg, language='en', beam_size=5, vad_filter=False)[0])
    n = len([x for x in words]); L = len(a) / sr
    print(json.dumps({'take': name, 'secs': round(L, 2), 'words': n, 'wps': round(n / (words[-1][2] - words[0][1]), 2), 'holes': holes,
                      'span': [round(lo, 2), round(hi, 2)], 'thai_heard': th, 'english_on_span': e2}, ensure_ascii=False))
