# DIR3 · STATE, 28 Dec 2026, 17:14 UTC (the newest first; older states below the line)
THE OPENING IS WHOLE AND HANDED OVER: OUT/opening-final.diff over 224e241f (build 277), OUT/COMMIT-opening.txt, clips OUT/opening-phone.mp4 and -desk.mp4 (cut o13), pairs OUT/judge-opening. Judge: eleven of twelve; the one lost (304, 26.2 s) made anew since. How it is made again: w/edit275.py, w/edit2.py lay mends on w/g/fin.index; w/onto.py <new tip> <name> joins on a newer tip; w/makefin.sh <tip> <name> makes the diff; w/askl.sh the checks; the card: /root/dir3/onfilm.sh <link> <tag>.
A PHONE'S PICTURE GOES FROM 0.11 TO 0.89 OF THE PAGE (not 0.77: I had cut my sheets there).
NEXT: THE DOOR from inside 508, to the new talk (masters/v31.0/script/talk2.json; voices finished in ag/voice/OUT, lengths: ds53d2 3.27, zv53d3 1.41, ds53d3 2.64, zv53d4 1.49; lift: ds53l2 4.00, zv53l3 2.77, ds53l3 5.07, zv53l4 1.80, ds53l4 2.22, zv53l5 3.21, ds53l5 3.34, zv53l6 2.12). Working copy: ag/dir3/door (light copy of the tip with the opening in it).
THEN: the lift, A, B, C, D; the opening's second cut (the hall scene with Pim, Auntie Lily, Desmond).
----
# DIR3 · STATE
LANE: $S/ag/dir3 (S=/tmp/claude-0/s/917798009212/scratchpad) · tree: tree/ (e2224c66, build 262's record, LENS' engine laid; built: dist) · on the card: /root/dir3: one browser, two standing pages (./up.sh /root/dir3/dist-him; lab.log), ./run.sh <list.json> <out>; list entry { name, film, t, eye, at, fov: [phone, desk], pre: 'js with W', zav: 'js with Z' }, { reload: true } before the opening; at home w/get.sh <link> <folder>
DONE 09:55: read; 30 places photographed; docs/V35.0-E5C3.md section 7 (grammar, seven pages); TO-HIM.md, TO-HEADS.md, FOUND.md; told to main.
NOW: masters/v31.0/parts/z_shots.js, the opening first; staging it needs in c_yfilm.js (picOpen).
NEXT: assemble, plan.mjs, board on the card, every picture looked at; OUT/silent-opening; then door, lift, A, B, C, D.

