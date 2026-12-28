# THE FACE STANDARD

Chad, 23 Dec 2026 (R166 of docs/V33.0-E5C5-PLAN.md): *"Will these learnings apply automatically to future models and chapters? So
that i dont have to go through the same shit everytime we do a new chapter?"* One command makes a face, one check refuses a bad
one, and the numbers are his own picks (`tools/face/standard.json`). How and why each thing works: docs/research/V33.0-EYELIDS.md.

## 1 · A new person's face: one command, no number set by hand

```bash
sh tools/face/newface.sh <key> <full body .glb> --man|--woman --work <folder> [--far <its lighter body .glb>] [--takes <file whose takes it keeps>]
```

A body straight from Meshy in; out come `<key>h.glb` (lids that close over a round eye, one set of lashes, a mouth behind the lips,
the eleven shapes), its lighter body, `face.sheet.png` and the check's verdict, in three to five minutes. The face is measured first,
each step's number is worked out from what it lacks of the standard (settings.sh says each decision in words) and capped at about what
Zavier's own picks did to him, so nobody becomes somebody else; a face already there is left alone. Where an eye cannot be read (a
sheet too coarse), an iris is painted too far from round to be raised, or the body was rigged at a wrong height, it says so. Zavier and
Cheryl keep `masters/v33.0/people/faces.sh`. A body made for a crowd carries a small sheet: its paint is made finer first
(`tools/sheetfine.py`, from its generator's own large one) and, the face made, brought down again to the size it is seen at
(`tools/texfit.mjs`): the night clerk's recipe, `masters/v33.0/people/clerk.sh`.

## 2 · The check: pass or fail

```bash
sh tools/face/facecheck <file.glb> [--sheet <picture.png>]
```

It draws the finished file as the game does, without a browser: five states of the lid from 0, 45, 70 and 90 degrees, and the mouth as
the finale's 133 spoken lines open it; and since 24 Dec 2026 it draws a MOVING face as a graphics chip does, triangle by triangle (`facedots.py`). 42 numbers are held to their limits, in three quarters of a minute (two minutes with the sheet). A
pass is written to `tools/face/pass.json` by the file's sha256, and `chaptertest` fails any file that carries a face without one.
`--code <parts folder or chapter .js>` reads the chapter's own code; `--prove <a file that passes>` plants 38 faults, each to be caught
by its own limit. The numbers never replace the eye: the sheet is opened full size, and the person seen in the game, before it goes to him.

## 3 · What a face is brought to (mm on the person's own scale)

| | man | woman | whose |
|---|---|---|---|
| open eye, high / wide | 8.4 / 23.7 | 9.2 / 22.0 | his picks for Zavier (R136 to R150); Cheryl as she stands |
| upper edge | one even almond arc | the same | R151 |
| shade on the lid's edge | down to 0.16 of the cheek | only where the eye is raised | R140 to R147 |
| lashes: how many a mm, thickness, length | 2.6, 1.5, 0.9 | 2.1, 1.15, 1.0 | R123, R138, R147; hers with R165 |
| front of the eye before its outer corner | 9.6 | 9.6 | real eyes, EYELIDS section 6; R162 |
| skin over the eyes, brows' heads, a hanging fold | lightened, drawn in, laid on its lid | the same | R132, R152; Ryan's |

## 4 · Each fault named so far, and the limit that catches it

| fault | limit |
|---|---|
| eyes small (R136), narrow (R143), unlike (R139) | at least 8.0 high, 20.0 wide; within 0.8 and 1.8 of one another |
| bad from the side (R162) | 6.2 to 11.5 before the outer corner; 0.7 round; 0.3 before the lower lid; a fold's step 2.8 |
| lashes off the lid, or gone as he blinks (R123, R165) | roots within 1.2 of the edge from open to shut; 0.45 of them always there; one set |
| a lash line in waves on the shut lid (the night clerk's) | within 0.5 of one even curve, open to shut |
| no lashes (R138), cut off short (R147), blue, pale | 8 sq mm; to 0.08 of both corners; brown and dark |
| a black outline or dots on a closing lid (R130) | 0.4 and 0.05 sq mm |
| a shut eye crumpled (R128), bruised, pale (R132) | roughness 2.5; 0.55 to 1.2 of the cheek |
| a shut eye like a pale coin laid on the face: pinker than the skin over it, a dark ring round it, a comb of lashes (a judge of her asleep, 25 Dec 2026) | `lid_red`: at most 1.07 times redder than the skin right over it. The ring was the shade traced a point with the eyes OPEN, the comb a lash thinner than a point: both cured in the engine for every face whose `shut` is 1 (src/faces/lids.mjs; in a person's own row 0 keeps a lid that Chad picked, to the point: Zavier's); `--code` refuses a chapter whose traced shade does not give way to a lid |
| a brown smudge past an eye's corner, black blots at the mouth's corners, a small dark pit beside the nose, nostrils like holes (three judges of Cheryl's close pictures, 25 Dec 2026) | read off a close picture, then by layer (her head drawn with the traced shade and with the skin's lines left out, one at a time). Paint: `tools/face/spots.py`, that spot made the skin round it and nothing else. The shade traced a point: `spots` in the chapter's light.json (masters/v34.0/light/skyspot.mjs): the corner of the lips had half the air of the skin beside it. The pit was the lining behind the lips come out through the cheek: `tools/face/tuck.py` says how much of it is seen outside the lips from ten sides (0.1 sq mm at the most) and draws it back. `tools/face/glbspot.mjs` writes the file with every other byte as it was |
| dark over or under the eyes (R132, R165); a crack on the white | 0.60 and 0.70 of the cheek; 0.03 |
| the world or the skin's inside seen through the lids | 0.05 and 0.6 sq mm |
| a nostril painted as skin; brows far out (R152) | 0.45 of the cheek; 1.0 short of the inner corner |
| teeth a white line, a mouth not shut, a hole behind the lips | 0.6 of white; 0.9 and 6 sq mm |
| a crack round the face; a shape missing or out of order | 0.02; none |
| a hard grey band over each eye in a mixed feeling, a second eyebrow (her fear, 24 Dec 2026) | `light`: in six strong feelings the hundredth worst point is lit within 12 degrees of the skin's own direction |
| two brows that read as one (R179) | `between`: the skin between them at most 0.10 as dark as a brow |
| black pinholes in rows along the nose, the mouth's corner and the jaw as the face moves (24 Dec 2026) | `pinholes`: at most 4 over five faces, three turns, three sizes; cured in the engine (src/faces/skin.mjs `edgeHook`: paint and light read where the skin really is) and in the rig (carry.py) |
| red threads across an open mouth | `threads`: no triangle of skin joining the open lips |
| a row of bright dots across both brows at more than arm's length (24 Dec 2026) | no limit of the file: the lids' two sheets end where they end (src/faces/cast.mjs: never left to repeat) |
| eyes that twitch (R169), a blink that snaps, lips too fast (R74) | `--code`; and as it plays, on every build, the motion check's kind `face` |
| eyes shut too long and too often; a shot that opens on shut eyes (29 of the finale's 271 did, 25 Dec 2026) | no limit of the file: the blink stands within 0.02 of the 270 real ones (src/faces/mix.mjs `lid`; over half shut 5 of every 100 readable moments, real 3 to 6), and none is carried over a cut or begins in its first quarter of a second (`blinkAt`: a chapter says since when its shot stands, `film().shot`) |

## 5 · What a new chapter carries

SINCE BUILD 173 (24 Dec 2026, R170, R178) THE MOVING FACE IS THE GAME'S OWN ENGINE (`src/faces`, handed to a chapter as `ctx.faces`), and a new person's head carries seventy-three movements with real teeth, gums and a tongue
(one command after `tools/face/newface.sh`: `masters/v34.0/faces/rig/newhead.sh`; the finale's own three by `heads.sh`. The first recipe alone makes ELEVEN: `chaptertest` refuses such a head since 24 Dec 2026). A chapter carries only how a face is laid on its bodies: from `masters/v33.0/parts`, whole, in `c_cast.js` `faceU`, `LIDGLSL`, `LIDVERT`, `lidHook`, `lashHook`,
`mouthHook`, `lidLine`, `filmLightHook`, `facePlace`; in `c_zface.js` `eyesGo`, `faceOf`, `faceWrite`, `faceDo`, `faceFilm`, `facePlay`, `faceFull`. ITS OWN: who its people are and how much each shows (`SELF55`), the scenes' moods
(`MOOD55`), whose lines they are (`WHO55`), and one file of its lines, `assets/faces-<chapter>.json`, made from the acting notes (`masters/v34.0/faces/notes`), when each sound is said (`tools/face/voice/speak.py`), the lips made from those words (`lips.py` beside it) and a real person's
upper face under each line (`masters/v34.0/faces/learn/beds.py`) by `masters/v34.0/faces/engine/pack.mjs`, the performances laid in last (`act/pack3.mjs`). THE ORDER IS IN ONE SCRIPT, the finale's: `masters/v34.0/faces/e5c5.sh`; `chaptertest` fails a line of a person with a face that has none, or one as long as an older take. HOW STRONG A FEELING IS comes
from people measured, never from a guess (`docs/research/V34.0-FACES-LEARNT.md`, `mind/feelings.json`). `facecheck --code` reads both halves.

SINCE BUILD 175 (24 Dec 2026, R180: "this current state is still not good enough and the facial expressions are still not polished enough and not expressive enough or nuanced enough"; docs/V34.0-FACES-PLAN.md section 8.3) A NEW PERSON ALSO GETS, in this order:
1. A head of SEVENTY-THREE movements (`rig/heads.sh`), four more than build 173's: each brow's two ends by themselves; and an eye that opens 2.2 mm wider for a fright (1.4 before).
2. THE CORNERS OF THE MOUTH MEASURED AT REST against the line of the lips: a head made with them high smiles for ever. `rest` in `FACE.person` brings them down (Cheryl: 2.9 mm, two thirds of it taken). ONE corner higher than the other against the line of the eyes is a smirk nobody asked for: `level` lays what that side lacks on the head itself and `lean` takes back the degrees a head was made leaning (Zavier: his left corner stands 0.85 mm high, his head leaned 1.75 degrees; 25 Dec 2026).
3. ITS OWN RECIPE OF EVERY FEELING (`mind/fitread.py`, then `mind/curate.py`, into `mind/heads/<who>.json`): the same pulls are not the same face on two heads. TWO of each: the silent whole face, and `talk`, the brows and lids of it while the voice has the mouth (the lift always with its knit, or a
   terror said out loud is read as wonder). Read back by `mind/readable.py`, which is right on 63 % of real photographs: a lead; the drawn face is looked at.
4. THE LISTENING FACES (`learn/life.py`, `data/life-rows.json.gz`): the packer lays a real person's silent face under everyone who is not speaking, in the kind that fits the scene's mood. A face is silent seven tenths of the time.
5. ITS SKIN (`masters/v33.0/people/skins.sh`, `surface/skinsheet.py`; `SKIN55` in `c_zface.js` is the shape): lines that come with the muscles, the blood's colour, wet lids, a mouth lit through its lips. A face that asks for none is drawn as before, letter for letter.
6. THE QUIET FACE (build 177, 24 Dec 2026, R184 to R187; docs/V34.0-FACES-PLAN.md section 8.4): `ease`, `hold`, `lids`, `bed`, `smile`, `blood` in `FACE.person`, a person's own; eyes open, both sides of the mouth the same, nothing that the story did not move; lips made
   from the words (`tools/face/voice/lips.py`), timed by the sound's own clock. The motion check refuses a face that is not still.
8. AND TWO MORE, WITH THE CHAPTER'S OWN PART GROWN SMALL (e5c3's Pim, e5c2's Darren, 28 Dec 2026): the whole way from the body to the files the game carries is one command, `masters/v31.0/people/heads.sh pim|darren <folder>`; what a chapter has to say about its faces is one call, `ctx.faces.folk` (docs/SEAMS.md, the hundred-and-twenty-fifth;
   `masters/v31.0/parts/c_zzface.js` and `masters/v30.0/parts/c_zface.js` are the patterns). BEFORE A HEAD IS MADE ITS PAINT IS READ FROM NEAR: loose strands painted as skin (`tools/face/strands.py`), a fringe's locks with skin down their middle and a pale line across a forehead (`tools/face/locks.py`), nostrils (`facefix.py nostrils`):
   a face that moves is looked at, and these are what is seen first. NOBODY LOOKS AT ANYBODY FROM UNDER A BROW: the head goes most of the way to what the eyes look at, the eyes the rest (`nod`). SHEETS WITH EYES PAINTED ROLLED UP (Darren): the lids hang over them, so the eyes stand lower while such a sheet is on (`P.faceRoll`), or his ruling's
   dark crescent (R19 of docs/V30.0-E5C2-PLAN.md) is under the lid and the eye is blank. A GLOW LAID ON A BODY (`ctx.spiritAura`) is laid on its lighter skin while the fuller one is drawn, two millimetres apart: `slack` 0.010, or it is torn into flakes (and both bodies through `jawties.py`, or the throat has a hole in it). TEETH AND THE POINT OF LIGHT ARE SET BY THE PLACE (`teeth`, `glint`): in a dim warm room
   the lobby's numbers are a white bar and two white dots.
7. AND A PERSON DELIVERED LONG AGO, IN AN OLDER CHAPTER (e5c4's nine, 28 Dec 2026, R200, R291): the head is `masters/v32.0/people/heads.sh`, and what makes it fit to be seen near is `finish.sh` beside it, one command for all:
   the MOUTH (`tools/face/mouthnew.mjs`: two level rows of teeth, their gums, a tongue, one bag sewn to the lips' own edge, set by real moments of that very face; the old teeth were pegs a millimetre under the lip, and from aside one looked past them out through the far cheek), what one person alone needed
   (`ryanhead.py` his brows and lids; `softfold.py` her cheek's fold by its light; `necktone.py` a neck of another colour than its face; `jawties.py` the skin under a jaw that tore as the head turned), the EYES (`eyewhole.py`, `eyes.json`: a look carries the whole of a painted iris; carried by its middle alone its rim stood on the white as a grey disc), the shirt (`mend.sh`), and the LIST (`listpack.mjs`: a phone summed 73 movements to a list a point at every loading; it is summed once and kept in the file).
   LOOK AT IT FROM HALF A METRE, in the film's own light, speaking and silent, from in front and from aside: every one of these faults had passed 42 numbers and pictures of whole heads.

BEFORE IT (a chapter on a head of eleven movements), GENERAL, copied whole from `masters/v33.0/parts`: in `c_cast.js` `faceU`, `LIDGLSL`, `LIDVERT`, `lidHook`, `lashHook`, `mouthHook`,
`lidLine`, `filmLightHook`, `facePlace`; in `c_zface.js` `FM`, `lipsAt`, `lidK`, `blinkAt`, `eyesGo`, `faceOf`, `faceLay`, `feelW`,
`faceFilm`, `faceFull`; in `assemble.py` the edit that lets `faceFull` choose the body. ITS OWN tables: `LIP55` (`tools/face/liplay.py`,
from its takes), `FEEL55`, the moods, `WHO55`, `FACEK`.

What they hold: a blink down in 0.07 to 0.10 s, most of the way up in 0.2 and the rest slowly, one within 6.5 s. THE EYES LEAD AND THEN HOLD (`eyesGo`, the one place
that lays them; since build 178): they GO the moment what the person looks at changes, 0.12 s and 0.014 more for each degree, eased at both ends, never past the mark; the head comes an eighth of a second after them; while it comes round, nods
or sways, the eyes turn back in it and hold the thing in the room. A big look (over 20 degrees) carries a blink, and nobody blinks of themselves in the half second before a look.
Set at once only on a cut or a seek. NO RANDOM DARTS, ever: they were the twitch of R169. The point of light goes half as far as the
iris. The full face is drawn within 7 m of the lens (R167). No lash takes a light from behind. The motion check refuses over 130 degrees a
second in the head, their line of sight in the room over 3 degrees there and back within 0.6 s with both ways faster than 10, or eyes off what they look at by over 3 degrees for 0.8 s.

## 6 · What stays his, and what is not covered

How large, how dark, how long: a target is changed in `standard.json` on his word and the next face follows. The painted iris is the
generator's. Where the eye is raised, its two irises are laid round, of one size and one colour, a bite in a rim closed; in an eye left as
it is, an iris painted small or egg-shaped (Grace's) stays so, and THE CHECK DOES NOT SEE IT: look at the irises on the sheet. A known
fault of one very file stands in `standard.json` under `known`, by its bytes: made again, it has no excuse. Nobody is excused by name.
Proved on Grace and Ryan of earlier chapters, start to end, their lighter bodies too, and on the night clerk, who was a face in a crowd;
what each first failed was mended in the recipe.
