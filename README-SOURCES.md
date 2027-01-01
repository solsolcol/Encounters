# The 3D sources generated for Master Z's Encounters

Originals, remeshes and rigs made for the game by Meshy, Hunyuan3D, Tripo and the rigging, at their own paths
in the game's repository (masters/<version>/src, which the game's branch ignores): 174 of 176
chunks, 3600 files. Made by tools/srcbackup.py on the game's branch. Only what was generated for
the game is here: none of Chad's own models, no bought model, no photograph.

## Restoring

Fetch this branch BY NAME and unpack it with git archive. Never check it out or restore it into the
game's working copy: both would stage or delete the game's own files under masters/.

    git fetch origin claude/model-sources
    git archive FETCH_HEAD masters | tar -x

Join each cut file below (cat <name>.part1 <name>.part2 ... > <name>, then delete the parts), then check every
file against the manifest (sha256sum's format, one line a whole file):

    git show FETCH_HEAD:MANIFEST.txt > MANIFEST.txt && sha256sum -c MANIFEST.txt

## Cut to fit GitHub's 100 MB limit

- masters/v26.0/src/original-envisanhouse.glb (2 pieces)
- masters/v26.0/src/original-fan.glb (2 pieces)
- masters/v26.0/src/original-hcanopy.glb (2 pieces)
- masters/v26.0/src/original-hcanopy2.glb (2 pieces)
- masters/v26.0/src/original-hgreymats.glb (2 pieces)
- masters/v26.0/src/original-hnagabronze.glb (2 pieces)
- masters/v26.0/src/original-hnagagold.glb (2 pieces)
- masters/v26.0/src/original-hnagagroup.glb (2 pieces)
- masters/v26.0/src/original-hpillow2.glb (2 pieces)
- masters/v26.0/src/original-hwheel.glb (2 pieces)
- masters/v26.0/src/original-nagafount.glb (2 pieces)
- masters/v26.0/src/remeshed-hcanopy2-60000.glb (2 pieces)
- masters/v26.0/src/remeshed-hwhitebuddha-60000.glb (2 pieces)
- masters/v28.0/src/original-planter2.glb (2 pieces)
- masters/v29.0/src/props/original-rattanchair.glb (2 pieces)
- masters/v29.0/src/props/remeshed-gracesofa-30000.glb (2 pieces)
- masters/v29.0/src/props/remeshed-hischair-12000.glb (2 pieces)
- masters/v29.0/src/props/remeshed-hissofa-30000.glb (2 pieces)
- masters/v29.0/src/props/remeshed-keepsake-12000.glb (2 pieces)
- masters/v29.0/src/props/remeshed-rattanchair-30000.glb (2 pieces)
- masters/v29.1/src/props/remeshed-phrangan-50000.glb (2 pieces)
- masters/v30.0/src/people/hair-darren2-40000.glb (2 pieces)
- masters/v30.0/src/people/hair-rigged-darren2.glb (2 pieces)
- masters/v30.0/src/people/hair-test-near.glb (2 pieces)
- masters/v30.0/src/people/hair2-test-near.glb (2 pieces)
- masters/v30.0/src/people/hair3-0.075.glb (2 pieces)
- masters/v30.0/src/people/hair3-0.09.glb (2 pieces)
- masters/v30.0/src/people/hair4-0.035.glb (2 pieces)
- masters/v30.0/src/people/hair4-0.05.glb (2 pieces)
- masters/v30.0/src/people/hair5.glb (2 pieces)
- masters/v30.0/src/people/hair6.glb (2 pieces)
- masters/v30.0/src/people/hair7.glb (2 pieces)
- masters/v30.0/src/props/remeshed-amulet-20000.glb (2 pieces)
- masters/v31.0/src/props/remeshed-bag-20000.glb (2 pieces)
- masters/v31.0/src/props/remeshed-plant-40000.glb (2 pieces)
- masters/v31.0/src/props/remeshed-spirit-100000.glb (2 pieces)
- masters/v32.0/src/people/preremesh-angsana.glb (2 pieces)
- masters/v32.0/src/people/preremesh-bush.glb (2 pieces)
- masters/v32.0/src/people/preremesh-raintree.glb (2 pieces)
- masters/v32.0/src/people/preremesh-tree.glb (2 pieces)
- masters/v32.0/src/people/remeshed-angsana-20000.glb (2 pieces)
- masters/v32.0/src/people/remeshed-angsana-60000.glb (2 pieces)
- masters/v32.0/src/people/remeshed-pocong-24000.glb (2 pieces)
- masters/v32.0/src/people/remeshed-raintree-20000.glb (2 pieces)
- masters/v32.0/src/people/remeshed-raintree-60000.glb (2 pieces)
- masters/v32.0/src/people/remeshed-tree-120000.glb (2 pieces)
- masters/v33.0/src/people/remeshed-f55cables-16000.glb (2 pieces)
- masters/v33.0/src/people/remeshed-f55fruit-16000.glb (2 pieces)
- masters/v33.0/src/people/remeshed-f55grill-16000.glb (2 pieces)
- masters/v33.0/src/people/remeshed-f55rubbish-8000.glb (2 pieces)
- masters/v33.0/src/people/remeshed-f55stand-14000.glb (2 pieces)
- masters/v33.0/src/people/remeshed-f55tuktuk-20000.glb (2 pieces)
- masters/v35.0/src/people/remeshed-e1mum-40000.glb (2 pieces)
