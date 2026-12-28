T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
p=T+'tools/assemble.py'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep('''    """which of the two was changed: 'file' (its parts still make a version of it that stood before), 'parts' (the file is as it was committed), 'both', or '' where git cannot say"""
    V = versions(C['out'])
    return '' if not V else 'file' if blob(made) in V else 'parts' if blob(there) == V[0] else 'both'
''','''    """which of the two was changed: 'parts' (the file is as it was last put together here, or as it was committed), 'file' (its parts still make a version of it that stood before), 'both', or '' where git cannot say"""
    if sha(there) == wrote(C['out']): return 'parts'
    V = versions(C['out'])
    return '' if not V else 'file' if blob(made) in V else 'parts' if blob(there) == V[0] else 'both'
''')
rep("""                'both': '    BOTH WERE CHANGED. If the file is only an older putting together of its parts: %s ; if it was changed by hand, see what each holds: %s' % (put, take),
""","""                'both': '    BOTH WERE CHANGED. If the file was changed by hand, this lays that change on the parts as they are now: %s ; if it is only an older putting together of them: %s --over' % (take, put),
""")
rep("""        if H: bad.append('%-6s %s stands at %s, and %s holds it at %s while its parts are ahead of it (%s): a change to it goes into both, and its new sha1 into `ahead`' % (k, C['out'], sha(there), rel(C['told']), H['file'], H['why'])); continue
""","""        if H: bad.append('%-6s %s WAS CHANGED while its parts are ahead of it (%s). This lays the change on them too, and holds the file at what it is now: python3 -I tools/chapterparts.py take %s' % (k, C['out'], H['why'], k)); continue
""")
i=s.index("def by_hand(C, text, out):"); j=s.index("def write(C, folder=None", i)
s=s[:i]+'''def by_hand(C, text, out):
    """what stands in the chapter's file and never came from its parts would go now with not a word: it stops here instead"""
    if not os.path.isfile(out): return
    there, made = open(out, 'rb').read(), text.encode('utf-8'); side = changed(C, made, there) if there != made else ''
    if side in ('', 'parts'): return
    B = subprocess.run(['git', 'show', 'HEAD:' + C['out']], cwd=ROOT, capture_output=True).stdout if side == 'both' else made
    F, P, B = (collections.Counter(x.decode('utf-8', 'replace').split('\\n')) for x in (there, made, B))
    put, gone = [l for l in F if l.strip() and F[l] > max(P[l], B[l])], [l for l in B if l.strip() and F[l] < min(P[l], B[l])]
    if put or gone: die('%s WAS CHANGED BY HAND: %s. Nothing is written over it. This lays the change on the parts: python3 -I tools/chapterparts.py take %s ; --over, and it goes' % (C['out'],
                        ' and '.join((['%d lines put in (the first: %s)' % (len(put), put[0].strip()[:100])] if put else []) + (['%d taken out (the first: %s)' % (len(gone), gone[0].strip()[:100])] if gone else [])), C['key']))


'''+s[j:]
rep("def write(C, folder=None, skip=(), out=None, check=False):","def write(C, folder=None, skip=(), out=None, check=False, over=False):")
rep("    if own_file: by_hand(C, text, out)\n","    if own_file and not over: by_hand(C, text, out)\n")
rep("""    if args == ['--touched']:
        put, alone""","""    over = '--over' in args; args = [a for a in args if a != '--over'] if over else args
    if args == ['--touched']:
        put, alone""")
rep("        for k in put: write(config(k))\n","        for k in put: write(config(k), over=over)\n")
rep("    write(config(key), folder and os.path.abspath(folder), skip, out, check)\n","    write(config(key), folder and os.path.abspath(folder), skip, out, check, over)\n")
rep("""                                 [--without NAME.js] ...        leaving a part out
""","""                                 [--without NAME.js] ...        leaving a part out
                                 [--over]                       over a file that was changed by hand (without it such a change stops the writing: it is not in the parts, and would be lost)
""")
open(p,'w',encoding='utf-8').write(s)

