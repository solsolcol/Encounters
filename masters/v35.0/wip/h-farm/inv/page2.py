import pathlib
p=pathlib.Path('/home/user/Encounters/docs/FARM.md'); s=p.read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("""**One glance at all of it:** `python3 -I tools/farm/farm.py now` (GitHub: what runs, what waits, the oldest, whose), and on the second machine `python3 -I /root/farm/card.py now` (its cores: real work beside the kernel's, its browsers, what runs and waits).""",
"""- **The first rented machine's lane for films and exact pictures** (`FARM_CARD=card1`, `farm.py card1 on <session> | held "<why>" | off`, since 25 Dec 2026, 02:42): three jobs at once at the most, and nothing new begins while a build is being made or checked there (`/root/release.on`).

**NOBODY CHOOSES WHERE (MAIN, 25 Dec 2026). One line for everything: `farm.py ask "<name>" "<command>" --patch x.diff --by H-X`, and the farm knows the place by the command:**

| what | where |
|---|---|
| a moving film, pictures held to the last digit (`tools/gpu/rec.mjs`, `recany.mjs`, `hsame.mjs`; a script of your own that films: `--on card1`) | the first machine's lane |
| the five tests that need a card (`fixture`, `step`, `cine`, `leak`, `hud motion`) | the second machine |
| everything else | GitHub; the second machine only while GitHub's twenty are all at work AND it would answer sooner. What opens no browser (the net, the inventory, every chapter's data) passes its lanes, so that is where its idle cores go |

A browser's test takes three to six times as long in the second machine's crowd (the text's: 26 s on GitHub, 181 there; a walk 105 and 336), which is why GitHub comes first. What a rented machine answered is read there, by the one call the ask prints; its python3 is the one that reads pictures.

**One glance at all of it:** `python3 -I tools/farm/farm.py now` (GitHub: what runs, what waits, the oldest, whose), and on either rented machine `python3 -I /root/farm/card.py now` (its cores: real work beside the kernel's, its browsers, what runs and waits).""")
rep("""the second machine keeps the same order. A release's own check never waits.""", """the rented machines keep the same order, and within a rank who waits longest goes first (each further job of one ask counts as asked twenty seconds later, so a list of sixty does not stand before everybody's one). A release's own check never waits. **An ask knows its answers by its own id**, which stands behind the name of each of its jobs on GitHub: until 25 Dec 2026, 02:31, it went by the names, and every check's four jobs have the same ones (H-LOAD's find: 16 of that night's 220 asks had been answered from somebody else's run).""")
rep("""Without `--on` it goes to the second machine when that would be sooner.""", """While it waits it looks every 45 seconds whether the second machine would answer it sooner, and goes there.""")
rep("""- **Where:** `--on card2`, `--on github`; unsaid it goes where it will be answered first, and says which and why. An ask to that machine ends with code 3""", """- **Where:** nothing to say: the table above, and the ask says which and why (`--on` by hand only for a reason of your own). An ask to a rented machine ends with code 3""")
rep("""- **Places at the door of the 32-core machine:** 8, 10 and 12 browsers carried 10.1, 10.6 and 11.5 cores of real work and 3.1, 3.7 and 4.9 of the kernel's: more places make every check slower and all of them together hardly faster. Eight stay. Three doors stand""",
"""- **Places at the door of the 32-core machine: SIXTEEN** (`/root/seats`; its lanes 17), since 25 Dec 2026, 02:42. Measured that night with 13 to 35 jobs waiting (cores of real work, cores of the sandbox's kernel, real work of one browser): 8 places 7.9, 5.9, 0.77; 12 places 6.8, 9.6, 0.59; 16 places 8.8, 9.9, 0.58; 24 places 6.3, 15.2, 0.27. So at sixteen the machine does the most, each job about a quarter slower than among eight, and at twenty-four everything stands in its own way. Browsers cannot fill its cores (19 of 32 at the best, half of that the kernel); what opens none can, and passes the lanes. Three doors stand""")
p.write_text(s,encoding='utf-8'); print('page')
