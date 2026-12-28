# back.py <ask>m [n,n,...] : an ask laid for a rented machine goes (back) to GitHub, where its files come home by themselves; what waits of it there is taken out first by /root/hf/away.py
import sys,json,time,pathlib,importlib.util as iu
sp=iu.spec_from_file_location('farm','/home/user/Encounters/tools/farm/farm.py'); F=iu.module_from_spec(sp); sp.loader.exec_module(F); R=pathlib.Path('/home/user/Encounters/tools/farm'); id_=sys.argv[1]; N=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else None
f=next(R/d/(id_+'.json') for d in ('card','card1') if (R/d/(id_+'.json')).exists()); a=json.loads(f.read_text()); new=id_.rstrip('m')+'b'; J=[j for i,j in enumerate(a['jobs'],1) if not N or i in N]; b=dict(a,id=new,jobs=J,stay=1); P=[R/'ask'/(new+'.json')]
if a.get('patch'): b['patch']=new+'.patch'; (R/'ask'/b['patch']).write_text((f.parent/a['patch']).read_text(encoding='utf-8'),encoding='utf-8'); P.append(R/'ask'/b['patch'])
P[0].write_text(json.dumps(b,indent=1,ensure_ascii=False)+'\n',encoding='utf-8'); e=F.send(f"farm: {len(J)} jobs that make files go to GitHub, whence they come home by themselves: {new}",P); print(e or 'out: '+new)
if not e:
    (F.HOME/new).mkdir(parents=True,exist_ok=True); (F.HOME/new/'ask.json').write_text(json.dumps(dict(b,tip=F.git('log','-1','--format=%H','--',str(P[0].relative_to('/home/user/Encounters'))),t=time.time())))
    with F.Ledger() as L:
        for x in L:
            if x['ask']==id_: q=next((i for i,j in enumerate(J,1) if j['name']==x['name']),None); q and x.update(ask=new,n=q,at='github',t=time.time(),secs=F.secs_of(x['name'],'github'))
