#!/bin/bash
# gpu2.sh <A> <B> : every pass of a frame in two builds: draws, triangles, numbers sent, the card's own ms
source /root/enc/tools/gpu/env.sh; Q="${Q:-open=2,14,26,39,62 knock=18 mirror=3,12,21,30 mirrorB=18 endA=5,60,100 play=0,1.6}"
one() { cd /root/h-speed/$1/enc; cp /root/h-speed/g/hsgpu.mjs tools/gpu/hsgpu.$1.mjs; ENC_DIST=/root/h-speed/$1/enc/dist OUT=/root/h-speed/out/g2-$1.json timeout 900 node tools/gpu/hsgpu.$1.mjs $Q > /root/h-speed/out/g2-$1.txt 2>&1; rm -f tools/gpu/hsgpu.$1.mjs; }
one $1 & one $2 & wait
python3 - "$1" "$2" <<'P'
import json,sys
A,B=sys.argv[1:3]; a=json.load(open(f'/root/h-speed/out/g2-{A}.json'))['at']; b={(x['film'],x['t']):x for x in json.load(open(f'/root/h-speed/out/g2-{B}.json'))['at']}
f=lambda z: ' | '.join(f"{k[:16]} {round(v['draws'])}d {round(v['tris']/1000)}k {round(v['uni'])}u {v['ms']:.1f}" for k,v in z['rows'].items() if v['draws']) if z else '-'
T=[0]*8
for x in a:
    y=b.get((x['film'],x['t'])); print(x['film'],x['t'],'\n  ',A,f(x),'\n  ',B,f(y))
    if y:
        for i,z in enumerate((x,y)):
            for j,k in enumerate(('draws','tris','uni','ms')): T[i*4+j]+=sum(v[k] for v in z['rows'].values())
n=len(a); print('a frame, over',n,'moments:',A,' '.join(f'{v/n:.1f}' for v in T[:4]),'|',B,' '.join(f'{v/n:.1f}' for v in T[4:]),'(draws, triangles, numbers sent, ms on the card)')
P