p=T+'tools/chapterparts.py'; s=open(p,encoding='utf-8').read()
i=s.index("def take(key, path=None, sure=False):"); j=s.index("def prove(keys):", i)
s=s[:i]+'''def merged(key, ours, base, theirs):
    """the change from `base` to `theirs` laid on `ours`: git's own three-way merge, line by line; a place both have changed stops it"""
    d = tempfile.mkdtemp(prefix='merge-' + key); f = [os.path.join(d, n) for n in ('parts', 'commit', 'file')]
    try:
        for n, b in zip(f, (ours, base, theirs)): open(n, 'wb').write(b)
        r = subprocess.run(['git', 'merge-file', '-p', '-q'] + f, capture_output=True)
    finally: shutil.rmtree(d, ignore_errors=True)
    if r.returncode:
        m = re.search(rb'(?ms)^<<<<<<< [^\\n]*\\n(.*?)^>>>>>>> ', r.stdout)
        A.die('%s: the file and its parts were both changed in one place (%d such places), and which is right is a person\\'s to say: %s\\nLay it in the parts by hand; or, if the file is right whatever the parts hold: take %s --sure' % (key, r.returncode, m[1].decode('utf-8', 'replace')[:600] if m else '', key))
    return r.stdout


def take(key, sure=False):
    """a change made in the chapter's file, laid on its parts"""
    C = A.config(key); folder = os.path.join(C['here'], C.get('parts', 'parts')); name = C['out']; there = open(os.path.join(A.ROOT, name), 'rb').read(); trace = []; H = C.get('ahead')
    have = A.assemble(C, folder, tests=False, trace=trace)[0].encode('utf-8'); was = A.versions(name)
    if have == there or (H and A.sha(there) == H['file']): print('%s: nothing to take: %s is %s' % (key, name, 'what its parts make' if have == there else 'as it is held while its parts are ahead of it')); return
    if sure: want = there
    elif not was: A.die('%s: git cannot say here whether its parts were changed too: if %s is the one that is right: take %s --sure' % (key, name, key))
    elif not H and A.changed(C, have, there) == 'parts': A.die('%s: only its parts were changed: python3 -I tools/assemble.py --chapter %s' % (key, key))
    elif not H and A.blob(have) in was: want = there
    else: want = merged(key, have, subprocess.run(['git', 'show', 'HEAD:' + name], cwd=A.ROOT, capture_output=True).stdout, there)      # (the parts hold work of their own: what was changed in the file since the last commit is laid on it)
    for b, whose in ((want, name), (have, 'what its parts make')):
        if not b.endswith(b'\\n'): A.die('%s: %s does not end with a line of its own' % (key, whose))
    W, lay, said, d = want.decode('utf-8').split('\\n')[:-1], {}, [], tempfile.mkdtemp(prefix='take-' + key)
    try:
        two = [os.path.join(d, n) for n in ('had', 'has')]
        for f, b in zip(two, (have, want)): open(f, 'wb').write(b)
        # (git's own comparison, with nothing round each change: "@@ -the old lines +the new lines @@")
        r = subprocess.run(['git', 'diff', '--no-index', '--no-color', '--no-ext-diff', '--no-textconv', '--diff-algorithm=histogram', '-U0'] + two, capture_output=True)
        if r.returncode > 1: A.die('%s: git could not hold the two against each other: %s' % (key, r.stderr.decode('utf-8', 'replace')[:300]))
        for m in re.finditer(rb'(?m)^@@ -(\\d+)(?:,(\\d+))? \\+(\\d+)(?:,(\\d+))? @@', r.stdout):
            a, n, b, k = int(m[1]), int(m[2] or 1), int(m[3]), int(m[4] or 1); new = W[b - 1:b - 1 + k] if k else []; at = a - 1 if n else a; runs = []      # (n = 0: put in after line a)
            lost = [t[1] for t in trace[at:at + n] if t[0] is None]
            if lost: A.die('%s: line %d of %s was changed, and no part owns it: it is %s. Change it there, or give the chapter an edit of its own (`edits` in its chapter.json)' % (key, b, name, lost[0]))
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
            f = os.path.join(d, p); T = open(f, 'rb').read().decode('utf-8').split('\\n')
            for i, e, new in sorted(L, key=lambda x: (x[0], x[1]), reverse=True): T[i:e] = new
            open(f, 'wb').write('\\n'.join(T).encode('utf-8'))
        for f in two: os.unlink(f)
        got = A.assemble(C, d, tests=False)[0].encode('utf-8')
        if got != want: A.die('%s: with the change laid in them its parts do not make what they should (%s against %s): nothing was written; lay it in by hand' % (key, A.sha(got)[:12], A.sha(want)[:12]))
        for p in lay: shutil.copyfile(os.path.join(d, p), os.path.join(folder, p + '.tmp')); os.replace(os.path.join(folder, p + '.tmp'), os.path.join(folder, p))
    finally: shutil.rmtree(d, ignore_errors=True)
    print('\\n'.join(said + ['%s: %d changes laid on %d of its parts' % (key, len(said), len(lay))]))
    if H:      # (the file stays as it is live, with its change; what the parts are ahead by still waits)
        t = open(C['told'], encoding='utf-8').read(); assert t.count(H['file']) == 1, C['told']; open(C['told'] + '.tmp', 'w', encoding='utf-8').write(t.replace(H['file'], A.sha(there))); os.replace(C['told'] + '.tmp', C['told']); print('  %s is held at %s now; its parts are still ahead of it' % (name, A.sha(there)[:12]))
    elif want == there: A.wrote(name, there); print('  put together they are %s to the byte (sha1 %s)' % (name, A.sha(there)[:12]))
    else: A.write(A.config(key), over=True)


'''+s[j:]
rep("""    python3 -I tools/chapterparts.py take ch5 [--from FILE] [--sure]      THE CHAPTER'S FILE WAS CHANGED (a patch made against src/chapters/ch5.js, a word from his sheet): the change is carried into its parts, line by line, each line into the part it
                                                                came from, and proved: put together again the parts are that file to the byte. Any of the twenty-five; a line no part owns (copied from a pinned file, written from the script or by an
                                                                edit) is named, and nothing is written. It refuses when the parts hold changes of their own that the file never had; --sure: the file is the one that is right, whatever they hold
""","""    python3 -I tools/chapterparts.py take ch5 [--sure]          THE CHAPTER'S FILE WAS CHANGED (a patch made against src/chapters/ch5.js, a word from his sheet): the change is laid on its parts, each line in the part it came from, and proved: put
                                                                together again they are that file to the byte. Any of the twenty-five. Where the parts hold work of their own, what was changed in the file since the last commit is laid on it (a place both
                                                                changed stops it) and the file put together. A line no part owns (copied from a pinned file, written from the script, or by an edit) is named, and nothing is written.
                                                                --sure: the file is the one that is right, whatever its parts hold
""")
rep("""    if len(args) > 1 and args[0] == 'take':
        sure = '--sure' in args; args = [a for a in args if a != '--sure']
        if len(args) == 2 or (len(args) == 4 and args[2] == '--from'): return take(args[1], os.path.abspath(args[3]) if len(args) == 4 else None, sure)
    A.die('chapterparts.py split <key> [--to DIR] | take <key> [--from FILE] [--sure] | show <key> | --prove [key ...]')
""","""    if args and args[0] == 'take' and len([a for a in args if a != '--sure']) == 2: return take([a for a in args if a != '--sure'][1], '--sure' in args)
    A.die('chapterparts.py split <key> [--to DIR] | take <key> [--sure] | show <key> | --prove [key ...]')
""")
open(p,'w',encoding='utf-8').write(s); print('rewritten')
