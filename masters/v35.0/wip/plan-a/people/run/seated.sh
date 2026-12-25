P=$(cd "$(dirname "$0")/.." && pwd); cd $P/run; export ENC_ROOT=/home/user/Encounters ENC_DIST=$P/dist GAME=$P/out/game.js; LAP=1 ONLY=$2 DECL=$P/run/$3.json timeout 115 node lab.mjs $1 $P/out/seat.json --dist $P/dist 2>&1 | tail -n 1 | cut -c1-300; python3 -I - $P/out/seat.json $4 <<'PY'
import json,sys
J=json.load(open(sys.argv[1])); who=sys.argv[2]
for f in J['films']:
    R=J['films'][f]['R']; A=[];B=[]; w=None
    for r in R:
        w=(r['lib']['who'] or {}).get(who) or w
        a=(r['raw'] or {}).get(who); b=(r['laid'] or {}).get(who)
        if a and a.get('lap'): A.append(a['lap'])
        if b and b.get('lap'): B.append(b['lap'])
    def m(X,i): X=sorted(x[i] for x in X); return (X[len(X)//2],X[-1]) if X else None
    if A or B: print(f,who,'depth of a hand in a leg, mm (middle, most): as it was L',m(A,0),'R',m(A,2),'| drawn L',m(B,0),'R',m(B,2),'| nearest point drawn, most: L',m(B,1),'R',m(B,3))
    if w and w.get('lap'):
        for t in w['lap']: print('  ',t,'lift mm',[[round(x*1000) for x in q] for q in w['lap'][t]['up']],'leg [round, top] L',w['lap'][t].get('see',[None])[0])
PY
