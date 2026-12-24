import json,glob,os
import sys
P=(sys.argv[1].rstrip('/')+'/') if len(sys.argv)>1 else './'   # the folder the counting scripts wrote into
C={os.path.basename(f)[7:-5]:json.load(open(f)) for f in glob.glob(P+'farm/**/census-*.json',recursive=True)}
L=json.load(open(P+'lengths.json')); K='e3c5 e3c4 e3c3 e3c2 e3c1 e2c5 e2c4 e2c3 e2c2 e2c1 ch5 ch4 ch3 ch2 ch1'.split()
import sys
for k in (sys.argv[1:] or K):
    D=C.get(k); 
    if not D: print(k,'no census yet'); continue
    tot=sh=st=ss=0; who={}
    print('\n==',k,'play lights',(D.get('play') or {}).get('lights'),(D.get('play') or {}).get('error',''))
    for n,f in D['films'].items():
        if 'error' in f: print('  ',n,'ERROR',f['error']); continue
        l=L[k].get(n if n!='open' else 'open',{}); tot+=f['secs']; sh+=f['shots']; st+=f['still']; ss+=f['stillSecs']
        for a,w in f['who'].items():
            x=who.setdefault(a,{'near':99,'big':0,'secs':0,'face':0,'phone':0}); x['near']=min(x['near'],w['near']); x['big']=max(x['big'],w['big'])
            for q in ('secs','face','phone'): x[q]+=w[q]
        print('  %-11s %6.1fs shots %2d longest %5.1f median %4.1f still %2d (%4.1fs) black %4.1f eye %4.1f m/s lenses %s quick %s jumps %s %s %s'%(n,f['secs'],f['shots'],f['longest'],f['median'],f['still'],f['stillSecs'],f['black'],f['fast'],f['fovs'],l.get('quick'),f['jumps'],f['jumpAt'][:3],'THREW '+f['threw'] if f.get('threw') else ''))
    print('  ALL %.0fs, %d shots, %d still (%.0fs)'%(tot,sh,st,ss)); print('  faces near the lens:',{a:(w['near'],w['big'],round(w['face'],1)) for a,w in sorted(who.items(),key=lambda x:-x[1]['face'])})
