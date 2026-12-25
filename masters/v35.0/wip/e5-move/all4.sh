#!/bin/bash
# all4.sh : from the project as it is: my four chapters laid, their rows, their pages, their known lists (kl/<key>.b64 where they are home), and the four diffs cut
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; bash $W/home3.sh | tail -1
$W/lay3.sh e4c5 m1.py m2.py m3.py m4.py m5.py | tail -1; $W/lay3.sh e4c3 n1.py | tail -1; $W/lay3.sh e4c2 p1.py p2.py | tail -1; $W/lay3.sh e4c1 r1.py r2.py | tail -1
cd $W/t3; for k in e4c5:rows5 e4c3:rows3 e4c2:rows2 e4c1:rows1; do [ -f $W/r/${k#*:}.py ] && python3 -I $W/r/${k#*:}.py tools/net/allow/${k%:*}-2.json; python3 -I $W/r/doc45.py ${k%:*}; [ -f $W/kl/${k%:*}.b64 ] && base64 -d $W/kl/${k%:*}.b64 | xz -d | tar xf - -C tools/filmcheck; done
$W/cut3.sh
