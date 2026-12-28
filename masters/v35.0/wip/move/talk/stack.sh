#!/bin/bash
# stack.sh <out.jpg> <tag>... : sheets one under another
O=$1; shift; /home/user/mpenv/bin/python - "$O" "$@" <<'PY'
import sys,os
from PIL import Image
O,*T=sys.argv[1:]; L=[Image.open(f'/tmp/fz/tl_{x}.ppm') for x in T if os.path.exists(f'/tmp/fz/tl_{x}.ppm')]; o=Image.new('RGB',(max(i.width for i in L),sum(i.height+6 for i in L)),(255,255,255)); y=0
for i in L: o.paste(i,(0,y)); y+=i.height+6
o.save(O,quality=88); print(O,o.size)
PY
