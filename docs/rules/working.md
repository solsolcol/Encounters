# HOW THE WORK GOES, AND WHAT IT COSTS HIM

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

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
2c. **A RULE THAT MUST HOLD STANDS WHERE THE STEP IS, NOT ONLY HERE (R417, 1 Jan 2027: "Your rules dont even work, you dont even remember them")**: this file is read when a day begins and has faded by the time it is needed. So what he has had to say twice becomes a LOCK at the step itself, the same hour: `.claude/hooks/telling.py` (no line is voiced before the whole telling stands in docs/telling with the new line in its place), `nowait.py` (no slow step in front of me); and his few words for each kind of work (words, cameras, places, light, people, speed, a build going out) come back at the very step that touches it, by themselves (`.claude/hooks/atthestep.py`: a new ruling of his is a line there as well as here). None of them is ever loosened to get past it.
8. **A QUESTION FROM HIM IS ANSWERED AT ONCE, on one phone screen, while the work goes on**; every message of his is on record,
   word for word, before any work on it (`tools/rec.py`).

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
- Smart loading: no stutter, no late pop-in, nothing heavy while the world is on screen. (v14.15)
- Checkpoints and milestones, with plan, steps and progress written down so the work survives memory loss; queued asks
  recorded verbatim in a plan doc before work begins. (v13.0)
- Before calling a batch done, check every ask of his against the live build, by the thing itself. (v17.0)
- A debug request covers the whole chapter in depth, not only what he named; a pass that was not enough is said honestly.
  (v24.2)
