# The net under the older chapters: how each one moves, sounds and reads, kept

Chad, 24 Dec 2026 (R240 to R242): *"you need to be very careful not to break anything"*; *"You should not remove or delete anything from the older chapters, but you can add to them"*.

`tools/inventory.mjs` keeps WHAT is in a chapter (films, lines, props, choices), and `check` runs it first. This keeps HOW IT GOES, from moment to moment: `tools/net/<chapter>.json.gz`, one file a chapter, made by stepping the BUILT game in plain Node: no browser, no graphics card, no pictures.

    node tools/net/net.mjs check [keys]            the build in dist/ against what is kept; exit 1 at one difference that is not allowed
    node tools/net/net.mjs against [keys]          the same build against the live site (or --from <a folder>): what a change to the engine does, whatever is kept
    node tools/net/net.mjs write e3c2              keeps what it does now (after its upgrade is live, in the same commit)
    node tools/net/net.mjs twice [keys]            steps each twice: they must be the same
    node tools/net/plant.mjs                       plants twenty-one faults, one at a time, and says which the net catches

`keys`: `e3c2`, `e3` (an episode), `e1` (ch1 to ch5); none: all twenty-five. `--build <dir>`: another build. `--only "film door,ending A"`: a part, for the minutes in which a film is being worked on. A chapter whose scripts and files are the very ones it was last found the same with (`stamps.json`) is not stepped again; `--all` steps it, `--stamp` writes down that a check found nothing (the kept files themselves are only written again when a chapter was MEANT to change).
What it costs: about half a minute to two minutes a chapter on one core and 2 GB; on GitHub's machines, all twenty-five side by side: `node tools/net/net.mjs farm --by <you>` (`--patch f.diff`: a piece not in the tree yet).

**NOBODY HAS TO REMEMBER IT.** A build's own suite on GitHub's machines holds it by itself (`tools/farm/farm.py`, the jobs named `<build> · net <chapters>`): the chapters whose files the build changed, all of them when it changed the engine or a shared file; red in docs/FARM.md like any other harness. When a build that changed the engine has come out green there, `node tools/net/net.mjs stamp --build <its snapshot>` writes that down in a second, and the builds after it step only what they change themselves. A CHAPTER STILL BEING MADE changes with every build and is not held: `write <key> --open "why"` marks it so (the finale, until it is closed), `write <key>` without the word ends it; `against <key>` says meanwhile what a change to the engine does to it.

## What is held

Each segment stands alone (the stage put back, its own row of chances, its own hour of the clock), so a film made longer or a phase added moves nothing in any other. The game's clock stands still from Start to the opening's first picture: a start made faster or slower is no other film. The segments: the opening; play as it begins; every phase; every film; every ending by its own choice; every thing that can be pressed in every phase, and three seconds of what answers.

| | how often | how fine |
|---|---|---|
| the lens: place, turn, tilt, roll, width | ten times a second | 1 mm, 0.02 degree |
| every body shown: all its joints | ten times a second, a mark for each second and each joint | 1 mm; how far: to the centimetre, the six nearest |
| everything that moves by itself; every light (strength, colour) | ten times a second, a mark each | 1 mm; 0.001 |
| what stands where, its turn, size, shape and paint (a drawn sign by its strokes) | as each segment begins; paint again each second | 1 cm |
| who and what comes into sight or goes | ten times a second | a tenth of a second |
| the sky, the fog, the exposure, the grade, the focus, the black over the picture | five times a second | a fiftieth |
| each sound asked for (which, when, how loud, how fast), each line said, each bed's strength | as it happens | a tenth of a second, 2 % |
| each word on the page | as it changes | the letter |
| what can be pressed, and how the game stands at the end (phase, order, numbers, where he stands) | at each segment's end | |

**`ITS OWN CODE BREAKS`, the first line whenever the game threw an error it did not throw: read that first, the rest mostly comes of it** (a film whose frame throws stands at its end for twenty seconds and is told as sixty other things). A piece laid by line numbers alone (`patch` on a plain diff) on a chapter that has grown since does this in silence, and `node --check` passes it: lay with `git apply`, which refuses what does not fit, or `git merge-file`.

A difference is told as film, second, who, how much: `film door · the lens 2 cm off (most at 3.1 s)`, `p4mala, 0 to 7 s: L hand, R hand, up to 14.2 cm (R hand, 2 s)`, `the line rv4A2 is not said (3 s)`.

NOT HELD: the picture itself (light as it falls, shaders, what a phone really draws): that is the three tools below and the blind judge. A game's course in play beyond its first seconds. What a chapter was found to do a little differently after another beginning (a flame's phase, the pitch of a footstep) is written in its file as `loose`, by name and by how much, and only that much is let pass; a film or a phase that strayed far is stepped in a page of its own (`alone`), where it always begins the same.

