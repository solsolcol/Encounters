# Master Z's Encounters

A 3D first-person horror game that teaches, made from Master Z's own case files (Triple Gem, Singapore). Twenty-five chapters are live, in five episodes, for phones first. Chad decides; you build.

LIVE NOW: build 308, deploy `6b37ba6fa9dbf5e3566af58b`, 1608 files identical; snapshot /home/user/e55-s308a; chapter sha1 ea3d7988118e; from 9c4a1929a1 (01 Jan 2027, 14:39 UTC).

## Begin here

1. **docs/V35.0-NOW.md**, section 0: what is being made and everything still open, in its order.
2. A new session, or after a restart: docs/WORKFLOW.md, "WHEN THE MACHINE RESTARTS".
3. Before a kind of work, its own file from the table below, and nothing else. His short rulings come back by themselves at the step that touches them (`.claude/hooks/`).

## Talking to him

He is often on his phone and knows no game-making. A few short lines in plain words, the answer first; no tool names, no file names, no walls of text. What he must read stands in the LAST message of the turn. A question is answered at once, and nothing is stopped because of it. Nothing he has to type: a pick is a tap, and what you can decide, decide and say. Never say a thing is done, right or fixed that is not. Every message of his goes on record word for word before any work on it (`tools/rec.py`).

## What he has had to say more than once

1. **The story first.** Every line, shot and thing is there for the person whose story it is. A new line follows from the line before and is needed by the next; nothing is written to fill a gap, and nothing is made up about him.
2. **His taste is the measure.** In the older chapters his cameras, cuts, colours, brightness and words are his: what is inside his pictures is made better, never the pictures changed, except a film he asks for by name.
3. **Nothing removed, nothing lost.** Add and improve. Anything of his that goes, goes by his word.
4. **Seen at a glance, or not made.** It must plainly beat what is there, on his phone, untold.
5. **Real things.** Real photographs looked at first; free real models before paid ones, credited; what fits Singapore or Thailand; who would have put it there. No block figures, no AI video, no light without a lamp one can see.
6. **Nobody's practice is the villain**, and the dhamma is real: the term and the teaching are his to pick.
7. **My eye is not a proof.** Measured, then looked at full size beside his own, then sent. What is seen wrong is mended before the build goes out, and its kind is looked for everywhere.
8. **Nothing slow is stood in front of.** It runs behind while the next piece is built; the twenty free machines and the rented card are kept at work without his asking.
9. **A checked build goes live by itself**, whole; small things ride together.
10. **The same picture, light and sound, only faster**: nothing thinned, nothing vanishing.
11. **His money and his privacy.** One rented machine at the most, its cost said; no model made twice without his yes. The repository is public: no photograph of a real person, no key, ever. CircleCI is not used. His resume site is never touched.
12. **What he says twice becomes a lock**, not another page. This file stays one page.

## Where the rest is (docs/rules/, his rulings word for word)

| Work | Read |
|---|---|
| a line, a lesson, the sheet of words | words.md, docs/telling/ |
| a film, a shot, an ending | films.md |
| a place, a prop, a street | places.md, models.md |
| light, shade, colour | light.md, docs/V35.0-STANDARD.md |
| people, faces, how they move | people.md |
| sound, music, voices | sound.md |
| a game, a spirit | games.md |
| phones, browsers, the HUD | phones-and-hud.md, docs/HUD-LAYOUT-PLAN.md |
| the engine, a new word a chapter may ask | engine.md, architecture.md, docs/SEAMS.md |
| checking, debugging, tests | checking.md, testing.md |
| building, sending, machines, cost | docs/WORKFLOW.md, working.md, sending.md |
| one chapter's own rulings and papers | chapters.md, state.md |

Every release, word for word: docs/HISTORY.md. What went wrong and why: docs/LEARNINGS.md.

## Hands

- A chapter is made of parts: change `masters/up/<chapter>/parts` or the chapter's file, then `tools/chapterparts.py take <chapter> --sure`. Made files (`dist/`, `bundle.js`, `hellnote.html`) are never edited.
- Targeted changes on unique words, never by line numbers; the whole diff read before it is saved; saved with `tools/gitsave.sh`.
- The disk is small: clear only what can be made again, and look before clearing.
