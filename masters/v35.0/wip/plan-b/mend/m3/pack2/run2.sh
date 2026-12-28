#!/bin/bash
# run2.sh · the third machine's second work: the pictures that changed, the net, the motion check before and after, a frame's cost, the tree chapter's two landing orders on one clock
cd /root/plan-b; . /root/env.sh; mkdir -p log2 st; cp with2/*.diff with2/*.json with2/ord2.sh enc/farm-with/
rm -rf enc/tools/filmcheck; cp -r /root/enc/tools/filmcheck enc/tools/filmcheck        # (its own files: what the check writes must never go into a copy all share)
# a build with all seven mended
rm -rf dist2; cp -al /root/dist dist2; for q in e4c4.final e5c3.final e5c2.face e5c1.final e4c5.final e4c3.final e4c1.final; do k=${q%%.*}; f=$(ls dist2/assets/$k.*.js); /root/mp/bin/python -I lay.py /root/dist/assets/$k.*.js with2/$q.diff $q.js && node --check $q.js && rm -f $f && cp $q.js $f && echo "$q $(sha1sum $f | cut -c1-12)"; done > log2/laid.txt 2>&1
(cd enc; ENC_DIST=/root/plan-b/dist2 timeout 1500 node tools/net/net.mjs check e4c4 e5c3 e5c2 e5c1 e4c5 e4c3 e4c1 --build /root/plan-b/dist2 --moments --jobs 5 --words 200 > ../log2/net.txt 2>&1; echo "EXIT $?" >> ../log2/net.txt) &
sed -i 's#^k=.*#k=$1; T=$2; j=$3; x=$4; export BLIND=1 OUTW=0; [ "$x" = desk ] \&\& export DESK=1; O=/root/plan-b/cost; mkdir -p "$O"#; s#^cat $ENC_DIST.*#cp /root/plan-b/$k.$T.js /tmp/$k.$T.js#' enc/farm-with/cost.sh
cat > list2 <<'E'
bash farm-with/pic.sh e4c4 head p-e4c4.json phone
bash farm-with/pic.sh e4c4 final p-e4c4.json phone
bash farm-with/pic.sh e4c4 head p-e4c4.json desk
bash farm-with/pic.sh e4c4 final p-e4c4.json desk
bash farm-with/pic.sh e4c5 final p-e4c5.json phone
bash farm-with/pic.sh e4c5 final p-e4c5.json desk
bash farm-with/cost.sh e4c4 final c-e4c4.json phone > ../log2/cost-e4c4.txt 2>&1
bash farm-with/cost.sh e4c5 final c-e4c5.json phone > ../log2/cost-e4c5.txt 2>&1
bash farm-with/cost.sh e5c3 final c-e5c3.json phone > ../log2/cost-e5c3.txt 2>&1
FARM_OUT=/root/plan-b/ord bash farm-with/ord2.sh e5c4 j-e5c4b.json phone 1 > ../log2/ord1.txt 2>&1
FARM_OUT=/root/plan-b/ord bash farm-with/ord2.sh e5c4 j-e5c4b.json phone 2 > ../log2/ord2.txt 2>&1
E
(cd enc; tr '\n' '\0' < ../list2 | xargs -0 -P 6 -I{} bash -c '{}'); echo DONE > log2/pics.done
for k in e5c3 e5c2 e5c1; do for s in phone desk; do for b in was now; do [ $b = was ] && D=/root/dist || D=/root/plan-b/dist2; F=""; [ $s = phone ] && F=phone; (cd enc; CH=$k FRAME=$F ENC_DIST=$D QUICK=1 PAGES=6 timeout 600 node tools/filmcheck/filmcheck.mjs > ../log2/check-$k-$s-$b.txt 2>&1; echo "EXIT $?" >> ../log2/check-$k-$s-$b.txt); done; done; done
wait; echo ALL_DONE > log2/run2.done
