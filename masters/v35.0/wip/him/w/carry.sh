#!/bin/bash
# carry.sh · my own changed files (not the big ones the card has), and my questions, to /root/him on the card, through the farm
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/him/t2; git diff --name-only | grep -v "faces/data\|^assets/faces\|^src/chapters" > ../w/own.txt; rm -rf ../w/ask/*; cp ../w/q*.js ../w/proof.mjs ../w/ask/; tar czf ../w/own.tgz -T ../w/own.txt -C ../w ask; base64 -w 200 ../w/own.tgz > ../w/himown.txt; ls -la ../w/himown.txt | awk '{print $5}'
cd /home/user/Encounters; timeout 100 python3 -I tools/farm/farm.py ask "himown" "mkdir -p /root/him/in; base64 -d farm-with/himown.txt > /root/him/in/own.tgz; ls -la /root/him/in/own.tgz" --with $S/ag/him/w/himown.txt --light --by HIM --on card1 --twice 2>&1 | tail -n 3 | cut -c1-200
