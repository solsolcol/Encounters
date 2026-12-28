#!/bin/bash
# fin2.sh : the cloth of all eighteen once more with the last touch, three side by side, into ag/body/fin2 (near ones from arms3; the two who have knees alone copied)
cd /tmp/claude-0/s/917798009212/scratchpad/ag/body/tree2; mkdir -p ../fin2
one() { k=${1%%:*}; f=${1##*:}; s=../tree/assets/$k.glb; l=; [ "$f" != "$k" ] && { s=../arms3/$k.glb; l="--like ../tree/assets/$f.glb"; }; /home/user/mpenv/bin/python tools/cloth.py $s ../fin2/$k.glb $l --pre ../w/io/f2$k > ../fin2/$k.txt 2>&1 || echo "$k FAILED"; }
export -f one
printf '%s\n' p53lilyh p53desmondh p53pimh p54ryanh p54jasonh p54bennyh p54roseh p54meilingh p53lily:p53lilyh p53desmond:p53desmondh p53pim:p53pimh p54lily:p53lilyh p54desmond:p53desmondh p54ryan:p54ryanh p54jason:p54jasonh p54benny:p54bennyh p54rose:p54roseh p54meiling:p54meilingh | xargs -P 4 -I{} bash -c 'one {}'
cp ../arms3/p54ravi.glb ../arms3/p54mala.glb ../fin2/; grep -h "NOT A\|rror\|too little" ../fin2/*.txt; echo FIN2 DONE; date
