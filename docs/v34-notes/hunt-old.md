# HUNT-OLD: did the last two days break any of the 24 other chapters, the title, the menus or the HUD? (R224, 24 Dec 2026)

Compared: build 162 (f6b836e4, 23 Dec 03:17) with build 179 (live 24 Dec), then 179 with 181 (live now). Both old builds made from git on the rented
machine: /root/hunt-old/old and /root/hunt-old/new, left standing for the others.

## 1. By the bytes
- Every file the site serves carries its own content's fingerprint in its name. Leaving out the finale's own files, the test chapter, game.js, strings.js
  and the two pages: 820 files in 162, 820 in 179, 820 in 181, ONE fingerprint over all their names (46aeffdb...). So every model, picture, sound and the
  code of the 24 other chapters is the same to the byte. The new quick reading of the build's sound tables (R225) moved no sound of any chapter.
- What is left that could reach them: game.js, strings.js, index.html, hud.html. 179 to 181 changed one line of game.js (the episode card's button, only
  for a chapter that has a closing film: the finale alone) and nothing of the pages or the words.

## 2. By reading
- The 95 changes of 162 to 179 in the engine, the page, the words, the build and its tables: a verdict for each in hero/ledger/hunt-old.verdicts.tsv
  (sound or meant; none a fault). No test was made weaker.
- What of them another chapter can reach at all: the bag, an item's bigger view, the unlocked item, the question's sheet, the title's logo, e3c5's gauge
  (all measured by the page as it is seen, `--pvh`, the same number where no browser bar is up); the bag on a sideways or short window; two credits rows;
  the build number; e4c1's drawn phone never taller than its page; e5c4's rails (mouse free after the pause menu, I opens nothing); e4c5's fight (a late
  pointer lock let go).

## 3. By pictures (the rented machine; chance seeded, time stepped by the probe: sweep.mjs, windows.mjs in ag/hunt-old)
- Phone 390 x 844: 24 chapters, 555 moments (the film at eight, play at its start, behind, at four places he can walk to, the bag, an item, its bigger
  view, the menu, the question, an ending at four, both cards), each drawn twice by the old build and twice by the new. What BOTH new runs show and
  NEITHER old one does: the credits' two new rows and the build number; all else is ceiling fans, people's breathing and his hand's sway.
- Desktop 1280 x 720: 582 moments, the old build twice, the new once: 74 leads, every one opened: fans and their shadows, the hand, the crowd's
  movements, drifting notes, and the machine's own fault below.
- Every chapter in both builds: the same states to the last card, film and ending lengths, places he can walk to, sounds asked for; 0 page errors, 0
  console errors, 0 missing files; the same time to open; the same count of shader programs and textures.
- Windows on seven page sizes (390x844, 384x650, 320x553, 740x340, 844x390, 1280x720, 800x600): 90 of 119 the same to the pixel in every box; the rest:
  the credits' two rows (7), and the bag (22): see 5.
- THE MACHINE'S OWN FAULT: about 1 to 2 of 100 pictures miss ONE PIECE of the world (a wall, the hand, a soldier, the sofa), in the old build (26 of 1,644)
  as in the new (17 of about 1,690). HUNT-WORLD has its cause: the game's list of things to draw is whole in those pictures, the card's driver drops one.

## 4. The game's own tests on the live build's engine: 21 of 21 green (csp, census, ghost, motion, pile, step, sanity, tick, sound, perf, restart, cine,
  text, hosted, state, resume, inv, menu, title, final, leak). Here: chaptertest, namescan, swallowscan, clashscan, cssscan, usebefore, undefscan,
  dupfuncs, shadowscan: nothing. The engine test, the walk test and the HUD test are H-OWED's.

## 5. The one change seen that nobody asked for (small)
- Build 176's mend of the bag for a phone turned sideways also reaches a computer's window (the wide form is taken by any page under about 800 px tall):
  a clicked item's picture 62 px for 108, the hint under it gone, with room for both. Before 176 a long item's name was cut off at the top there, so the
  mend itself is right.
