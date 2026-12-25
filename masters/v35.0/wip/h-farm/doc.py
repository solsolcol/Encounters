import sys,pathlib,subprocess
R=pathlib.Path('/home/user/Encounters'); T=pathlib.Path(sys.argv[1]); UN=sys.argv[2]; UNT=sys.argv[3]; s=(R/'docs/WORKFLOW.md').read_text(encoding='utf-8')
new=f'''## 5b. The farm: every check that is not looked at

*"Find ways to speed it up and parallelize the work"*, *"Without compromising any quality of the work"* (R232, R233), *"Make full use of all the cores and gpu and machines you have active"* (R245, 24 Dec 2026). The first rented machine is for what is looked at and for the release. Everything else runs elsewhere, asked for by one tool, `tools/farm/farm.py`:
- **GitHub's machines**: up to twenty at once, for nothing, since the repository is public: 4 cores, 16 GB, no card. `.github/workflows/farm.yml` runs there, `tools/farm/machine.sh` is what each does.
- **The second rented machine**, while there is one: with the card, on lanes of its own that begin a job only where cores are free (`tools/farm/card.py`; `echo 4 > /root/farm/lanes`, `touch /root/farm/hold`). Films go before checks there. While it is on, `/tmp/enc-farm/card2.json` on our own machine says so (`{{"session": "<id>"}}`, and `"held": "<why>"` when it takes no check); take that file away BEFORE the machine is stopped.

**Any agent asks for itself**, in the background; a line a job as it ends:
- **A piece that is not in the tree yet:** `python3 -I tools/farm/farm.py check --patch x.diff --by H-X`: laid on the last pushed commit, a patch of parts put together there, built; the finale's motion check, the faces on their lines, every chapter's data and names, the text. 155 s from asking to the last word, with neither the tree nor a rented machine touched.
- **A harness:** `... harness walk` (a chapter a machine), `inv menu`, `all`; with `--patch`, `--build N` or `--commit <id>`. ASK WHAT THE CHANGE CAN BREAK: `all --patch` leaves out what the patch cannot reach (one chapter's own files: 20 jobs, not 41) and says so.
- **Any command:** `... ask "<name>" "<command>" ["<name>" "<command>" ...]`, `--with my.mjs` (a script of one's own: `node farm-with/my.mjs`), `--mins 90`, `--light` where only the source is read. What it leaves in `$FARM_OUT` comes home with `... files <ask>`, every word with `... words <ask>`.
- **Where:** `--on card2`, `--on github`; unsaid it is GitHub, or the rented machine by itself when more than 25 jobs wait there. An ask to the rented machine ends with code 3 (asked, not answered here) and prints the one call that reads its words. `... busy` says who holds GitHub's machines.
- **AN ASK NO LONGER WANTED: `... drop <ask>`.** NEVER CANCEL A RUN on GitHub: "cancelled" can send Chad a mail as "failed" does (four were cancelled on the first evening, by agents who meant to give the queue back).

**By itself, at every push with a new BUILD number:**
- on GitHub all the harnesses but five, drawn. `python3 -I tools/farm/farm.py builds --watch` (under Monitor) says a line only where something is red that was green for the build before, or green again, and writes `docs/FARM.md`, the table build by build. A chapter is not walked again when nothing it is made of has changed;
- on the second rented machine the five that need a card: `python3 -I /root/farm/card.py builds` there;
- on GitHub the build itself and its motion check too, the same parcel as the first rented machine's (`tools/farm/build.sh`): 122 s, and `tools/conveyor.py` ships whichever is here first. So a build goes live with every card switched off; its films then wait. The two machines' builds are the same byte for byte (896 of 898 files compared on 198; the other two had changed in between).

**UNDRAWN (`tools/farm/nodraw.mjs`).** A harness that looks at no picture ({UN}) runs with nothing drawn when an agent asks for it: every page's graphics are answered in the page itself, every line of the game's own code runs as ever, and its answers are the same line by line (each compared on one build, 24 Dec 2026). {UNT} What an undrawn run cannot hear is a shader that does not compile, so a build's own suite is always drawn; `--drawn` asks for it by hand.

| On one of GitHub's machines | How long |
|---|---|
| to lay a commit out: project, packages, browser, build | 20 to 35 s (the first time 142 s: the project's store, the browser and the build's memory are kept from one to the next) |
| the motion check, 26 films | 50 to 90 s on four pages (eight are slower there) |
| the faces on their lines; a chapter's words, all 24 older chapters | 9 s; 28 to 99 s on four machines |
| a harness, drawn | 30 s to 6 min; a chapter walked, 2 to 5 min; the HUD test 34 to 49 min in one piece |

**What needs a card:** what is looked at (films, strips, pairs, pictures), what is timed (stalls, a frame's cost), the engine's test (79 minutes on GitHub's machine, 14 on the card), and `step`, `cine`, `leak` and the HUD test's stillness when drawn: they read a moment after a fixed wait, and a machine that draws in software is not there yet (red there, green on the card, the same evening). So a red from the farm is read before it is believed: the game, or the slowness?

**What it may never do:** end red (a red run sends Chad a mail: every step ends well whatever a check says, and the verdict is in the words); hold a secret; deploy; write to the repository. All of it is public: nothing private in a command, a patch, or what a check prints. A list of more than ten jobs takes eight machines at the most, fewer where other lists are at work: before that rule a check of two and a half minutes was answered after twenty, behind five suites. Memory runs out before anything else: one heavy thing a machine (a chapter drawn in software holds 6 to 12 GB, the finale more than there is). On a rented machine never stop every browser (`pkill chrome`): others work beside you; stop your own by the folder's name they carry. A change to `farm.yml` goes through `check-jsonschema --builtin-schema vendor.github-workflows` and `actionlint` (both from pip) before it is pushed: a file GitHub cannot read is a red run.

---

## 6. From an agent's folder to the live site'''
a='## 6. From an agent\'s folder to the live site'; assert s.count(a)==1
t=s.replace(a,new); (T/'WORKFLOW.new.md').write_text(t,encoding='utf-8')
d=subprocess.run(['diff','-u','--label','a/docs/WORKFLOW.md','--label','b/docs/WORKFLOW.md',str(R/'docs/WORKFLOW.md'),str(T/'WORKFLOW.new.md')],capture_output=True,text=True).stdout
(T/'workflow.patch').write_text(d,encoding='utf-8'); (T/'WORKFLOW.new.md').unlink(); print(len(d), d.count('\u2014'))
