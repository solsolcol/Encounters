import re,sys,glob
for f in sys.argv[1:]:
    print('==',f.split('/')[-1])
    R={}
    for l in open(f,encoding='utf-8',errors='replace'):
        m=re.search(r'^\s*(old|new) .*?(START|CONTINUE|NEW GAME|ON FROM)[^·]*· (\S+) · 1/(\d+)(?: · the title stood (\S+?))?: (?:the film|play) ([\d.]+) s after.*?own work of it ([\d.]+) s.*?longest stretches: title (.*?), after (.*?) ms.*?errors (\d+)',l)
        if m: R.setdefault((m[2],m[3],m[5] or '0'),{}).setdefault(m[1],[]).append((float(m[6]),float(m[7]),m[8].split(' ')[0],int(m[10])))
    for k,v in R.items():
        o,n=v.get('old',[]),v.get('new',[]); mean=lambda L,i: sum(x[i] for x in L)/len(L) if L else float('nan')
        print('%-9s %-5s title stood %-6s old %s | new %s | clock %.2f -> %.2f  own %.2f -> %.2f  errors %d'%(k[0],k[1],k[2],' '.join('%.2f'%x[0] for x in o),' '.join('%.2f'%x[0] for x in n),mean(o,0),mean(n,0),mean(o,1),mean(n,1),sum(x[3] for x in o+n)))
