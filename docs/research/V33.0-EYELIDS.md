# v33.0 · How a lid is made on a face whose eyes are paint

Looked up on 22 Dec 2026 at Chad's word (R134: "Do you need to research how its done? ... figure out how to get it done
instead of keep brute forcing"; R135: "Why dont you search github too"), after four cuts of a new lid each mended from
its own picture. This note is what the lid is built to (tools/face/facerig.py: lidShell, lidSwatches, lashes).

## 1 · How it is done where the head has real lids

- A production head has lid geometry (rings of edges round each eye) over a separate eyeball. A blink is either joints
  that turn about the eyeball's centre, or a shape that follows the same arc: the lid travels ROUND the ball, "like a
  garage door", never in a straight line through it. (Practitioners' threads found by the search: SideFX forum post
  392369, Polycount comment 2559194; Blender Studio's facial rigging course, "Eyelids deformation bones" and
  "Auto blink"; Disney Research, "Practical Person-Specific Eye Rigging", Eurographics 2019.)
- Shapes for a new head are usually carried over from a template head that has them (deformation transfer):
  github.com/vasiliskatr/deformation_transfer_ARkit_blendshapes (MIT, its template from ICT-FaceKit),
  github.com/jerenchen/deformxfer, and the pipeline described in github.com/fernandotonon/QtMeshEditor issue 889
  (fit the template by non-rigid ICP, then transfer each shape).
- WHY THAT DOES NOT ANSWER OUR FACES: a transferred blink MOVES THE SKIN THE HEAD ALREADY HAS. A generated body (Meshy)
  has no lid skin to move: the eye is paint on one surface, and its sheet is thousands of small charts. Pulling the
  skin over the eye draws 4 mm of paint out to 13 and tears it along the charts' seams. That is what builds 151 to 158
  did, by hand: "crumpled" (R128).

## 2 · How it is done where the eyes are paint

- The lid is A PIECE OF ITS OWN laid over the eye, not the head's skin stretched:
  - github.com/VinVirtual/talking-head (a painted portrait made a 3D head): "Eyelids and the open mouth are drawn on
    top, not modelled. The eyelid is a skin-coloured patch, curved to the surface, with a lash line"; its colours are
    read from the picture, its curve from the depth of the surface sampled round each eye.
  - github.com/anburocky3/3d-avatar-portfolio-threejs: "custom spherical eyelid occluders mapped to the head rig",
    blinking "without requiring pre-baked blendshapes".
  - The same advice on a rigging forum (Creative Cow, found by the search): a slice of a sphere a little larger than
    the eye, turned down over it.
- So the piece-of-its-own way is the known way for such a head. What those projects do NOT need and ours does (close
  shots, a lit skin): the piece must not be SEEN as a piece. That is where the first four cuts failed, each in a way
  that is now a rule (section 4).

## 3 · What a closed eye is (anatomy, and two real photographs)

- The upper lid's fold (the crease) lies 8 to 11 mm over the lid's edge; the stiff plate inside the lid is 10 to 12 mm
  high at its middle; the eye is closed by the ring muscle round it while the lid's lifter lets go. (StatPearls,
  "Anatomy, Head and Neck, Eyelid", ncbi.nlm.nih.gov/books/NBK482304; Kellogg Eye Center, "The Eyes Have It", eyelid
  section.) What follows for a painted face: OPEN, the fold shows as a dark line 2 to 4 mm over the lashes, because the
  lid is drawn up under it. CLOSED, that skin has come down out of the fold: from the lashes up to a soft crease 8 to
  11 mm higher it is ONE smooth convex skin over the ball. The dark line just over the open eye's lashes is not there on
  a closed eye.
- Two public photographs studied full size (Wikimedia Commons, "Closed human eye, superior view.jpg", a macro of one
  closed eye; and "Caroline Veronez 2017 (Unsplash).jpg", a face with closed eyes at portrait distance; kept on the
  working machine only, never committed). What is true in both:
  1. the lid is one continuous skin from the brow to the lashes, the colour of the skin round it; nothing outlines it;
  2. its light is soft: a broad highlight over the ball, falling off gently to the corners and into the hollow above;
  3. the lashes are dozens of hairs, each tapering to a point, fanning DOWN and outward, uneven in length and
     direction; there is no band under them, only the hairs standing closest at their roots;
  4. at portrait distance a closed eye reads as one dark curved line of lashes and nothing else.

