import json,sys,math
D=json.load(open('/tmp/claude-0/s/917798009212/scratchpad/ag/sound/w/ways.json'))
for fn in sys.argv[1:] or D:
    F=D[fn]; L=F['L']; print('\n==',fn)
    row=[]
    for i in range(1,len(L)):
        t,eye,lens,W=L[i]; p=L[i-1][3]; o=lens if isinstance(lens,list) else eye
        n=0; s=0; near=99; who=[]
        for k in W:
            if k not in p: continue
            d=math.dist((W[k][0],W[k][2]),(p[k][0],p[k][2]))/0.1
            if d>8: continue
            q=math.dist((W[k][0],W[k][2]),(o[0],o[2]))
            if d>0.25: n+=1; s+=d; who.append('%s %.1f@%.0f'%(k[:3],d,q)); near=min(near,q)
        he=math.dist((eye[0],eye[2]),(L[i-1][1][0],L[i-1][1][2]))/0.1
        row.append((t,n,s/n if n else 0,near,he if he<8 else 0,who))
    # compress: print each half second where somebody walks
    last=None
    for j in range(0,len(row),5):
        t,n,s,near,he,who=row[j]
        if n or he>0.25: print('%6.1f  %d walk %.1f m/s nearest %4.1f m  he %.1f | %s'%(t,n,s,near if near<99 else -1,he,' '.join(who)))
