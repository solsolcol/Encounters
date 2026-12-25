import pathlib
p=pathlib.Path('/home/user/Encounters/tools/farm/card.py'); s=p.read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
rep("""def slow(id_, i):
""", """QUICK = {'text', 'csp', 'ghost', 'perf', 'hosted', 'title', 'menu', 'state', 'walk', 'sound', 'step', 'census', 'motion', 'pile', 'tick', 'sanity', 'inv', 'final', 'restart', 'bodies'}
def lengthy(id_, i):
    \"\"\"one that holds its place for more than five minutes, or nobody knows how long: seven lanes are always kept for the short ones (25 Dec 2026, 03:12: a phone's HUD, a whole play of the finale and the ways in held every place for twenty to forty minutes, and a check of half a minute stood ten behind them)\"\"\"
    return not light(id_, i) and (re.sub(r'^\\d+ · ', '', named(id_, i)).split() or [''])[0] not in QUICK
def slow(id_, i):
""")
rep("""sum(r[3] == 2 for r in run) >= 2: continue      # (each has four of those lean browsers at work, and they wear the sandbox's kernel as the others do: 13 of them 3.6 cores of it, 25 Dec 2026)""",
    """sum(r[3] == 2 for r in run) >= 4: continue      # (each has four of those lean browsers at work, and they wear the sandbox's kernel as the others do: 13 of them 3.6 cores of it, 25 Dec 2026)""")
rep("""or (slow(id_, i) and sum(r[2] for r in W) >= 3)): continue""", """or (slow(id_, i) and sum(r[2] for r in W) >= 3) or (most > 10 and lengthy(id_, i) and sum(r[4] for r in W) >= most - 7)): continue""")
rep("""2 if lt and named(id_, i).startswith('motion check') else lt))""", """2 if lt and named(id_, i).startswith('motion check') else lt, lengthy(id_, i)))""")
rep("""if light(*c[c.index('job') + 1:][:2]) else 0)] if 'job'""", """if light(*c[c.index('job') + 1:][:2]) else 0, lengthy(*c[c.index('job') + 1:][:2]))] if 'job'""")
import ast; ast.parse(s); q=p.with_name('card.py.new'); q.write_text(s,encoding='utf-8'); q.replace(p); print('laid')