## A FIRST SITTING

A chapter here is stepped in one page, so its sounds are mostly unpacked by the time a part asks for them; a player hears each for the first time. `node tools/net/net.mjs first [keys]` lets go, before every part, of whatever had not been unpacked as play began, steps at a phone's sixty frames a second, and lets unpacking take its time (`--wait 60,12`: 60 ms and 12 a second of sound, a slow phone; `--wait 2,0`: a fast machine). It tells what is asked for and never heard, and every line begun twice within a second and a half (then it ends with 1). Run it slow AND fast: a double of 24 Dec 2026 was heard only where a sound was unpacked in under ten milliseconds. A game's own course beyond its first seconds is not in it: that is the exam's.

## THE SAME PICTURE, of any chapter

On a machine with the graphics card (`source /root/env.sh; export REAL_GPU=1`; `DESK=1` for the desktop's page). One build drawn twice is the same to the last level there, so whatever is told is a change:

- **Which seconds of which films?** `SMALL=3 ENC_DIST=<before> OUT=a node tools/gpu/hsame.mjs e2c4`, the same for the new build into `b`, then `python3 tools/gpu/changed.py a b`. Every film and ending played through, a small picture kept of every third of a second: a whole chapter in 40 s. It ends with the very line that shows the strongest moments at full size.
- **Is this very picture the same?** `ENC_DIST=<build> OUT=<folder> N=6 node tools/gpu/hsame.mjs e2c4 [A=12.3,20.1] [phase:line]`, then `python3 tools/gpu/hsame.py <folder A> <folder B>`: full size, pixel by pixel, bone by bone; films, endings, play as it begins, every phase. Both folders must have been asked for the same things.
- **The page itself** (title, credits, chapter list, bag, menu, question, card, and play from places he can walk to): `KEYS=e2c4 VIEW=phone OUT=<folder> node tools/gpu/sweep.mjs`, then the same `hsame.py`.
- **A few pixels differ where nothing was changed?** Draw both builds again with `SORT=1`: things at one depth are then drawn by their place, not by the number each was given when it was made. The same now: only the order in which things are made has changed (a file asked for sooner), nobody's fault.

Without a card: `python3 -I tools/farm/farm.py film e2c4 --patch f.diff` (stills of films and endings, before and after, on GitHub's machines).

## How a chapter's upgrade uses it, when things ARE MEANT to change

1. **Before the first line is changed**: `check <key>` on the live build says `the same`. If not, the file is old: `write` it from the live build first, alone in its commit.
2. **A parcel says beforehand what it will change**: `tools/net/allow/<key>-<n>.json`, a list. Everything that is not in it is refused. The lists that lie there are read by themselves (`--allow none`: without them).

        [ { "chapter": "e3c2", "seg": "film book", "kind": "lens", "why": "R244: the film-maker's camera, shot by shot (plan, parcel 2)" },
          { "chapter": "e3c2", "seg": "film book", "kind": "body", "who": "p32*", "from": 4, "to": 9, "most": 12, "why": "the head and shoulders go with the talk; the hands stay where they were" },
          { "chapter": "e3c2", "seg": "*", "kind": "sound", "sign": "new", "why": "footsteps under every walk (added, R242)" } ]

   `chapter`, `kind` and `why` always. `kind`: lens, body, mover, light, thing, paint, seen, look, sound, line, bed, words, press, state, length, segment, error. `who` and `seg`: names, with `*`, several with `|`. `from`, `to`: its seconds. `most`: how much at most (centimetres, degrees, seconds or per cent, as the kind has it).
3. **What is GONE is never let pass by a wide line.** A line, a prop, a person, a sound, a thing to press that was there and is not: only an entry with `"sign": "gone"` that names it allows it, and his law gives no reason for one but his own word (a thing REPLACED by a better one is `gone` and `new`: both named, the reason saying which stands for which).
4. **While it is built**: `check <key> --only "film book"` after each step. A line of the list that allows nothing any more is told, and taken out.
5. **Before it goes live**: the whole chapter with its list: `the same, 14 allowed`. And ALL twenty-five when the engine or the shared library was touched: there one difference refuses it (`net.mjs farm --by <you> --patch f.diff`: about ten minutes when the machines are free).
6. **Once it is live**: `write <key>`; it lays the chapter's lists in `allow/done`, each with its build's number: the record of what was meant.

**Is anybody seen less than before?** `node tools/net/seen.mjs <key> --new <its file as it will be>`: how many seconds each head and each thing stands inside the picture of every film, today and after, on a phone and a desktop (his R241). It ends with 1 when somebody, or something, is seen less than half as long. What stands BEFORE a thing it cannot know, and a door that now shuts sooner hides what was behind it: each line is read against the pictures.

A new chapter: a row in `ways.mjs` (from which phase each film is played, which phase opens its question, its phases in order); then `write`.
