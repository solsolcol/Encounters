#!/bin/bash
# see.sh <act> <t0> <step> <n> <cols> [views] [w] [h] [zoom] : one throw drawn big, from the side (the wall on the left) and other views; thr/see.png
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; cd $S/kit; F=${GLB:-$S/thr/t.glb}; node look.mjs $F $1 $2 $3 $4 $5 $S/thr/see.ppm w=${7:-330} h=${8:-250} views=${6:-side} zoom=${9:-2.15} > /dev/null
/home/user/mpenv/bin/python - "$@" <<'PY'
import sys
from PIL import Image, ImageDraw
P='/tmp/claude-0/s/917798009212/scratchpad/ag/move/thr/'; a=sys.argv; im=Image.open(P+'see.ppm'); d=ImageDraw.Draw(im); n=int(a[4]); c=int(a[5]); vs=(a[6] if len(a)>6 else 'side').split(','); w=int(a[7]) if len(a)>7 else 330; h=int(a[8]) if len(a)>8 else 250
for q in range(n):
    for v in range(len(vs)): k=q*len(vs)+v; d.text(((k%c)*w+w-46,(k//c)*h+4),f'{float(a[2])+q*float(a[3]):.2f}',fill=(255,220,120))
im.save(P+(__import__('os').environ.get('OUTP','see')+'.png')); print(im.size)
PY
