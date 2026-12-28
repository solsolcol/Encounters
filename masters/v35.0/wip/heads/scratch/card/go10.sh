cd /root/heads; . /root/env.sh; while ! grep -q WT_DONE wtp.txt; do sleep 2; done; cp wtp.txt wtp-1640.txt
bash mk9.sh "https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/<id>.tar" 630100e20ed426282cdb161caf0dd08bf0d24fe3
bash chk24.sh c24 & bash chk5.sh d24 &
(cd q; for c in e5c3 e5c2 e5c1 e4c5; do node tools/net/net.mjs check $c --build /root/heads/q/dist > ../net-$c.txt 2>&1; echo "net $c: exit $?" >> ../net-older.txt; done) &
(cd q; for s in phone desk; do D=; [ $s = desk ] && D=1; BASE=/root/heads/p/dist ENC_DIST=/root/heads/q/dist DESK=$D OUT=/root/heads/s4-$s timeout 1500 node tools/gpu/hsame.mjs e5c4 opening=5,22.5,30,43 fence=10.6,22 D=20.5,57.2 B=12.2,66 > ../s4-$s.txt 2>&1; echo "RUN_DONE $?" >> ../s4-$s.txt; done) &
wait; echo OK > go10.done
