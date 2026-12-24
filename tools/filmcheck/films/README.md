# tools/filmcheck/films · one table a chapter for the motion check

`page.js` holds what is measured and is nobody's. A chapter is told to it here, in `films/<key>.js`: a function `(K) => { ... return { ... }; }` that begins at the beginning of a line and is evaluated INSIDE the chapter's own closure (its `cast`, `WORLD`,
its clocks and its builders are all in reach). A chapter without a table is refused by name, never passed. What a table says nothing of is not read, and the check's first line says so.

    CH=e5c4 QUICK=1 PAGES=8 ENC_DIST=<a build> node tools/filmcheck/filmcheck.mjs [film ...] [--rebase]        its lists: tools/filmcheck/e5c4/ (the finale's stand in tools/filmcheck itself)
    FRAME=phone CH=e5c4 ...                                                                                     the same films as an upright phone frames them: baseline-phone.json, pass-phone.json
    STANCE=1 CH=e5c4 ...                                                                                        and how everybody who stands, stands (kind `stoop`)
    AT=8 QUICK=1 ENC_DIST=<a build> node tools/filmcheck/plant.mjs e5c4                                         twelve faults put into its films on purpose: each must be found ("nobody there to try it on": the opening has nobody it could be done to)

| word | what it says | when absent |
|---|---|---|
| `films` | `{ name: () => [film, times, clock?, ...] }`: the film as the chapter builds it (`begin(api, s)`, `frame(t)`, `end()`), its times (`end`, or `stop`), and, where a quick moment slows it, how fast its own clock goes at `t`. A film that waits on the player's hand is stepped past the wait here, and the wait itself may be a film of its own (e5c4 `endAhold`) | needed |
| `played(name)` | the phase play is in as that film begins: everybody is stood where play has them | the film begins from an empty place |
| `phase(p)` | how play is put in a phase | `worldPhase(p, false)` |
| `before(name)` | what is put away before a film | nothing |
| `view(name, s)` | the view of play a film is handed (the engine's snapshot) | the opening's |
| `api()` | what stands in for the engine's verbs, where the chapter's opening keeps no word of them | the opening's own |
| `gives` | the films (a pattern) that give play back to the very same place: whoever stood there must stand there after | none |
| `seg()` | the number of the shot that stands now; another number is a cut | `F1.seg` |
| `people()` | everybody the films can show, by the names used in the lists (`K.everyone(cast, people)`: the named ones and whoever else the chapter has) | `cast` |
| `doors()` | `[[name, { piv, k, leaf }]]`: what turns, how far open it is, the leaf's box in its frame; `K.door(pivot)` finds the leaf by itself | no door read |
| `car()` / `carBox` | the car in the picture: `{ g, th, name, in, own }` (its group, its turn, its name here, a thing of the world it stands in, what is part of it) and its box | no car read |
| `ride(who)` | the cabin somebody rides in this frame, or null | nobody rides |
| `seats` | the cabin's seat backs, for whoever rides | not read |
| `solids()` | the things nobody may stand in | the chapter's `solids` |
| `floor(P)` | the height of the ground that person stands on | 0 |
| `seated` | who is in a seat or on the ground, and so rightly in a thing: a pattern of the takes' names, or `'posture'` (hips lower than 0.74 m) | the finale's takes |
| `nameOf(P)` | the name a person has in the lists | their key in `people` |
| `apart` | `[{ two: [a, b], who, walk, stand }]`: how near those two may be, walking and standing | not read |
| `crowd` | metres: any two people nearer than this stand in one another | not read |
| `pace(name)` | `{ who: metres a second }`, `all` for whoever is not named, a function of the film's second for a run | not read |
| `noSmile` | who never smiles | nobody |
| `moves` | more names of takes in which somebody rightly bends their knees (a pattern), beside the walks, falls, kneels, seats and dances the check knows by name: kind `stoop` | none |
| `snap` | other limits for a thrown head, hips, hand or foot (mm in a picture) | 16, 14, 46, 75 |
| `seen` | every finding of a person says on how many of its pictures they stood in the frame, and by which take | not said |

THE KNOWN LIST. `--rebase` writes what is found into `baseline.json`: known, each to be mended, never a thing to live with. It may only shrink. What is meant goes to `allow.json`, one moment at a time, with the words of the plan or of Chad that make it so.

HOW THE FOUR OF EPISODE 5 STOOD WHEN THIS WAS FIRST LAID ON THEM (24 Dec 2026, build 199): `docs/V35.0-MOTION-FIRST.md`.
