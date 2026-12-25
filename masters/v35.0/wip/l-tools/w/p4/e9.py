T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
p=T+'tools/assemble.py'; s=open(p,encoding='utf-8').read()
i=s.index("    F = [(l[0], l[2:]) for l in g('ls-files', '-t', '--', 'masters')"); j=s.index("    if not need: return\n",i)
s=s[:i]+'''    F = [l.split(' ', 1) for l in g('ls-files', '-t', '--', 'masters').stdout.split('\\n') if l]; homes, need = [f[:-len('chapter.json')] for _, f in F if re.fullmatch(r'masters/(up/)?[^/]+/chapter\\.json', f)], set()
    for t, f in F:      # ("S": known to git, left out of this checkout)
        h = next((h for h in homes if t == 'S' and f.startswith(h)), None); m = h and re.match(r'(parts|pinned|script|sound/breath)/', f[len(h):])
        if h and h.startswith('masters/up/'): need.add('masters/up')
        elif m: need.add(h + m[1])
        elif h and f[len(h):] in ('chapter.json', 'assemble.py') and g('config', '--bool', 'core.sparseCheckoutCone').stdout.strip() == 'false': need.add(f)      # (a checkout by whole folders has the files that stand straight in them with the folders)
'''+s[j:]
s=s.replace("r = g('sparse-checkout', 'add', *need)","r = g('sparse-checkout', 'add', *sorted(need))")
open(p,'w',encoding='utf-8').write(s); print('in')
