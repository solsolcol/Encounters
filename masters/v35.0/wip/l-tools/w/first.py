# first.py <folder of the answers> > the section: the first reading of the twenty chapters, a film a row, the three worst said in words
import json,sys,os,re,collections
D=sys.argv[1]; T={'e4c5':'The House With Nine Prai','e4c4':'The Woman Who Rose From Her Wheelchair','e4c3':'I Finally Found My Answers','e4c2':'Not Every Master Should Be Trusted','e4c1':'The Master I Did Not Know','e3c5':'The Children On My Altar','e3c4':'The Pieces That Answered','e3c3':'The Dance On Buddha Day','e3c2':'The Hands That Moved','e3c1':'The Luck I Went Looking For','e2c5':'The Last Question','e2c4':'The Ghost Cyclist','e2c3':'The Pressure','e2c2':'Nobody There','e2c1':'The Worst Bed','ch5':'The Lesson','ch4':'Back Home','ch3':'The Gathering','ch2':'The Presence','ch1':'The Hell Note'}
LIM={'head':16,'hips':14,'handL':46,'handR':46,'footL':75,'footR':75}; PART={'head':'head','hips':'body','handL':'left hand','handR':'right hand','footL':'left foot','footR':'right foot'}
KN=[('snap','thrown'),('spin','turns'),('buzz','trembles'),('glide','glides'),('pace','too fast'),('lens','lens'),('still','no breath'),('slide','no step'),('wall','in a wall'),('skin','skin in a thing'),('door','in a door'),('apart','too near'),('stoop','bent knees')]
def size(q):
    k=q['kind']; w=q['worst']
    if k=='snap': return w/LIM.get(q['note'],50)
    if k=='spin': return w/180
    if k=='lens': return w/(9 if 'degrees' in q['note'] else 0.25 if 'way' in q['note'] else 9)
    if k=='wall': return 2+w/6
    if k in('skin','door'): return 1+w/25
    if k=='pace': return 2*w/1.8
    if k=='glide': return 2+2*w
    if k=='still': return w/4
    if k=='slide': return w
    if k=='apart': return 5
    if k=='stoop': return w/40
    if k=='buzz': return w/6
    return 1
def word(f,q,also):
    k=q['kind']; w=q['worst']; who=q['who']; n=q['note']; at='%s %.1f s'%(f,q['t0']); ps=q['n']; dur='' if q['t1']-q['t0']<0.4 else ' (to %.1f s)'%q['t1']; hid=', out of sight' if q.get('seen')==0 else ''; tk=' in `%s`'%q['take'].split('|')[-2 if q['take'].count('|')>1 else -1] if q.get('take') and ' and ' not in str(q['take']) else ''
    if k=='snap': s='%s: %s goes %d cm out of its way in one picture%s'%(who,PART.get(n,n),round(w/10),tk) if w>=10 else ''
    elif k=='spin': s='%s turns %d degrees in one picture%s'%(who,round(w/30),tk)
    elif k=='lens': s='the lens '+('turns off by %d degrees a second in one picture'%w if 'look' in n else 'sets off or stops at %.1f m/s in one picture'%w if 'way' in n else 'jumps its zoom by %d degrees in one picture'%w)
    elif k=='still': s='his eyes stand dead still for %.1f s'%w
    elif k=='slide': s='he goes %.1f m/s over the ground and no step in it'%w
    elif k=='pace': s=('his eyes go' if 'own eyes' in who else who+' goes')+' %.1f m/s'%w
    elif k=='glide': s='%s goes %.1f m in a second, the feet still%s'%(who,w,tk)
    elif k=='wall': s='%s stands %d cm into %s%s'%(who,w,n.split('into ')[-1],tk)
    elif k=='skin': s='%d points of %s are inside %s%s'%(w,who,n.split('inside ')[-1],tk)
    elif k=='door': s='%s is in %s as it stands'%(who,n)
    elif k=='apart': s='%s stand %.2f m apart'%(who,w)
    elif k=='stoop': s='%s stands on knees bent %d degrees%s'%(who,w,tk)
    elif k=='buzz': s='%s trembles (%s, %d mm)%s'%(who,PART.get(n,n),w,tk)
    else: s='%s %s %s'%(k,who,w)
    return at+dur+': '+s+hid
out=[]; tot=collections.Counter(); rows=[]
order=[c for c in T if os.path.exists(D+'/o-%s.json'%c)]
for c in order:
    d=json.load(open(D+'/o-%s.json'%c))['films']; p=json.load(open(D+'/o-%s-phone.json'%c))['films'] if os.path.exists(D+'/o-%s-phone.json'%c) else {}
    A=[(f,q) for f in d for q in d[f].get('faults',[])]; K=collections.Counter(q['kind'] for f,q in A); np=sum(len(p[f].get('faults',[])) for f in p); rows.append((c,len(d),sum(d[f].get('secs',0) for f in d),len(A),np,sum(1 for f,q in A if q.get('seen')==0),K)); tot.update(K)
    out.append('\n### %s, %s: %d faults (%d on the phone\'s frame%s)\n'%(c,T[c],len(A),np,', %d of them out of sight as it is shot now'%rows[-1][5] if rows[-1][5] else ''))
    out.append('| film | s | faults | what they are |\n|---|---|---|---|')
    for f in d:
        k=collections.Counter(q['kind'] for q in d[f].get('faults',[])); out.append('| %s | %d | %d | %s |'%(f,round(d[f].get('secs',0)),sum(k.values()),', '.join('%s %d'%(b,k[a]) for a,b in KN if k[a]) or ('none' if d[f].get('read') else 'none (nobody in it)')))
    # the three worst: one a person and film, seen first
    W=[]; had=set()
    for f,q in sorted(A,key=lambda e:-(size(e[1])*(1 if e[1].get('seen') else 0.1))):
        key=(q['who'],f) if q['kind'] not in('lens',) else ('lens',f)
        fam=(q['who'] if q['kind']!='lens' else 'lens',q['kind'] if q['kind'] not in('snap','spin') else 'snap')
        if key in had or sum(1 for h in had if h==fam)>0: continue
        had.add(key); had.add(fam); W.append(word(f,q,0))
        if len(W)==3: break
    if W: out.append('\nThe worst: '+'; '.join(W)+'.')
head=['| chapter | films | minutes | faults, desktop | phone | out of sight | thrown | turns | lens | no breath | no step | glides, too fast | in things, doors | too near | trembles, bent |','|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|']
for c,n,s,a,ph,un,K in rows: head.append('| %s | %d | %.1f | **%d** | %d | %d | %s |'%(c,n,s/60,a,ph,un,' | '.join(str(x or '') for x in (K['snap'],K['spin'],K['lens'],K['still'],K['slide'],K['glide']+K['pace'],K['wall']+K['skin']+K['door'],K['apart'],K['buzz']+K['stoop']))))
print('\n'.join(head)); print('\nALL: %d films, %.0f minutes, **%d faults**: %s.'%(sum(r[1] for r in rows),sum(r[2] for r in rows)/60,sum(r[3] for r in rows),', '.join('%s %d'%(b,tot[a]) for a,b in KN if tot[a]))); print('\n'.join(out))
