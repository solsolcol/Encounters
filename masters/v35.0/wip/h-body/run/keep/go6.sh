#!/bin/bash
# go5.sh : the twenty moments of both versions, shuffled pairs for a blind judge (key beside them, never inside), and my own sheets
cd /root/h-body; M="open:58.9 open:66 open:77.3 knock:1.4 knock:4.5 knock:24.6 knock:28.3 mirror:0.6 mirrorB:1.6 endA:124.6 endA:159.6 endA:163 endA:182.9 endB:13.6 endB:40.6 endB:95.4 endB:128.4 endB:154 endC:110.7 endD:152.6"
F=""; P=""; for m in $M; do f=${m%%:*}; t=${m##*:}; F="$F $f=$(python3 -c "t=$t;print('%.2f-%.2f'%(max(0,t-1.5),t+3.1))")"; P="$P $f:$t:0.45:7"; done
rm -rf v/all6 pairs6 s6; bash film.sh all6 $F & wait
/root/mp/bin/python -I /root/enc/tools/gpu/pairs.py /root/h-body/pairs6 9052 /root/h-body/v/w202 /root/h-body/v/all6 $P 2>&1 | tail -3
mkdir -p s6; n=0; for m in $M; do n=$((n+1)); /root/mp/bin/python sheet.py s6/$(printf %02d $n)-${m/:/-}.jpg ${m%%:*} ${m##*:} 0.45 7 w202 all6; done 2>&1 | tail -2
E=$(ls s6 | wc -l); [ $E -ge 20 ] && tar cf p6.tar s6 && curl -sS -o /dev/null -w "sheets %{http_code}\n" -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" --data-binary @p6.tar "$(cat u2)"; tar cf p6b.tar pairs6 pairs6.key.json && curl -sS -o /dev/null -w "pairs %{http_code}\n" -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" --data-binary @p6b.tar "$(cat u3)"; rm -f u2 u3 p6.tar p6b.tar
