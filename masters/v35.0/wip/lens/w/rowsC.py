import json,sys
raw=open('/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac-d/whereC.out',encoding='utf-8').read(); i=raw.index('{"fixed"'); D=json.JSONDecoder(strict=False).raw_decode(raw[i:].replace('\n',''))[0]; k=[q for q in ('A','C') if q in D][0]; A=D[k]['at']
names=sys.argv[1].split(',')
for t in [float(x) for x in sys.argv[2:]]:
    q=A.get('%.1f'%t)
    if not q: continue
    w=q['who']; print('%5.1f eye %.2f %.2f'%(t,q['eye'][0],q['eye'][2]),' '.join('%s %.2f %.2f %.2f f%d/%d b%d'%(n[:4],w[n][0],w[n][1],w[n][2],w[n][3],w[n][4],w[n][5]%360) for n in names if n in w))
