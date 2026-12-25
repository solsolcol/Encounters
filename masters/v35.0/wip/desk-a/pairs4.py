# pairs4.py : the taxi, live (its row out of judge-T2, build 241's look) beside the fourth form, shuffled
import cv2,json,os,random,shutil,numpy as np
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a/'; R=random.Random(9127)
K=json.load(open(D+'judge-T2/KEY.json')); N={'his window, phone':'n-wp','the driver, phone':'n-dp','his window, desktop':'n-wd','the driver, desktop':'n-dd'}; O=D+'judge-U'; shutil.rmtree(O,ignore_errors=True); os.makedirs(O+'/for-judge/pairs'); L=list(K); R.shuffle(L); key={}
for i,n in enumerate(L,1):
    k=K[n]; m=cv2.imread(D+'judge-T2/for-judge/pairs/'+n); h=(m.shape[0]-14)//2; old=m[:h] if k['new']=='X' else m[h+14:h+14+h]; new=cv2.imread(D+'pk6/'+N[k['what']]+'.jpg'); print(k['what'],old.shape,new.shape)
    if new.shape!=old.shape: new=cv2.resize(new,(old.shape[1],old.shape[0]),interpolation=cv2.INTER_AREA)
    x=R.random()<0.5; a,b=(new,old) if x else (old,new); f='%02d-%s.jpg'%(i,k['screen']); cv2.imwrite(O+'/for-judge/pairs/'+f,np.vstack([a,np.full((14,a.shape[1],3),255,np.uint8),b]),[1,90]); key[f]=dict(k,new='X' if x else 'Y')
json.dump(key,open(O+'/KEY.json','w'),indent=1); shutil.copy(D+'judge-T2/for-judge/BRIEF.md',O+'/for-judge/BRIEF.md'); print(key)
