# tools/filmcheck/films · one table a chapter for the motion check

`page.js` holds what is measured and is nobody's. A chapter is told to it here, in `films/<key>.js`: a function `(K) => { ... return { ... }; }` that begins at the beginning of a line and is evaluated INSIDE the chapter's own closure (its `cast`, `WORLD`,
its clocks and its builders are all in reach). A chapter without a table is refused by name, never passed. What a table says nothing of is not read, and the check's first line says so.

    CH=e5c4 QUICK=1 PAGES=8 ENC_DIST=<a build> node tools/filmcheck/filmcheck.mjs [film ...] [--rebase]        its lists: tools/filmcheck/e5c4/ (the finale's stand in tools/filmcheck itself)
    FRAME=phone CH=e5c4 ...                                                                                     the same films as an upright phone frames them: baseline-phone.json, pass-phone.json
    STANCE=1 CH=e5c4 ...                                                                                        and how everybody who stands, stands (kind `stoop`)
    AT=8 QUICK=1 ENC_DIST=<a build> node tools/filmcheck/plant.mjs e5c4                                         fifteen faults put into its films on purpose: each must be found ("nobody there to try it on": the opening has nobody it could be done to; FILM=devotee tries another film)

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
| `must` | what a whole run must have had before it to read, each at least once, or the build is stopped: `doors`, `walls`, `seats`, `car`, `faces`, `stoop` (somebody standing), `shade` (a body's own soft shade) | nothing asked |
| `moves` | more names of takes in which somebody rightly bends their knees (a pattern), beside the walks, falls, kneels, seats and dances the check knows by name: kind `stoop` | none |
| `snap` | other limits for a thrown head, hips, hand or foot (mm in a picture) | 16, 14, 46, 75 |
| `seen` | every finding of a person says on how many of its pictures they stood in the frame, and by which take | not said |
| `rides` | `(who, person, film) => a car or null`: one person carried by a car while others stand in the street, and `eyes` for his own: measured in the car's own frame. `K.riders(() => car)`: whoever sits in its group, and a lens inside its body | nobody |

## The chapters of episodes 1 to 4: `by: 'game'`

Their films are written in the engine's own words (`camTo`, `yawTo`, `step`), and only the engine's own player plays them. So the game plays them here too, nothing of a chapter changed: `play.js` takes the page's clock, its frames, its timers and its chances, moves them a thirtieth of a second at a time, and reads everybody IN THE VERY MOMENT A PICTURE WOULD BE DRAWN, with whatever the engine
lays on the lens and on the bodies for that picture alone (an operator's hand, `ctx.lib.people`). Nothing is read under the full black. A film waits on his hand: START, then a finger held, tapping or going round. Every film has a page of its own. Twenty chapters, 126 films, take under three minutes, three chapters side by side, eight pages each. They are read in plain Node (`plainpage.mjs`: by `PLAIN=1`, and by the quick check itself), and THE SAME RUN SAYS THE SAME FAULTS TO THE LAST DIGIT, here and in a browser, however long the curtain hung (`EARLY=300`: ten seconds more of it, and not a row moves; 25 Dec 2026, L-TOOLS): the clock is the check's own from the page's first line; every file lands in the order it was asked for, with nothing drawn in between; under the curtain the stage
stands still and is asked one number of times; the pictures are made up to one count (a phone draws half a crowd at every other one); every picture has a row of chances of its own. Until then a corporal who paces had come as far as the page had played, and stood in another place in every run.

**The same man has the same name.** Men of one body are told apart by where they stood as the chapter began, west to east (`cg_man2`, `cg_man2 2`, ...), never by who landed first; the known list keeps that place (`who`, laid by `--rebase`), and in every later run and every later file of the chapter each name is the man nearest it.

    films: { intro: {}, trance: { from: 'bless' }, red: { from: 'open1', hand: 'tap' }, endA: { from: 'kept' } }        from: the phase, as a save writes it (episode 1 has none); hand: 'hold' (left out), 'tap', 'round'

What such a table says nothing of is taken as these chapters have it, so most of them are ten lines:

| word | what it says | when absent |
|---|---|---|
| `people` | as above | the chapter's `cast` and `people`, and EVERY BODY NOBODY NAMED: each skeleton in the scene, under the name of the file it came from (`botak`, `botak 2`; the game's ghost is `her`) |
| `names` | `{ 'botak 2': 'the sweeper' }` | the file's |
| `solids` | as above; `window.__play.real(list)` leaves out what only keeps the player away (nothing drawn in it), `window.__play.boxes(boxes, grown)` makes walls of a chapter's boxes | what is drawn in `walls` and `solids` |
| `solidOn(s)` | whether that wall stands just now (a gate, a lift's doors) | always |
| `near` | metres: how near the lens somebody must be to be read against walls, doors and one another | 15 |
| `own(film)` | when the lens is HIS OWN EYES: true, null, or `[[from, to]]` in the film's seconds. Then it is a body: `still` (two seconds and more without a breath), `slide` (over the ground and no step in it), `pace` (faster than `ownPace`, 1.9 m/s) | true: every shot |
| `spirit` | a pattern: who walks through walls, stands in others and floats by right (kinds glide, pace, wall, apart, stoop) | `her` |
| `floor`, `seen`, `crowd`, `seated`, `pace`, `moves` | as above | where each stands; yes; 0.4 m; by posture; 1.7 m/s; kneeling, giving, lying and crawling |

ONE MOMENT, PICTURE BY PICTURE, before anything is mended and again after it: `ENC_DIST=<a build> [LEAN=<lightpanda>] node tools/filmcheck/see.mjs e3c3 trance 33.2 33.4 owner` (the take on him, where his hips are, which way he faces, how fast he goes, the shot and the lens).
WHAT THE FINALE'S SHARED LIBRARIES WOULD DO TO A CHAPTER, before a line of it is written: `TRY=people`, `TRY=camera` or `TRY=people,camera` before the check: everybody given to `ctx.lib.people`, a hand, a breath, steps and soft beginnings under every film. What is left is what the chapter's own lane has to mend. Never a pass.

WHOM IT READ is written with every film (`read` in OUT: each name and on how many pictures it was in sight), and who never landed is said in its line: a film with no fault and nobody read is no clean film. Somebody is where their hips are over the ground, whatever takes them there.
The chapter's own names win over the check's in a table (`door` is its door), and a name it does not have stops the run.

THE KNOWN LIST. `--rebase` writes what is found into `baseline.json`: known, each to be mended, never a thing to live with. It may only shrink. What is meant goes to `allow.json`, one moment at a time, with the words of the plan or of Chad that make it so.

HOW THE FOUR OF EPISODE 5 STOOD WHEN THIS WAS FIRST LAID ON THEM (24 Dec 2026, build 199): `docs/V35.0-MOTION-FIRST.md`.