## 4 · How the lid is made here, as built (build 160; each row from a fault of an earlier cut)

**Nothing is laid over the face and no skin is pulled.** The face's own shader repaints the face's own skin from two
small sheets made by `tools/face/lidatlas.py`, which the file carries; the blink shape only brings the eye's hollow
forward. Three cuts before it were refused: the skin over the eye pulled down (4 mm of paint drawn out to 13, a
generated sheet torn along its charts: "crumpled", R128); a lid of its own laid over the eye (seen as a piece however
it was blended: its edge, its ends, the painted fold over it: R130, R131, R133); and the same piece faded out at its
edges (still a piece).

| it must | because | how |
|---|---|---|
| be the face's own skin, not a piece on it | R130, R131: an outline, two ends | the face's material paints the closed lid onto itself, down to the lid's edge for the blink it is told; a place finds itself in the sheets by where it is on the face, straight on |
| have nothing standing over it | R133: a dark arc over the closed lid | measured: a generated eye is a flat plate set 2 to 3 mm BACK behind a ledge under the brow, and the ledge is a wall (2.5 mm of skin at one place on the face). The blink shape moves the hollow's skin straight forward onto one smooth surface given by place, and carries that surface's normals |
| be the colour of skin | his closed lids were two grey patches | the fill was drawn in from whatever stood round the eye (his brow's underside, his lashes' line, two dark corners). It is now mostly the clean skin's own colour there: the skin with everything that is not skin closed over |
| leave nothing behind beside it | a dark smudge left past each of her lids' outer ends | the open eye's painted outer lashes; past the outer corner the lid's paint reaches 6 mm, fading in with the blink, with a soft foot |
| have lashes that are hairs, on the lid's edge | R123, R128: a hard band with spikes, too high and too low | the open eye's are soft brown cards rooted on the painted upper edge; the closing lid's are drawn by the same shader along its own edge; the open ones let go as it comes down |
| never carry the eye's point of light | the lamp's glint stood on the closed lid | the glint is the eye's alone in the shader |

**The band of the eyes (R132, of Master Zavier: "punched").** Measured in the game, in the corridor's light: the band
over his eyes at a fifth of his cheek. Half of it was in his paint (the shade of the photograph he was made from: the
skin over his eyes half as light as his cheek), half in his shape (the skin under his brow faces 25 to 47 degrees
down; hers 10 to 35), and the films' dark grade deepened both. Mended in his files, where every light and every device
reads it alike: the shade taken out of the paint, low frequencies only, so brows, lashes and pores keep their contrast
(`tools/face/delight.py`); and the band's lighting normals turned toward a smoother face's (`facerig.py` bandFlat; on
his far body `bandsoft.py`). After: the band at 0.43 of his cheek (it was 0.19; hers is 0.53), the same on his near
and far bodies. Three ways were tried in the shader first and refused by their own pictures: a round patch lifted about
each eye, a light of its own on the skin that faces down, and each pixel lifted to the skin's tone (a flat ashen mask).

**A fault of my own found on the way:** a straight step 5 mm long under each inner eye corner, live since the faces
were first given lids. I had taken it for the generator's seam; laid beside the sheet as generated, it was the lid
cleaning's (`lidpaint.py`: two boxes beside the corners cleaned 5 mm down and laid in with a hard edge). Mended.

