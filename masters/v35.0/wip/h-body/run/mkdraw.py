import json,sys
cur=dict(take='Cry_Seated',at=0,back=-3,out=[1,12],turn=[62,50],bend=[-26,-16]); D=[]
def c(n,**k): a=dict(cur); a.update(k); D.append([n,'cheryl','Rest',0,dict(arms=a,leg=0.6,back=1,b=[0,0,2.5,0.6,0,0,0,0,0,0,0,0],hang=27,aside=9,inward=0)])
c('c-now'); c('c-back4',back=4); c('c-back8',back=8); c('c-back8b',back=8,bend=[-18,-8]); c('c-back12b',back=12,bend=[-10,0])
json.dump(D,open('draw1.json','w'))
