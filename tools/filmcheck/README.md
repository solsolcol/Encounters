# tools/filmcheck · the standing motion check

Chad, 22 Dec 2026 (R112 of docs/V33.0-E5C5-PLAN.md): "Im tired of repeating the same shit again and again, why cant you fucking make it a sop to check for these sort of jerking
problems?" This is that check. It runs on EVERY build before the build is sent, and the deploy tool refuses a build it has not passed.

SINCE V35.0 IT READS ANY CHAPTER THAT HAS A TABLE (`films/<key>.js`; every word of one: films/README.md): `CH=e5c4` before the same command. Without `CH` it is the finale, its lists here in this folder as they always were; every other chapter's stand in a folder of its
own (`tools/filmcheck/e5c4/`). A chapter without a table is refused by name, never passed.

    ENC_DIST=<the build> CHROMIUM_PATH=/opt/pw-browsers/chromium sh tools/bslot.sh node tools/filmcheck/filmcheck.mjs            every film, about three minutes
    ENC_DIST=<the build> ... node tools/filmcheck/filmcheck.mjs open mirror                                                      some films (never passes a build)
    ENC_DIST=<the build> ... node tools/filmcheck/filmcheck.mjs --rebase                                                         write the known list again, and say so
    CH=e5c4 ...                                                                                                                  another chapter's films
    FRAME=phone ...                                                                                                              as an upright phone frames them (390 x 844): lists of their own, baseline-phone.json, pass-phone.json, last-phone.json. A phone's lens is another lens: it can jump where a desktop's stands still
    STANCE=1 ...                                                                                                                 after the films, how everybody who stands, stands: each person and take, the head's height, the knees, the leg they stand on
    OUT=<file> ...                                                                                                               what was found written there, and not into last.json
    PLAIN=1 ... (or LEAN=node)                                                                                                   NO BROWSER: every page is the built game opened in plain Node (plainpage.mjs, on tools/net's own page: jsdom for the words on it, a graphics chip that only answers yes). The browser's own answers, and it wants nobody's browser, so it is what everybody asks while a piece is being made; PAGES=<n> of them side by side (by itself: as many as the machine has room for). It never writes a pass: the check a build has before it is sent does (`QUICK=1`, which reads every chapter but the finale in plain Node by itself: the same run twice says the same, so nought here is nought there)
    AT=8 QUICK=1 ... node tools/filmcheck/plant.mjs [chapter ...]                                                                THE CHECK'S OWN STRENGTH: twelve faults put into a chapter's films on purpose, each of which must be found

What it does: opens the built chapter once, and steps every film of it thirty times a second with nothing drawn, as the game plays it (a quick moment's slowed clock included).
(23 Dec 2026: nothing is even handed to the graphics or decoded, neither pictures nor sounds: a third of the memory, 1.4 GB, and a quicker boot, the same faults to the hundredth on nine films read both ways. `FULL=1` opens it as a player's page.)
At every step it reads the lens, every person's head, hips, hands and feet, the taxi and the doors, and answers with what a viewer would see as a fault:

| kind | what it is |
|---|---|
| lens | the camera's speed or turn changing in one frame more than a hand can change it (cuts apart) |
| snap | a head or hips thrown out of their way in one frame; a hand or a foot thrown further than a step throws it (more is allowed the faster the body goes) |
| buzz | a head, hips or hand trembling back and forth, frame after frame |
| glide | someone going over the ground with their feet not going |
| stoop | someone who is standing (no walk, fall, kneel, seat or getting up among the takes that play, their hips over their feet, going nowhere) with a knee bent more than 40 degrees or their head under 0.93 of their own standing height, for half a second or more, in the picture (24 Dec 2026: the finale's mirror film was live until build 202 with Cheryl standing two seconds on knees bent by 50 degrees, the take's own way of trembling; no reading of a jump or a slide asks how anybody stands). One knee bent and the other leg straight under a body at its full height is weight on one leg, and no stoop. tools/stance.mjs reads the same of a take in its file, before it is cast |
| pace | someone going over the ground faster than they walk: her 1.0 m/s, him 1.55, over a second with no cut in it (23 Dec 2026: R93's calm walk, mended in build 153, was undone by a rule of build 155 in nine of her eleven walks after the opening, and nothing was reading how fast anyone goes; a moment that means her to hurry is named in allow.json) |
| spin | a body turning faster than a body turns |
| wall | someone's middle inside a wall, a desk, a wardrobe, a plant |
| door | someone's skin inside a door's leaf as it swings |
| car | anything on the street inside the taxi |
| skin | three or more points of a person's posed skin inside a wall or a piece of furniture (R118: her arm through her wardrobe's doors, where the disc at her feet read 2.6 cm) |
| seat | someone riding in the taxi with three or more points of their posed skin behind their seat back's rear face (the driver) or deeper than 8 cm in the back bench's back (R154: the driver's back stood up to 7 cm through his seat, seen from the back seat, live in build 166) |
| apart | the two of them nearer each other than 1.5 m while both walk (R115: "dont make them walk so close together"), or than a metre (0.95) standing (R37, R76); it was one number of mine, 1.2, until build 156 |
| face | a face that drops (R167: "Are the eyeball and lashes fixes always on and consistent throughout the entire chapter and every cutscene?"): a head 44 points tall or more on a phone drawn as the lighter body, whose face does not move; a piece of the full body (lashes, lids, mouth) not shown with it; eight seconds seen without a blink; lips still over a line of their own; and EYES THAT TWITCH (R169: "the eyes and iris and the white glitter in the eyes of both characters seem to randomly twitch"): an eye turning faster than 55 degrees a second, or going over 2 degrees one way and back the other within nine tenths of a second, both ways faster than 10 degrees a second (live in build 168: 95 stretches in four films). `EYES=<file>` writes every step's eyes and the look asked of them; and, since R185 (24 Dec 2026: "Cheryl's eyes are always half closed all the time and overly twitchy ... a smirk and smug for no reason", of builds 175 and 176, which had passed all of the above), A FACE THAT WILL NOT BE STILL: an eye less than four fifths open for over 1.1 s with no blink in it, one side of the mouth by itself for over 0.4 s, more than thirty turns of brow, lid, cheek and corner in ten seconds, or any of them thrown (more than one and a half times its whole way in a second). Asleep, taken over and crying are left out |
| left | the lens left off its mount when a film ends |
| `words` | a mend of a paint's own program that goes by words (`sh.fragmentShader.replace('these', 'those')`) and does not find them, a hook that fails, or a mend that nothing in the whole check ever asked for (words.mjs, 24 Dec 2026: the lashes' mend found nothing from build 179 to 188 and said nothing, and every shut eye had a pale fringe). words.json names the few that may, each with its reason |
| `said` | anything the game itself says on the browser's console, a warning or an error, while the chapter opens and its films are stepped: a file that failed to load, a light whose words have moved. In a clean run it says nothing |
| `gone` | someone who stood in play before a vision (a film that gives play back to the same place) is not there after it, or stands more than 3 cm off: Cheryl vanished from her own room from build 121 to 169 (R125) |

Three lists decide what a finding is (each chapter's own):
- `allow.json`: MEANT. One moment of one film, each with its reason. Never a whole kind, never a whole film.
- `baseline.json`: KNOWN when the check was first laid on the chapter, each still to be mended. A film read without one of its people, a door its table names or any file of the chapter is NOT READ, in any chapter: the check waits for each of them by name, a run that lacks one passes nothing, and no list is laid from it. IT IS LAID FROM THE CHAPTER AS IT IS LIVE, never from a file that is to replace it: NEW means new against what Chad has now, and it names no row the live chapter does not show (25 Dec 2026: lists laid from the mended files had called the live chapter's own faults new). `who` in it: where each man of one body stood as the chapter began, by which he keeps his name. It may only shrink. `--rebase` writes it again and prints that it did. (`other` in it: what is said of a whole run and of no film: kinds `words`, `said`, `shade`.) Episode 5's first four chapters came to the check on 24 Dec 2026 with 33 to some 780 of them: docs/V35.0-MOTION-FIRST.md says what they are and what to mend first
- anything else is NEW: the run fails, no `pass.json` is written, and `tools/netlifydeploy.py` will not send the build (`--no-filmcheck` sends it anyway and says so: for his own
  "deploy now", never for hurry).

`page.js` is the measuring half and nobody's: the chapter's table is laid into it by `chapter.mjs` (`pagefn.py` for the Python tools) and the whole is evaluated inside the chapter's own closure, which `tools/lab/door.mjs` opens. `tools/lab/fcheck.py <lab>` runs the same code in an open lab while a film is being worked on.
THE DEPLOY'S GATE (`gate.py`, asked by tools/netlifydeploy.py and tools/ship.py; `gate.sh` runs what it asks for on the rented machine and on GitHub's): a build goes out when THE FINALE has passed on both frames, a desktop's and a phone's, and EVERY OLDER CHAPTER WHOSE OWN BUILT FILE IT CHANGES has passed on both as well, each held to its own known lists,
each pass made on that very build. Which chapters a build changes is read from the files' names (tools/gpu/list.txt has the live build's). A chapter without a table cannot pass: a build that changes one says so in a line of its commit, `Unstepped: e3c4 (why)`, and is let through, aloud. By hand: `python3 -I tools/filmcheck/gate.py <a build> --ref=<its commit>`.

What it found the first day (22 Dec 2026, build 154 live): the first glimpse's running camera left the lens up to 1.3 m above its mount for the rest of the sitting (live since
build 121); a twitch as the fall's ring closed; his body through room 1203's open door; the two bodies in one another for the mirror film's first half second; twenty small pops
in the opening wherever a person changed from resting to talking. And three faults of the checker's own author the same day, each caught by the check on the next run: a rule
that froze her for a frame in mid step, a rule that read a travelling take as a jump, and five runs that skipped whole films because the taxi's cabin was merely drawn.

**24 Dec 2026, a real performer on every line (R196 to R206):** the limits of kind `face` that were drawn from my own rules are drawn from people now. Turns of brow, lid, cheek and corner: 36 in ten seconds (it was 30; the build Chad called twitchy made about fifty, the filmed people themselves 48, our lines with their acting 20 to 32). A
corner of the mouth may go 2.3 of its whole way a second and a brow 1.7 (both were 1.5): the performers' own quickest, once in several lines. The rest stand: eyes over four fifths open, nothing one-sided, no eye thrown or let go.
