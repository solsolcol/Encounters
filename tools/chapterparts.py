#!/usr/bin/env python3
"""tools/chapterparts.py · A CHAPTER WRITTEN BY HAND IN ONE FILE, CUT INTO PARTS SO THAT EVERY LANE HAS FILES OF ITS OWN (v35.0, 24 Dec 2026; docs/V35.0-STANDARD.md 2.3 and 3.2, move M11)

    python3 -I tools/chapterparts.py split e2c5 [--to DIR]      cuts src/chapters/e2/e2c5.js into masters/up/e2c5/parts/*.js, and proves that joined again they are that file to the byte (tools/assemble.py --chapter e2c5).
                                                                From then on the parts are where the chapter is changed, and src/chapters/e2/e2c5.js is made: never edited by hand again.
                                                                (All sixteen were cut on 24 Dec 2026: masters/up/README.md)
    python3 -I tools/chapterparts.py same ch5                   THE ONE COMMAND, WHICHEVER OF THE TWO WAS CHANGED, its parts or its file (`take` is the same). THE CHAPTER'S FILE WAS CHANGED (a patch made against src/chapters/ch5.js, a word from his sheet): the change is laid on its parts, each line in the part it came from, and proved: put
                                                                together again they are that file to the byte. Any of the twenty-five. Where the parts hold work of their own, what was changed in the file since the last commit is laid on it (a place both
                                                                changed stops it) and the file put together. A line no part owns (copied from a pinned file, written from the script, or by an edit) is named, and nothing is written.
    python3 -I tools/chapterparts.py show e2c5                  its parts (or, not cut yet, the parts it would be cut into): each with its lines and the words it begins with
    python3 -I tools/chapterparts.py --prove [key ...]          every chapter to the byte: put together from its parts and held against the file in src/chapters, and the nine against their own old assembler as well (one not
                                                                cut yet is cut and joined in a folder thrown away)

A DAY'S WORK: change the parts; tools/assemble.py --chapter <key>; the build does the rest: it holds every chapter against its parts (tools/assemble.py --same) and refuses where the two differ.
WHERE THE CUTS ARE TOLD: masters/up/<key>/chapter.json: `order`, the parts one after another, and `cuts`, for each but the first the WORDS IT BEGINS WITH: a text (a heading's line, a function's, two lines where one is not enough) that
stands in the file exactly once, at the beginning of a line. Never a line's number: a chapter that has been changed since is cut in the same places, and one whose heading is gone or stands twice stops with an error that names it.
THE NAMES are the lanes' (the standard's 3.2): head (what the chapter declares, its words), look, sounds, world, light, people, cast, films, endings, play, tail (the registration); a second piece of one lane further down the file is <lane>_<what it is>.
`world_paint` is the drawn surfaces. A lane owns every part that begins with its name.
"""
import collections, json, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.dont_write_bytecode = True
import assemble as A

LANES = ('head', 'look', 'sounds', 'world', 'light', 'people', 'cast', 'faces', 'films', 'endings', 'play', 'tail')


def told(key):
    where = A.configs()
    if key not in where: A.die('no chapter.json tells of %r' % key)
    C = A.config(key)
    if not C.get('cuts'): A.die('%s is made of parts already (%s): there is nothing to cut' % (key, A.rel(where[key])))
    return C


def places(C, text):
    """[part, where it begins]: each cut's words found exactly once, at the beginning of a line, in the parts' own order"""
    order, cuts, out, last = C['order'], C['cuts'], [], -1
    if order[0] in cuts: A.die('%s: the first part begins where the file does' % C['key'])
    if set(order[1:]) != set(cuts): A.die('%s: `order` and `cuts` differ: %s' % (C['key'], ', '.join(sorted(set(order[1:]) ^ set(cuts)))))
    for i, name in enumerate(order):
        if name.split('.')[0].split('_')[0] not in LANES: A.die('%s: %s is named after no lane (%s)' % (C['key'], name, ', '.join(LANES)))
        if i == 0: out.append((name, 0)); last = 0; continue
        w = cuts[name]; w = w if isinstance(w, str) else '\n'.join(w); at, n = -1, 0; p = text.find(w)
        while p >= 0:
            if p == 0 or text[p - 1] == '\n': n += 1; at = p if at < 0 else at
            p = text.find(w, p + 1)
        if n != 1: A.die('%s: %s begins with words that stand %d times in %s, not once: %r' % (C['key'], name, n, C['out'], w[:120]))
        if at <= last: A.die('%s: %s begins before the part that stands over it in `order`' % (C['key'], name))
        out.append((name, at)); last = at
    return out


