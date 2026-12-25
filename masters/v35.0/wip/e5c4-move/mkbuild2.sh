#!/bin/bash
# mkbuild2.sh <chapter file>: mkbuild.sh, the four bodies as they are in the game, and Lily and Rose stood up (glb2/)
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move; bash $D/mkbuild.sh $1; for k in mala meiling benny desmond; do F=$(ls $D/build/assets/p54$k.*.glb); cmp -s /home/user/Encounters/assets/p54$k.glb $F || { cp /home/user/Encounters/assets/p54$k.glb $F.new && mv -f $F.new $F; }; done; for k in lily rose; do F=$(ls $D/build/assets/p54$k.*.glb); cp $D/glb2/p54$k.glb $F.new && mv -f $F.new $F; done; echo "and the two"
