#!/usr/bin/env python3
"""far.py <set.py> <name> <pages> [shares] [samples a share]: A STAGE'S LIGHT WORKED OUT BY MANY FREE MACHINES AT ONCE: every page in so many shares, each with a seed of its own, brought home and made one (the mean of them all: 6 shares of 16 are 96 samples). The set's script must be pushed first. SETENV=EVE=1: a word for the set's script, handed on to every machine.
     /home/user/mpenv/bin/python tools/stage/far.py masters/up/e2c1/tekong/square.py square ab 5 12"""
import sys, os, subprocess, re, glob, numpy as np, pathlib; R = pathlib.Path(__file__).resolve().parents[2]; S, NAME, PAGES = sys.argv[1:4]; K = int(sys.argv[4]) if len(sys.argv) > 4 else 5; N = int(sys.argv[5]) if len(sys.argv) > 5 else 12
J = []; PAGES = [p.lower() + ('n' if p.isupper() else '') for p in PAGES]; [J.extend([f'light {NAME} {p}{k}', f'sh tools/stage/far.sh {S} {p} {N} {max(4, N // 2)} {k} ' + os.environ.get('SETENV', '')]) for p in PAGES for k in range(1, K + 1)]      # (a capital letter: that page's night)
r = None if os.environ.get('ASK') else subprocess.Popen(['python3', '-I', 'tools/farm/farm.py', 'ask', *J, '--light', '--twice', '--mins', '25', '--by', 'MAIN'], cwd=R, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True); t = ''
for l in (r.stdout if r else []): print(l.rstrip()[:200], flush=True); t += l
A = [os.environ['ASK']] if os.environ.get('ASK') else [re.search(r'ASKED (\d{8}-MAIN)', t)[1]];      # (ASK=<ask>: one already done, brought home again)
print(subprocess.run(['python3', '-I', 'tools/farm/farm.py', 'files', A[0]], cwd=R, capture_output=True, text=True).stdout.strip()[-300:])
for p in PAGES:
    F = glob.glob(f'/tmp/enc-farm/{A[0]}/files/**/{NAME}-{p}.*.npz', recursive=True); print(p, len(F), 'shares'); assert F, 'no light came back'
    a = s = 0
    for f in F: z = np.load(f); a = a + z['all'].astype(np.float32); s = s + z['sun'].astype(np.float32)
    np.savez_compressed(f'/home/user/gm/bake/{NAME}-{p}.npz', all=(a / len(F)).astype(np.float16), sun=(s / len(F)).astype(np.float16))
print('LIGHT_HOME', NAME)
