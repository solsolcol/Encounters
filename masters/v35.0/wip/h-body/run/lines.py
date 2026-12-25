import json,collections,sys
J=json.load(open(sys.argv[1]))['bodies'][sys.argv[2]]['who']
for w in J:
    k=collections.OrderedDict()
    for r in J[w]:
        if r[3]: k.setdefault(r[3],[]).append((180-r[11][0],180-r[12][0],r[6][0],r[6][1],r[9][1]))
    for a,b in k.items(): print(w[3:],a, 'elbow bend left %.0f..%.0f right %.0f..%.0f | chest turn %.0f..%.0f bow %.0f..%.0f | left shoulder %.1f..%.1f'%tuple(f(x[i] for x in b) for i in range(5) for f in (min,max)))
