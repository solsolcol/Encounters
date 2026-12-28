import json,sys
d=json.load(open(sys.argv[1])); only=sys.argv[2:]
for l,S in d['segs'].items():
    if l not in only: continue
    print('==',d['key'],l,S['secs'])
    c=S['cap']
    for i,(w,t,a,b,*m) in enumerate(c):
        if a: print(f"   {t if t is not None else w:7.2f} to {c[i+1][1] if i+1<len(c) and c[i+1][1] is not None else S['secs']:7.2f} {'own ' if not m or not m[0] else '    '}{a[:90]} // {b}")
