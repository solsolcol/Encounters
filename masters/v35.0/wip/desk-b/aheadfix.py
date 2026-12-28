# a chapter whose parts are ahead of the game is never put together by the way: --touched wrote it, with a line nobody need read
import sys
p=sys.argv[1]+'tools/assemble.py'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:100]); s=s.replace(a,b)
rep("""    if C.get('ahead') and not out: print('NOTE: this puts into the game what its parts were ahead by: %s' % C['ahead']['why'])
""","""    H = C.get('ahead')
    if H and not out and not over:      # (25 Dec 2026, DESK B: a list of sounds changed in e5c2's parts, and `--touched` wrote Darren's set-aside face into the game with a NOTE for a word of warning)
        f = os.path.join(ROOT, C['out']); there = sha(open(f, 'rb').read()) if os.path.isfile(f) else ''
        if there == H['file']: print('%s: NOT WRITTEN: it is held as it is live, its parts are ahead of it (%s). What must be in the game now is changed in %s itself, then: python3 -I tools/chapterparts.py take %s ; the day that work goes in: --chapter %s --over' % (C['key'], H['why'], C['out'], C['key'], C['key'])); return
        die('%s was changed while its parts are ahead of it (%s): python3 -I tools/chapterparts.py take %s lays the change on them too and holds the file at what it is now. Nothing is written' % (C['out'], H['why'], C['key']))
    if H and not out: print('NOTE: this puts into the game what its parts were ahead by: %s. Take `ahead` out of %s with it' % (H['why'], rel(C['told'])))
""")
open(p,'w',encoding='utf-8').write(s); print('held chapters stay held')
