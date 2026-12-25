#!/usr/bin/env python3
"""mergepast.py · WHAT WAS EVER IN THE GAME AND IS GONE (R220, 24 Dec 2026: "You don't think you need to go back and check on everything before i asked for it?"). Walks every commit from a ref to now, reads the game's own lists in each
(mergegate.py's: assets, sounds, engine functions and constants, words, voice lines, page elements, and every chapter's functions, constants, spoken lines, sounds and assets), and prints every name that is not there today with the commit that took it out.
    python3 -I tools/mergepast.py <from ref> [--patches <folder of agents' folders>]   ·   with --patches: every line each agent's patch added, and whether the game (or its parts) still holds it"""
import re, subprocess, sys, os, glob, collections
from concurrent.futures import ProcessPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = sys.argv[1:]
g = lambda *a: subprocess.run(['git', '-C', R, *a], capture_output=True).stdout.decode('utf-8', 'replace'); rx = lambda p, s: set(re.findall(p, s, re.M))
def sec(s, a):
    i = s.find(a); return s[i:s.index('\n};', i)] if i >= 0 else ''
def lists(blob_path):                                                       # (one version of one file: what it holds)
    sha, p = blob_path; s = g('cat-file', 'blob', sha); o = {}
    if p == 'build.py': o['asset'] = rx(r"^    '([a-z0-9]+)':\s+\('assets/", s)
    elif p == 'src/main.js': o['sound'] = rx(r"(?:^|[{,])\s*'?([A-Za-z0-9_]+)'?\s*:\s*\[", sec(s, 'const STING_SAMPLE = {')); o['engine function'] = rx(r'^(?:async )?function ([A-Za-z0-9_$]+)\(', s); o['engine constant'] = rx(r'^(?:const|let|var) ([A-Za-z0-9_$]+) =', s)
    elif p == 'src/strings.js': o['word'] = rx(r"^\s*'([A-Za-z0-9_.]+)':", s)
    elif p == 'src/voicelines.js': o['voice line'] = rx(r"\bid:\s*[\"']([A-Za-z0-9_]+)[\"']", s)
    elif p == 'shell.html': o['page element'] = rx(r'\bid="([^"]+)"', s)
    else:
        k = os.path.basename(p)[:-3]; o[k + ' function'] = rx(r'^\s*(?:async )?function ([A-Za-z0-9_$]+)\(', s); o[k + ' constant'] = rx(r'^    (?:const|let|var) ([A-Za-z0-9_$]+) =', s); o[k + ' sound asked'] = rx(r"'(u5[0-9][a-z0-9]+|z5[a-z0-9]+)'", s); o[k + ' asset asked'] = rx(r"'([pwe][45][0-9][a-z0-9]+)'", s); o[k + ' line asked'] = rx(r"\b((?:zv|ch|ck|dr|ph)5[0-9][a-z0-9]+)\b", s)
    return blob_path, o
def main():
    ref = A[0]; files = ['build.py', 'src/main.js', 'src/strings.js', 'src/voicelines.js', 'shell.html'] + [p for p in g('ls-files', 'src/chapters').split() if p.endswith('.js')]
    log = g('log', '--reverse', '--first-parent', '--format=C %h %ad %s', '--date=format:%d %b %H:%M', '--raw', '--no-abbrev', ref + '..HEAD', '--', *files); ev = []; c = None
    for l in log.split('\n'):
        if l.startswith('C '): c = l[2:]
        elif l.startswith(':'):
            m = re.match(r':\d+ \d+ ([0-9a-f]+) ([0-9a-f]+) \w+\t(.*)$', l)
            if m and m[3] in files: ev.append((c, m[3], m[1], m[2]))
    blobs = {(b, p) for _, p, a, b in ev if set(b) != {'0'}} | {(a, p) for _, p, a, b in ev if set(a) != {'0'}}; now = {}
    for p in files:
        b = g('hash-object', p).strip(); g('hash-object', '-w', p); blobs.add((b, p)); now[p] = b
    print(f'{len(ev)} changes in {len(set(e[0] for e in ev))} commits, {len(blobs)} versions', flush=True)
    with ProcessPoolExecutor(4) as ex: L = dict(ex.map(lists, sorted(blobs), chunksize=8))
    gone = collections.OrderedDict()
    for c, p, a, b in ev:
        A0, B0 = L.get((a, p), {}), L.get((b, p), {}); N = L[(now[p], p)]
        for k in A0:
            for n in sorted(A0[k] - B0.get(k, set()) - N.get(k, set())): gone[(k, n)] = c
    by = collections.OrderedDict()
    for (k, n), c in gone.items(): by.setdefault(c, collections.OrderedDict()).setdefault(k, []).append(n)
    for c, d in by.items():
        print('\n' + c[:170])
        for k, ns in d.items(): print(f'    {k}: {", ".join(ns[:40])}' + (f' ... ({len(ns)})' if len(ns) > 40 else ''))
    print(f'\n{len(gone)} names gone since {ref}')
def patches(folder):
    tree = {}; src = glob.glob(R + '/src/**/*.*', recursive=True) + glob.glob(R + '/masters/v33.0/**/*.js', recursive=True) + glob.glob(R + '/masters/v3[34].0/**/*.*', recursive=True) + glob.glob(R + '/tools/**/*.*', recursive=True) + [f for f in glob.glob(R + '/*.*') if not f.endswith(('hellnote.html', 'wrapped.html', 'bundle.js'))] + glob.glob(R + '/docs/**/*.md', recursive=True); norm = lambda s: re.sub(r'\s+', ' ', s).strip(); have = set()
    for f in set(src):
        if os.path.getsize(f) < 6e6 and re.search(r'\.(m?js|py|sh|json|html|md|css)$', f):
            for l in open(f, encoding='utf-8', errors='replace'): have.add(norm(l))
    words = {h: set(re.findall(r'[A-Za-z_][A-Za-z0-9_]{3,}', h)) for h in have if len(h) > 24} if '--show' in A else {}
    for P in sorted(glob.glob(folder + '/*/*.diff') + glob.glob(folder + '/*/*.patch'), key=os.path.getmtime):
        add = []; cur = ''
        for l in open(P, encoding='utf-8', errors='replace'):
            if l.startswith('+++ '): cur = l[4:].split('\t')[0].strip()
            elif l.startswith('+') and not l.startswith('+++'):
                t = norm(l[1:])
                if len(t) > 24: add.append((cur, t))
        if not add: continue
        lost = [(f, t) for f, t in add if t not in have]; print(f'{os.path.relpath(P, folder):44s} {len(add):5d} lines added, {len(add) - len(lost):5d} still there word for word, {len(lost):5d} not')
        if '--show' in A and lost:                                             # (what stands in its place now: the nearest line, by the words they share)
            for f, t in lost[:int(A[A.index('--show') + 1])]:
                w = set(re.findall(r'[A-Za-z_][A-Za-z0-9_]{3,}', t)); best = max(((len(w & v) / max(1, len(w)), h) for h, v in words.items() if w & v), default=(0, '')); print(f"   {'CHANGED' if best[0] >= 0.75 else 'GONE?  '} {best[0]:.2f} {os.path.basename(f)} | {t[:170]}\n             now: {best[1][:170]}")
if __name__ == '__main__':
    if '--patches' in A: patches(A[A.index('--patches') + 1])
    else: main()
