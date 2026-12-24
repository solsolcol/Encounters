# HUNT-GONE: what stood in the finale on 22 December and does not now (17:31 UTC, 24 Dec 2026)

## Method
Both builds opened on the rented machine: 162 (f6b836e4) and 179; the scene's inventory (1,444 / 1,742 drawn things) compared as occupancy grids; 490 moments of 15 films drawn in both (phone and desktop); 7 phases of play drawn in both, 385 pictures each; the code of every part read line by line.

## FOUND
1. (told main 17:58) ZAVIER'S WHITE SHOES BLACK since build 179: c_cast.js filmLightHook skips the full body's `zshoe` (its material already dressed on the light body), so it never gets `aSky`. Mend: plSky per mesh before the material loop.

## THE SAME (proved)
- rooms, corridors, lobby, lift: nothing of 22 Dec's occupancy missing (9th floor's only gap = the hotel's painted outer wall outside the window, now built: R153/R156)
- play, seven phases: hotspots, words, lights, people, beds the same; `ask`'s third option reworded (R125, ef5f3dae)
- voice lines: none gone (1,943 -> 1,945), two reworded; sounds: none gone; screen words: none gone

## The second look, on build 181 (live 17:58) against 162
- shoes: mended by main (fe081c9d, for 182)
- HER HAIR AND HIS NO LONGER BLACK since 179: back of her head at the desk 4,1,1 -> 36,25,20 (179) -> 44,33,27 (181); her hair in the corridor 11,4,2 -> 44,31,23 -> 51,34,23; his 1,1,1 -> 33,23,16 -> 15,7,4. Being bracketed (PL.sheen).
- a black stripe down the back of her trailing trouser leg (endA ch55a2+6.3), black shards at the hem (mirror back, glimpse 3): the traced shade; HUNT-WORLD's new p55sky being tried on these moments
- the polished wood purple since 181 (dressing table front in B, wardrobe side at the knock 11,3,1 -> 26,7,2 -> 43,33,48)
- the lens stands where it stood in 394 of 490 phone moments, 432 of 490 desktop; the rest re-aimed on purpose (R81-R89, the phone pictures of 23 Dec)
- (182) the trouser stripe and the clerk's neck: gone with HUNT-WORLD's new shade; violet wood: gone (main, b88d86ba)
- hair: half of the lift is the GRADE'S `foot` (blacks no longer crushed), which came with e31ee977 (build 179), half the light; hair paint x 0.4 in the hair's own mask makes it black again without touching the rest (pictures pic/sh5/hair-*.jpg)
- a body's piece missing in single pictures (her face at endA ch55a2+6.3 in 181; bodies and faces in many pictures of 162): 600 draws of one moment being counted (enc/rep.mjs)
