#!/bin/bash
# fsheet.sh <mp4> <from> <step> <n> <cols> <out.jpg> [w] : a film's pictures in a sheet
F=$1; A=$2; ST=$3; N=$4; C=$5; O=$6; W=${7:-640}; D=/tmp/fs-$$; mkdir -p $D; for i in $(seq 0 $((N-1))); do T=$(python3 -c "print(round($A+$i*$ST,3))"); ffmpeg -v error -ss $T -i $F -frames:v 1 -vf "scale=$W:-2" -q:v 3 $D/$(printf %03d $i).jpg; done
/home/user/mpenv/bin/python - $D $C $O $A $ST <<'PY'
import sys,glob
from PIL import Image, ImageDraw
D,C,O,A,ST=sys.argv[1],int(sys.argv[2]),sys.argv[3],float(sys.argv[4]),float(sys.argv[5]); L=sorted(glob.glob(D+'/*.jpg')); a=Image.open(L[0]); w,h=a.size; o=Image.new('RGB',(C*(w+4)-4,-(-len(L)//C)*(h+4)-4),(255,255,255))
for k,f in enumerate(L):
    i=Image.open(f); ImageDraw.Draw(i).text((8,6),f'{A+k*ST:.2f}',fill=(255,240,120)); o.paste(i,((k%C)*(w+4),(k//C)*(h+4)))
o.save(O,quality=90); print(O,o.size)
PY
rm -rf "/tmp/fs-$$"
