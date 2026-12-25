# tools/face/voice/say.py · THE SCRIPT'S OWN WORDS LAID ON THE TAKE: when each sound of a line is said. The CMU dictionary and our own list (words.txt) give the sounds of the words; the
#   recogniser tools/face/liptrack.py already uses (wav2vec2, eSpeak's symbols, 20 ms a frame) gives how likely each sound is at each moment; the best path gives each its time. A sound a
#   speaker leaves out (a dropped last t, an r after a vowel) may be passed over at a price; p b m f v hardly ever. Where a line is not written in our letters (Thai) the recogniser's own
#   reading stands. What is in neither list is named, never guessed.
import os, re, json, unicodedata, numpy as np
from net import HOME, HERE, take, wav
PH = os.environ.get('PHMODEL', '/home/user/phmodel') + '/'
A2E = {'AA': 'ɑː ɑ ɒ ɔ ɔː a', 'AE': 'æ a ɐ', 'AH': 'ə ɐ ʌ ɪ ᵻ', 'AO': 'ɔː ɔ ɑː ɒ oː', 'AW': 'aʊ', 'AY': 'aɪ', 'EH': 'ɛ e', 'ER': 'ɚ ɜː ə ɜ', 'EY': 'eɪ e', 'IH': 'ɪ ᵻ i', 'IY': 'iː i', 'OW': 'oʊ əʊ ɔ o', 'OY': 'ɔɪ', 'UH': 'ʊ u', 'UW': 'uː u ʊ',
       'B': 'b', 'CH': 'tʃ', 'D': 'd ɾ', 'DH': 'ð d', 'F': 'f', 'G': 'ɡ', 'HH': 'h ɦ', 'JH': 'dʒ', 'K': 'k', 'L': 'l əl', 'M': 'm m̩ mː', 'N': 'n n̩', 'NG': 'ŋ', 'P': 'p pʰ', 'R': 'ɹ ɚ r ɾ', 'S': 's', 'SH': 'ʃ', 'T': 't ɾ ʔ', 'TH': 'θ t', 'V': 'v', 'W': 'w', 'Y': 'j', 'Z': 'z s', 'ZH': 'ʒ'}
RC = {'AO': 'ɔːɹ oːɹ', 'AA': 'ɑːɹ', 'EH': 'ɛɹ', 'IH': 'ɪɹ', 'IY': 'ɪɹ', 'UH': 'ʊɹ'}                      # (a vowel said together with the r after it)
E2A = {e: a for a, v in reversed(list(A2E.items())) for e in v.split()}
_D = _W = _S = _V = None
def lists():
    global _D, _W
    if _D is None:
        _D, _W = {}, {}
        for l in open(HOME + 'cmudict.dict', encoding='utf8'): w, *p = l.split('#')[0].split(); _D.setdefault(re.sub(r'\(\d+\)$', '', w), p)
        for l in open(HERE + '/words.txt', encoding='utf8'):
            l = l.split('#')[0].split()
            if l: _W[l[0]] = l[1:]
    return _D, _W
def words(tx):                                          # the words as they are said: no stage directions, no marks
    tx = re.sub(r'\[[^\]]*\]', ' ', tx.lower().replace('’', "'")); tx = ''.join(c for c in unicodedata.normalize('NFD', tx) if not unicodedata.combining(c)); return [w.strip("'") for w in re.findall(r"[a-z']+", tx) if w.strip("'")]
def script(tx):
    D, W = lists(); P, miss = [], []
    for i, w in enumerate(words(tx)):
        p = W.get(w) or D.get(w) or W.get(w.replace("'s", '')) or D.get(w.replace("'s", ''))
        if not p: miss.append(w); continue
        P += [(re.sub(r'\d', '', q), int(q[-1] == '1'), w, i) for q in p]
    return P, miss
def hear(x):                                            # the recogniser: log chances, a row each 20 ms or so, and how long a row is
    global _S, _V
    import onnxruntime as ort
    if _S is None: so = ort.SessionOptions(); so.intra_op_num_threads = 2; so.enable_cpu_mem_arena = False; _S = ort.InferenceSession(PH + 'model_quantized.onnx', so, providers=['CPUExecutionProvider']); _V = json.load(open(PH + 'vocab.json'))
    y = np.concatenate([np.zeros(3200, np.float32), x, np.zeros(3200, np.float32)]); z = (y - y.mean()) / np.sqrt(y.var() + 1e-7); lg = _S.run(None, {_S.get_inputs()[0].name: z[None].astype(np.float32)})[0][0]
    lp = lg - lg.max(1, keepdims=True); return lp - np.log(np.exp(lp).sum(1, keepdims=True)), len(y) / len(lg) / 16000
