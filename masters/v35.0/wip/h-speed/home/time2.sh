#!/bin/bash
# time2.sh <A> <B> [slow] : two builds side by side at the same moment, the same film seconds; own ms and the thread's own processor time a frame; twice, begun the other way round. DRAW=1: really drawn
source /root/enc/tools/gpu/env.sh; A=$1; B=$2; S=${3:-1}; Q="${Q:-open=5-60 mirror=0-36 endA=0-30 play=0-20}"; W=${DRAW:+d}$S
one() { cd /root/h-speed/$1/enc; cp /root/h-speed/g/hsprof.mjs tools/gpu/hsprof.$1$2.mjs; ENC_DIST=/root/h-speed/$1/enc/dist SLOW=$S OUT=/root/h-speed/out/t2-$1-$W-$2.json timeout 1200 node tools/gpu/hsprof.$1$2.mjs $Q > /root/h-speed/out/t2-$1-$W-$2.txt 2>&1; rm -f tools/gpu/hsprof.$1$2.mjs; }
one $A 1 & one $B 1 & wait; one $B 2 & sleep 1; one $A 2 & wait
python3 - "$A" "$B" "$W" <<'P'
import json,sys
A,B,S=sys.argv[1:4]; R={}
for b in (A,B):
    for i in (1,2):
        try:
            for r in json.load(open(f'/root/h-speed/out/t2-{b}-{S}-{i}.json'))['runs']: R.setdefault((r['film']),{}).setdefault(b,[]).append(r)
        except Exception as e: print(b,i,e)
def q(v,x): v=sorted(v); return v[int(len(v)*x)]
for f,d in R.items():
    o=[]
    for b in (A,B):
        # the quicker of the two runs at each frame: what other programs took is left out
        L=[r['own'] for r in d.get(b,[])]; v=[min(x) for x in zip(*L)] if len(L)>1 and len(L[0])==len(L[1]) else L[0]; o.append((sum(v)/len(v),q(v,.5),q(v,.9),q(v,.99),max(v),min(r['task'] for r in d[b]),d[b][0]['heap']))
    a,b=o; p=lambda i: f"{100*(b[i]/a[i]-1):+.0f}%"
    print(f"speed {S} {f:7s} {A}: mean {a[0]:.2f} mid {a[1]:.2f} 90th {a[2]:.2f} 99th {a[3]:.1f} max {a[4]:.0f} cpu {a[5]:.2f} heap {a[6]:.0f} | {B}: mean {b[0]:.2f} mid {b[1]:.2f} 90th {b[2]:.2f} 99th {b[3]:.1f} max {b[4]:.0f} cpu {b[5]:.2f} heap {b[6]:.0f} | mean {p(0)} mid {p(1)} 90th {p(2)} 99th {p(3)} cpu {p(5)}")
P
