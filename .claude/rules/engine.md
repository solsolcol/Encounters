---
paths:
  - "src/main.js"
  - "src/**/*.mjs"
  - "src/chapters/**"
  - "tools/patchthree.mjs"
  - "build.py"
---
# The engine, a chapter's code, speed (whole: docs/rules/engine.md, architecture.md, phones-and-hud.md; words a chapter may ask: docs/SEAMS.md)

- A chapter is a declaration the engine reads; what the engine does for one chapter it does by a word any chapter may declare. chaptertest.mjs says what a declaration must hold.
- The chapter's file is made from its parts: change `masters/up/<ch>/parts` then `python3 tools/assemble.py --chapter <ch>`, or change the file then `tools/chapterparts.py take <ch> --sure` (the file wins over the parts: never after laying new parts in).
- A name is never used twice in one place; the build's own checks (clashscan, namescan, glslnames, twinkeys) stop it.
- Faster means the same picture, light and sound to the last point: proved by tools/place/leansame.py on every chapter, one build against itself with the saving off (each saving has an `?opt=` switch). Nothing thinned, hidden early, loaded late or made smaller.
- Work belongs under the loading word, never in play. No stutter: nothing compiled, decoded or uploaded while he walks.
- A change is seen on a phone held up, a phone on its side, a desktop, and on a real graphics chip (the rented card, the Mac).
- Every HUD element has its place in docs/HUD-LAYOUT-PLAN.md; nothing overlaps at any size.