- "Finish all of it" (or "what else is not done") means everything HE asked, for the chapter he is working on ("Why are
  you working on old chapters? I didnt ask for that, did i? I only asked for the latest chapter"): an old chapter's open
  item or my own finding is never started unasked, only listed for him. (v26.12)
- What he drops is closed for good: never asked again, withdrawn from every doc that carried it. (v5.23)
- His own models get no credit row; everyone else's work is credited with its link; a credit row goes when its asset
  leaves the game. (v5.23)
- Correcting something, never overshoot to the opposite extreme. (v22.0)
- "This should be a standard": the engine owns the behaviour for every chapter, not just the one that asked. (v8.7)
- Newest generation models; a service is never reported out of credits from an estimate: check the real balance. (v22.4)
- A finding outside the ask, or one that would change every chapter or the base game, is listed for him with the reason
  and left as it is. (v19.2)
- A chapter is built to full completion, nothing skipped, with its own music and sound generated. (v23.6)
- Efficiency up, standards and quality exactly where they are ("I dont want quality and creativity and standards to drop
  because of this change, i want efficiency to improve while keeping the same standards and quality"): his asks in one
  shot, one build, one deploy, one round of checks at the end ("cant you do all of my asks in one shot, deploy, test once
  probe once?"), not a release per ask. Each ask designed fully before it is built (what the real place has, what each
  shot sees), so the photographs confirm instead of discover. Work saved by commits as it goes. Every check this file
  asks for still made, once, where it can catch something, never repeated after each tweak. A generated model's own
  checks (the reference picture, each model on its own) are part of making it, not probes of the game. (v24.35)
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
- A PICK IS ASKED OF HIM AS CHOICES TO TAP, NEVER AS A PAGE TO READ ("Im not gonna read through all of them, give me
  options to press here", 7 Dec 2026, R90, of thirteen lesson-card drafts sent as a page with "reply with the numbers"):
  what is his to choose goes to him in the conversation as options he can press (the question tool), each one short: the
  thing and why in a line; a first question that lets him take the lot in one tap, and a tick list only if he asks to go
  through them. The page of detail may exist beside it; it is never the way he answers. (v30.0, R90) AND NO REPORT ENDS IN QUESTIONS HE HAS TO TYPE ANSWERS TO ("You expect me to type my reply to so many questions from you?", 24 Dec 2026,
  R182 of docs/V33.0-E5C5-PLAN.md): what I can decide I decide and say; what only he can settle is one tap, one at a time. (v34.0, R182)
- AGENTS WORK AS THE WORKFLOW SAYS (points 3 and 4 above; docs/WORKFLOW.md sections 3, 6 and 7): his R117, R158 to R160, R213 to R220 and R226 of
  docs/V33.0-E5C5-PLAN.md ("Spawn as many agents as possible working in parallel, all on opus 5.6 max effort, with proper full context and all md amd rules
  provided to them just like what you have access to"; "Dont u need to review each agent's code and work too"). They stand over his "No helpers, I do it all" of 30 Nov
  and 4 Dec 2026, kept with its story in docs/HISTORY.md, "Rules replaced". What stays of it: no agent's work is ever taken on its word, and the judgement of a
  body, a picture, a line or a direction is mine, with the plan in hand. (v34.0, R226)
- EVERY PIECE IS JUDGED FOR WHAT IT MEANS AND HOW IT LOOKS, NOT ONLY WHETHER IT IS BROKEN ("Why is it white smoke? Does this
  make sense to you? And why it looks so ugly", R57 to R61 of docs/V32.0-E5C4-PLAN.md). Before anything is built on, two answers
  are written in the tracker: what is it in the story, and does its look say that (white is holy light, gold Pho's and the
  player's breath, a spirit's own is dark); and does it look like a finished game. Every picture is read for both. (v32.0)
- A CHOICE PUT TO HIM IS ONE QUESTION AT A TIME, AND A LONG ANSWER IS ASKED AS AN ORDINARY MESSAGE ("I typed so much, why
  did it disappear", 14 Dec 2026, R14: twelve genres were put to him as three questions in one choice; one tick came
  back and nothing of the long answer he typed into it). Taps are for a pick among a few short options; where he is
  likely to write (his own idea, a design, a correction), he is asked to write it as a normal message, which is saved
  the moment it arrives. Never three questions in one choice. (v32.0, R14)
- WHAT HE HAS ASKED ONCE IS DONE EVERYWHERE IT APPLIES, WITHOUT HIS PROMPTING ("Why did i have to keep promoting you? Why werent
  you able to do it all on your own?", R57, after R52 to R56 came one by one about endings C and D). Before an ending ships
  it is read as a story by v21.30's test (what he does, how it is answered, what it costs, what he understands, said through
  to its last line, never stopping on a quoted lesson); a take that carries a feeling (a groan, a cry, a shout) is picked by
  its measured strain (voiced length, pitch held up and moving, brightness: R52's groan), never by the house rule's tighter
  read alone; a room the story calls frightening is designed for fear (its light, its sound, something moving, something
  glimpsed), not only darkened; a fault he names in one ending (a groan, a cut, a silence) is looked for in every other
  before the build. (v31.0, R57)
- HIGGSFIELD'S RENTED GRAPHICS CARDS ARE FOR THE HEAVY WORK ("I topped up my higgsfield. Use higgsfield for its gpu renting", 24 Dec 2026, R189): what this machine cannot do (a big model run, a light bake, a render) is done there, its price said. (v34.0, R189) "Rent the cheapest gpu" and "Stop asking me for permission, just do it" (R203, R204): the L40S, switched on and off as the work needs, no question each time, the cost written in docs/V34.0-GPU-LOG.md and told.
- WHAT A LEVEL NEEDS IS MINE TO FIND OUT, WHOLE ("Im tired of having to think for you ... it should have been your job to find out what you need to make things at that level", 24 Dec 2026, R199): before the first build, not after his next complaint. (v34.0, R199)
- WHAT IS DONE TO AN OLDER CHAPTER MUST CLEARLY BEAT WHAT IS THERE ("you need to be very careful not to break anything, and be sure the framings are perfect on mobile and desktop and careful to check for issues with how it all looks. Whatever you do for the older chapters need to be
  clearly superior and better to what currently exists, which is carefully curated and done with my taste, so you need to surpass it clearly", 24 Dec 2026, R240): each change laid beside the old one, phone and desktop, before a judge who does not know which is new; a tie or a doubt keeps the old one; his picks (a line, a look,
  a shot, a sound) are never undone in passing; the chapter is played through to every ending before and after. AND NOTHING IS REMOVED ("You should not remove or delete anything from the older chapters, but you can add to them"; "you can add more things or new things or improve, enhance, refine, upgrade, but not delete or remove anything", R241, R242): every line, shot, beat, choice, game, prop, person and sound there now is there after; what is made is added. Tracker: docs/V35.0-ALL-CHAPTERS-PLAN.md. (v35.0, R238 to R242)
- THE LOADING DOES ALL THE PREPARING, IS MADE SHORTER BY CRAFT ALONE, AND ITS NUMBER IS TRUE ("it runs fast and then stays at 99% for a very long time in every chapter"; "find ways to improve the entire loading speed, without sacrificing or compromising anything ... I'm talking pure technical optimization"; "must not come at the expense of anything. Or resorting to any tricks or reducing or removing anything"; "The loading phase should take on as much work and preparation as possible, so that realtime gameplay can be as light and smooth and lag-free and stutter-free as possible", R372 to R375): the number goes by time (src/loadbar.mjs); a wait is shortened by order, by work done beside other work and by smaller parcels of the same thing, each proved the same to the pixel; nothing is left for play or a film to make (tools/gpu/latefirsts.mjs says what is), and nothing is thinned. (v35.0, R372 to R375)
- WHAT HAS WAITED LONGEST HAS A LANE OF ITS OWN ("You have alot of work and tasks and asks on your hands now. Are you sure you have a proper plan? And wont forget anything?"; "I think you have already forgotten many things i asked for", R376, R377, and he was right: moving faces, bodies, bare places had stood behind the light for days): the open list in its order stands at the top of docs/V35.0-NOW.md; an ask that has waited goes on beside the newest work, never after it, and every report says what is still waiting. (v35.0, R376, R377)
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

