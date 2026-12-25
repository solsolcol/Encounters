# PLAN-C · HANDOVER (25 Dec 2026, 08:15 UTC; written because Chad's week of usage was at 93 %: R260)

You know nothing of this lane: read this whole, then CLAUDE.md, docs/WORKFLOW.md, docs/V35.0-ALL-CHAPTERS-PLAN.md (section 7 the lanes), docs/V35.0-CAMERA.md. STATE.md beside this file is the diary, oldest first.

## 1. What the lane is for
Chad's R238 to R244: every older chapter lifted to the finale's level, NOTHING REMOVED, each change judged blind before and after. PLAN-C has episode 2 (e2c1 to e2c5), episode 1 (ch1 to ch5) and e3c1, e3c2: their faults, their camera (seam `filmLife`, commit 9c37f597), and now THE WORDS UNDER WHAT IS SAID in every chapter that shows none.
Only MAIN merges, commits, builds and deploys. You hand over one clean diff over the newest tip.

## 2. The rules that cost something to learn
- Never `git add` or `git commit` in /home/user/Encounters (I did once: 439c1c7d). Work in a private copy: `git archive | tar`, its own git, no remote, every git command as `git -C <that copy>`, every script begins `cd <there> || exit 1`.
- `df -m /` before anything over 100 MB; nothing big under 1,000 MB free. A site to try on is hard links (`cp -al`) of a kept build.
- The scripts here carry this machine's paths. In a new folder: `grep -rl 7a676c15 . | xargs sed -i "s#/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c#$PWD#g"`.
- Older chapters are GENERATED: edit masters/<..>/parts, then `python3 -I tools/assemble.py --touched` (or `--chapter <key>`).

## 3. FINISHED AND IN THE GAME (nothing to do)
Thirteen chapters' mends (builds 238 to 243), e2c5's walkers, the voices one at a time in e2c1 and e3c1 (245), e3c2's floor (22befc51, judge 4 of 4).

## 4. FINISHED, ON THE SHELF: THE CAMERA OF THE TEN (patches/cam10.diff, sha1 68a721827972, 40 files)
- What a player sees: in the films of e2c5, e2c4, e2c3, e2c2, e2c1, ch5 to ch1 the lens is held by a person (breath, a walk's step, eased moves), goes slowly nearer where the drama is (ch3 A to the medium 72 to 50 degrees, ch3 C to his hands and then the auntie, ch3's opening to the one chair, ch2 B Ma, ch4 C and D, e2c2 A B D, e2c3 C, e2c1 C), and lets the background go soft at ch2's door and gap, ch3's chair, ch4's threshold.
- Judge (blind, moving pairs): TEN OF TEN that differ for the new; two ties (ch5 ending B, e2c4 ending D) are at 0 in this cut: those films stay as they are.
- Checks of this very cut: motion check phone and desktop in all ten chapters PASSED, no new fault (ask 25073239-PLANCCHK); inventory: nothing of theirs is gone; the net for all ten with its rows (tools/net/allow/<key>-cam.json).
- WAITS for the finale's close (a new look), goes in with L-CAM's, chapter by chapter. Made again over a newer tip: `bash cam/lay.q.sh new` (life.py, life2.py lay it by unique strings).
- Commit words: `Chapters: e2c5 e2c4 e2c3 e2c2 e2c1 ch5 ch4 ch3 ch2 ch1 (their camera held by a person, nearer where the drama is)` and `Films: all of the ten`.
- One wish left for it: ch3's opening after 37.4 s, a slow push on her out in the car park (`api.lens(37.4, 45.6, api.CAM_FOV, 36, smoothK)`): she is centred but tiny on a phone. Needs a judge.

