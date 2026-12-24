#!/bin/sh
# skins.sh · THE SKIN'S OWN LINES FOR THE FINALE'S THREE FACES (R180, 24 Dec 2026): each one's sheet, and the numbers that go into c_zface.js SKIN55, from the head's landmarks alone (masters/v34.0/faces/surface/skinsheet.py says what is drawn).
#   sh masters/v33.0/people/skins.sh <out folder> <the clerk's landmarks>      (the landmarks: his own lie with the shapes' working files, FACERIG_DATA/eyes/clerk-lm.npy)
# depth: how deeply the skin folds (she is about 30 and smooth, he a little deeper, the clerk about 40). Master Zavier's lines between the brows are half as deep and short, well clear of both brows (R179: "I didnt ask for zavier's brows to be connected").
set -e; cd "$(dirname "$0")/../../.."; O=$1; C=$2; MP=${MP:-/home/user/mpenv/bin/python}; T=masters/v34.0/faces/surface/skinsheet.py; F=masters/v33.0/src/people; mkdir -p "$O"
$MP $T $F/face-cheryl/lm3d.npy 0.81 "$O/p55cherylsk.webp" depth=1.0 seed=3 > "$O/cheryl.json"
$MP $T $F/face-zavier/lm3d-tall.npy 0.87 "$O/p55zavsk.webp" depth=0.95 glab=0.5 glen=0.62 seed=5 > "$O/zavier.json"
$MP $T "$C" 0.86 "$O/p55clerksk.webp" depth=1.25 seed=8 > "$O/clerk.json"
