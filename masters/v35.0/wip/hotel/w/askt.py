# askt.py <log> <patch or -> <by> <name>=<ending or film>:<seconds,...> ... (a name that ends in d: the desktop's): stills drawn on GitHub's machines
import sys,subprocess
log,patch,by=sys.argv[1:4]; J=[]
for q in sys.argv[4:]:
    n,w=q.split('=',1); f,t=w.split(':'); desk=n.endswith('d')
    J+=['tel '+n, f"mkdir -p $FARM_OUT/{n}; LEAD=12 OUT=$FARM_OUT/{n} {'DESK=1 ' if desk else ''}node tools/gpu/hsame.mjs e5c3 {f}={t}; ls $FARM_OUT/{n} | head -20"]
c=['timeout','1700','python3','-I','tools/farm/farm.py','ask']+J+(['--patch',patch] if patch!='-' else [])+['--by',by,'--keep','--on','github','--mins','25']
subprocess.Popen(c,cwd='/home/user/Encounters',stdout=open(log,'w'),stderr=subprocess.STDOUT,start_new_session=True); print('asked',len(J)//2)
