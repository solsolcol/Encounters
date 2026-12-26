#!/bin/sh
# v33.0 · THE NIGHT CLERK (the plan's 7; the tracker's CP3.4): a body the game already has, its clothes painted the hotel's
# uniform, and a face made to the standard. e4devg, the young man the player has met twice as a face in a crowd (the Wai
# Kru, episode 4 chapter 3; the coffee shop's drinks stall, episode 5 chapter 2, 12 m and more from any lens), in his
# NEAR body (25,059 triangles: the desk's shot is 1.75 m from him): his white polo dark navy with a muted gold collar and cuffs, his white trousers charcoal, each fold, crease
# and shadow the generator painted kept (tools/recloth.py takes each new colour at the old texel's own brightness).
#   sh masters/v33.0/people/clerk.sh        the whole of him, about six minutes: masters/v33.0/src/people/clerk/face/p55clerkh.glb (git-ignored), to lay on assets/p55clerk.glb
# (23 Dec 2026, R166) NOTHING OF HIM IS EXCUSED ANY MORE. He was a body made for a crowd: a sheet of 1,024, eyes nine texels tall, never made as shapes, "small and flat" (R136, R162), refused by
# eight limits of the face check and left on its excuse list. Now: 1. HIS PAINT AT 2,048 from his generator's own sheet of 8,192 (tools/sheetfine.py: the game's body, its layout and its takes
# untouched, only the picture made again; his face 2,300 texels a metre, as fine as the other two's); 2. the uniform laid on it by the rule below, its lengths in texels doubled with the sheet, and
# the old white left in ten creases under the collar and at the neck given the cloth's colour (`fleck`: a pale fleck 5 mm across stood under his collar); 3. HIS FACE by the one recipe, no number
# set by hand (tools/face/newface.sh, docs/FACE-STANDARD.md), and its check. The body it starts from is on the sources branch and is fetched alone, by its own blob, if this machine has it not.
# 4. HIS FINISHED SHEET MAY THEN COME DOWN TO THE SIZE HE IS SEEN AT (tools/texfit.mjs c=1024): the eyes are drawn at 2,048 and averaged. Drawn at the desk's own scale, on a phone and on a sharp
# laptop, the two sheets' pictures lie 1.4 levels of 255 apart, 99 pixels in 100 within 7; his pictures take 7.8 MB of a phone's graphics memory instead of 23.8. Both files have passed the check.
# THE CLOTH'S PLACE ON THE SHEET is found by the triangles, not the colour (tools/uvmask.mjs): everything but the hands,
# split at the polo's hem by its share of his height (0.491: 0.845 m of 1.72; the hem rides the hips' bone, the trouser
# hems the feet's, so bones cannot split them) and above it to his chin (0.865: his eyes' whites and teeth are above it).
# Inside, only white texels change (saturation under 0.22 wholly, none past 0.28: the generator painted the polo's edge
# texels a pale skin tone, 0.16 to 0.20), strong orange (saturation over 0.7: the chin's saturated skin in shadow is 0.5),
# the white-orange seam texels by how orange each was, and slivers of other paint along the cloth's edge (thin=2 at 1,024, 4 at 2,048).
# Read full size (tools/probes/uvpass.mjs WHAT=body, the paint unlit, all seven views; the collar enlarged front and back):
# a few specks of one or two texels left at the collar's underside (mended at 2,048 by `fleck`).
set -e
cd "$(dirname "$0")/../../.."
D=masters/v33.0/src/people/clerk; mkdir -p $D; B=masters/v26.0/src/body-devg-24000.glb; SHA=fd846f90e2cf
if [ ! -f $B ]; then
  FULL=$(gh api "repos/solsolcol/encounters/git/trees/claude/model-sources:masters/v26.0/src" --jq '.tree[] | select(.path=="body-devg-24000.glb") | .sha')
  mkdir -p "$(dirname $B)"; gh api -H "Accept: application/vnd.github.raw" "repos/solsolcol/encounters/git/blobs/$FULL" > $B.part; mv $B.part $B
fi
case "$(git hash-object $B)" in $SHA*) ;; *) echo "$B is not the file the sources branch holds"; exit 1;; esac
node tools/glbplain.mjs assets/e4devg.glb $D/first-plain.glb
python3 -I tools/sheetfine.py $D/first-plain.glb $B 2048 $D/sheet.png
node tools/sheetio.mjs put assets/e4devg.glb $D/sheet.png $D/first.glb
node tools/uvmask.mjs $D/first.glb $D/mask.pgm GROW=6 '!Hand@0.491,0.865' '!Hand@-1,0.491'
python3 -I tools/recloth.py $D/sheet.png $D/mask.pgm $D/uniform.png \
  --group 1 blend=#1f2a44,#a8843c white=#1f2a44 orange=#a8843c thin=4 fleck=400 --group 2 white=#2a2a2e thin=4 fleck=400
