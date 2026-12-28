#!/bin/bash
# make.sh : the twenty files made on this machine from the tip's own, into /root/body/files (arms first, then the cloth), several side by side
cd /root/body/enc; . /root/env.sh; export PY=/root/mp/bin/python; mkdir -p tools masters/v32.0/people /root/body/near /root/body/files /root/body/io
for f in carriage.mjs cloth.py clothio.mjs; do cp --remove-destination /root/body/x/$f tools/$f; done; for f in arms.sh cloth.sh; do cp --remove-destination /root/body/x/$f masters/v32.0/people/$f; done
export O=/root/body/near; grep "^node" masters/v32.0/people/arms.sh > /root/body/x/lines.sh; i=0; while read -r l; do i=$((i+1)); (sh -c "$l" > /root/body/io/arm$i.log 2>&1) & done < /root/body/x/lines.sh; wait; grep -h "NOTHING\|rror" /root/body/io/arm*.log
for k in p53lilyh p53desmondh p53pimh p54ryanh p54jasonh p54bennyh p54roseh p54meilingh; do ($PY tools/cloth.py assets/$k.glb /root/body/files/$k.glb --pre /root/body/io/$k > /root/body/io/$k.txt 2>&1) & done
for q in p53lily:p53lilyh p53desmond:p53desmondh p53pim:p53pimh p54lily:p53lilyh p54desmond:p53desmondh p54ryan:p54ryanh p54jason:p54jasonh p54benny:p54bennyh p54rose:p54roseh p54meiling:p54meilingh; do k=${q%%:*}; ($PY tools/cloth.py /root/body/near/$k.glb /root/body/files/$k.glb --like assets/${q##*:}.glb --pre /root/body/io/$k > /root/body/io/$k.txt 2>&1) & done; wait
cp /root/body/near/p54ravi.glb /root/body/near/p54mala.glb /root/body/files/; sha1sum /root/body/files/*.glb | awk '{print substr($1,1,12), $2}' > /root/body/files/sums.txt; echo MADE $(ls /root/body/files/*.glb | wc -l) files; date
