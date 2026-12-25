#!/bin/bash
# ord.sh <chapter> <jobs.json> <phone|desk> <order> [...] : the same pictures of the build as it is, its files made to land in one order and then in another
k=$1; j=$2; x=$3; shift 3; export BLIND=1 OUTW=0; [ "$x" = desk ] && export DESK=1; O=$FARM_OUT/shots; mkdir -p "$O"
for o in "$@"; do TAG=o$o ORDER=$o LAB=farm-with/$j node farm-with/lab2.mjs "$O" "$k:-" 2>&1 | cut -c1-1500; done; ls "$O/$k" | wc -l
cd "$O/$k" && python3 - <<'PY'
import json, glob, collections
F = {}
for f in glob.glob('*.json'): p = f[:-5].split('-'); F.setdefault(p[3], {})[p[4].split('_')[0]] = json.load(open(f))
for t in sorted(F):
    T = F[t]; K = sorted(T)
    for a, b in zip(K, K[1:]):
        A, B = T[a], T[b]; key = lambda r: json.dumps(r[:7] + [r[8]]); ca, cb = collections.Counter(map(key, A)), collections.Counter(map(key, B)); da, db = ca - cb, cb - ca
        print(t, a, b, 'meshes', len(A), len(B), 'only in one:', sum(da.values()), sum(db.values()))
        for r in list(da)[:14]: print('   ', a, r[:330])
        for r in list(db)[:14]: print('   ', b, r[:330])
PY
