cd /root/heads; . /root/env.sh; for s in go12.sh wtp.sh; do for p in $(ps -eo pid,args | awk -v s=$s '$2=="bash" && $3==s {print $1}'); do kill $p; done; done; for p in $(ps -eo pid,args | awk '$2=="timeout" && /waitprof/ {print $1}'); do kill $p; done
bash mk9.sh "https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/<id>.tar" e0421e1f461983c1ed52a74f90d4b5fc0d3be134
cp in/deaf.mjs q/tools/gpu/deaf.mjs; bash wtp.sh 2
bash chk24.sh c28 & 
(cd q; node runtests.mjs fixture > ../fix13.txt 2>&1; echo "fixture exit $?" >> ../fix13.txt) &
bash s4p.sh 275 & (cd q; for s in phone desk; do D=; [ $s = desk ] && D=1; ENC_DIST=/root/heads/q/dist DESK=$D OUT=/root/heads/s4-$s timeout 1500 node tools/gpu/hsame.mjs e5c4 $(cat ../in/moments13.txt) > ../s4-$s.txt 2>&1; done; echo OK > ../s4q.done) &
bash deaf.sh &
wait; for s in phone desk; do /root/mp/bin/python q/tools/gpu/hsame.py /root/heads/s4p-$s /root/heads/s4-$s > s4c-$s.txt 2>&1; done; echo OK > go13.done
