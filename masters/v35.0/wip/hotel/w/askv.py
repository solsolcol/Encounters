# askv.py <log> <patch or -> <by> <name>=<js>...: the four moments of ending B drawn on GitHub's machines, the open numbers set first
import sys,subprocess,json
log,patch,by=sys.argv[1:4]; J=[]
for q in sys.argv[4:]:
    n,js=q.split('=',1); desk=n.endswith('d')
    J+=['gold '+n, f"mkdir -p $FARM_OUT/{n}; echo '{js or 'window.__G = {}'}' > /tmp/{n}.js; FIRST=/tmp/{n}.js LEAD=20 OUT=$FARM_OUT/{n} {'DESK=1 ' if desk else ''}node tools/gpu/hsame.mjs e5c3 B=37.5,37.8,38.1,38.4; ls -la $FARM_OUT/{n} | head -20"]
c=['timeout','1700','python3','-I','tools/farm/farm.py','ask']+J+(['--patch',patch] if patch!='-' else [])+['--by',by,'--keep','--on','github','--mins','25']
subprocess.Popen(c,cwd='/home/user/Encounters',stdout=open(log,'w'),stderr=subprocess.STDOUT,start_new_session=True); print('asked',len(J)//2)