node tools/sheetio.mjs put assets/e4devg.glb $D/uniform.png $D/body.glb
rm -f $D/first-plain.glb $D/first.glb $D/mask.pgm $D/sheet.webp $D/uniform.webp; rm -rf $D/face
sh tools/face/newface.sh p55clerk $D/body.glb --man --work $D/face --takes assets/p55clerk.glb
echo "look at $D/face/face.sheet.png full size. These are the first eleven movements only: laid over assets/p55clerk.glb as it is, this file takes his acting, his teeth and his tongue out. NEXT: node tools/texfit.mjs $D/face/p55clerkh.glb masters/v33.0/src/people/face-clerk/eleven.glb c=1024 (the size he is seen at), then FIT=1 sh masters/v34.0/faces/rig/heads.sh clerk"
# HOW HIS ARMS HANG (25 Dec 2026; the story: calm.sh, docs/research/V34.0-BODIES.md): the backs of both his hands looked at the guest, 57 and 56 degrees behind straight at the thigh; 14 and 21 now, the whole arm turned from the shoulder. Laid on the shipped file; his legs, behind his
# desk, are his own take's. His file carries his face: after any change to it, sh tools/face/facecheck assets/p55clerk.glb
node tools/carriage.mjs assets/p55clerk.glb assets/p55clerk.glb --cm 40 "Idle_3=palm=14,21;arms=6,3,7,5"
# HIS HANDS ON HIS DESK (25 Dec 2026, five judges of the lobby: "he talks with both arms hanging dead behind his desk"). No take the game owns stands with its hands at rest on a counter (read over all 112 bodies), and Meshy's list has none. So Desk_Stand: his own Idle_3, its rocking kept to a third (a man who leans on a counter), his collar bones let
# down as the game lets Idle_3's down (c_cast.js STAND_SH, by the take's name: without it he stood hunched), and the arms of Meshy's Sit_Rest (e5c1's Marcus: both hands flat and still) laid on his rig and solved by shoulder and elbow alone so that both hands lie on the desk's top all through, palms down; his wrists and fingers are Idle_3's own, not one bent, his
# forearms turned 33 degrees at the elbow at the most (R20: 35). IT IS MADE FOR THE PLACE HE STANDS AT (b_world.js STATION.lobby: 0.24 m behind DESK.x0, 8 cm up on his side's raised floor, turned 0.22; the desk's top 1.14 m, 1.017 over his soles in his file, for the game draws him 4.3 cm higher than it): move him, turn him or change the desk, and these
# lines are run again with the new numbers. It prints how far over the wood his hands lie: half a centimetre in it at the worst
node tools/retarget.mjs assets/p51marcus.glb assets/p55clerk.glb $D/rest.glb Sit_Rest same --align
node tools/handsrest.mjs assets/p55clerk.glb assets/p55clerk.glb "Desk_Stand=Idle_3;arms=Sit_Rest@2;hands=Idle_3@2;still=0.35;collar=1;top=1.017;edge=0.1947;slant=12.6;L=0.115,0.06,45,0;R=0.155,0.035,38,0" --armsfile $D/rest.glb --find
# (and the white between his ring finger and his little one, the generator's own bare paper, never seen before his hands lay on the desk)
node tools/handfleck.mjs assets/p55clerk.glb assets/p55clerk.glb
# his yellow collar's own edge (26 Dec 2026: ragged strips of yellow on the blue shirt, a brown fringe, red in the fold against his neck; a judge: "the collar's tips torn"): each dot of paint near the yellow takes the colour most of its own sheet has. Then his face's check again
${PY:-python3} tools/face/clothedge.py assets/p55clerk.glb assets/.tmp.p55clerk.glb; mv assets/.tmp.p55clerk.glb assets/p55clerk.glb
# (26 Dec 2026: his sleeves' yellow bands with one even line and the seam they are sewn on by, and the pale frill at the foot of his open collar)
${PY:-python3} tools/face/bandline.py assets/p55clerk.glb assets/.tmp.p55clerk.glb; mv assets/.tmp.p55clerk.glb assets/p55clerk.glb; sh tools/face/facecheck assets/p55clerk.glb
