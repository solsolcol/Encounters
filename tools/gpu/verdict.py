#!/usr/bin/env python3
"""verdict.py <the answers> <the changed files, a path a line> [<the build's own log>] · DID THIS BUILD PASS EVERYTHING THE GATE ASKED? (25 Dec 2026, MAIN's find: build 243's twenty-four inventories had all ended INVENTORY_EXIT 1, and tools/gpu/watch.sh still wrote "passed and is home", for it asked the motion check and the build alone. Home refused it, and the machine would never have made that number again.)
Asked by watch.sh on the machine that makes the builds; tools/ship.py asks the same of the same files at home, in more words. Exit 1 and the reasons, a line each. AN ANSWER THAT IS NOT THERE IS A NO: every chapter among the changed files must have been stepped on both frames and held against its inventory (Unstepped: in its commit lets the two steppings go, never the inventory).
    python3 -I tools/gpu/verdict.py --prove <the answers> <the changed files> [<log>]     plants every kind of fault in a copy of them; each must be refused, and the copy as it is must pass"""
import os, re, shutil, sys, tempfile
KEY = r'ch[1-5]|e\d+c\d+'; FINALE = 'e5c5'

def reasons(res, over, log=None, free=()):
    def text(f):
        try: return open(os.path.join(res, f), encoding='utf-8', errors='replace').read()
        except OSError: return None
    bad = []; ask = lambda f, ok, what: bad.append(what + (' (no answer)' if text(f) is None else '')) if text(f) is None or not ok(text(f)) else None; passed = lambda t: 'PASSED:' in t and 'NOT PASSED' not in t and 'CHECK_EXIT 0' in t
    ask('build.txt', lambda t: 'BUILD_EXIT 0' in t, 'it was not built'); ask('filmcheck.txt', passed, 'the finale did not pass the motion check'); ask('filmcheck-e5c5-phone.txt', passed, "the finale did not pass it on a phone's frame")
    ask('lates.txt', lambda t: 'LATES_EXIT 0' in t, 'a face goes against its own line (lates)'); ask('askscan.txt', lambda t: 'ASKSCAN_EXIT 0' in t, 'something is asked for that is not there (askscan)')
    for f in ('pass.json', 'passes/pass-phone.json'):
        if not os.path.exists(os.path.join(res, f)): bad.append('no ' + f)
    try: K = sorted({m[1] for l in open(over, encoding='utf-8') for m in [re.search('(?:^|/)assets/(' + KEY + r')\.[0-9a-f]{10}\.js$', l.strip())] if m} - {FINALE})
    except OSError: K = []; bad.append('no list of what it changes')
    K = sorted(set(K) | {m[1] for f in os.listdir(res) for m in [re.fullmatch('(?:inventory|filmcheck)-(' + KEY + r')(?:-phone)?\.txt', f)] if m and m[1] != FINALE}) if os.path.isdir(res) else K
    for k in K:
        for f, w in (('', "a desktop's frame"), ('-phone', "a phone's frame")):
            if k not in free: ask(f'filmcheck-{k}{f}.txt', passed, f'{k} did not pass the motion check on {w}')
        ask(f'inventory-{k}.txt', lambda t: 'INVENTORY_EXIT 0' in t and 'its stage not run' not in t, f'{k}: its inventory did not pass with its stage running')
    if log is not None and 'on its way home' not in (open(log, encoding='utf-8', errors='replace').read() if os.path.exists(log) else ''): bad.append('it was not sent home')
    return bad

def unstepped():
    try:
        sys.dont_write_bytecode = True; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, os.path.join(R, 'tools/filmcheck')); import gate; return gate.unstepped('HEAD')
    except Exception as e: print('the commits could not be read for "Unstepped": ' + str(e)[:120], file=sys.stderr); return set()

def prove(res, over, log):
    T = tempfile.mkdtemp(); wrong = 0; olds = sorted(f[10:-4] for f in os.listdir(res) if re.fullmatch('inventory-(' + KEY + r')\.txt', f)); k = olds[len(olds) // 2] if olds else None; free = unstepped()
    def put(f, a, b):
        def go(d, o, l): p = l if f == 'LOG' else o if f == 'OVER' else os.path.join(d, f); t = open(p, encoding='utf-8', errors='replace').read(); assert a in t, (f, a); open(p, 'w', encoding='utf-8').write(t.replace(a, b))
        return go
    gone = lambda f: lambda d, o, l: os.remove(os.path.join(d, f))
    L = [('as it is', None), ('the build failed', put('build.txt', 'BUILD_EXIT 0', 'BUILD_EXIT 1')), ('no word of the build', gone('build.txt')), ('the finale refused', put('filmcheck.txt', 'PASSED:', 'NOT PASSED:')), ("the finale's phone never answered", gone('filmcheck-e5c5-phone.txt')), ('a face against its line', put('lates.txt', 'LATES_EXIT 0', 'LATES_EXIT 1')), ('something asked for that is not there', put('askscan.txt', 'ASKSCAN_EXIT 0', 'ASKSCAN_EXIT 1')), ('no pass written', gone('pass.json')), ('a changed chapter nobody asked anything of', put('OVER', '\n', '\nassets/e1c9.0123456789.js\n'))]
    if log: L.append(('not sent', put('LOG', 'on its way home', 'nowhere')))
    if k: L += [(k + ': something is gone', put(f'inventory-{k}.txt', 'INVENTORY_EXIT 0', 'INVENTORY_EXIT 1')), (k + ': its inventory never answered', gone(f'inventory-{k}.txt'))] + ([] if k in free else [(k + ': refused on a phone', put(f'filmcheck-{k}-phone.txt', 'PASSED:', 'NOT PASSED:')), (k + ': never stepped on a desktop', gone(f'filmcheck-{k}.txt'))])
    for n, go in L:
        d = os.path.join(T, str(len(os.listdir(T)))); shutil.copytree(res, d, ignore=lambda p, F: [f for f in F if f.endswith(('.tgz', '.mp4', '.png', '.jpg'))]); o = d + '.over'; shutil.copy(over, o); l = None
        if log: l = d + '.log'; shutil.copy(log, l)
        if go: go(d, o, l)
        B = reasons(d, o, l, free); good = bool(B) == bool(go); wrong += not good; print(('ok   ' if good else 'WRONG') + f' {n}: ' + ('; '.join(B[:2])[:150] or 'passes'))
    shutil.rmtree(T, ignore_errors=True); print(f'{len(L)} cases, {wrong} wrong'); return wrong

if __name__ == '__main__':
    A = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(A) < 2: print(__doc__); sys.exit(2)
    if '--prove' in sys.argv: sys.exit(1 if prove(A[0], A[1], A[2] if len(A) > 2 else None) else 0)
    B = reasons(A[0], A[1], A[2] if len(A) > 2 else None, unstepped()); print('; '.join(B) or 'passed'); sys.exit(1 if B else 0)
