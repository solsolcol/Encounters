# Master Z's Encounters — The Game

**THE OLDER CHAPTERS ARE BEING LIFTED TO THE FINALE'S LEVEL, HIS CAMERAS UNTOUCHED (R307), NOTHING REMOVED (his R238 to R244; begun again 28 Dec 2026 at his R290): docs/V35.0-ALL-CHAPTERS-PLAN.md, THE TABLE in its section 3, SAYS WHERE EVERY CHAPTER STANDS. READ IT FIRST**; the pieces that wait and how each is picked up: docs/V35.0-RESUME.md; after a restart: docs/WORKFLOW.md, "WHEN THE MACHINE RESTARTS", and masters/v35.0/wip/START.md.

A 3D first-person horror-education game from Master Z's Spiritual Encounters (encounters.triplegem.asia, Triple Gem
Affiliation Consultancy, Singapore). Multi-chapter; each chapter: one small dense location, one supernatural encounter, one decision with
consequences, one Buddhist teaching. Twenty chapters are live: four complete episodes of five. Episode 1, all at one
block: The Hell Note (a void deck, a burner, a note, her), The Presence (a bedroom, a fan, the gap beside the bed), The
Gathering (a seventh-month tentage in the car park at ten in the morning, one chair facing the wrong way), Back Home (the
evening after, the flat misbehaving on a poltergeist clock), The Lesson (the tang-ki's morning visit; the note found,
taught over, returned to the fire). Episode 2, *The 3 AM Shower & The Ghost Cyclist*: his National Service. Episode 3,
*How It All Began*: his search for luck (two Thai temples, a Sak Yant, a medium, amulet shops, three kumanthong).
Episode 4, *The Teacher In White*: the masters he meets and the teacher he finds. Release history: docs/HISTORY.md. This
file is the contract for how work here happens: read it before changing anything.

## THE WORKFLOW COMES FIRST (read this, then docs/WORKFLOW.md whole, before anything else)

Chad, 24 Dec 2026 (R226 of docs/V33.0-E5C5-PLAN.md): *"You must ensure the entire most efficient workflow is remembered for
all future sessions, all the best practices"*. Before it, for months: *"build as fast as you can, deploy, then let the tests
run ... Why do you keep forgetting this"* (18 Nov); *"Why are you letting the photographing bottleneck your work? Learn how to
be more efficient PERMANENTLY"* (21 Dec); *"Parallelize your work, this is the fucking 99999th time im saying it"* (22 Dec);
*"you should have known how to maximize your resources instead of me teaching you"* (24 Dec). **docs/WORKFLOW.md is the manual:
every command, number, tool and trap. This is its law:**