def cut(C, folder):
    src = open(os.path.join(A.ROOT, C['out']), 'rb').read(); text = src.decode('utf-8'); P = places(C, text); os.makedirs(folder, exist_ok=True); took = []
    for (name, a), b in zip(P, [p[1] for p in P[1:]] + [len(text)]):
        body = text[a:b].encode('utf-8'); took.append((name, text.count('\n', 0, a) + 1, text.count('\n', a, b)))
        with open(os.path.join(folder, name), 'wb') as f: f.write(body)
    made = A.assemble(C, folder)[0].encode('utf-8')
    if made != src: A.die('%s: joined again the parts are not the file (%s against %s): nothing may be built on them' % (C['key'], A.sha(made)[:12], A.sha(src)[:12]))
    return took, src


def split(key, to=None):
    C = told(key); folder = os.path.abspath(to) if to else os.path.join(C['here'], C.get('parts', 'parts'))
    if os.path.isdir(folder) and any(f.endswith('.js') for f in os.listdir(folder)): A.die('%s has its parts already: a second cut would write over what was changed in them (%s)' % (key, A.rel(folder)))
    took, src = cut(C, folder)
    for name, a, n in took: print('  %-24s %6d lines, from line %d' % (name, n, a))
    print('%s: %d parts in %s; joined again they are %s to the byte (sha1 %s). From now on the parts are changed, and python3 -I tools/assemble.py --chapter %s makes the file' % (key, len(took), A.rel(folder) if folder.startswith(A.ROOT) else folder, C['out'], A.sha(src)[:12], key))


def merged(key, ours, base, theirs):
    """the change from `base` to `theirs` laid on `ours`: git's own three-way merge, line by line; a place both have changed stops it"""
    d = tempfile.mkdtemp(prefix='merge-' + key); f = [os.path.join(d, n) for n in ('parts', 'commit', 'file')]
    try:
        for n, b in zip(f, (ours, base, theirs)): open(n, 'wb').write(b)
        r = subprocess.run(['git', 'merge-file', '-p', '-q'] + f, capture_output=True)
    finally: shutil.rmtree(d, ignore_errors=True)
    if r.returncode:
        m = re.search(rb'(?ms)^<<<<<<< [^\n]*\n(.*?)^>>>>>>> ', r.stdout)
        A.die('%s: the file and its parts were both changed in one place (%d such places), and which is right is a person\'s to say: %s\nLay it in the parts by hand' % (key, r.returncode, m[1].decode('utf-8', 'replace')[:600] if m else ''))
    return r.stdout