def path(lp, P):                                        # the best way through the line: each sound's first, last and surest row
    ids = []
    for i, q in enumerate(P):
        c = A2E[q[0]].split() + (RC[q[0]].split() if i + 1 < len(P) and P[i + 1][0] == 'R' and q[0] in RC else []); ids.append([_V[e] for e in c if e in _V])
    E = np.stack([np.log(np.exp(lp[:, k]).sum(1) + 1e-9) for k in ids], 1); B = lp[:, 0]; T, n = E.shape; NG = -1e9; pen = [-40.0 if q[0] in ('P', 'B', 'M', 'F', 'V') else -7.0 for q in P]
    b = np.full(n + 1, NG); b[0] = 0; q = np.full(n, NG); bp = np.zeros((T, 2 * n + 1), np.int32)                      # b[i]: between, i sounds done; q[i]: on sound i
    for i in range(n): b[i + 1] = max(b[i + 1], b[i] + pen[i])
    for t in range(T):
        nb, nq = np.full(n + 1, NG), np.full(n, NG)
        for i in range(n + 1): s, f = max([(b[i], 2 * i)] + ([(q[i - 1], 2 * i - 1)] if i > 0 else [])); nb[i] = s + B[t]; bp[t, 2 * i] = f
        for i in range(n):
            o = [(q[i], 2 * i + 1), (b[i], 2 * i)] + ([(q[i - 1], 2 * i - 1)] if i > 0 and not set(ids[i]) & set(ids[i - 1]) else []); s, f = max(o); nq[i] = s + E[t, i]; bp[t, 2 * i + 1] = f
        for i in range(n):
            if nb[i] + pen[i] > nb[i + 1]: nb[i + 1] = nb[i] + pen[i]; bp[t, 2 * i + 2] = -(2 * i) - 1
        b, q = nb, nq
    s = 2 * n if b[n] >= q[n - 1] else 2 * n - 1; hit = {}; t = T - 1
    while t >= 0:
        while bp[t, s] < 0: s = -(bp[t, s] + 1)
        if s % 2: hit.setdefault((s - 1) // 2, []).append(t)
        s = bp[t, s]; t -= 1
    return [(i, min(v), max(v), v[int(np.argmax([E[u, i] for u in v]))], float(np.exp(max(E[u, i] for u in v)))) for i, v in sorted(hit.items())]
def heard(lp, hop):                                     # no script to lay: the sounds as the recogniser hears them
    pr = np.exp(lp); R = {v: k for k, v in _V.items()}; O, prev = [], -1
    for i, k in enumerate(lp.argmax(1)):
        if k != prev and k > 3 and R[int(k)] != '|': O.append([R[int(k)], i, float(pr[i, k]), i, i])
        elif k == prev and k > 3 and O: O[-1][4] = i; O[-1][1:3] = [i, float(pr[i, k])] if pr[i, k] > O[-1][2] else O[-1][1:3]
        prev = k
    at = lambda j: round((j + 0.5) * hop - 0.2, 3); return [dict(p=E2A.get(e, E2A.get(e.rstrip('ːʰʲ'), '?')), t=at(c), a=at(a), b=at(z), sure=round(q, 3), stress=0, word='', w=-1) for e, c, q, a, z in O]
def lay(tx, x):
    """a line's words and its recording -> { p: [{p, t (surest moment), a, b, sure, stress, word, w}], words: [[word, from, to]], miss: [words in neither list] }"""
    P, miss = script(tx); lp, hop = hear(x); at = lambda j: round((j + 0.5) * hop - 0.2, 3)
    if not P or re.search(r'[฀-๿一-鿿]', re.sub(r'\[[^\]]*\]', '', tx)): return dict(p=heard(lp, hop), words=[], miss=miss, heard=True)
    O = [dict(p=P[i][0], t=at(c), a=at(a), b=at(z), sure=round(q, 3), stress=P[i][1], word=P[i][2], w=P[i][3]) for i, a, z, c, q in path(lp, P)]; W = {}
    for q in O: W.setdefault(q['w'], [q['word'], q['a'], q['b']]); W[q['w']][2] = q['b']
    return dict(p=O, words=[W[k] for k in sorted(W)], miss=miss)
