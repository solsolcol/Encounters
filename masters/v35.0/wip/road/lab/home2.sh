#!/bin/bash
# home2.sh <name> <link> : a folder of pictures home into pic/<name>, every set of numbers of a moment beside the other, one sheet for the phone and one for the desktop
R=/tmp/claude-0/s/917798009212/scratchpad/ag/road; N=$1; mkdir -p $R/pic/$N; curl -sSf -o $R/pic/$N.tar "$2" || exit 1; tar -xf $R/pic/$N.tar -C $R/pic/$N --strip-components=3; python3 -W ignore - "$R/pic" "$N" <<'P'
import sys,os,re; from PIL import Image, ImageDraw
D,N=sys.argv[1:3]; F=sorted(os.listdir(D+'/'+N)); T={}
for f in F:
    m=re.match(r'(.+)@(.+)\.([pd])\.jpg$',f)
    if m: T.setdefault(m[3],{}).setdefault(m[1],{})[m[2]]=f
for tag,M in T.items():
    sets=sorted({s for v in M.values() for s in v}); w=520 if tag=='p' else 860; cols=(4 if tag=='p' else 2) if len(sets)>1 else (5 if tag=='p' else 3); per=len(sets); cells=[]
    for n in M:
        for s in sets:
            if s in M[n]: cells.append((n+' '+s,M[n][s]))
    im0=Image.open(D+'/'+N+'/'+cells[0][1]); W,H=im0.size; box=(0,int(H*.25),W,int(H*.75)) if tag=='p' else (0,int(H*.11),W,int(H*.89)); h=int(w*(box[3]-box[1])/W); groups=max(1,cols//per) if per>1 else cols; C=groups*per; rows=-(-len(cells)//C)
    o=Image.new('RGB',(C*(w+6),rows*(h+6)),(60,60,60)); d=ImageDraw.Draw(o)
    for i,(t,f) in enumerate(cells):
        x=(i%C)*(w+6); y=(i//C)*(h+6); o.paste(Image.open(D+'/'+N+'/'+f).convert('RGB').crop(box).resize((w,h),Image.LANCZOS),(x,y)); d.text((x+6,y+4),t,fill=(255,255,0))
    # not taller than 2600 a sheet
    k=0; step=max(1,2600//(h+6))
    for r in range(0,rows,step):
        k+=1; q=o.crop((0,r*(h+6),o.size[0],min(rows,r+step)*(h+6))); q.save('%s/%s%s%d.jpg'%(D,N,tag,k),quality=92); print('%s/%s%s%d.jpg'%(D,N,tag,k),q.size)
P
