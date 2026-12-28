# THE LANGUAGE A FILM IS SHOT IN (LENS, 28 Dec 2026, 08:10 UTC; changes are dated lines at the foot)

`filmLife.<film>.shots` in the chapter's z_tail.js: the whole film as a cut list, over the film as it stands (its clock, words, sounds, people and state run on underneath, untouched). What else the film's `filmLife` says (look, hand, float, focus, blows, still) lies under every shot.
Each shot runs until the next one's `t`; the last until the film ends. Numbers that differ by screen are [a phone's, a desktop's]. Metres, degrees, seconds of the film's clock (so write `T.ll54o1 - 0.2`, not a bare number, where a shot begins on a line).

```js
open: { look: 'night', hand: 0.6, float: 1, focus: true, shots: [
  // his own eyes: the film's own picture
  { t: 0, eyes: true },
  // the whole place, from a lens stood by hand; `to` is where the lens has come to as the shot ends
  { t: 3.2, wide: [[2.1, 0.5, 9.0], [4.0, 0.5, 8.2]], at: [0, 1.3, 2.0], fov: [62, 38], to: { eye: [2.1, 1.1, 8.0] } },
  // one face. size: brow to chin, a share of the picture's height (0.12 waist up, 0.2 chest, 0.3 near, 0.42 very near, 0.6 the eyes). side: degrees round from straight before them, + to THEIR left hand's side
  { t: 7.0, face: 'lily', size: [0.26, 0.33], side: 25, push: 1.2 },
  // a long lens from far off: the same face, the background large and soft behind it
  { t: 10.0, face: 'ryan', size: [0.3, 0.38], far: 3.2, side: -30, up: -0.1, at: 'left' },
  // over the shoulder of one at the other
  { t: 13.0, over: 'zavier', on: 'lily', size: [0.15, 0.2] },
  // two or more in one picture, all whole down to the cut: 'chest' | 'waist' | 'knees' | 'full'
  { t: 16.0, two: ['lily', 'ryan'], cut: 'waist', slide: 0.25 },
  // a thing: a place or a name filmHead knows; r its radius in metres, fill how much of the picture's height it takes; side: degrees round from where his own eyes see it; up: metres over it
  { t: 19.0, thing: [1.2, 0.02, 3.4], r: 0.12, fill: 0.4, up: 0.5, side: 40 },
  // going along with somebody who walks
  { t: 21.0, with: 'zavier', from: 'behind', far: 2.0, up: 0.1, aside: 0.4 },
] }
```

HOW (any kind): `push` 1.2 so much nearer by the end (0.85 draws back); `slide` metres to the lens's right; `rise` metres; `arc` degrees round whom it looks at; `pan` a name or place it has turned to by the end; `starts: 2.5, ends: 7` the seconds INTO the shot between which the move goes, begun slowly and ended slowly, the picture standing still before and after (only `starts`: from there to the end; neither: evenly, all through, already under way at the cut);
`roll` degrees; `focus` a name, a place or null (nothing said: whom it looks at); `rack: [[1.4, 'ryan']]` the focus goes to him 1.4 s into the shot; `blur` 1.8 is the finale's; `hand` a share of the film's hand; `out: ['desmond']` not drawn in this one picture; `stand: { lily: [0.2, 0, 15] }` she stands 0.2 m along x and is turned 15 degrees in this one picture (a film's cheat, put back);
`only: 'phone' | 'desktop'` (on the other screen the shot before it runs on); `why: '...'` the director's reason, one line: the storyboard prints it under the picture beside the line being said; `to: 'ryan'` on a face: whom that person is talking to, if it is not whoever was seen last (it settles which side of the line the lens stands).

THE DIRECTOR DIRECTS (Chad's R295). EVERY NUMBER CAN BE SAID, AND WHAT IS SAID IS HIS, EXACTLY: the solver never changes a number that is written, it only tells what is wrong with it. Beside those above: `x`, `y` where the eyes (or the thing) stand in the picture, -1 to 1 across, -1 to 1 up (the picture the film's bars leave); on `over`: `far` metres behind the near one's eyes, `aside` metres to the side (+ to the lens's right);
on `two`: `far`, `up`, `side`, `fov`; on anything: `eye` [x, y, z] and `fov`. `as: 'said'` turns the rules off for that picture: a face half out of the frame, somebody's back, a dark head across half the picture, somebody small and alone, a wall between: it is drawn as it is written, and still told. One word more for depth: `near: 'ryan'` on a face or a thing: the lens stands so that he is in the picture before it, soft, at an edge (`edge: 'left' | 'right'`).
A still picture may be as long as you like: no move is ever added, only the hand the film has (hand: 0: not even that). No list is ever made by itself: only what is written is drawn.

