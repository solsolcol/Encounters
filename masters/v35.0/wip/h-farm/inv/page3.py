import pathlib
p=pathlib.Path('/home/user/Encounters/docs/FARM.md'); s=p.read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("""A waiting ask need not be asked again: run it in the background, it pushes itself.""", """**ONE TURN IN GITHUB'S LINE, NOT TWO** (25 Dec 2026, 03:08). A run's jobs are laid out by a first small one, its plan, which stood in the line by itself: at 03:00 five minutes for the plan and as long again for the jobs. Now an ask of one job is done by the machine that planned it, and a check's few short parts (motion check, faces, data, text, inventory, net: six at the most, eight minutes together) are done side by side on one machine, laid out and built once; each part keeps its own words, verdict and line. A build's own suite, which nobody waits for, holds three machines at the most (it was eight, and four suites one behind another, each overtaken by the next, had stood before every agent's check). What was overtaken or taken back goes before it lays anything out.

**An ask that could not be sent says so and leaves nothing behind**: it looks up that it is on the branch, tries three times, then takes its files out of the index and off the disk and ends with `THIS ASK DID NOT GO OUT`. (Two of DESK A's had lain staged and unsent, cut off behind somebody's long push.)

A waiting ask need not be asked again: run it in the background, it pushes itself.""")
rep("""a script of your own that films: `--on card1`) | the first machine's lane |""", """a script of your own that films: `--on card1`) | the first machine's lane |
| stills by `farm.py film`, and whatever leaves pictures you fetch with `farm.py files` (`--on github`: only GitHub's files come home by themselves) | GitHub |""")
p.write_text(s,encoding='utf-8'); print('page')
