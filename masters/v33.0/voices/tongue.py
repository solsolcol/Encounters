#!/usr/bin/env python3
"""v33.0 · voices/tongue.py: THE LANGUAGE OF NO LANGUAGE, HEARD (the plan's 14: "made-up syllables that sound like no real
language (checked so it is not Thai, Pali, Chinese or English) ... every take put through a transcriber and refused if it
writes English words out of it (v25.4)"; e5c2's Phi language was held to the same, masters/v30.0/sound/batch13.py).

    python3 -I masters/v33.0/voices/tongue.py <take.mp3> [...]          (from the repo root; prints one block a take)

Each take is heard twice, with NO prompt (a prompt writes the words back, R110 of episode 4 chapter 5):
  EN   faster-whisper small.en, forced to English: whatever English it can make of the take, word by word with how sure
       it is. A take is REFUSED where this writes real English words (read here, by me, line by line; e5c2's refusals
       were "Hallelujah!", "Time to rule.", "We're here"); made-up words written back as made-up words pass.
  ANY  faster-whisper small (multilingual): the three languages it most believes the take is, and what it writes in the
       first. Thai (th), Chinese (zh, yue) or a language whose words it writes cleanly at high belief is a lead to listen for.
And measured: the voiced span (frames within 40 dB of the take's loudest), words a second, and whether the take ENDS ON
SIGNAL (its last 50 ms within 30 dB of its loudest: an end on signal must be a whole word, v18.6)."""
import json, os, subprocess, sys
import numpy as np

def pcm(p, sr=16000):
    # (the samples are handed to the transcriber as they are: its own decoder refuses this machine's PyAV)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype='<i2').astype(np.float32) / 32768.0

def span(x, sr=16000, hop=0.01):
    n = int(sr * hop); fr = [float(np.sqrt(np.mean(x[i:i + n] ** 2)) + 1e-9) for i in range(0, len(x) - n, n)]
    db = 20 * np.log10(np.array(fr)); top = db.max(); on = np.where(db > top - 40)[0]
    t0, t1 = (on[0] * hop, (on[-1] + 1) * hop) if len(on) else (0, 0)
    tail = 20 * np.log10(float(np.sqrt(np.mean(x[-int(sr * 0.05):] ** 2))) + 1e-9)
    return t0, t1, len(x) / sr, tail > top - 30, top

def main(files):
    from faster_whisper import WhisperModel
    en = WhisperModel('small.en', device='cpu', compute_type='int8')
    ml = WhisperModel('small', device='cpu', compute_type='int8')
    out = {}
    for f in files:
        x = pcm(f); t0, t1, dur, onsig, top = span(x)
        segs, _ = en.transcribe(x, beam_size=5, condition_on_previous_text=False, word_timestamps=True, vad_filter=False)
        words = [(w.word.strip(), round(w.probability, 2)) for s in segs for w in (s.words or [])]
        segs2, info = ml.transcribe(x, beam_size=5, condition_on_previous_text=False, vad_filter=False)
        text2 = ' '.join(s.text.strip() for s in segs2)
        langs = sorted((info.all_language_probs or []), key=lambda a: -a[1])[:3]
        k = os.path.splitext(os.path.basename(f))[0]
        out[k] = {'en': ' '.join(w for w, _ in words), 'enWords': words, 'any': text2,
                  'langs': [[l, round(p, 2)] for l, p in langs], 'voice': [round(t0, 2), round(t1, 2)], 'dur': round(dur, 2),
                  'endsOnSignal': bool(onsig)}
        print('%-12s %.2f s, voice %.2f-%.2f%s' % (k, dur, t0, t1, '  ENDS ON SIGNAL' if onsig else ''))
        print('   EN  : %s' % ' '.join('%s(%.2f)' % (w, p) for w, p in words))
        print('   ANY : %s  [%s]' % (text2, ', '.join('%s %.2f' % (l, p) for l, p in langs)))
    return out

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    res = main(a)
    if os.environ.get('OUT'): json.dump(res, open(os.environ['OUT'], 'w'), indent=1, ensure_ascii=False)
