# table.py: the same numbers for every measured face, speaking and not speaking apart, then pooled. usage: table.py <group>=<npz,npz,...> ...
import numpy as np, sys, json, warnings; warnings.filterwarnings('ignore')
import stats as Z; from scipy.signal import medfilt, find_peaks
def clean(a,q):                                              # what only follows the head's own turn taken out (the instrument leaks a little of it into the brows): a lower bound of what the face does itself
    if q['name'].startswith('o-'): return a                      # (ours is drawn with the head still: there is no head turn to take out, and the instrument's own false turns of a third of a degree would take the brows' true movement with them)
    A=np.stack([np.ones(len(a)),q['yaw'],q['pit'],q['rol'],q['yaw']**2,q['pit']**2],1); w,*_=np.linalg.lstsq(A,a,rcond=None); return a-A@w+a.mean()
def one(p):
    q=Z.load(p); c=Z.chans(q); f=q['fps']; n=len(q['yaw']); R={}
    g=Z.smooth(c['gap'],5); w=int(0.5*f); act=np.array([g[max(0,i-w):i+w+1].std() for i in range(n)]); talk=medfilt((act>0.9).astype(float),2*int(0.35*f)+1)>0.5
    b=Z.blinks(c,f); nb=np.zeros(n,bool)
    for t,u,s,d in [(x[0],x[1],x[2],x[3]) for x in b]: i=int(t*f); nb[max(0,i-int(u*f)-2):i+int(d*f)+3]=True
    # the look in space: eyes in the head + the head's turn (sign found by the eyes' own counter-turn)
    gx,gy=c['gazeX'].copy(),c['gazeY'].copy(); ok=~nb
    for a in (gx,gy): a[nb]=np.interp(np.flatnonzero(nb),np.flatnonzero(ok),a[ok]) if ok.any() else a[nb]
    best=min((np.std(np.diff(Z.smooth(gx+s*q['yaw'],7))),s) for s in (1,-1))[1]; besty=min((np.std(np.diff(Z.smooth(gy+s*q['pit'],7))),s) for s in (1,-1))[1]; wx,wy=gx+best*q['yaw'],gy+besty*q['pit']
    lk=Z.looks(gx,gy,f,5); lw=Z.looks(wx,wy,f,5); lk=[x for x in lk if not nb[min(n-1,int(x[0]*f))]]
    both=[x for x in lk if any(abs(x[0]-y[0])<0.17 for y in lw)]; both=[x for i,x in enumerate(both) if i==0 or x[0]-both[i-1][0]>0.2]       # an eye that really goes: in the head and in space
    hole=lambda a:(np.interp(np.arange(n),np.flatnonzero(~nb),a[~nb]) if nb.any() and (~nb).sum()>3 else a)      # (a full blink reads as a false brow, cheek and corner rise of 1.4 to 2.7 mm: calib.py; so those frames are bridged)
    brow={k:hole(clean(c[k],q)) for k in ('browInR','browInL','browOutR','browOutL','knit')}; bi=(brow['browInR']+brow['browInL'])/2; bo=(brow['browOutR']+brow['browOutL'])/2
    ck={k:(hole(clean(c[k],q)) if k[:3]!='lid' else clean(c[k],q)) for k in ('cheekR','cheekL','cornR','cornL','ala','noseUpL','lidR','lidL')}
    E={'brow inner':Z.events(bi,f,1.0),'brow outer':Z.events(bo,f,1.0),'knit':Z.events(brow['knit'],f,1.0),'cheek':Z.events((ck['cheekR']+ck['cheekL'])/2,f,1.0),'corner':Z.events((ck['cornR']+ck['cornL'])/2,f,1.5)}
    sm={k:Z.smooth(v,7) for k,v in {**c,'yaw':q['yaw'],'pit':q['pit'],'rol':q['rol']}.items()}; hs=np.sqrt(sum((np.gradient(sm[k])*f)**2 for k in ('yaw','pit','rol')))
    for nm,m in (('talk',talk),('rest',~talk)):
        T=m.sum()/f
        if T<1.5: continue
        r={'secs':T}; at=lambda ev:[x for x in ev if m[min(n-1,int(x[0]*f))]]
        r['blinks']=len(at(b)); r['blink_down']=[x[1] for x in at(b)]; r['blink_shut']=[x[2] for x in at(b)]; r['blink_up']=[x[3] for x in at(b)]; r['blink_depth']=[x[4] for x in at(b)]
        l=at(both); r['looks']=len(l); r['look_size']=[x[1] for x in l]; tt=[x[0] for x in both]; r['hold']=[tt[i+1]-tt[i] for i in range(len(tt)-1) if m[min(n-1,int(tt[i]*f))]]
        for k,e in E.items(): a=at(e); r[k+'_n']=len(a); r[k+'_mm']=[abs(x[1]) for x in a]; r[k+'_up']=[x[2] for x in a]; r[k+'_down']=[x[3] for x in a]
        r['gap95']=float(np.percentile(c['gap'][m],95)); r['gap_speed95']=float(np.percentile(np.abs(np.gradient(sm['gap'])*f)[m],95)); r['chin95']=float(np.percentile(c['chin'][m],95)-np.percentile(c['chin'],2)); r['width_range']=float(np.percentile(c['width'][m],95)-np.percentile(c['width'][m],5)); r['corner_range']=float(np.percentile(c['cornR'][m],95)-np.percentile(c['cornR'][m],5))
        r['opens']=len([1 for p in find_peaks(sm['gap'],prominence=1.5)[0] if m[p]])/T
        dif=lambda a,b:(a-np.median(a))-(b-np.median(b)); r['asym_brow']=float(np.percentile(np.abs(dif(brow['browOutR'],brow['browOutL']))[m],90)); r['asym_corner']=float(np.percentile(np.abs(dif(ck['cornR'],ck['cornL']))[m],90)); r['asym_lid']=float(np.percentile(np.abs(dif(ck['lidR'],ck['lidL']))[m&~nb],90)) if (m&~nb).any() else None
        r['ala_range']=float(np.percentile(ck['ala'][m],95)-np.percentile(ck['ala'][m],5)); r['cheek_range']=float(np.percentile(((ck['cheekR']+ck['cheekL'])/2)[m],95)-np.percentile(((ck['cheekR']+ck['cheekL'])/2)[m],5)); r['lid_open_range']=float(np.percentile(((c['lidR']+c['lidL'])/2)[m&~nb],95)-np.percentile(((c['lidR']+c['lidL'])/2)[m&~nb],5)) if (m&~nb).sum()>5 else None
        r['yaw_range']=float(np.percentile(q['yaw'][m],95)-np.percentile(q['yaw'][m],5)); r['pit_range']=float(np.percentile(q['pit'][m],95)-np.percentile(q['pit'][m],5)); r['rol_range']=float(np.percentile(q['rol'][m],95)-np.percentile(q['rol'][m],5)); r['head_speed_med']=float(np.median(hs[m])); r['head_speed95']=float(np.percentile(hs[m],95)); r['head_still']=float((hs[m]<1.5).mean())
        # how long a whole face stands still: no brow, cheek, corner, lid or knit moving faster than 1 mm a second
        sp=np.max([np.abs(np.gradient(Z.smooth(v,9))*f) for v in (bi,bo,brow['knit'],(ck['cheekR']+ck['cheekL'])/2,(ck['cornR']+ck['cornL'])/2)],0); r['face_still']=float((sp[m]<1.0).mean()); run=best_=0
        for i in range(n):
            run=run+1 if (sp[i]<1.0 and m[i]) else 0; best_=max(best_,run)
        r['still_longest']=best_/f; R[nm]=r
    R['name']=q['name']; R['found']=float(q['ok'].mean()); return R
