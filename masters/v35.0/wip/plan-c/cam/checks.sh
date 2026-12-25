#!/bin/bash
# checks.sh · the net with its rows and the guard, for the ten with the camera laid, on this machine and politely
C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam; F=$C/../final; T=$C/tree; rm -rf $C/tree; mkdir -p $T/docs $T/tools/net
until grep -q DONE $C/mc/all2.txt 2>/dev/null; do sleep 5; done
cd $T; for f in /home/user/Encounters/*; do b=$(basename $f); case $b in docs|dist|tools|src|masters) ;; *) ln -s $f $b;; esac; done; ln -s $C/p/src src; ln -s $C/p/masters masters; for f in /home/user/Encounters/docs/*; do ln -s $f docs/; done
cp -r /home/user/Encounters/tools/net/. tools/net/; for f in /home/user/Encounters/tools/*; do b=$(basename $f); [ $b = net ] || ln -s $f tools/$b; done; rm tools/inventory.mjs; cp /home/user/Encounters/tools/inventory.mjs tools/; cp $C/p/tools/net/allow/*-cam.json tools/net/allow/
for k in ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5; do case $k in ch*) r=src/chapters/$k.js;; *) r=src/chapters/e2/$k.js;; esac; f=$(ls $F/site/assets/$k.*.js); cp $C/p/$r $f.n && mv $f.n $f; done
: > $C/checks.txt; for k in ch3 ch2 ch4 ch5 ch1 e2c2 e2c3 e2c4 e2c5 e2c1; do nice -n 10 timeout 900 node tools/net/net.mjs check $k --all --jobs 2 --build $F/site > $C/mc/net-$k.txt 2>&1; echo "NET $k exit $? · $(grep "^$k: " $C/mc/net-$k.txt | tail -1 | cut -c1-140)" >> $C/checks.txt; done
echo NETS_DONE >> $C/checks.txt; nice -n 10 timeout 1500 node tools/inventory.mjs ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 --run --dist $F/site > $C/mc/guard.txt 2>&1; echo "GUARD exit $?" >> $C/checks.txt; grep "^STOP\|GONE\|^THE" $C/mc/guard.txt | cut -c1-200 >> $C/checks.txt; echo DONE >> $C/checks.txt