Checked the way a body is (CLAUDE.md, "MY EYE IS NOT A CHECK FOR A BODY"): photographed IN THE GAME (the scene lab on
the live build's snapshot with the new files), open, 14 %, 40 %, 70 % and shut, from in front and three quarters, at
a close lens and at the film's own shots, on a desktop and a phone, for all three faces; the light alone and the paint
alone measured along lines up each face; the closed surface's height and normals measured from the file itself. The
recipe: `masters/v33.0/people/faces.sh` (it makes all four files byte for byte as they ship).

## 5 · The open eye made taller, and both eyes alike (build 163; R136, R138, R139)

Chad, 23 Dec 2026, of Master Zavier: "Zavier's default open eyes look very small now, can you make his eyes bigger
vertically?"; "He also looks like he dont have eyelashes. Add eyelashes but make sure they look softened. And add a
very faint thin dark shading only at the top and bottom of his eyes but not as excessive as previously"; and, of my
first cut: "Why are left and right eyes not the same size".

**Measured before anything moved** (tools/face/eyetall.py prints all of it):

| what | his right eye | his left eye |
|---|---|---|
| the eye's paint, high at its iris (the lower lid's line carried over its dip) | 6.53 mm | 6.60 mm |
| the dip the generator drew in the lower lid round the iris's foot | 0.71 mm | 0.28 mm |
| the iris, by a circle through its rim (misfit) | 12.3 mm across (0.04) | 12.3 mm across (0.06) |
| the iris shown, from its centre | 5.69 mm under to 0.84 over | 4.93 under to 1.68 over |
| the plate the eye is painted on runs on past the paint by | 0.5 mm, then the skin climbs 2.4 mm forward in 1.5 | 1.3 mm |

So: (1) the eye was never small in its SHAPE: build 160 took off a black line 2 mm thick that the generator had drawn
over each eye, 1 to 2 mm above the eye's own paint, and that line had been read as the eye's outline; the paint under
it shows little more than half of each iris (a rested eye shows all but the top 2 mm). (2) The two eyes are not
painted alike: the right iris sits 0.8 mm lower in its opening than the left, and the lower lid dips round its foot.

**As built.** One tool, in the sheet and (under the new strip) in the shape; nothing is worked out as the game runs:

- BOTH EYES TO ONE MEASURE: 8.36 mm high at the iris (the mean of the two as painted, plus 1.8), the iris 12.3 mm
  across, its foot 0.7 mm under the lower lid, its top 3.2 mm under the upper, 9.5 mm from the inner corner. The right
  eye's upper edge went up 1.85 mm and its iris 0.24 down; the left's 1.74 up and its iris 0.52 up. The face tool's own
  finder, run after on the new sheet, reads 8.9 and 8.8 mm (its count runs to the tool's line): two measures, alike.
- THE IRIS IS LAID AGAIN AS A ROUND THING: what was painted and lit is kept; what the lid's paint hid is the ring's own
  colour by its distance from the centre (that carries the light) with the fibres of its own lower half laid over the
  centre line; the eye's point of light stays where it stands in its iris and is never copied; the dark band and the
  rim of light the generator left under the old edge go. Where an iris moved, the white goes on from the white beside it.
- THE LOWER LID IS ONE SMOOTH LINE: the line the lid keeps beside the iris is carried across under it, the dip closed
  with the lid's own skin slid straight up.
- THE PLATE GOES UP WITH THE PAINT: the skin from the old edge to the new is pushed straight back onto the plate's own
  plane (1.6 mm at the most on his right eye, almost nothing on his left) and its normals made again: an iris painted
  on up the climb would be an iris bent over a step, seen from the side.
- NOTHING is laid in the last twelfth of the eye at either corner, and the lift is level there.
- THE SHADES (R138): under the new upper edge a thin soft shade (a quarter of the light at the line, gone 1.5 mm
  under it); along the lower edge a thinner, fainter one (a fifth, a third of a millimetre). Far less than the band
  that was taken out in build 160.
- THE LASHES (R138): at half length, 0.2 mm across and thirty to an eye, a man's lashes are under a pixel at every
  distance the game shows a face from, so nothing was seen of them. Now 69 to an eye, each 0.63 mm of soft paint,
  0.6 of full length, their paint 0.62 as strong: they lie over one another, darkest at their roots (about two thirds
  covered there, nothing at their tips). The line of their roots is 1.3 times as deep and ends a tenth of the eye's
  width short of each corner (run out to the corners it was a drawn flick).
- His far body is left as it is (its eye is five pixels wide where it is drawn).

**What went wrong on the way, each seen before it was built on.** A seam across the iris and a ghost of the point of
light (the band's foot was a straight line; the light's soft rim was copied): seen in the tool's own flat picture.
Each eye raised to the same place on its own iris (2.1 and 1.1 mm): the two came out 9.4 and 8.3 mm high, and he saw
it in my test picture before I had measured it (R139). An iris laid lower hung under the lid as a bump (the dip).
The lit side of the lower half, laid whole over the centre, stood as a pale band with a straight foot. MY TEST OF
THE BLINK SHOWED AN OPEN EYE THREE TIMES: the hook set the blink's shape and never told the lids' paint (the shader's
own number); it was the test, not the file. A dark notch at the inner corner of the shut lid was taken for new: laid
beside the live file's own preview it is there since build 160 (the pink of the inner corner, which a shut lid does
not cover in life either); left as it is and said.

