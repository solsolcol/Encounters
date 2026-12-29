import subprocess,sys
# lookask.py <tag> [chapters]: every chapter's moments, live and three characters of light, each at the brightness of live
S='/tmp/enc-place/'; tag=sys.argv[1]; D=['opening=9','opening=22','A=12','play=1']
M={'ch1':['opening=9.6','opening=26','B=8','play=1'],'ch2':['opening=22','B=6','play=1'],'ch3':['opening=12','opening=34','A=8','play=1'],'ch4':D,'e2c1':['opening=8','opening=40','A=10','play=1'],'e2c2':['opening=22','A=12','play=1'],'e2c3':['opening=10','opening=36','C=9','play=1']}
C='ch1 ch2 ch3 ch4 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e5c1 e5c2 e5c3 e5c4'.split()
V=['live','soft:{"ao":1,"floor":0.5,"lee":0.55}','mid:{"ao":0.6,"floor":0.7,"lee":0.75}','glow:{"ao":0.3,"floor":0.9,"lee":1}']; A=[]
for c in sys.argv[2:] or C:
    q='; '.join('AUTO=1.04 ENC_DIST=dist node tools/place/bracket.mjs %s $FARM_OUT/%s-%s %s %s 2>&1 | tail -n 5'%(c,c,w.replace('=','-'),w,' '.join("'\\''"+v+"'\\''" for v in V)) for w in M.get(c,D))
    A+=['%s %s'%(tag,c),"bash -c '%s'"%q]
subprocess.Popen(['python3','-I','tools/farm/farm.py','ask',*A,'--by','MAIN','--mins','35','--most','18'],cwd='/home/user/Encounters',stdout=open(S+'farm-%s.log'%tag,'w'),stderr=subprocess.STDOUT,start_new_session=True)