THE SOLVER decides what is not said: it looks for a place with nothing solid and nobody in between, nobody cut by an edge or growing out of a head, the face turned to be seen, the eyes at the finale's height in the picture with room before them, on the same side of the line between two who talk as the shot before. Of what is not said it takes the least wrong and tells what is wrong with it (`E.life().notes`, and beside each picture of the storyboard). Only where something solid stands right before the lens, and the shot is not `as: 'said'`, his own eyes' picture stays instead, and it says so.

FOR HIM (Master Zavier's body): his name is 'zavier': `stage.filmHead('zavier')` answers his group. The engine calls, if the stage has it, `stage.filmHim(true, t)` before a picture that is not his own eyes is worked out (the engine's camera still stands where the film's own eyes are then: read it there; he must be posed, visible and his matrices up to date when it returns) and `stage.filmHim(false, t)` when it has been drawn. In his own eyes' pictures and in play it is never called, so he is not there. A seek may come at any t: his place is worked out from the lens as it stands (whole after a jump), eased between neighbouring moments.

STORYBOARD: tools/films/board.mjs <chapter> <film> (how to ask for it: below, once it runs).

08:15 UTC · THE FIRST CUT IS WRITTEN and its first storyboard is being drawn: `$S/ag/lens/OUT/lens-1.diff` (src/films/shots.mjs, over.mjs and main.js joined, tools/films/board.mjs + sheets.py + board.sh, and DIR's opening list laid in masters/v32.0/parts/z_tail.js as `OPEN54`, `intro.shots`). It lies on the tip 6e0edb87. DIR's `two: [...], from: 'chest'` and `over ..., with: ['ryan']` are read as written.
Where a list stands: in the film's `filmLife` as `shots:`; what the film had as `cut` is not read any more then. A film's last shot is `eyes: true` where play goes on from his eyes.
TO SEE A FILM: lay lens-1.diff and your list in your tree, `python3 -I tools/assemble.py --chapter <key>`, diff, then from /home/user/Encounters: `python3 -I tools/farm/farm.py ask "board <what>" "bash tools/films/board.sh e5c4 opening" --patch <diff> --by <LANE> --on card1 --mins 12` (`shots=3,7-12` for some of them, `one=phone`); its words by the card's `show`; the last line is the link with all of it.

08:38 UTC · THE FIRST CUT DRAWS THE PILOT FILM: `$S/ag/lens/OUT/lens-1.diff` (cut again: take this one). Its storyboard, both screens, full size and in sheets: `$S/ag/lens/b2/opening/` (sheet-desk-*.jpg, sheet-phone-*.jpg; before the last mends below).
NEW IN THE LANGUAGE: `torch: 0` (a shot's, or the film's beside `shots`): the light he carries is out in these pictures; in the village it burned on every face like a flash and fell off Ryan as his eyes went to the road (laid for the opening). An over's default blur is stronger (2.5). An over is taken from the side that sees the back of the near one's head, and higher where the bar would cut it through the eyes.
FOR DIR, what the pictures say of your list: (a) near ones who look elsewhere show their faces (3 Benny, 10 Jason: 98 degrees off): turn them for that picture (`stand: { jason: [0, 0, 60] }`) or choose who is near; (b) on a phone the pairs side by side are small (2, 9, 20, 22: faces 0.04 to 0.08): `side: [60, 24]`, one behind the other, as the notes say; (c) shot 12, the road behind their backs, is the best picture of the film.
BY NUMBERS, IN A QUARTER OF A MINUTE, WITHOUT THE CARD: `ENC_DIST=$PWD/dist node tools/films/plan.mjs e5c4 intro open` in a built tree (CHFILE=src/chapters/e5/e5c4.js after an assemble, with no new build): each shot's lens, who is in it, how large and how far turned, and what the solver says; phone and desktop. Films of the chapter: `plan.mjs e5c4 fence fence`, `endA endA`.

09:25 UTC · NEW IN THE LANGUAGE (take `OUT/lens-1.diff` again, now on build 262; the engine alone, with no list in it, is `OUT/lens-engine.diff`: MAIN lays that one in the branch by itself, soon). The whole manual: docs/V35.0-SHOTS.md in it.
- `key: { side: 45, up: 28, k: 1.4 }` (a shot's, or the film's beside `shots`): THE LIGHT ON THEM: the lamp he carries, stood where the light is to come from (`side` degrees round from the lens, + from the right; nothing said: from the side the face is turned to; past 90 from behind; `k` 1 about what the place gives them, 2 a lit face; `color`; `key: 0` none). A face half in the dark: `key: { side: 85, k: 1.4 }`.
- `board.sh ... keys=1`: where you have written no `key`, each face is measured against what stands behind it and lit to half a stop under it; `<film>/keys.json` holds what it found.
- `over`: the near one is an EDGE now (a quarter of a phone's picture, a sixth of a desktop's; `take` says otherwise), never above or below you: at his own height, and the lens steps aside with him as he turns. Pairs who stand a metre apart leave no room for it on a phone: it says so.
- THE FOCUS softens by distance as a real lens does (nine millimetres' opening), every face of a group sharp; `soft` a share of it (0 none, 2 twice).
- `marks: { lily: [x, z, turn], ..., until: 74, over: 3 }` beside `shots`: where they stand for the whole film, his own eyes' pictures too. For e5c4's opening change RING in c_yfilm.js instead: then they also look at one another rightly.
- `with=farm-with/list.js` on board.sh (and `--with list.js` on farm.py): another list or light tried with no build: `{ intro: { shots: [...], key: 0 } }`.
- WHEN A LIST STANDS: `node tools/films/keep.mjs e5c4 --write masters/v32.0/parts/z_found.js` (places found beforehand: a cut must not be the picture that looks for them) and `filmLife: Object.assign(LIFE54, { found: FILM_FOUND })`; chaptertest says when it is owed.
- The opening is drawn once under the curtain by `preroll` in d_play.js (`OUT/lens-pilot-parts.diff` has that line): `yield* ctx.rollShots('intro', FILMSAPI.open(OP54), OP54.end)`.
- The motion check reads YOUR lenses now: `PLAIN=1 CH=e5c4 ENC_DIST=dist node tools/filmcheck/filmcheck.mjs open` (40 s, no browser).

09:58 UTC · FROM MAIN: ROAD's light on people is nearly in and reads the lamp your `key` carries as one of his: WRITE NO STRENGTHS (`k`) BY HAND NOW, and lay no measured `keys` yet: what `keys=1` found before his light is in must be measured again on top of it (most will no longer be needed). `side` and `up` hold: where you want a face half dark, say those.
THE ENGINE'S PIECE IS FINAL (OUT/lens-engine.diff, 09:54; MAIN lays it in the branch by itself: build on the branch once it is there). NEW SINCE 09:25: the soft one in front spreads over whom he stands before, as a lens does it (no cut-out edge any more; nothing to write for it); over a shoulder the lens is opened wider; a place is found once and kept, so a cut costs two thousandths of a second at a quarter speed.
A PICTURE OF IT: $S/ag/lens/b9/opening@e2/three.jpg (a phone's 5, 10 and 14).

10:32 UTC · A FAULT OF MINE, MENDED: THE OPENING'S SHOTS WERE NEVER DRAWN UNDER THE CURTAIN in the pilot (I asked the chapter for its film by a wrong name, and my own guard kept quiet). An opening with `shots` needs this in its stage (episode 5 chapter 4: masters/v32.0/parts/d_play.js, beside `ready:`):
      preroll: (() => { let done = false; return function* (info) { if (done || !info || !info.intro || !worldReady()) return; done = true; yield* ctx.rollShots('intro', FILMSAPI.films.open(OP54), OP54.end); }; })(),
  Another chapter: ITS OWN name for its opening film and its own clock. OUT/lens-pilot.diff (cut on build 265) holds it, with the pilot's list. From OUT/lens-2.diff on, chaptertest is red where a list has no such line, and the motion check asks for the roll as the curtain does and is red where it draws nothing.
  THE ENGINE'S PIECE IS IN THE BRANCH since build 264 (the same to the byte): cut your diffs on the branch, without my files in them.
