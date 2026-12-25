#!/usr/bin/env python3
"""hunkledger.py · EVERY CHANGE, NUMBERED, EACH WITH A VERDICT (R225, Chad, 24 Dec 2026: "your bug hunts need to be super comprehensive, exhaustive, checking every changes, updates, code, merges, everything from today and yesterday").
    python3 -I tools/hunkledger.py make <from ref> <out folder>     every changed piece of every source file between that ref and HEAD (git's own hunks), with a number, its place today, the change's first commit; one list a reader (readers.json: which files are whose)
    python3 -I tools/hunkledger.py check <out folder>                 what has no verdict yet, reader by reader. A reader writes <out folder>/<reader>.verdicts.tsv: number <tab> sound|meant|FAULT <tab> why in a few words"""
import json, os, re, subprocess, sys, glob
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); g = lambda *a: subprocess.run(['git', '-C', R, *a], capture_output=True).stdout.decode('utf-8', 'replace')
WHO = [(r'^tools/face/|^masters/v34.0/', 'recipes'), (r'^src/faces/|^masters/v33.0/parts/c_zface', 'hunt-faces'), (r'parts/(b_world|b_worldr_rows|b_worldh_hotel|b_worldx_life|b_worldu_above|b_worldz_people|c_cast)', 'hunt-world'), (r'parts/(c_zzbridge|y_zbridge|y_endings|c_play|d_play|a_head|a_sounds|a_lines|z_tail|c_yfilm|c_people)|voicelines|strings\.js', 'hunt-flow'), (r'^src/main\.js|^shell\.html|^build\.py|^wrap\.py|hudlayout|lightseeds|tools/hud|fixturetest|chaptertest|hudtest|tools/(namescan|shadowscan|usebefore|cssscan|patchthree)', 'hunt-old'), (r'.', 'h-review')]
if sys.argv[1] == 'make':
    ref, out = sys.argv[2], sys.argv[3]; os.makedirs(out, exist_ok=True); files = [f for f in g('diff', '--name-only', ref, 'HEAD', '--', 'src', 'masters/v33.0/parts', 'masters/v34.0/light', 'masters/v34.0/faces', 'shell.html', 'build.py', 'wrap.py', 'tools/filmcheck', 'tools/face', 'fixturetest.mjs', 'chaptertest.mjs', 'hudtest.mjs', 'testlib.mjs').split('\n') if f and re.search(r'\.(m?js|py|html|css|sh)$', f) and not re.search(r'src/chapters/e5/e5c5\.js$', f)]
    n = 0; L = {}
    for f in files:
        d = g('diff', '-U0', ref, 'HEAD', '--', f); who = next(w for p, w in WHO if re.search(p, f))
        for m in re.finditer(r'(?m)^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@.*\n((?:[-+\\].*\n?)*)', d):
            n += 1; b = m[5]; L.setdefault(who, []).append(dict(n=n, file=f, at=int(m[3]), lines=int(m[4] or 1), out=len(re.findall(r'(?m)^-', b)), into=len(re.findall(r'(?m)^\+', b)), first=next((x[1:].strip() for x in b.split('\n') if x.startswith('+') and len(x) > 6), next((x[1:].strip() for x in b.split('\n') if x), ''))[:140], text=b[:6000]))
    for w, a in L.items():
        json.dump(a, open(f'{out}/{w}.json', 'w'), ensure_ascii=False); open(f'{out}/{w}.txt', 'w').write('\n'.join(f"#{h['n']} {h['file']}:{h['at']} (-{h['out']} +{h['into']}) {h['first']}" for h in a) + '\n'); print(w, len(a), 'changes in', len({h['file'] for h in a}), 'files,', sum(h['into'] for h in a), 'lines in,', sum(h['out'] for h in a), 'out')
    print(n, 'changes in all')
else:
    out = sys.argv[2]; tot = done = 0
    for j in sorted(glob.glob(out + '/*.json')):
        w = os.path.basename(j)[:-5]; a = json.load(open(j)); v = {}; p = f'{out}/{w}.verdicts.tsv'
        if os.path.exists(p):
            for l in open(p, encoding='utf-8'):
                q = l.rstrip('\n').split('\t')
                for k in re.findall(r'\d+(?:-\d+)?', q[0].replace('#', '')):
                    a0, b0 = (k.split('-') + [k])[:2]
                    for i in range(int(a0), int(b0) + 1): v[i] = q[1] if len(q) > 1 else '?'
        m = [h['n'] for h in a if h['n'] not in v]; tot += len(a); done += len(a) - len(m); c = {}
        for h in a: c[v.get(h['n'], 'NONE')] = c.get(v.get(h['n'], 'NONE'), 0) + 1
        print(f"{w:12s} {len(a) - len(m)} of {len(a)}", c, ('left: ' + ' '.join('#%d' % x for x in m[:20]) + (' ...' if len(m) > 20 else '')) if m else '')
    print(f'{done} of {tot} changes have their verdict')
