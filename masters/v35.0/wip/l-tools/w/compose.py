# compose.py <answers> <first.md> <causes.md> <planted.txt or -> : docs/V35.0-MOTION-FIRST.md, its first part made, the rest as it stands
import sys,re,json
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/'; OLD=open('/home/user/Encounters/docs/V35.0-MOTION-FIRST.md',encoding='utf-8').read()
first=open(sys.argv[2],encoding='utf-8').read(); causes=open(sys.argv[3],encoding='utf-8').read().strip(); i=first.index('\nALL: '); j=first.index('\n',i+1); table=first[:i].strip(); alls=first[i+1:j].strip(); chapters=first[j:].strip()
m=re.match(r'ALL: (\d+) films, (\d+) minutes, \*\*(\d+) faults\*\*: (.*)\.$',alls); films,mins,total,kinds=m.groups()
HEAD=f'''# The motion check on the older chapters: what it found, and what one mend would cure

25 Dec 2026, L-TOOLS. All twenty-four older chapters can be stepped through every film now, on a desktop's frame and an upright phone's. This first part is the twenty of episodes 1 to 4, as they are live in build 211 ({films} films, {mins} minutes, read in under three minutes: `CH=<key> QUICK=1 LEAN=<lightpanda> ENC_DIST=<a build> node tools/filmcheck/filmcheck.mjs`; what a table says:
`tools/filmcheck/films/README.md`). Episode 5's four, read the day before, stand below as they were.

**{int(total):,} faults today**: {kinds}. None of them is on a known list: they are what each chapter's lift has to mend, and `node tools/filmcheck/filmcheck.mjs` says them again, film, second and person, in under a minute a chapter. "Out of sight": nobody sees it as the film is shot now, and somebody will the day it is shot another way. A build that changes one of these chapters cannot pass the deploy's gate before
they are gone, unless its commit says `Unstepped: e3c2 (why)`.

{table}

## What one mend cures in many chapters

Every chapter was read four times: as it is; as if it asked for the finale's shared people (`ctx.lib.people`, everybody, in its plainest form); for its shared camera (`filmLife: {{ '*': {{ hand: 1, breath: 0.8, walk: 1, soft: 1 }} }}`); and for both. Nothing is written into a chapter for this: `TRY=people,camera` before the check does it, for any of the twenty.

{causes}

(In the last six columns: as it is, to both. Read an hour before the table above, with the check as it was then: 2,618.)

1. **THE DEAD LENS IS CURED BY ONE LINE A CHAPTER: 373 to 26 (L-CAM's `filmLife`).** His own eyes standing still for two seconds to twenty-seven without a breath, and gliding over the ground without a step, in every one of the twenty. The shared camera takes nearly all of it at once; 11 of the 26 left are e3c1's.
2. **THE ABRUPT LENS IS NOT: 521 to 548.** `soft: 1` halves a jump of the lens's way (e3c1, ending A: 1.02 to 0.44 metres a second in one picture, 1.10 to 0.49, 1.80 to 0.64) and leaves its turns as they were (48 to 50 degrees a second); a hand does 0.25 and 9. For L-CAM: a longer and larger softening there; or each chapter's own words at the seconds below.
3. **THE TURN MADE IN ONE PICTURE IS HALVED BY THE SHARED PEOPLE: 143 to 70** (e4c5 36 to 13, e4c4 23 to 9, ch5 17 to 3, e3c3 15 to 4). Half of what is left are e2c5's two sweepers, who turn round at each end of their path behind the lens.
4. **THROWN, 1,331: the corner of a path, one take giving way to another, a take's own seam.** The shared people take those past twice the limit from 947 to 795. In e4c5, where they were asked for its seven people by name, 183 to 121, those past five times the limit 72 to 45, the middle one from 3.6 times the limit to 2.2.
   - **BUT THEY PUT A NEW FAULT INTO WALKS THE CHAPTERS HAD LOOPING CLEAN, ONCE A LOOP (PLAN-A's first).** Head and hips jump 2 to 3 cm, or a foot 17, every 1.00, 1.03 or 0.83 s, a loop's own length: e4c2's and e4c1's two in the mall (`wifewalk`, `fatherwalk`: none before, 78 and 67 after; opening from 19.9 and 25.4 s), e3c3's `botak` (17 to 99; opening from 28.9 s), e2c3's soldiers (opening 28.4 to 32.6 s), e4c5's Mr Koh (`devotee` from 2.4 s).
     Also worse: ch3's standing man (0 to 22, 70 cm at 0.4 s of ending B), e4c4's Amma as she rises (ending A 9.2 and 51.9 s).
   - **A CORNER WALKED AT FULL SPEED is now turned well and still cut in one picture**: Ton at 24.5 s of e4c5's opening goes from one straight line to the next between two pictures. A trial in a copy of `src/people` (a change of the ground's speed of more than 0.45 m/s in one picture is rounded as a setting off is, and what they are behind by is walked in again: two lines in `softly`) took that corner from 87 mm to 23.
5. **A TAKE THAT CARRIES ITS BODY OFF ITS MARK, AND THE NEXT THAT BEGINS ON IT.** ch3's tang-ki jumps 84 cm in one picture as `magic` gives way to `idle3`, a metre and a half before the lens (ending B, 8.9 and 12.4 s); the same smaller in ch5 and e2c2. No easing hides that much: the next take is begun where the last one left him.
6. **IN THINGS, 131, and 86 of them in e4c4**: everybody stands about Amma's wheelchair (x -0.2, z 3.8), the altar's table (x -0.9, z 4.0) and the sofa (x 0.7, z 3.5) nearer than their bodies allow. Read against what is DRAWN there, not against the boxes that keep the player's feet away.

## Which chapters wear a walk that holds its first picture twice

(E5C4-MOVE's find: 54 takes on 37 bodies; the walk stands still for a picture once a loop. The takes each chapter loads; a run only loaded is never played in most.)

- **e4c5**: the walks of three of the nine Prai (`p5praicome`, `p5praiheavy`, `p5praihide`). **e4c4**: none. **e4c3**: `monkshop`'s run only.
- **e4c2**: the walks of the man at the counter (`staffman`) and of the two in the mall (`wifewalk`, `fatherwalk`). **e4c1**: the same three, the taxi uncle's `Walk_to_Sit` (`owner`), the first master's run.
- **e3c5**: `owner`'s `Walk_to_Sit`. **e3c4**: the walks of `admintee`, `botak`, `staffman`; `owner`'s `Walk_to_Sit`. **e3c3**: `botak`, `staffman`; `owner`'s `Walk_to_Sit`. **e3c2**: none. **e3c1**: runs only (`ajarn`, `customer`, `monk`).
- **e2c5, e2c2**: `admintee`, `encik2` (and `botak` in e2c5, `fbosling` in e2c2). **e2c4, e2c3**: `fbosling`. **e2c1**: all four.
- **ch5, ch4, ch3, ch2**: none. **ch1**: the boy's two (`young`: Walking and Female_Walk_Pick_Put_In_Pocket).
- (Episode 5: e5c4 thirteen bodies, e5c3 three, e5c2 Darren, e5c1 Grace and Marcus.)

## Chapter by chapter

(The takes are what is most on the body as it is drawn. A thing is told by its place in the chapter's own metres.)

{chapters}

'''
P=open(sys.argv[4],encoding='utf-8').read() if len(sys.argv)>4 and sys.argv[4]!='-' else ''
if P: HEAD=HEAD.replace('## Chapter by chapter\n','## Chapter by chapter\n\nTHE CHECK WAS PROVED ON EACH OF THEM: fifteen faults put into its films on purpose (tools/filmcheck/plant.mjs), and '+P.strip()+'\n',1)
assert OLD.startswith('# The motion check laid on episode 5'); open(D+'tree/docs/V35.0-MOTION-FIRST.md','w',encoding='utf-8').write(HEAD+'# '+OLD[2:]); print('page',len(HEAD),'+',len(OLD))
