# brd.sh : DIR's boards (three pictures a shot, both screens) of the build d
cd /root/heads; for i in $(seq 1 100); do grep -q D2_DONE dfix.log && break; sleep 2; done; . /root/env.sh; cd d; rm -rf ../p/b-*
one() { n=$(echo $1 | tr -d ,); mkdir -p ../p/b-$n; ENC_DIST=/root/heads/d/dist FARM_OUT=/root/heads/p/b-$n bash tools/films/board.sh e5c4 $1 > ../p/b-$n.txt 2>&1; echo "BOARD $n $?" >> ../p/b-$n.txt; }
(one opening) & (one fence; one turn; one A) & (one B; one C; one D) & wait; echo BRD_DONE
