#!/bin/bash
# draw.sh : the three throws put together and drawn from the side (c.png); the numbers of the tool said
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; cd $S/kit; node actlay.mjs $S/thr/throws.mjs $S/thr/z.glb $S/thr/t.glb bvh=$S/cmu/bvh $SAY > $S/thr/t.log 2>&1 || { tail -5 $S/thr/t.log; exit 1; }; grep -v "^  " $S/thr/t.log
for q in "Thrown_Back ${B:-0 0.05 12}" "Thrown_Out ${C:-0 0.1 12}" "Thrown_Down ${D:-0 0.15 12}"; do set -- $q; node look.mjs $S/thr/t.glb $1 $2 $3 $4 12 $S/thr/$1.ppm w=200 h=220 views=${V:-side} zoom=2.7 > /dev/null; done
/home/user/mpenv/bin/python - <<'PY'
from PIL import Image
P='/tmp/claude-0/s/917798009212/scratchpad/ag/move/thr/'
ims=[Image.open(P+f+'.ppm') for f in ('Thrown_Back','Thrown_Out','Thrown_Down')]
W=max(i.width for i in ims); H=sum(i.height+4 for i in ims); o=Image.new('RGB',(W,H),(255,255,255)); y=0
for i in ims: o.paste(i,(0,y)); y+=i.height+4
if W>2000: o=o.resize((2000,int(H*2000/W)))
o.save(P+'c.png'); print(o.size)
PY
