# get.sh <n> : my n-th address's file, unpacked here (each address takes one upload)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/nine; cd $S; for i in 1 2 3 4 5 6 7 8; do curl -sSf "$(sed -n ${1}p $S/links.txt)" -o t$1.tar 2>/dev/null && break; sleep 3; done; tar xf t$1.tar && tar tf t$1.tar | head -40; rm -f t$1.tar
