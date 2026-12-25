# a chapter whose parts hold work that is set aside: only what changes in its parts is carried into the game, by the ordinary road, and nobody has to remember anything
import sys, json
R = sys.argv[1]
def edit(p, pairs):
    s = open(R + p, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (p, s.count(a), a[:120]); s = s.replace(a, b)
    open(R + p + '.new', 'w', encoding='utf-8').write(s); import os; os.replace(R + p + '.new', R + p)
edit('tools/assemble.py', [
("""                                 [--over]                       over a file that was changed by hand (without it such a change stops the writing: it is not in the parts, and would be lost)
""",
"""                                 [--over]                       over a file that was changed by hand (without it such a change stops the writing: it is not in the parts, and would be lost)
                                 [--with-ahead]                 what its parts hold set aside (`ahead`, below) goes into the game with the rest, today: the one way it can
    python3 -I tools/assemble.py --hold e5c2                    such a chapter's file and parts were both changed by hand, on lines that are set aside, and both are right: their sums are written down
"""),
("""    ahead           { why, file }: its parts hold work that is not in the game yet. `file` is the sha1 the chapter's file stands at until then: --same holds the file to it, and a change to it is laid on both by chapterparts.py take
""",
"""    ahead           { why, file, made }: its parts hold work that is SET ASIDE, not in the game yet. NOTHING IS DONE DIFFERENTLY FOR IT: a change is laid in its parts and put together by --touched or --chapter as any chapter's is; here that carries the
                    change ALONE into its file (git's own three-way merge: what the parts made before it, what they make now, the file as it is live), and what is set aside stays out, whatever is asked, --over too; a change that touches the very lines set
                    aside is refused and shown. (A change made in the file goes the other way: chapterparts.py take.) `file` and `made` are the sha1 of the file and of what the parts make, written by both; --same refuses a build where either was changed
                    without the other, or where the work itself is in. The day it goes in: --chapter KEY --with-ahead, which takes `ahead` out
"""),
("""        if made == there: good += 1; note = '; what its parts were ahead by is in it now: take `ahead` out of %s' % rel(C['told']) if H else ''; brief and not note or print('%-6s the same, to the byte  %s%s' % (k, C['out'], note)); continue
        if H and sha(there) == H['file']: good += 1; brief or print('%-6s held at %s, as it is live; its parts are ahead of it: %s' % (k, H['file'][:12], H['why'])); continue
""",
"""        if made == there and not H: good += 1; brief or print('%-6s the same, to the byte  %s' % (k, C['out'])); continue
        if H and sha(there) == H['file'] and sha(made) == H.get('made', sha(made)): good += 1; brief or print('%-6s held at %s, as it is live; its parts are ahead of it: %s' % (k, H['file'][:12], H['why'])); continue
        if H and sha(there) == H['file']: bad.append('%-6s ITS PARTS WERE CHANGED, and the change is not in the game (they hold work that is set aside besides: %s). This lays the change alone on its file: python3 -I tools/assemble.py --chapter %s' % (k, H['why'], k)); continue
        if made == there: bad.append('%-6s WHAT IS SET ASIDE IS IN %s NOW (%s). If it is not meant to be: git checkout -- %s ; if today is the day: python3 -I tools/assemble.py --chapter %s --with-ahead' % (k, C['out'], H['why'], C['out'], k)); continue
"""),
("""def write(C, folder=None, skip=(), out=None, check=False, over=False):
""",
"""def hold(C, **sums):
    \"\"\"the sums a held chapter stands at, in its chapter.json: `file` the file's, `made` what its parts make; none at all takes `ahead` out\"\"\"
    J = json.load(open(C['told'], encoding='utf-8')); J['ahead'].update(sums) if sums else J.pop('ahead'); tmp = C['told'] + '.tmp'
    open(tmp, 'w', encoding='utf-8').write(json.dumps(J, ensure_ascii=False, indent=1) + '\\n'); os.replace(tmp, C['told'])


def stood(C):
    \"\"\"the last commit at which a held chapter's file and its parts stood as its chapter.json says they do: (the file, what its parts made), put together beside by this very tool; None where git cannot say. (From there every change is carried, so patches laid one over another before a commit are carried whole, and so are parts committed alone)\"\"\"
    home = rel(C['here']) + '/'; g = lambda *a, **k: subprocess.run(['git', *a], cwd=ROOT, capture_output=True, **k); tried = set()
    for c in g('log', '--format=%H', '-n', '60', '--', home, C['out'], text=True).stdout.split():
        F = {l.split('\\t')[1]: l.split()[2] for l in g('ls-tree', '-r', c, home, C['out'], text=True).stdout.split('\\n') if l}; F = {f: h for f, h in F.items() if f == C['out'] or re.match(r'(parts|script|pinned|sound/breath)/|chapter\\.json$|assemble\\.py$', f[len(home):])}
        if home + 'chapter.json' not in F or C['out'] not in F: return None
        if (k := tuple(sorted(F.items()))) in tried: continue
        tried.add(k); blob = lambda f: g('cat-file', 'blob', F[f]).stdout; H, file = json.loads(blob(home + 'chapter.json')).get('ahead'), blob(C['out'])
        if not H: return None                   # (nothing was set aside yet: what its parts have been ahead by since would go in with the change)
        if sha(file) != H['file']: continue
        with tempfile.TemporaryDirectory(prefix=C['key'] + '-') as d:
            for f in F: os.makedirs(os.path.dirname(os.path.join(d, f)), exist_ok=True); open(os.path.join(d, f), 'wb').write(blob(f))
            os.makedirs(os.path.join(d, 'tools')); shutil.copyfile(os.path.abspath(__file__), os.path.join(d, 'tools/assemble.py')); m = old_module(os.path.join(d, 'tools/assemble.py'))
            try: made = m.assemble(m.config(C['key']), os.path.join(d, home, C.get('parts', 'parts')), tests=False)[0].encode('utf-8')
            except SystemExit: continue
        if H.get('made') in (None, sha(made)): return file, made
    return None


def held(C, H, text, parts):
    \"\"\"A CHAPTER WHOSE PARTS ARE AHEAD OF IT (25 Dec 2026: a list of sounds was changed in episode 5 chapter 2's parts, and --touched put Darren's moving face, begun and set aside, into the game with a NOTE for a word of warning): what was changed in its parts,
    and nothing else of them, is laid on its file\"\"\"
    f, k = os.path.join(ROOT, C['out']), C['key']; there, made = open(f, 'rb').read() if os.path.isfile(f) else b'', text.encode('utf-8')
    if sha(there) != H['file']: die('%s was changed while its parts are ahead of it (%s). This lays the change on them too, and holds the file at what it is now: python3 -I tools/chapterparts.py take %s\\nNothing is written' % (C['out'], H['why'], k))
    if sha(made) == H.get('made'): print('%s: held at %s, as it is live: nothing of its parts was changed (set aside in them: %s)' % (k, H['file'][:12], H['why'])); return
    had = stood(C)
    if had is None: die('%s: git cannot say here what its parts made before this change, so it cannot be told from what is set aside in them (%s). Nothing is written' % (k, H['why']))
    with tempfile.TemporaryDirectory(prefix=k + '-') as d:
        three = [os.path.join(d, n) for n in ('the-file', 'before', 'its-parts')]
        for n, b in zip(three, (had[0], had[1], made)): open(n, 'wb').write(b)
        r = subprocess.run(['git', 'merge-file', '-p', '-q'] + three, capture_output=True); want = r.stdout
    if r.returncode:
        m = re.search(rb'(?ms)^<<<<<<< [^\\n]*\\n(.*?)^>>>>>>> ', want)
        die('%s: the change in its parts stands on lines that are set aside in them (%s), in %d places; which of them belong in the game now is a person\\'s to say (over the line of ====: the game\\'s; under it: the parts\\'):\\n%s\\nLay the change in %s by hand as well, then say that both are right as they stand: python3 -I tools/assemble.py --hold %s . Nothing is written' % (k, H['why'], r.returncode, m[1].decode('utf-8', 'replace')[:900] if m else '', C['out'], k))
    if C.get('node', C['join'] == 'bytes') or C.get('scans'): node_check(C, want.decode('utf-8'), parts)
    a, b = (collections.Counter(x.split(b'\\n')) for x in (there, want))
    if want != there: open(f + '.tmp', 'wb').write(want); os.replace(f + '.tmp', f)
    hold(C, file=sha(want), made=sha(made))
    print('%s: the change in its parts, alone, is laid on %s: %d lines in, %d out, sha1 %s. What is set aside stays out of the game (%s). Commit its parts, its file and %s together' % (k, C['out'], sum((b - a).values()), sum((a - b).values()), sha(want)[:12], H['why'], rel(C['told'])))


def hold_as_is(key):
    \"\"\"a change laid by hand in a held chapter's file AND in its parts, because it stands on lines that are set aside: both are right, and their sums are written down\"\"\"
    C = config(key); H = C.get('ahead') or die('nothing is set aside in %s: it is what its parts make' % key); text, parts, _ = assemble(C); there = open(os.path.join(ROOT, C['out']), 'rb').read(); node_check(C, there.decode('utf-8'), parts)
    if text.encode('utf-8') == there: die('%s is what its parts make, what is set aside (%s) with it' % (C['out'], H['why']))
    hold(C, file=sha(there), made=sha(text)); print('%s: held at %s, its parts at %s, by hand. Commit its parts, its file and %s together' % (key, sha(there)[:12], sha(text)[:12], rel(C['told'])))


def write(C, folder=None, skip=(), out=None, check=False, over=False, ahead=False):
"""),
("""    if C.get('ahead') and not out: print('NOTE: this puts into the game what its parts were ahead by: %s' % C['ahead']['why'])
""",
"""    H = C.get('ahead')
    if ahead and (out or not H): die('--with-ahead: %s' % ('a scratch copy (--out) is always all of its parts' if out else 'nothing is set aside in %s' % C['key']))
    if H and not out and not ahead:
        if skip or os.path.realpath(os.path.dirname(parts[0])) != os.path.realpath(os.path.join(C['here'], C.get('parts', 'parts'))): die('%s is held while its parts are ahead of it (%s): from other parts, or without one, only a scratch copy is made (--out)' % (C['key'], H['why']))
        held(C, H, text, parts); return
    if ahead: print('%s: what was set aside goes into the game now: %s. `ahead` is out of %s' % (C['key'], H['why'], rel(C['told']))); hold(C); over = True
"""),
("""    over = '--over' in args; args = [a for a in args if a != '--over'] if over else args
""",
"""    over, ahead = '--over' in args, '--with-ahead' in args; args = [a for a in args if a not in ('--over', '--with-ahead')]
"""),
("""    write(config(key), folder and os.path.abspath(folder), skip, out, check, over)
""",
"""    write(config(key), folder and os.path.abspath(folder), skip, out, check, over, ahead)
"""),
("import ast, collections, hashlib, importlib.util, io, json, os, re, subprocess, sys, tempfile, time, tokenize\n","import ast, collections, hashlib, importlib.util, io, json, os, re, shutil, subprocess, sys, tempfile, time, tokenize\n"),
])
edit('tools/assemble.py', [("    if '--own' in args: own(take('--own')); return\n", "    if '--own' in args: own(take('--own')); return\n    if '--hold' in args: hold_as_is(take('--hold')); return\n")])
edit('tools/chapterparts.py', [
("""    if sure: want = there
""",
"""    if sure and H: A.die('%s: --sure makes the parts what the file is, and what is set aside in them (%s) would be gone. If both were changed by hand and both are right: python3 -I tools/assemble.py --hold %s' % (key, H['why'], key))
    if sure: want = there
"""),
("""    if have == there or (H and A.sha(there) == H['file']): print('%s: nothing to take: %s is %s' % (key, name, 'what its parts make' if have == there else 'as it is held while its parts are ahead of it')); return
""",
"""    if have == there or (H and A.sha(there) == H['file']): print('%s: nothing to take: %s is %s' % (key, name, 'what its parts make' if have == there else 'as it is held while its parts are ahead of it' + ('' if A.sha(have) == H.get('made', A.sha(have)) else '; its PARTS were changed: python3 -I tools/assemble.py --chapter %s lays that change on it' % key))); return
"""),
("""        t = open(C['told'], encoding='utf-8').read(); assert t.count(H['file']) == 1, C['told']; open(C['told'] + '.tmp', 'w', encoding='utf-8').write(t.replace(H['file'], A.sha(there))); os.replace(C['told'] + '.tmp', C['told']); print(""",
"""        A.hold(C, file=A.sha(there), made=A.sha(want)); print("""),
])
print('a held chapter takes its changes by the ordinary road')
