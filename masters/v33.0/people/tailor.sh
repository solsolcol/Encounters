#!/bin/sh
# tailor.sh · HER SHIRT AND HER TROUSERS TIED TO THE RIGHT BONES (24 Dec 2026; two blind judges: "a jagged bite out of the side of her shirt", a band with a torn edge down her trouser leg). What was wrong and what is done: the head of tools/tailor.mjs.
# THE LAST STEP of both of her files, after everything people.sh names (the takes, calm.sh, walks.sh; faces.sh and heads.sh), and ONCE only: a file it has been through goes through it no second time.
#   sh masters/v33.0/people/tailor.sh <folder for the two made>
# Made on 24 Dec 2026 from the files of build 195: p55cherylh.glb sha1 65ef441faa59 -> 0fb7d54c8b51, p55cheryl.glb ed71f10dd6b4 -> 32dff694b73d.
#   measured on the near file, every take at a fifth of a second                          before        after
#   the hollow of the shirt's side as she sits in the taxi (Chair_Sit_Idle_M), worst       56 mm         29 mm, one smooth curve
#   the same in the doze; as she steps back; as she trembles at his door                   28; 13; 23    14; 8; 9
#   the shirt's edges drawn out by half and more: seated; stepping back; walking           2245; 691; 112  990; 146; 10
#   the trousers' the same: her walk; her hurry; stepping back                              1250; 1278; 2194  471; 489; 1246
#   points of her arms and sleeves inside the shirt (of 3,429): talking; at rest; trembling 24; 215; 28   33; 222; 26, none deeper than before
# THE HEM'S TWO FRONT CORNERS (24 Dec 2026, the blind judge on build 199: "her shirt's hem ends in hard spikes at its corner"): the tool's fourth rule, in the same one pass. The files of build 199 had been through the first three, so they went through the fourth alone:
#   ONLY=lap node tools/tailor.mjs assets/p55cherylh.glb <out>      (0fb7d54c8b51 -> f1a9c4a3be0a), and p55cheryl.glb the same way (71662c795969, the file of build 204 with her new take, -> b8e21d734068); then borders.sh. One pass over the files of build 195 gives the same shares (none over 0.012 apart).
#   the hem's front over the trousers, five sectors from her right hip to her left (median): seated in the taxi 0, 23, 27, 25, 24 mm before, 0, 3, 9, 7, 11 after; dozing 0, 28, 30, 28, 26, then 0, 11, 15, 14, 17; standing, walking, hurrying, stepping back, trembling the same to 3 mm. At LAP=0.32 the thigh comes through the hem: do not go higher.
# Cry_Seated (in the file, played by nobody): her forearms rested in the hollow the fault made; with the belly whole they stand 5 cm in it. Look before casting it.
set -e
cd "$(dirname "$0")/../../.."; O=$1
node tools/tailor.mjs assets/p55cherylh.glb $O/p55cherylh.glb
node tools/tailor.mjs assets/p55cheryl.glb $O/p55cheryl.glb
