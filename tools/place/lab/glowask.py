import subprocess,sys
tag=sys.argv[1]; K=sys.argv[2:] or 'ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e4c1 e4c2 e4c3 e4c4 e4c5 e5c1 e5c2 e5c3 e5c4'.split(); A=[]
OUT='g10'
for c in K:
    A+=['%s %s'%(tag,c),"bash -c 'F=\"-O3 -march=native -ffast-math -fopenmp\"; g++ $F tools/place/place.cpp -o /tmp/place; g++ $F tools/place/glow.cpp -o /tmp/glow; O=$FARM_OUT/%s; mkdir -p $O; ENC_DIST=dist timeout 600 node tools/place/colours.mjs %s $O/col.json > $O/col.txt 2>&1; COL=$O/col.json GLOW=/tmp/glow PLACE=/tmp/place ENC_DIST=dist timeout 2400 node --max-old-space-size=11500 --stack-size=4000 tools/place/take.mjs %s /tmp/w > $O/log.txt 2>&1; tail -n 1 $O/col.txt; grep light $O/log.txt | tail -n 2; node tools/place/pack.mjs /tmp/w $O/place_%s.bin; cp /tmp/w/*.json $O/'"%(c,c,c,c)]
subprocess.Popen(['python3','-I','tools/farm/farm.py','ask',*A,'--by','MAIN','--mins','50','--most','18'],cwd='/home/user/Encounters',stdout=open('/tmp/enc-place/farm-%s.log'%tag,'w'),stderr=subprocess.STDOUT,start_new_session=True)
