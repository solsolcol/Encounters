#!/bin/bash
# carry7.sh: the package whole7.sh made, in pieces under two megabytes, through the farm to the first machine's /root/him/in
W=/tmp/claude-0/s/917798009212/scratchpad/ag/him/w; cd $W/lab; rm -f himall.a?; split -b 1900000 himall.txt himall.; L=$(ls $W/lab/himall.a? | tr '\n' ',' | sed 's/,$//'); cd /home/user/Encounters
timeout 240 python3 -I tools/farm/farm.py ask "himall" "mkdir -p /root/him/in; cat farm-with/himall.a? | base64 -d > /root/him/in/all.n; mv /root/him/in/all.n /root/him/in/all.txz; md5sum /root/him/in/all.txz" --with $L --light --by HIM --on card1 --twice 2>&1 | grep "ASKED\|not sent\|not \|Error" | cut -c1-160
