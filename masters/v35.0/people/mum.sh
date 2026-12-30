#!/bin/bash
# mum.sh · THE NEW MOTHER (key e1mum; 30 Dec 2026, Chad's R356: "The mother model needs to be replaced with a better one, i have never been satisfied with this mother model"), from her picture to the game's files, as it was done. The picture, its words and what was measured on it: PROMPTS.txt, "THE MOTHER"; her pictures and Meshy's files: ../src/people (the sources branch)
# Meshy: image-to-3D from refs/mum-a2w.png at its best, no pose setting; its remesh (300,000 and 40,000); its rig, no finger bones; its takes Idle_3, Talk_Calm, Stand_L, Stand_R (library), Walk_Own (a recorded walk laid on her: tools/manwalk.mjs); about 50 credits in all. Its model closed the back of her head as one smooth black cap: her hair is combed and tied here
set -e; cd "$(git rev-parse --show-toplevel)"; P=masters/v35.0/src/people; M=${1:-/home/user/mum}; PY=${PY:-/home/user/mpenv/bin/python}; D=${ENC_DEPS:-/home/user/deps}; T=tools/face; mkdir -p "$M/w"
# 1 the near body's rig on the lighter one; the takes on the lighter one (steps w/1 to w/5: tools/face/takesfrom.mjs, tools/manwalk.mjs)
node tools/riglod.mjs $P/rigged-e1mum.glb $P/remeshed-e1mum-40000.glb $P/body-e1mum-40000.glb
# 2 the cap of hair combed into strands, brown black with a little grey, her ears' backs given their skin; a small bun at the nape
$PY $T/hairpaint.py $P/rigged-e1mum.glb $M/hn.glb; $PY $T/bun.py $M/hn.glb $M/hnb.glb; $PY $T/hairpaint.py $M/w/5.glb $M/hf.glb; $PY $T/bun.py $M/hf.glb $M/hfb.glb
# 3 both bodies' paint laid out again for a phone (prepmonk REPAINT)
prep() { env NOTHIN=1 TEX=$3 NOMAP=1 CHARTFIX=1 FINS=1 WSMOOTH=0 XSCALE=1000 REPAINT=1 MENDOUT=12 FACE=3 HEADK=$4 HANDK=1.5 PAD=3 node --preserve-symlinks --preserve-symlinks-main $D/prepmonk.mjs $1 $2 1; }
prep $M/hfb.glb $M/pf.glb 2048 2; prep $M/hnb.glb $M/pn.glb 2048 1
# 4 her face by the house recipe (42 of 42), her two eyes made the same width (at the smaller sheet they read 1.81 mm apart; 1.8 is the limit)
TALLWIDES=0.55,1.45 sh $T/newface.sh e1mum $M/pn.glb --woman --work $M/face4 --far $M/pf.glb
# 5 the same paint on the near body, and the moving face laid back on it (the shop owner's way: the body as it is, the face by itself)
(cd $D && node --preserve-symlinks --preserve-symlinks-main $D/glbset.mjs $M/pn.glb $M/pn2.glb $M/face4/tex6.png -)
mkdir -p $M/head1; ln -sfn $M/face4 $M/head1/one; FACERIG_ICT=$PWD/masters/v34.0/faces/rig/ict FACEALONE=Material_0 LIGHT=$M/face4/e1mum.glb bash $T/headone.sh e1mum $M/pn2.glb woman 0.8 $M/head1
# 6 the game's
cp $M/face4/e1mum.glb assets/e1mum.glb; cp $M/pn2.glb assets/e1mumn.glb; cp $M/head1/e1mumhf.glb assets/e1mumhf.glb; cp $M/head1/e1mum-lm.npy masters/v34.0/faces/rig/eyes/
# her lines: masters/v34.0/faces/chapters/ch2.json, ch5.json, notes/ch2.txt, ch5.txt; made with: $PY masters/v34.0/faces/newlines.py ch2 (and ch5)