def take(key):
    """a change made in the chapter's file, laid on its parts. What the two last both were (assemble.py same_last) says which side changed: one side's change is carried over, both sides' are joined line by line, and a line both changed stops it. NOTHING FORCES IT (1 Jan 2027, Chad's R427: `--sure` wrote a chapter's older file over the parts that had just been laid in, and a modelled hall was gone)"""
    C = A.config(key); folder = os.path.join(C['here'], C.get('parts', 'parts')); name = C['out']; there = open(os.path.join(A.ROOT, name), 'rb').read(); trace = []; H = C.get('ahead')
    have = A.assemble(C, folder, tests=False, trace=trace)[0].encode('utf-8'); pass
    if have == there or (H and A.sha(there) == H['file']): print('%s: nothing to take: %s is %s' % (key, name, 'what its parts make' if have == there else 'as it is held while its parts are ahead of it' + ('' if A.sha(have) == H.get('made', A.sha(have)) else '; its PARTS were changed: python3 -I tools/assemble.py --chapter %s lays that change on it' % key))); return
    base = subprocess.run(['git', 'show', 'HEAD:' + name], cwd=A.ROOT, capture_output=True).stdout if H else A.same_last(name)
    if base is None: A.die('%s: neither this copy nor git knows what %s and its parts last both were' % (key, name))
    if not H and there == base: A.die('%s: only its parts were changed: python3 -I tools/chapterparts.py same %s' % (key, key))
    want = there if not H and have == base else merged(key, have, base, there)
    for b, whose in ((want, name), (have, 'what its parts make')):
        if not b.endswith(b'\n'): A.die('%s: %s does not end with a line of its own' % (key, whose))
    W, lay, said, d = want.decode('utf-8').split('\n')[:-1], {}, [], tempfile.mkdtemp(prefix='take-' + key)
    try:
        two = [os.path.join(d, n) for n in ('had', 'has')]
        for f, b in zip(two, (have, want)): open(f, 'wb').write(b)
        # (git's own comparison, with nothing round each change: "@@ -the old lines +the new lines @@")
        r = subprocess.run(['git', 'diff', '--no-index', '--no-color', '--no-ext-diff', '--no-textconv', '--diff-algorithm=histogram', '-U0'] + two, capture_output=True)
        if r.returncode > 1: A.die('%s: git could not hold the two against each other: %s' % (key, r.stderr.decode('utf-8', 'replace')[:300]))
        for m in re.finditer(rb'(?m)^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@', r.stdout):
            a, n, b, k = int(m[1]), int(m[2] or 1), int(m[3]), int(m[4] or 1); new = W[b - 1:b - 1 + k] if k else []; at = a - 1 if n else a; runs = []      # (n = 0: put in after line a)
            lost = [t[1] for t in trace[at:at + n] if t[0] is None]
            if lost: A.die('%s: line %d of %s was changed, and no part owns it: it is %s. Change it there, or give the chapter an edit of its own (%s)' % (key, b, name, lost[0], 'the EDITS of ' + C['old'] if C.get('old') else '`edits` in ' + A.rel(C['told'])))
            if n:
                for p, i in trace[at:at + n]:      # (the old lines, as runs of one part; a run ends where a marker stands between two of its lines)
                    if runs and runs[-1][0] == p and runs[-1][2] == i: runs[-1] = (p, runs[-1][1], i + 1)
                    else: runs.append((p, i, i + 1))
            else:
                over, under = trace[at - 1] if at else (None, ''), trace[at] if at < len(trace) else (None, '')
                if over[0]: runs = [(over[0], over[1] + 1, over[1] + 1)]
                elif under[0]: runs = [(under[0], under[1], under[1])]
                else: A.die('%s: %d lines were put in at line %d of %s, between lines no part owns (%s)' % (key, k, b, name, over[1] or under[1]))
            for j, (p, i, e) in enumerate(runs): lay.setdefault(p, []).append((i, e, new if j == 0 else []))
            said.append('  %-24s line %d: %d out, %d in%s' % (runs[0][0], runs[0][1] + 1, n, k, '' if len(runs) == 1 else ' (its old lines ran on into %s: the new ones stand in the first)' % ', '.join(sorted({r[0] for r in runs[1:]}))))
        for f in A.part_names(C, folder): shutil.copyfile(os.path.join(folder, f), os.path.join(d, f))
        for p, L in lay.items():
            f = os.path.join(d, p); T = open(f, 'rb').read().decode('utf-8').split('\n')
            for i, e, new in sorted(L, key=lambda x: (x[0], x[1]), reverse=True): T[i:e] = new
            open(f, 'wb').write('\n'.join(T).encode('utf-8'))
        for f in two: os.unlink(f)
        got = A.assemble(C, d, tests=False)[0].encode('utf-8')
        if got != want: A.die('%s: with the change laid in them its parts do not make what they should (%s against %s): nothing was written; lay it in by hand' % (key, A.sha(got)[:12], A.sha(want)[:12]))
        text, parts, _ = A.assemble(C, d)      # (and it passes what every chapter must pass before it is written)
        if C.get('node', C['join'] == 'bytes') or C.get('scans'): A.node_check(C, text, parts)
        for p in lay: shutil.copyfile(os.path.join(d, p), os.path.join(folder, p + '.tmp')); os.replace(os.path.join(folder, p + '.tmp'), os.path.join(folder, p))
    finally: shutil.rmtree(d, ignore_errors=True)
    print('\n'.join(said + ['%s: %d changes laid on %d of its parts' % (key, len(said), len(lay))]))
    if H:      # (the file stays as it is live, with its change; what the parts are ahead by still waits)
        A.hold(C, file=A.sha(there), made=A.sha(want)); print('  %s is held at %s now; its parts are still ahead of it' % (name, A.sha(there)[:12]))
    elif want == there: A.wrote(name, there); print('  put together they are %s to the byte (sha1 %s)' % (name, A.sha(there)[:12]))
    else: A.write(A.config(key), over=True)


