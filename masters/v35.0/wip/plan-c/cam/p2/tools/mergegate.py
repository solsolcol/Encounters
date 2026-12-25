#!/usr/bin/env python3
"""mergegate.py · WHAT THE GAME HAD AGAINST WHAT IT HAS (R218, 24 Dec 2026: "With the heavy parallel work, it becomes even more important to check for clashes, regression, bugs, code review, merge problems"; that hour a
list-making step had dropped five rooms' light from the build with not a word). Run after every merge, before its build is sent.
    python3 -I tools/mergegate.py <git ref of the last build that went live> [--chapters e5c5] [--gone name,name] [--to <the git ref the build was made from>] [--dist <new build> <live build>]
Reads both trees from their own lists: the asset table, every chapter's asset list, the sounds, the voice lines, the words, the engine's verbs, the page's elements, every function and every named moment of the chapter; every other chapter byte for byte;
every shipped file. ANOTHER CHAPTER IS CHANGED ONLY WHERE A COMMIT SINCE THEN SAYS SO, in a line of its own: `Chapters: e5c4, e3c1 (what)`; it is then read as the finale is, name by name, and no longer byte for byte (v35.0, R238 to R242: the older chapters, nothing removed);
and what a commit takes away on purpose stands in its line `Gone, meant: a, b`. Without --to the new side is the working tree; a build is always judged by --to, its own commit (the tree here has gone on to the next one: build 185 was refused for 186's work). Anything GONE stops it (exit 1) unless named in --gone; what is new or changed is listed to be read."""
import re, subprocess, sys, os, hashlib, json
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = sys.argv[1:]; ref = A[0]; opt = lambda k, d='': A[A.index(k) + 1] if k in A else d; okch = set(opt('--chapters', 'e5c5').split(',')); named = set(x for x in opt('--gone').split(',') if x); bad = 0
def old(p):
    r = subprocess.run(['git', '-C', R, 'show', f'{ref}:{p}'], capture_output=True); return r.stdout.decode('utf-8', 'replace') if r.returncode == 0 else ''
TO = opt('--to')
said = subprocess.run(['git', '-C', R, 'log', '--format=%B', f'{ref}..{TO or "HEAD"}'], capture_output=True, text=True).stdout + '\n' + opt('--said').replace('\\n', '\n')      # (--said: the message of the commit about to be made)
okch |= {k for l in re.findall(r'(?mi)^chapters: *(.+)$', said) for k in re.findall(r'\b(?:ch[1-5]|e[2-9]c[1-5])\b', l)} | {'chtest'}      # (chtest: the fixture, no part of the game: its own test proves it)
named |= {x.strip() for l in re.findall(r'(?mi)^gone, meant: *(.+)$', said) for x in re.sub(r'\(.*?\)', '', l).split(',') if x.strip()}      # (the reason in brackets is for people: with it "cy (a name inside the old painter)" was no name, 25 Dec 2026)
def disk(p):
    try: return open(os.path.join(R, p), encoding='utf-8', errors='replace').read()
    except FileNotFoundError: return ''
def new(p):
    if not TO: return disk(p)
    r = subprocess.run(['git', '-C', R, 'show', f'{TO}:{p}'], capture_output=True); return r.stdout.decode('utf-8', 'replace') if r.returncode == 0 else ''
def cmp(what, a, b, show=14, need=True):
    global bad; a, b = set(a), set(b); gone = sorted(a - b); add = sorted(b - a); stop = [g for g in gone if g not in named and g.split('.')[-1] not in named and os.path.splitext(os.path.basename(g))[0] not in named]      # (a sound named as going takes its files with it)
    if stop or (need and not a): bad += 1      # (a list that reads nothing checks nothing: it stops the gate too)
    print(('STOP ' if stop or (need and not a) else 'ok   ') + what.ljust(34) + f'{len(a):5d} -> {len(b):5d}' + (f'   GONE: {", ".join(gone[:show])}' + (' ...' if len(gone) > show else '') if gone else '') + (f'   new: {", ".join(add[:show])}' + (' ...' if len(add) > show else '') if add else ''))
rx = lambda pat, s, f=re.M: re.findall(pat, s, f)
b0, b1 = old('build.py'), new('build.py'); cmp('asset table (build.py)', rx(r"^    '([a-z0-9]+)':\s+\('assets/", b0), rx(r"^    '([a-z0-9]+)':\s+\('assets/", b1))
def hosted(s):                                                              # (the set of assets only the hosted site carries: one that falls out of it goes into the single file, one that falls in is lost to it)
    i = s.find('E2_ONLY = {'); return set(re.findall(r"'([a-z0-9]+)'", s[i:s.index('}', i)])) if i >= 0 else set()
