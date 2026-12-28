import json,sys
W={s:json.load(open('who9-%s.json'%s)) for s in ('phone','desk')}
N='ryan lily rose benny jason meiling desmond mala ravi'.split(); C=dict(ryan='ry',lily='ly',rose='rs',benny='bn',jason='js',meiling='ml',desmond='ds')
for n in N:
    print('==',n)
    for s,PX in (('phone',1688),('desk',720)):
        rows=[]
        for f,F in W[s].items():
            for t,o in F['R']:
                if n not in o: continue
                x,y,h,a,d,lv,mid=o[n]; sp=o['say'] and n in C and o['say'].startswith(C[n]+'54'); rows.append((h*PX,a,f,t,bool(sp),o['say'],x,y,d,lv,mid))
        for want in (True,False):
            L=[r for r in rows if r[4]==want and r[1]<65]; L.sort(key=lambda r:-r[0]*(1.0 if r[1]<45 else 0.8)); got=[];
            for r in L:
                if all(not(r[2]==g[2] and abs(r[3]-g[3])<5) for g in got): got.append(r)
                if len(got)>=(4 if want else 4): break
            print('  %-5s %s'%(s,'SPEAKS ' if want else 'LISTENS'),' | '.join('%s %.2f %dpx %d° %.1fm x%.2f lv%s%s %s'%(r[2],r[3],r[0],r[1],r[8],r[6],r[9],'m' if r[10] else '',r[5] or '-') for r in got))
