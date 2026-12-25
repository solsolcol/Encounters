#!/bin/bash
# pictures.sh <a build with the parcel> : what the judge must be shown, old (/root/dist) and new, a phone's and a desktop's: /root/h-body/s/{to,tn}{p,d} the taxi's stills, {wo,wn}{p,d} the walks as films
source /root/env.sh; cd /root/enc; X=$1; O=/root/h-body/s; T="8.5 12.5 14.5 20.3 24.0 27.5 33.5 36.2"; C=""; for t in $T; do C="$C open=$t-$(python3 -c "print(round($t+0.035,3))")"; done; W="open=71.6-73.0 open=80.3-81.6 endA=124.3-126.4 endD=129.1-131.2 endB=8.0-10.6 knockB=21.0-23.2"
for q in "o /root/dist" "n $X"; do set -- $q; for s in p d; do D=""; [ $s = d ] && D=1; (ENC_DIST=$2 DESK=$D node tools/gpu/rec.mjs $O/t$1$s $C > $O/t$1$s.log 2>&1; ENC_DIST=$2 DESK=$D node tools/gpu/rec.mjs $O/w$1$s $W > $O/w$1$s.log 2>&1) & done; done; wait
for f in $O/t[on][pd]/*.mp4; do ffmpeg -loglevel error -y -i $f -frames:v 1 -q:v 2 ${f%.mp4}.jpg; done
# a strip of seven moments, old over new, at the pictures' own pixels: sheet <out.jpg> <old.mp4> <new.mp4> <first picture> <every k-th> <crop w:h:x:y> ; open 71.6 on a phone shows both of them whole (hers 320:420:100:720, his 280:430:480:700)
sheet() { ffmpeg -loglevel error -y -i $2 -i $3 -filter_complex "[0:v]select='gte(n\\,$4)*not(mod(n-$4\\,$5))',setpts=N/30/TB,crop=$6,tile=7x1[a];[1:v]select='gte(n\\,$4)*not(mod(n-$4\\,$5))',setpts=N/30/TB,crop=$6,tile=7x1[b];[a][b]vstack=inputs=2[v]" -map "[v]" -frames:v 1 -q:v 3 $1; }
sheet $O/hers.jpg $O/wop/open-71_6-73_0.mp4 $O/wnp/open-71_6-73_0.mp4 6 3 320:420:100:720; sheet $O/his.jpg $O/wop/open-71_6-73_0.mp4 $O/wnp/open-71_6-73_0.mp4 6 3 280:430:480:700