**Checked** in the game (the scene lab on build 162's snapshot with the new file): open, 40 % and shut, close and at
a shot's distance; looking left, right, up and down; from three quarters; the opening's shots at 17.9 and 36.2 s on a
desktop beside build 162's, and at 36.2 s on a phone. The other two faces come out of the changed tool byte for byte
as they ship (their recipe run again: the same sha256). NOT SURE OF, said to him: looking fully UP, the dark of the
iris rises over the lid's line (as it did before: the look's own slide, not this change); the upper edge shows the
sheet's own steps at a lens closer than any film's.

### 5b · A little more shade along the upper lid's edge (build 164; R140, R141)

Chad, 23 Dec 2026, of build 163's eyes (seen in this conversation's pictures; 163 was not live): "I think his eyelid
edge can have some shading just a little more"; "At the top of his eyes".

**Measured first.** The shade build 163 laid at the top lies UNDER the lid's edge, on the ball. In a flat picture
(no light, 13 px a millimetre) three stronger cuts of it (0.36, then 0.42 and wider, with and without a deeper lash
line) changed the brightness down a column through the lid's edge by 2 units in 255: nothing that is seen. Why: under
the edge the ball is the dark top of the iris for most of the eye's width, and the lashes' own root line lies over
the same half millimetre. What reads as "the lid's edge" is the SKIN beside it.

