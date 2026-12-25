# His backpack, worn (`assets/w55worn.glb`, key `w55worn`; 24 Dec 2026, R234 and R243)

Chad, with a picture of the corridor at 86.6 and 89.8 s of the opening, his back ringed in red: *"Zavier's backpack bag straps clips into his body and is not properly worn"* (R234); and after the first cut of it was live: *"Looks like the backpack strap is still not fixed yet"* (R243).

**What was wrong, measured.** Since R89 (22 Dec) the bag of his rack was hung whole at his spine: its two straps still stood in the loops they make on a table, so both ran into his coat (the two black points over the bag were all that came out again), its back panel stood 4 cm deep in his back, its foot 8 cm too low; and from the front there was no strap on him at all.
**What was still wrong after the first cut (build 200), and why my measure had said it was right.** From behind it was worn; from the front his right strap stood off his cardigan like the edge of a hood and his left was a slab with a point beside his neck. My measure read the MIDDLE of a band. Both its EDGES stood in the air: the inner one 15 to 26 mm off his coat along a third of each strap, its face leaning 27 to 41 degrees. Three causes: (1) its road ran half ON his shawl collar, whose edge is a step of 22 to 28 mm; (2) the band was bent along one stiff frame, not laid on the coat; (3) the first 2.5 cm of each strap, from the bag's top seam, had been left stiff as part of the bag, pointing at his back.

