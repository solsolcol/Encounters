# L-CAM: the finale's camera for every older film (`filmLife`, the hundred-and-eleventh seam)

Lay it: `git apply l-cam.diff` (14 files; ten lines replaced, all in src/main.js, chtest.js; nothing else taken away). `src/films/hand.mjs` (the finale's own arithmetic), `over.mjs` (lays it and takes it off), `heads.mjs` (everybody's eyes, read off their own bodies), `looks.mjs`.

## How a chapter asks for it (its own file; for a generated chapter its `z_tail.js`, beside `films:`)

    filmLife: { '*': { hand: 0.8, breath: 0.7, walk: 1, soft: 1, focus: true, place: 6, look: 'film' }, intro: { ... }, endB: 0 }

`'*'` under every film, a film's own name over it, 0: that film exactly as it is (his settled films, his photographs of the Wai Kru). Every word: the head of over.mjs.

An added close picture (`cut`) wants two words of the stage (d_play.js, beside `films: FILMSAPI`):

    filmHead: (n) => cast[n] && cast[n].group,
    filmCut: (n, how) => { if (how === 'draw') { lodTick(); peopleLevels(); } },      // the full body near ITS lens; 'soon' comes 0.8 s before: ask for the file there

(or no hook at all: `on: [x, y, z]`, the place of somebody's eyes; then the body drawn is the one the film's own lens chose.)

## The strengths, chapter by chapter (what the trial films were drawn with)

| | hand | breath | float | walk | soft | focus | place | look | |
|---|---|---|---|---|---|---|---|---|---|
| e5c4, the night's films | 1.1 | | 1 | (it bobs by itself: found, left alone) | | true | 9 | night, half | the turn: hand 1.5, no place |
| e5c4, the endings (day, the flat) | 1.1 | | 1 | | | true | 9 | film | |
| e5c4, the opening | 1.0 | | 1 | | | true | | night 0.4 | four `cut`s: Ryan 20.9 to 24.0 ("Enough, Auntie"), Desmond 41.7 to 45.8 ("No. No, no"), Lily 52.4 to 57.0 ("don't anyhow point"), Ryan 78.2 to 80.9 ("What are you looking at?"; to 82.6 it hid the film's own glance at the road, 81.3: found by tools/lens/hides.py, which every `cut` is read by) |
| e3c1 | 0.8 | 0.7 | | 1 | 1 | true | 6 | film | the opening without `place` |
| e2c4 | 1.1 | 0.8 | | 1 | 1 | | | none: his night and the flare's red are better as they are | |
| ch3 | 0.8 | 0.7 | | 1 | 1 | true | 6 | film | |

The rule behind them: hand 0.8 where it is calm, 1.0 to 1.1 as a rule, 1.5 only where the film is meant to frighten, never more than 1.7 (his "natural"); `focus` and `place` only in chapters whose people stand near; `walk` and `soft` in every chapter whose films are his own eyes on foot (episodes 1 to 3: lenses that set off and stop in one frame).
