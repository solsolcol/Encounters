#!/usr/bin/env python3
"""v29.1 (R112) — the re-said lines of the older episodes, two takes each, heard and one picked; copied from masters/v25.0/voices/pick.py

The house rule for a pick (v18.6): a CLEAN END first (an end on signal must be a whole word, checked by word timings),
then NO ODD HOLE, then the TIGHTER READ; and no tag may be spoken (v5.28). Each take is transcribed here with word
timings (faster-whisper small.en, on this machine — nothing uploaded), and measured with ffmpeg:
  - its length, the silence before the first word and after the last;
  - the words against the script's (the tags in [brackets] and the punctuation set aside): how many of the script's
    words were heard, and whether a tag word was said before the line began;
  - the longest gap between two words (a hole);
  - whether the file ends on signal (its last 60 ms louder than -45 dBFS) and, if so, whether a whole word ends there.
A chant (Pali) is not English: its words are not scored, only its end, its holes and its length.
Writes picks.json (the pick and every measure, for each line) and prints a table. Run from the repo root:
    python3 masters/v29.1/voices/pick.py
    python3 masters/v29.1/voices/pick.py --rescore   (the end's loudness and the voice's span by energy measured again,
                                                      every pick made again, nothing transcribed)
"""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, 'raw')
sys.path.insert(0, os.path.join(HERE, '..', 'script'))
ns = {}
src = open(os.path.join(HERE, '..', 'script', 'lines.py'), encoding='utf-8').read()
exec(compile(src.split("if __name__")[0], 'lines.py', 'exec'), ns)
LINES = ns['LINES']
CHANTS = {'lc2namo', 'lc2sak1', 'lc2sak2', 'lc2sak3'}
# (R113) a pick made by ear-for-the-language over the rule's order, with its reason (the rule cannot hear a Thai word):
# the multilingual model told the span is Thai writes what it hears in Thai letters (masters/v29.1/voices/thaiword.py)
OVERRIDE = {'pg1nk': ('c', "the Thai word: a says 'Frang-an' (heard ฟรังอัน, an f), b ends on full voice inside 'you' (3 dB under its "
                           "speech), d 'Clang man'; c says Phra Ngan the Thai way (heard พร่างงาน) and ends 20 dB under its speech, "
                           "the last of 'you' fading: faded 0.06 s in the chain, not 0.12, so the fade takes no more of the word")}

def norm(s):
    s = re.sub(r'\[[^\]]*\]', ' ', s)
    s = s.lower().replace('…', ' ').replace("'", '')
    return [w for w in re.sub(r'[^a-z0-9 ]+', ' ', s).split() if w]

def tags(s):
    return [w.lower() for t in re.findall(r'\[([^\]]*)\]', s) for w in re.findall(r'[A-Za-z]+', t)]

def decoded(path, sr=16000):
    """the take's samples as a player hears them (mono, 16 kHz)"""
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', path, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def probe_len(path):
    """(R113, 3 Dec 2026) the DECODED length: an mp3's container duration (ffprobe's format=duration, used here until
    then) runs 30 to 40 ms past its last sample, so the end's loudness was read over silence that is not in the take
    (-91 dB for an end on full voice) and every take's end passed as clean"""
    return len(decoded(path)) / 16000

