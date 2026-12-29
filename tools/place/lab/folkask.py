import subprocess,sys,json
# folkask.py <tag>: moments with people in them, at several values, on the farm: one sheet each
S='/tmp/enc-place/'; tag=sys.argv[1]
M={'ch1':['opening=9.6','opening=26'],'ch3':['opening=12','opening=34','A=8','play=1'],'ch4':['A=12'],'e2c1':['opening=8','opening=40','A=10','play=1'],'e2c2':['opening=9','opening=22','play=1'],'e2c3':['opening=10','C=9'],'e2c4':['opening=9','A=12'],'e2c5':['opening=22','A=12','play=1'],'e3c1':['opening=22','A=12','play=1'],'e3c2':['opening=9','A=12','play=1'],'e3c3':['opening=22','A=12','play=1'],'e3c4':['opening=22','A=12','play=1'],'e3c5':['opening=22','A=12','play=1'],'e5c1':['opening=22','A=12','play=1'],'e5c2':['opening=22','A=12','play=1'],'e5c3':['opening=22','A=12','play=1'],'e5c4':['opening=22','A=12','play=1']}
V=["live","new","folk5:{\"folk\":0.5}","folk2:{\"folk\":0.2}"]
if len(sys.argv)>2: M={k:M[k] for k in sys.argv[2:]}
A=[]
for c,W in M.items():
    q='; '.join('ENC_DIST=dist node tools/place/bracket.mjs %s $FARM_OUT/%s-%s %s %s 2>&1 | tail -n 6'%(c,c,w.replace('=','-'),w,' '.join("'\\''"+v+"'\\''" for v in V)) for w in W)
    A+=['%s %s'%(tag,c),"bash -c '%s'"%q]
subprocess.Popen(['python3','-I','tools/farm/farm.py','ask',*A,'--by','MAIN','--mins','30','--most','18'],cwd='/home/user/Encounters',stdout=open(S+'farm-%s.log'%tag,'w'),stderr=subprocess.STDOUT,start_new_session=True)
