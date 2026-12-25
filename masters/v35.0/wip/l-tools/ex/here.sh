# here.sh <chapter ...> : the lists laid on this machine, one chapter after the other, from the live build's snapshot
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/ex; cd $D/tree; for k in "$@"; do ENC_DIST=/home/user/e55-s241a FARM_OUT=$D/home PAGES=2 nice -n 5 bash $D/lists.sh $k >> $D/here.log 2>&1; done
