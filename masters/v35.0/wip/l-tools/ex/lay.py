# lay.py : the collected lists put in one order (film, second, kind, who) and written as the check writes them, into ex/lists/<chapter>/
import json,glob,os,re
D=os.path.dirname(os.path.abspath(__file__)); T={}
c=lambda x: json.dumps(x,ensure_ascii=False,separators=(',',':'))
def form(j): return '{\n'+',\n'.join(' '+c(k)+': '+('[\n'+',\n'.join('  '+c(q) for q in v)+'\n ]' if isinstance(v,list) and v else c(v)) for k,v in j.items())+'\n}\n'
for f in sorted(glob.glob(D+'/got/*-baseline*.json')):
    k,s=re.match(r'(.+)-baseline(-phone)?\.json$',os.path.basename(f)).groups(); j=json.load(open(f)); j['faults'].sort(key=lambda q:(q['film'],q['t0'],q['kind'],q['who'],q['note'],q['worst'])); os.makedirs(D+'/lists/'+k,exist_ok=True)
    open(D+'/lists/'+k+'/baseline'+(s or '')+'.json','w',encoding='utf-8').write(form(j)); T.setdefault(k,[]).append((s or 'desk',len(j['faults']),len(j.get('who',{}))))
print(len(T),'chapters',sum(len(v) for v in T.values()),'lists')
