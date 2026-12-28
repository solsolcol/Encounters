import json
A=json.load(open('/root/h-speed/out/g-n190.json')); B=json.load(open('/root/h-speed/out/g-n168.json')); b={(x['film'],x['t']):x for x in B['at']}
f=lambda r:' '.join(f"{k[:11]}[{v['size']}]x{v['passes']:g} {v['draws']:.0f}d {v['tris']/1000:.0f}k {v['progs']:.0f}p {v['tex']:.0f}t {v['uni']}u {v['ms']}ms;" for k,v in r['rows'].items() if v['draws'] or v['ms']>.02)
for x in A['at']:
    y=b.get((x['film'],x['t'])); S=lambda r,k: sum(v[k] for v in r['rows'].values())
    print(x['film'],x['t'],'| 190:',f"{S(x,'draws'):.0f}d {S(x,'tris')/1000:.0f}k {S(x,'progs'):.0f}p {S(x,'tex'):.0f}t {S(x,'uni')}u {S(x,'ms'):.2f}ms",'| 168:',(f"{S(y,'draws'):.0f}d {S(y,'tris')/1000:.0f}k {S(y,'progs'):.0f}p {S(y,'tex'):.0f}t {S(y,'uni')}u {S(y,'ms'):.2f}ms" if y else '-'),'\n     ',f(x)); 
print(A['at'][0]['mem'],A['at'][0]['programs'],B['at'][0]['mem'],B['at'][0]['programs'])
