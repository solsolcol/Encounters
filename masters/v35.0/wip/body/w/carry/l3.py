import json,sys
NINE={'ryan':('Idle_4','Stand_and_Chat'),'jason':('Long_Breathe_and_Look_Around','Talk_with_Hands_Open'),'lily':('Idle_3','Talk_with_Right_Hand_Open'),'desmond':('Hands_Pockets','Talk_with_Hands_Open'),'benny':('Hands_Pockets','Talk_with_Hands_Open'),'rose':('Idle_3','Talk_with_Right_Hand_Open'),'meiling':('Hands_Pockets','Talk_with_Right_Hand_Open'),'ravi':('Idle_3','Stand_and_Chat'),'mala':('Idle_3','Stand_and_Chat')}
A=[]                       # collars and armpits near, today's files
for w,(r,k) in NINE.items():
    for n,t in (('r',r),('t',k)):
        for az in (0,50,-50,180): A.append(dict(name=f'col-{w}-{n}{az:+04d}',who=w,take=t,t=1.6,az=az,at='neck',off=[0,-0.03,0.0],span=.42,el=8))
    for n,t in (('r',r),('t',k)):
        for s,b in ((1,'LeftArm'),(-1,'RightArm')): A.append(dict(name=f'pit-{w}-{n}{b[0]}',who=w,take=t,t=1.6,az=35*s,at=b,off=[-.05*s,-.10,0],span=.5))
json.dump(A,open('/root/body/x/l3.json','w'))
F=[]                       # as the films draw them: whole, from in front, the side and three quarters
for w in ('lily','rose','ryan','jason'):
    for t in (17,49):
        for az in (0,45,90): F.append(dict(name=f'film-{w}-{t}-{az:03d}',who=w,film=1,t=t,az=az,span=1.85))
json.dump(F,open('/root/body/x/l4.json','w')); print(len(A),len(F))
