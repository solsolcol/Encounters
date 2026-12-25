import subprocess, pathlib, sys, difflib
R='/home/user/Encounters'; T=pathlib.Path(sys.argv[1]); out=''
def head(p): return subprocess.run(['git','show','HEAD:'+p],cwd=R,capture_output=True,text=True,check=True).stdout
def ed(p,prs):
    global out
    s=head(p); n=s
    for a,b in prs:
        assert n.count(a)==1,(p,a[:80],n.count(a)); n=n.replace(a,b)
    out+=f'diff --git a/{p} b/{p}\n'+''.join(difflib.unified_diff(s.splitlines(True),n.splitlines(True),'a/'+p,'b/'+p))
f=pathlib.Path('/tmp/enc-farm/seat/seat.sh'); s=f.read_text()
for a,b in ((" Measured on the 32-core one: 38 browsers open did 2 to 4 cores of real work, 8 did 12; the same chapter's walk took 200 s in the crowd and 20 s after it."," Measured on the 32-core one over 190 stretches of ten seconds, the real work of all pages together: 4 to 7 browsers open 5.1 cores, 8 to 11 3.9, 12 to 15 1.7, 16 to 43 between 1.3 and 2.0; the same chapter's walk took 200 s in the crowd and 20 s after it."),
 ("TWELVE places on 32 cores, eight on 20 (`echo 10 > /root/seats` for another number).","EIGHT places on 32 cores, six on 20 (`echo 10 > /root/seats` for another number, in force at once)."),
 ("N=$(( C * 3 / 8 )); [ \"$N\" -ge 8 ] || N=8; }","N=$(( C / 4 )); [ \"$N\" -ge 6 ] || N=6; }"),
 ("REAL=${CHROME_REAL:-$(cat /workspace/chrome.path)}","REAL=${CHROME_REAL:-$(cat /root/chrome.path 2> /dev/null || cat /workspace/chrome.path)}")):
    if b not in s: assert s.count(a)==1,a[:60]; s=s.replace(a,b)
f.write_text(s); L=s.split('\n')[:-1]; out+='diff --git a/tools/gpu/seat.sh b/tools/gpu/seat.sh\nnew file mode 100755\n--- /dev/null\n+++ b/tools/gpu/seat.sh\n@@ -0,0 +1,%d @@\n'%len(L)+''.join('+'+l+'\n' for l in L)
e=next(l for l in head('tools/gpu/env.sh').split('\n') if 'export CHROMIUM_PATH=$(cat /workspace/chrome.path)' in l)
ed('tools/gpu/env.sh',[(e+'\n',e+"\n# EVERY BROWSER GOES THROUGH THE MACHINE'S DOOR (seat.sh: so many places and no more, whoever opens them)\nif [ -n \"$CHROMIUM_PATH\" ] && [ -x /root/enc/tools/gpu/seat.sh ]; then export CHROME_REAL=$CHROMIUM_PATH CHROMIUM_PATH=/root/enc/tools/gpu/seat.sh; fi\n")])
ed('testlib.mjs',[("      : existsSync(CLOUD) ? { executablePath: CLOUD } : {}),\n  args: [\n","      : existsSync(CLOUD) ? { executablePath: CLOUD } : {}),\n  ...(process.env.CHROME_REAL ? { timeout: 1800000 } : {}),      // (a rented machine's browser may have to wait for a place: tools/gpu/seat.sh)\n  args: [\n")])
ed('tools/filmcheck/filmcheck.mjs',[("chromium.launch(QUICK ? { executablePath: LAUNCH.executablePath, args:","chromium.launch(QUICK ? { executablePath: LAUNCH.executablePath, timeout: LAUNCH.timeout, args:")])
ed('tools/gpu/all.sh',[("check() { (cd /root/enc && timeout 90 node tools/face/lates.mjs","check() { local -x ENC_FIRST=1; (cd /root/enc && timeout 90 node tools/face/lates.mjs")])
ed('tools/gpu/open.mjs',[
("import crypto from 'node:crypto';","import crypto from 'node:crypto'; import { spawn } from 'node:child_process';"),
("/* one that stands open, or null */\n","/* a page of the pool stood still and took no place at the machine's door (seat.sh); whoever borrows one takes a place first, given back with the page or with the borrower's own end */\nconst place = () => new Promise(ok => { if (!process.env.CHROME_REAL || process.env.ENC_FIRST) return ok(null); const c = spawn(new URL('./seat.sh', import.meta.url).pathname, ['--hold'], { stdio: ['pipe', 'pipe', 'ignore'] }); c.stdout.once('data', () => { c.unref(); c.stdin.unref(); c.stdout.unref(); ok(c); }); c.on('error', () => ok(null)); c.on('exit', () => ok(null)); });\n/* one that stands open, or null */\n"),
("  for (const [f, e] of L) { const mine = POOL + '/lent/' + f,","  if (!L.length) return null; const sits = await place(), up = () => { if (sits) sits.kill(); };\n  for (const [f, e] of L) { const mine = POOL + '/lent/' + f,"),
("=> { if (done) return; done = true; const uses","=> { if (done) return; done = true; up(); const uses"),
("  return null;\n}\nexport async function openChapter","  up(); return null;\n}\nexport async function openChapter"),
])
w=head('docs/WORKFLOW.md'); a=next(l for l in w.split('\n') if l.startswith('- It is a sandbox (gVisor)'))
ed('docs/WORKFLOW.md',[(a+'\n',a+"\n- **THE MACHINE HAS SO MANY PLACES FOR BROWSERS AND NO MORE: eight on 32 cores, six on 20, whoever opens them** (`tools/gpu/seat.sh`, 24 Dec 2026). It is the sandbox's kernel that a crowd wears out, not the cores: the real work of all pages together was 5.1 cores with 4 to 7 browsers open, 3.9 with 8 to 11, 1.7 with 12 to 15, 1.3 to 2.0 with 16 to 43; the same chapter's walk took 200 s in the crowd and 20 s after it. env.sh gives seat.sh as the browser's own path, so every script waits at the door by itself, and a place comes back when its browser ends or dies (thirty asked for at once with twelve places: twelve together at the most, six killed in the middle, none lost, 24 s). A release's check never waits. `echo 10 > /root/seats`: another number, at once; `/dev/shm/enc-seats/log`: who waited, how long.\n- **STILLS: GITHUB, FOR NOTHING. MOTION: THE CARD.** `python3 -I tools/farm/farm.py film <chapter> [<film>=<from>-<to> ...] --patch x.diff --by H-X` (docs/FARM.md): a still of the whole page every three seconds, phone and desktop at full size, as it is and as it would be, and the pairs for a blind judge. The card's own picture (43.9 dB, not to be told apart by eye); 1.4 s a picture on a phone's shape, 4.4 on a desktop's, everything between two stills played undrawn; a whole chapter in three to four minutes on 17 free machines. How a thing MOVES is judged from the card's films, only the seconds that changed.\n")])
(T/'seat.patch').write_text(out); print(len(out), out.count('\u2014'))
