#!/bin/bash
# stand.sh · AUNTIE LILY AND AUNTIE ROSE BROUGHT UPRIGHT OVER THEIR FEET (25 Dec 2026, v35.0; a judge of this chapter's pictures who was not told which game was which: "the old woman leans back from the ankles with her belly out, as nobody stands").
# MEASURED on both bodies, the mean of each take: the hips 5 to 7.5 cm before the ankles, the foot of the neck 3 to 4 cm behind the hips, the heels off the ground: the stand of the body the library's Idle_3 and Talk_with_Right_Hand_Open were made on, not of theirs.
# After: the hips 1 to 2.5 cm before the ankles, the neck over the hips, the head over both, both soles flat; every look, breath, gesture, forearm and hand of the take as it was. The finale's people were stood up by the same tool (masters/v33.0/people/calm.sh).
# Both bodies are ours (Meshy's: people/RECORD.md); nothing Chad delivered is touched. Seen from the side and from three quarters, beside the take as it came, before it went in.
# The other seven stay as they are: a man with a belly does carry himself back (Hands_Pockets on Uncle Benny, Desmond, Mei Ling: stood up, their heads were pushed forward), and what is wrong with Mala's stand is her knees, not her back.
# It starts from the two files as Meshy gave them, known by their sha1: on its own result it changes nothing but the arms' last digits, so it refuses.
#   bash masters/v32.0/people/stand.sh [<out folder>]      with a folder the new files go there and assets/ is left alone
set -e; O=${1:-assets}; T=$(mktemp -d); WAS_lily=024cfbc96700 WAS_rose=1a5bc0f1c9c4
for k in lily rose; do W=WAS_$k; [ "$(sha1sum assets/p54$k.glb | cut -c1-12)" = "${!W}" ] || { echo "stand.sh: assets/p54$k.glb is not the file as it came (${!W}): it has been stood up already, or is another"; exit 1; }; done
s() { node tools/carriage.mjs assets/$1.glb $T/$1.glb --cm 34.3 "$2" "$3"; node masters/v32.0/people/armskeep.mjs assets/$1.glb $T/$1.glb $O/$1.glb.new Idle_3,Talk_with_Right_Hand_Open; mv -f $O/$1.glb.new $O/$1.glb; }      # (34.3: the thigh's length in the game, cm)
s p54lily "Idle_3=sole;lean=1.8;trunk=1.5" "Talk_with_Right_Hand_Open=sole;lean=1.8;trunk=2"
s p54rose "Idle_3=sole;lean=1.8;trunk=1" "Talk_with_Right_Hand_Open=sole;lean=1.8;trunk=2"
rm -r "$T"
