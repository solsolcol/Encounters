import subprocess,sys
S='/tmp/enc-place/'; tag=sys.argv[1]; C=sys.argv[2:] or 'ch1 ch2 ch3 ch4 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e5c1 e5c2 e5c3 e5c4'.split(); A=[]
for c in C: A+=['%s %s'%(tag,c),"bash -c 'ENC_DIST=dist SHEET=$FARM_OUT/%s.jpg node tools/place/rooms.mjs %s $FARM_OUT/shine_%s.bin 2>&1 | tail -n 24'"%(c,c,c)]
subprocess.Popen(['python3','-I','tools/farm/farm.py','ask',*A,'--by','MAIN','--mins','35','--most','18'],cwd='/home/user/Encounters',stdout=open(S+'farm-%s.log'%tag,'w'),stderr=subprocess.STDOUT,start_new_session=True)
