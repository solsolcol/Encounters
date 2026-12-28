#!/bin/bash
# see.sh <body.glb> <out.jpg> <Take>[:view] ... : a row of twelve pictures a take, from its first second to its last, its name written on it
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; B=$(realpath $1); O=$(realpath -m $2); shift 2; cd $S/kit; D=/tmp/see-$$; mkdir -p $D; i=0; for x in "$@"; do n=${x%%:*}; v=${x#*:}; [ "$v" = "$x" ] && v=front; L=$(node -e "
import('@gltf-transform/core').then(async({NodeIO})=>{const {ALL_EXTENSIONS}=await import('@gltf-transform/extensions');const {MeshoptDecoder}=await import('meshoptimizer');await MeshoptDecoder.ready;const d=await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder}).read('$B');const a=d.getRoot().listAnimations().find(a=>a.getName()==='$n');let m=0;for(const s of a.listSamplers()){const t=s.getInput();m=Math.max(m,t.getElement(t.getCount()-1,[])[0]);}console.log(m);})"); st=$(python3 -c "print(($L-0.06)/11)"); node look.mjs $B $n 0.03 $st 12 12 $D/$(printf %02d $i)-$n-$v-$L.ppm w=200 h=330 views=$v wall=0 zoom=1.95 > /dev/null & i=$((i+1)); [ $((i%6)) = 0 ] && wait; done; wait
/home/user/mpenv/bin/python - $D "$O" <<'PY'
import sys,glob,os
from PIL import Image, ImageDraw
D,O=sys.argv[1:]; L=sorted(glob.glob(D+'/*.ppm')); I=[Image.open(f).convert('RGB') for f in L]; o=Image.new('RGB',(I[0].width,sum(i.height+4 for i in I)),(255,255,255)); y=0
for f,i in zip(L,I):
    k,n,v,s=os.path.basename(f)[:-4].split('-',3); ImageDraw.Draw(i).text((8,6),f'{n}  {float(s):.1f} s  {v}',fill=(255,230,120)); o.paste(i,(0,y)); y+=i.height+4
o.save(O,quality=86); print(O,o.size)
PY
rm -rf "/tmp/see-$$"