def same(key):
    """THE ONE COMMAND, WHICHEVER SIDE WAS CHANGED: the parts' change goes into the file, the file's into the parts, both are joined; nothing newer is ever written over"""
    C = A.config(key); name = C['out']; there = open(os.path.join(A.ROOT, name), 'rb').read(); have = A.assemble(C, os.path.join(C['here'], C.get('parts', 'parts')), tests=False)[0].encode('utf-8')
    if have == there: A.wrote(name, there); print('%s: the same already' % key); return
    if C.get('ahead') or there != A.same_last(name): return take(key)
    A.write(C); print('%s: its parts were changed: laid into %s' % (key, name))


def prove(keys):
    bad = 0; where = A.configs()
    for key in keys or sorted(where, key=lambda k: (not k.startswith('ch'), k)):
        J = json.load(open(where[key], encoding='utf-8')); src = os.path.join(A.ROOT, J['out'])
        if J.get('cuts') and not os.path.isdir(os.path.join(os.path.dirname(where[key]), J.get('parts', 'parts'))):
            d = tempfile.mkdtemp(prefix='parts-' + key)
            try: took, b = cut(A.config(key), d); print('%-5s cut into %2d parts and joined: the same, to the byte (sha1 %s, %d lines)' % (key, len(took), A.sha(b)[:12], b.count(b'\n')))
            except SystemExit as e: bad += 1; print('%-5s %s' % (key, e))
            finally: shutil.rmtree(d, ignore_errors=True)
            continue
        text = A.assemble(A.config(key))[0].encode('utf-8'); say = []; ok = True
        if J.get('old'):
            tmp = tempfile.mkdtemp(prefix='old-' + key); f = os.path.join(tmp, key + '.js')
            try:
                m = A.old_module(J['old'])      # (its own assembling, called as it calls itself; v25.0 to v27.0 write only to their OUT, so that is pointed elsewhere)
                if hasattr(m, 'assemble'): t = m.assemble(set())[0].encode('utf-8')
                else:
                    m.OUT = f; argv, sys.argv = sys.argv, ['old']
                    try:
                        with open(os.devnull, 'w') as null:
                            keep, sys.stdout = sys.stdout, null
                            try: m.main()
                            finally: sys.stdout = keep
                    finally: sys.argv = argv
                    t = open(f, 'rb').read()
            finally: shutil.rmtree(tmp, ignore_errors=True)
            ok = t == text; say.append('its own old assembler makes the same, to the byte' if ok else 'ITS OLD ASSEMBLER MAKES ANOTHER FILE (%s)' % A.sha(t)[:12])
        there = open(src, 'rb').read(); say.append('and so is %s' % J['out'] if there == text else '%s stands at %s: its parts are ahead of it' % (J['out'], A.sha(there)[:12])); bad += not ok
        print('%-5s %2d parts, sha1 %s: %s' % (key, len(A.part_names(A.config(key), os.path.join(os.path.dirname(where[key]), J.get('parts', 'parts')))), A.sha(text)[:12], '; '.join(say)))
    print('%d chapters, %s' % (len(keys or where), '%d NOT PROVED' % bad if bad else 'all proved')); return 1 if bad else 0


def show(key):
    C = A.config(key); folder = os.path.join(C['here'], C.get('parts', 'parts'))
    if os.path.isdir(folder):
        for name in A.part_names(C, folder): b = open(os.path.join(folder, name), 'rb').read().decode('utf-8'); print('  %-24s %6d lines   %s' % (name, b.count('\n'), b.lstrip('\n').split('\n')[0].strip()[:110]))
        return
    C = told(key); text = open(os.path.join(A.ROOT, C['out']), 'rb').read().decode('utf-8'); P = places(C, text)
    for (name, a), b in zip(P, [p[1] for p in P[1:]] + [len(text)]): print('  %-24s %6d lines   %s' % (name, text.count('\n', a, b), text[a:a + 130].split('\n')[0].strip()[:110]))


def main():
    args = sys.argv[1:]
    if args and args[0] == '--prove': sys.exit(prove(args[1:]))
    if len(args) == 2 and args[0] == 'show': return show(args[1])
    if len(args) in (2, 4) and args[0] == 'split' and (len(args) == 2 or args[2] == '--to'): return split(args[1], args[3] if len(args) == 4 else None)
    if '--sure' in args: A.die('there is no --sure any more: it wrote an older copy over a newer one (Chad\'s R427). Say: chapterparts.py same %s' % (args[1] if len(args) > 1 else '<key>'))
    if len(args) >= 2 and args[0] in ('take', 'same'): return [same(k) for k in args[1:]] and None
    A.die('chapterparts.py split <key> [--to DIR] | same <key ..> (take: the same) | show <key> | --prove [key ...]')


if __name__ == '__main__':
    main()