**The second cut (25 Dec 2026, for his lowered shoulders of build 212).** A fresh judge, shown the first cut of the day beside build 210, had taken it ten times of ten and still seen two things: the strap *"thins to a knife point and slips out of sight at mid-chest with no webbing or buckle"*, and *"the knit neither dents nor pulls under either strap, so they look laid on him rather than carrying weight"*. So the pad now ends as a pad does, round, 21 cm below the top of his shoulder, before his chest turns away (the model narrows it over 46 mm, which drawn out with the rest was a leaf's point: here over 26), with the webbing and its buckle seen under it on both sides; and each strap lays a soft dark line on the knit along both its edges.

**The last cut (25 Dec, after build 217).** What its judge still named on the close pictures: the webbing a flat pure black, leaving the pad's corner, the left buckle *"a tangle of thin loops"*. So the model's own webbing and buckle are out of the worn file, and `web()` makes them: a nylon band 25 mm wide with four ribs of slanted stitches to 8.4 mm (`wornweb`, its small weave drawn in c_cast.js), one ladder-lock a side (two rails, three bars, the webbing over the end ones and under the middle one), out of the MIDDLE of the pad's round end. It runs straight to the bag, because the strap now turns inside the pad's last centimetres (`ROADEND`, `TURN`), as one that carries does, and not in the webbing. On the lit side of his chest at 100.7 s it stands at 12 to 24 of 255, where it was 1 to 4 (`OPEN`: the webbing beside its buckle is never given the black of the arm's shade; what rises from under the pad's end to the buckle on his right comes out of the pad's shade by degrees, or the lamp behind his arm made a pale fleck of it); the pad's two rims take a hair more light (`RIM`), for a coat and a strap of nearly one grey are told apart by an edge. Its outline is even as he moves: a point holds four bones and no more, and wherever one of a row's four changed the band stepped aside, up to 1.9 mm at his left side and 3.6 at his right (that read as the coat biting its edge); past the pad's end a bone now leaves a row only when its share is nothing (`four`), 0.9 and 1.0 mm where it is seen. The dark patch down his side at 46.6 s is his coat's own paint and light: with `wornshade` switched off it does not change.

**What it is now.** The very bag he puts on the rack and its own paint; its two padded straps are taken out of their loops, from the bag's own top seam on, and laid over his coat: in one line to his shoulder, over it outside his collar, down the chest to the pad's round end, the webbing out of it through its buckle and under the arm to the bag's lower corner. Nothing of his body, face or coat is touched. The bag on his lap in the taxi and the one on the rack keep their own model with its loops.

## What a worn daypack is (the measures it was laid by)
- The straps meet the pack 1 to 2 inches below the top of the shoulders, and no gap shows between strap and shoulder: https://www.rei.com/learn/expert-advice/backpacks-torso-hip-size.html
- A padded strap is about 6 to 7 cm wide with some 10 mm of foam (https://backpackinglight.com/forums/topic/45984/; straps of 5 to 8 cm tested in https://content.iospress.com/articles/work/wor2651); the webbing under it 20 to 25 mm.
- The pack's foot stands about two inches over the waist's low line, its back panel along his own back's lean: https://EMS.com/how-to-choose-a-daypack
- A strap lies FLAT on the collarbone and the chest and curves outward round it before it goes under the arm: https://www.tombihn.com/blogs/main/onshoulderstraps
Pages read, no photograph kept.

## How (`sh masters/v33.0/props/worn/make.sh <a scratch folder>`)
1. `dump.mjs`: the shipped bag and his two shipped bodies as plain numbers.
2. `worn.py`:
   - each point of a strap by where it lies on the model: along (from the bag's top seam), across, and between its underside and its top;
   - the road of a strap (`ROAD`): down the lane between his collar's edge and his sleeve, 5 to 6 cm wide; its middle runs 3 to 3.5 cm outside the collar's edge (that edge is itself 10 cm from his middle);
   - the band walked out from its road, step by step over the coat's own surface, to both its edges (`Skin`, `Lay`): that is what makes both edges lie;
   - the model's round roll (54 mm by 25, leaning) made the soft pad it is under a bag's weight: 9.5 mm in the middle, thinner to both sides, its edges round and lying down, its stitched line kept (`section`, `pad`);
   - the shade of its weight (`SKIRT`): a strip 13 mm wide on the coat along each edge, half dark at the strap's side and nothing at 10 mm out, bound as the coat under it and drawn with `wornshade`;
   - the stance it is laid on is the recipe's own (`stance.json`: how his arms hang, his standing take at half a second as it was on 24 Dec), so the same file comes out whatever his takes become;
   - the bones: each point of the pad goes with the coat right under it (the coat's own weights there), the bag with his upper back, the strap's first 5 cm handed from one to the other, and the webbing under the arm by a fit: at ninety real moments of the opening (`poses.json`, asked of the game by `poses.js`) it is drawn taut over his moving coat, and each point gets the share of his bones that follows those lines best.
3. `open.cpp`: how open the air is over every point of it with him in it (`_SKY`, as the bodies' own soft shade), and what the bag and its straps take of the light on his coat (`wornshade`: the coat's own triangles beside them, black by how much is shut).
4. `glb.mjs`: one file of three pieces (`worn`, `wornweb`, `wornshade`), no picture in it. In the game (c_cast.js `WORN55`) it is bound once, under the curtain, to his bones by name, wears `w55bag`'s paint, is lit with him, and is shown and hidden by `packOn` (c_yfilm.js).

**It is fitted to his coat: whenever `p55zavh.glb` or `p55zav.glb` changes shape or weights, run it again.** A new take or a new pose needs nothing: the straps ride the coat.

## Proved
`edges.py` (at every centimetre of each strap, at every moment: the gap under its inner and its outer edge, the lean of its face against the coat's own under it, its section) and `contact.py` (his whole posed skin, 283,628 points, against every point of the bag). Some 330 moments from the taxi's door to his own, on the poses of the build it was made for (`BONES`); the recipe reads its own 96.

| | build 200 to 210 | build 211 | now (on build 212's poses) |
|---|---|---|---|
| an edge over its limit (5 mm; 8 over the top of the shoulder), his left strap / his right | 86 % / 79 % of all readings | 0.2 % / 0.0 % | 0.0 % / 0.0 % |
| the worst edge | 26.6 / 23.6 mm | 8.3 / 5.1 mm | 6.5 mm (42.8 s, 16 cm along, over the top of his shoulder, where 8 is the limit) / 4.1 mm |
| the worst lean of its face | 41 / 36 degrees | 17 / 19 degrees | 14 / 17 degrees |
| the pad's middle | 10 to 18 mm, creased | 9.5 to 10.5 mm, no gutter | the same |

- The bag's back against his back: 3.4 mm off it in the middle reading, 3.8 mm in it at the most. His arms against the bag: 13.7 mm clear in the middle reading, 2.3 mm in it at the most. His hair and neck: 13 mm clear at the nearest (85.2 s), 20 in the middle reading.
- The webbing hangs under his arms, and an arm that lies against his side lies on it: there it stands up to 2 cm in the sleeve, where nothing sees it.
- A measure is believed only once it has seen the fault it is for: `edges.py` was run on the live file first, and said so.
