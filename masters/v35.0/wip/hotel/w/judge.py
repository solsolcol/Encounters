#!/usr/bin/env python3
"""judge.py <folder with lab0/<n> and lab5/<n>> <n>: OUT/judge/NN-<phone|desktop>-X.jpg and -Y.jpg, the same moment before and after, shuffled; the key in OUT/judge-key.json"""
import sys,os,random,shutil,json,glob
S='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/OUT'; A,n=sys.argv[1],sys.argv[2]; O=S+'/judge'; shutil.rmtree(O,ignore_errors=True); os.makedirs(O); R=random.SystemRandom(); K={}
P=[os.path.basename(f) for f in sorted(glob.glob(f'{A}/lab5/{n}/*.jpg')) if os.path.exists(f'{A}/lab0/{n}/'+os.path.basename(f))]; R.shuffle(P)
for i,f in enumerate(P):
    name,k=f[:-4].rsplit('-',1); q='%02d-%s'%(i+1,{'p':'phone','d':'desktop'}[k]); new=R.random()<0.5
    for L,side in (('X','lab5' if new else 'lab0'),('Y','lab0' if new else 'lab5')): shutil.copy(f'{A}/{side}/{n}/{f}',f'{O}/{q}-{L}.jpg')
    film,t=name.rsplit('_',1); K[q]={'after':'X' if new else 'Y','film':film,'second':float(t)}
json.dump(K,open(S+'/judge-key.json','w'),indent=1); print(len(P),'pairs')
