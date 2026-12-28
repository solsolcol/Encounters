import json,re,sys,shutil,os
src,dst=sys.argv[1],sys.argv[2]
M='''ch1 opening no cut: [] found: [14]
ch1 ending B no cut: [1.1] found: []
ch5 ending A no cut: [] found: [17]
e3c3 trance no cut: [] found: [22.1]
e3c3 ending C no cut: [] found: [27.2]
e3c3 ending D no cut: [] found: [29.7]
e3c4 runout no cut: [0.5] found: []
e3c5 shy no cut: [2.4] found: [26]
e3c5 ending D no cut: [] found: [15.5]
e4c1 opening no cut: [] found: [31.4]
e4c1 ending C no cut: [] found: [39.2]
e4c1 ending D no cut: [] found: [43.1]
e4c2 clear no cut: [] found: [20.7]
e4c2 ending A no cut: [] found: [36.1]
e4c3 ending B no cut: [] found: [47.5]
e4c3 ending D no cut: [25.2] found: []
e4c4 trance no cut: [13.2] found: []
e4c4 ending B no cut: [0.2, 69.2] found: []
e4c4 ending C no cut: [71.3] found: []
e4c5 ending D no cut: [49.8] found: []
e5c1 cord no cut: [52.4] found: []
e5c1 ending A no cut: [] found: [135.9]
e5c1 ending B no cut: [] found: [156.6]
e5c1 ending C no cut: [] found: [151.7]
e5c1 ending D no cut: [] found: [148.9]
e5c3 ending C no cut: [32.5] found: []
e5c3 ending D no cut: [25.9, 31.8, 32.7, 35.4] found: []
e5c4 opening no cut: [81.4] found: []
e5c4 turn no cut: [0.2] found: []
e5c4 ending C no cut: [24.9, 26] found: []'''
T={}
for l in M.split('\n'):
    m=re.match(r'(\w+) (.+?) no cut: (\[.*?\]) found: (\[.*?\])$',l); k,f,g,n=m[1],m[2],json.loads(m[3]),json.loads(m[4])
    s=T.get(k) or open(f'{src}/{k}.json',encoding='utf-8').read(); q=re.findall(r'"%s":\{"secs":[\d.]+,"cuts":\[[^\]]*\]'%re.escape(f),s); assert len(q)==1,(k,f,len(q)); old=json.loads(q[0][q[0].rindex('['):])
    assert all(x in old for x in g) and not any(x in old for x in n),(k,f,old,g,n); new=sorted([x for x in old if x not in g]+n); num=lambda x: str(int(x)) if x==int(x) else str(x)
    T[k]=s.replace(q[0],q[0][:q[0].rindex('[')]+'['+','.join(num(x) for x in new)+']')
for k,s in T.items(): open(f'{dst}/{k}.json','w',encoding='utf-8').write(s); json.loads(s)
print(len(T),'files')