def pool(L,nm):
    L=[x[nm] for x in L if nm in x]
    if not L: return None
    T=sum(x['secs'] for x in L); cat=lambda k:np.concatenate([np.array(x[k],float) for x in L]) if any(len(x[k]) for x in L) else np.array([np.nan]); w=lambda k:float(np.average([x[k] for x in L if x[k] is not None],weights=[x['secs'] for x in L if x[k] is not None])); q=lambda k,p=(25,50,75):tuple(np.round(np.nanpercentile(cat(k),p),2))
    o={'faces':len(L),'secs':round(T,1),'blinks a minute':round(sum(x['blinks'] for x in L)/T*60,1),'blink down s':q('blink_down'),'shut s':q('blink_shut'),'up s':q('blink_up'),'looks a minute':round(sum(x['looks'] for x in L)/T*60,1),'look size deg':q('look_size'),'hold s':q('hold')}
    for k in ('brow inner','brow outer','knit','cheek','corner'): o[k+' moves per 10 s']=round(sum(x[k+'_n'] for x in L)/T*10,1); o[k+' size mm']=q(k+'_mm'); o[k+' time in s']=q(k+'_up')
    for k in ('gap95','gap_speed95','opens','width_range','corner_range','asym_brow','asym_corner','asym_lid','ala_range','cheek_range','lid_open_range','yaw_range','pit_range','rol_range','head_speed_med','head_speed95','head_still','face_still','still_longest'): o[k]=round(w(k),2)
    return o
if __name__=='__main__':
    out={}
    for a in sys.argv[1:]:
        g,fs=a.split('='); L=[one('npz/'+x+'.npz') for x in fs.split(',')]; out[g]={'each':L,'talk':pool(L,'talk'),'rest':pool(L,'rest')}
    json.dump(out,open('table.json','w'),default=float); K=[]
    cols=[(g,n) for g in out for n in ('talk','rest') if out[g][n]]
    for g,n in cols:
        for k in out[g][n]:
            if k not in K: K.append(k)
    print('measure'.ljust(26)+' | '.join((g+' '+n).ljust(22) for g,n in cols))
    for k in K: print(k.ljust(26)+' | '.join(str(out[g][n].get(k,'')).replace('np.float64(','').replace('(','').replace(')','').ljust(22) for g,n in cols))
