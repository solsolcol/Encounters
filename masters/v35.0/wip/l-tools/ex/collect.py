# collect.py <folder of the jobs' files> : the known lists into ex/lists, and what each chapter's whole run had before it to read on both frames into ex/must.json
import json,sys,os,glob,re,shutil
O=sys.argv[1]; D=os.path.dirname(os.path.abspath(sys.argv[0])); L=D+'/lists'; M={}
mp=D+'/must.json'
if os.path.exists(mp): M=json.load(open(mp))
for f in sorted(glob.glob(O+'/**/*-baseline*.json',recursive=True)):
    k,s=re.match(r'(.+)-baseline(-phone)?\.json$',os.path.basename(f)).groups(); j=json.load(open(f)); os.makedirs(L+'/'+k,exist_ok=True); shutil.copy(f,L+'/'+k+'/baseline'+(s or '')+'.json'); print(k,'phone' if s else 'desk',len(j['faults']),'faults,',len(j.get('who',{})),'men by place,',len(j.get('other',[])),'other',j['sha1'][:12])
for k in sorted({re.match(r'(.+)-(desk|phone)-e0\.json$',os.path.basename(f)).group(1) for f in glob.glob(O+'/**/*-e0.json',recursive=True)}):
    A=[json.load(open(f)).get('looked') or {} for f in glob.glob(O+'/**/'+k+'-*-e0.json',recursive=True)]
    if len(A)==2: M[k]=[w for w in ('doors','walls','seats','car','faces','stoop') if all(a.get(w) for a in A)]
json.dump(M,open(mp,'w'),indent=0); print(M)
