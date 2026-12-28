T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
p=T+'tools/assemble.py'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
i=s.index("def by_hand(C, text, out):"); j=s.index("def write(C, folder=None", i)
s=s[:i]+'''def memory(name):
    """a file of this working copy's own, in git's folder (never committed); None where there is no git"""
    r = subprocess.run(['git', 'rev-parse', '--git-dir'], cwd=ROOT, capture_output=True, text=True)
    return os.path.join(ROOT, r.stdout.strip(), name) if r.returncode == 0 else None


def wrote(out, b=None):
    """what was last put together here, by its sha1: a file that is still that is ours to write over"""
    f = memory('enc-assembled.json')
    if not f: return ''
    try: M = json.load(open(f, encoding='utf-8'))
    except (OSError, ValueError): M = {}
    if b is None: return M.get(out, '')
    M[out] = sha(b); open(f + '.tmp', 'w', encoding='utf-8').write(json.dumps(M)); os.replace(f + '.tmp', f)


def by_hand(C, text, out):
    """a line that stands in the chapter's file and in neither its parts nor the last commit was put there by hand, and would go now with not a word: it is said, and the file kept"""
    if not os.path.isfile(out): return
    raw = open(out, 'rb').read(); r = subprocess.run(['git', 'show', 'HEAD:' + C['out']], cwd=ROOT, capture_output=True)
    if r.returncode or raw == r.stdout or raw == text.encode('utf-8') or sha(raw) == wrote(C['out']): return
    F, P, B = (collections.Counter(x.split('\\n')) for x in (raw.decode('utf-8', 'replace'), text, r.stdout.decode('utf-8', 'replace')))
    put, gone = [l for l in F if l.strip() and F[l] > max(P[l], B[l])], [l for l in B if l.strip() and F[l] < min(P[l], B[l])]
    if not put and not gone: return
    f = memory('enc-by-hand-%s-%s.js' % (C['key'], sha(raw)[:10])); open(f, 'wb').write(raw)
    print('NOTE: %s was changed by hand and its parts were not: %s. This goes out of it now; the file as it was is kept, and python3 -I tools/chapterparts.py take %s --from %s carries it into the parts' % (C['out'],
          ' and '.join((['%d lines put in (the first: %s)' % (len(put), put[0].strip()[:100])] if put else []) + (['%d taken out (the first: %s)' % (len(gone), gone[0].strip()[:100])] if gone else [])), C['key'], rel(f)))


'''+s[j:]
rep("""    with open(tmp, 'wb') as f: f.write(text.encode('utf-8'))
    os.replace(tmp, out); print(""","""    with open(tmp, 'wb') as f: f.write(text.encode('utf-8'))
    os.replace(tmp, out)
    if own_file: wrote(C['out'], text.encode('utf-8'))
    print(""")
rep("import ast, hashlib, importlib.util, io, json, os, re, shutil, subprocess, sys, tempfile, tokenize","import ast, collections, hashlib, importlib.util, io, json, os, re, subprocess, sys, tempfile, tokenize")
open(p,'w',encoding='utf-8').write(s)

