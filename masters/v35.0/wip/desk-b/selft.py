import gzip,json,collections,sys
def rd(c):
    P=json.load(gzip.open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/farm/25064519-DESKB/files/raw_%s/%s.gz'%(c,c))); N={n['id']:n for n in P['nodes']}; S=collections.Counter()
    for i,s in enumerate(P['samples']): S[s]+=(P['timeDeltas'][i+1] if i+1<len(P['timeDeltas']) else 0)/1000
    F=collections.Counter()
    for k,v in S.items():
        c=N[k]['callFrame']; F[(c['functionName'] or '(anon)')+' '+c['url'].split('/')[-1].split('.')[0]+':'+str(c['lineNumber']+1)]+=v
    return F
WEB=('(idle)','texSubImage2D','getProgramInfoLog','getContext','getImageData','getProgramParameter','getParameter','measureText','getShaderInfoLog','getExtension','bufferData')
for c in sys.argv[2:]:
    F=rd(c); js=sum(v for k,v in F.items() if k.split(' ')[0] not in WEB and k!='(garbage collector) :0' and k!='(program) :0'); print('==',c,'our own words and the library',round(js),'ms · collector',round(F['(garbage collector) :0']),'· program',round(F['(program) :0']))
    print('   '+' · '.join('%s %d'%(k,round(v)) for k,v in F.most_common(int(sys.argv[1])) if k.split(' ')[0] not in WEB))