NOW (10:10 UTC): z_shots.js stands with the OPENING's ten shots (`SHOTS53`, `LIGHT53`); joined in z_tail.js (`intro.shots`) and c_yfilm.js (stubFilm: a shot's own `light`, `shotF`/`ownF`; picOpen: 304's door, w508's light). TRIAL BUILD WITH ZAVIER on the card: /root/dir3/enc (HIM's tree hard linked, my parts over it: `/root/dir3/in.sh <link> fresh`), `/root/dir3/board.sh <out> opening` = LENS' storyboard; sheets at home in w/b1/opening (looked at whole: list of faults in w/B1.md).
SENDING: w/pack.sh makes w/x.tgz (mix = my tree's parts + HIM's two lines of main.js + w/test/mix.py, his places in the opening until HIM lays them himself); w/send.sh <file> uses one of the addresses in w/up (5 left).
NEXT: the faults of b1 mended (z_shots.js), board b2, then MAIN gets the sheets.
NOW (10:25 UTC): my tree made anew at build 265 (LENS' engine is in it); try/ = the same with HIM's him-2wip.diff laid for this chapter (his places of all seven films from my page), `lay.sh` puts my parts over it and writes w/try.diff. THE CARD'S DOOR HAS A QUEUE OF 30: storyboards go to GitHub's machines: `python3 -I tools/farm/farm.py ask "<name>" "bash tools/films/board.sh e5c3 <film> one=phone" ... --patch w/try.diff --by DIR3 --on github --mins 25` (from /home/user/Encounters); then `farm.py files <ask>`. First ask: 28101908-DIR3 (opening, door, lift; phone and desktop; log w/farm1.log). On the card my lab waits at the door too (/root/dir3/lab.log), and board b2.
LISTS WRITTEN in tree/masters/v31.0/parts/z_shots.js: open, door, lift. NEXT: endA to endD (docs 7.5 to 7.8), the staging they need in c_yfilm.js.

## 10:50 UTC 28 Dec · NOW: THE OPENING SHOT AGAIN by MAIN's five decisions (IN/reader-phone.txt)
Seen in b3 (phones), to mend after the opening:
- B: 3 he is cut at the right at its start; 5 the wall turns from orange to grey as the door opens (light); 7 Zavier cut at the right edge; 8 a dark thing in the top left corner; 10 the four people hide behind the plant (HOTEL: right plant x 1.75 to 2.95) ; 11 his shoulder covers half of Lily; 12 his face dark.
- C: 2 begins with the back of his hair filling the picture (in the car): begin on the number over the doors, follow when they open; 3 the wall turns orange at 22.6 (light); 6 his head cut at the left by the end.
- D: 13 both men cut by the phone's edges: over Desmond's shoulder on the pale face; 16 the window's light does not go out (83.4).
- good as they are: B 13, C 3, C 5, C 7, D 2, D 3, D 4, D 8, D 14, D 15.
NEXT: z_shots.js `open` (eleven pictures), c_yfilm.js picOpen, HIM's marks in try/, ./lay.sh, dist on card 2, look, silent.py, message to MAIN.

## 11:20 UTC · NOW: the opening is shot again by MAIN's five decisions and stands (w/r1/open-*.jpg); door and lift stand (w/r1/door-*, lift-*); the four endings mended once more (w/ends4.py), their pictures being taken (card 2, /root/dir3/r2)
- One round = `./round.sh` (home: lay, assemble, check, build on card 2) → on card 2: wait for a new enc/dist/assets/e5c3.*.js, lists in w/<film>.json from T2.json, `./all.sh <out> <films>` → home: `./pics.sh <link> <name>` lays w/<name>/<film>-phone-N.jpg and -desk-N.jpg (every picture without its bars). About 5 minutes for all seven films on both screens.
- Everything of mine names its folder in full since the slip of 11:05 (told to MAIN).
- HIM's marks as I want them: try/masters/v31.0/parts/c_zzahim.js, rows `open`, A, B (to be written into TO-HIM.md at the end).
NEXT: look at r2; the silent folders by board.sh (no captions): `./boards.sh opening door lift A B C D`; hand over; then the motion check, saidtest, keep.mjs, my diff.

## 11:55 UTC · NOW: all seven films shot in HOTEL's NEW PLACE (his b_world*.js under my lists): w/h1 (seen whole), w/h2 (after w/ends6.py), being taken on card 2
- One round, new way (6 minutes, no build): `./layh.sh` (my parts + HIM's + HOTEL's newest b_* assembled apart into w/hot/e5c3.js.gz; try/ put back clean) → `w/send.sh w/hot/e5c3.js.gz` → on card 2 `(setsid nohup /root/dir3/uph.sh <link> <out> <films> > <out>.x 2>&1 &)` (copies HOTEL's newest dist-lab, lays my chapter in it, both pages, 209 pictures, sends home; `again.sh <out> <films>` = the same without a new chapter) → `./pics.sh <link> <name>`.
- Addresses: media_upload for ten, then `python3 -I w/addr.py d3a` takes them out of my own record (10 left at 11:50).
- Told: TO-HOTEL.md (seven points), TO-HIM.md (seven points: his marks for A, B, the door).
NEXT: look at h2; silent2.py for all seven; message to MAIN; then motion check, saidtest, keep.mjs, diff.

## 12:20 UTC (after the memory was cut)
- NOW: h4 (all seven films, HOTEL's new place) is home in w/h4 (sheets <film>-phone-N.jpg, -desk-N.jpg). The motion check of the lists ran at home (w/mc-desk.log, mc-phone.log): real faults to mend: (1) lift 5.10 and 13.53: Desmond changes place 0.07 s AFTER my cut (list at ds53l1-0.2 and down-0.05; his switch at FACE = ds53l1-0.13 and at T.down): the list's times go to his; (2) endA 17.47: Desmond turns in one picture at T.ds53A1, my cut is before it; (3) endB 59.53: the two walkers stop dead before the black; 51.7 their feet; (4) the hand starts again at the OLD eyes' cut under a picture of mine (lift 14.87, endB 35.53, endD 48.27): the engine's fault (src/films/over.mjs: a cut of the film's own eyes under a picture from outside is no cut): OUT/lens-cut.diff for LENS; (5) open 15.9/19.5 Pim's own take has a hitch at 5.93 and 9.5 s.
- MAIN'S FOUR LAWS (12:05, from six silent readers of e5c4): whoever is new to the eye is met in his first shot (here the PLACE meets him: a door opened, a lamp on him, his bow answered); one who goes is seen to arrive; at the moment a man decides his face is the picture, sharp, lit, eyes open; no portrait that only shows who is speaking; no black inside a film; who talks keeps his side; a hand whole or not at all; one who stands shifts his weight; an upright picture is tall, not a wide one cut.
- NEXT: look at h4 by those laws, mend the lists, h5, silent2.py for all seven, message to MAIN.

## 12:41 UTC
- NOW: the second machine is given up (all mine on the FIRST: session in ag/CARD.md; lane /root/dir3; `uph1.sh <link> <out> <films>`; 12 addresses of my own there). h7 = all seven films after MAIN's four laws: the little house's own look at him (5.91), her at her counter's end in the hall's door (desktop), C begins on HIS face as he decides, the hall at one from behind him, black taken out of C and D (a man's lids only), no cut on a tenth of a second (list, marks and switches are one), B's door opened without the leaf going through him, D's lift doors open on his face, the walkers go round the parked car.
- CHECKS on GitHub only (farm.py --on github, w/farm.diff on --commit 6810bff9: without tools/net it is under 2 MB). Asked: 28123818-DIR3 (motion, chapter data).
- MINE OUTSIDE THE CHAPTER: src/films/over.mjs (OUT/lens-cut.diff: a cut of the film's own eyes under a picture of the list is no cut), tools/filmcheck/page.js (the lens first, then the people: HIM has the same in him-3).
- NEXT: look at h7 whole, silent2.py for the seven, message to MAIN with my three worst.

## 13:12 UTC
- THE ROUND NOW IS A WHOLE BUILD: home `./pack.sh` (my tree/ + w/himeng = HIM's newest of 12:49 + HOTEL's tree) -> `w/send.sh w/px.tgz` -> card `/root/dir3/go3.sh <link> <out> open door lift endA ...` (lays over /root/enc, builds in 25 s, opens, photographs, sends home); only the chapter changed: home `w/chonly.sh` -> `w/send.sh w/ch.js.gz` -> card `shotch.sh <link> <out> <films>` (no words on the page). Home again: `./pics.sh "<link>" <name>`, `w/silent2.py <name> <film> <Name>`.
- HANDED TO READERS (MAIN sends two to each): OUT/silent-opening, -door, -A, -B. Lift, C, D: round h9 (13:11).
- p55zavn does not open in e5c3 (TO-HIM 13:01): p55zavh stands in for it.
- GitHub's motion check: `w/farm3.sh` makes w/farm.diff, then farm.py ask ... (words of 28125329-DIR3: 17 new, all HIM's but B 40.80, mended).
- NEXT: h9 home, three folders, message; the readers' answers -> mends; the diff over the newest tip (e5c3's page is in the tip already: docs/V35.0-E5C3.md; over.mjs, shots.mjs and page.js were changed there too); keep.mjs; saidtest, saidface.

## 13:40 UTC
- THIRTEEN READERS ARE IN: IN/decisions-1.md, IN/decisions-2.md (MAIN's decisions, film by film), their words beside. ORDER NOW: door, C, D, the opening, B, the lift, A; each folder handed over as it is ready (two fresh readers each).
- NEW PART: masters/v31.0/parts/c_zzbthrow.js (made by w/mkthrow.py: the three throws' bodies from library takes as numbers, laid over HIM's at a picture; MOVE makes better ones later). Lists of door, C, D: w/n1b.py laid them (z_shots.js); staging: w/n1.py (c_yfilm.js: desDoor, besideF, lit5, the door that closes by itself, NUM1-5, GOLD, SILL lights). HIS MARKS: w/himeng/parts/c_zzahim.js itself (mine now; told to HIM at the end).
- ROUND n1 on the card (door endC endD), asked 13:36.
- STILL TO WRITE: the opening, B, the lift, A by decisions-1/-2; THE KEY 214 on the counter; two feet under 304's door; HER picture anew (lens at the counter's door end); LENS has `into: 'eyes'` (ag/lens/tree/src/films: his cheek passed, no cut) for C at 508's door.
- TO-HOTEL.md 13:40: number on the wall, numbers on her board, r508Sit, w508Hem, cups, van, a lamp.

## 13:50 UTC
- ALL SEVEN FILMS REWRITTEN by decisions-1/-2: w/n1.py, n1b.py (door, C, D), w/n2.py (c_yfilm.js: noSight, keyLaid, plate214, footLight, sparksF, the talk on the telephone, the opening's clocks), w/n3.py (lists of open, lift, A, B; HER from the counter's door end; KEY; FRONT; his marks). Backups w/*.14h05.bak, w/*.14h10.bak.
- c_zzbthrow.js is MADE by w/mkthrow.py (edit that, never the part).
- ROUND n2 on the card since 13:47 (all seven).
- NEXT: look at n2 whole; faults; silent folders in the order door, C, D, opening, B, lift, A; message to MAIN for each; then motion check on GitHub, docs 7, diff.

## 14:05 UTC
- n2 (all seven) looked at whole, phone and desktop; its faults mended by w/n4.py (lists, c_yfilm, y_endings' two flashes shortened to two frames, his marks and looks, the door's throw folds straight off the wall). Backups w/*.15h.bak.
- w/himeng/src/people and faces are HIM's of 13:34 now (t5); the frozen ones in w/himeng/src.1249.
- ROUND n3 on the card since 14:03 (seconds chosen where something changed).
- NEXT: look; hand the door, C, D as silent folders (they need the whole list of seconds again: n2's lists); then opening, B, lift, A.

## 14:20 UTC
- n3 looked at; w/n5.py lays its mends (the key's place, the lift's phone pictures, the dark light in five steps, DEAD lower on a desktop, his marks). pack.sh now also lays LEVELMEND in LENS' over.mjs: he is told once more when the picture's own lens is laid (his level was chosen by the film's own eyes: two faces through one another, opening 5.91 to 6.7 on a phone). TO TELL: LENS and HIM.
- ROUND n5 on the card since 14:19: ALL pictures of ALL films (whole lists): these are the silent folders.
- NEXT: look at n5; silent folders (w/silent2.py n5 <film> <Name>); message to MAIN folder by folder: door, C, D, opening, B, lift, A; GitHub: motion check, saidtest; docs 7; the diff.


## 14:50 UTC (by the clock)
- LEVELMEND IS OUT AGAIN (it showed him in pictures that leave him out; what it was laid for was the lab's, not the lens': TO-HIM.md 3). TELL LENS NOTHING.
- try/ HAS NO GIT ANY MORE (its folder in the main repository was cleared by somebody): lay.sh and farm3.sh use none of it now (farm3.sh cuts w/farm.diff with an index of my own, w/g).
- n6 = every picture of every film (14:34), all sheets looked at; n9 = the last mends (his walk to the door in B straight, five framings, the throws off the wall).
- NEXT, the exact commands: `$D/pics.sh "<link of n9.home.log>" n9`; `cp $D/w/n9/pairs/* $D/w/n6/pairs/` for the seconds n6 has; `/home/user/mpenv/bin/python $D/w/silent2.py n6 door door` and the same for endC C, endD D, open opening, endB B, lift lift, endA A; the message to MAIN; then the diff over the newest tip (w/cutdiff.sh with $D/tree3).

## 15:16 UTC · THE OPENING ALONE (MAIN's order of 15:01, R297): WHERE IT STANDS
- OUT/opening.diff (428 KB) over the commit in w/open.base (16b49cf3; the project's own files as in build 270): only the opening's list is switched on (`ON53` in z_shots.js, HIM's films ['open']); the other six films and src/faces are not touched. Assembles, chaptertest: errors none. Made by w/openonly.py, w/openonly2.py, w/openfin.sh (tree2/) and w/opendiff.sh; asks: w/openask.sh -> w/open-ask2.log.
- ON THE CARD (first machine): /root/dir3/onfilm.sh <link> <tag> builds it over the clean live tree and films it whole with its sound: /root/dir3/film/o1 (15:14) and o2 (his eyes go down before his head): opening-phone.mp4, opening-desk.mp4, st/<screen>-<second>-{old,new}.jpg (16 seconds, live beside new), st/sheet-*.jpg. The live opening: film/old. NO UPLOAD ADDRESS IS LEFT on the card: media_upload, then curl PUT from there.
- NOT DONE of decisions-3 (the five changes): 1 (three alike become one), 2 (the whole front with ONE lit window, he small under it), 3 (he and she look the same way), 4 (the lens off his line; his eyes go down first IS laid), and the pairs with X and Y. NOT LOOKED AT: the pictures of the opening-only build (his face there is moved by the LIVE src/faces, not by HIM's newer ones).
- THEN: the door from inside 508 (IN/decisions-3.md). w/z_shots, c_yfilm, c_zzahim in tree/ and w/himeng/ hold all seven films as they are in OUT/silent-*.

## 15:50 UTC · THE OPENING'S FINAL CUT (decisions-3.md's four changes are laid)
15 pictures (w/cut2.py wrote them): his face from among the garlands, a step aside of him; the shrine once; the side, nearer, with the smoke; THE WHOLE FRONT with one lit window, he small under it, it goes out; his face as it does; past HER shoulder he comes in; her face, a nod, her eyes go to the board; 508's hook, the only empty one of the fifth row; his face in the car; the row of floors: 2, 3, and by itself 5 lights up; then as before. Underneath: one thing told by the pictures alone: somebody is on the fifth floor (window, hook, lift's lamp, the feet at his door).
Made by: w/openall.sh (tree2/ from tree/ + w/himeng) -> OUT/opening.diff, then w/withhim.sh (HIM's openwith.py) -> **OUT/opening-final.diff** (the one to land) and w/fin.tgz for the card. Checks: w/finask.sh <log>. Film: on the card /root/dir3/onfilm.sh <link of fin.tgz> <tag> (glb/ holds his near body).
NOW: film o4, checks fin-ask1. NEXT: look at every second, her snap at 15.9 and 19.5, pairs, clips, COMMIT.
