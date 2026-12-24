#!/bin/sh
# borders.sh · HER HAIR'S HEM, HER TWO EARS, HER OPEN COLLAR AND HIS LEFT EAR PAINTED AS WHAT THEY ARE (24 Dec 2026, read in the whole nights' pictures: "her collar's stripes through her hair from behind", "a broken dark line on her ear's rim"). What was wrong and what is done: the
# head of tools/face/borderpaint.py. THE VERY LAST STEP of these three files, after faces.sh, heads.sh and tailor.sh: any of them made anew brings the old paint back. It changes the sheet's own bytes and nothing else, whatever else has been done to the file, and run twice it changes nothing.
#   sh masters/v33.0/people/borders.sh <folder for the three made>      then each over its own in assets/ (cp beside, mv over), and sh tools/face/facecheck on the two heads (p55cherylh, p55zavh: 41 of 41, 24 Dec 2026)
# Made on 24 Dec 2026 from the files of build 199, her two after the hem's rule of tailor.sh: p55cherylh.glb sha1 f1a9c4a3be0a -> 9d5dce75419a, p55cheryl.glb b8e21d734068 -> 98e9a23b1202, p55zavh.glb 0cfaa65b0815 -> 1c2ca550fa49.
#   texels painted as the wrong thing, her near body: 10,648 of the hair's hem as shirt, 5,258 of hair as ear, 1,788 of ears as hair, 1,732 of shirt as hair; 23 white scraps in her hair. His: 700 of hair as ear, 768 of ear as hair.
#   her open collar (Body.throat): 9,832 texels of her chest and neck painted as a second layer of striped cloth with torn corners, 358 of the collar's inner side painted as skin; far body 8,319 and 468.
#   seen in the game, seven films, two pictures a second, before and after, a phone: every close shot of her changes, for the ear or for a pale streak in her front tips; nothing outside those places does (the sheet elsewhere 45.9 to 52.2 dB from itself)
set -e
cd "$(dirname "$0")/../../.."; O=$1; mkdir -p "$O"
for w in p55cherylh p55cheryl p55zavh; do echo "== $w"; ${MP:-/home/user/mpenv/bin/python} tools/face/borderpaint.py $w assets/$w.glb "$O/$w.glb"; done
