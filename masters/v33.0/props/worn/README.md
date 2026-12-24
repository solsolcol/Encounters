# His backpack, worn (`assets/w55worn.glb`, key `w55worn`; 24 Dec 2026, R234)

Chad, with a picture of the corridor at 86.6 and 89.8 s of the opening, his back ringed in red: *"Zavier's backpack bag straps clips into his body and is not properly worn"*.

**What was wrong, measured.** Since R89 (22 Dec) the bag of his rack was hung whole at his spine: its two straps still stood in the loops they make on a table, so both ran into his coat (the two black points over the bag were all that came out again), its back panel stood 4 cm deep in his back, its foot 8 cm too low; and from the front there was no strap on him at all.

**What it is now.** The very bag he puts on the rack, every triangle of it and its own paint. Only its two straps are taken out of their loops and laid over his coat: from the bag's top seam over both shoulders outside his collar, down the chest to the buckle, the webbing under the arm to the bag's lower corner. Nothing of his body, face or coat is touched. The bag on his lap in the taxi and the one on the rack keep their own model with its loops.

## What a worn daypack is (the measures it was laid by)
- The straps meet the pack 1 to 2 inches below the top of the shoulders, and no gap shows between strap and shoulder: https://www.rei.com/learn/expert-advice/backpacks-torso-hip-size.html
- A padded strap is about 6 to 7 cm wide with some 10 mm of foam (https://backpackinglight.com/forums/topic/45984/; straps of 5 to 8 cm tested in https://content.iospress.com/articles/work/wor2651); the webbing under it 20 to 25 mm.
- The pack's foot stands about two inches over the waist's low line, its back panel along his own back's lean: https://EMS.com/how-to-choose-a-daypack
- A strap lies FLAT on the collarbone and the chest and curves outward round it before it goes under the arm: https://www.tombihn.com/blogs/main/onshoulderstraps
Pages read, no photograph kept.

## How (`sh masters/v33.0/props/worn/make.sh <a scratch folder>`)
1. `dump.mjs`: the shipped bag and his two shipped bodies as plain numbers.
2. `worn.py`: each point of a strap by where it lies on the model (along, across, through); the road of a strap over his coat as he stands, drawn taut; the coat's height under the band; the points laid on it, both ends still joined to the bag's own seam and corner; long edges halved so the band bends smoothly over a shoulder. Then the bones: a strap's point goes with the coat under it, the bag with his upper back, and the webbing under the arm by a fit: at ninety real moments of the opening (`poses.json`, asked of the game by `poses.js`) it is drawn taut over his moving coat, and each point gets the share of his bones that follows those lines best, a dip into the coat counted far worse than standing off a little.
3. `open.cpp`: how open the air is over every point of it with him in it (`_SKY`, as the bodies' own soft shade), and what the bag and its straps take of the light on his coat (`wornshade`: the coat's own triangles beside them, black by how much is shut).
4. `glb.mjs`: one file, no picture in it. In the game (c_cast.js `WORN55`) it is bound once, under the curtain, to his bones by name, wears `w55bag`'s paint, is lit with him, and is shown and hidden by `packOn` (c_yfilm.js).

**It is fitted to his coat: whenever `p55zavh.glb` or `p55zav.glb` changes shape or weights, run it again.** A new take or a new pose needs nothing.

## Proved, and what is left
Fitted to build 199's shoulders (R237). `contact.py` (his whole posed skin, 283,628 points, against every point of the bag, 165 moments from the taxi's door to his own; the recipe reads its 96) and `walls.js` (asked of the game):
- Both padded straps over the shoulders and down the chest: their undersides 2 to 4 mm over his coat in the middle reading. The webbing 4 to 10 mm off his side.
- What the film's own lens finds of either strap behind his coat: 7 pixels of some three thousand on average, 128 at the most (84.6 s).
- The bag's back against his back: 3.7 mm in it in the middle reading, 9.4 at the most (it was 40), between the two, where nothing is seen. His arms against the bag: 10.9 mm clear in the middle reading, 9.2 mm in it at the most (103.4 s).
- Walls, the lift's sides, doors: never through one in 132 moments; the nearest thing beyond the bag is 73 cm off (the lobby's glass door, 42.3 s).
- Loaded and warmed with the curtain: programs, buffers and pictures on the card the same before and after it is first shown (338, 1,462, 400).
- LEFT for the next one: his back is straighter since build 199, so the bag may stand 3 mm further off and a degree more upright (`STAND=0.0210; TILT=0.4`); his right strap's first centimetre at the bag's seam dips 6 mm in the middle reading (15 at 87.8 s), and that takes it out.
What it does not do: the webbing hangs under his arms, and an arm that lies against his side lies on it: there it stands up to 2 cm in the sleeve, where nothing sees it.
