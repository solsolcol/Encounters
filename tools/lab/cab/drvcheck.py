import sys,json,re,subprocess,math
S=__import__('os').environ['LABHOME'].rstrip('/')+'/'
for t in sys.argv[1:]:
    src=open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/drvcheck.js').read().replace('__T__',t)
    r=subprocess.run(['python3',S+'q.py','n',src],capture_output=True,text=True,cwd=S).stdout
    m=re.search(r'"(.*)"\s*$',r,flags=re.S)
    try:
        d=json.loads(json.loads('"'+m.group(1)+'"'))
        if isinstance(d,str): d=json.loads(d)
    except Exception as e: print('ERR',e,r[:800]); continue
    B=d['bones']; ang=lambda a,b: math.degrees(math.atan2(-(B[b][2]-B[a][2]), B[b][1]-B[a][1]))
    print('FILM SECOND',t,'| state',d['state'])
    print('   lean forward of upright (deg; minus is back): hips>chest %.0f, chest>neck %.0f, head (its own line) %.0f | head top y %.3f (roof 1.45 to 1.48) | soles over floor %.1f cm | hand-to-leg gap L %.2f R %.2f cm'%(ang('hips','spine'),ang('spine','neck'),ang('head','headEnd'),d['headTopY'],d['soleOverFloorCm'],d['gaps']['Left'],d['gaps']['Right']))
    print('   his back (height: his rearmost z | the seat front z): '+'  '.join('%.2f: %.3f|%s'%(r[0],r[1],('%.3f'%r[2]) if r[2] is not None else '-') for r in d['prof']))
    for k,v in sorted(d['inside'].items()): print('      INSIDE %-18s %s'%(k,v))
