#!/bin/bash
# time.sh <A> <B> [slow] : two builds at the same time, the same film seconds, own ms a frame (nothing drawn); twice, the second time begun the other way round
source /root/enc/tools/gpu/env.sh; A=$1; B=$2; S=${3:-1}; Q=${Q:-open=5-60 mirror=0-36 endA=0-30 play=0-20}
one() { cd /root/h-speed/$1/enc; rm -f tools/gpu/hsprof.mjs; cp /root/h-speed/g/hsprof.mjs tools/gpu/hsprof.mjs; ENC_DIST=/root/h-speed/$1/enc/dist SLOW=$S OUT=/root/h-speed/out/time-$1-$S-$2.json timeout 900 node tools/gpu/hsprof.mjs $Q > /root/h-speed/out/time-$1-$S-$2.txt 2>&1; }
one $A 1 & one $B 1 & wait; one $B 2 & one $A 2 & wait
python3 - "$A" "$B" "$S" <<'P'
import json,sys
A,B,S=sys.argv[1:4]; R={}
for b in (A,B):
    for i in (1,2):
        try:
            for r in json.load(open(f'/root/h-speed/out/time-{b}-{S}-{i}.json'))['runs']: R.setdefault((r['film']),{}).setdefault(b,[]).append(r)
        except Exception as e: print(b,i,e)
def q(v,x): v=sorted(v); return v[int(len(v)*x)]
for f,d in R.items():
    o=[]
    for b in (A,B):
        v=[x for r in d.get(b,[]) for x in r['own']]; o.append((sum(v)/len(v),q(v,.5),q(v,.9),q(v,.99),max(v),sum(r['task'] for r in d[b])/len(d[b])))
    a,b=o; print(f"speed {S} {f:7s} {A}: mean {a[0]:.2f} mid {a[1]:.2f} 90th {a[2]:.2f} 99th {a[3]:.1f} max {a[4]:.0f} cpu {a[5]:.2f} | {B}: mean {b[0]:.2f} mid {b[1]:.2f} 90th {b[2]:.2f} 99th {b[3]:.1f} max {b[4]:.0f} cpu {b[5]:.2f} | mean {100*(b[0]/a[0]-1):+.0f}% mid {100*(b[1]/a[1]-1):+.0f}% 90th {100*(b[2]/a[2]-1):+.0f}% cpu {100*(b[5]/a[5]-1):+.0f}%")
P
