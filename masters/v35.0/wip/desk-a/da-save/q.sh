# q.sh <dist> <name> <desk 0|1> : that build's films put on the machine's queue, a job a piece
D=$1; n=$2; k=$3; X=""; [ $k = 1 ] && X="export DESK=1;"
j() { printf '#!/bin/bash\ncd /root/da; %s for i in $(seq 1 90); do [ -f %s/index.html ] && break; sleep 1; done\n%s\n' "$X" "$D" "$2" > /root/jobs/.03-da-$n-$1.sh; mv /root/jobs/.03-da-$n-$1.sh /root/jobs/03-da-$n-$1.sh; }
F="bash film.sh $D /root/da/h1/$n"; j 1 "$F open=7-80"; j 2 "$F knock=12-27 knockB=0-13 mirror=0-34 mirrorB=4-9"; j 3 "$F endC=0-158"; j 4 "$F endB=0-182"; [ $k = 0 ] && j 5 "$F endA=30-33; bash film.sh $D /root/da/h1/${n}m endA=144-160"
