T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
p=T+'tools/assemble.py'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep('''def configs():
    """every chapter.json there is: { key: its path }"""
    out, base = {}, os.path.join(ROOT, 'masters')
''','''def bring(done=[]):
    """a checkout that keeps only some of the project's folders (the rented machine's: src, assets, tools, the finale's) has every chapter's parts brought into it, the first time they are asked for: words, a few megabytes, nothing heavier"""
    if done: return
    done.append(1); g = lambda *a: subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True)
    if g('config', '--bool', 'core.sparseCheckout').stdout.strip() != 'true': return
    F = [(l[0], l[2:]) for l in g('ls-files', '-t', '--', 'masters').stdout.split('\\n') if l]; homes = {f[:-len('chapter.json')] for _, f in F if re.fullmatch(r'masters/(up/)?[^/]+/chapter\\.json', f)}
    need = sorted({'masters/up' if f.startswith('masters/up/') else h + m[0] for t, f in F if t == 'S' for h in homes if f.startswith(h) for m in [re.match(r'parts|pinned|script|sound/breath(?=/)|(chapter\\.json|assemble\\.py)$', f[len(h):])] if m})
    need = [n for n in need if not n.endswith(('.json', '.py'))] + [n for n in need if n.endswith(('.json', '.py')) and not any(x.startswith(os.path.dirname(n) + '/') for x in need if not x.endswith(('.json', '.py')))]
    if not need: return
    for i in range(5):
        r = g('sparse-checkout', 'add', *need)
        if not r.returncode: print('(this checkout had left out the parts of the chapters: brought in, %d folders)' % len(need)); return
        time.sleep(2)
    print('(this checkout leaves out the parts of the chapters, and they could not be brought in: %s)' % r.stderr.strip()[:300])


def configs():
    """every chapter.json there is: { key: its path }"""
    bring(); out, base = {}, os.path.join(ROOT, 'masters')
''')
rep("import ast, collections, hashlib, importlib.util, io, json, os, re, subprocess, sys, tempfile, tokenize","import ast, collections, hashlib, importlib.util, io, json, os, re, subprocess, sys, tempfile, time, tokenize")
open(p,'w',encoding='utf-8').write(s); print('in')
