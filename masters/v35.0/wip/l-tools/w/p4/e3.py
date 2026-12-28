T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
p=T+'tools/assemble.py'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep('''def touched(paths):
    """the chapters whose folder holds one of these paths, in the chapters' order"""
    out = []
''','''def touched(paths):
    """the chapters whose folder holds one of these paths, in the chapters' order; and those whose file alone is among them"""
    out, alone = [], []
''')
i=s.index("    for k, f in sorted(configs().items()):\n        home = rel(os.path.dirname(f)) + '/'"); j=s.index("    return out\n", i)
print(s[i:j])
s=s[:i]+'''    for k, f in sorted(configs().items()):
        home = rel(os.path.dirname(f)) + '/'; J = json.load(open(f, encoding='utf-8')); has = os.path.isdir(os.path.join(os.path.dirname(f), J.get('parts', 'parts')))
        if has and any(p.startswith(home) and re.match(r'(parts|script|pinned|sound/breath)/|chapter\\.json$|assemble\\.py$', p[len(home):]) for p in paths): out.append(k)
        elif has and J['out'] in paths: alone.append(k)
'''+s[j:].replace("    return out\n","    return out, alone\n",1)
rep('''    out = os.path.abspath(out) if out else os.path.join(ROOT, C['out']); os.makedirs(os.path.dirname(out), exist_ok=True); tmp = out + '.tmp'
''','''    own_file = not out; out = os.path.abspath(out) if out else os.path.join(ROOT, C['out']); os.makedirs(os.path.dirname(out), exist_ok=True); tmp = out + '.tmp'
    if own_file: by_hand(C, text, out)
''')
rep('''def write(C, folder=None, skip=(), out=None, check=False):
''','''def by_hand(C, text, out):
    """what stands in the chapter's file and in neither its parts nor the last commit was put there by hand, and would go with not a word: said, and the file kept beside the build's own memory"""
    r = subprocess.run(['git', 'show', 'HEAD:' + C['out']], cwd=ROOT, capture_output=True)
    if r.returncode or not os.path.isfile(out): return
    from collections import Counter
    F, P, B = (Counter(x.split('\\n')) for x in (open(out, encoding='utf-8', errors='replace').read(), text, r.stdout.decode('utf-8', 'replace')))
    put, gone = [l for l in F if l.strip() and F[l] > max(P[l], B[l])], [l for l in B if l.strip() and F[l] < min(P[l], B[l])]
    if not put and not gone: return
    keep = os.path.join(ROOT, 'node_modules/.cache/by-hand'); os.makedirs(keep, exist_ok=True); f = os.path.join(keep, '%s-%s.js' % (C['key'], sha(open(out, 'rb').read())[:10])); shutil.copyfile(out, f)
    print('NOTE: %s held %d lines that are in neither its parts nor the last commit%s, and lacked %d that are in both. They go now; the file as it was is kept: %s (a change made by hand in it: python3 -I tools/chapterparts.py take %s --from %s)' % (C['out'], len(put), ' (the first: %s)' % put[0].strip()[:100] if put else '', len(gone), rel(f), C['key'], rel(f)))


def write(C, folder=None, skip=(), out=None, check=False):
''')
rep('''    if check: print('ok: ' + say + ' (not written)'); return
''','''    if check: print('ok: ' + say + ' (not written)'); return
    if C.get('ahead') and not out: print('NOTE: this puts into the game what its parts were ahead by: %s' % C['ahead']['why'])
''')
rep('''    if '--same' in args: args.remove('--same'); sys.exit(same(args))
    if args == ['--touched']:
        for k in touched([l.strip().strip('"') for l in sys.stdin.read().split('\\n') if l.strip()]): write(config(k))
        return
''','''    if '--same' in args: args.remove('--same'); brief = '--brief' in args; args = [a for a in args if a != '--brief']; sys.exit(same(args, brief))
    if args == ['--touched']:
        put, alone = touched([l.strip().strip('"') for l in sys.stdin.read().split('\\n') if l.strip()])
        for k in put: write(config(k))
        if alone: sys.path.insert(0, os.path.join(ROOT, 'tools')); sys.dont_write_bytecode = True; import chapterparts; [chapterparts.take(k) for k in alone]
        return
''')
rep("import ast, hashlib, importlib.util, io, json, os, re, subprocess, sys, tempfile, tokenize","import ast, hashlib, importlib.util, io, json, os, re, shutil, subprocess, sys, tempfile, tokenize")
rep('''            if k in ('at', 'key_re', 'num', 'breaths') and S is not None: S.setdefault(k, v)
            else: C.setdefault(k, v)
''','''            if k in ('at', 'key_re', 'num', 'breaths') and S is not None: S.setdefault(k, v)
            else: C.setdefault(k, v)
''')
open(p,'w',encoding='utf-8').write(s); print('third edits in')