def tail_db(path, secs=0.01):
    """(R113) the loudness of the take's LAST `secs` of decoded samples (dBFS, RMS), and how far that is UNDER the
    take's own speech (the RMS of its 10 ms frames over -45 dBFS): an end 3 dB under the speech is a word cut off,
    one 25 dB or more under it a word that had ended"""
    import numpy as np
    x = decoded(path); n = int(16000 * secs); f = x[:len(x) // 160 * 160].reshape(-1, 160)
    db = 20 * np.log10(np.maximum(np.sqrt((f ** 2).mean(1)), 1e-9)); act = db[db > -45]
    speech = 10 * np.log10(np.mean(10 ** (act / 10))) if len(act) else -99.0
    end = 20 * np.log10(max(float(np.sqrt(np.mean(x[-n:] ** 2))), 1e-9))
    return round(end, 1), round(speech - end, 1)

def speech_span(path, sr=16000):
    """where the voice is, by energy: 20 ms frames over the peak - 38 dB, gaps under 0.24 s bridged"""
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', path, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).astype(np.float64); w = int(sr * 0.02)
    d = 20 * np.log10(np.maximum(np.array([np.sqrt(np.mean(x[i:i + w] ** 2)) for i in range(0, len(x) - w, w)]), 1e-9))
    idx = np.where(d > d.max() - 38)[0]
    return (round(float(idx[0]) * 0.02, 3), round(float(idx[-1] + 1) * 0.02, 3)) if len(idx) else (0.0, 0.0)

def rescore():
    """--rescore: the measures of picks.json taken again where they were wrong (the end's loudness, the voice's span by
    energy), and every pick made again by the same rule, without transcribing anything"""
    res = json.load(open(os.path.join(HERE, 'picks.json')))
    changed = []
    for lid, v in res.items():
        for k, t in v['takes'].items():
            path = os.path.join(RAW, f'{lid}_{k}.mp3')
            t['tail_db'], t['under'] = tail_db(path)
            e0, e1 = speech_span(path)
            t['e_first'], t['e_last'] = e0, e1
            on_signal = t['under'] < 25
            # an end ON signal is clean only if the last word (whisper's timing) ended 0.12 s or more before it: the
            # chain fades a take's last 0.12 s (eleven_v3 ends on its last sample, v5.30), which must never eat a word
            t['clean_end'] = bool((not on_signal) or (t['len'] - t['last']) >= 0.12)
        def score(k):
            t = v['takes'][k]; chant = lid in CHANTS
            ok = t['clean_end'] and not t['tag_said'] and (chant or t['sim'] >= 0.8)
            return (0 if ok else 1, 1 if t['hole'] > (2.2 if chant else 1.4) else 0, round(t['e_last'] - t['e_first'], 2))
        old = v['pick']
        pick = min(v['takes'], key=score)
        v['pick'] = pick
        if len(v['takes']) == 2:
            o = 'b' if pick == 'a' else 'a'; s0, s1 = score(pick), score(o)
            v['why'] = ['only clean/valid take' if s0[0] < s1[0] else 'no odd hole' if s0[1] < s1[1] else 'the tighter read']
        if pick != old: changed.append((lid, old, pick, v['why']))
        t = v['takes'][pick]
        print(f"{lid:9} {pick}  len {t['len']:6.2f}  voice {t['e_first']:.2f}-{t['e_last']:.2f}  end {t['tail_db']:6.1f} dB  clean {t['clean_end']}  sim {t['sim']:.2f}")
    txt = json.dumps(res, indent=1, ensure_ascii=False)           # (made whole first: a failed dump must not leave half a file)
    open(os.path.join(HERE, 'picks.json'), 'w').write(txt)
    print('changed:', changed)

def main():
    from faster_whisper import WhisperModel
    import numpy as np
    globals()['np'] = np
    model = WhisperModel('small.en', device='cpu', compute_type='int8')
    res = {}
    for lid, who, where, text in LINES:
        want = norm(text)
        takes = {}
        for k in ('a', 'b', 'c', 'd'):
            path = os.path.join(RAW, f'{lid}_{k}.mp3')
            if not os.path.exists(path):
                continue
            pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
            audio = np.frombuffer(pcm, dtype=np.float32).copy()          # (decoded here: this machine's PyAV is older than faster-whisper's)
            # (R113) no prompt: given the script as its prompt the model wrote the script back, whatever was said
            # ("Somdej" heard so in a take that says "someday"), so the words were never really checked
            segs, _ = model.transcribe(audio, language='en', word_timestamps=True, beam_size=5, vad_filter=False)
            words = [w for s in segs for w in (s.words or [])]
            heard = ' '.join(w.word.strip() for w in words)
            L = probe_len(path)
            first = words[0].start if words else 0.0
            last = words[-1].end if words else 0.0
            gaps = [words[i + 1].start - words[i].end for i in range(len(words) - 1)]
            hole = max(gaps) if gaps else 0.0
            tdb, under = tail_db(path)
            hw = norm(heard)
            got = sum(1 for w in want if w in hw)
            sim = got / max(1, len(want))
            tg = tags(text)
            tag_said = bool(tg) and lid not in CHANTS and any(w in tg for w in hw[:2]) and not any(w in want[:2] for w in hw[:2])
            on_signal = under < 25                                    # (R113: against the take's own speech, not -45 dBFS)
            clean_end = (not on_signal) or (L - last) >= 0.12         # the chain's fade must never eat a word
            takes[k] = dict(len=round(L, 3), first=round(first, 3), last=round(last, 3), tail=round(L - last, 3), tail_db=tdb, under=under,
                            hole=round(hole, 3), sim=round(sim, 3), tag_said=tag_said, clean_end=clean_end, heard=heard)
        def score(k):
            t = takes[k]; chant = lid in CHANTS
            ok = t['clean_end'] and not t['tag_said'] and (chant or t['sim'] >= 0.8)
            speech = t['last'] - t['first']
            return (0 if ok else 1, 1 if t['hole'] > (2.2 if chant else 1.4) else 0, round(speech, 2))
        pick = min(takes, key=score) if takes else None
        why = []
        if pick and len(takes) == 2:
            o = 'b' if pick == 'a' else 'a'; s0, s1 = score(pick), score(o)
            why.append('only clean/valid take' if s0[0] < s1[0] else 'no odd hole' if s0[1] < s1[1] else 'the tighter read')
        if pick and len(takes) > 2 and not why:
            why.append('only clean/valid take' if sum(1 for k in takes if score(k)[0] == 0) == 1 and score(pick)[0] == 0 else 'the tighter read')
        if lid in OVERRIDE and OVERRIDE[lid][0] in takes:
            pick, why = OVERRIDE[lid][0], [OVERRIDE[lid][1]]
        res[lid] = dict(who=who, text=text, pick=pick, why=why, takes=takes)
        t = takes.get(pick, {})
        flag = '' if t and t['clean_end'] and not t['tag_said'] and (lid in CHANTS or t['sim'] >= 0.8) else '  <-- CHECK'
        print(f"{lid:9} {pick}  len {t.get('len', 0):6.2f}  sim {t.get('sim', 0):.2f}  hole {t.get('hole', 0):.2f}  tail {t.get('tail', 0):.2f}{flag}  | {t.get('heard', '')[:90]}", flush=True)
    json.dump(res, open(os.path.join(HERE, 'picks.json'), 'w'), indent=1, ensure_ascii=False, default=lambda o: o.item() if hasattr(o, 'item') else str(o))
    bad = [k for k, v in res.items() if not v['pick'] or not v['takes'][v['pick']]['clean_end'] or v['takes'][v['pick']]['tag_said']
           or (k not in CHANTS and v['takes'][v['pick']]['sim'] < 0.8)]
    print('lines needing a look:', bad)

if __name__ == '__main__':
    rescore() if '--rescore' in sys.argv else main()
