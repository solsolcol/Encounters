#!/usr/bin/env python3
"""tools/chapterparts.py · A CHAPTER WRITTEN BY HAND IN ONE FILE, CUT INTO PARTS SO THAT EVERY LANE HAS FILES OF ITS OWN (v35.0, 24 Dec 2026; docs/V35.0-STANDARD.md 2.3 and 3.2, move M11)

    python3 -I tools/chapterparts.py split e2c5 [--to DIR]      cuts src/chapters/e2/e2c5.js into masters/up/e2c5/parts/*.js, and proves that joined again they are that file to the byte (tools/assemble.py --chapter e2c5).
                                                                From then on the parts are where the chapter is changed, and src/chapters/e2/e2c5.js is made: never edited by hand again
    python3 -I tools/chapterparts.py show e2c5                  the parts it would be cut into: each with its lines and the words it begins with
    python3 -I tools/chapterparts.py --prove [key ...]          every chapter to the byte: the sixteen cut and joined in a folder thrown away, the nine made of parts assembled the new way and held against their own old
                                                                assembler and against the file in src/chapters

WHERE THE CUTS ARE TOLD: masters/up/<key>/chapter.json: `order`, the parts one after another, and `cuts`, for each but the first the WORDS IT BEGINS WITH: a text (a heading's line, a function's, two lines where one is not enough) that
stands in the file exactly once, at the beginning of a line. Never a line's number: a chapter that has been changed since is cut in the same places, and one whose heading is gone or stands twice stops with an error that names it.
THE NAMES are the lanes' (the standard's 3.2): head (what the chapter declares, its words), look, sounds, world, light, people, cast, films, endings, play, tail (the registration); a second piece of one lane further down the file is <lane>_<what it is>.
`world_paint` is the drawn surfaces. A lane owns every part that begins with its name.
"""
import hashlib, json, os, shutil, subprocess, sys, tempfile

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
    C = told(key); text = open(os.path.join(A.ROOT, C['out']), 'rb').read().decode('utf-8'); P = places(C, text)
    for (name, a), b in zip(P, [p[1] for p in P[1:]] + [len(text)]): print('  %-24s %6d lines   %s' % (name, text.count('\n', a, b), text[a:a + 130].split('\n')[0].strip()[:110]))


def main():
    args = sys.argv[1:]
    if args and args[0] == '--prove': sys.exit(prove(args[1:]))
    if len(args) == 2 and args[0] == 'show': return show(args[1])
    if len(args) in (2, 4) and args[0] == 'split' and (len(args) == 2 or args[2] == '--to'): return split(args[1], args[3] if len(args) == 4 else None)
    A.die('chapterparts.py split <key> [--to DIR] | show <key> | --prove [key ...]')


if __name__ == '__main__':
    main()
