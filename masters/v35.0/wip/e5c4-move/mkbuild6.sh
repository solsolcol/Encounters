#!/bin/bash
# mkbuild6.sh <chapter file>: mkbuild.sh, then the six bodies stood up (glb/) laid in it
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move; bash $D/mkbuild.sh $1; for k in lily rose mala meiling benny desmond; do F=$(ls $D/build/assets/p54$k.*.glb); cp $D/glb/p54$k.glb $F.new && mv -f $F.new $F; done; echo "and the six"