cmp('hosted-only assets (build.py)', hosted(b0), hosted(b1))
m0, m1 = old('src/main.js'), new('src/main.js'); sec = lambda s, a: (lambda i: s[i:s.index('\n};', i)] if i >= 0 else '')(s.find(a))
SND = r"(?:^|[{,])\s*'?([A-Za-z0-9_]+)'?\s*:\s*\["; cmp('sounds (STING_SAMPLE)', rx(SND, sec(m0, 'const STING_SAMPLE = {')), rx(SND, sec(m1, 'const STING_SAMPLE = {')))      # (many stand on one line)
cmp('engine functions (main.js)', rx(r'^(?:async )?function ([A-Za-z0-9_$]+)\(', m0), rx(r'^(?:async )?function ([A-Za-z0-9_$]+)\(', m1)); cmp('engine constants (main.js)', rx(r'^(?:const|let|var) ([A-Za-z0-9_$]+) =', m0), rx(r'^(?:const|let|var) ([A-Za-z0-9_$]+) =', m1))
cmp('words (strings.js)', rx(r"^\s*'([A-Za-z0-9_.]+)':", old('src/strings.js')), rx(r"^\s*'([A-Za-z0-9_.]+)':", new('src/strings.js'))); cmp('voice lines (voicelines.js)', rx(r"\bid:\s*[\"']([A-Za-z0-9_]+)[\"']", old('src/voicelines.js')), rx(r"\bid:\s*[\"']([A-Za-z0-9_]+)[\"']", new('src/voicelines.js')))
cmp("page's elements (shell.html)", rx(r'\bid="([^"]+)"', old('shell.html')), rx(r'\bid="([^"]+)"', new('shell.html'))); cmp("HUD's rows (hudlayout.json)", rx(r'"(?:id|sel)":\s*"([^"]+)"', old('src/hudlayout.json')), rx(r'"(?:id|sel)":\s*"([^"]+)"', new('src/hudlayout.json')))
ls = subprocess.run(['git', '-C', R, 'ls-tree', '-r', '--name-only', ref, 'src', 'assets', 'shell.html', 'build.py', 'wrap.py'], capture_output=True, text=True).stdout.split('\n'); chf = [p for p in ls if re.match(r'src/chapters/.*\.js$', p)]
for p in chf:
    k = os.path.basename(p)[:-3]; a, b = old(p), new(p)
    if k not in okch:
        if a != b: bad += 1; print('STOP ' + f'{k}: another chapter, changed ({len(a)} -> {len(b)} characters)')
        continue
    if k != 'e5c5':      # (an older chapter: its names, and every line, sound and thing it asks for by name; tools/inventory.mjs reads the rest of it in every build)
        q = lambda s: set(re.findall(r"['\"`]([A-Za-z0-9_]+)['\"`]", s)); L = set(rx(r"\bid:\s*[\"']([A-Za-z0-9_]+)[\"']", old('src/voicelines.js'))); N = set(rx(SND, sec(m0, 'const STING_SAMPLE = {'))); T = set(rx(r"^    '([a-z0-9]+)':\s+\('assets/", b0))
        for w, f in (('functions', lambda s: rx(r'^\s*(?:async )?function ([A-Za-z0-9_$]+)\(', s)), ('constants', lambda s: rx(r'^\s*(?:const|let|var) ([A-Za-z0-9_$]+) =', s)), ('spoken lines asked for', lambda s: q(s) & L), ('sounds asked for', lambda s: q(s) & N), ('assets asked for', lambda s: q(s) & T)): cmp(f'{k}: {w}', f(a), f(b), need=False)
        print(f'     {k}: lines {a.count(chr(10))} -> {b.count(chr(10))}'); continue
    fn = lambda s: rx(r'^\s*(?:async )?function ([A-Za-z0-9_$]+)\(', s); ct = lambda s: rx(r'^    (?:const|let|var) ([A-Za-z0-9_$]+) =', s); cmp(f'{k}: functions', fn(a), fn(b)); cmp(f'{k}: constants', ct(a), ct(b)); cmp(f'{k}: spoken lines asked for', rx(r"\b((?:zv|ch|ck|dr)55[a-z0-9]+)\b", a), rx(r"\b((?:zv|ch|ck|dr)55[a-z0-9]+)\b", b))
    cmp(f'{k}: sounds asked for', rx(r"'(u55[a-z0-9]+|z5[a-z0-9]+)'", a), rx(r"'(u55[a-z0-9]+|z5[a-z0-9]+)'", b)); cmp(f'{k}: assets asked for', rx(r"'([pw]5[0-9][a-z0-9]+)'", a), rx(r"'([pw]5[0-9][a-z0-9]+)'", b)); print(f'     {k}: lines {a.count(chr(10))} -> {b.count(chr(10))}')
have = subprocess.run(['git', '-C', R] + (['ls-tree', '-r', '--name-only', TO] if TO else ['ls-files']) + ['src', 'assets', 'shell.html', 'build.py', 'wrap.py'], capture_output=True, text=True).stdout.split('\n'); gone = [p for p in ls if p and (p not in have if TO else not os.path.exists(os.path.join(R, p)))]; cmp('source and asset files', [p for p in ls if p], [p for p in ls if p and p not in gone] + [p for p in have if p])
ch = subprocess.run(['git', '-C', R, 'diff', '--name-only', ref] + ([TO] if TO else []) + ['--', 'src', 'assets', 'shell.html', 'build.py', 'wrap.py'], capture_output=True, text=True).stdout.split(); print('     changed since: ' + ', '.join(ch))
if '--built' in A:                                                            # (the build itself against the list of what is live: tools/gpu/list.txt, names without their hashes)
    un = lambda n: re.sub(r'\.[0-9a-f]{10}(?=\.)', '', n); nd = A[A.index('--built') + 1]; cmp("the build's files, against the live", {un(l.strip()) for l in disk('tools/gpu/list.txt').split('\n') if l.strip()}, {un(os.path.relpath(os.path.join(r, f), nd)) for r, _, fs in os.walk(nd) for f in fs})
if '--dist' in A:
    i = A.index('--dist'); nd, od = A[i + 1], A[i + 2]; base = lambda d: {re.sub(r'\.[0-9a-f]{10}(?=\.)', '', os.path.relpath(os.path.join(r, f), d)): os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(d) for f in fs}; o, n = base(od), base(nd); cmp("the build's files", o, n)
    for k in sorted(set(o) & set(n)):
        if abs(n[k] - o[k]) > max(4096, 0.02 * o[k]): print(f'     size: {k} {o[k]} -> {n[k]}')
print('THE GATE: ' + (f'{bad} STOP: read each, put it back or name it' if bad else 'nothing lost')); sys.exit(1 if bad else 0)
