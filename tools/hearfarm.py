#!/usr/bin/env python3
"""tools/hearfarm.py · A CHAPTER'S NEW TAKES HEARD AND PICKED ON THE FREE MACHINES (28 Dec 2026: 92 lines of three takes each took forty minutes here, beside everybody else's work). The house's own rules and measures (masters/v31.0/voices/pick.py: a clean end, no odd hole, no tag said, not rushed, the words as written), unchanged; only where they run.
The takes must be pushed (masters/<v>/voices/raw/<key>_<a..l>.mp3 for the keys of prompts2.json).
  python3 -I tools/hearfarm.py ask <v> [<how many machines, 6>] [--by WHO]     asks for every line of prompts2.json not yet in picks2.json
  python3 -I tools/hearfarm.py join <v> <ask>                                   what they answered, into picks2.json; says which lines want a look
  (there: python3 tools/hearfarm.py part <v> <key> <key> ...)"""
import importlib.util, json, os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W, v = sys.argv[1], sys.argv[2]; V = os.path.join(R, 'masters', v, 'voices'); N = '3' if v == 'v29.0' else '2'; P = json.load(open(V + '/prompts%s.json' % N, encoding='utf-8')); out = V + '/picks%s.json' % N      # (the love spell's 2 are its own older pass: tools/talk.py)
if W == 'ask':
    A = [a for a in sys.argv[3:] if not a.startswith('--')]; by = sys.argv[sys.argv.index('--by') + 1] if '--by' in sys.argv else 'VOICE'; A = [a for a in A if a != by]; n = int(A[0]) if A else 6
    done = json.load(open(out)) if os.path.exists(out) else {}; K = [k for k in P if k not in done and os.path.exists(V + '/raw/%s_a.mp3' % k)]; print(len(K), 'lines to be heard on', n, 'machines'); c = []
    for i in range(n):
        if K[i::n]: c += ['heard %d of %d' % (i + 1, n), "git sparse-checkout add '/masters/%s/voices/raw/*.mp3' && ls masters/%s/voices/raw | wc -l && { command -v ffmpeg > /dev/null || { sudo apt-get update -qq; sudo apt-get install -y -qq --no-install-recommends ffmpeg; } > /tmp/apt.log 2>&1 || tail -n 3 /tmp/apt.log; } && pip install -q faster-whisper numpy && python3 tools/hearfarm.py part %s %s" % (v, v, v, ' '.join(K[i::n]))]      # (the farm leaves every sound under masters/ out of what it lays there: this chapter's takes are asked for, by the files' own name: a folder's name alone loses against the rule that leaves every .mp3 out)
    sys.exit(subprocess.run([sys.executable, '-I', R + '/tools/farm/farm.py', 'ask', *c, '--want', 'assets', '--on', 'github', '--mins', '20', '--by', by]).returncode if c else 0)
if W == 'join':
    subprocess.run([sys.executable, '-I', R + '/tools/farm/farm.py', 'files', sys.argv[3]], timeout=170, stdout=subprocess.DEVNULL)      # (what they left there is fetched first: `ask` brings the words home, not the files)
    d = os.path.join('/tmp/enc-farm', sys.argv[3]); res = json.load(open(out)) if os.path.exists(out) else {}; n = 0
    for a, _, F in os.walk(d):
        for f in F:
            if f.startswith('heard-') and f.endswith('.json'): q = json.load(open(os.path.join(a, f))); n += len(q); res.update(q)
    json.dump({k: res[k] for k in P if k in res}, open(out, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print(n, 'lines joined;', len(res), 'of', len(P), 'picked; wanting a look:', [k for k, r in res.items() if r.get('flag')], '; not heard:', [k for k in P if k not in res]); sys.exit(0)
import numpy as np, inspect
from faster_whisper import WhisperModel
s = importlib.util.spec_from_file_location('pk', os.path.join(R, 'masters/v31.0/voices/pick.py')); pk = importlib.util.module_from_spec(s); s.loader.exec_module(pk); model = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4); res = {}
for k in sys.argv[3:]:
    who, text = P[k]['who'], P[k]['prompt']; paths = {l: V + '/raw/%s_%s.mp3' % (k, l) for l in 'abcdefghijkl'}; takes = {l: pk.measure(model, p, text) for l, p in paths.items() if os.path.exists(p)}
    if not takes: print(k, 'NO TAKES'); continue
    n = len(pk.norm(text)); med = float(np.median([t['e_last'] - t['e_first'] for t in takes.values()])) if len(takes) > 1 else None; sc = {l: pk.score(t, who, n, med, False) for l, t in takes.items()}; pick = min(sc, key=lambda l: sc[l]); rest = [l for l in sc if l != pick]; why = ''
    if rest:
        best = min(rest, key=lambda l: sc[l])
        for i in range(5):
            if sc[pick][i] < sc[best][i]: why = pk.WHY[i] or 'the tighter read'; break
        else: why = 'equal by every measure: the first'
    flag = [] if tuple(sc[pick][:3]) == (0, 0, 0) else list(sc[pick][:3]); res[k] = dict(who=who, text=text, pick=pick, why=why, med=med, takes=takes, flag=flag, pali=False); t = takes[pick]
    print('%-8s %s of %s len %5.2f wps %4.2f sim %.2f hole %.2f %s%s | %s' % (k, pick, ''.join(sorted(takes)), t['len'], t['wps'], t['sim'], t['hole'], why, '  <-- CHECK ' + str(flag) if flag else '', t['heard'][:90]), flush=True)
os.makedirs(os.environ.get('FARM_OUT', '/tmp'), exist_ok=True); json.dump(res, open(os.path.join(os.environ.get('FARM_OUT', '/tmp'), 'heard-%s.json' % sys.argv[3]), 'w'), indent=1, ensure_ascii=False); print(len(res), 'lines heard')