## 5. FINISHED BUT NOT JUDGED: THE SMALL MENDS (patches/seen.diff, sha1 9a9136f68788, 11 files; lay.py: seen/lay.py)
What a judge saw in both versions. Motion check here, phone frame not run, desktop: 0 new in ch5, ch3, e2c1, e2c3.
1. ch5 ENDING B (scFear): at 19.5 s "everything releases at once and the second half lands in a bright, still, unchanged room" never happened, picture or sound, from v5.0 to today: a `step` let go of the fog, the dark, the clock's silence and the shake for ONE frame (the window flashed dark green), and the older tracks, which a film lays again on every frame, wrote themselves back. Now a half-second TRACK. And the head's shake (7 to 19.5 s, his v5.30 ask "shake more") is as strong and as quick but uneven: it tipped like a clock every 0.74 s.
2. ch3 ENDING C: the auntie was thrown 35 degrees round for one frame at 23.3 s by the same slip: a track, 0.2 rad.
3. e2c1 ENDING C at 7.2 s: the sleeper stirs into his groan over 0.9 s (`sleepTake(.., ease)`); it was a hard cut of takes with the lens on him.
4. e2c3 ENDING C: the friend turns to the one who whispers (head first, then body), looks down at the leg at "my leg", faces the front again at "I face mine" (`stage.buddyLook`, put back by restore and reset).
LEFT TO DO: (a) `python3 -I tools/farm/farm.py check --patch patches/seen.diff --by PLAN-C`; (b) moving pairs for a judge: `bash seen/ask.sh` (ch3 endC 20 to 28, ch5 endB 16 to 26, e2c1 endC 5 to 13, e2c3 endC 1.5 to 18.5, before and after, on the first rented machine; needs cam/mv/filmpart.mjs), then cam/mv/two.py lays pairs; (c) look at 3 and 4 full size (his arms at the middle of the stir; the friend's feet in the turn). Then to MAIN: `Chapters: ch5 ch3 e2c1 e2c3`, `Films: ch5 endB, ch3 endC, e2c1 endC, e2c3 endC`.
Left as they are, with the reason: e2c4 D (he runs off alone: Chad, v13.2); ch3 A (the film's own text: the distance keeps him from seeing the medium's eyes); ch3's opening (she IS in the middle once the pan has ended). The sergeant of e2c5 and e2c2 is PLAN-A's.

## 6. A NEW READING FOR THE MOTION CHECK (patches/flash.diff, sha1 25f7564652af, 1 files; seen/flash.py)
`flash` in tools/filmcheck/page.js: a light, the fog, something shown, a paint or a place that is another for ONE frame and the same as before after it. Proved on ch5 as it was (three found) and mended (none). Run over all 25 chapters (seen/flread.py reads the farm's words): real slips only the two of section 5. Others it names are flickers by design (ch4 C's lamp, e3c4 B's lamp, e4c1's lightning, e4c5's candle, e5c3's lift light). Leads for their owners, one frame each: e5c4 ending D 17.63 s the tree's smoke on Ryan blinks off; the finale's `mirror` 26.20 s the two street drawings swap for one frame.
LEFT: a plant for it in tools/filmcheck/plant.js, allow rows for the flickers above, a line in its README; ask L-TOOLS, it is their file.

## 7. IN HAND, UNFINISHED: THE WORDS UNDER WHAT IS SAID (patches/words-UNFINISHED.diff, sha1 49c7f37b48c8, 75 files)
### 7.1 Chad, R258, word for word
"When you add the words on screen in older chapters, you have to be careful that it does not clash with any other ui or hud elements or buttons on both desktop and mobile and all kinds of scenarios, or does not overwrite or draw on top of some episodes that do already have words on screen in selective moments, such as during chanting moments etc."
### 7.2 What MAIN decided (07:52)
"(1) IN FILMS every line's words in all twenty-two chapters that lack them, the finale's own box, size and way (words, and who says them in italics under): one parcel, the twelve and the ten together, each chapter one word (`captions: 'films'` or what you name it), what a chapter shows itself stands and is not doubled (chants, the fight's lines, the Thai master's). (2) IN PLAY nothing changes for whoever hears it: the words of a line come up only while the game is muted or its sound never landed, and this in all twenty-five, the finale too: nobody loses a line, and his screens stay as he knows them with the sound on. The HUD's own law stands (docs/HUD-LAYOUT-PLAN.md section 11): the caption is a row of the registry already, so placed by it; prove the muted states with the HUD's net on his four pages. A judge's pairs for the look of six films on a phone, one of them the brightest place you can find (are the words read over it?)."
### 7.3 MAIN's conditions, word for word: nothing of it goes in before both halves are proved
"(1) A CHAPTER'S OWN WORDS ALWAYS WIN, WHOLE. In the code kit.captions( stands in e3c1, e3c3, e3c4, e3c5, e4c1 to e4c5 and e5c1 to e5c5: list every call (chants, the fight's lines, the Thai master's, a crowd's) with its film or phase and its seconds. From half a second before a chapter's own words come until half a second after they are gone, the new ones say nothing: not beside, not above, not queued behind (a line spoken over a chant stays unwritten, as it is today). One rule in the engine, by what is really on the page, never a list of moments; and the list is what proves it: every one of those moments entered with sound on, muted and with the sound never landed, the box's words read each tenth of a second: exactly today's words there, in all fifteen chapters. The same for words that are drawn elsewhere on the screen: the fight's callouts, kit.pop, banners, the tag mode's caption, a phone's messages, the title card, `kit.picture`, the objective, hints, briefings, cards, the decision's window: a new line never comes while one of these holds the same place.
(2) IT CLASHES WITH NOTHING: it is a row of src/hudlayout.json (the caption's own), placed by hudFit by measure, never by a pair rule. The states with a line showing go into the HUD's net (tools/hud/states.mjs) the day they are written: in a film with the Skip button; in play with everything up (stat bars, objective with its waypoint, party tiles, the vision's button, the torch, the bag, the thumbs' hint, volume and key labels on a desktop, a quick moment's ring, every minigame kind's panel, a timer, the last chance's heartbeat); one line, two lines, the longest line of each chapter with its speaker's name; on his 384 x 650, 390 x 844, 740 x 340, 667 x 375, a tablet both ways, 1280 x 720, 1920 x 1080 and a narrow desktop window; text enlarged by the browser as well. Against a baseline of the build before: nothing new covered, nothing moved that was there, nothing under 11 px, one unexplained difference refuses it. Plant two faults on purpose and see them caught.
(3) Then I read every state's picture on a phone and a desktop at full size myself, so leave them as a folder, one picture a state, plainly named."
### 7.4 The facts (read in the code)
Only e5c4 and e5c5 show every line in their films (capAt); e4c5 its fight's lines; e4c1 its Thai master's; the rest their chants only. Own calls: e3c1 chantCaps (play); e3c3 chantTick (play); e3c4 films_merit (film); e3c5 endMetta; e4c1 subtitle and subbedSfx (play and endings); e4c2 the clearing film (lc2om); e4c3 homage (play) and the far homage (film); e4c4 readLetters, chantSing (play); e4c5 fsSay, showLine, walkEye, the Naga film's card; e5c1 showLine, RATANA (play), tipPress, the barrier film (ph51jina); e5c2 showLine; e5c3 showLine, a film's chant; e5c4 and e5c5 showLine, capAt, the glimpses, the bridge.
### 7.5 What is written (NEVER BUILT OR RUN YET: only put together and read by node --check)
- tools/said.mjs: every chapter's words out of src/voicelines.js (no word written twice): `--packs` for the build, `--cuts` measures where a long line is broken on its own take's pauses (src/saidcuts.json, 225 lines), `--list <ch>` to read one. A row marked `nocap` becomes a bare 1: "the chapter shows this itself".
- build.py: assets/wordpack_<chapter>.json, hosted only, fetched with the chapter's sounds (nothing at boot; 161 KB for all 25 together).
- src/main.js, after kitCaptionsSet: SAID, saidLoad, saidNextOwn, saidShow, kitSaid, saidQuiet, saidBusy; hooks in captionsFrame, packLoad, stopCineVoices, sting (films, `captions: 'films'`), say() and the opening line (episode 1, muted), kit.said.
- 23 chapters have `captions: 'films'`; the 20 with a line queue call `kit.said(name)` as a line begins.
- Who speaks: said.mjs NAMED ("Zavier" in episodes 1 to 3, "Master Zavier" from episode 4 as those chapters already have it).
### 7.6 Left, in this order
1. `bash words/make.sh new` (lay.py by unique strings over the newest tip; cuts words/words.diff). Read the diff whole.
2. (Seen on 25 Dec: `cine.stings`, `fired` and `cine.t` are the engine's own names, as saidNextOwn uses them.)
3. Mark `nocap: true` in src/voicelines.js on every take in 7.4 whose words its chapter shows itself (the chants, fm1*, ph51jina, lc2om ...), so a line before it is gone half a second early. (Whether the sheet's export minds a new `nocap`: run the text harness.)
4. The seam's row in docs/SEAMS.md (the 120th) and its proof in fixturetest.mjs: absent = to the bit as today; a film's cue shows its words; heard in play nothing, muted the words; own words win.
5. A build on the farm, then tools/hud/saidtest.mjs (to be written): enters each moment of 7.4 with sound on, muted, never landed, reads #caption every 0.1 s, holds it against the build before; SAID.log says why a line was not shown.
6. The states of 7.3 (2) into tools/hud/states.mjs (it has caps, capsLong, film already), the sweep against a baseline, two planted faults, the folder of pictures.
7. Six films' pairs on a phone for a judge, one in the white car park of ch3 or e2c5's afternoon.

## 8. Tried, not worth it again
`soft: 1` over cuts and in e2c3's truck (it spreads jolts: windows instead); depth of field in e2c4's opening (its flare smoke moves under the guard's fixed dice); a blow of the lens at e2c2's shout; upload addresses in ones (tools/gpu/slots.py uses the first as its carrier: ask two or more).

## 9. Files that are no text
cam/mv/planc-mv/*.mp4 (the judge's pieces), judge pictures, e3c2/judge: made again by cam/mv/ask*.sh and seen/ask.sh; no need of them. The private copies q/ are made by new.sh and lay.q.sh. final/site was hard links of the kept build 244.
