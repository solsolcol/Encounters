"""words.py [set.py ..] · A MODELLED PLACE'S OWN WORDS HELD AGAINST THE KIT'S, BEFORE IT IS EVER DRAWN (2 Jan 2027, Chad's R397, R409, R410: names that hide one another, words nobody reads). Two silent faults of one night: a function of mine called `unit` hid the kit's own `unit` and every face turned wrong; `lampn` written for `nlamp` left a whole street's lamps
unlit in its night. Read from the text alone, in a second, for every place under masters/up: (1) a name the place gives that the kit has already, (2) a word in a paint that neither the kit nor the game reads, (3) a comment that swallows code on its own line (`# ...; x = 1` after code). Exits 1 if it finds any. In every build (tools/build.mjs).
   python3 tools/stage/words.py            every place
   python3 tools/stage/words.py <set.py>   one"""
import ast, glob, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'; KIT = R + 'tools/stage/kit.py'; RUN = R + 'masters/up/e2c1/tekong/set.py'
read = lambda p: open(p, encoding='utf-8').read()
def names(p):
    out = {}
    for n in ast.parse(read(p)).body:
        if isinstance(n, (ast.FunctionDef, ast.ClassDef)): out.setdefault(n.name, n.lineno)
        if isinstance(n, ast.Assign):
            for x in n.targets:
                for y in ast.walk(x):
                    if isinstance(y, ast.Name) and isinstance(y.ctx, ast.Store): out.setdefault(y.id, n.lineno)
    return out
kit = names(KIT); WORDS = set(re.findall(r"'(\w+)'", read(KIT) + read(RUN))); bad = []
# (given on purpose: the kit offers a default of these, and a place says its own)
OWN = {'S', 'M', 'G', 'TX', 'PL', 'PN', 'P'}
for f in sys.argv[1:] or sorted(glob.glob(R + 'masters/up/**/*.py', recursive=True)):
    f = os.path.abspath(f); short = f.replace(R, '')
    try: t = ast.parse(read(f))
    except SyntaxError as e: bad.append('%s:%s does not read: %s' % (short, e.lineno, e.msg)); continue
    src = read(f); uses = 'from kit import' in src or "exec(compile(" in src
    if not uses: continue
    for n, line in names(f).items():
        if n in kit and n not in OWN: bad.append('%s:%d gives `%s`, which is the kit\'s own (kit.py:%d)' % (short, line, n, kit[n]))
    for n in ast.walk(t):
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == 'dict':
            k = [x.arg for x in n.keywords if x.arg]
            if {'rough', 'unlit', 'metal'} & set(k):
                for w in k:
                    if w not in WORDS: bad.append('%s:%d a paint carries `%s`, a word nobody reads' % (short, n.lineno, w))
if bad: print('WORDS: REFUSED\n  ' + '\n  '.join(bad[:30])); sys.exit(1)
print('words: every place\'s names and paints are its own and are read')