p=T+'tools/chapterparts.py'; s=open(p,encoding='utf-8').read()
rep("""    python3 -I tools/chapterparts.py show e2c5                  the parts it would be cut into: each with its lines and the words it begins with
""","""    python3 -I tools/chapterparts.py take ch5 [--from FILE] [--sure]      THE CHAPTER'S FILE WAS CHANGED (a patch made against src/chapters/ch5.js, a word from his sheet): the change is carried into its parts, line by line, each line into the part it
                                                                came from, and proved: put together again the parts are that file to the byte. Any of the twenty-five; a line no part owns (copied from a pinned file, written from the script or by an
                                                                edit) is named, and nothing is written. It refuses when the parts hold changes of their own that the file never had; --sure: the file is the one that is right, whatever they hold
    python3 -I tools/chapterparts.py show e2c5                  its parts (or, not cut yet, the parts it would be cut into): each with its lines and the words it begins with
""")
rep("""WHERE THE CUTS ARE TOLD: ""","""A DAY'S WORK: change the parts; tools/assemble.py --chapter <key>; the build does the rest: it holds every chapter against its parts (tools/assemble.py --same) and refuses where the two differ.
WHERE THE CUTS ARE TOLD: """)
i=s.index("def prove(keys):")
s=s[:i]+'''def take(key, path=None, sure=False):
    """a change made in the chapter's file, carried into its parts"""
    C = A.config(key); folder = os.path.join(C['here'], C.get('parts', 'parts')); src = path or os.path.join(A.ROOT, C['out']); want = open(src, 'rb').read(); trace = []
    have = A.assemble(C, folder, tests=False, trace=trace)[0].encode('utf-8'); name = A.rel(src) if os.path.abspath(src).startswith(A.ROOT + os.sep) else src
    if have == want: print('%s: %s is what its parts make: nothing to take' % (key, name)); return
    was = A.versions(C['out']); mine = not (was and A.blob(have) in was)
    if mine and not sure:
        a, b = collections.Counter(have.decode('utf-8').split('\\n')), collections.Counter(want.decode('utf-8', 'replace').split('\\n')); only = [l for l in a if l.strip() and a[l] > b[l]]
        A.die('%s: its parts are not any version of %s that was ever committed: they hold work of their own (%d lines the file has not%s). If the file is only older: python3 -I tools/assemble.py --chapter %s. If the file is the one that is right, '
              'and those lines may go: take %s --sure. If both are: commit the parts\\' work first, put together, then lay the other change on it' % (key, C['out'], len(only), ', the first: ' + only[0].strip()[:100] if only else '', key, key))
    if not want.endswith(b'\\n') or not have.endswith(b'\\n'): A.die('%s: %s does not end with a line of its own' % (key, name if not want.endswith(b'\\n') else 'what its parts make'))
    W, lay, said, d = want.decode('utf-8').split('\\n')[:-1], {}, [], tempfile.mkdtemp(prefix='take-' + key)
    try:
        two = [os.path.join(d, n) for n in ('had', 'has')]
        for f, b in zip(two, (have, want)): open(f, 'wb').write(b)
        # (git's own comparison, line by line, with nothing round each change: "@@ -the old lines +the new lines @@")
        r = subprocess.run(['git', 'diff', '--no-index', '--no-color', '--no-ext-diff', '--no-textconv', '--diff-algorithm=histogram', '-U0'] + two, capture_output=True)
        if r.returncode != 1: A.die('%s: git could not hold the two against each other: %s' % (key, r.stderr.decode('utf-8', 'replace')[:300]))
        for m in re.finditer(rb'(?m)^@@ -(\\d+)(?:,(\\d+))? \\+(\\d+)(?:,(\\d+))? @@', r.stdout):
            a, n, b, k = int(m[1]), int(m[2] or 1), int(m[3]), int(m[4] or 1); new = W[b - 1:b - 1 + k] if k else []; at = a - 1 if n else a      # (n = 0: put in after line a)
            if n: old = trace[at:at + n]
            else: old = []
            lost = [t[1] for t in old if t[0] is None]
            if lost: A.die('%s: line %d of %s was changed, and no part owns it: it is %s. Change it there, or give the chapter an edit of its own (chapter.json `edits`)' % (key, b, name, lost[0]))
            if not n:
                over, under = trace[at - 1] if at else (None, ''), trace[at] if at < len(trace) else (None, '')
                if over[0]: runs = [(over[0], over[1] + 1, over[1] + 1)]
                elif under[0]: runs = [(under[0], under[1], under[1])]
                else: A.die('%s: %d lines were put in at line %d of %s, between lines no part owns (%s)' % (key, k, b, name, over[1] or under[1]))
            else:
                runs = []      # (the old lines, as runs of one part; a run ends where a marker stands between two of its lines)
                for p, i in old:
                    if runs and runs[-1][0] == p and runs[-1][2] == i: runs[-1] = (p, runs[-1][1], i + 1)
                    else: runs.append((p, i, i + 1))
            for j, (p, i, e) in enumerate(runs): lay.setdefault(p, []).append((i, e, new if j == 0 else []))
            said.append('  %-24s line %d: %d out, %d in%s' % (runs[0][0], runs[0][1] + 1, n, k, '' if len(runs) == 1 else ' (its old lines ran on into %s: the new ones stand in the first)' % ', '.join(sorted({r[0] for r in runs[1:]}))))
        for f in A.part_names(C, folder): shutil.copyfile(os.path.join(folder, f), os.path.join(d, f))
        for p, L in lay.items():
            f = os.path.join(d, p); T = open(f, 'rb').read().decode('utf-8').split('\\n')
            for i, e, new in sorted(L, key=lambda x: (x[0], x[1]), reverse=True): T[i:e] = new
            open(f, 'wb').write('\\n'.join(T).encode('utf-8'))
        for f in two: os.unlink(f)
        got = A.assemble(C, d, tests=False)[0].encode('utf-8')
        if got != want: A.die('%s: with the change laid in them the parts do not make %s (%s against %s): nothing was written; lay it in by hand' % (key, name, A.sha(got)[:12], A.sha(want)[:12]))
        for p in lay: shutil.copyfile(os.path.join(d, p), os.path.join(folder, p + '.tmp')); os.replace(os.path.join(folder, p + '.tmp'), os.path.join(folder, p))
    finally: shutil.rmtree(d, ignore_errors=True)
    print('\\n'.join(said)); print('%s: %d changes carried into %d of its parts; put together they are %s to the byte (sha1 %s)' % (key, len(said), len(lay), name, A.sha(want)[:12]))
    if path and open(os.path.join(A.ROOT, C['out']), 'rb').read() != want: print('  now: python3 -I tools/assemble.py --chapter %s' % key)


'''+s[i:]
rep("""def show(key):
    C = told(key); text""","""def show(key):
    C = A.config(key); folder = os.path.join(C['here'], C.get('parts', 'parts'))
    if os.path.isdir(folder):
        for name in A.part_names(C, folder): b = open(os.path.join(folder, name), 'rb').read().decode('utf-8'); print('  %-24s %6d lines   %s' % (name, b.count('\\n'), b.lstrip('\\n').split('\\n')[0].strip()[:110]))
        return
    C = told(key); text""")
rep("""    if len(args) in (2, 4) and args[0] == 'split' and (len(args) == 2 or args[2] == '--to'): return split(args[1], args[3] if len(args) == 4 else None)
    A.die('chapterparts.py split <key> [--to DIR] | show <key> | --prove [key ...]')
""","""    if len(args) in (2, 4) and args[0] == 'split' and (len(args) == 2 or args[2] == '--to'): return split(args[1], args[3] if len(args) == 4 else None)
    if len(args) > 1 and args[0] == 'take':
        sure = '--sure' in args; args = [a for a in args if a != '--sure']
        if len(args) == 2 or (len(args) == 4 and args[2] == '--from'): return take(args[1], os.path.abspath(args[3]) if len(args) == 4 else None, sure)
    A.die('chapterparts.py split <key> [--to DIR] | take <key> [--from FILE] [--sure] | show <key> | --prove [key ...]')
""")
rep("import hashlib, json, os, shutil, subprocess, sys, tempfile","import collections, json, os, re, shutil, subprocess, sys, tempfile")
open(p,'w',encoding='utf-8').write(s); print('the splitter edited')
