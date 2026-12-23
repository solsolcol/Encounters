# m.py: talk to the light page. python3 m.py eval '<js>' | python3 m.py films knock,knockB [min]  -> faults (new names only) and dumps
import json,sys,os,time
L='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/motion/mlab/'
def ask(d,T=400):
    n='%013d'%int(time.time()*1000); open(L+'in/'+n+'.tmp','w').write(json.dumps(d)); os.rename(L+'in/'+n+'.tmp',L+'in/'+n+'.json'); t=time.time()
    while time.time()-t<T:
        f=L+'out/'+n+'.json'
        if os.path.exists(f):
            r=json.load(open(f)); os.remove(f); return r
        time.sleep(0.1)
    return {'error':'no answer in %d s'%T}
if __name__=='__main__':
    if sys.argv[1]=='eval': r=ask({'eval':sys.argv[2]}); print(r.get('eval',r.get('error')))
    else:
        names=sys.argv[2].split(','); r=ask({'films':names})
        if 'error' in r: print('ERROR',r['error'])
        for n,d in r.get('films',{}).items():
            json.dump(d.get('dump'),open(L+'../tools/filmcheck/dump/'+n+'.json','w'))
            print('%-10s %6.1f s %5d frames %d faults'%(n,d['secs'],d['frames'],len(d['faults'])))
            for f in d['faults']: print('     %-6s %-12s %7.2f to %7.2f x%-4d worst %-8s %s'%(f['kind'],f['who'],f['t0'],f['t1'],f['n'],f['worst'],f['note'][:70]))
        print('ms',r.get('ms'))
