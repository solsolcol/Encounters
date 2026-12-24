# chapters.py: what each chapter downloads now: every asset it names (its `assets` list and the keys in its code), in MB, and the part of it that is people
import json,re,os,glob
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; R='/home/user/Encounters/'
K=json.load(open(F+'keys.json')); H=json.load(open(F+'heads.json')); sk={k for h in H.values() for k in h['keys']}; out={}
for p in sorted(glob.glob(R+'src/chapters/*.js')+glob.glob(R+'src/chapters/*/*.js')):
    s=open(p,encoding='utf-8').read(); q=set(re.findall(r"'([A-Za-z][A-Za-z0-9_]{1,20})'",s))&set(K); sz=lambda k: os.path.getsize(R+K[k]['file']) if os.path.exists(R+K[k]['file']) else 0
    allk={k:sz(k) for k in q}; pe={k:v for k,v in allk.items() if k in sk}; ch=os.path.basename(p)[:-3]; out[ch]={'mb':sum(allk.values())/1048576,'people_mb':sum(pe.values())/1048576,'n':len(allk),'people':sorted(pe)}
    print(ch.ljust(7),'assets',str(len(allk)).rjust(3),'%6.1f MB'%out[ch]['mb'],'| people files',str(len(pe)).rjust(3),'%5.1f MB'%out[ch]['people_mb'])
json.dump(out,open(F+'chapters.json','w'),indent=1)
