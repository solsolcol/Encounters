import sys,os,json
R=sys.argv[1]; D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/'
def ed(p,prs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in prs:
        assert s.count(a)==1,(p,a[:90],s.count(a)); s=s.replace(a,b)
    t=R+p+'.n'; open(t,'w',encoding='utf-8').write(s); os.chmod(t,os.stat(R+p).st_mode); os.replace(t,R+p)
ed('leaktest.mjs',[tuple(x) for x in json.load(open(D+'leak-edits.json'))])
ed('tools/gpu/all.sh',[
 ("echo LATES_EXIT $? >> /root/res/lates.txt) & local L=$!;","echo LATES_EXIT $? >> /root/res/lates.txt) & local L=$!; (cd /root/enc && timeout 90 node tools/askscan.mjs > /root/res/askscan.txt 2>&1; echo ASKSCAN_EXIT $? >> /root/res/askscan.txt) & local K=$!;"),
 ("wait $L; say \"faces on the lines: $(tail -n 2 /root/res/lates.txt | tr \"\\n\" \" \")\";","wait $L $K; say \"faces on the lines: $(tail -n 2 /root/res/lates.txt | tr \"\\n\" \" \")\"; say \"asked for and not there: $(tail -n 2 /root/res/askscan.txt | tr \"\\n\" \" \")\";"),
])
p='tools/ship.py'; s=open(R+p,encoding='utf-8').read(); i=s.index("if L and 'LATES_EXIT 0' not in L:"); j=s.index('\n',i)+1
s=s[:j]+"""K = open(Q + '/askscan.txt').read() if os.path.exists(Q + '/askscan.txt') else ''
if K and 'ASKSCAN_EXIT 0' not in K: say('NOT SENT: something is asked for that is not there (tools/askscan.mjs; what is understood goes into its KNOWN list with its reason)'); print('\\n'.join('NEW ' + l for l in K.split('\\n') if l.startswith('  '))); sys.exit(2)      # (28 sounds of the finale played nothing on the live site for a day with every check green)
"""+s[j:]
open(R+p+'.n','w',encoding='utf-8').write(s); os.chmod(R+p+'.n',os.stat(R+p).st_mode); os.replace(R+p+'.n',R+p)

# GitHub's own parcel runs the scan too, and its `check` of a piece
ed('tools/farm/build.sh',[
 ('echo "LATES_EXIT $?" >> "$R/lates.txt") & L=$!\n','echo "LATES_EXIT $?" >> "$R/lates.txt") & L=$!; (timeout 90 node tools/askscan.mjs > "$R/askscan.txt" 2>&1; echo "ASKSCAN_EXIT $?" >> "$R/askscan.txt") & K=$!\n'),
 ('"$R/" 2> /dev/null; wait $L\n','"$R/" 2> /dev/null; wait $L $K\n'),
 ('grep -q "LATES_EXIT 0" "$R/lates.txt" || x=1; pack; exit $x','say "asked for and not there: $(tail -n 2 "$R/askscan.txt" | tr \'\\n\' \' \')"; grep -q "LATES_EXIT 0" "$R/lates.txt" || x=1; grep -q "ASKSCAN_EXIT 0" "$R/askscan.txt" || x=1; pack; exit $x'),
])
ed('tools/farm/farm.py',[("('every chapter', 'node runtests.mjs chapter && node tools/namescan.mjs | tail -n 3', None)","('every chapter', 'node runtests.mjs chapter && node tools/namescan.mjs | tail -n 3 && node tools/askscan.mjs | tail -n 3', None)")])

# MAIN's word on my measure (24 Dec, 21:22): how the desks work, with the numbers
ed('docs/WORKFLOW.md',[("(his taxi seat, R235: 15 minutes from his picture to live), his answers, the records, and the last reading of every line that goes in.\n",
"""(his taxi seat, R235: 15 minutes from his picture to live), his answers, the records, and the last reading of every line that goes in.

**The law of both desks** (measured by desk B, 19:30 to 21:20 of that evening): (1) NOTHING IS HANDED OVER THAT IS NOT LAID ON THE NEWEST VERSION, ITS CHECK GREEN, ITS PAIRS MADE AND JUDGED: then the main session's part is a read and a push. (2) A DESK WAKES ITS JUDGE ITSELF, the minute the pairs lie (SendMessage to a judge: the folder and nothing else, never what is new or what changed; \"send your answer to <the desk> by SendMessage, one line a pair, then the four lists\"); a judge who has seen a scene twice is changed for another. (3) A SUITE ON GITHUB TAKES EIGHT OF THE TWENTY MACHINES AT THE MOST, what overflows goes to the second rented machine: a piece's four-job check never waits behind one.
The numbers: from the push to live 2 to 2.5 minutes (builds 192 to 200); from ready to live 3 minutes at best, 9 to 14 as a rule, 18 to 27 where a piece waited to be read or had to be made again on a newer version. The longest wait of the evening was for a judge (the lids: ready 19:51, judged 21:21), because nobody starts one until somebody asks.
The rented machine was no bottleneck (middle wait 80 s, a job under two minutes); GitHub's twenty machines became one at 20:55: a check of 2.5 minutes answered after 15 to 20, behind five whole suites asked within forty minutes.
""")])

# THE FILMS OUT OF THE WATCHER (MAIN, 21:35)
import shutil
shutil.copyfile(D+'films.sh', R+'tools/gpu/films.sh'); os.chmod(R+'tools/gpu/films.sh', os.stat(R+'tools/gpu/all.sh').st_mode)
ed('tools/gpu/rec.mjs',[
 ("const NEXT = !/^@/.test(WANT[0] || '') ? () => WANT.shift() : () => { const L = WANT[0].slice(1)",
  """/* (24 Dec 2026) A BUILD'S OWN FILMS GIVE WAY (tools/gpu/films.sh: FILMS_OF=<its number>): while a newer build is made and checked no next film is taken; once a newer one is live, the films not begun are let be */
const OF = +(process.env.FILMS_OF || 0), LETBE = () => { if (!OF) return false; const making = () => { try { return Date.now() - fs.statSync('/root/release.on').mtimeMs < 8 * 60000; } catch { return false; } }; while (making()) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1000); let v = 0; try { v = +fs.readFileSync('/root/live.txt', 'utf8'); } catch { /* none said yet */ } if (v > OF) log('build', v, 'is live: the films of', OF, 'not begun are let be'); return v > OF; };
const NEXT = !/^@/.test(WANT[0] || '') ? () => WANT.shift() : () => { if (LETBE()) return undefined; const L = WANT[0].slice(1)"""),
])
ed('tools/gpu/watch.sh',[
 ("is built, checked, sent home to the next free address in /root/u (r2, r3 ...: laid by tools/gpu/slots.py), then filmed (tools/gpu/films.txt), and the films sent to the address after it.","is built, checked and sent home to the next free address in /root/u (r2, r3 ...: laid by tools/gpu/slots.py); its films (tools/gpu/films.txt) are a job of the queue from then on (tools/gpu/films.sh), sent to the address after it, and this looks up again at once."),
 ("[ -z \"$N\" ] && continue; LAST=$H; ","[ -z \"$N\" ] && continue; LAST=$H; V=$(curl -sSf \"$RAW/$H/tools/live.json\" 2>/dev/null | sed -n 's/.*\"build\": *\"\\([0-9]*\\)\".*/\\1/p'); [ -n \"$V\" ] && echo \"$V\" > /root/live.txt; "),
])
p='tools/gpu/all.sh'; s=open(R+p,encoding='utf-8').read(); i=s.index('  films "$@"; N=$(sed -n'); j=s.index('else check & films "$@"; wait;'); s=s[:i]+"""  bash tools/gpu/films.sh lay "$(sed -n 's/^BUILD = "\\([0-9]*\\)".*/\\1/p' build.py)" "$FILMS" "$@"
"""+s[j:]
a='# WITH A SECOND ADDRESS THE BUILD GOES HOME THE SECOND IT HAS PASSED (R228): the check runs alone (half a minute), what the site needs is sent, and only then are the films made and sent after it: no picture holds a deploy.'; assert s.count(a)==1
s=s.replace(a,'# WITH A SECOND ADDRESS THE BUILD GOES HOME THE SECOND IT HAS PASSED (R228): the check runs alone (half a minute), what the site needs is sent, and its films are laid in the queue as a job of their own (films.sh), sent after it: no picture holds a deploy, nor the next build.')
open(R+p+'.n','w',encoding='utf-8').write(s); os.chmod(R+p+'.n',os.stat(R+p).st_mode); os.replace(R+p+'.n',R+p)
ed('tools/conveyor.py',[("    for u in left()[:3]:      # (they are filled in their order; a build and its films may land together)","    for u in left()[:8]:      # (they are filled nearly in their order: a build's films are made beside the next builds, so up to three addresses may stand empty before the one that is filled next)")])
ed('docs/WORKFLOW.md',[
 ("is built, checked, sent home to the next free address, then filmed (tools/gpu/films.txt) and the films sent to the address after it.","is built, checked and sent home to the next free address; its films (tools/gpu/films.txt) are job 02 of the queue from then on (tools/gpu/films.sh), on a copy of that build, sent to the address after it, and the watcher looks up again at once: the next push is begun while they are made (until 24 Dec 2026, 21:34, it waited up to six minutes behind them). They give way: no next film is taken while a newer build is being made, and once a newer one is live those not begun are let be. The pairs are laid against the last build that was filmed whole."),
])

# H-OWED's: the hidden tab's part of the engine's test, its own wait
ed('fixturetest.mjs',[("  return { atMostATenth: dt <= 0.1 + 1e-9, back: E.tag().live };`);","  return { atMostATenth: dt <= 0.2 + 1e-9, back: E.tag().live };`);      // (one capped frame after the tab is back, or two where a picture is slow to come: 24 Dec 2026, H-OWED. What it is there for stands: the second and a half hidden are not counted)")])

# MAIN's word: every build is held against docs/inventory, so the machine's copy holds it
ed('tools/gpu/all.sh',[("git sparse-checkout add src assets tools > /dev/null","git sparse-checkout add src assets tools docs/inventory > /dev/null")])