**As built** (tools/face/eyetall.py TALLLID, TALLLIDR; the recipe's TALLX): a soft shade on the lid's own skin along
the upper edge, 0.28 of the skin's light taken at the edge, a third of that a millimetre above it and gone by two,
faded out toward both corners (the lids' own sheets end inside the painted corners: a shade run out to a corner would
stand over the shut lid's end). With it the shade under the edge 0.26 to 0.40 (reach 0.75 to 0.9 mm) and the lashes'
root line a step deeper and stronger (LASHLINE 1.3 to 1.4, LASHLA 0.9 to 0.95). Tried either side of it: 0.22 over
0.9 mm (seen, slight) and 0.34 over 1.1 mm with a deeper lash line (a clear step, the line heavy): the one between
was taken (v22.0: a correction never overshoots; R138: "not as excessive as previously").

**Checked.** The tool with today's settings and none of the new ones still makes build 163's file byte for byte (sha256
7a85e1c3...); the recipe makes the file that was looked at (df75b810...); his far body unchanged. In the game (the
lab on build 163's snapshot with the new file): open, 40 % and shut close up, the whole face open and shut, beside
build 163's own pictures; the taxi shot at 17.9 s on a phone. The shut lid keeps a soft darker band where the lid
folds, which a shut eye has. NOT SURE OF: whether "a little more" is as much as he means: it is plain close up and
slight at a film's distance.

### 5c · Wider, an even arc above, more shade, longer lashes; and no outline when shut (build 165; R142 to R151)

Chad, 23 Dec 2026, of build 164's whole face (seen in this conversation's pictures; 164 was not live): "The eyes dont
look right it looks weird"; "The shading needs to be abit more, and i think the eyes need to be expanded horizontally
by a little bit too". Then, step by step as each was shown: "Go with the most", "And shade that even more"; "the
eyelashes can be slightly longer, cover more of his eye area (now it cuts off abruptly) ,but all of it made softer";
"I can see a faint shape of a triangle due to the shading area" (his eyes shut), "Seems to apply for both eyes";
the corners by the nose "just a little more towards the nose"; "The round curve of the eye should be more almond like
and eased over the entire curvature of the eye".

**Why they read weird, measured.** Each eye was painted 19.3 mm wide (white tip to white tip) round a 12.3 mm iris:
the iris filled 64 % of it. A real eye is 27 to 28 mm corner to corner (about 4 of that the pink inner corner) round
an 11.7 mm iris: about half. At 8.4 mm high since section 5 the opening was nearly as tall as half its width: a
button. (Published measures; his own photograph is not on this machine.) And its upper edge was the generator's: an
arc of about 7 mm radius over the iris, all but the iris's own 6.15 (the lid lay round the iris like a cap), with
straighter sides down to the corners; one even arc from corner to corner over this eye is of 12.6 mm radius.

**As built** (tools/face/eyetall.py; the recipe's TALLX and LASHX).
- WIDER (TALLWIDE 2.3, TALLWIDEIN 2.1): the finished straight-on paint is drawn out sideways, nothing of the iris
  moved, the corner carried out whole, the skin past it run out smoothly over at least 4 mm; 23.7 and 23.6 mm wide
  now (the iris fills 52 %). The tool's own points for the eye move out with it. The new strips lie 1.0 and 0.4 mm
  before the eye's own plate carried out: seen from a quarter turn in the game, no step.
- AN EVEN ARC ABOVE (TALLALMOND 1): the upper edge is one curve from corner to corner as the eye stands after the
  widening, its highest point a little to the nose's side of the middle, at the height the edge already had over
  the iris; it only ever raises the edge. The opening's height at each tenth of the width, one eye: 3.8 5.9 7.4 8.3
  8.4 8.2 7.2 5.6 3.8 mm before, 3.8 6.0 7.3 8.1 8.4 8.1 7.5 6.2 4.1 after.
- SHADE (TALLLID 0.70 over 1.8 mm, TALLSHADE 0.58 over 1.1 mm, TALLLOW 0.32): he asked for more three times; the
  last two were picked from three strengths shown side by side, the strongest and then more.
- LASHES (LASH 0.9, LASHSPAN 0.03 to 1.05, LASHTAPER 0.75, LASHFADE 0.75, LASHLINE 1.9, LASHLA 0.6): a quarter
  longer, from just inside one corner to past the other, down to a quarter of their length and width at the two
  ends (they had stopped at 8 % and 94 % of the eye at full size: "cuts off abruptly"), each paler to its tip.

**Two faults of the strong shade, each found by a measure.**
- The lashes stood too high. The rig finds the eye's edge on the paint, and a lid shaded to 0.6 and more read as
  eye: the edge was found 0.4 and 0.1 mm under the tool's line where 1.06 and 1.17 are right. The edge is found on
  the same sheet made WITHOUT the lid's shade (facerig.py EDGETEX; the recipe makes that sheet first).
- A faint triangle over the shut eye (R148, R149). The closed lid's paint (section 4) is a fill over a zone that
  stands 3 mm over the eye at its corners and 11 over its middle; two fifths of the fill is drawn in from the paint
  round the zone. Filled from the shaded sheet, it drew the shade's dark in from the lid's edge, and the zone's own
  peaked outline showed. It is filled from the sheet without the shade (lidatlas.py build, T2); only the colour the
  lid's edge has as it starts down is read on the shaded one. Measured every run: with the eye shut, 0.6 % of the
  skin's brightness of that shade shows at the most. In the game, shut: the lid's zone 83.4 of 255 (build 164: 84.5;
  the test face he marked: 81.9; a stronger one: 80.7).
  A second mend was written on a guess (that the shade still stood under the fill's faded top beside both corners)
  and taken back when the same measure said 0.6 %: the shade tapers out before the corners.

**Checked.** With none of the new settings the tool still makes build 164's sheet; the recipe makes the built file
byte for byte (sha256 3f778193...); his far body unchanged. In the game at every step beside the step before (the
lab on build 164's snapshot with the new file): open, 40 % and shut close up, closer, the whole face open and shut,
a quarter turn; the film's own shots on a phone's frame on build 165. NOT SURE OF: whether the arc is as much of an
almond as he means (its height is as it was; its shoulders are fuller); a shut lid still shows the soft darker form
a shut eye has, as it did in build 162.

### 5d · The brows a little toward the nose (build 166; R152)

Chad, 23 Dec 2026, of build 165's pictures: "Shade his brows more inwards towards his nose, but just by a little
more". (Section 5c had drawn each eye's inner corner 2.1 mm toward the nose; the brows had stayed where the generator
painted them.)

**Measured first** (tools/face/browin.py, every run). A brow of his has no edge. Its darkness summed down its width
is about 2.3 mm of full dark in its body and runs down evenly over its last 12 mm to 0.5, which is what the root of
the nose has of its own shade (the floor, read 3 to 10 mm past the corner). Read above that floor, each brow's head
(a third of the way up to its body) ended 4.7 and 3.0 mm short of the tool's inner corner and its last trace (a
tenth) 2.4 and 0.4 mm short: both brows began OUT from their eyes' corners, his right about 1.3 mm more than his left.

**As built** (the recipe's BROWX: BROWIN 2.5). Straight on, the brow's own paint is drawn out sideways toward the
nose, the way eyetall.py draws an eye out: nothing moves 14 mm back along the brow from its head, the paint at its
head goes 2.1 mm and its last trace 2.5, the skin past it runs out smoothly over 12.5 mm and stops before the face's
middle (the other brow's side never moves); only the brow's own rows move whole, with 2 mm of run-out below and 3
above (the lid's own shade, 5 mm and more under the brow, is never reached: asserted). No paint is invented, no
shape and no point moves; both sheets (the one that ships and the one without the lid's shade) get the same.
Three steps were looked at flat, 1.5, 2.5 and 3.5 mm: the middle one was taken ("just by a little").

**Checked.** The tool alone makes the recipe's sheet; the recipe makes the built file (sha256 4c981a87...); his far
body unchanged. In the game beside build 165's: both brows and eyes straight on, a quarter turned, the whole face.
NOT SURE OF: whether 2.5 mm is as much as he means. Left as painted, not asked: his right brow still begins about
1.3 mm further out over its eye than his left; a straight seam in the brows' paint where two of the generator's
charts meet (seen flat at three times its size, not at the game's distances).

## 6 · The eye as a shape, and one set of lashes (build 168; R162, R165)

Chad, 23 Dec 2026, of the exchange at the glass: "His eyes looks so bad from side view" (R162); of the first
picture of the new shape, its open eye approved ("only the 2nd row look good"): "Why as he blinks the lashes go
missing?" (R165). Everything in sections 4 and 5 was paint seen from in front. From the side there was nothing.

**What stood there, measured** (cuts level and upright through each pupil, on his own skin). His eye was a flat
plate: level within 1.5 mm from its inner corner to 8 mm outside the pupil, the pupil 5.4 (right) and 5.3 mm (left)
in front of the outer corner, the lower lid a millimetre in FRONT of the eye, the root of the nose 10.5 and 8.9 mm in
front of the pupil and the brow 10.9 and 9.2. His far body the same plate in 5 mm triangles (4.0 and 4.2 mm). Hers:
5.2 and 4.6 mm, nose 9.9, brow 7.1 and 6.9.

**What an eye is from the side.** Outer corner to the front of the cornea: 10 to 11 mm in men and women of his and
her age (van den Bosch and others, Br J Ophthalmol 1999, PMC1722965, figure 3, SD about 2.5; its drawing shows the
opening as a sideways V). From the bone: Hong Kong Chinese men 15.3 mm, SD 2.8 (hub.hku.hk/handle/10722/279901),
Shenyang 15.0, SD 1.9 (PMC4336939). The clear front is a cap of 7.8 mm radius (7.0 to 8.65) standing on a white of
about 12 mm: from the side it takes about 2.8 of the 10 mm, so white being two thirds of what is seen is right.
Lashes: the upper 7 to 8 mm and never over 10, the lower 5 to 6, curling up, less in Asian eyes (StatPearls
NBK537278). NOT FOUND in any source read: how thick a lid's edge is; the lids here are 1.7 mm over the ball above and
1.1 below by eye and by the pictures.

**As built** (tools/face/eyeform.py inside facerig.py, `EYE=1` in the recipe; eyefar.py lays the same surface on his
far body). His own skin's points move toward the lens and nowhere else, so the paint, the sheet's places and the
picture from in front stay. The skin is cut along the painted edges first (a lid's edge has points of its own, only
there). Inside the opening a ball's cap stands: the clear front, the white falling away to both corners. The lids are
that surface or the face's, whichever stands further out, run together over 1.2 mm, their front edges round; both
corners set back a millimetre; both lids evened by place. Hers less forward (2.4 mm against his 3.8), her upper lid
left lying under its fold, and the pouch under her lower lid brought back to a soft roll (it stood out as a ledge). Under
her eyes the light too is evened (BANDLOW: the hollow beside her nose stood as a dark panel in a side light); over them
and on her nose not a point of light is changed.
Now: his outer corner to the front of the eye 10.2 mm, hers 9.0.

**From in front nothing moved**: his open eye in paint, the old file against the new, 0.02 % of the picture's points
differ by more than 2 of 255 and none by more than 10; with light and lashes 0.32 % by more than 10.

**One set of lashes.** There were two: the open lid's hairs, let go in the first eighth of a blink, and a flat set
of painted lines drawn by the shader on the closing lid. Seen from the side the first vanished and the second was
paint on the skin. Now there is one. Each hair stands 7 to 8 mm out of the lid's front, forward and turning up; its
root rides the lid's real edge from the open line to the shut one, and it turns about its root on the way: forward at
half, 25 degrees down when shut, each its own by up to 8 (all alike they were a comb). A turn is no straight line, so
two shapes carry it: `blink`, and in the slot of `press` (a lip's shape, nothing of a lid's) what is to be added half
way, which c_cast.js lashHook lays by 4 b (1 - b). None stands more than 2 mm past the bridge of the nose half way:
the far eye's tips showed past his low bridge as brown wisps on the air.

**The lid comes down over the ball.** The blink shape used to bring the whole eye forward at once: half shut, the
open lid's edge stood over it as a notch. Each point now takes its own share of that shape, the lid's once the edge
has passed it and the eye's until then (c_cast.js LIDVERT); near the corners, where a lid lies close on the eye and
hardly travels, all of it together and late (early, it stood there in teeth, pale at both ends of a half shut lid).
**The shade he picked rides the edge** (R140 to R147): it is on the open lid's skin in the sheet, so a lid coming down
from under it was a pale strip. The sheet now carries the shade by its height over the edge, column by column; the
shader takes it off where it was and lays it over the edge where that now is, narrower and fainter as the eye shuts.
Hairs in front of the white came out grey (they are soft, and white shows through): there the same hair covers more
and is a step browner.

**Traps.** (1) A blink judged at open and shut only is not judged: every fault above lived between a tenth and nine
tenths. Eight steps, four angles (90, 70, 45, 0), read in order. (2) The numbers that say how far down the eye a place
lies run through the edge's own value just past each corner: whatever is drawn "at the edge" is drawn there too, as a
pale or a dark upright tick, unless it is kept off the corners by name. (3) A sheet's empty fill belongs to the
NEAREST thing painted. Spread from what a step had changed, it ran up to the next chart's edge and drew a brown crack
on the white of his eye. (4) Charts of the old files are read by the new shader's numbers: the three near faces (hers,
his, the clerk's) and c_cast.js go in together or not at all. (5) A sheet repeats: read within half
a point of its edge it is mixed with the row at its other end. The lids' numbers read so gave a place at the top of his
brow the lid's own, and a row of white dots stood across it whenever the eye was not open (53 and 38 bright points
counted in two pictures, 0 after). My own drawer clamps and never showed it: a drawing outside the game is no proof of
the game. (6) The films' light from behind falls whole on a card's edge: his lashes stood blue from the side. Hairs take
none of it.

**Proved.** The recipe run whole in a scratch copy makes the shipped bytes (all four files). The seam between the piece
of the face that moves and the body: every point on it (344 of his, 213 of hers, 192 of the clerk's) has its twin in the
same stored place and moves in no shape. In the game, on a phone's frame, from 80 degrees: his eye and hers open, half
shut and shut.
