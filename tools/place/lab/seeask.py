import subprocess,sys
# seeask.py <tag> new|old [desk] [chapters...]: pictures of the pushed build; old: everything of src/place off
tag,mode=sys.argv[1:3]; desk='desk' in sys.argv; K=[a for a in sys.argv[3:] if a!='desk'] or 'ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e4c1 e4c2 e4c3 e4c4 e4c5 e5c1 e5c2 e5c3 e5c4'.split(); A=[]
W={'ch1':'opening=10,26,40 B=8 play=1','ch3':'opening=12,34 A=8 play=1','e2c1':'opening=8,40 A=10 play=1','e2c3':'opening=10,36 C=9 play=1','e4c3':'opening=9,22 A=30 play=1','e4c5':'opening=9,22 A=12 play=1'}
for c in K:
    w=W.get(c,'opening=9,22 A=12 play=1'); A+=['%s %s'%(tag,c),"bash -c '%s%smkdir -p $FARM_OUT/%s; ENC_DIST=dist node tools/place/see.mjs %s $FARM_OUT/%s %s > $FARM_OUT/%s/log.txt 2>&1; grep -h \"PAGEERROR\\|CONSOLE\\|BROKEN\\|DONE\" $FARM_OUT/%s/log.txt | tail -n 3'"%('export DESK=1; ' if desk else '','export OPTQ=place:0; ' if mode=='old' else '',c,c,c,w,c,c)]
subprocess.Popen(['python3','-I','tools/farm/farm.py','ask',*A,'--by','MAIN','--mins','25','--most','18'],cwd='/home/user/Encounters',stdout=open('/tmp/enc-place/farm-%s.log'%tag,'w'),stderr=subprocess.STDOUT,start_new_session=True)
