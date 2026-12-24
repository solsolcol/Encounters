# [CH=e5c4] fcheck.py <lab> [film ...]: the standing check's measuring half run in an open lab (CH: the chapter that lab has open; its films are told in tools/filmcheck/films/)
import os,sys,json,re,time; from hot import *
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../filmcheck')); from pagefn import pagefn
lab=sys.argv[1]; src=pagefn(os.environ.get('CH','e5c5'))
def call(name,opt='{}'):
    r=put(lab,"((%s)(%s,%s))"%(src,json.dumps(name),opt),900); m=re.search(r's "(.*)"\s*$',r,re.S)
    return json.loads(json.loads('"'+m.group(1)+'"')) if m else r[:900]
OPT="{solids:()=>window.FCS||(window.FCS=(typeof solidsList==='function'?solidsList():null))}"
films=sys.argv[2:] or call('')
for f in films:
    t0=time.time(); d=call(f,OPT)
    if isinstance(d,str): print(f,'ERROR',d[:700]); continue
    print('%-9s %5.1f s, %d frames, %.1f ms each, %d faults (%.0f s)'%(d['film'],d['secs'],d['frames'],d['ms'],len(d['faults']),time.time()-t0),flush=True)
    for q in d['faults']: print('     %-6s %-12s %7.2f to %7.2f  x%-3d worst %-8g %s'%(q['kind'],q['who'],q['t0'],q['t1'],q['n'],q['worst'],q['note'][:90]))
