# wtab.py <A|C> <t> [t ...] : who stands where at these seconds (head x,y,z | face deg, tip | body deg)
import json,sys
D=json.load(open('/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac-d/where.json')); K=sys.argv[1]
if K=='fixed':
    for k,v in D['fixed'].items(): print(k,v)
    sys.exit()
for t in sys.argv[2:]:
    a=D[K]['at'].get('%.1f'%float(t)); 
    if not a: print(t,'?'); continue
    print('t',t,'eye',[round(x,2) for x in a['eye']],'yaw',a['yaw'],'fov',a['fov'])
    for n,w in a['who'].items(): print('   %-8s head %7.2f %5.2f %7.2f  face %4d tip %3d  body %4d'%(n,w[0],w[1],w[2],w[3],w[4],w[5]))
