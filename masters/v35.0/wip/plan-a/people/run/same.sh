#!/bin/bash
# same.sh <chapter> <films> : is every joint of the whole scene, after every frame, the same declared as undeclared?
P=$(cd "$(dirname "$0")/.." && pwd); cd $P/run; export ENC_ROOT=/home/user/Encounters ENC_DIST=$P/dist GAME=$P/out/game.js HASH=1 ONLY=$2; [ "$2" = "" ] && unset ONLY
(DECL=$P/run/$1.json timeout 280 node lab.mjs $1 $P/out/$1.h1.json --dist $P/dist > $P/out/$1.h1.log 2>&1 &); timeout 280 node lab.mjs $1 $P/out/$1.h0.json --dist $P/dist > $P/out/$1.h0.log 2>&1; while pgrep -f "$1.h1.json" > /dev/null; do sleep 0.5; done
python3 -I - $P/out/$1.h0.json $P/out/$1.h1.json <<'PY'
import json,sys
A,B=[json.load(open(p))['films'] for p in sys.argv[1:3]]; bad=0; n=0
for f in A:
    a=[(round(r['t'],4),r['h'],r['cam']) for r in A[f]['R']]; b=[(round(r['t'],4),r['h'],r['cam']) for r in B[f]['R']] if f in B else []
    d=[i for i,(x,y) in enumerate(zip(a,b)) if x!=y]; n+=len(a); bad+=len(d)+abs(len(a)-len(b)); print(' ',f,len(a),'frames',len(b),'different',len(d),('first at %.2f s: '%a[d[0]][0]+str([a[d[0]][1:],b[d[0]][1:]])[:200]) if d else '')
print('SAME' if not bad else 'NOT THE SAME',n,'frames',bad,'different')
PY
