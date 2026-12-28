import cv2, json
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a/'
K=json.load(open(D+'judge-N/KEY.json')); R=[]
for n in sorted(K):
    m=cv2.imread(D+'judge-N/for-judge/pairs/'+n); h=m.shape[0]; half=(h-14)//2; y=m[:half] if K[n]['new']=='X' else m[half+14:]; R.append(y); print(n,K[n]['new'],y.shape)
w=min(r.shape[1] for r in R); cv2.imwrite(D+'pk5/Lnew.jpg',__import__('numpy').vstack([r[:,:w] for r in R]),[1,90])
