"""mend.py · one find, one edit script, one diff.
   edits/<id>.py declares KEY (the chapter) and E = [ (part file, old, new), ... ]: every `old` stands exactly once in that part of HEAD's (after the edits before it), or it stops.
   python3 -I mend.py build <key> <tag> [<id> ...]     HEAD's parts, the edits laid, assembled into out/<key>.<tag>.js ; and its difference from HEAD's chapter, packed, as out/<key>.<tag>.diff (laid on the machine's own copy)
        (a tag that ends in T: with the script's T edits as well, handles for the lab, never in a diff)
   python3 -I mend.py diff <id>                        diffs/<id>.diff against HEAD's parts, to be handed in"""
import sys, os, subprocess, shutil, runpy, base64, gzip, hashlib, glob
H = os.path.dirname(os.path.abspath(__file__)); R = '/home/user/Encounters'
V = {'e5c4': 'v32.0', 'e5c3': 'v31.0', 'e5c2': 'v30.0', 'e5c1': 'v29.0', 'e4c5': 'v28.0', 'e4c4': 'v27.0', 'e4c3': 'v26.0', 'e4c2': 'v25.0'}
# (e5c2's parts and its assembler at HEAD are AHEAD of the chapter players have: bcf2597a laid Darren's moving face in them, set aside at R180. A trial of a mend is laid on the live chapter's own text: the same lines, found the same way)
DIRECT = {'e5c2'}      # (trials on the live chapter's own text; its diff for HEAD's parts is made after e5c2-parts-as-live.diff)
def git(*a): return subprocess.run(['git', '-C', R, *a], capture_output=True, check=True).stdout
def src(key): return f'src/chapters/{"e5" if key[:2] == "e5" else "e4"}/{key}.js'
def lay(key, ids, to, direct=False, test=False):
    shutil.rmtree(to, ignore_errors=True); os.makedirs(to)
    if key in V and not direct:
        for f in git('ls-tree', '--name-only', 'HEAD', f'masters/{V[key]}/parts/').decode().split(): open(f'{to}/{os.path.basename(f)}', 'wb').write(git('show', 'HEAD:' + f))
    else: open(f'{to}/{key}.js', 'wb').write(git('show', 'HEAD:' + src(key)))
    for i in ids:
        M = runpy.run_path(f'{H}/edits/{i}.py'); assert M['KEY'] == key, (i, M['KEY'])
        for n, (f, a, b) in enumerate(M['E'] + (M.get('T', []) if test else [])):
            if f == '@edits' and not direct: continue
            p = f'{to}/{key}.js' if direct else f'{to}/{f}'; s = open(p, encoding='utf-8').read(); c = s.count(a)
            if c != 1: sys.exit(f'{i} edit {n + 1} in {f}: its anchor stands {c} times: {a[:90]!r}')
            open(p, 'w', encoding='utf-8').write(s.replace(a, b))
def build(key, tag, ids):
    w = f'{H}/work/{key}-{tag}'; lay(key, ids, w, key in DIRECT, tag.endswith('T')); out = f'{H}/out/{key}.{tag}.js'; os.makedirs(f'{H}/out', exist_ok=True)
    if key in V and key not in DIRECT:
        r = subprocess.run(['python3', '-I', f'{R}/tools/assemble.py', '--chapter', key, '--parts', w, '--out', out], capture_output=True, text=True, cwd=R)
        if r.returncode or not os.path.exists(out): sys.exit('assemble: ' + (r.stdout + r.stderr)[-1500:])
    else: shutil.copy(f'{w}/{key}.js', out)
    for i in ids:
        for f, a, c in runpy.run_path(f'{H}/edits/{i}.py')['E']:
            if f != '@edits' or key in DIRECT: continue
            t = open(out, encoding='utf-8').read(); assert t.count(a) == 1, (i, '@edits', t.count(a)); open(out, 'w', encoding='utf-8').write(t.replace(a, c))
    r = subprocess.run(['node', '--check', out], capture_output=True, text=True)
    if r.returncode: sys.exit('node --check: ' + r.stderr[-900:])
    old = f'{H}/work/{key}.head.js'; open(old, 'wb').write(git('show', 'HEAD:' + src(key)))
    d = subprocess.run(['diff', '-u', '--label', key + '.js', '--label', key + '.js', old, out], capture_output=True).stdout; open(f'{H}/out/{key}.{tag}.diff', 'wb').write(d)
    print(key, tag, 'sha1', hashlib.sha1(open(out, 'rb').read()).hexdigest()[:12], '· from', hashlib.sha1(open(old, 'rb').read()).hexdigest()[:12], '·', len(d.splitlines()), 'lines of difference,', len(d), 'letters'); shutil.rmtree(w)
def diff(i):
    M = runpy.run_path(f'{H}/edits/{i}.py'); key = M['KEY']; a, b = f'{H}/work/a', f'{H}/work/b'; lay(key, [], a); lay(key, [i], b); o = ''
    for f in sorted(os.listdir(b)):
        p = f'masters/{V[key]}/parts/{f}' if key in V else src(key)
        o += subprocess.run(['diff', '-u', '--label', 'a/' + p, '--label', 'b/' + p, f'{a}/{f}', f'{b}/{f}'], capture_output=True, text=True).stdout
    os.makedirs(f'{H}/diffs', exist_ok=True); open(f'{H}/diffs/{i}.diff', 'w').write(o); L = o.splitlines(); print(i, key, sum(l[:1] == '+' and l[:3] != '+++' for l in L), 'lines in,', sum(l[:1] == '-' and l[:3] != '---' for l in L), 'out'); shutil.rmtree(a); shutil.rmtree(b)
if __name__ == '__main__':
    if sys.argv[1] == 'build': build(sys.argv[2], sys.argv[3], sys.argv[4:])
    elif sys.argv[1] == 'diff': [diff(i) for i in sys.argv[2:]]