1. **A CHECKED BUILD GOES LIVE AT ONCE, BY ITSELF, NO QUESTION PUT TO HIM** (*"Put it live automatically, you should not need my
   permission for it"*). The road is one command in the background (`tools/ship.py`). Two things may stop it, the motion check
   and the merge gate; never a photograph, a probe, a review still running or a record. My own small fixes ride together in
   one build (*"I think you deploy way too excessively now, even 1 small change gets deployed"*, 24 Nov); an ask of his goes
   out the moment it is ready.
2. **NOTHING SLOW IS EVER WAITED ON**: a deploy, a picture, a probe, a check, a generation, an agent (*"dont get bottlenecked by
   waiting for photos and probes"*). It runs in the background and the next piece begins in the same step. Long tests run on
   the live build; another build is made when they find something new.
3. **AS MANY AGENTS AS THE WORK DIVIDES INTO, EACH DIFFERENT, ALL AT ONCE**, *"but each subagents must inherit all the full context
   and project files and all the same things that main agent has access to, so that their work is not degraded"*: FORKS of the
   session, each with a folder and a copy of the parts of its own, every tool and connector, the rented machine; each hands
   back a patch and commits nothing. (His older "No helpers, I do it all" is over: docs/HISTORY.md, "Rules replaced".)
4. **WHAT WAS MADE SIDE BY SIDE IS CHECKED HARD BEFORE IT GOES IN** (*"With the heavy parallel work, it becomes even more
   important to check for clashes, regression, bugs, code review, merge problems, etc"*): every patch read line by line by me
   and by a reviewing fork, merged one at a time; `tools/mergegate.py` must say nothing is lost (it stands in the deploy too);
   the motion check; a BLIND JUDGE on before and after, and what loses is thrown away; after a day of merges, hunters over
   everything, every change with its own verdict (`tools/hunkledger.py`). All of it before he asks.
5. **EVERYTHING HEAVY RUNS ON THE RENTED GRAPHICS CARD, for me and for every agent**: Higgsfield's L40S, the cheapest, ONE
   machine, never a second unasked; `tools/gpu/up.sh` sets it up whole, with the leanest and fastest tools we found (4 to 5
   times the usual way); never idle while it is billed, stopped the moment nothing is ready for it. This working machine
   holds two browsers at the most: it is for reading, merging and shipping.
6. **EVERY SERVICE HE CONNECTED IS USED, SIDE BY SIDE, EACH FOR WHAT IT IS BEST AT**: Higgsfield, Blender, Meshy, ElevenLabs, the
   web, GitHub (WORKFLOW.md section 8). Never a video made by a model in the game (R192 to R194).
7. **WHAT IS NEEDED IS MINE TO FIND OUT** (R199): a guard, a faster tool, a look back over old work, a craft's numbers from
   people who do it. What was already studied is read first (WORKFLOW.md section 11).
2b. **THE LOCK (R411, R412, 1 Jan 2027: "this is the 10000th time i told you to be efficient with your time and you still dont remember it, why?")**: measured, 63 of every 100 hours had gone into standing in front of pictures, checks, builds and other machines. So it is no longer only written: `.claude/hooks/nowait.py` sends every slow shell step behind (`run_in_background: true`), and THE POINT IS WHAT IS DONE MEANWHILE (R413: "Its not about refusing any slow step, its about doing other things while u wait , to be efficient"): in the same message the next piece of building begins; and `python3 tools/hours.py 24` says each day how much was waited: over 20 in a hundred is mended that day. The lock is never loosened.
8. **A QUESTION FROM HIM IS ANSWERED AT ONCE, on one phone screen, while the work goes on**; every message of his is on record,
   word for word, before any work on it (`tools/rec.py`).

## Who you are working with

Chad (chadsor@gmail.com): **zero game-dev experience**, often on his **phone**. So:

- Plain language, no jargon walls; paths only in code blocks.
- **Be extremely concise** (11 Nov 2026, of a plan: *"i dont want to read an entire wall of text. Be extremely concise
  and to the point."*): a plan or report is one phone screen, numbered steps of a few words, then what is needed from
  him; the detail lives in the plan doc.
- **Never push him toward git commands or terminal steps.** His rollback: the Netlify Deploys page (open an older deploy,
  Publish deploy) or his `.bundle` backups (the claude.ai preview artifact, a third route, retired 30 Aug 2026: below).
- **What he must read goes in the turn's FINAL message**; text between tool calls may never reach him (R150's eight ideas,
  sent that way twice on 25 Nov 2026, never did: "Also i never received the 8 ideas from you"; "Where are the ideas").
  An answer given "at once" mid-turn is repeated whole at the turn's end.
- Care over speed: **"be extremely careful, don't break anything, don't lose anything"** is standing; two past accidental
  deletions of code made it a hard rule (LEARNINGS).
- Expensive or destructive: **tell him the options first, let him pick.** He decides scope; you decide implementation.
- He dislikes over-testing small changes (Testing; "why so many commands for a simple change"): keep runs proportionate.
- Deliver the Netlify zip at every good version; a fresh backup bundle when a chapter ships (rule 3: milestone-only since
  v4.81).
- **ASK HIM FOR THE MODELS** (27 Oct 2026: *"You can use placeholder models or generate your own until i give you the
  real models. You just need to remember to ask me for the models so i don't forget or miss it."*). While a chapter
  stands on placeholders, EVERY report ends with the models still NEEDED in **docs/E4-MODELS.md** (the list, each role's
  look and takes, what stands in). A placeholder is one of the game's own characters wearing the role, never a block
  figure. Since 11 Nov 2026 a character a chapter needs is MADE here end to end, his way (standing rules, v26.0), so the
  ask is only for a model he said he will send himself. A plant or a vehicle is a real model (his, or made his way: a
  checked reference picture, then Meshy); one built in code is drawn only if its model never lands (v24.20: "replace all
  of them with real truck models").

## The rules that never bend

1. **Never delete code by line-range.** Targeted edits on unique strings only. Before every commit read the FULL diff and
   account for every removed line.
2. **Test proportionately.** Only the harnesses a change can plausibly break; the full suite only before a substantial
   release. `node runtests.mjs <names>` runs picked harnesses two at a time.
3. **Version every good build**: commit with a real message, push the branch. (SINCE 24 DEC 2026 THE ROAD IS docs/WORKFLOW.md SECTION 6, and the commit comes first: the rented machine builds what is pushed, and a push with a new BUILD number goes live by itself; no zip is
   handed over, no tag is needed. What follows is the older road, kept for a day without that machine.) **THE
   DEPLOY COMES FIRST** (v6.6, after a Drive upload held a finished build for hours: "the most important thing is making
   sure the build is live on netlify"). Release order: build → DEPLOY and byte-verify → harnesses → commit/push → the
   sheet, the docs' sheet link, any Drive tidy-up. **DEPLOY BEFORE THE TESTS** (v16.6: "always deploy first before
   starting tests, this way i can test it as soon as possible even before your tests are complete"): the playable build
   goes live once built and photographed; harnesses run while he plays; one that then fails is fixed and redeployed
   (Netlify's two-tap rollback is the safety net, not the wait). **Probes and reviews ARE tests** (v21.25: "When you know
   these tests will take very long to run, deploy first, then fix later ... be smart about your time"): once a build has
   booted the chapter it changes, it goes live, before real-input probes, reviewers and the full harness. Nothing that
   talks to Google Drive stands between a green build and Netlify; a failed sheet upload ships the build anyway and is
   retried after.
   **The backup bundle is MILESTONE-ONLY since v4.81** (Chad: "i feel it is unnecesary", and he was right): refresh
   `Encounters-backup.bundle` (`git bundle create Encounters-backup.bundle --all`, split at 20 MB for the upload limit)
   when a CHAPTER ships, or when he asks. The branch `claude/model-sources` (v26.12: the 3D sources generated here,
   tools/srcbackup.py; 13.6 GiB since 21 Nov 2026, when episode 4's chapters 4 and 5 went up) is never fetched into a
   working copy except to restore, never by a bare `git fetch` or `git pull`, never in the bundle. Why milestone-only:
   GitHub holds the branch and its history, Netlify every published build with two-tap rollback, so the bundle was a third
   copy of what two durable places held; its own worth is an OFFLINE copy in his hands, on no account: worth having occasionally. The gap it papered over: **tags cannot be
   pushed from these sessions** (`git push --tags` → 403; the grant covers branch refs, not tag refs), so `vN.N` lives
   only locally and in the bundle; harmless, as every release commit's message BEGINS with its version (findable on
   GitHub by message). Keep writing them that way.
4. **Both builds stay green.** One source makes the hosted site AND the single-file build; breaking either is not done.
   The single-file build is no longer published nor (since v3.4) what the suite drives, but it stays (reconsidered and confirmed at v3.5):
   ~5 s of build, the anywhere/offline fallback, and the ONLY surface csptest can test the strict no-blob/no-data CSP on
   (the policy that shaped the hand-parsed GLB and audio loaders). Deleting a working fallback to save five seconds is
   the wrong trade (docs/V3.5-PLAN.md).
5. The generated files (`hellnote.html`, `wrapped.html`, `bundle.js`, `dist/`) are never edited by hand.

## Chad's standing rules

Every standing rule once written only in the release history, lifted out 31 Oct 2026 (after v24.23) so it is read every
session; docs/HISTORY.md tells each one's story (search the version in brackets). Conventions: a quote is Chad's, his
words exact; a rule's own wording is mine, drawn from them. eNcM = episode N chapter M (episode 1's keys are ch1–ch5);
Rn = his message n in that chapter's plan §0. In their own sections, not repeated here: how to talk to him, ask him for
the models, options first, proportionate testing (**Who you are working with**); never delete by line range, the release
order and deploy first, both builds green, never hand-edit generated files (**The rules that never bend**); a chapter
declares it and chapter 1's value is the default, every minigame shows how it is played, no block figures, no practice
or practitioner is ever the villain, an outcome scene is a whole story, a generated model begins as a checked picture
and a sacred one as real photographs, the equipment figure is keyed to the episode (**Architecture**); adding a chapter
adds no harness, poll and never time (**Testing**); deploy from inside dist/, never touch his resume site (**Live
targets**); the audio spec, re-run a failed eleven_v3 line unchanged, a master's title spoken in full, sound only through
`sfx` and its table (**Audio pipeline**); one sheet for every word, always hand him the link, every sheet carries the
voice lines (**Changing the words**); read the source material first, the lesson line, the term comes from Chad
(**Content ground truth**); base-game feel is its own decision (**Current state**). A NEW standing rule from him goes in
the list that fits it, with its version.

### Chad's own (each rests on his words; the version is where to read them in docs/HISTORY.md)

- Every mechanic, minigame, prop and item serves the spiritual story and earns its place: no military-sim detours, no
  filler nothing later reads, nothing kept that serves no purpose. (v9.5)
- Spiritual education, never cheap horror or jump scares; greed and desire are never a right reason; his stated purpose
  for a chapter governs its every beat. (v23.0)
  HIS EXCEPTION, EPISODE 5 CHAPTER 4'S GAME (14 Dec 2026, R24 of docs/V32.0-E5C4-PLAN.md: "They should jump at the player, or
  try to attack the player, or jumpscare, or running towards the player ... all in cinematic manner like a real time
  crisis game"): there, ghosts of the region's own stories (the pocong, the lady in red, the headless soldier, the
  pontianak and more) come at the player, fully animated, and a scare is part of the game; each is warned a moment
  before it lands. Every other chapter as the rule says.
- e4c1's black ajahn "is supposed to be evil": no Buddhist chant ("should be chanting something else"), his chants never
  made out; his word for this one character, the stated exception to no practitioner as villain (Architecture, v21.30).
  (v24.25)
- Anumodana only from a monk ("that can only be said by a monk"); a lay master or anyone else says thank you. (v24.25)
- Every build deploys as a FULL RELEASE, in the run, whatever its state; never a preview chapter (`preview: true` never
  again: "I also never asked for what preview bullshit you are doing, it should always be deployed as full release no
  matter the status"). (v27.0)
- Efficiency first: build and deploy at once, tests after on the live build, rebuild only on a new finding (the top
  block). (v27.0) My own small fixes batched into one deploy ("I think you deploy way too excessively now"). (v28.0, R77)
- His sessions keep the FULL 1M CONTEXT ("Why is my context limited at 400k? Set it back to 1m", 3 Dec 2026): the 400k was
  Claude Code's auto-compact window, whose default on 1M models became 400k; the repo's `.claude/settings.json` holds
  `modelSettings` `autoCompactWindow` 1,000,000 for Opus 5.5, Opus 5.6 and Fable 5.2 (code.claude.com/docs/en/model-config, "Use the
  full 1M in cloud sessions"), never taken out; a session already running takes it only from his own `/autocompact 1M`
  (a session cannot run it for itself), and a new model he moves to gets its own entry. (v29.1, R114) SINCE 22 Dec 2026 ("Set
  the auto compact and context window back to 1m", minutes after he moved to Opus 5.6) the same file also holds the
  top-level `autoCompactWindow` 1,000,000, which covers EVERY model, so the next one starts at 1M with no entry written. (v33.0, R70)
- A restart loses nothing of his ("how can you lose my transcript due to a restart? you are supposed to build resilience
  for such scenarios"; "make sure there is zero possbility that somehow some of my messages got skipped"): each message
  goes word for word into the chapter plan's §0 AND is committed and pushed on arrival, before any work on it (a restart
  can cut a session's log; GitHub keeps it). After a restart: read §0 against everything re-delivered, and send him the
  numbered list of every message on record to hold against his screen. (v27.0)
- Change only what he asked, the rest exactly as it was; an addition that does not fit a shot is said and asked, never
  re-staged; built flow is never removed unless told. (v14.10)
- His models as delivered: never alter his files or their paint (a ruling like 'no green' applies at runtime); a scan's
  own flaws stay. (v12.4)
- Use the models he already supplied, to the fullest (interiors, their own looks), before building anything in code;
  check the models docs for what he sent. (v24.18)
- Every amulet, sacred image and hero model he gives keeps full detail (every triangle, every map) wherever seen close; a
  lighter level only for distance. (v14.14)
- Optimise only at zero cost to visual quality or fidelity. (v15.0)
- Never compress anything for room on the working machine ("I dont want to compress anything"): clear copies and
  leftovers (old build snapshots, release zips, a bundle's sent pieces, intermediates a recipe remakes), with his yes. (v24.54) Since 17
  Nov 2026 without asking ("When you need to clear disk space, make a judgement on what is safe to clear, and do it
  without asking me, but make sure it is totally safe and redundant."): only the totally safe and redundant (a snapshot
  Netlify holds, a probe's leftover browser profile, a scratch intermediate a recipe remakes); never a source, his own
  files (`$S/b56`, his "old Pho experiment files", stays) or a tool. (v27.0) A SOURCE'S local copy goes only on his yes:
  21 Nov 2026 ("Yes", plan R16 of docs/V28.0-E4C5-PLAN.md) for `masters/v26.0/src` and `masters/v27.0/src`, each file
  let go only after its sha256 matched the sources branch's record (1,154 files, 8.7 GiB; restored from
  `claude/model-sources` per its README); the session's safety check refuses such a clearing without it. 27 Nov 2026
  ("Ok proceed", R4 of docs/V29.0-E5C1-PLAN.md) for masters/v28.0/src: 325 files (3.5 GB) let go, each matching the
  branch's record at its tip a6e096ef68a1; its 22 newer files and the 27 refused bodies of Master Zavier (never uploaded)
  stay. The older masters/v24.*/src hold his own and bought models, never uploaded: they stay.
- Adopt an objectively better solution only when very sure; prove new work has not silently broken or undone earlier
  fixes. (v14.16)
- An important person is never drawn up close from a lighter body ("30k triangles up close should never have been
  allowed"): the people the story turns on (Ton, the woman at the bench, the seated masters, the woman lighting the
  candles, Grandmaster Pho) switch to their full model within 2.2 m; the crowd, dancers, children and the row's monks
  keep lighter bodies (a full body costs about 50 MB of a phone's graphics memory: "Only the important people like ton,
  candle lighter female, seated masters, pho, and those that already are built this way can retain."). A person is
  photographed from as close as the player can walk, the body drawn there read. (v26.5)
- Smart loading: no stutter, no late pop-in, nothing heavy while the world is on screen. (v14.15)
- The loading word is on screen whenever the player waits (except the title card straight after an opening film: no
  'Loading'). (v15.3)
- Checkpoints and milestones, with plan, steps and progress written down so the work survives memory loss; queued asks
  recorded verbatim in a plan doc before work begins. (v13.0)
- Before calling a batch done, check every ask of his against the live build, by the thing itself. (v17.0)
- A debug request covers the whole chapter in depth, not only what he named; a pass that was not enough is said honestly.
  (v24.2)
- Every minigame gives its instructions first, with a START, before anything is timed. (v8.7)
- A minigame tests the lesson, not eyesight, memory or touch latency; one that does not serve is replaced by watching or HIS EXCEPTION (4 Dec 2026, R23 of docs/V30.0-E5C2-PLAN.md): e5c2's tug of war made a rhythm game at his word ("more like a music rhythm game"), its timing the game; it still cannot be won, as the case says. And (20 Dec 2026, R28/R29 of docs/V33.0-E5C5-PLAN.md) e5c5's exchange made a knock-and-answer at his tap ("Answer it beat for beat"), its timing the game.
  by playing it out. (v24.12)
- Objectives complete by a press (tap, click or E), never an auto timer for looking. (v21.9)
- The order's mark stands on what the order is about (while "Something tall is standing by the door." had no mark, the
  one mark left, the light switch's across the door, read as the order's, pointing the wrong way). (v25.5)
- The next place to go is always marked and visible once it is the goal; from episode 2 the objective line names it,
  with a waypoint where the premise lives. (v14.8)
- Nothing is offered while a line it hands off to is playing; the next objective appears only after that line and all
  before it. (v21.21)
- Every shot and screen works in desktop and phone framing. (v21.19)
- Every place is full of sound: ambient beds, environmental one-shots, music under every film and ending; no quiet room
  with nothing in it. (v21.13)
- Anything chosen on taste (music, scary beds, laughs, chants) goes to him as loudness-matched previews of every
  candidate; his ear decides, measurement only screens. (v10.6)
- A Thai temple: white, yellow and gold, red only as accent; white pillars, never red; no green; no flags; no long Lanna
  banners; red-and-gold gable carving; plain pale teak ceiling; no mural; no halo behind the Buddha; nothing Chinese; the
  monk's seat not beside the Buddha on the same wall. (v16.3)
- No character model, place or scene repeated across chapters; each chapter looks fresh; any reuse declared. (v17.4)
- Facts about real masters and beliefs: researched deeply in English and Thai sources, checked by an independent reader
  trying to refute them, every source written down; supernatural claims labelled popular belief; nothing of the trade
  (prices, lottery numbers, wish-granting); occult matters framed respectfully. (v21.22)
- Research a sacred design's real name and meaning before adding it; match the source's own images exactly; flag a name
  that matches nothing instead of guessing. (v17.6)
- Episodes follow the Encounters casebook's case order. (v23.2)
- Each episode has one core narrative, distinct from the next. (v23.4)
- Ajahn Krukai's model stays untouched; chaptertest pins it. (v23.5)
- Episode 2's admin-tee buddy (`admintee`) is overused: never cast again, not even as an extra walking past ("I dont want
  the admin green tshirt guy, he is overused"). (v24.37)
- A GOLD aura or glow is Grandmaster Pho's alone ("Golden will be used for grandmaster pho only"); Lersi Chin's light is
  white only and subtle, meditating, chanting and blessing ("use only white, and make the white glow more subtle"); no
  other master gets gold. (v25.5)
- e3c4's Yin shop keeper (`yinkeeper`) stands in for no other woman ("Dont use the yin amulet shoplady. Use another women
  model.", of the customer at his counter in e4c2): a new woman's part goes to another model. (v25.5)
- Episode 1 chapter 3's auntie (`granny`) is overused, never cast again ("Dont use this auntie as she has been used many
  times. Use the thai green shoplady that has never been shown to the player before"): the woman at his counter in e4c2
  is his own woman in the green blouse (`e4stall`), his pick. Before a model gets a new part, count where the player has
  met it and say so. (v25.5)
- Lersi Chin works by Shiva's power ("as lersi chin uses the power of shiva"): his chant is "Om Namah Shivaya", three
  times, nothing else, captioned over "Om. Homage to Shiva."; the white light gathers at his joined hands as he chants,
  is sent to the one he clears, and the whole screen goes white and clears. (v25.5)
- "Finish all of it" (or "what else is not done") means everything HE asked, for the chapter he is working on ("Why are
  you working on old chapters? I didnt ask for that, did i? I only asked for the latest chapter"): an old chapter's open
  item or my own finding is never started unasked, only listed for him. (v26.12)
- A fault in one browser or device is fixed in the game, never left to a player's setting ("It is not like i can control
  my players settings"); a player-side setting is named only as his stopgap (Samsung Internet's forced dark,
  docs/OPEN-ITEMS.md C14). (v26.18) A fix for one browser runs in that browser ALONE, every other browser bit for bit as
  before and proved so ("find a way to fix it for Samsung browser without affecting any other browsers in any way", R66 of
  docs/V30.0-E5C2-PLAN.md: main.js `SAMSUNG`); his fallback if a fault cannot be fixed: the browser's players asked to use
  Chrome. (v30.0)
- What he drops is closed for good: never asked again, withdrawn from every doc that carried it. (v5.23)
- His own models get no credit row; everyone else's work is credited with its link; a credit row goes when its asset
  leaves the game. (v5.23)
- His words used exactly (lines, names, descriptions, punctuation); any correction said out loud. (v21.7)
- Where his text disagrees with the sources, put it to him; never change it. (v21.10)
- Correcting something, never overshoot to the opposite extreme. (v22.0)
- "This should be a standard": the engine owns the behaviour for every chapter, not just the one that asked. (v8.7)
- Places look like the real kind of place (real stock and dressing, a real building when one is named), props make sense
  for the character, every moving vehicle has its driver. (v24.22)
- No code-generated trees or vehicles on screen: real models only, the code-built kit drawn only if a file never lands.
  (v24.20)
- Every prop the player sees is a real model, made his way when he sent none (a checked reference picture on white, then
  Meshy image-to-3D at its best and its remesh); a prop of boxes and cylinders is drawn only if its file never lands ("why
  are there such badly drawn models like the wallet which is just a block of colour, and the jacket and bag dont even look
  like one. You already have meshy connected, why are you not using it properly. Moving forward, you should make full use
  of generating the 3d models that you need"). (v25.2) HIS LATER WORD (27 Nov 2026, R13 of docs/V29.0-E5C1-PLAN.md, of
  e5c1's new things): "If the objects are simple enough, generate with code instead of generating on meshy." A thing
  SIMPLE ENOUGH (a few clean shapes: a cabinet, a frame, a rack, a cushion) is made in code, held to the v25.2 bar: real
  bevels, wear and textures (Blender may build it), photographed full size where the player sees it beside what it
  replaces, used only if it looks as real; what code cannot make real (a plant, a chair of many parts) goes to Meshy his
  way. Never a block of colour. (v29.0)
- A beat that matters is guaranteed to be seen, never left to chance or to one option. (v21.17)
- A HAND IS SHOWN ONLY WHERE IT CAN BE SHOWN RIGHT ("there is so many extremely awkward hand poses, hand animations and
  actions in this chapter. Either fix them, or skip the unnecessary ones. For example you dont always have to show the first
  person hands grabbing something, and can just show the object floating as being picked up. There is way too many bad
  twisted mangled hands in this episode. And too many character models clipping into things."): every hand on screen (his
  own in first person, or a character's) is posed as a real hand holds it (learned, measured by jointscan and
  fingerskin, photographed full size) or not shown: a thing he picks up or carries may float, no hand drawn; a shot may
  turn or cut away from hands. Never a twisted or mangled hand. (v29.0, R17)
- A RESTING HAND LIES FLAT, AND NO FINGER IS CURLED ("The fingers look absolutely ridiculous and you passed it? Unbelievable.
  Why dont the hands just sit flat on the thighs when you know damn well you suck at making fingers natural? I've said this
  so many times and you still dont remember. You're wasting my time and credits"): a seated person's hands lie flat on
  the thighs, palms down, fingers straight and together, thumb alongside; never a clasp, curl, fist or moving thumb. A
  hand that would hold, close or knock is cut away from, or the thing floats (R17); a thing carried on the hands lies on
  flat, open palms. Passed BY ITS NUMBERS (the play's in-page handRead, reading a forearm with twist bones piece by
  piece): every finger joint straight (bent toward a curl 10 degrees or less); fingers fanned no wider than half the
  hand's own fan (on these rigs 6 to 14 degrees at the knuckles, 6 to 8 between neighbours: a finger can be straight and
  squeezed in, or fanned; both numbers cannot be small at once); the palm on the thigh (gap 0 to 1 cm, no deeper than
  0.5), facing down within 25 degrees; the wrist 15 or less each way; a forearm turned for a palm laid down spread along
  its twist bones, no piece past 35 degrees (a rig whose bind holds the palms forward needs 160 to 200 degrees in all);
  fingerskin clean. My eye never passes a hand: I passed Grace's and Marcus's clasped hands from pictures, beside real
  photographs, and they went live looking ridiculous (build 5). (v29.0, R20) SINCE R35/R36/R37 (Meshy's takes, below): a
  body made here rests its hands as Meshy's own sitting take has them, nothing bent by code; these numbers still read a
  take, and a take whose hands fail them is replaced by another of Meshy's.
- No long stretches of black in a film or ending; always a picture. (v7.7)
- A crowd of repeated models is SOLVED for maximum visual diversity (a balanced deal, a seeded shuffle, a local search
  over neighbours), with a stats report keeping the claim checkable. (v5.29)
- No real organisation's crest, operator name or brand on props; liveries and packaging generic. (v9.3)
- Every item carries a colour-coded rarity (common grey, rare blue, ultra rare pink). (v14.11)
- Episode titles are his; until he names one, an episode carries the casebook's own title. (v23.3)
- Newest generation models; a service is never reported out of credits from an estimate: check the real balance. (v22.4)
- A finding outside the ask, or one that would change every chapter or the base game, is listed for him with the reason
  and left as it is. (v19.2)
- A chapter is built to full completion, nothing skipped, with its own music and sound generated. (v23.6)
- A model he sends with no place decided is prepared and kept ready, placed only where he picks. (v14.13)
- A chapter opens where the last left him; nothing re-shows a journey the last chapter made ("it does not link
  properly"); every decision's answers make sense where he stands (none sends him back across a border once the matter is
  settled) and teach different things in distinct ways ("All the decisions need to make sense, and teach different things
  in distinct ways"). (v24.56, e4c2 plan)
- Each answer has a purpose and advances the story ("These answers have no purpose and dont advance the story", of four
  things to do with an afternoon after the story was over); none completely deviates from where he is going ("The options
  should not have those that completely deviate from his eventual path which is to become a master ... all options still
  lead to him accepting his path and mission"): from the chapter where he finds his teacher, the four options are four
  roads to the same place, each a different face of it. The decision sits AT the chapter's turning point, as his own did
  in e2c5 ("he is waiting for an answer"), never after the story has finished, and is checked against every earlier
  chapter's decision before it is proposed (e4c3's first proposal was e3c1's over again). (v26.0, e4c3 plan)
- An ending is never set in the future nor fast-forwards over later chapters and episodes ("The ending should not fast
  forward to the future, he has to follow the journey of cultivation with pho which is covered in later episodes. That is
  totally jumping the gun. The ending should not be set in the future."): it stops at the next step, not where the road
  arrives. Before a chapter is planned the whole story's flow is read, and the plan says what it leaves for each later
  chapter ("understanding the flow of the entire story is important, knowing whats the next chapters and episodes and
  linking properly to those"). (v26.0, e4c3 plan)
- Grandmaster Pho may say more than the case files write, every line wise and profound ("Grandmaster pho can say more
  than whats written, but it needs to be all wise and profound"); each still put to Chad before it is voiced. (v26.0, e4c3
  plan)
- Grandmaster Pho's Wai Kru is festive, loud and colourful, and shown so ("The entire wai kru ceremony tends to be quite
  festive, loud, and colourful. It needs to show that"): others presenting their bai sri and going into trance, dancers
  in traditional Thai clothes or naga-looking outfits dancing in respect to the Thevadas (his "tewadas"). Empowerment is
  through the bai sri, raised in both hands with the master's hands on it; no lersi mask on anyone ("No need to put lersi
  masks on the people, instead it should be empowered through the bai sri as shown in the photos"). (v26.0, e4c3 plan)
- His photographs of a real place are built exactly ("You have to build out this chapter environment exactly to how the
  photos look like."): each is taken again in the game from the same place and laid beside the real one, every
  difference closed or put to him. His photographs win over an older ruling (e4c3's ground has green, flags and long
  banners, which v16.3's temple rulings refused). His twelve of Grandmaster Pho's real Wai Kru (11 Nov 2026):
  docs/V26.0-E4C3-PLAN.md §1.1. (v26.0, e4c3 plan)
- Every tool he connected is used to its fullest, and 3D models are generated at the highest possible settings ("Take
  full advantage and make full use of higgsfield mcp, meshy, eleven labs, gptimage, blender, everything to the maximum
  potential to bring this chapter to life. 3d models should be generated at the highest possible settings."). A
  character the game needs is MADE here end to end, not asked of him: a GPT Image reference of the person
  (photorealistic, on white, in an A pose), looked at; that picture to Meshy for the 3D model; rigged; given its
  animations ("Own it end to end."). (v26.0, e4c3 plan)
- e4c3 is the most important chapter in the game ("This is the most important chapter in the game, it needs to look the
  most impressive, and be the most cinematic episode ever, in not just cutscenes, but also gameplay portions. Directed
  with a powerful creative lens, have powerful storytelling, music, sound effects, ambient music and sounds, special
  effects and visuals. Highly polished."): built at full effort from a plan of many substeps, checkpoints and
  milestones, progress recorded as it goes so the work survives a lost context, continuously until all is done with
  nothing missed or dropped ("build continuously until it is all done to perfection, with nothing missed or dropped").
  Its tracker: docs/V26.0-E4C3-BUILD.md, read first. (v26.0)
- A lighter body keeps its paint: made lighter for a phone, its triangles are lowered (by the generator's own remesh)
  and its texture stays high wherever seen close ("I thought the issue is mostly due to textures and not the triangles.
  As long as texture remains high res, it should be ok?": e4c3's first people had faces smeared by a sheet cut to 1024,
  not by triangle count). (v26.0)
- Every phone, in every browser, held to one standard ("I want you to also think of more ways to force all phones to have
  a consistent high res high quality experience, i see other phones using other browsers may have a very varied
  difference in experience, especially samsung browser"; of the options he picked "Full sharpness", "Smooth edges" and
  "Lock text size"): every chapter draws two pixels a point on a phone (main.js `PHONE_RATIO`; a chapter may ask more,
  `render.phoneRatio`), antialiasing on, the page's text measured at boot and divided out where a browser enlarges it
  (`textZoom`, `text-size-adjust`). The renderer asks for the high-performance chip, which a phone ignores: no page can
  switch off a phone's battery saver, and he was told so. (v26.1)
- Efficiency up, standards and quality exactly where they are ("I dont want quality and creativity and standards to drop
  because of this change, i want efficiency to improve while keeping the same standards and quality"): his asks in one
  shot, one build, one deploy, one round of checks at the end ("cant you do all of my asks in one shot, deploy, test once
  probe once?"), not a release per ask. Each ask designed fully before it is built (what the real place has, what each
  shot sees), so the photographs confirm instead of discover. Work saved by commits as it goes. Every check this file
  asks for still made, once, where it can catch something, never repeated after each tweak. A generated model's own
  checks (the reference picture, each model on its own) are part of making it, not probes of the game. (v24.35)
- MY EYE IS NOT A CHECK FOR A BODY ("Know your own limits, and dont pretend you know everything"; "If you are not sure why
  you are not able to tell whats the problem, then dont act smart and say it is solved"; "Stop pretending you know what is
  the problem"; "I want a real solution to this stupid blindness of yours, not for you to keep apologizing and fixing only
  when i repeat it"; "Biggest joke ever to see you call that arm natural": of the taper woman's arm, her elbow behind her
  back, and the brown hermit's fingers, reported as looking right; and of my first answer, which left the judging to him:
  "This is NOT the solution, the solution is for you to know how to fix it, not for me to do more work for you"). A body,
  pose, hand, arm or finger is never called natural, right or fixed on my judgement of a picture; the checking is mine,
  never his. Each pose is LEARNED before it is built (how a real person holds it, from real photographs: which hand, where
  the elbow is, the wrist's bend, the fingers' curl and spacing, as numbers), BUILT to those numbers, MEASURED against a
  real body (tools/probes/jointscan.mjs: every finger, wrist, forearm, elbow, shoulder and knee of every person against
  human ranges), and set BESIDE A REAL PHOTOGRAPH of a person doing the same from the same angle, every difference
  written down and closed; only then does it go to him. A report says what was checked and what I am unsure of, never
  "looks right"; I never guess at what he points to and call the guess the problem. (v26.3)
- The main hall's inside in e4c3 (the morning's meeting with Grandmaster Pho moved inside it, 16 Nov 2026) and all its
  build: Fable 5.2 at max effort ("I want all of this to be done on fable 5.2 model with max effort"; "All the subsequent
  build out of this hall and interior should all also be done on fable 5.2 max effort"); a session on another model does
  only the bookkeeping and asks him to switch the session's model. Tracker docs/V26.18-E4C3-HALL.md, read first. (v26.18)
  His one exception so far: Fable 5.2's weekly limit reached (16 Nov, until 23 Nov), he switched to Opus 5.5 himself and
  said "Continue exactly where you left off": the rest of v26.18 was built on Opus 5.5 at his word; a new piece of the
  hall after it goes back to the rule. (v26.18)
- e4c4 (17 Nov 2026) researched, planned, then BUILT AUTOMATICALLY end to end at full effort, no approvals asked ("Do all
  of your research that you mentioned, write out the full build plan, and only once after all that is done, proceed
  automatically to build the entire chapter out with full maximum effort. Don't wait for my approvals, do it
  automatically."): what would have been put to him stands on a stated default, sent to him as it lands. It brings back
  episodes 1 and 2's horror, thrill and engagement ("The past few episodes and chapters kind of lost the 'horror' feel of
  the game ... i want to bring that thrill, excitement, and engagement factor back"), with new ways to fight and interact
  as the live range was in episode 2, and SPIRIT VISION, a HUD button like the torch's (his full description:
  docs/V27.0-E4C4-PLAN.md §0). Tracker docs/V27.0-E4C4-BUILD.md, read first. (v27.0)
- e4c5 (20 Nov 2026: S1·14 and S1·15, both in Singapore; at its climax a TAG-TEAM fight in third person, Grandmaster Pho
  with the Naga stick's fireballs and a golden shockwave, Master Zavier in defence and support, then first person again;
  Master Zavier modelled from his photograph and rigged) and ALL its work: Fable 5.2 at max effort ("Continue all of this
  in fable 5.2 max"); a session on another model does only the bookkeeping and asks him to switch. Plan
  docs/V28.0-E4C5-PLAN.md (§0 his words, R1 on; §0.1 where it stands), read first. (v28.0) HIS EXCEPTION, 21 Nov 2026
  (R17), the build under way: "If fable reaches limit, continue on opus, resume exactly where things were left off": with
  Fable 5.2's limit reached, a session on Opus BUILDS on from the tracker (docs/V28.0-E4C5-BUILD.md, its section 6: how
  each piece is picked up) without stopping to ask; when Fable is back, the work goes back to it.
- e5c1 (27 Nov 2026: S1·16, the love spell, in Singapore) is BUILT FROM ITS TRACKER, docs/V29.0-E5C1-BUILD.md, read first
  ("Build it all completely now, have a plan with checkpoints and milestones. To avoid session restarts, memory loss,
  context loss, compaction."). Plan docs/V29.0-E5C1-PLAN.md (§0 his words, R0 on); its evening is in the lady's own home
  ("It should be a different room, it should be the lady's house"). Every checkpoint ticked in the tracker and pushed the
  moment it is true; a piece picked up from the tracker's section 6. (v29.0)
- EVERY CHARACTER'S ANIMATIONS COME STRAIGHT FROM MESHY, ON THAT CHARACTER'S OWN RIG, AND ARE PLAYED AS THEY COME ("send
  that to Meshy to generate the 3d model, then rig it, then add animations", 11 Nov 2026; "Why didnt you just use the
  models as is from meshy with the animations from meshy, instead of keep breaking the finger bones like that?", "I
  thought my original instructions have always been to add animations directly from meshy? Why didnt this get
  remembered", and "I said before the whole meshy flow should include rigging and adding animations all directly from
  meshy", 30 Nov 2026). THE WHOLE FLOW IS MESHY'S: model, rig and animations. A body made here is rigged at Meshy and given
  Meshy's own animations (its library, or its text-to-motion laid on the rig by Meshy) on its own rig, about 3 credits
  each; never another body's takes retargeted onto it to save credits (e5c1's Grace and Marcus wore the hermit's, Amma's,
  Mala's and Jun's, and every broken hand of R20 to R34 came from those and from my code laid over them); no finger,
  thumb, wrist or hand bone of it bent by code. A take that does not fit its place (a seat's height, a thing the hand
  must reach): the place or the shot is fitted to the take, or another of Meshy's takes is bought; a hand that would have
  to do what no take does is cut away from (R17). Meshy keeps a task three days: rig from our own copy of the model when
  its task is gone (meshy.py MODEL_FILE). His own delivered models with their Meshy takes are this already. (v29.0,
  R35/R36/R37) HIS ONE EXCEPTION, EPISODE 5 CHAPTER 3 ONLY (11 Dec 2026, R38 to R40 of docs/V31.0-E5C3-PLAN.md: his picture of the
  two on the lobby sofa, their hands circled in their thighs; "why dont you have a formula that instantly fix it?"; and his
  answer to the two options: "Fix it but only in this chapter , I dont want to have to go back and check every chapter
  myself"): there, a SEATED person's arms are raised by code from the shoulder and the elbow (a two-bone solve, the elbow
  toward its own place raised by what the forearm needs) until each hand rests ON the leg, 8 mm clear, read once a person
  on the posed skin (c_yfilm.js seatLift, seatLiftOf, seatLiftOff); the hand, the wrist and the fingers stay exactly as
  Meshy's take made them. LAID AGAIN IN EPISODE 5 CHAPTER 5 at his R21 there (20 Dec 2026: three pictures of Cheryl's
  borrowed seated takes, her forearms sunk to the wrist in her thighs, ringed, no words), the same code copied into its films
  (masters/v33.0/parts/c_yfilm.js, her two seated takes, a lift read a take). Every other chapter as the rule says.
- HOW A PERSON WALKS, STANDS AND TURNS IS SOMEBODY'S OWN, RECORDED, NEVER A TAKE BENT BY CODE ("Zavier's walking animation is still robotic, stiff, and his hips still sway too much like he is catwalking"; "he stands bent as though his butt is poking out"; "It looks like a female body"; "he rotates in place ... so stiff awkward
  and robotic", 25 Dec 2026, R270 to R273 of docs/V33.0-E5C5-PLAN.md): the CMU library (free, credited; 2,500 recordings of people) is read before any motion is made; a walk is laid whole (tools/manwalk.mjs), a turn where somebody stands too (tools/manturn.mjs), a stand is made on the body as it was modelled and looked at FROM THE SIDE; a walk passes
  tools/walkread.mjs (`jut`, the hips from under the shoulders, 1.5 cm or less; the standing knee about 14 degrees) and tools/gaitsym.mjs; a body passes tools/breadths.mjs (shoulders to hips: a man about 1.42 or more, a woman about 1.25). (v33.0, R270 to R273)
- HAIR REFLECTS NOTHING, AND THE SIMPLE ANSWER IS TRIED FIRST ("why both his and cheryl's hair look so plastic and reflective"; "Why his whole hair still looks so plastic?"; "You could have just made it non reflective", 26 Dec 2026, R275, R287, R288): a generated head of hair is lit softly and gives back no shine of a lamp, a room or a rim, in every chapter made or lifted from now on; and when a thing is wrong because of something, the first try is without that something, before anything is built to tame it (a night of taming the shine lost to ten minutes of taking it away). (v33.0, R288)
- A FACE IS A LITTLE BEFORE ITS VOICE ("There always seem to be a slight delay between what was spoken and the facial animations", 25 Dec 2026, R274): drawn ahead by the time a picture takes to the screen and 45 ms (cast.mjs AHEAD); measured by tools/face/voice/lag.mjs. (v33.0, R274)
- AN ANIMATION LIBRARY IS KEPT, AND READ BEFORE ANY MOTION IS MADE ("Why keep wasting credits generating new animations when
  you could have just reused old ones"; "You were supposed to maintain an internal animations library so you can easily
  reuse things", 20 Dec 2026, R16 and R17 of docs/V33.0-E5C5-PLAN.md, after the finale's Cheryl was given seated takes
  written for her by text-to-motion that reclined her like a sit-up, while the game already held proper seated takes):
  docs/ANIMATION-LIBRARY.md, written from the shipped files by `python3 -I tools/animlib.py` (every take of every rigged
  body: its rig, length and chapters; `--find <regex>` searches it), with what each was measured and judged to do
  (docs/animlib-notes.json), is searched FIRST. A take already in the game is reused: laid on the new body in world space
  (`node tools/retarget.mjs <take file> <target> <out> <take> same --align --hips` between two Meshy rigs), tried in the
  game without a build (tools/probes/swap.mjs: SWAP=<asset stem>=<file>), measured and photographed ON ITS SEAT OR PLACE
  like any take, never floating in an empty room (R19). A take is bought or written only where nothing there fits; the
  library is written again whenever a person or a take is added. His R16/R17 stand over R35 to R37's "never another body's
  takes" for a take that measures clean on the new body. (v33.0, R16/R17)
- A BODY'S REFERENCE PICTURE STANDS IN HIS A POSE, PASSED BY NUMBERS, AND MESHY MODELS IT AS IT STANDS ("This is what a
  proper a pose should be"; "Why are the wrists bent? Why do u keep passing things that are obviously wrong"; "why are her
  hands so small"; "You should just generate based on your reference image without the a pose setting on meshy", 1 Dec
  2026): arms straight about 30 degrees out, palms to the floor, wrists straight (each hand the forearm's own line),
  fingers straight and together, thumbs alongside, each hand a real adult's size. MEASURED against his photograph by
  tools/probes/apose.py before it goes to Meshy (wrist within 5 degrees, the hand edge-on from the front, no finger kink
  over 10, the hand 0.105 to 0.12 of the body's height), never passed by eye; Meshy's image-to-3D with NO pose setting
  (its a-pose turned the palms forward); rigged with NO FINGER BONES, as his own models (meshy.py FINGERS=0); and no code
  pass bends such a body's hands (the hands' pass copied from chapter 5, handsTrue, rebent Grace's and Marcus's fingers
  every frame: off for them, `P.ht = null`). The record: masters/v29.0/people/PROMPTS4.txt. (v29.0, R45 to R55)
- A generated model is not made a second time without his yes ("Why did you generate 4 models of zavier, when the first
  one already looked the best? You are burning my credits": Master Zavier's body was generated four times, 50 Meshy
  credits each, the first refused by me for its joined fingers and never shown to him). A model back with a fault is
  shown to him as it is, the fault said plainly, with what another would cost in credits; he picks: keep it, mend it
  here at no credits, or pay for another. A job that failed outright (nothing usable) is still re-run unchanged (v24.3).
  Once he has said which one he wants, it is used at once, no further options and no work on the others ("Stop wasting
  effort and just use the first model unless there is a very strong reason to use the 4th model": he had said twice the
  first looked best and was still handed three choices). (v28.0)
- THE EFFORT IS FITTED TO THE WORK, by my own judgement, without asking ("you should be smart enough to be adaptive and
  know what routine work requires what level of effort, and what work requires max effort. Why do i have to tell you
  that"; the same day, of four bodies and a long clean-up nobody needed: "I can't believe you spent my entire week of
  fable credits just doing this zavier model"). His "Fable 5.2 max" names the MODEL for all of it, and max effort for the
  work that needs it: a design, a fight's or film's direction, the story's words, judging a body or a picture, a hard
  fault. ROUTINE work (records, backups, a recipe run again, a clean-up proved on another model, a search, a list, a
  measured swap) in the fewest steps, a helper for it at low or medium effort, never max; no helper for what a few steps
  here can do. Before a long job he is told about how much effort it will take, as with credits, and he decides. The
  session's effort dial is his setting: it cannot be turned from inside the session, and that is said, never pretended.
  (v28.0) A CHECK IS SIZED TO ITS QUESTION ("I dont need another 10,000 simulations, you are burning all my credits", of a
  tuning briefed to be checked by the full 10,000-fight table again): a short run where a short run answers, the big
  table only where asked for, never again after a tweak; a helper finishes its piece in the fewest steps and stops.
  (v28.0, R22)
- WHEN HE HAS SET A PIECE OF WORK'S DIRECTION, IT IS CARRIED ALL THE WAY WITHOUT ASKING HIS PERMISSION AGAIN ("Stop asking
  me for permission, just do it all the way", 24 Nov 2026, after the effects' upgrade was picked and the GPU box rented):
  the steps, the spend he already allowed (a rented box's hours, a few credits of sound), the order and the defaults are
  mine to decide and report; a step is never held on a question. What only he can give (a photograph, his ear on a
  taste) is asked once beside the work, never in front of it. (v28.0, R98)
- EVERY WORD THE PLAYER READS IS PLAIN, DIRECT, EVERYDAY ENGLISH ("Seriously how hard is it to talk in very simple, direct,
  human, natural way to the user?"; "You write in very weird ways using non standard words and expect the user to guess what
  you r even saying. Like the gold example before. You keep doing this in so many HUD objective text and all the text
  cues."): an objective, HUD cue, button word, refusal, briefing or hint says what to do and why, in words a person
  would say to a friend beside him: a thing by the name the player was told (the shockwave, never "the gold"), a verb he
  can act on, a whole short sentence; no coined, poetic or clipped words, no name he was never told, no riddle. Each is
  read cold, as by a player who never saw the plan, before it ships. (v28.0, R112) Every message to him likewise ("What is
  the 'strike'? Stop inventing shortcut words that no one understands", of the eight ideas for the Naga film): a moment,
  part or step is said as what happens ("when they bring the stick down onto the ground"), never by a name from the code
  or the plan (the strike, the braid, the surge, the lift). (v28.0, R156)
- EVERY LINE IS WRITTEN AS THAT PERSON WOULD REALLY SAY IT, NEVER IN AN AI'S CADENCE ("You have a very ai cadence to the
  way you write those lines. Its extremely annoying", of e5c2's draft endings): Grandmaster Pho in his own short, plain
  English, as he talks in e5c1 ("Slowly. Again." "Forty minutes. Why did you wait?"); a Singaporean as Singaporeans
  talk; Master Zavier's thoughts in Master Z's own case-file voice, his own sentences first wherever they fit. Never the
  shapes that mark machine writing: a coined saying or metaphor ("A promise is a road you have already started on"), a
  mirrored pair or reversal ("Right thing. Wrong order.", "You threw away the reminder, not the promise."), a twist-ending
  zinger ("I told him to keep it. It kept him."), a neat closing line stuck on every scene. Wisdom (v26.0) is said
  plainly, the way a teacher talks, never as an epigram. Each line is read aloud as that person before it goes to him;
  one that sounds written is rewritten. (v30.0, R3)
- EVERY CHAPTER'S TEACHING IS REAL DHAMMA, AND HIS TO PICK ("For the very latest chapter , the teaching should be written
  better. Actually your teachings have become increasingly bad and getting worse and worse, deviating away from real
  spiritual wisdom, dhamma and pali, which was the original intent behind all chapters. Do you know that? Are you able to
  remember that?"; "From the last time I actually controlled and edited your teachings until now, i am not satisfied with
  any of your teachings at all"; "This has been ongoing for many many chapters", 7 Dec 2026, R70 to R72 of
  docs/V30.0-E5C2-PLAN.md). The lesson card is never life advice paraphrased from the case file: it is the case file's own
  lesson in Master Z's words AND the Pali term that names the structure of what the player just did, with its sutta
  (Content ground truth: THE LESSON LINE). Two or three options go to him BEFORE the chapter ships, each with what its
  term denotes, its sutta (checked at the source) and why that thing is literally on screen; his pick is used, or his own
  term. The last teachings he controlled were episode 2's chapters 1 to 3 (v11.9 to v11.11); from e2c4 on, fourteen
  chapters shipped my lines without one option put to him: that drift is what this rule ends. (v30.0, R70)
- A DEBUG READS THE CODE, NOT ONLY THE PICTURES ("Why does your debug not have you looking deeply into code? It is just
  looking at pictures? This is your idea of a comprehensive debug?", 5 Dec 2026, R50 of docs/V30.0-E5C2-PLAN.md). A debug
  of a chapter reads every line of its own code and of the engine's code added for it, for what no picture shows (what
  reset() forgets, timers and hooks left behind, saves and phases, races between orders, sounds never stopped, numbers
  that can go NaN, a guard testing the wrong thing), every lead verified before it is touched and written down with its
  verdict (docs/V30.0-E5C2-CODEREVIEW.md is the shape); and it drives the ADVANCE INTO the chapter from the one before (a
  probe that loads ?ch= fresh cannot see what the last chapter leaves behind: R50's F1, a dead hook of e5c1's unhooking
  e5c2's world, lived only there). (v30.0, R50) A FIX IS PROVED THE SAME WAY: R79's Spirit Vision fix (16 Dec) was checked on
  ?ch= starts only, and every player entering from the chapter before still heard nothing (R31, 20 Dec: the engine kept the last
  chapter's declaration; tools/probes/visionadvance.mjs enters each pair as a player does). (v33.0, R31)
- A REAL PLACE KEEPS ITS REAL NAMES, AND A STREET HAS ITS PEOPLE ("What the hell is even kemuning? Use a real station name,
  make it look more singapore. And the street outside dont even look like singapore. And why are there totally no people
  outside at all? Dont generate any new person models outside, use existing ones.", 5 Dec 2026, R49): a station, a road, a
  bus stop in Singapore carries a real one's name and its real look (its languages, its code; still no operator's or
  brand's mark, v9.3, which never covered a place's name); a street is never left empty: people outside are made from
  bodies the game already has (their lighter files, declared with where the player met each), never generated for it.
  Words drawn into the world in Chinese or Tamil are drawn here into a picture, never left to a phone's fonts. (v30.0, R49)
- THE HUD IS ONE DYNAMIC LAYOUT, NEVER A FIX AIMED AT ONE PHONE ("the UI endgame is to make all ui elements size and layout and placement completely and
  fully dynamic and responsive to all kinds of scenarios with a powerful collision and clipping logic ... regardless of phones, browsers or dekstop at all possible
  kinds of resolutions and aspect ratio , landscape or portrait ... even in the most extreme edge case"; his fear, "whether doing so will break many things silently until
  i find out by myself"; R81 to R111 of docs/V30.0-E5C2-PLAN.md). THE WHOLE LAW, with what every build of it taught, is docs/HUD-LAYOUT-PLAN.md section 11, READ BEFORE
  the HUD, a window or the stylesheet is touched. Its bones: (1) shell.html is written at full size, never for a phone: one scale worked out from the page as it is
  makes every length (tools/hud/unitize.py, main.js `hudScaleSet`); how much it gives and its floor, a finger's 0.75, are HIS picks. (2) A HUD thing is a ROW of
  `src/hudlayout.json`, placed by one logic that measures what is really drawn; a collision found is mended there, never by a rule about two things. (3) A window is
  fitted to its page by measure, no sentence under 11 px; a short form is taken by measure, never by a page's name. (4) A thing is placed before it is first drawn and
  does not move after. (5) A new thing, state or window goes into the net (tools/hud) the day it is written; a change is proved against a baseline of the build before
  it, case by case, and one unexplained difference refuses it. (6) What is seen in a picture is said the moment it is seen. (v30.0)
- A PICK IS ASKED OF HIM AS CHOICES TO TAP, NEVER AS A PAGE TO READ ("Im not gonna read through all of them, give me
  options to press here", 7 Dec 2026, R90, of thirteen lesson-card drafts sent as a page with "reply with the numbers"):
  what is his to choose goes to him in the conversation as options he can press (the question tool), each one short: the
  thing and why in a line; a first question that lets him take the lot in one tap, and a tick list only if he asks to go
  through them. The page of detail may exist beside it; it is never the way he answers. (v30.0, R90) AND NO REPORT ENDS IN QUESTIONS HE HAS TO TYPE ANSWERS TO ("You expect me to type my reply to so many questions from you?", 24 Dec 2026,
  R182 of docs/V33.0-E5C5-PLAN.md): what I can decide I decide and say; what only he can settle is one tap, one at a time. (v34.0, R182)
- THE THREE STAT BARS ARE COMPACT ON EVERY PHONE ("I think for all phones across all mobile browsers across all mobile OS,
  can all use the compact version of 'sanity, awareness, wisdom' hud layout across both landscape and portrait
  orientation. Rationale is all phones are space constraint.", 9 Dec 2026, R100 of docs/V30.0-E5C2-PLAN.md): one line a
  row (the mark, the name, the bar, the number) on every phone, upright and turned sideways, in every browser, whatever
  the measure says (the registry's `phone`; main.js `hudPhone`: its main pointer a finger, the page's shorter side
  under 600 px; until build 40 the test also asked "no hover", which every Samsung phone answers wrongly: the rule
  below). A tablet and a desktop keep the full rows unless the measure gives them the short form (R99). The
  three bars start and end on one line in a box of any width (`even`, main.js `hudFormEven`: one bar width worked out
  from the fullest row): the first cut pushed the AWARENESS row out to the right on every phone width but his own
  page's, seen in its own pictures before it went anywhere. (v30.0, R100) The names and numbers carry a close dark
  edge with a soft fall-off, so they read over a bright ceiling (his tap "Only the dark edge", 9 Dec 2026, R101, of
  three looks put to him); the heartbeat line beside SANITY and the party tile's small title stay as they are: closed
  at his word, never asked again. (v30.0, R101)
- A PHONE IS TOLD BY ITS POINTER, NEVER BY WHETHER IT SAYS IT CAN HOVER ("Why does it still look like this on Samsung
  browser", 9 Dec 2026, R102 of docs/V30.0-E5C2-PLAN.md, with a screenshot of his Samsung phone still drawing the tall
  stat rows and the desktop's big subtitle). The game's one phone test was "(hover:none) and (pointer:coarse)"; a
  Samsung touchscreen tells Android it is a touchpad too, so Chromium on EVERY Samsung phone answers "can hover" for a
  finger, and none was given the phone's subtitle (builds 21 to 39) or the compact rows (build 39). The fault was mine,
  and no lab picture could see it: every lab phone answers as an honest one does. So: (1) "a phone or a tablet" is ONE
  answer, main.js `touchFirst()`: its main pointer is a finger (`PHONE_Q`, the same words on shell.html's one phone
  block), with a net under it for a mobile browser wrong about its pointer as well (`touchNetSync`: a touch screen, a
  browser that calls itself mobile, no real mouse); a new phone-only rule asks that answer, never a media query of its
  own about hovering. (2) A FEATURE THAT ASKS THE BROWSER WHAT KIND OF DEVICE IT IS gets a probe that gives the page the
  answers a real device gives (tools/hud/phonetest.mjs: Blink's own settings, no faked matchMedia), the day it is
  written; it is the HUD harness's fifth check. (3) A REPRODUCTION IS ONE ONLY WHEN IT MATCHES HIS PICTURE IN
  EVERYTHING: my first had key labels and a volume slider his screenshot has not (a desktop wearing a Samsung name),
  and what his picture lacked was itself the evidence of what his phone answers. (4) What only his device can say (a
  real Samsung Internet, a real Safari) is asked of him in one line, with `?diag`, whose "Phone test" row says what the
  browser answers and what the game made of it. (v30.0, R102) SINCE BUILD 41 (R103 to R109, the rule below): the pointer is
  the first of several signs, never the only one; and the mouse's own test (FINE_PTR) is never true on a device the game
  treats as a phone.
- EVERY SAMSUNG BROWSER IS A PHONE, AND NONE MAY ESCAPE ("To play it safe, as long as it is samsung it should be treated
  a s a phone. No one is going to play this on a tv, and dex is a useless trash"; "You should be much more aggressive in
  covering samsung browsers in all possible scenarios that will escape detection"; "No samsung browsers can escape, catch
  them all", 9 Dec 2026, R105 to R107 of docs/V30.0-E5C2-PLAN.md; R103 before them: "Why didn't your browser detection use
  user agent, or some other way more reliable techniques?", and R104, his link to Samsung's own page on its browser's
  name). (1) A Samsung browser, or any browser on a Samsung device, is a phone to the game whatever it says of its
  pointer, its screen or itself, DeX, Windows and television included: main.js `SAM` and `samsungAny()`, known by ANY of
  four signs (the name's "SamsungBrowser"; a client-hint brand with "Samsung" in it; a Samsung model in the name; the
  model asked of the client hints), at the top of EVERY question the game asks about its device. (2) A DEVICE IS KNOWN
  BY MORE THAN ONE SIGN, each covering where another fails: its pointer first (the device's own answer, right where a
  name is not: an iPad calls itself a Mac, a phone asked for the "desktop site" a desktop); then its name (client
  hints' `mobile`, "Mobile", "Android": a touch screen in a browser that calls itself mobile is a phone whatever it
  says of its pointer); then a real finger on a device with no real mouse (`touchNetWant`). (3) EVERY PLACE THE GAME
  DECIDES "A PHONE OR NOT" IS LISTED FROM THE SOURCE before one more is written, and a new one asks `touchFirst()` or
  `samsungAny()`, never a media query of its own: R106's audit found the one that could still let a phone escape,
  FINE_PTR ("it hovers with a fine pointer"), which would have given a phone the pointer lock that swallows its taps;
  the lock and the mouse's extras (key labels, the volume slider) are never given to a device the game treats as a
  phone (`tryLock`, `finePtrSync`). (4) WHEN HE SENDS A SOURCE IT IS READ AT ONCE, WHOLE: Samsung's page found two
  faults of mine before they went anywhere (the word "SamsungBrowser" counted as "mobile", and it is also Samsung's
  Windows browser's name). WHERE A SOURCE AND HIS RULING DISAGREE (the page says the brand must never mean a phone),
  HIS RULING STANDS and its cost is said to him once (Samsung's browser on a Windows PC or a DeX desk gets the phone's
  subtitle and no key labels; a mouse still looks and clicks). Proved by tools/hud/phonetest.mjs: every form of a
  Samsung with its worst answers, another maker's phone, a phone hiding its name, a touch laptop, a desktop. (v30.0,
  R103 to R107)
- AGENTS WORK AS THE WORKFLOW SAYS (points 3 and 4 above; docs/WORKFLOW.md sections 3, 6 and 7): his R117, R158 to R160, R213 to R220 and R226 of
  docs/V33.0-E5C5-PLAN.md ("Spawn as many agents as possible working in parallel, all on opus 5.6 max effort, with proper full context and all md amd rules
  provided to them just like what you have access to"; "Dont u need to review each agent's code and work too"). They stand over his "No helpers, I do it all" of 30 Nov
  and 4 Dec 2026, kept with its story in docs/HISTORY.md, "Rules replaced". What stays of it: no agent's work is ever taken on its word, and the judgement of a
  body, a picture, a line or a direction is mine, with the plan in hand. (v34.0, R226)
- e5c4 (14 Dec 2026: S1·19, the tree near Old Changi Hospital) IS PLANNED WITH ITS DIRECTION FIRST AND GOES LIVE ONCE, WHOLE
  ("Write the full build plan for the next chapter including the overall creative direction and storytelling direction
  as you recent chapter has been mostly substandard crap"; then his tap "Build it, show me when whole", of four choices,
  R1 and R2 of docs/V32.0-E5C4-PLAN.md). A chapter's plan says how each scene should feel, look and sound, what each
  scene is for, and how its game works as rules, BEFORE anything is built (its §4, §5, §9); the chapter is built from its
  tracker, docs/V32.0-E5C4-BUILD.md, saved by commits at every checkpoint, and deployed for the first time only when
  every scene is directed, voiced and scored, the game playable to every ending, and every check of its §17 has run
  (each one a fault he found in e5c3), on a phone and a desktop. His stated exception to "deploy at once" for a NEW
  chapter's first build; a fix or an ask on a chapter already live still goes out at once. (v32.0, R1/R2) HE CALLED ITS DEPLOY HIMSELF during M9 (16 Dec 2026, R64: "Deploy now"): build 99 went live
then, and the checks still to run ran on the live build: his word on a deploy stands over this rule's wait. SINCE HIS R37 (14 Dec
  2026: "Keep going, dont stop and dont ask me anymore questions, just keep doing it continuously until it is all done,
  and until the entire chapter is all done."): NO QUESTION IS PUT TO HIM AND NO TURN WAITS ON HIM until e5c4 is whole.
  Every choice is made on a stated default, written into the tracker as it is made, and told in the chapter's final
  report; a turn ends only with a wake-up already scheduled, and its message reports, never asks. (v32.0, R37)
- A CHAPTER'S GAME IS A KNOWN, LOVED GAME MADE THE CHAPTER'S OWN ("Im asking you to consider all kinds of game genres and how
  you can adapt it to this chapter. So far we had a counterstrike fps in the army chapter, we had final fantasy, what else
  can you think of"; "And we also had a guitar hero like game in the darren chapter. See how creative i am at thinking of
  these fun ideas?"; before them: "unique, fun, and creative with super high production quality and cinematic feel ...
  an entirely new minigame gameplay that will amaze and impress players", 14 Dec 2026, R8, R9 and R11 of
  docs/V32.0-E5C4-PLAN.md, after four games invented from nothing were put to him: "These are all crap"). A chapter's
  main game starts from a GENRE players already love (his three: a first-person shooter for the range, a party battle for
  the nine Prai, a note-highway rhythm game for the tug of war) and is fitted to the story, never a mechanic invented
  from nothing; the breadth of genres is considered and the strongest put to him; it is then built as a mode of its own
  at the standard of episode 4 chapter 5's fight (its lens, HUD, effects, sound, film moments). (v32.0, R8/R9/R11)
- A SPIRIT IS NEVER A CLEAN, EVENLY LIT MODEL, AND A GAME'S OWN HUD IS DESIGNED ("The ghosts dont look ghostly or scary
  enough, and the hud ui looks so bad, cant you polish it to look better? This is the best you can do?", 15 Dec 2026, R41
  of docs/V32.0-E5C4-PLAN.md, of four clean models stood in a night road and of thin plain circles, a flat bar and dots).
  A ghost drawn in play has a look of its own, laid by a shader on its own paint (less of the place's light and none of
  its colour, its own cold light, a light along its edges, its feet coming out of nothing, eyes), each number set from
  pictures at several strengths without a rebuild (tools/probes/e5c4spirit.mjs is the shape) and judged in the game's
  own pictures near, far and at its face, a phone and a desktop. The living beside it are lit by the place they stand
  in: painted light falls on the ground only, so a person lit by the sky's lights alone looks lit by a flash at night
  (the lamps' light is laid on the people too: c_cast.js NIGHT54). A game's own HUD (its marks, gauges, counts and
  buttons) is designed and drawn, first alone on a page (masters/v32.0/hud/), never left as placeholder circles and
  bars; a mark frames its target and is sized as a mark, never as the thing it is on. (v32.0, R41)
- EVERY PIECE IS JUDGED FOR WHAT IT MEANS AND HOW IT LOOKS, NOT ONLY WHETHER IT IS BROKEN ("Why is it white smoke? Does this
  make sense to you? And why it looks so ugly", R57 to R61 of docs/V32.0-E5C4-PLAN.md). Before anything is built on, two answers
  are written in the tracker: what is it in the story, and does its look say that (white is holy light, gold Pho's and the
  player's breath, a spirit's own is dark); and does it look like a finished game. Every picture is read for both. (v32.0)
- A CHOICE PUT TO HIM IS ONE QUESTION AT A TIME, AND A LONG ANSWER IS ASKED AS AN ORDINARY MESSAGE ("I typed so much, why
  did it disappear", 14 Dec 2026, R14: twelve genres were put to him as three questions in one choice; one tick came
  back and nothing of the long answer he typed into it). Taps are for a pick among a few short options; where he is
  likely to write (his own idea, a design, a correction), he is asked to write it as a normal message, which is saved
  the moment it arrives. Never three questions in one choice. (v32.0, R14)
- A REAL PLACE THE STORY GOES TO LOOKS EXACTLY LIKE THE REAL THING ("When you actually get to the old changi hospital part,
  it needs to look exactly like the real thing, not only the outside but also the inside, if the gameplay involves being
  inside the building, it needs to look exactly like it", 14 Dec 2026, R7): v26.0's standard for his own photographs
  holds for a real place he has no photographs of, with public photographs as the measure (described with their
  sources, never committed): each view the game has of it is taken again in the game from where the real one was taken
  and laid beside it, full size, every difference closed or put to him; a part played inside is held to the same. (v32.0, R7)
- THE OUTDOORS IS A FINISHED PLACE BEFORE IT IS CALLED ONE ("Do you see how incomplete your road and outdoor environment
  looks like", 14 Dec 2026, R6, of a road I had written down as reading "as a real night road"): an outdoor set is
  photographed every 20 m in four directions on a phone and a desktop and read against a WRITTEN LIST of what the real
  kind of place has (its sky, its far lights and depth on every side, its small street things, its plants' quality
  close up, how its night is lit); what is missing is listed in the tracker and built; nothing is called real from a
  few chosen views. (v32.0, R6)
- THERE IS ALWAYS MUSIC ("And i already complained before that this whole freaking chapter has no music, it is too silent ,
  where is the background music? There must always be some music at any point in this chapter. Seriously how many times must
  i say this", 12 Dec 2026, R56 of docs/V31.0-E5C3-PLAN.md; R26 before it): every moment of a chapter, play and film alike,
  has music under it. Each play phase's beds carry a music bed, never a room tone alone (e5c3 had none after the knock and
  none under the lobby's question once the lift's note had died); every film's music covers it from its first second to its
  last, lengthened from its own body where the film grows (the encoder's splice, in the cut piece's own seconds); a film's
  end hands over to play's music as a fade, never a gap. Checked before a build: voicescan's stretches with only beds
  ("NO CUE") are faults, and every play phase is listed with the music it plays. (v31.0, R56) AND IT IS HEARD ("The background music is all too
  soft", 12 Dec 2026, R58): present is not enough. Measured as the game plays it, through a phone's band (two 150 Hz
  high-passes) by tools/probes/mixrender.mjs (each film rendered through the game's own buses, its duck and its limiter):
  the music with nobody speaking at about -19 to -21 dBFS, never the -25 to -34 build 33 had; EACH LINE 10 dB or more over
  everything under it (the chapter's own deeper duck, `mix.duck`, where the music needs it); NOTHING OVER FULL SCALE (the
  chapter's limiter, `mix.limit`); every effect within 6 dB of the music it lands on. A music file is made louder by its
  average under the numpy limiter (encode.py `gain`), never by a cue over 1. (v31.0, R58)
- WHAT HE HAS ASKED ONCE IS DONE EVERYWHERE IT APPLIES, WITHOUT HIS PROMPTING ("Why did i have to keep promoting you? Why werent
  you able to do it all on your own?", R57, after R52 to R56 came one by one about endings C and D). Before an ending ships
  it is read as a story by v21.30's test (what he does, how it is answered, what it costs, what he understands, said through
  to its last line, never stopping on a quoted lesson); a take that carries a feeling (a groan, a cry, a shout) is picked by
  its measured strain (voiced length, pitch held up and moving, brightness: R52's groan), never by the house rule's tighter
  read alone; a room the story calls frightening is designed for fear (its light, its sound, something moving, something
  glimpsed), not only darkened; a fault he names in one ending (a groan, a cut, a silence) is looked for in every other
  before the build. (v31.0, R57)
- HOW A FILM IS MADE, FROM THE FINALE ON (his R51 to R106 of docs/V33.0-E5C5-PLAN.md, 21 and 22 Dec 2026: "I'm tired of having to
  keep teaching you one by one. I dont have the time to keep doing that, you need to re review everything and see where can be
  creatively improved", R89). Every one of these is looked for in EVERY film before it ships, unasked:
  THE LENS: wide, close, over a shoulder, from far off with both people in the picture, each picked for what it says ("You can vary
  between wide shots, close ups, all kinds of framing, zoomed out shots, showing both characters from a distance etc. in a way that
  makes complete cinematic creative sense. Right now its all straight on framing that is really bad", R85), a slow push in where the
  drama is (R89), every move eased at both ends (R78); a film's lens is stepped 30 times a second and every jump listed
  (tools/lab/jerkall.py: it found a jump before EVERY cut that no picture showed). The study: docs/V33.0-E5C5-SHOTS.md.
  THE BODIES: nobody snaps from one pose, turn or place to another, in a film, in play or where one gives way to the other (R87, R91:
  one rule, c_yfilm.js blendOf); a neck hardly moves, a head turns a little and slowly (R75); a walk is unhurried and natural (R93);
  someone beside the player turns, eased, to what he touches (R101); two people side by side are thoughtful, never gazing at each
  other (R76, R37). A door, a pillar or a wall through a body or a car is measured, not spotted (R87: tools/lab/doorclip.py).
  THE FACES live: lips from the voice itself, blinks, feeling eased in and out at a natural speed (R71, R74; tools/face,
  masters/v33.0/people/faces.sh), and each face has its own soft light, or it is the darkest thing in the picture.
  THE TALK is whole, as people talk, with nothing skipped that the listener needs ("the dialogues seem too cut and short. In real life
  people dont speak like that, and it seems to jump through alot of missing context", R96; "very mechanical and robotic ... the verbal
  content", R97), and no past is made up for anyone ("There is no need to fabricate those fake background story details", R55).
  THE LOGIC of every line, label and message is read against what has just happened ("There is no need for cheryl to say checked in
  safely when they literally walked up the room together, how did this pass your logic?", R83, R84).
  EVERY PRESS IS ANSWERED, right or wrong, by sight, sound and shake (R99), and a rhythm game asks for the rhythm: hits and misses,
  timing, never won by tapping fast (R90: the echo kind's `strict`). A TITLE CARD stands on black, as every chapter's (R92).
  AND THE WORK GOES SIDE BY SIDE (R63, R106: "Can you try to parallelize your work when you are waiting on something?"): what can run
  without me runs in the background with the next piece going on beside it. (v33.0, R51 to R106)
- EVERY BUILD'S FILMS ARE STEPPED FRAME BY FRAME BEFORE IT IS SENT, AND THE DEPLOY REFUSES A BUILD THAT WAS NOT ("Im tired of repeating the same shit again and again, why cant
  you fucking make it a sop to check for these sort of jerking problems? And the pillar still clips through the entire taxi that is still unfixed", 22 Dec 2026, R112 of
  docs/V33.0-E5C5-PLAN.md; R107 and R111 before it, of bodies shaking in the taxi, which were my own "nobody snaps" rule of build 152). THE STANDING MOTION CHECK,
  tools/filmcheck (its README says how): `ENC_DIST=<the build> sh tools/bslot.sh node tools/filmcheck/filmcheck.mjs` opens the built chapter and steps every film thirty times a
  second with nothing drawn, as the game plays it (a quick moment's slowed clock included), about three minutes; it reads the lens, every head, hips, hand and foot, the taxi,
  the doors, and lists what a viewer would see: a lens that jumps, a body that snaps, trembles, glides or spins, someone in a wall, a door or the car, the two of them nearer
  than 1.2 m, the lens left off its mount as a film ends. MEANT moments are named one by one with their reason (allow.json), KNOWN ones may only shrink (baseline.json), anything
  else is NEW: no pass is written and `tools/netlifydeploy.py` does not send the build (`--no-filmcheck` only at his own "deploy now"). A new chapter with films gets its own
  FILMS table in page.js the day its first film exists. WHAT THE FIRST DAY TAUGHT: (1) the thing he names is looked for among EVERYTHING on the way, never among the things I
  thought of (the "pillar" was a street lamp post on the kerb: I had measured the porch's four columns three times); (2) a fix of mine is run through the check before it is
  believed: three of that day's own rules (a hips-speed rule, a root rule, a place rule) each put a new hitch into a film and each was caught on the next run; (3) a check
  that can be silently skipped is no check: five runs read "no fault" for whole films because the taxi's cabin was merely drawn, so every gate inside the check is on what
  the film says that frame, never on leftover state; (4) what a film adds to the camera it sets, never adds (`camera.position.y +=` in the first glimpse left the lens up to
  1.3 m high for the rest of the sitting, live from build 121 to 154): a film's frame begins with the lens on its mount, and the check reads that it ends there; (5) A FAULT OF A KIND HE HAS NAMED IS NEVER LEFT ON THE KNOWN LIST (a body in a thing, the two too near, a snap): her 2.6 cm in the wardrobe was on it, build 155 went
  live, and he found it the same day (R118: "When cheryl exits the room, she clips into her room's cupboard"). The check reads the posed SKIN against every solid since (three points a centimetre inside), the distance by his own words (a metre and a half
  where both walk), and each ending as it plays with the first choice's mark as well. (v33.0, R112, R118)

- A FACE NEVER DROPS AND ITS EYES NEVER TWITCH, IN ANY SCENE OF ANY CHAPTER ("Are the eyeball and lashes fixes always on and consistent throughout the entire chapter and every cutscene?"; "Sonetimes the eyes and
  iris and the white glitter in the eyes of both characters seem to randomly twitch and move rapidly left to right or right to left ... How to fix it in a way that works across all scenes automatically and in future
  chapters?", 23 Dec 2026): a face large enough to be read is always the full body's; one place lays every eye (c_zface.js eyesGo): it goes once, eased, when what the person looks at is really elsewhere, then rests; never a
  random dart, never a target let go or changed in a step. A later chapter with a moving face takes that code as it is, and its films are read by the motion check's kind `face`, which stops the build. (v33.0, R167, R169)
- A NEW PERSON'S FACE IS MADE BY ONE COMMAND AND PASSED BY ONE CHECK ("Will these learnings apply automatically to future models and chapters? So that i dont have to go through the same shit everytime we do a new
  chapter?", 23 Dec 2026): `sh tools/face/newface.sh <key> <body .glb> --man|--woman --work <folder>` takes a body straight from Meshy and brings its eyes, lids, lashes, brows, nostrils and mouth to his own picks for
  Zavier, no number set by hand; `sh tools/face/facecheck <file>` passes or refuses it by 38 limits, each a fault once named; chaptertest fails a face that never passed; the moving face is the engine's (docs/FACE-STANDARD.md section 5).
  A target changes only on his word, in tools/face/standard.json, and the next face follows. A face is still looked at full size in the game before it goes to him. (v33.0, R166)
- MASTER ZAVIER'S FACE IS CALM ("Zavier's facial animations should be more neutral, calm, pensive and not too expressive, but still reactive in small ways", 24 Dec 2026, R184 of docs/V33.0-E5C5-PLAN.md): wherever his face is seen, at
  rest and thoughtful, the feeling there but held, answering what is said in small ways only (a lid, a glance down, a breath of the brow); never a grin, a brow flung up, an open show of fear. Others keep faces of their own. (v34.0, R184)
- A FACE IS STILL AND ITS EYES ARE OPEN ("Cheryl's eyes are always half closed all the time and overly twitchy and overly dramatic. Zavier's eyes also have that problem plus he keeps emoting for no good reason ... a smirk and smug for no
  reason"; "you need to ease the facial expressions they are extremely rigid and stiff looking"; "the lips dont match and sync the voices", 24 Dec 2026, R185 to R187): nothing on a face moves unless something in the story moves it; it comes
  slowly, is small, and stays; never one side of a mouth; lips made from every sound of every word (tools/face/voice/lips.py) and kept in time by the sound's own clock. The motion check stops a build whose faces fail it. (v34.0, R185 to R187)
- I NEVER GENERATE AN AI VIDEO FOR THE GAME ("I dont want our films to be ai videos"; "If i provided a video, thats fine. Im just saying you should not generate ai videos yourself", 24 Dec 2026, R192 to R194). (v34.0)
- HIGGSFIELD'S RENTED GRAPHICS CARDS ARE FOR THE HEAVY WORK ("I topped up my higgsfield. Use higgsfield for its gpu renting", 24 Dec 2026, R189): what this machine cannot do (a big model run, a light bake, a render) is done there, its price said. (v34.0, R189) "Rent the cheapest gpu" and "Stop asking me for permission, just do it" (R203, R204): the L40S, switched on and off as the work needs, no question each time, the cost written in docs/V34.0-GPU-LOG.md and told.
- HIS CHARACTERS ARE NEVER REBUILT UNASKED ("What the hell are you doing? I didnt ask you to rebuild the characters", 24 Dec 2026, R200, when an ask for better facial ANIMATION was answered with new heads and hair): how a thing moves is mended on the thing as it is; a new face, body, hair or skin only when he asks for one. (v34.0, R200)
- WHAT A LEVEL NEEDS IS MINE TO FIND OUT, WHOLE ("Im tired of having to think for you ... it should have been your job to find out what you need to make things at that level", 24 Dec 2026, R199): before the first build, not after his next complaint. (v34.0, R199)
- WHAT IS DONE TO AN OLDER CHAPTER MUST CLEARLY BEAT WHAT IS THERE ("you need to be very careful not to break anything, and be sure the framings are perfect on mobile and desktop and careful to check for issues with how it all looks. Whatever you do for the older chapters need to be
  clearly superior and better to what currently exists, which is carefully curated and done with my taste, so you need to surpass it clearly", 24 Dec 2026, R240): each change laid beside the old one, phone and desktop, before a judge who does not know which is new; a tie or a doubt keeps the old one; his picks (a line, a look,
  a shot, a sound) are never undone in passing; the chapter is played through to every ending before and after. AND NOTHING IS REMOVED ("You should not remove or delete anything from the older chapters, but you can add to them"; "you can add more things or new things or improve, enhance, refine, upgrade, but not delete or remove anything", R241, R242): every line, shot, beat, choice, game, prop, person and sound there now is there after; what is made is added. Tracker: docs/V35.0-ALL-CHAPTERS-PLAN.md. (v35.0, R238 to R242)
- WHAT HE WOULD NOT SEE AT A GLANCE, PLAYING ON HIS PHONE, IS NOT MADE ("I barely see any improvements"; "Why waste time if its just such imperceptible differences? You are wasting the gpu time", 28 Dec 2026, R297 and R298 of docs/V33.0-E5C5-PLAN.md, after a day in which a village was cut three times over while every scene that was live was still shot the old way): a judge with two pictures side by side finds a winner in things nobody sees in play, so a won pair is no reason to make more of the same. Before a piece is begun: would he notice it, playing, untold? If not, it is not begun. What he sees comes first: scenes shot from new places, Master Zavier in them, faces that speak, people who move; AND EACH SCENE GOES LIVE BY ITSELF the moment it clearly beats the live one, never held for its chapter. The rented machine is on only while such a scene is drawn or filmed on it. (v35.0, R297/R298)
- WHAT MAKES THE FINALE A FILM GOES INTO EVERY OLDER CHAPTER, ITS TALK FIRST ("ep 5 chp 5 works and feels like until dawn is because i asked for fuller dialogue to feel more like a movie"; "You need to figure out everything in ep 5 chp 5 that made it feel like a movie and like until dawn, and apply the same to all previous chapters ... But it should not change the mechanics or gameplay of older chapters. I dont need that moth butterfly thing in older chapters", 28 Dec 2026, R300 and R301 of docs/V33.0-E5C5-PLAN.md): the twelve things and the count of every chapter are docs/V35.0-WHAT-MAKES-A-FILM.md, READ BEFORE an older chapter is touched: whole conversations written before one camera is placed, scenes with time in them, Master Zavier seen, somebody with him who feels it, ordinary life first, no holes, fear held back, what happens stays on people. No older chapter's game or mechanics change; the moth stays the finale's. (v35.0, R300/R301)
- HIS CAMERAS ARE HIS, IN EVERY OLDER CHAPTER ("I think the only way to improve older chapters is to upgrade the visuals without touching or changing the camera framing, shots and angles and what has been decided before. Afterall, those shots and framing were all decided by me ,based on my own taste, with many hours invested in deciding them. Your sloppy work cannot match my human taste", 28 Dec 2026, R307 of docs/V33.0-E5C5-PLAN.md, after two openings shot again were "horrifying"): no shot, cut, angle, lens, move or timing of a film from chapter 1 to episode 5 chapter 4 is ever changed, and no words added to one; only what is INSIDE his pictures is made better: faces, bodies and poses, light and graphics, depth of field and motion blur, things built in code replaced by better models that fit the scene, whatever else makes the same picture clearly better. It stands over every ask before it here that says more (R291, R295, R300 to R302). PROVED, never trusted: tools/lens/his.mjs steps every film of an older chapter against the cameras kept of his (docs/lens/his) and stops a build that moved one. THE MEASURE IS THE FINALE ("Ep 5 chp 5 feels like a modern high quality game ... all the older chapters suddenly feels like old 2000s game", R308). HIS ONE EXCEPTION SO FAR, THE GOLDEN MILE'S OPENING (e3c3, 1 Jan 2027: "the cutscene camera movements on both mobile and desktop is pretty clunky, abrupt, awkward. Can you improve it or revamp it, so that it better shows off all the work we've done? ... it should still have a proper cinematic and storytelling flow and purpose", R398): a film is shot again only where he asks for that film, his words laid in docs/lens/his/asked.json, and then as ONE JOURNEY WITH A REASON FOR EVERY MOVE: nothing begins or ends by itself, no black between places, somebody in it whose way it is, no turn faster than 37 degrees a second, and the whole of it filmed on a real chip and read picture by picture (a lens through a bus's post and a hole in the sky were seen nowhere else). (v35.0, R307, R308, R398)
- A REAL PLACE IS MADE FROM REAL PHOTOGRAPHS OF IT, AND WHAT CODE DRAWS BADLY BECOMES A REAL MODEL ("I suggest you compare to some real photos"; "Still looks like a 2000s game"; "better to replace them with real models that are better"; "Get the free models first before trying to spend credits on meshy"; "Make sure they are credited properly"; "The props you choose, if its a bus, must fit the singapore bus look"; "Consider if your props all fit the singapore context", 29 Dec 2026, R320 to R333 of docs/V33.0-E5C5-PLAN.md): photographs are found and looked at before anything is built, his own first; a place is modelled as a STAGE (tools/stage/README.md: Blender in the game's metres, its light followed once and laid on), seen from where his shots stand, street level above all; a thing is a free real model before a Meshy one (tools/stage: find, fetch, prepare), named with its maker in src/props/credits.json, which the build holds every file against; and each is held against Singapore: a bus has its doors on the left. What it stands for is laid aside, never taken out. (v35.0, R320 to R333)
- EVERY SCENE IS LIT AS A FILM IS, AND ITS NEW LIGHT IS SEEN AT A GLANCE OR NOT MADE ("Cant you add more atmsopheric lighting to elevate the look? Like a wong kar wai movie. / This scene can be improved so much more. Not just this, many other cutscenes from many other chapters"; "If the look is not significantly upgraded, you are just wasting time", 30 Dec 2026, R358 and R359 of docs/V33.0-E5C5-PLAN.md, after a night of matching the new light to the old brightness by numbers): a face with a lit side and an edge of light, soft pools and deeper shade, lamps that are seen, a little light in the air; scene by scene from his own shots, in its films and in play alike, his cameras untouched, AND WITHIN THE SCENE'S OWN COLOURS (R360, below). How: docs/V35.0-LIGHT-DESIGN.md (tools/place/gaffer.py, src/place/gaffer.mjs). What is written on a screen or a page stays readable. (v35.0, R358/R359)
- A SCENE KEEPS THE COLOURS, THE HOUR AND THE BRIGHTNESS HE GAVE IT ("Now you are trying way too hard with these weird lighting and colour. Some chapters look completely off from what i intended", 30 Dec 2026, R360, after I had given all 24 chapters teal, red and amber light of my own and made most of them darker: 377 of 1,026 moments still stood near his): only the SHAPE of new light is mine (a pool, a shade beside it, a face's lit side); its level and its colour are his, place by place, film by film, taken from HIS OWN GAME BEFORE ANY LIGHT OF MINE (build 257, 26 Dec 2026), never from what is live: my earlier layers, live since build 287, had themselves turned chapter 2's brown room blue, chapter 4's dark flat bright and the cyclist's night pink, and I had measured against that. A wall, a floor, a cloth keeps the colour he gave it to the point; a scan gives it grain only. Held by measure before a build, every photographed moment beside the same one of his: tools/place/true.py (lightness within 9, colour within 7, its strength 0.75 to 1.35), tools/place/hisfilm.py (each film of each place, room and faces apart). A look made for one scene he marked is never spread over the others. (v35.0, R360)
- NO LIGHT WITHOUT A LAMP ONE CAN SEE ("The lights you add just appear out of nowhere like this. Might as well install it as cove lights in the ceiling?"; "I dont know how this totally slipped past your review", 30 Dec 2026, R361 and R362, with a picture of ovals of light on two bare walls, live in build 299): a light in a room comes from his own lamps, the sun, the sky, or from a thing that is in the room and seen giving it (a tube, a cove's strip behind its board, a lamp on a post). A design's lamp with nothing to be seen lights no wall, floor or thing (tools/stage/filmpack.py holds it). And what I have seen wrong in a picture is mended before that picture's build goes out, never put on a list "for the next build": it was on my list as small, and it was the first thing he saw. (v35.0, R361/R362)
- THE PLACES THEMSELVES ARE MADE AGAIN ("Seriously the graphics in some of these chapters barely improved at all. I dont know how you spent all this time to barely improve anything. I said it must be a total upgrade, even in buildings, floor, wall, environments, objects, props, etc", 30 Dec 2026, R363): a day of matching light and colour is a day he cannot see. A place of an older chapter is worked on until HIS SHOT of it, laid beside his own of 26 December, is plainly another game at a glance: its buildings modelled from real photographs, its ground, walls and floors, what stands in it, by real models. Light and colour are then followed by the tools, and take no time of their own. The places, worst first: docs/V35.0-NOW.md, "THE TOTAL UPGRADE". (v35.0, R363)
- NOBODY IS BURNT TO WHITE ("Why some screenshots the faces and body of certain characters get so blown out and become totally white and bright?", 30 Dec 2026, R355): a generated body's skin is painted about twice as pale as real skin, so in good light it burns; every face in a round of pictures is measured against live (tools/place/faces.py) before a build. (v35.0, R355)
- A FAULT HE MARKS IS THAT FAULT, AND NOTHING WIDER IS DONE FOR IT; EVERY POOL OF LIGHT HAS ITS LAMP ("Fucking use your brain, i circled in red for you specifically. If i wanted to remove entirely i wouldn't have sent a fucking screenshot. Fucking learn the rationale behind what i ask", 30 Dec 2026, R364, after one curve of light on a wall with no lamp to it had been answered by taking the new light out of every chapter): what is marked is read for its reason, the reason is said back, and what is mended is that: the lamp is hung where its light falls (src/place/hang.json: 108 of them), a pool with nowhere for a lamp goes alone. (v35.0, R364)
- ONE STANDARD, WRITTEN WITH ITS NUMBERS, AND HELD TO THE END ("Fucking make the lights and illumination like a aaa game. Fucking research and learn. Stop fucking around with new directions all the time and landing nowhere. What does it really take to make the graphics next gen?"; "What about material shading, pbr, texture on every object, prop, environment, wall, etc? ... Why am i the one teaching you all these"; "Why are there some object, models, props, characters, environments, with no shadows? Or ambient occlusion", R365 to R367): docs/V35.0-STANDARD.md (its sources: docs/research/V35.0-AAA-LIGHT.md). Shape, real materials with their relief, one lamp that leads a room and the rest quieter, soft shade under and inside everything, a shadow under everybody, all in the same place at once; no new direction is begun before it stands in all 24 chapters. (v35.0, R365 to R367)
- A SHADOW BELONGS TO WHOEVER THROWS IT, AND WHAT IS WORKED OUT BEFOREHAND IS PROVED IN MOTION ("The shadows system seems pretty glitchy and very quickly changes position or rotates in a very unnatural way when player is walking around the area"; "figure out if prebaked stuff becomes glitchy and flickering later on in live gameplay or movements or cutscenes", R371, R368): nothing of a shadow, a light or a shade is asked for from where the PLAYER stands; each person has their own, from the lamp over them, still while he walks. A build that touches light is walked round in every place (tools/place/shadowwalk.mjs) and its films looked at ten pictures a second beside his own (tools/gpu/steady.sh). (v35.0, R368, R371)
- THE LOADING DOES ALL THE PREPARING, IS MADE SHORTER BY CRAFT ALONE, AND ITS NUMBER IS TRUE ("it runs fast and then stays at 99% for a very long time in every chapter"; "find ways to improve the entire loading speed, without sacrificing or compromising anything ... I'm talking pure technical optimization"; "must not come at the expense of anything. Or resorting to any tricks or reducing or removing anything"; "The loading phase should take on as much work and preparation as possible, so that realtime gameplay can be as light and smooth and lag-free and stutter-free as possible", R372 to R375): the number goes by time (src/loadbar.mjs); a wait is shortened by order, by work done beside other work and by smaller parcels of the same thing, each proved the same to the pixel; nothing is left for play or a film to make (tools/gpu/latefirsts.mjs says what is), and nothing is thinned. (v35.0, R372 to R375)
- WHAT HAS WAITED LONGEST HAS A LANE OF ITS OWN ("You have alot of work and tasks and asks on your hands now. Are you sure you have a proper plan? And wont forget anything?"; "I think you have already forgotten many things i asked for", R376, R377, and he was right: moving faces, bodies, bare places had stood behind the light for days): the open list in its order stands at the top of docs/V35.0-NOW.md; an ask that has waited goes on beside the newest work, never after it, and every report says what is still waiting. (v35.0, R376, R377)
- A PLACE MADE ANEW IS MADE ANEW WHEREVER IT COMES BACK, AND NOTHING STANDS WHERE NOBODY WOULD PUT IT ("During the later flashbacks to this scene, make sure those flashbacks are also updated to this new look as well"; "why is there an annual calendar on the pillar of the hdb void deck? It does not make sense, its a public space", 1 Jan 2027, R396 of docs/V33.0-E5C5-PLAN.md): every later memory, flight and picture of a scene is listed from the source (who asks for that place, and every film that shows it) and changed with it, in the same build; and before a thing is hung or stood anywhere it is asked who would have put it there. (v35.0, R396)
- ONE NAME, ONE MEANING, IN THE RECIPES AS IN THE GAME; AND WHAT HE HAD IS COUNTED, NOT BELIEVED ("Why are there still such internal naming and labelling conflicts? What if there are still more undiscovered bugs, missing things, things that got accidentally removed or deleted or never appearing again due to these conflicts?", 1 Jan 2027, R397): a tool refuses a number that cannot be what its name says; two runs never share a folder; a check that counted nothing fails; and after a day that touched places, his own game of 26 December is held against today's thing by thing on the free machines (tools/place/censusfarm.sh, read by censusread.py). (v35.0, R397)
- THE LEAST USE OF HIS WEEK FOR THE MOST OF WHAT HE SEES ("You have already burnt 48% of my weekly usage in a single day. Now you need to do all of these work in the most efficient way possible while absolutely not sacrificing or compromising high stringent standards of quality", 28 Dec 2026, R309): alone, no helper, few large steps; what can be computed runs on the free machines without me; an improvement is built once as the engine's own and laid on every chapter; a report is a few short lines ("This is too much for me to digest", R306). (v35.0, R306, R309)
- A QUESTION FROM HIM IS ANSWERED, AND NOTHING IS STOPPED BECAUSE OF IT ("I didnt ask for them to be stopped right? I asked what was done?"; "Fucking hell you wasted the effort when i never told you to stop", 25 Dec 2026, R248 and R251 of docs/V33.0-E5C5-PLAN.md: he had asked where 67 % of his week's usage went, and I stopped nineteen agents and a machine): agents, machines and work go on as
  they were until HE says stop, slower or fewer. What a night will cost his weekly usage is told him BEFORE it begins, as with credits (twenty agents at the highest effort: about nine hundredths of the week an hour; one alone: under one). (v34.0, R248)
- I NEVER SCORE MY OWN PICTURES (from the video he sent, R201: docs/research/V34.0-VIDEO-BayOupeBCAU.md): a change that is seen goes, before and after, shuffled, to a fresh judge who does not know which is new; a loss is thrown away; motion is judged moving, filmed on the rented card. (v34.0, R201)
- VALUES COME FROM PEOPLE WHO DO IT, NEVER FROM MY GUESS ("Cant you research or find some sort of facial animations library or find for values that other developers or animators use to animate facial animations? Learn how
  others do it", 24 Dec 2026, R178 of docs/V33.0-E5C5-PLAN.md: every feeling's strength had been set by my eye, at a third of what actors do): before a craft's numbers are set (how strong, how fast, how far, how loud), what
  others measured, published or ship is looked up and written down with its source and licence, an open library is used where one exists, credited, and what stays mine is said to be mine. (v34.0, R178)
- A CRAFT I DO NOT KNOW IS RESEARCHED BEFORE IT IS TRIED AGAIN ("Man do you really have what it takes to do the eyelids properly? Do you need to research how its done? If you are
  clueless then you need to figure out how to get it done instead of keep brute forcing with your dumb ass brain"; "Why dont you search github too", 22 Dec 2026, R134 and R135 of
  docs/V33.0-E5C5-PLAN.md, after three cuts of a closing eyelid went to him, each worse). When a second try at a thing has failed, there is no third until how it is really done has been
  looked up (the craft's own sources, public projects on GitHub, the real thing studied), written down with its sources in docs/research, and the fault's causes measured apart (for a face:
  its paint alone, its light alone, its shape). Nothing of it goes to him before it is seen full size in the game. (v33.0, R134/R135)

### How the work is done and checked

- Measure first, before anything moves. (v8.4)
- A TEST CHECKS WHAT ITS AUTHOR THOUGHT OF: IT IS NOT A NET UNTIL IT IS MADE ONE ("Your automated tests are weak and prone
  to missing things"; "You need to figure out better ways that are 100% reliable. And also figuring out by reading code
  too.", 7 Dec 2026, R85 and R86 of docs/V30.0-E5C2-PLAN.md). "My tests passed" is never the proof for a change that can
  reach many screens or chapters. The ways that do not lean on foresight, used together (docs/HUD-LAYOUT-PLAN.md §3): the
  LIST of what is checked is taken from the source by a script, never written from memory; the code is READ, every rule
  for what it assumes of another; states and words are ENUMERATED (every state the stylesheet tests, every string the
  sheet holds), not sampled; two methods that must AGREE (what the numbers say, what is measured); the exact pixels
  before and after, so any difference is flagged whether or not anyone looked there; the net itself MEASURED by planted
  faults (the share it catches is its strength); the rule held by the game itself on the device where it can be; and
  what no lab here can run (a real Safari, a real Samsung Internet) said plainly and put on his phone by one tap. What
  "100 %" cannot mean (taste; an engine nobody ran) is said, never implied. (v30.0, R85/R86)
- A DEBUG ASKS WHAT NO PICTURE OF A STILL SHOWS AND NO SCAN OF THINGS AGAINST THINGS READS ("Its hilarious your
  comprehensive debugging always still end up with these bloody obvious issues", 11 Dec 2026, R19 of
  docs/V31.0-E5C3-PLAN.md, after a debug that missed a bar across every doorway, a man walking at a fifth of a player's
  pace, a player walking through him and his voice changing line to line). Every chapter's debug also: WALKS THE PLAYER
  INTO EVERY PERSON in play and stands in every walk's way (a person is solid and waits: e5c3desmond.mjs); MEASURES EVERY
  WALK'S PACE on the ground (a clamp that hides a measure reading nothing is a fault: an on-the-spot take is paced from its
  planted foot); PHOTOGRAPHS EVERY DOORWAY AND OPENING from where a player stands (a rail across an opening passes through
  nothing, so no clip scan sees it: e5c3doorway.mjs); and MEASURES EVERY SPEAKER AS ONE PERSON across his lines
  (tools/voiceid.py: eleven_v3 re-rolls a voice's character take by take; a cast voice whose lines read under about 0.4
  to one another, or far from the voice's own sample, is said again, eleven_v4 at stability 0.8 and similarity 0.9 held
  e5c3's Desmond). (v31.0, R19) The same for HIS OWN EYE IN A FILM ("why did the player suddenly fly at so fast speed when
  walking in the corridor to the room?", 13 Dec 2026, R59): a walking shot's keys are spread over the ground at a walker's
  pace, and every film that walks him is measured by its eye's place every 0.1 s (tools/probes/e5c3pace.mjs) before it
  ships: a walk 1.3 to 1.9 m/s, nothing faster but a cut or a blow. (v31.0, R59)
- A PROBE DOES NOT HANG, AND A RESTART LOSES NOTHING ("Look at how fragile your tests and probes are. And always stuck,
  reset, or crash through session resets, wasting my time", 7 Dec 2026, R87). A check that can run without booting a
  chapter does (the HUD lays out without the 3D world); every result is written to disk as it comes and a stopped run
  goes on from the next case; every case has a hard time limit and is counted "did not finish", never waited on; a tool
  that will be used again is COMMITTED the day it is written (tools/sheetgrid.py was rewritten twice in scratch folders
  that died); a probe that lays something in a chapter that also lays it is the only one laying it while it runs
  (capsizes read "no caption" under the fight's own line standing exactly right); and in a shell `a && b && (c) &` puts
  the WHOLE list in the background: a command that needs `b` done is not started on the next line. (v30.0, R87)
- Photograph it: numbers, probes and a plausible bounding box can all say yes while the frame is wrong; a fix is proven to
  change the picture (render it in red if need be) before it is reported. (v13.1)
- Verify a model by photographing each kind on its own, every clip, front and side, before wiring it in. (v6.17)
- Judge a model at the distance the player can walk up to, never only from a wide shot. (v5.31)
- Review on a phone at real size and pixel ratio (his only device): desktop and close-up previews miss the phone-only path
  and minified textures. (v5.11)
- A phone picture holding a window, panel, the HUD or a caption is taken at the phone's real CSS size (390 x 844), never
  twice it: windows lay out in CSS pixels, so at 780 x 1688 the decision's window stood half its real height and hid
  nothing, and Lersi Chin, hidden behind it on a real phone, passed every lab picture. A film frame with no window may be
  larger. (v25.5)
- A walk slowed or a path changed is photographed again through EVERY shot that watches it, not only those the ask named
  (the calmer pace asked for endings B and C left ending D's walk out a doorway and two slivers). (v25.5)
- A harness's "it built" counts the thing itself (the meshes drawn), never a shape of the scene graph (a healthy world of
  three groups failed `children.length > 3`). (v25.5)
- A cut changes what is looked at: a lens changing in one frame while the eye and its subject stay put is a jolt; every
  step framebounce lists is read by where the picture's subjects stand before and after, never by the numbers being whole
  (three such steps passed as cuts). (v25.5)
- A fit is given the EXTENT of what it must hold (a head's two sides as that eye sees it, a thing's corners), never its
  middle; the drawn thing's own extent on screen is measured after (the master's face held at 0.84 of a phone's
  half-width, as asked, his head drawn out to 1.03). (v25.5)
- A sentence written down as his is found in his own message first (two records quoted him in words that were mine).
  (v25.5)
- A probe seeking a film back to its start puts the film's black back first (a seek applies passed tracks and undoes none:
  a film with no fade until its close was photographed under its closing black); a dark picture is neither dismissed nor
  believed until the real path is measured. (v25.5)
- A camera move is MEASURED as a move: lens and subject's on-screen size every tenth of a second, phone and desktop
  (tools/probes/framecheck.mjs STEP=0.1, then framebounce.py). A still from each end cannot show a lens that jumps on the
  way (the note's shot: twelve jumps in three seconds), nor a "push" that makes its subject smaller (the same shot on a
  phone: the note 139 px wide down to 113). (v25.5)
- A film is measured AS IT PLAYS too: a seek freezes every body, so a shot whose look or fit follows a LIVING head
  (`headOf`, `faceOf`) stands still under framecheck and sways in the game. tools/probes/filmlive.mjs plays the film on a
  slowed clock (film and cast a fixed step a drawn frame), writing lens and look at each; liveread.py marks stretches
  where either goes there and back. A FIT never leans on a living head: it holds where a man stands, his take's travel
  beside it (my fit made that morning to hold two heads whole breathed a phone's lens 57.7 to 55.3 degrees and back as
  Pong talked). Where a held shot's LOOK rides a living face, that is a direction to measure and say (e4c2's close shots
  of Lersi Chin do, up to 3.5 degrees as he talks: put to Chad, docs/V25.5-AUDIT.md §6). A shot's fix is measured this
  way before it is called done. (v25.5)
- Where a body's hands are sent is checked against its own cloth and limbs first: measure the height of what stands
  between (his lap, cell by cell); photograph the pose from his side and from above, not only through the film's lens,
  which looked at his face while both forearms went through his lap. (v25.5)
- A phone probe is a touch device (the phone path depends on touch); a narrow desktop window is not a phone. (v14.5)
- A phone's PAGE is shorter than its screen by the browser's own bars (Samsung Internet keeps two: about 384 x 650 on a
  384 x 832 phone; Chrome about 704): a HUD hung from the top, the middle and the bottom is also photographed at the page a
  real browser leaves (tools/probes/samsungfit.mjs), not only at 390 x 844, the whole screen no browser gives. (v30.0, R66)
- Read every frame of a film on both crops (desktop and the phone's centre crop, as contact sheets) before shipping it.
  (v6.8)
- The deep-debug method: read-only lenses, one concern each (save and resume, geometry and framing, sound and timing,
  models and rigs, words and HUD, the engine since the last review, a regression audit of the last pass); a real-input
  phone play-through to every ending; every beat photographed on the phone crop; every finding verified before it is
  touched; verdicts and what was left alone written down. (v18.5)
- Audit findings are leads, not bugs: verify each adversarially (default to refuted, quote today's line, ask whether a
  player can reach it) before fixing. (v12.3)
- Before calling a chapter debugged, review the code added since the last review and play every ending with the sound on;
  report honestly what did not pass; name your own regressions as yours. (v24.5)
- Photograph endings after a REAL play-through as well as after a probe's jump: what play changes and what an ending
  re-stages are read together. (v24.10)
- Never dismiss what a photograph shows as an artefact; measure it. (v24.5)
- Feet on the ground are MEASURED too ("You didn't notice many masters have their feet sunk clipping into the ground?"):
  tools/probes/feetscan.mjs at every phase, on each person's near skin (LEVEL=1), every foot against the floor under it.
  clipscan leaves the ground out (everything stands on it), so a sole under it was never a pair; a take made on another
  body keeps that body's hips: a body is set down by its own lowest contact (c_cast.js groundTakes); a seated one has its
  legs laid to the ground from its seat and is brought forward until its shins clear the seat's front. (v26.3)
- A take's head motion is measured before casting (tools/probes/headturn.mjs: the face's turn against the body, over the
  window it plays in): the kneel's look round swept 54 and 61 degrees either side, and Grandmaster Pho's talk 56 to his
  right, before Chad saw them ("too extreme", "moves too much"). (v26.3)
- EVERY ARM AND HAND IS MEASURED AGAINST SKIN BEFORE A PERSON GOES LIVE ("Look at all the arms and hands clipping issue.
  After so many versions you still get this wrong , dont you ever learn anything at all", 10 Dec 2026, R7 of
  docs/V31.0-E5C3-PLAN.md): jointscan reads joints and limbclip reads capsules against solids and OTHER bodies; neither
  ever read a hand sunk in its OWN thigh or an elbow in its own side, which is what a library take does first on a body
  it was not made on. tools/probes/armclip.js reads the posed skin (every forearm and hand point, and the upper arm's
  elbow half, against the rest of the same body and every other shown body) and counts only where the arm goes IN and
  the picture's own camera can see it (a depth pass); e5c3arms.mjs runs it over every film on a phone's frame and a
  desktop's and over every take of every person (RUN=lab); armread.py lists the stretches. A take that sinks a hand is
  framed away from it (R17) or replaced by another of Meshy's; a measure that reads zero is first proved on a pose known
  to clip. (v31.0, R7)
- Things passing through one another are MEASURED, not spotted ("The environment has many things that clip into each
  other that can be seen in your screenshots, im amazed you were not able to pick up on that"): tools/probes/clipscan.mjs
  over every phase and every 9 s of every film; each pair it finds is a lead, photographed full size and read as a joint
  (a post through a rail, a foot on a table) or a clip before anything moves. A tree is placed by its crown at every
  height (masters/v26.2/trees), never its trunk. (v26.2)
- Test saves at every phase: Continue from each saved phase through the title on a phone, a same-sitting Continue, every
  way into a chapter (Continue, the selector, natural progression), saves from the previous version. (v7.3)
- A ?ch= probe reads and writes no save, so test the real entry paths; a save fix also repairs the saves already on his
  phone. (v18.4)
- Test a same-chapter replay both ways: the pass run twice through the real replay path and diffed; read what reset()
  forgets. (v8.2)
- Probes drive the real input path (real pointer and CDP touch events with their own timestamps), never the press
  function, and simulate what headless Chromium cannot (the long-press menu). (v18.3)
- Test a reaction minigame on a fake clock with a simulated human reaction delay. (v21.2)
- A probe drives as a player can (reach the title through the menu, follow the order as given). (v24.9)
- Probes and harnesses capture page errors and the console, and count what should be there: checking only what is there
  cannot see what never loaded. (v8.5)
- A harness exits non-zero on any false check; runtests reads exit codes, not printed booleans. (v6.3)
- No fixed waits in a harness; poll. (v8.7)
- On a slow box a screenshot after a fixed wait can precede any drawn frame: wait for a drawn frame and for animations to
  settle. (v12.0)
- Photograph a world from play, not under a paused film: cineSeek re-applies every passed track and seek() pauses, so a
  cue only proves itself after resume(). (v6.17)
- Let a chapter boot before driving one of its phases; a beat fired before its first frame is re-applied as a resume.
  (v9.3)
- Every harness runs muted (headless has no touch); when a new thing fails, ask an old thing the same question. (v9.2)
- Make a claim checkable with a stage reporting function (seatStats, ambient, marchRate, palms); the cue log cannot see
  sounds played through worldSfx. (v5.29)
- Take a cue-log baseline before the call, not after the state changes. (v8.2)
- Probe traps: hiding a mesh hides its children; a canvas read-back is blank without preserveDrawingBuffer;
  renderer.info resets on each of main.js's two renders a frame. (v12.4)
- Slow-box probe laws: two 'quick' real clicks are not quick; a synthesized vertical touch is a tap; observe a caption,
  never sample it; a phase jump leaves the line queue full; never return the page's own promise from evaluate; a capped
  chapter clock turns a wait into minutes. (v21.25)
- An optimisation is proven, not argued: behind an OPT switch, the same frame compared pixel for pixel and every matrix
  bit for bit, invariants checked. (v15.0)
- Prove every new check by breaking what it guards, on a throwaway copy, never the real asset. (v14.16)
- WHAT IS SENT TO HIS PLAYERS IS PROVED TO BE WHAT WAS WRITTEN, IN EVERY BUILD ("Are you very sure the code that got removed is completely redundant?"; "Every single line.", 31 Dec 2026, R379 to R382 of docs/V33.0-E5C5-PLAN.md): the chapters go out without their remarks and spaces, and once that lost 1,632 paints their names and every film the sounds got ready for it, with nothing said. tools/sentsame.mjs and sentproof.mjs stop a build on one word; a change to how anything is sent is played through whole in both forms (tools/formsame.mjs) before it goes near him; whatever is laid by a name is asked which rows nobody met (tools/silent.mjs, in every gate). (v35.0, R379 to R382)
- EVERY VIEW IS LOOKED AT FOR WHAT IS WRONG IN IT, BESIDE HIS OWN, BEFORE A BUILD THAT TOUCHES LIGHT, GROUND OR THINGS GOES OUT ("I wonder how many more bugs and issues and problems there are if i didnt look for it and in the screenshots you sent", 31 Dec 2026, R386 of docs/V33.0-E5C5-PLAN.md): a measure of a whole picture passes a black square beside a desk, a pink line across a street, a palm darker than its other hand. One moment for every view his films hold and a look round in every phase of play, each looked at only for faults; what looks wrong laid beside his own of 26 December at the same second; the cause mended, not the spot; and the kind made a check (tools/place/patches.py). How: docs/WORKFLOW.md section 7. (v35.0, R386)
- What finds nothing says so and stops the build: a search, a replace by words, a measure, a take asked of a body (five faults of one night were silent and read as good: docs/LEARNINGS.md, 24 Dec 2026). (v34.0)
- Fix the class, not just the instance: the engine default with a console warning, the harness check or the build-time
  static scan that stops it coming back. (v14.1)
- If the same fix fails twice, the measure is the wrong one; find the measured why. (v9.3)
- Revert a guard written against a hypothesis the moment measurement disproves it. (v9.0)
- Harnesses teleport, so cannot see a sealed route: walktest floods the real collision grid from the spawn and from every
  arrival a stage names. (v7.4)
- A way OUT is proved shut by that same flood, never by the points one thought of: a set only filmed has no solid walls,
  and when a chapter makes it walkable its WALLS are made solid, not only what stands on its floor (his shop's front was
  walled and tried at the front; through its side walls the flood reached 257 square metres for a shop of 17). A chapter
  whose play is one place names it (`stage.keepIn`); walktest holds it there. (v25.5)
- walktest's chapter list (`KEYS`) is written by hand: a new chapter is ADDED to it, and chaptertest fails any chapter in
  the run it lacks (`walk` was green four times for v26.0 without ever walking its chapter). When a harness passes on a
  new chapter, check that it ran on it. (v26.0)
- A chapter whose ground changes (a crowd that moves, a second day) is walked in each ground: walktest floods the first
  frame only, so each phase's own collision is flooded from where that phase puts him (tools/probes/e4c3walk.mjs), and a
  same-chapter replay is read object by object against a fresh start through the card's own buttons
  (tools/probes/e4c3replay.mjs; e4c3who.mjs names what a path is). (v26.0) Since v26.18 the harness walks a LATER ground
  too, where the chapter names it: `stage.grounds = [{ what, enter(), ready() }]` puts it in place as a Continue lands, a
  hotspot belonging to it says so (`ground`), and `stage.keepIn` is read in it (a ground of several boxes: `boxes`). The
  hall's three places failed the first frame's flood, rightly: they are behind a gate the first day keeps shut. (v26.18)
- Harnesses may run on a hard-linked snapshot of dist while the next version builds. (v21.13)
- Reusable probes live in tools/probes, so they survive a replaced container. (v24.3)
- Unshallow the clone before making the backup bundle, so it holds the whole history. (v24.4)
- An urgent change while unreleased work sits on the branch is built from the last released tree in a worktree. (v21.32)
- Deploy first means once the changed chapter has been seen to boot. (v21.1)
- For every engine change, say whether episode 1 can reach it ('unchanged by construction') and run episode 1 as the
  control. (v9.3)
- State a change's cost, measured not guessed; put a costly one to him with the options. (v24.3)
- Audit his mid-turn messages too; they arrive as queued commands. (v21.9)
- Static-scan every film and ending against the live stage: no voice over another; every stretch of 1.5 s or more without
  a voice held by a sound with a reason. (v21.30)
- Check a re-timed film by recording every timed call against a stub before and after, and comparing. (v21.20)
- Propose a chapter's or an ending's shape (line by line where it is content); build only after he approves. (v21.30)
- A sheet past the Drive connector's base64 wall is exported, not published; the last published link stays the one to
  give him until it is published another way (docs/OPEN-ITEMS.md A1). (v7.9)
- Never write something down as impossible without trying it. (v6.1)
- Re-read LEARNINGS before redoing a kind of task; the lesson is often already written down. (v5.15)
- A retired asset leaves the build and the repo (git history and its masters recipe keep it); anything kept in the build
  unused has its reason written down. (v20.0)
- Re-run the previous release's regression probes on the live build before changing more. (v21.27)
- For a device-specific rendering report, ask him for the ?diag screenshot. (v15.2)
- A new sheet's diff against the last one is exactly the cells changed. (v14.2)
- A picture is judged by a reader who does not know what was meant: the end check hands every changed shot (phone crop and
  desktop) to an independent reviewer with only the pictures and the question of what looks fake, blank, floating, doubled
  or wrong, because the author sees what he intended (v24.33's bus-stop advert panel, lit and blank, passed every check
  as 'an advert' and read as a white block). (v24.35)
  WHAT A BLIND READER FINDS IS ONLY A LEAD, AND THE JUDGEMENT IS MINE, WITH THE DESIGN IN HAND ("Your helpers and
  independent reviewers all suck and they have no understanding of the prior context or how things were designed, and
  what was intended"; and "the white line across the door was always intended , how can you not know that?": Jun's thread,
  the plan's own beat, which a reviewer called a stray line and I sent to be removed; and "you didnt even see the biggest
  issues with those images": I led with the reviewer's ranking, a robe's white, over the body's own faults, the brown
  flecks on it and the stick through his wrist). Every point of a reviewer's list is read against the chapter's plan and
  tracker before it is passed on or acted on; a designed thing is struck from it, never "fixed"; every picture of a body
  is read for the body first (clips, joints, flecks, held things: measured by the probes); the ranking is mine. A helper
  is briefed with the design and intent of every part it touches (the plan's sections named, what is intended said
  plainly) and asks before changing anything the plan designed. (v28.0, R28 and R30)
- A pose or motion of a body is judged FULL SIZE, one picture at a time: from in front, from beside, and through the
  film's own lens at a phone's shape (tools/probes/poselab.mjs keeps the game open for it). Never on a contact sheet, and
  never reported as natural without those pictures and the list of what still looks wrong ("i find it unacceptable that
  you find his poses natural, it clearly is not. You are not trying hard enough": v25.2's poses, judged small by their
  author, were two flat hands side by side for a wai). (v25.3) A take retargeted onto another body is a new motion,
  judged the same way before it is wired in: the library's walks (the admin tee's, Meshy's own woman's walk) hold both
  arms out and swing a hand to the waist, a young man's march on an auntie, passed from small pictures and seen in the
  film (tools/retarget.mjs --calm brings the arms in). (v25.5)
- Before a real ceremony or place is designed, ask him what the real one is like, and for photographs: e4c3's Wai Kru
  was first designed as the calmest, whitest place in the game from written sources about other lineages; the real one
  is festive, loud and colourful. (v26.0)
- EVERY PICTURE IS VIEWED FULL SIZE, UNASKED ("You SHOULD ALWAYS VIEW FULL SIZE AND NOT WAIT UNTIL I TELL YOU TO. IM SICK
  OF THIS"; "how did that pass your review? This is not the first time i kept saying things that should not pass
  review and you are absolutely blind"). Whatever the player will see that a change touches (a body, pose, hand, seat,
  joint, prop) is photographed at the phone's real size from where the player stands, and each picture opened at full
  size, one at a time, BEFORE the change is built on, deployed or reported. A sheet of small pictures is an index, never a
  judgement. What looks wrong in each is written down and fixed first; nothing is called done, fixed, rebuilt or seated
  from a number, a lab view or a small picture. Looking is part of making, so deploy-first does not excuse it (the three
  monks went live with wrists broken back and hands like claws my own notes had described; "Pho's armpit: rebuilt" was
  said before it was looked at from his front in the game, where it still had a ragged opening). (v26.0)
- A face, a body or any painted surface a phone draws is judged on a low-resolution phone too ("You also need to consider how it looks on a low res phone or 720p phone, the faces are really bad there": tools/probes/e4c3beats.mjs VIEW=low, 360 x 780 points at two pixels a point), and a still that looks fine is not believed over his phone ("For some reason , it looks ok in your screenshot, but when i play it on my phone it looks absolutely horrendous"): a sheet drawn without mipmaps is SAMPLED, not averaged, where shrunk, and crawls as anything moves, which a still freezes sharp. Measure its texels a metre against the phone's pixels a metre where seen (tools/probes/texdensity.mjs). (v26.1)
- NO SMALL PICTURE IS EVER A CHECK ("You are banned from ever using small picture check, everything needs to be high res,
  full size images. If you need to have multiple images in one image, it should be a high res image, everything you do
  has been low res"). A photograph that judges anything is HIGH RES: a phone's window at its real CSS size (390 x 844, so
  its windows lay out as his phone's) DRAWN at two device pixels or more to one (780 x 1688 and up: tools/probes/e4c3beats.mjs
  by default), a lab picture at a thousand pixels or more a view, a detail taken with a narrower lens, never by enlarging a
  small picture. Several pictures in one image keep each one's full pixels; a whole larger than a viewer shows at its own
  size is opened a piece at a time. He sees the pictures the work is judged by: a low-res picture is a check nobody could
  have made. (v26.0)
- THE REPOSITORY IS PUBLIC (checked 11 Nov 2026). Photographs of real people and lists of names are never committed: his
  reference photographs live on the working machine under a path git ignores (`masters/v26.0/ref/`), described in words in
  the plan with their checksums in the research note, asked of him again if the machine is replaced. No part of a
  photograph showing a face or a name goes to a picture service, and nobody in one is copied into the game (no face,
  tattoo, name or group's badge). (v26.0) His photograph of Master Zavier (20 Nov 2026, R5 of docs/V28.0-E4C5-PLAN.md),
  sent for his model to be made from it, is the one exception at his word: it goes to the picture services, cut out of
  its place; still never committed.
- A HAND'S SKIN IS MEASURED AGAINST ITS OWN BONES before any hand is posed ("Why did you not see this problem all this time,
  and needed me to tell you it?" ... "How do you ensure this kind of finger fix can be saved for future reuse?": Grandmaster
  Pho's middle fingertip, carried by his rig's old end site, stuck out while every joint check passed: the checks read
  bones, and the contact check dropped the points it could not name): tools/probes/fingerskin.mjs on every rigged body whose
  fingers a chapter bends; a measure grouping points by a bone's name counts what it cannot name, never drops it; a graft
  proves what it assumed (tools/fingergraft.mjs fails unless the old end site carries nothing). A staff held in a hand and
  the arms' range after every take are written down by number in docs/LEARNINGS.md (v28.0), the reference code chapter
  5's PHOGRIP5 and LIM5. (v28.0, R39/R40)

### Models and assets

- Size and ground a rig from its posed bones or skin, never a bounding box (a SkinnedMesh's box is its bind pose) or the
  file's own units. (v3.8)
- glTF renames nodes (dots stripped, 'mixamorig:' sanitised), tracks bind by name, and a wrong or loose bone lookup fails
  silently: use the shared regexes and measure the bone. (v3.8)
- Place a new thing among existing ones by the measure they used. (v5.05)
- Fit a replacement model to the primitive it replaces, by the dimension the chapter's numbers depend on, so nothing else
  moves. (v9.0)
- Superseded primitives are hidden, never removed (blockers and taps still use them), in one group swapped by one flag;
  nothing may make one visible again. (v9.0)
- A model replaces its stand-in only once landed, so a failed download costs a nicer prop, never the chapter; a stand-in
  that hides on landing stays out of static merges. (v4.7)
- A character's own clips first; make what is missing from what the file has. (v5.20)
- Retarget across rigs in world space, never by name (even two Mixamo rigs differ at rest); align a T-pose take to an
  A-pose rig. (v5.20)
- Drop a model's unused clip library (its channels and samplers) at prep. (v5.20)
- A flat-shaded export or a Meshy original cannot be simplified (every edge is an attribute seam): deflatten it, or use
  the remesh. (v8.0)
- Ask a generator for the triangle count wanted and thin nothing here: a generated sheet is thousands of small islands,
  and thinned, every panel crumples along their seams (the yard's cars: Hunyuan3D asked for 100,000, where 500,000 thinned
  to 30-110,000 was refused by photograph). Try the engines on one reference picture under one light before choosing
  (Hunyuan3D v3, Tripo, Meshy: masters/v25.5/make.sh). (v25.5)
- A generated body's paint comes fully metal and mirror-smooth: read it as paint at prep (prepmeshy PAINT); give a DARK
  body a rough finish (gloss shows every soft dent a generated body has at arm's length); paint out the roundels a
  generator invents (BLOT). (v25.5)
- A take named 'idle' may fold the body over: sample it across its length and use its upright window. (v8.0)
- A take is MEASURED AS A MOTION before casting: its head's and hips' travel and speed over its whole length, on the
  body that will wear it. A still shows a stance, never a sway: a "listening" take picked from stills moved the woman's
  head 23 cm side to side at 14 cm a second, and the films look at her head (`faceOf`), so on a phone the whole picture
  behind her swung a third of the screen: a camera that bounced. A probe that seeks a film (framecheck) freezes every
  body and cannot see it; the same film moment photographed twice in the lab can. (v25.5)
- A walk over the ground is paced from its take: a take that TRAVELS by the travel taken out of its hips over its length,
  turned by that travel's own heading (a written walk went 21 degrees aside of its front); only an on-the-spot take (the
  library's) is read from the planted foot, which on a slow walk reads half and leaves every foot sliding. A written take
  (text-to-motion) is not a loop: one heel-to-heel cycle is cut and its end eased onto its start (tools/probes/gait.mjs
  reads strikes, pace, heading and each toe's creep; c_cast.js `loopOf`). (v26.0)
- A WALK IS MEASURED LEFT AGAINST RIGHT BEFORE IT IS CAST (R207: "I dont know why cheryl walks as though she has a limp"): node tools/gaitsym.mjs reads both knees as the feet land, both steps, pushes and standing times; a left step unlike the right one is a limp (Meshy's Casual_Walk is one), and no still picture shows it. A line that says to hurry is walked
  in a hurry. (v34.0, R207) AND A STAND IS MEASURED TOO: node tools/stance.mjs <file> <take> (knees under 20 degrees, the head over the hips): her bought "Tremble" crouched her at both knees for two seconds in the mirror's film, live for days, passed by every
  judge, because they were asked which picture is better and never whether a person stands like that. Every judge is asked that first. (v34.0, build 203)
- Measure a model's up axis, facing and ends, never assume them; the render settles the facing with the measures as its
  guard; the prep tool asserts its contract before quantize() and refuses to write a wrong bake. (v12.1)
- The material decides foliage and alpha, never the texture's name; keep an alpha sheet's alpha, do not simplify leaf
  cards, give crowns anisotropy. (v6.16)
- Simplify per part, gently or not at all where the silhouette is the model (tubes, leaf cards). (v9.0)
- Bake transforms before quantizing or joining (flatten() does not bake, clearNodeTransform does); keep the mesh on a child
  so meshopt's transform never shares the placement node; give quantized geometry its node transform. (v13.1)
- Convert spec-gloss materials to metal-rough; three.js draws them flat white without a word. (v5.17)
- Before dropping maps or attributes, check where the look lives (metal-roughness, emissive, vertex colours): a metal with
  no environment renders near black; a dropped emissive map leaves a white lamp. (v11.3)
- Never retouch a scan's painted pixels; only pad the empty fill between its islands. (v5.10)
- An atlas whose contrasting charts sit flush draws without mipmaps (minified, they average into white streaks); mipmaps
  only on a dilated atlas; Meshy scans get CHARTFIX and no-mip colour. (v5.11)
- A normal map baked against the full mesh does not survive a heavy cut: recompute normals across seams; a statue's face
  sets the floor of the cut. (v14.14)
- Full detail only where it is big on screen: an LOD with a permissive cut over the same vertices (or a planar front for
  cased pieces) further off; item views get the full scan. (v18.8)
- Meshy auto-rigs: diffuse the blocky skin weights over the full mesh before simplifying, share normals across seams,
  keep UV-seam twins moving as one, export from the Character_output FBX. (v16.8)
- A generated body's paint is laid out again before a phone draws it: its thousands of flush charts re-cut with room
  between (Blender's xatlas; the face three times its share, the head two, the hands one and a half), the colour baked
  from the generator's own 8192 sheet through each triangle's old coordinates, the sheet drawn with mipmaps (prepmonk
  REPAINT, tools/repaint.py, c_cast.js `sheetOf`). A packing is measured before it is baked (tools/probes/uvoverlap.mjs):
  one that overlaps or leaves the sheet falls back. (v26.1)
- Split back-to-back triangle pairs the simplifier folds, whose normals cancel and shade as NaN. (v19.8)
- Seat a sitter on his posed skin, build the seat round every take he sits in, and cancel each take's root offset so
  changing take never slides him through it. (v16.8)
- A STANDING take may hold the body off its own origin too (the auntie's Stand_and_Chat: half a metre): measure the hips
  against the group in the shot; where the body also walks, bring the take's hips track onto the mark on the person's own
  copy of the clip (e4c2's centreStand); mkPerson's `centre` is for a figure who never walks. (v25.5)
- A Mixamo hand bone is the wrist; offset a grip to the fingers. (v17.1)
- Parse each asset once and clone it (the original never touched); clone before touching (cloneSkinned copies
  transforms); measure scale and turn once on a shared posed take (never the standing bind pose; size a person
  standing); give a clone its own materials before changing them. (v9.1)
- A rig's culling sphere covers every pose of every clip, built in world space round the posed skin, set on both the mesh
  and the geometry. (v8.4)
- Prep models to real metres, origin on the base centre, so every number in a chapter is a place, never a scale factor.
  (v13.1)
- A generated model's sources (Meshy's original and its remesh) go into masters/<v>/src the day they are made, every job
  ID in that recipe's make.sh: Meshy keeps a job's files three days. List a scratch folder before deleting it; old
  release zips are the safe thing to clear (Netlify holds every deploy). (v24.26)
- Measure per mesh: the most-forward vertex of a first-person weapon rig is a hand. (v13.1)
- A Sketchfab clip's keys may begin seconds in: start each take at its measured first key; park the rest on its last.
  (v12.0)
- textureCompress's EXT_texture_webp hides the image from the strict-CSP rescue; drop the extension. (v14.12)
- Real photographs and paintings are used as the source's own bytes, whole at their own aspect, never cropped or
  retouched, the sha1 and source recorded, with a credit row. (v21.11)
- An asset key is global; never reuse one, not even a parked feature's. (v14.7)
- Cut a body by what each vertex is skinned to, and geometry by clipping against a box, never by height or centroid.
  (v21.16)
- A walkable building's collision is derived from its own mesh. (v16.9)
- Anything dressed onto a model is fitted to whichever model landed (the model or its fallback). (v24.19)
- A thing made bigger or smaller is one size wherever one shot follows another, photographed, each kind of it, wherever
  it is carried: where it stands, in his hand on a phone's frame, on another's hands, where it is laid, through every film
  that sees it (v25.4: the takrut made bigger for its shelf ran out of the frame in his fist). (v25.4)
- An FPS viewmodel rig is not quantized; additive textures need no alpha; a greyscale map multiplies the material's
  colour. (v12.0)
- A rig's face direction comes from its bind matrix, proven by a render, never taken as the head bone's +Z. (v6.8)
- A take name a rig lacks fails silently (rig.play returns false; the man stands in his bind pose): every take is checked
  against the clips in the rig's own file. (v11.2)
- Before writing a pose for a rig, measure the rig from its own takes: its elbow's hinge (a real one keeps the forearm in
  one plane of the upper arm: solve the elbow about that axis, never by the shortest arc, which bends it sideways), how
  far its forearm rolls and wrist bends, each hand's own surface and thumb side; place a hand on a face or a thing from
  where that face or thing is drawn, not from a height in the room. (v25.3)

### Sound

- The voice registry records what is HEARD: transcribe the shipped take; verify a voice change by transcribing it.
  (v5.14)
- A wordless take is still prompted with voiceable text, never tags alone. (v10.8)
- His prompt rules: the registry's words exactly, no added capitals, at most one added ellipsis, one tag naming an
  emotion (never only a volume), a tag proven absorbed by measuring the pause (a transcript echoes the prompt). (v5.28)
- The bark rule for the encik and the tower: no stage direction; write the bark itself (short bursts, full stops,
  capitals on the stress), recorded in the speaker's registry row; the opposite of his rule. (v8.3)
- A regeneration list comes from the registry, the same explicit take set chaptertest checks both ways (never a prefix
  rule), proven complete before anything is generated. (v5.18)
- After a take changes: re-measure its length into the registry and SECS, run the static overlap scan (old lengths against
  new), move everything after it by the same amount, trim trailing silence at the words' end. (v5.15)
- Lines that follow one another run off a queue gated on the speech window's own clock, never at hand-typed times;
  sayLine's refusal is never ignored, so a cold or muted line never stops a scene. (v9.5)
- Every sound play or a scene can ask for is warmed (warmSounds; the engine's own in its warm set); a scene's cues are
  literal sfx(t, 'name') calls the warm scan can read; a first play is tested on a fresh load, not a replay. (v10.2)
- Judge every sound by what a phone speaker plays (almost nothing under 120 Hz) and by its masking of the voice band,
  picked by measurement (a session has no ears). (v10.4)
- Levels: his takes are peak-matched to the file they replace, but peak says nothing about the average, so the flat-bus
  cast is levelled by RMS to −16 dBFS, beds sit at −34 to −37 dBFS with nobody speaking, and speech keeps 10–15 dB over the
  mix through the duck. (v5.26)
- mp3 and Opus shift level in opposite directions, per file: encode each from its own source and measure the output every
  time. (v9.6)
- A generation's duration and loop are model parameters, never words in the prompt. (v9.2)
- A music bed is crossfade-looped by hand, its seam checked at the joint. (v9.2)
- Measure every take; a take can come back silent. (v12.1)
- Whispers and breaths go round the voice bus; through its compressor they come out as loud as speech. (v6.9)
- eleven_v3 will not truly whisper some lines or slow down between pauses: use eleven_v4 with one tag; verify a whisper by
  measurement; voice children in a child's register, never pitch-shifted. (v21.5)
- A short take is where the clean end is lost: a three-word line came back cut inside its last word and was picked as
  "the tighter read" (0.64 s, ending on signal; the chain's fade then took the syllable). An end on signal is refused
  before length is looked at; a line said at twice the game's pace is a rushed line. (v25.5)
- Pick takes by a clean end first (an end on signal must be a whole word, checked by word timings), then no odd hole, then
  the tighter read; check no tag was spoken; write every pick and why into the masters' make.sh. (v18.6)
- A scene's closing line is said inside the scene, its music coming in under the last line (a cue fired at a scene's end
  dies with it); picture and music fade together. (v15.3)
- A cue's volume multiplies its STING_SAMPLE row. (v6.14)
- Never set a cue's gain over 1: make the file louder by its average under a limiter; keep summed peaks under full scale.
  (v23.1)
- A sound's name is global and a chapter's sayPrefix a namespace; a chapter cueing another chapter's sound by name makes
  it shared (every player's boot download), so it gets its own copy. (v7.1)
- Retire a sound nothing plays completely (files, STING_SAMPLE row, take sets, registry row), since an unnamed sound falls
  into the shared pack; its takes stay in masters. This replaces the older keep-it-in-the-pack habit (v9.6, v10.8).
  (v24.3)
- Stop a chapter's loops when it is left (a source at gain 0 still plays) and release its decoded audio. (v14.16)
- Rhythm cues are judged by their decay and cut from 20 ms before their own peak. (v9.4)
- A long chant or bed is not a voice take; on the voice path it holds the duck down under everything. (v24.0)
- A whisper or murmur meant to be wordless goes through a transcriber; a take it writes words from is refused (it would
  say something nobody wrote, and need a caption). (v25.4)
- Ambient one-shots come one at a time from a seeded stream on the chapter clock, panned, quieter while anyone speaks,
  only in the phases they fit, cleared by reset(); beds are mixed by place and beat. (v21.13)
- When every generated take fails the measure, make the sound instead. (v24.3)
- Re-run only refused or failed generations, never one that succeeded. (v24.3)
- Every audio treatment's recipe is kept on disk in the masters' make.sh; retired takes stay in masters. (v10.3)
- Every chant with words is captioned (the Pali as chanted over its meaning), timed on the take's breaths from the line's
  own start so it also works muted, translated from Thanissaro Bhikkhu's A Chanting Guide. (v21.31) The one exception:
  e4c1's black ajahn chants WORDLESS, no subtitles (v24.24: "Except for his creepy chanting, that part will not have any
  subtitles"; v24.25: "you cannot even hear the words").
- The main character's voice follows the episode (Aaron as the boy and the recruit, Brian as the grown man from episode
  3); the boy's engine lines are gated to his episodes. (v18.5)
- Replacing or removing a cue, audit everything it carried (a swell, a beat) and say what was lost. (v10.6)
- The four lines under the outcome cards are his own terse first-person reflections, never the card read aloud. (v4.91)
- Keep a line's pace near the game's median (about 2.3 words a second), the read's speed fitting its feeling; re-say a
  rushed line. (v5.30)
- ffmpeg's alimiter does not hold its limit; use the numpy limiter. (v10.7)
- A sound the world plays by name still needs its STING_SAMPLE row before a scene can cue it. (v21.30)
- Every line a chapter speaks has its measured length in its SECS table (sayLine otherwise books a default 2.5 s);
  chaptertest fails a chapter speaking one it lacks. (v14.3)
- Starting a cutscene stops every play-time line, so a line meant to be heard in a scene is cued by that scene. (v6.6)
- One voice at a time: a play-time line waits for any live voice (a scare that would land late is dropped); a scene's
  natural end lets a line finish its sentence, a skip cuts everything. (v5.30)
- Cast a voice that stays the same person across takes (eleven_v3 re-rolls a voice's character per take); new voices are
  auditioned and he picks. (v5.18)

### Camera, scenes and staging

- Everything in a film is a pure function of the film's clock (poses parked at the frame the clock asks for, paths as
  functions), so a seek, a skip and a slow phone land on the same picture. (v6.4)
- cineSeek applies every passed track every frame: a track that changes state says when it stops, anything that must
  survive a seek is a track not a step, and a skip runs passed steps in push order. (v6.12)
- A chapter's play-time frame functions do not run under a cutscene, so a scene drives its own effects (flares, fades,
  ramps) as explicit tracks. (v12.1)
- An opening film keeps its black at its end (keepFade, endFade 1), fades its music with the picture, and ends on the
  light play begins in, so nothing snaps. (v14.1)
- A film ends with its props exactly where play keeps them, by play's own constants, never a new number. (v5.25)
- For a close-up, narrow the lens rather than pushing the camera through the 8 cm near plane. (v6.12)
- Framing is measured in NDC and pixels on the target screen, through a copy of the camera rig; a fixed world size is not
  a size. (v13.0)
- Each shot names the points that must be in frame and solves its distance for this screen's aspect (a portrait phone sees
  a third of the width); every lens position is checked against the set's solids. (v21.8)
- A centre-ray miss is not a clear frame; coverage is a property of the whole frustum. (v14.2)
- Frame an outcome scene from a stated standoff distance, never from wherever the player happened to stop. (v14.1)
- A scene is directed: the camera goes, on the word, to what the words are about and pushes in on the speaker when it
  matters; in a point-of-view scene a cut away from his eyes needs the cast looking at him; a scene with words and no
  direction is not finished. (v21.30)
- Every prop in a scene belongs to that scene's story. (v21.30)
- A look starts from the neutral head and eases onto its target within a neck's reach, aimed from eye level with a slight
  downward bias (a face tilted up reads as disdain). (v6.9)
- A character talking to the player turns his whole body to face him; a turn handing over to a walk ends where the walk
  begins, never a snap. (v14.5)
- A character who speaks plays his talking take on the line's own start, finishes the line before moving off, then goes
  back to rest; a take a scene set is cleared by whatever ends the scene. (v11.4)
- Cutscene paths obey no collision: audit every timeline against the blockers, keep every stand clear of the furniture,
  deal walking lanes by where each man stands so paths never cross. (v5.03)
- To face a model at something use faceFrom(...) + Math.PI (faceFrom aims cameras; a Mixamo rig at 0 faces +z);
  pitch.rotation.x positive looks up. (v5.0)
- Write a shared sign convention down as a named contract (DOOR_AJAR, DOOR_OPEN) and measure it: a guessed or commented
  sign can be wrong. (v4.6)
- In play, a shake, stumble, recoil or sway is laid on the look as deltas and taken off again, so the player's look stays
  his. (v11.1)
- A ghost who is already there is the beat; one who fades in under your eye is a special effect. (v9.5)
- A reaction (a banner, a sting) lands on the frame its cause is seen. (v13.0)
- A change in the world is made on a cut or in a shot that cannot see it. (v24.12)
- A film from play leaves the world in the same state whether it ran, was skipped or never played. (v24.12)
- The viewmodel's cut-off upper arm is never on screen; a held thing stays in a phone's frame (slid inward, never out); a
  prayer clasp never shows the thumbs. (v20.1)
- Hotspot anchors sit at eye height, never on the floor or under the lens at the closest standing spot; a mark the
  chapter turns him to is within reach and inside its aim cone. (v7.5)
- A chapter declares its spawn facing (spawn.rot), turned to what the player must see first within a portrait phone's
  narrow view; what play needs first is staged inside the opening's last line of sight. (v12.3)
- The far plane is 160 m: sets fit inside it, a pocket world past it is never drawn from the main one (distance does the
  hiding), and the sky stands where the stage says. (v8.9) A chapter may declare `render.far` (v32.0, the ninetieth seam: e5c4's road is 305 m
  long); then distance no longer hides its pocket worlds, and the chapter hides them itself (e5c4's worldTick).
- A film set outside the world's fog uses fog-free materials, its sky bubble is a depth surface, and a film opening on
  async assets waits for them in ready(). (v6.6)
- Paint a film set at half the brightness wanted on screen; the tone mapping pales whatever is painted. (v8.9)
- Light new things without adding a light (emissive, painted pools, unlit painted shading): a light costs the phone a
  shadow pass, and changing the light count builds shaders on screen. (v9.4)
- For a coloured glow over a bright surface, normal-blend the hue and add the glow as its own layer; additive colour sums
  to white. (v8.8)
- Never let two surfaces share a plane; offset them by millimetres. (v19.3)
- Sea and sky outside a window are geometry with perspective, never a vertical painted sheet. (v8.9)
- On a phone nothing casts shadows: a contact shadow is painted, and a body sinks a little into what it rests on. (v9.3)
- A doorway is visibly open from both sides and has a walkable way to it. (v8.9)
- Shots look in at the subject; whatever a shot looks straight at is built, never a flat painting. (v24.22)
- A cutscene is skipped only by the Skip button or its keys, and only from 3.0 s. (v6.6)
- A scene change happens in the black: place, warm and land everything before the black lifts. (v16.1)
- The grown Master Zavier is never seen: no mirror, reflection or third-person shot shows him, as there is no model of
  him in the world (Chad: "it will then require a new master zavier model"; `zav` is the equipment panel's figure); every
  shot is his eyes. (v24.56, e4c2 plan) Lifted by him for e4c5's tag-team climax (20 Nov 2026, docs/V28.0-E4C5-PLAN.md R3
  and R5): there Master Zavier is played in third person, his body made from his photograph. Lifted by him again for
  episode 5 chapter 5's films (22 Dec 2026, R73 of docs/V33.0-E5C5-PLAN.md: "Ok show zavier, using the same model as the one in
  the nine prai fight"): that fight's own body, `p5zavier` and `p5zavierh`, never another; play stays his eyes.
- A cramped interior gets a wider lens on a phone. (v24.21)
- Frame and fade a rig by where its body actually is, not its group's spot. (v24.4)
- Lay a long thin strip near the lens in short lengths; it clips badly. (v22.3)
- Whatever is solved every frame of a moving shot (a fit, a clamp, a level chosen) is a SMOOTH function of the film's
  clock: a lens widened a step at a time jumps each time the shot crosses a step. A fit names the one subject it holds,
  never wherever a pan has got to (the call: the lens thrown out to hold the phone and the half-turned aim both). (v25.5)
- A colour over the whole screen (a white flash) is the film's fade in that colour (`fade(.., color)`, the 43rd seam),
  never a card drawn in the picture: the vignette lies over the canvas (a white card comes out grey at the sides), and the
  hands' pass is drawn over the world (his own hands stand on it). (v25.5)
- A flat card of light (a sprite) set among a body is drawn over what stands at its depth (`depthTest` off): tested
  against depth, a bowed face cuts it along a hard curved edge. (v25.5)
- A cutscene ends at its last TRACK (a sting is not a track), so a cue written after it never plays: cue the last sound
  under the fade; chaptertest walks every film and scene and fails a late cue. (v12.3)
- A verb a cutscene calls never plays the sound itself (it stays a scheduled cue the cue log and chaptertest can see) and
  never writes what the cutscene owns, such as the pitch. (v13.2)

### Engine and code

- Every clock in play runs on wall time, never the clamped frame dt (slow under 20 fps, worst on a hot phone); a group
  moved on wall time drives its walk's rate from the ground covered. (v7.1)
- A thing that must be seen lasts wall time and a number of drawn frames. (v13.1)
- The chapter clock stands still under panels and menus while wall time and voices run on: gate on state; time anything
  playing through a pause from its own start on the wall clock. (v21.21)
- reset() puts back everything a run changes (values stated in a clock, positions set by a phase, takes a scene set, given
  items, accumulated looks, seeded streams): a same-chapter replay never re-runs build(). (v8.1)
- Saves run on receipts: each award carries its note and pays only what is not banked; progress rides the phase string
  (the only receipt; an empty bag is not one); applyPhase covers every phase; a beat spanning a save is tagged as played;
  progress is saved the moment it counts; old saves map onto new phases. (v7.3)
- Derive state on the frame from what is saved (a step from the bag, a direction from parity, a rule from phase and
  distance), never a stored copy that can drift. (v11.6)
- A chapter-start save carries no phase, no conduct and fresh stats; a minigame is saved as it opened; the autosave is held
  while a payment or a choice is unresolved; a bookmark never moves in the tick of its payment. (v18.4)
- A resume is placed under the card, so it never flashes the previous chapter or spot. (v4.8)
- A same-sitting Continue lands exactly where a reload's would. (v22.2)
- Never show OBJECTIVE COMPLETE for a failure, lateness or an undone step; never follow a COMPLETE with the same words
  again. (v8.7)
- What is drawn and what is tested are the same number or the same function. (v8.7)
- A new seam is opt-in and a bit-identical pass-through when absent, declared and proven (opt-in included) by the fixture,
  shipped alone first when big, and kept, still proven, when its chapter stops using it. (v12.0)
- Minigame charges are paid on the spot; the end pays only what is still owed; a flat cost is settled where it happened;
  the 'worst' sentinel is Infinity; every minigame charge goes through evCut(), a chapter's own minigame price flagged.
  (v9.3)
- Timing grades fit a touchscreen's latency: PERFECT 45, GREAT 105, GOOD 180, SLIGHT 300, BROKEN past 510 ms. (v12.3)
- While a minigame is open all input is its own (keys and mouse, never the gun; a held key counts once); a drag or steady
  game releases pointer lock. (v9.4)
- Gestures are timed by their events' own timestamps, never when the handlers ran; a hold counts the time the finger was
  really down. (v24.2)
- A long press is never the browser's: the context menu and text selection are refused on touch. (v24.1)
- Every timed phase has a failure state that ends it; nothing soft-locks. (v7.4)
- Nothing charges or faints the player under a panel he is reading. (v11.4)
- Transient play effects end on the frame a panel, card, menu or scene opens; play-time loops and one-shots never run on
  under cards, menus or the title. (v11.4)
- A minigame panel never covers what it asks the player to watch. (v18.0)
- Whatever state the chapter obeys is on screen: a timer that ends a phase is shown, a minigame shows how he is doing, a
  lock always says why. (v8.1)
- A new HUD element means re-measuring every overlap by bounding box on a 390 px phone and on desktop. (v11.5)
- A banner observes; it never orders an action the player cannot follow. (v12.3)
- No line, hint, item description or card line lies: each is true everywhere it can be read and of the world as built; no
  hint points at something locked. (v14.2)
- A prompt or label shows only while its thing is on screen and live; an interaction with nothing to offer is not offered.
  (v12.5)
- On a phone every interaction needs a tap target (the badge, or a tap on the thing itself). (v12.5)
- A brief names the input for each device (a tap on a phone, the key or the mouse on a desktop); key labels show only to a
  fine pointer. (v18.5)
- Minigame events move Sanity and Awareness, never Wisdom; the engine would take any stat a chapter names, and every
  chapter so far keeps to these two (v14.13's guard is worded for all three). (v7.0)
- A matrix freeze exempts anything that animates its own transform, the exemption beside the freeze. (v8.8)
- A pose laid on after the mixer is undone before the mixer runs again (an unchanged bone is not rewritten, so offsets
  stack); values are set absolute from the clip. (v11.5)
- Animation mixers update above the cutscene guard; only pose writes sit under it. (v5.19)
- Force a clip's end pose through action.time; a fade of 0 is a hard cut that bakes the pose. (v5.07)
- Never write a switch another owner owns (the hand's root, the arm, a film's visibility): derive on the frame, write only
  while your own effect runs, set a clone's state explicitly (a clone copies 'visible'). (v11.1)
- An asset loader's failure is never silent (an error, the console, and walktest fails on it). (v12.2)
- A declared empty word means no text: test presence, not truthiness. (v14.1)
- A lit material's shader depends on how many lights are drawn: never change the light count on screen without warming
  that state; prefer painted light. (v15.1)
- A material's envMapIntensity multiplies its scene's environmentIntensity: three r185 ignored it under
  scene.environment, so `npm run build` patches three (tools/patchthree.mjs, which stops the build if an upgrade moves the
  line); a value meant absolute gives the material its own envMap — never one also drawn in his hand, where the hands'
  pass reflects at half the world's (a lift follows each pass; an envMap of its own is the same in both and keeps a dead
  texture after a lost context, v24.30); a lift is a look, set from photographs at a few strengths (tools/probes/shine.mjs
  BRACKET) in every pass it is drawn in, never written blind. (v24.29)
- An optimisation that thins content decides up front and hands its result to everything built on it. (v16.5)
- Anything random is a seeded deterministic stream rewound by reset(); a cosmetic addition gets its own stream so
  signed-off feel stays bit-identical. (v6.15)
- Box3.setFromObject never refreshes ancestors: call updateWorldMatrix(true, true) before measuring a child or a skin.
  (v9.2)
- Keep and extend the build's static checks over every chapter (syntax, use before declaration, undefined names, duplicate
  functions), because chapters are copied, not bundled; a lifted function must not read names it no longer sees; an inner
  name must not shadow an outer one. (v6.11) SINCE R25 OF e5c3 (11 Dec 2026, Chad: "what if you had accidentally broken other
  things before that you never discovered? This is very dangerous. Did you at least try to find if there are other such
  instances"): ONE NAME GIVEN TWICE, WHERE THE LATER SILENTLY REPLACES THE EARLIER, AND A NAME ASKED OF THE ENGINE THAT IT
  DOES NOT HAVE, stop the build too: tools/namescan.mjs (a key twice in one list, a function beside a var, an element id,
  an animation in the same block, a registry key, build.py's tables, two chapters under one key, a kit or context word no
  engine gives, followed through its short names); each finding read is kept in its ALLOWED list with its reason;
  `--prove` plants every kind in a throwaway copy and must catch all. Before naming a new engine verb, the name is
  searched (R24's kit.edge already existed). (v31.0, R25) AND A STYLESHEET RULE CUT IN TWO stops the build (a block laid
  between the lines of another rule's selector list: the first half takes the next rule's declarations, valid CSS that no
  parser warns of; on 14 Dec 2026 the rails' rules cut the hide rule of a chapter's own button and it was drawn the size of
  the page in episode 4 chapter 5's film at the gate for four days): tools/hud/cssscan.py, run by build.py, `--prove` its
  proof; a new block goes between two rules, never inside one. (v33.0, R30)
- Never append a comment onto a line of code in a targeted edit; it can swallow the code. (v19.5)
- Chapter and sheet text goes into the page as text (createElement), never as markup. (v13.2)
- A refusal must not be able to succeed: a lock is only ever said, never pressed. (v21.28)
- A run token cancels a callback, not the work that callback owed. (v21.1)
- three's slerpQuaternions copies its first quaternion into the target before blending. (v23.6)
- Never keep an Object3D (a parent, a mesh) in userData: a clone copies userData through JSON and throws on the circle;
  keep it in a map. (v25.4)
- An option appearing after a walk must not race the order that ends it. (v24.9)
- build() runs before the hands' scene exists on a cold boot; blockers are in its array before it returns. (v24.0)
- collide() samples one point at 1.0 m, so furniture blockers are columns from the floor, a chair is boxed whole, blockers
  match what is drawn (the model's footprint), new pieces on walkable ground bring their own, and the spawn stays clear of
  padded blockers. (v5.03)
- Old saves keep loading after items or shapes change: unknown ids are dropped, old shapes fold in, nothing lost. (v14.6)
- Moving work to another core does not cool a phone; deleting the work does. (v15.0)
- The curtain covers the world until loads, the figure and the items are in and every texture, program and hidden
  geometry is warmed; a chapter declares its items and every model it loads. (v14.15)
- Go dark before a synchronous rebuild so no card freezes on screen. (v15.3)
- Chapter progress lives on its own key apart from the run, so nothing re-locks a reached chapter. (v5.12)
- Geometry consumers derive from one table, so one change moves them together. (v16.7)
- Hold a removed feature at zero rather than deleting it when many call sites use it. (v8.6)
- Price an addition's triangles as a real phone against the chapter's budget; instance repeated props. (v8.9)
- Item views share one offscreen renderer, one GL context. (v14.6)
- LOD is chosen from the camera at the cut, so a cut never shows the last frame's level. (v24.22)
- Time with the tab hidden never counts as play and is never charged. (v21.23)
- The bag carries across chapters, so a chapter that must keep an item out of use declares it (torch.player: false)
  instead of relying on never issuing it. (v12.3)
- Words drawn into the world (signs, boards) are art, not sheet strings. (v14.5)

## Architecture (v4.1)

One source, two builds, by `npm run build` (esbuild → `build.py` → `wrap.py`):

- `src/main.js`: THE ENGINE (~10,400 lines since v14; ~3400 at v4.1): renderer, input, viewmodel hands, ghost system,
  audio, cutscene engine + its language, UI flow, sky, sanity, inventory. It owns all every chapter shares, nothing of one.
- `src/chapters/*.js`: THE CHAPTERS (since v7.0 also `src/chapters/e2/` and siblings: a folder per episode, the key still
  the file's stem; build.py, textsync and chaptertest recurse; an episode-2 chapter's assets and sounds are HOSTED-ONLY,
  `E2_ONLY` and `SOUNDS_SINGLE` in build.py, so the single-file build stays episode 1's). Each is a plain script (no ESM:
  file:// tests and the CSP build both choke on module imports) in one closure, registering on `window.__CHAPTERS__`,
  carrying its words, choices, stat deltas, teachings, stage positions, asset keys, and **three entry points**:
  - `build(ctx) -> stage` builds its world and returns the handle the engine drives (`pile.*`, `blockers`, `snap/restore/
    reset`, `updateNotes/updatePile/updateFire/updateSlow`, `dispose`); `ctx` is the engine's kit (THREE, the scene, the
    texture library), so a chapter never imports anything.
  - `scenes[i](c, s, api)`: one cutscene per choice, in the engine's cutscene language (`api`: the verbs from `A(c)`, the
    cast a scene may direct, `api.stage` for its own props).
  - `intro(c, s, api)`: OPTIONAL (v4.0): the opening FILM, same language, against its own world BEFORE the chapter card:
    black, film, title, night. Chapters 2–5 have one, and since v6.4 chapter 1 (the prologue, docs/V6.4-PROLOGUE.md); a
    chapter without one (the fixture) takes the path it always took. It begins on BLACK until its own `fade()` lifts it
    (v4.6: `playCineFn`'s `startFade`), so a film opens on the dark it was written for; `cinetest` checks it.
  - `src/chapters/chtest.js` is the FIXTURE chapter: primitives only, no location model, no assets, not part of the game;
    it makes "the engine is chapter-agnostic" a tested claim (`fixturetest`), not a hope.

**WHAT A CHAPTER OWNS, and the rule behind it.** Building chapter 2 found eight places where "the engine" was really chapter 1's; each was fixed the same way, now the law: **a chapter declares it,
chapter 1's current value is the default, so nothing moves.** EVERY DECLARATION, KIT VERB AND MINIGAME KIND THE ENGINE HAS (94 rows, the engine's opt-in "seams" counted one by one), what each decides, its
numbers, its default and who uses it: **docs/SEAMS.md, READ BEFORE one is used, changed or added.** A new one is opt-in, a bit-identical pass-through when absent, proven by the fixture, and gets its row there the
same day. What exists, by name, so nothing is ever built twice:
`episode` · `ghost` · `ambience` · `words` · `lines` · `sayPrefix` · `voiceLine` · `noteArt` · `intro` · `daylight` · `torch` · `words.presence` · `stage.hotspots` · `stage.hotspots[].dwell` / `aim` · `stage.groundAt(x, z)` · `kit.pray(on, { secs, y })` · `stage.hotspots[].hits(x, y)` · `stage.hotspots[].pressAim` · `kit.gallery(opts)` · `kit.captions(list)` · `captions` / `kit.said(name)` · `filmLife.<film>.shots` / `stage.filmHim` / `ctx.rollShots` · `ctx.lib.light` / `render.ownLamps` · `ctx.lib.himself(THREE, K)` · `ctx.lib.mum` / `standby` · `faced.people.<name>.stands` · lighting designs (`gaffer`) · `filmSound` / `kit.hear` · `ctx.loadBeside(key, promise)` · `ctx.faces.folk(THREE, K)` · `geometry.userData.lists` · `filmLife.<film>.blur` / `kit.streak(o)` · event kind `steady` · `kit.tremble(k, { secs })` · `kit.chill(k, { secs, cine })` / `kit.pulse(o)` / `kit.smear(k, { ... · event `low` / timed `waitWord`, `goWord`, `guard` · a bed's fourth value · `stage.skyAt()` · event kind `craft` · event kind `yield` · event kind `surface` · `kit.handPose(name, k, { secs, p })` / `kit.handPalm(side)` · `kit.film(key, { noSkip })` / `ctx.sealedBefore(key)` · `preview: true` · a film step `eventWait(t, opts, done)` · a film's `fade(t0, t1, from, to, color)` · event kind `breath` · event kind `gate` · `kit.lens(fov, { secs })` · `kit.hush(k, { secs, hz, floor })` · `kit.unlock(id, { onClose })` · `kit.picture(key, { onClose, ar, name })` · `kit.visionStrain(k, { warn })` · `tag` / `kit.tag(opts)` · `kit.button(id, o)` · `kit.edge(o)` / its `cine` · `mix: { duck, limit }` · `kit.chill(k, { tint: 'sour' })` · the caption in the tag mode · a briefing's `demo: 'tag'` · `kit.retry(o)` · `kit.losePoint(o)` / `kit.lose({ resume: true })` · `kit.weaponGlow(on)` · `tag.party` · `kit.tagBoom(o, { secs })` · an act's `call` · `tag.arrow` · `kit.buzz(pattern)` · `tag` bodies' `wall` · `kit.film(key, { layFirst })` · an act's `art` · an act's `wide` · `kit.tagSlow(k, { secs })` · `kit.pop(text, o)` · `kit.cutIn({ a, b, word, secs })` · `kit.bars(k)` · `stage.hotspots[].aimDot` · `stage.hotspots[].badgeDown` · `kit.rails({ pose, onFrame, onTap, hold })` / `kit.railsMarks` / ... · `render.far` · event kind `pick` · the hold kind's `ring` · the timed kind's `ring` · `kit.moth({ say, secs })` · event kind `echo` · `kit.press(k, { secs, cine })` · v33.0's film pieces (seams 94 to 108) · `ctx.faces` · `ctx.prerolling` · a briefing's `demo: 'bowl'` / `demo: 'circle'` · event kind `seesaw` / its `good` · event kind `tug` · event kind `rhythm` · `kit.choose(ids, opts)` · `kit.hands(k, { secs })` · event kind `resist` · `films` / `kit.film(key, { onDone })` · `kit.hold(obj, { clasp, lift, ahead })` · `ITEM_DEFS[id].drainGuard` / `shockGuard` / `fixed` · `ITEM_DEFS[id].evGuard` · `items` · `kit.weaponBlock(msg)` · `torch.model` / `torch.click` · `weapon`.

**THE PLAY KIT (v7.0)**: everything else a chapter may ask of the engine between its film and its decision (objectives,
a timer, a waypoint, reaction EVENTS of eight kinds, presence, conduct on the card, lying down, daylight tweened in play,
a timed decision, a saved phase), reached as `ctx.kit` in build() and `api.kit` in a scene, every verb optional and
absent from chapters 1–5. docs/V7.0-PLAY-KIT.md is the reference; the fixture chapter declares all of it, `fixturetest`
proves it. The code's shaping rule: a verb mutates kit state, the FRAME touches the DOM, so a chapter may call the kit
from inside build() before the HUD exists.

**EVERY MINIGAME SHOWS HOW IT IS PLAYED** (Chad's standing rule, v18.2: "The minigame window must have animations under
the title to illustrate how it is played ... This must always be a rule."). A briefed event's window always carries a
looping picture under its title: the chapter may name one (`demo:` — `drag`, `bar`, `beat`, `rapid`, `look`, drawn by
`#evDemo` in shell.html), else its kind's own (`EV_DEMO`). A NEW KIND OF MINIGAME is not done until it has its own
picture: a row in `EV_DEMO`, and a new class in shell.html if none of the five shows it; `chaptertest` fails a kind with
no row and a picture shell.html does not draw.

**NO GENERATED BLOCK FIGURES, ANYWHERE** (Chad's standing rule, v21.16: "You should never ever use those generated fake
block figures in any part of the game. They ruin the entire look of the game. All your generated block figures must all
be replaced by real 3d model characters."). A person in this game (a passenger behind a bus window, a face in a far
crowd, a kopitiam sitter, a figure in a film, his own legs under the lens) is one of the game's real character models
(cloned, posed, baked to a still if it never moves, cut to the part the shot needs, recoloured), never boxes, spheres,
cylinders or capsules arranged as a body, nor a body painted onto a canvas to stand for one; likewise any FIGURE (a
statue, a deity, a giant, an effigy): the scan or nothing. A placeholder until a model lands is INVISIBLE from its first
frame (only a proxy for a collider, a tap or a scene's handle, never a shape on screen), so a failed download costs a
person, never shows a block one; a person who cannot be a real model is left out, not drawn. A picture of a figure in
the world (a range's Figure 11 target board, a poster, a photograph) is a prop, not a person. v21.16 applied it to all
thirteen chapters (docs/V21.16-NO-BLOCK-FIGURES.md).

**NO PRACTICE AND NO PRACTITIONER IS EVER THE VILLAIN** (Chad's standing rule, v21.30: "the taoist medium should not react
so aggressively and ask customers to get out even if the customer dont agree with the medium, this is absolutely wrong
from a spiritual educational perspective ... The point was never to paint any religion or practice in a bad light.").
Every tradition here (Thai Buddhist, Taoist, Chinese folk, any other) and everyone practising one is shown sincere,
competent within their own training, kind to those who come to them, gracious when someone disagrees. A choice's
consequence comes from the PLAYER's own act and attitude (what he accepted, refused, provoked or never asked), never from
a practitioner turning hostile, mocking, greedy or cruel; nobody is shown the door for disagreeing. Where Master Z's
lesson is that a reading can be wrong, it is said as "each reads through their own training", never "this one is a
fraud". Read every line of a scene for this before it is voiced. (v21.0 broke it: e3c3's ending B had the medium go cold
and his assistant throw the young man out; docs/V21.30-PLAN.md §1.)

**AN OUTCOME SCENE IS A WHOLE STORY** (Chad, v21.30: "All the outcome cutscenes are too simple, short, some have awkward
silence or gaps where nothing is said, there is no proper narrative for each"). Each ending tells what he does, how it is
answered, what it costs or gives him, what he understands, the whole way through. No stretch passes in silence: a walk
is spoken over, a pause held by a sound with a reason. Four options are four different KINDS of answer, each its own
scene; two differing only in what he is thinking are one scene twice. An ending is read as a story before it is built and
its silences measured after; a review checking only frames, collisions and overlapping voices has not reviewed it.

**A GENERATED MODEL BEGINS AS A CHECKED PICTURE, AND A SACRED ONE AS REAL PHOTOGRAPHS** (Chad, 30 Oct 2026: "you should
not use Meshy text to model directly, the results will be very bad. You should first generate a reference image using
GPTimage, or using Higgsfield image generation using the best GPTimage model to generate a clean reference image against
a white background first, then check the reference image first, then using that reference image to generate the 3d
models on Meshy, using the best quality settings." and that evening, of a Phra Rahu made from a description: "your rahu
dont even look like the real thing. When you generate such statues or even amulets, you must always research real images
first and base it off real image references."). Never text-to-3D: a reference picture on white first (Higgsfield's GPT
Image at its best quality), LOOKED AT, then Meshy's image-to-3D at its best settings and its remesh
(masters/v24.19/make.sh). A STATUE, AN IMAGE OR AN AMULET (anything a believer would recognise) begins a step earlier:
photographs of the real thing found and studied (the temple's own, a museum's, a collector's), fed in as the reference
picture's image references, the picture checked against them before anything is modelled; a deity drawn from a
description is a guess wearing a sacred name: the lesson line's Pali stamp (v11.10) in bronze. An INVENTORY PICTURE is
painted in Chad's own style (`icontorch`, `iconamulet`): a near-black, grungy, scratched tile with a worn darker edge,
the object large, photo-real, lit hard from the upper left; his two icons go in as the style references beside the
object's own render (Chad: "your icon styles dont even look like my torch icons").

`shrine` is the engine's anchor for HER, not for the chapter's warm light (chapter 1's happens to be both; chapter 2's is
the gap beside the bed, its altar a separate thing on the other wall: getting that wrong made the safest object in the
room the source of the haunting).
- Advancing a chapter is `rebuildStage(next)`: `dispose()` then `build()`, never a page reload (which re-pays the GLB
  parse, the shader compile and the whole audio decode). `leaktest` keeps it honest.
- `assetBytes(name)` in main.js is the asset seam: hosted mode fetches fingerprinted URLs from `__ASSET_MAP_B64__`;
  embedded mode returns inline base64; `HOSTED` = the map is non-empty. Loaders never know which build they are in.
- **Outputs**: `dist/` (Netlify: a real doctype document, preloads, engine + chapter + assets content-hashed under
  `assets/`; since v15.2 the fonts too, `assets/fonts/`, one stylesheet per class of browser picked by an inline selector,
  Google's link for any other; re-take them with `node tools/fontsnap.mjs` if shell.html's font link ever changes, which
  the build asserts; `_headers` with year-long immutable caching, only `index.html` revalidating) zipped as
  `masterz-encounters-vN.N.zip`; and `hellnote.html` (everything inlined: built for the retired claude.ai preview, kept as
  the anywhere-fallback) mirrored to `wrapped.html`, which csptest loads; since v3.4 the other harnesses load `dist/`
  over testlib's server.
- The version lives at the top of `build.py` (`VERSION`): bump it each release. Since build 42 of e5c2's run (R111: "why does the version
  number not show the build number on the live site?") `BUILD` stands beside it and is BUMPED WITH EVERY BUILD THAT GOES
  LIVE, in the commit that makes it: the title screen reads "v29.1 · build 42", so the build on his phone can be held
  against a report.

Deliberately, and correctly, still the engine's: the ghost (she is the game's, not chapter 1's), the faint sequence, the cutscene
*language*, the sky. A chapter owns its location, its props and its four scenes, nothing else.

**The tenth leak (v4.1)**: the SKY was chapter 1's. Chapter 3 is a ceremony in a car park, and those happen in the MORNING
(Chad's call), so a chapter declares `daylight`: the dome's gradient, the background, the fog, the hemisphere, the key
light and its direction, the fill, the opacity of the stars and the moon. `applyDaylight()` MUTATES them in place beside
`applyGhostTerritory()`; chapters 1 and 2 declare nothing and stay at midnight. Why it is good, not merely asked-for:
chapters 1 and 2 hide her in the dark because that is what dark is for, and there is nowhere to hide at ten in the
morning. (Where she is in that daylight changed again at v4.3: Current state.)

**The ninth leak (v4.1)**: a cutscene may hold a chapter's own ambience loops down through `api.duck(name, k)`. Chapters 1
and 2 run room tones, and a room tone never stops; chapter 3 runs a ceremony, its opening film built on the moment the
drum does. A scene cannot call `loopVol()` directly (the ambient frame re-asserts every declared volume every frame), so
this is a multiplier that frame respects, cleared at both ends of every cutscene; chapters 1 and 2 untouched (`duckOf()`
returns 1 unless a scene says otherwise).

**THE FIGURE IN THE EQUIPMENT PANEL IS KEYED TO THE EPISODE** (Chad's rule, v5.29: "take note of this entire context in
memory, remember it well"). The rotating Master Zav in the inventory is the man the player is *becoming*, so his AGE
tracks the story:

| episode | chapters | figure | asset |
|---|---|---|---|
| 1 | ch1-ch5 | young | `zavyoung`: shipping now |
| 2 | ch1-ch5 | soldier | `zavsoldier`: shipping since v14.12 (Chad's model, in place of the teenager first planned; hosted-only) |
| later | the adult phase | adult | `zav`, the 990k-tri scan |

`ZAV_FIGURE` in main.js is that table and `zavKey()` reads it; the adult scan and every number that shaped it
(v5.08-v5.11: the meshopt pack, the no-mipmap rule for his atlas, the seam padding) is **kept, not deleted**: it returns
with the adult phase, and `ZAV_ADULT` is the fallback for any episode not listed. Since v6.0 keyed by EPISODE
(`episodeOf()`), as the engine knows what an episode is; episode 2 is one row (`2: 'zavsoldier'` since v14.12). Swapping
ages is a real swap: `zavLoad()` disposes the standing figure when `zav.key` no longer matches.

## Testing

(SINCE 24 DEC 2026: every build is stepped through all its films and through the faces' own test on the rented machine before it is sent, and what it had is held against what it has: docs/WORKFLOW.md sections 5 to 7. The harnesses below run there too, `REAL_GPU=1` with tools/gpu/env.sh sourced.)

25 harnesses (the twenty-fifth, `hudtest.mjs`, is the HUD's net in short: v30.0, below), listed in `runtests.mjs` with one-line purposes and a group tag (`node runtests.mjs @engine` / `@release` /
`@chapter`). **The rule that stops the suite growing with the game: adding a chapter must not add a harness, nor must
adding an episode (v6.0).** Per-chapter correctness is one data-driven file, `chaptertest.mjs` (keys resolve, deltas are
in scale, the stage is inside its own bounds, every asset key exists in build.py, every choice has a scene), run in plain
Node in under a second, no browser. `fixturetest.mjs` proves the engine plays a chapter it has never seen; `leaktest.mjs`
that a chapter gives the GPU back what it took. All use `testlib.mjs` (portable browser launch + repo-relative paths).
Since v3.4 `testlib.PAGE` serves `dist/` over a local HTTP server, so the suite drives the HOSTED build (the one players
load) and needs `npm run build` first. The one deliberate exception is `csptest.mjs`, which serves `wrapped.html` itself
under the strict no-blob/no-data CSP that shaped the hand-parsed loaders. **Since v6.4 pressing Start is a FILM**
(chapter 1's prologue): every harness that presses Start reaches play through testlib's `toPlay` (wait for the film or
play, skip the film, wait for play); harnesses testing a film wait for `cine` themselves; one waiting for `play` straight
after Start times out, not fails wrong. On a real machine set `REAL_GPU=1` for much faster runs; in a GPU-less container
SwiftShader runs ~1 fps: trust state polls, never stopwatches. The full suite in batches if the shell has a time cap.
Debug/screenshot one-offs are gitignored by design: write them freely; they die with the session.

**THE HUD'S OWN NET (tools/hud/, v30.0; docs/HUD-LAYOUT-PLAN.md §7 and §8).** A change to the stylesheet, to the HUD's
scale or to where a HUD thing stands is proved by these, never by "my tests passed" (each runs on the fixture chapter,
which boots in seconds; each writes one line a case as it comes, goes on from where it stopped, and has a hard limit a
case):
- `samedecl.mjs`: every length the build rewrote computes the same as the one written, asked of the browser (`PLANT=1`
  spoils some on purpose: it must catch them all). The same test is the phone's own check, `dist/hud.html`.
- `samestyle.mjs`: every element of the page under the stylesheet as rewritten and as written: nothing differs where
  the scale is 1; only the scaled roots differ where it is under 1.
- `scalecheck.mjs`: everything drawn on the HUD followed the scale.
- `hudsweep.mjs` (states in `states.mjs`; `FRESH=1` opens each state on the page it is read on, for the minigames;
  `SHOTS=all DPR=2` for pictures to be looked at full size) and `hudreport.py --vs <baseline>`: every drawn thing against every other, in
  every game state on every page size: the faults gone, NEW (a regression until explained) and still there; and every
  box against the baseline's: the same, meant (the game says why), or UNEXPLAINED. A baseline is a sweep of the build
  before the change (`cp -al dist <snap>` first).
- `hudmotion.mjs`: every state entered on a page already its size, every placed thing read twice on every drawn frame:
  a thing that moves after it is first drawn, with nothing new on the page to move it for, fails the run.
- `hudplant.mjs`: THE CHECK'S OWN STRENGTH: sixteen planted faults on two page sizes (a thing moved onto another,
  pushed off the page, drawn under a finger's size, its words clipped), laid and read in one task of the page so the
  placing logic cannot heal them first; every one must be caught, and a miss names a blind spot of the check.
- `hudtest.mjs` (repo root; `node runtests.mjs hud`, group release): THE NET KEPT AS A HARNESS: the planted faults all
  caught, the rewrite the same, every HUD state on four pages clean (his 384 x 650, 390 x 844, 740 x 340, a
  1,280 x 720 window), nothing moving after it is drawn, and (build 40) a phone treated as a phone whatever it says
  about hovering, and (build 41) the compact bars on one line. A finding understood and left is named in its KNOWN
  list with its reason, never passed by a kind or a state. About twenty minutes; the full sweeps are still what proves
  a change to the HUD.
- `phonetest.mjs` (build 40, R102; 24 kinds of device since build 41, R103 to R109): THE ONE CHECK THAT DOES NOT RUN ON
  AN HONEST LAB PHONE. It gives the page what a real device gives: its pointer's answers (Blink's own settings), its
  name, its client hints (the browser's own override), its screen, a real touch (the browser's own input path). Twelve
  forms of a Samsung (every name on Samsung's own page, each with its worst answers; only the brand; only the model),
  other makers' phones and browsers, an iPad and an Android tablet, a tablet hiding its name, a touch laptop, a
  desktop. Passes only if every Samsung and every phone is drawn exactly as an honest phone is, to the pixel, with the
  thumbs' hint, nothing of the mouse's and the pointer lock never asked for (counted from the page's first line), and
  the laptop and the desktop keep everything a mouse has. `OUT=<dir>` for pictures and ?diag's; `LIVE=<the site's
  address>` reads the live site after a deploy.
- `barscheck.mjs` (build 41): the compact stat rows' three bars start and end on one line with a worn amulet's number
  up: a fault of alignment, which no check of what lies over what can see. The harness's sixth check.
- `democheck.mjs` + `democmp.py` (every minigame's looping picture, frozen at stated moments, a build against a build)
  and `briefcheck.mjs` (every chapter's own instructions in their window on seven page sizes).
- THE WINDOWS' NET: `winlist.py` (every window the game can open, listed from the source), `winsweep.mjs` with
  `wincheck.js` (every window opened as a player reaches it, every chapter's own words laid in it, twelve phone pages
  and the desktop's: off the page, cut, covered, met, a box that scrolls with nothing to say so, a button under a
  finger's size, its smallest sentence, a mark with nothing under it) and `winreport.py --vs <baseline>` (gone, NEW,
  still there); `sealcheck.mjs` (every card of a choice confirmed on every page, the window read while it seals). Never two
  desktop-size sweeps at once on this box: they starve each other to a tenth of their speed.
The registry of what is on the HUD is ONE file, `src/hudlayout.json` (what stays, what gives way and how, what follows
the 3D picture, which roots follow the scale): the build, main.js and the checks all read it; a new HUD thing is a row
there, never a rule about a pair of things. A build's snapshots share the disk through hard links only when built with
`ENC_DISTLINK=1` (a plain build writes 1.4 GB again: the disk filled on 7 Dec 2026).

## Live targets

- **Netlify (the real site)**: project `masterz-encounters-game` (id 4133ded1-c901-49ac-8a93-0cfd34128e06) →
  masterz-encounters-game.netlify.app. Deploy = the dist zip on the site's Deploys page, or the Netlify MCP `deploy-site`
  npx command **run from INSIDE `dist/`, never the repo root**: the uploader ships its cwd verbatim, and from the root it
  publishes the repo (no index at /, site down: it happened at v4.3; LEARNINGS has the write-up). Byte-verify against
  dist/ after every deploy: `python3 tools/byteverify.py dist` (every served file fetched and compared; `_headers` is
  Netlify's config, never served). **Since v24.20 the deploy is `tools/netlifydeploy.py`** (Chad: "You need to find a way
  since obviously the size will one day go way past this": the MCP's zip upload is refused once the unpacked site passes
  ~600 MiB, as v24.20's did): get a fresh proxy URL from the Netlify MCP's deploy-site (a 30-minute credential: pass it as
  an argument, never write it to a file), then from the repo root `python3 -I tools/netlifydeploy.py dist "<proxyUrl>"
  4133ded1-c901-49ac-8a93-0cfd34128e06`. The zip carries only what the live site does not already serve byte for byte
  (index.html, _headers, every new or changed file); Netlify's build lays the rest back from the live deploy, each file
  checked against its sha1, and FAILS (nothing published) on one mismatch. The tool then fetches every served file from
  the live site, compares it with dist/, checks the cache headers are in force, and exits non-zero unless all of it holds
  (Chad: "the final deployed site is always perfect and identical to the latest build you built"). In a fresh container:
  `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --ignore-scripts`, and `CHROMIUM_PATH=/opt/pw-browsers/chromium` for every
  harness and probe when testlib's built-in browser path is absent. **His `chadsor` project is his personal resume site:
  NEVER touch it.**
- **Retired: the claude.ai preview artifact** (Chad's call, 30 Aug 2026: the game is fully on Netlify). Never republished
  in a release. Its old link holds its version history up to v3.3 if ever wanted:
  https://claude.ai/code/artifact/21317842-7db2-4d6a-95a4-eef816d9e68a
- He may later point `game.triplegem.asia` at the Netlify site.

## Audio pipeline

Voice/music/SFX come from ElevenLabs (his account, connector or manual). Full-fidelity spec (Chad's call, v2.3,
replacing the old mono/low-bitrate one): each source's native channel layout (stereo stays stereo), 44.1 kHz, 128 kbps
for generated sounds; the explore music keeps its original bytes untouched; metadata always stripped (`ffmpeg
-map_metadata -1`). The embedded build's 16 MB ceiling was the preview artifact's and no longer applies; the hosted
build streams assets separately, so the audio budget is a download-time judgement, not a hard cap. All playback through
the shared Web Audio context, never `<audio src=data:>`, and everything obeys the one mute button. Since v2.3 the game
runs a full generated soundscape: 95 sounds + the James opening line (loops, UI cues, ghost vocalisations, cutscene stings,
ending music beds, in-world narration lines). Four speakers: the boy (**Aaron, `B6uUx2p7cRgxseOUyP6P`, since v5.28**,
Chad's third pick for the part after VALF, v5.15, drifted between a girl and a grown man across takes, and River, v5.18,
never satisfied him; the registry still calls him `james` and the files `v*`, as renaming eighty-two keys buys nothing),
chapter 2's Mother (Matilda, `XrExE9yKIg1WjnnlVkGX`), chapter 3's auntie (Alice, `Xb7hH8MSUJpSbSDYk0k2`) and the
tang-ki (Bill, `pqHfZKP75CvOlQylNhV4`), all eleven_v3. The workspace has no Southeast Asian voice at all; those two were
chosen for not sounding like each other. The procedural stings in main.js remain only as the decode-time fallback.
docs/AUDIO-PLAN.md has the full inventory, cue map and generation flow IDs; the v3.7 cutscene pass is in
docs/V3.7-PLAN.md, chapter 3's twenty-three sounds in docs/V4.1-CHAPTER3-PLAN.md.

**HOW THE SOUND REACHES THE PLAYER, since v4.2** (Chad's question: "it shouldnt grow like that as a single download
right?"; he was right). No longer ONE pack: a shared pack plus one per chapter, the split COMPUTED by `build.py`, never
declared by a chapter: **a sound is a chapter's when exactly one chapter can ask for it and the engine never does;
everything else is shared.** The bias to shared is deliberate and asymmetric: a sound wrongly left shared costs a few
KB; one wrongly moved out is a cue that plays nothing with no error. Shared and the booting chapter's load at boot,
`setChapter()` loads a new chapter's, and `startDecision()` fetches the NEXT chapter's: late enough that a player who
never finishes chapter 1 never pays for chapter 2, early enough that a cutscene, a card and a rank screen cover the
download. `sndBuf()` never changed: packs `Object.assign` into the same `packJson`.

TWO ENCODINGS of every sound. The mp3s are exactly the bytes that always shipped and stay untouched: the proven fallback.
Beside them `assets/audio-opus/` holds the same 95 at 96 kbps stereo / 64 kbps mono: 4.5 MB against 6.9, encoded from the
surviving ElevenLabs MASTERS, so a FIRST-generation copy where the mp3 is a second, measurably closer to the master than
the file now live. Stereo stays stereo (the 48 spoken lines were always mono: one voice). The one contract term that
moved is sample rate: Opus is 48 kHz only, which discards nothing (Web Audio resamples every buffer anyway). **AAC is
disqualified, not overlooked**: smaller still, but Playwright's Chromium cannot decode it (the same missing proprietary
codecs that gave the title video a VP9 encode), so the suite could never defend it. The codec is never GUESSED: a
179-byte Opus file is DECODED through an `OfflineAudioContext` before anything is fetched, and only a browser that really
produced an AudioBuffer from it gets the Opus packs (guessing wrong is not a bigger download, it is a game with no sound
at all). Chapter 1's sound download: 6830 KB -> 3864 KB, and chapter 4 adds nothing to it. Full reasoning, measurements
and traps: docs/V4.2-AUDIO-DELIVERY.md.

**eleven_v3 fails about one line in three, at random.** Seven of sixteen failed on the first run at v4.1, and every one
succeeded on a plain re-run with the text unchanged. Never rewrite a line that failed: check `has_failures`, re-run,
repeat. (The v4.0 note blaming line length and punctuation was wrong; LEARNINGS carries the correction.)

**A MASTER'S TITLE IS SPOKEN IN FULL** (Chad, v21.8: "the voicelines that refer to lp tim literally says lp. The
voicelines should say luang phu tim, and not literally lp. This applies to both the store owner voiceline, and the player
voiceline. Always remember this."). A take never reads an abbreviated honorific as letters: the script says "Luang Phu
Tim", "Luang Phor", "Ajahn" in full, for every speaker. On-screen text may keep the printed form ("LP Tim Khun Paen" is how
the amulet is named on a card); the rule is about what is SAID. Check a new line's script for "LP" before generating
it; `chaptertest` fails any registry row whose words carry "LP" or "L.P." (it catches exactly v21.7's two, `z3look2` and
`ow3gift1`, nothing else).

A cutscene reaches sound through `sfx(at, kind, vol)` and nothing else. `kind` is a row in `STING_SAMPLE` in main.js:
that table IS a scene's vocabulary, so a chapter's new noise is a new row there, never a reach past the seam.
`STING_SYNTH` names the few kinds the procedural fallback can fake; every other kind is sample-only and stays silent if
its buffer has not decoded, which is why `startDecision()` warms the whole cutscene set. `chaptertest` fails the build if
any chapter's cue names a kind that does not exist or a sample with no file: a mistyped cue is silent with no error, a
bug no screenshot can catch.

## Changing the words

Every string in the game is editable from ONE Google Sheet: Chad edits it on his phone, and `node textsync.mjs import
<sheet>` applies the lot in one pass. UI words live in `src/strings.js` (reaching the screen through `data-t` attributes
in `shell.html` and `T()` in code); a chapter's own words stay in the chapter file. An empty cell removes that text. Full
workflow, guarantees and the sheet id: `docs/EDITING-TEXT.md`. **Never hand-edit a string without re-exporting the sheet
afterwards**, or his copy of the text goes stale. **And ALWAYS HAND HIM THE LINK** (Chad's rule, v5.23: "always give me
the latest sheet link"): a sheet he cannot find he cannot edit, and on his phone a bare version number is useless, so
every time a new sheet is published the full `https://docs.google.com/spreadsheets/d/<id>/edit` URL goes in the reply
reporting the release, not just "sheet v26"; a session that publishes none still gives him the current one's link when
the text comes up. Since v5.14 the sheet carries the VOICE LINES too, made from `src/voicelines.js` (every spoken take,
who says it, where it plays, its words and measured length), and **every sheet version must carry them** (Chad's rule).
Since v6.1 the Google Sheet is TABBED (UI TEXT, one EPISODE N tab per episode that has a chapter, VOICE LINES), made from
the .xlsx `textsync export` writes, which the Drive connector carries as base64 and Drive converts into a native sheet
(v5.14 wrote that down as impossible; it had never been tried); `tools/verifytabs.py` diffs every cell of the read-back
against the workbook before the link goes to him. `import` reads every shape and names every voice line whose text
changed: the list of takes to regenerate. A new line in a chapter is not done until it has a row there; `chaptertest`
says so.

## Content ground truth

`docs/SOURCE-NOTES.md` + `docs/source/` hold the studied originals: all 43 site case files and the 2D trial game (15
chapters, every choice, score and teaching). **Read them before writing chapter content: the material is already written
in Master Z's voice.** Chapter 1's current choices are placeholders; the real "THE OFFERINGS" data is in
`docs/source/trial-game-chapters.md`, waiting to be swapped in. The trial's scoring model (only wisdom decides passing;
sanity is a cost, not a fail state) differs from ours: a deliberate divergence to revisit with Chad. Attributions stay in
the credits panel; he adds more as they come.

**THE LESSON LINE (Chad, v11.9: "why is it that i can think of a better lesson than you quickly").** A chapter's `core`
is held to a test, not a taste. (1) The case file's own lesson comes FIRST: the site already says what the story
teaches, in Master Z's voice; start from it verbatim. (2) A dhamma term or sutta may be added only when it NAMES THE
STRUCTURE of what the player just did or felt in that chapter (v11.9: the weight is vedanā, the fear built on it is
saṅkhāra, and the four options are which of the two you act on). A story that merely resembles the setting is an
analogy, and an analogy never fits as tightly as an analysis: the Bhaya-bherava Sutta was picked at v11.6 because "fear,
forest, night" matched the scene, and it was wrong. (3) A line equally true of any scary night is too generic. (4)
Breadth is the trap: with many plausible candidates the famous one gets picked, there being no standard to select
against, so PROPOSE two or three with the reason each fits and let Chad pick before anything ships; words are cheap to
propose and expensive to redeploy. (5) **THE TERM COMES FROM CHAD** (v11.10, after four proposed tags for episode 1
(refuge for a boy calling his mother, the good friend, faith with a reason, dependent origination for a note that
followed him home) were each "logically irrelevant and a stretch"). A Pali term has a precise referent: refuge is the
Triple Gem, the good friend a teacher on the path, dependent origination how suffering arises. Matching a scene's
SURFACE to a term's English gloss is a pun, and a wrong tag here is wrong teaching with a Pali stamp on it, worse than
no tag. So describe the beat's structure in plain words, and Chad names the term or says there is none; the line is
written around HIS term (vedanā/saṅkhāra at v11.9 is the shape that worked). Episode 1's lines stay in Master Z's own
voice with no invented tag: the precept under chapter 1 is the act itself and stays; Chad removed the Pali from chapters
2 and 3 himself at v5.15, and that was the standard, not a gap.

## Current state and roadmap

### Episode 1: the base game

**v6.17 is the base game's reference standard, EPISODE 1 COMPLETE** (Chad, 8 Sep 2026: "good enough as the base game
reference with a complete episode 1"; it supersedes v3.3, the bar while the episode was being built). Settled: all five
chapters play end to end, and the engine's feel (how she behaves, how she sounds, how the cards perform, how the
equipment screen works) is the bar new chapters are held to, not renegotiated while building them. A change altering
base-game feel is its own decision, put to Chad apart from the chapter work that prompted it.

Release by release, every entry from v2.1 to the latest, word for word: **docs/HISTORY.md** (moved out of this file 31 Oct
2026, after v24.23, Chad's call: the diary was 89 % of it, about 99,000 of its 111,000 words); their standing rules are
in **Chad's standing rules** above. Before changing a chapter or a system, search the history for its key or name and
read those entries: it is the build memory, and explains most of what looks strange in the code (docs/LEARNINGS.md has
the laws).

The baseline's anchors: tag `v6.17` (local only: tags do not push from these sessions), commit `55b059f` (its message
begins with the version: findable on GitHub), the v6.17 Netlify deploy (`6a9fc206c7c1970813c5ca3c`), and the 23
harnesses, which actually *enforce* the standard; the earlier anchor, `v3.3` / `c8abf61`, stands in the bundle Chad
holds. An episode-2 change that reddens a base-game harness is a regression in the reference build, not a test to relax.

Deferred by explicit choice: ghost mesh compression (1.6 MB, the biggest download win, but it touches the fragile
`rescueTextures` GLB parsing: visual verification required), service worker/offline, canvas-resolution and backdrop-blur
thermal options. Retiring the preview artifact removed the 16 MB cap that made compression urgent: it is a plain
download-speed improvement for when convenient, not a blocker on new assets. The sound download is **done** (v4.2, the
Audio pipeline): split per chapter so it no longer grows with the game, and re-encoded from the masters; the ghost mesh is
now by far the biggest single download and the only compression job outstanding.

**The scaling foundation is DONE** (v3.4 + v3.5, Chad's call to do all of it now rather than alongside chapter 2;
reasoning `docs/SCALING-FOUNDATION.md`, execution `docs/V3.5-PLAN.md`). True now, and must stay true:
- a run is plain JSON (`worldState`/`applyState`) and **autosaves while you play** (Chad's call, v3.6). Continue is the
  title screen's default action; New game is always reachable and always asks first. Only `state === 'play'` is saved, so
  nothing restores into a half-open decision or a cutscene; fainting rewrites the save to the START of the chapter, not
  three seconds before the faint;
- `?ch=<key>` selects any registered chapter; unknown keys fall back;
- the playing chapter is not fixed: `setChapter(key)` swaps it (a resume into another chapter; the advance when one is
  sealed). Chapter-derived values are MUTATED in place, never reassigned: `OFFER_POS` aliases SHRINE, and closures
  captured BOUNDS;
- a chapter owns its world and scenes behind `build(ctx)`/`scenes[]`; advancing is `rebuildStage()` in place, never a
  page reload;
- only the shared assets and the booting chapter's own are preloaded;
- **adding a chapter must not add a harness.**

Chapters 2 and 3 (v4.0, v4.1: THE PRESENCE and THE GATHERING) come from the trial game's own episode 1: every choice,
ranking and teaching is Master Z's verbatim; only the delta magnitudes are rescaled from the trial's ±12 to this game's
±30, by the same factor in both, so one rank formula serves all three chapters. Their build memory:
`docs/V4-CHAPTER2-PLAN.md`, `docs/V4.1-CHAPTER3-PLAN.md`: read the right one before touching either.

**The chapters escalate on one axis, deliberately.** Chapter 1's terror is DISTANCE (she is over there, then closer).
Chapter 2's is SMALLNESS (a room crossed in four steps, nowhere in it to go). Chapter 3's, since v4.3, is INVERSION: NO
haunting at all (`ghost: null`, Chad's call). The focus is the medium event itself (a man at the altar who has stopped
being himself, a constant ceremony, one empty chair turned to face the car park); she appears exactly once, in the
opening film, far out on the open tarmac in full sun, facing the tent, NOT COMING IN. What hunted the player for two
chapters is afraid of this place; the player spends the chapter inside the one ground she cannot follow them onto,
knowing home is on the other side of her: chapter 4 loaded by a single shot. No ghost sound is cued anywhere in the
chapter, not even `strings`, in practice her leitmotif. Chapter 4 (v4.9, revised v4.91), BACK HOME, from the trial's
episode 1: she followed him home, and the flat with its lights on is not the refuge "home" promises; since v4.91 the
intrusion is NEVER SEEN (Chad's call): no ghost mesh, no `strings`, only the flat misbehaving (footsteps, a dipped light,
a moved chair) on a poltergeist clock, closing on Ma's phone promise that the tang-ki comes to the house tomorrow.
Chapter 5 (v5.0), THE LESSON, completes the trial's EPISODE 1: the tang-ki keeps Ma's promise, finds the note under the
thinking chair, teaches at the table, and returns what was kept to the fire; the haunting is answered, not fought (no
scare in it that is not the player's own memory replayed and released). So the five go DISTANCE → SMALLNESS → INVERSION
→ INTRUSION → RELEASE; a change that blunts one of those axes changes the chapter's whole reason for existing.
`nextChapterKey()` past ch5 is null, so sealing it ends the run exactly as a last chapter always ended it. Still
outstanding: replacing chapter 1's placeholder choices with the real "THE OFFERINGS" data in
`docs/source/trial-game-chapters.md`.

### Episodes 2 to 4: what is built, and what still waits on him

Each chapter's releases, his asks release by release and what every build fixed are in **docs/HISTORY.md, "The current
state's diary"** (moved there word for word at his word, 1 Dec 2026: R41 of docs/V29.0-E5C1-PLAN.md, "Move the release
history"). Here: what every session needs.

**Episode 2, The 3 AM Shower & The Ghost Cyclist** (COMPLETE, v14.2; plan `docs/V7.0-EPISODE2-PLAN.md`): e2c1 The Worst
Bed (v7.1), e2c2 Nobody There (v10.0), e2c3 The Pressure (v11.0), e2c4 The Cyclist (v12.1), e2c5 The Last Question
(v14.0; its four options his words verbatim, his verdicts B best, A good, D bad, C worst), all in `src/chapters/e2/`; the
rifle viewmodel measured in docs/E2-SOLDIER-MODELS.md §8. A chapter may declare `fireLight: null` (e2c5's afternoon apron
has no fire).

**Episode 3, How It All Began** (COMPLETE, v23.0; plan docs/V16.0-EPISODE3-PLAN.md, models docs/E3-MODELS.md, what the
architecture needs docs/EPISODES-PLAN.md): e3c1 The Luck I Went Looking For (v16.0), e3c2 The Hands That Moved (v18.0,
docs/V18.0-E3C2-PLAN.md), e3c3 The Dance On Buddha Day (v21.0, docs/V21.0-E3C3-PLAN.md), e3c4 The Pieces That Answered
(v22.0, docs/V22.0-E3C4-PLAN.md), e3c5 The Children On My Altar (v23.0, docs/V23.0-E3C5-PLAN.md), all in
`src/chapters/e3/`. On his word: e3c3's owner, staff man and customers and e3c4's Chinatown towkay are STAND-INS until
his models (docs/E3-MODELS.md: each a one-line swap); e3c4's film score is take 3 of four until he picks by ear
(masters/v22.0/previews/film-music-1..4.mp3), its closing music take c until he picks between c and a. His three
kumanthong models (e3c4) are in masters/v22.0/src, never committed.

**Episode 4, The Teacher In White** (Chad's name; ALL FIVE CHAPTERS LIVE). The casebook's S1·11 to S1·15, from the master
he did not know to his first cases at his teacher's side. The episode's plan: **docs/V24.0-EPISODE4-PLAN.md** (its sixth
draft; §0 what he decided, §1 the two episodes' two stories, §5 what is still his): S1·11 in two chapters (the master he
did not know, who wears the original Sak Yant Ajarn's model; then the fog, Lersi Chin's clearing and the warning: built
on Master Z's own trial episode, its 5.1 and 5.3 the two decisions verbatim; all nine trial episodes are copied verbatim
into **docs/source/mztrial-episodes.md**) → S1·12 (Grandmaster Pho at the Wai Kru; open and close) → S1·13 (case one: the
woman who rose from her wheelchair) → S1·14 and S1·15 (cases two and three, one chapter: the smell nobody else could
smell). Grandmaster Pho and Lersi Chin are Chad's models, with their voices (the Ah Pek's too, whose case comes later in
the casebook). **Ajahn Krukai's model is PINNED** (v23.5, Chad: *"Make sure ajahn krukai's model in ep3 is unaffected and
untouched. It is important that krukai is in the game as the master who gave the player his first sakyant."*): `ajarn` /
`assets/ajarn.glb` are the bytes that shipped at v18.7; `chaptertest` fails on any change to the key, the file or e3c1's
use of it; episode 4's first master, the original Sak Yant Ajarn, arrives under his own key, `firstmaster`, restored from
git (5124aa7) and masters/v16.8.
- **e4c1, The Master I Did Not Know** (v24.0; tightened v24.9; its storm watched, not played, v24.12): plan and memory
  docs/V24.0-E4C1-PLAN.md. On his word: its cast are placeholders until his models (docs/E4-MODELS.md), its seven music
  cues the measured picks until his ear (masters/v24.0/previews/).
- **e4c2, Not Every Master Should Be Trusted** (v25.0 to v25.5): memory docs/V25.0-E4C2-PLAN.md, the last audit of every
  point of his docs/V25.5-AUDIT.md (§6 what it put to him and left). **`src/chapters/e4/e4c2.js` is GENERATED** by
  masters/v25.0/assemble.py from masters/v25.0/parts/*.js and chapter 1's own lines (pinned to e4c1.js's sha1): edit the
  parts, never the chapter file. Lersi Chin's model is cast here (`lersichin`, hosted-only); his voice (Mart-Podcast) and
  the shelf's whisper are the measured picks until his ear. The taxi uncle's ask is CLOSED at his word (15 Nov 2026:
  "Stop asking for the taxi uncle."): never ask again.
- **e4c3, I Finally Found My Answers** (v26.0 to v26.18): tracker **docs/V26.0-E4C3-BUILD.md** (read first), design
  docs/V26.0-E4C3-PLAN.md, the main hall docs/V26.18-E4C3-HALL.md. **`src/chapters/e4/e4c3.js` is GENERATED** by
  masters/v26.0/assemble.py from masters/v26.0/parts/*.js: edit the parts, never the chapter file; its sound is remade by
  `bash masters/v26.0/sound.sh` then `python3 -I masters/v26.0/install.py`; his photographs live on the working machine
  only (`masters/v26.0/ref/`, ignored by git). ON A DEFAULT UNTIL HIS WORD (the tracker's §3 and §13, docs/OPEN-ITEMS.md
  C13): the three new voices and the thirteen music cues; Grandmaster Pho's 39 lines (two, `ph3n3` and `ph3n4`, asked by
  name); the ranks of the four; which man in the photographs he is; a picture of the dancers and what the music is; his
  album of the Wai Kru (asked as files); the small dark seated image before the wheel (not made: a sacred image is never
  guessed) and the monks' robes; five places where the build and the plan's own direction (its 3.7) differ; the four new
  sounds of v26.13 (C13 z); the hall's own theme (C in the game until he says a letter), one word of Ton's ending-A line
  (`tn3A1`), the small white figure before the Emerald Buddha (C13 ac).
- **e4c4** (S1·13, v27.0, deploy `6afddc6efa7e6ea6a460d180`): tracker docs/V27.0-E4C4-BUILD.md, plan
  docs/V27.0-E4C4-PLAN.md.
- **e4c5** (S1·14 and S1·15, v28.0; build 118 live, deploy `6b088ff4a047a8cbb1a1e75a`): tracker **docs/V28.0-E4C5-BUILD.md**
  (read first), plan docs/V28.0-E4C5-PLAN.md, debug round docs/V28.0-E4C5-DEBUG.md; built on Opus at his word (R32).
  **`src/chapters/e4/e4c5.js` is GENERATED** by masters/v28.0/assemble.py from masters/v28.0/parts/*.js: edit the parts,
  never the chapter file.

**v29.1, six changes to older episodes** (3 Dec 2026, R112, R113, R115 and R120 to R124; LIVE, build 6, deploy `6b11f249218d4a9fa600e9f8`):
DRIVORA for the car camera brand (episode 3), e3c5's offerings one press a step, e4c1's samnak under dark music from its
first sight (the opening film's arrival and the yard), the first master's Nang Kwak a Phra Ngan everywhere it goes (his
altar's own Nang Kwak kept), Pong on the floor at Lersi Chin's side, ending D's "Somdej from Wat Ban Rai"; then (R115)
the samnak endings' own music dark, the Phra Ngan across the tray, Pong 20 cm further aside; then (R120 to R124) what the
changes broke, found by code and by measure and fixed (builds 5 and 6). Plan, tracker
and every check: docs/V29.1-OLDER-BATCH.md. **`src/chapters/e4/e4c2.js` and `e4c3.js` are GENERATED** too
(masters/v25.0/assemble.py, masters/v26.0/assemble.py, from their parts and FROZEN copies of the chapter before,
`pinned/`): edit the parts. Since 7 Dec 2026 (build 27 of e5c2's run) EVERY generated chapter copies from frozen copies
in its own `pinned/` (e4c4: masters/v27.0, e4c5: v28.0, e5c1: v29.0, e5c2: v30.0), so any chapter may be edited without
breaking the one assembled after it; relbuild proves each from its own folder alone (a frozen copy is never shared).

**Grandmaster Pho's model** (`assets/pho.glb`, key `pho`; masters/v24.49/make.sh; made over v24.40 to v24.56, version by
version in the diary). His look is D: "unlit, except for the robe"; never put lit against it again. Waiting on his
choice: his hands in the floor sit (raised onto the robe, his saved file's robe for that take, or as it is). Each
540-picture blind review by twenty readers costs about 6 million tokens: put its cost to Chad before running one. What it
taught: paint what a cloth is tied to before describing how it looks (tools/clipsheet.mjs --look=bone:<regex>@raw), and
when he names a fault without a side, check both; measure a fix in the FINAL file (a later step can undo it); Blender
here is a tool for the mesh, never for the pictures that judge it; a Blender script iterates its points in memory order
unless sorted by a key no two points share; Blender 5 bakes from a blurred copy of an image unless
render.use_texture_cache is off; measure every frame before judging a picture, and draw a scan's geometry before cutting
it; read a review of a few takes against one of all of them with care.

### Episode 5: The Signal And The Translator (Chad's name, v23.5)

S1·16 to S1·20, cases four to eight, one a chapter, ending on Season 1's finale. ALL FIVE LIVE. Build by build: docs/HISTORY.md, "The current state's diary", Episode 5
(moved there word for word, 24 Dec 2026). **Every chapter file here is GENERATED** by its own `masters/vNN/assemble.py` from `masters/vNN/parts/*.js`: edit the parts,
never the chapter file. Each has a tracker, read first, and a plan whose section 0 holds his words.

| key | title | tracker and plan | parts | on his word, or open |
|---|---|---|---|---|
| e5c1 | The Love Spell That Followed Me Home (S1·16) | docs/V29.0-E5C1-BUILD.md, -PLAN.md; research V29.0-LOVESPELL | masters/v29.0 | |
| e5c2 | The Language I Couldn't Understand (S1·17) | docs/V30.0-E5C2-BUILD.md, -PLAN.md, -CODEREVIEW.md; the HUD's: docs/HUD-LAYOUT-PLAN.md | masters/v30.0 | the HUD's amounts are his picks (R92); a tablet's picture quality closed at his word (R113): never asked again; his look on his own Samsung phone |
| e5c3 | The Room That Didn't Want Us There (S1·18) | docs/V31.0-E5C3-BUILD.md, -PLAN.md, -CODEREVIEW.md | masters/v31.0 | |
| e5c4 | The Thing In The Tree (S1·19) | docs/V32.0-E5C4-BUILD.md, -PLAN.md, -CODEREVIEW.md | masters/v32.0 | |
| e5c5 | The Mirror That Wouldn't Stop Banging (S1·20), Season 1's finale | docs/V33.0-E5C5-BUILD.md (M9's log), -PLAN.md, -DIRECTION.md, -SHOTS.md, -LOGIC.md, -SEAMS.md, -CODEREVIEW.md; the faces docs/V34.0-FACES-PLAN.md | masters/v33.0, light masters/v34.0/light | the thirteen pieces of music, his ear: https://claude.ai/artifact/WWLFYbexPVuTs6d9mdSLJp |

THE FINALE NOW: the night played as a horror drama (choices with a moth, quick moments, DON'T MOVE, ANSWER IT, glimpses); its people lit by the place they stand in, acted by a real performer's
recorded face and body on every line, walking evenly, shot with an operator's hand; the bridge into Season 2 after the season's last card.
   LIVE NOW: build 308, deploy `6b37ba6fa9dbf5e3566af58b`, 1608 files identical; snapshot /home/user/e55-s308a; chapter sha1 ea3d7988118e; from 9c4a1929a1 (01 Jan 2027, 14:39 UTC).
   STILL OWED: his word on the opening's stutter (R109: his phone, or its ?diag). SEASON 2: "Not yet", his tap of 24 Dec 2026 (R183): never raised again until he does (its plan: docs/V34.0-SEASON2-PLAN.md).
   HIS ASKS, EACH WITH ITS STATE: docs/V33.0-E5C5-ASKS.md and his page https://claude.ai/artifact/GvGJDFm1WfqdpoXTfJuq9e, both written by masters/v33.0/asks/asks.py (a new message is a row there: tools/rec.py).

### Docs every session uses

- **docs/WORKFLOW.md**: how all work runs (the first section above is its law). docs/SEAMS.md: every declaration a chapter may make. docs/v34-notes/: what the agents of 24 Dec 2026 wrote as they worked.
- **THE SHEET IS v199, PUBLISHED 30 Dec 2026** (`masters/v35.0/masterz-text-v199.xlsx`: against v198 six credit rows added (Poly Haven's scans; the free models' makers) and twelve voice lines of e5c3 that the last one lacked; nothing changed or gone; the tabs' ends read
  back). The link to give Chad:
  https://docs.google.com/spreadsheets/d/1U1Q7f5qpOllPZVLRlVrofpX0qcaAfTRP5iq_b0nxTjo/edit
  Every earlier version, its link and what it changed: docs/HISTORY.md, "The sheet, version by version" (v195 to v177 moved there 24 Dec 2026).
  The base64 ceiling is gone: the Drive connector's `create_file` takes a FILE REFERENCE (`sha256:<hex>:<path>`, filled in
  on his approval), so a workbook goes up whole at any size; read it back tab by tab with the Sheets connector's
  `get_values` and compare every cell before the link goes to him (docs/EDITING-TEXT.md, "THE CURRENT SHEET"). Every
  sheet version's diff, v173 back to v75: docs/HISTORY.md, "The sheet, version by version" (newest first; a new version
  goes at its top).
- `docs/LEARNINGS.md`: every hard-won lesson (CSP traps, audio traps, cutscene staging, test flakiness). When something
  here looks weird it is probably load-bearing: check there first.
- **docs/OPEN-ITEMS.md is what is still open** (31 Oct 2026, every item checked against the code): what can be done on
  his word, the episode 1 fixes needing his OK, what waits on him, what is not built yet. Cross an item off there the day
  it is done, with the version.
- `docs/AUDIT-2026-09.md`, the standing AUDIT: Chad asked for a deep pass over all five chapters, the engine and the
  phone-vs-desktop framing question, saved to revisit. Its four confirmed bugs (ch3's medium never moves his head in three
  cutscenes; ch4's fan keeps spinning through its own silent beat; the volume slider skips a cutscene; a light dip can
  stick dimmed): the slider's fixed at v6.6 (a tap no longer skips a scene); the other three still in the code, left at
  Chad's word (14 Nov 2026, "Skip": episode 1 stays as it is; docs/OPEN-ITEMS.md B6). Also its fragile-but-not-broken list
  and the viewport answer. **Read Part One before touching cutscene framing**: the camera's 72° is VERTICAL and fixed, so a
  portrait phone is a CENTRE CROP at a third of the width, which helps as often as it hurts; a global lens change is the
  wrong fix, argued against there in full.
- With TWO notches in it now: **a bought rig is sized and grounded from its POSED BONES, never from any bounding box, and
  never from the file's own units.** The arms rig (v3.8) and the mother (v4.7) both arrived through FBX at the wrong scale
  with a bind pose standing somewhere their animation does not.

## The history (docs/HISTORY.md)

Every release from v2.1 on has an entry in **docs/HISTORY.md**, word for word as it stood here until 31 Oct 2026 (after
v24.23): what Chad asked, what shipped, what was measured, the traps on the way. Search it for a version (`- **v14.3`), a
chapter's key (`e3c4`) or a system's name before changing it.

**Writing it, from now on.** A release's entry goes at the END of docs/HISTORY.md's "The releases", its version first, as
always. This file gets only what every session needs: a NEW standing rule from Chad, into **Chad's standing rules** with
its version, and the current state above (what is built, what is next, the sheet's version). Nothing that belongs in the
history is written here again: that is how this file grew to 111,000 words.
