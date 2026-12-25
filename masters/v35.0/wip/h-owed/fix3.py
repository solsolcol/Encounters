import sys,os
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# two of these run at once now, so whichever comes first makes things ready and the other waits for it
rep('ready() { # the build','ready() { ( flock 8; ready0 ) 8> $O/ready.lock; }\nready0() { # the build')
rep("rm -f /root/jobs/5[0-4]-owed-?.sh; echo","rm -f /root/jobs/5?-owed-?.sh; echo")
rep('for j in a b c d e; do later $j 5$(( $(printf \'%d\' "\'$j") - 97 ))-owed-$j.sh; done','later a 50-owed-a.sh; later d 51-owed-d.sh; later e 52-owed-e.sh')
rep('cat $R/summary.txt; say OWED_$J DONE; }','cat $R/summary.txt; case $J in a) later b 53-owed-b.sh;; b) later c 54-owed-c.sh;; esac; say OWED_$J DONE; }')
rep('say "the nights once more, at the question"; exit 0; fi','later b 53-owed-b.sh; say "the nights once more, at the question"; exit 0; fi')
i=s.index('   mkdir -p $R/road-phone'); j=s.index('   until [ $(ls $N/*/at 2>/dev/null | wc -l) = 3 ]',i)
s=s[:i]+'''   mkdir -p $R/road-phone $R/road-desk $R/hands; (OUT=$R/road-phone HIDE=1 VIEWS=$VW run 420 road-phone node tools/probes/e5c4road.mjs) & A1=$!; (OUT=$R/road-desk DESK=1 HIDE=1 VIEWS=$VW run 420 road-desk node tools/probes/e5c4road.mjs) & A2=$!
   (OUT=$R/hands run 150 hands-pictures node tools/gpu/owedhands.mjs; CH=e5c2 PHASES=safe WHO=darren N=6 NAMES=1 OUT=$R/hands/joints.json run 150 hands-joints node tools/probes/jointscan.mjs; HANDS=1 PHASES=safe N=6 run 200 hands-skin node tools/probes/e5c2bench.mjs) & A3=$!
   (WALK_ONLY=$W1 run 500 walk-1 node walktest.mjs) & A4=$!; (WALK_ONLY=$W2 run 500 walk-2 node walktest.mjs) & A5=$!; wait $A1 $A2 $A3 $A4 $A5; say "the road, the hands and the walks are done"
'''+s[j:]
rep('W1=ch3,e2c1,e2c2,e2c3,e2c4,e2c5; W2=e3c1,e3c2,e3c3,e3c4,e3c5,e4c1,e4c2,e4c3,e4c4,e4c5,e5c1,e5c2,e5c3,e5c4,e5c5','W1=ch3,e2c1,e2c2,e2c3,e2c4,e2c5,e3c1,e3c2,e3c3,e3c4,e3c5; W2=e4c1,e4c2,e4c3,e4c4,e4c5,e5c1,e5c2,e5c3,e5c4,e5c5')
i=s.index('if [ ! -f $R/walked ]; then'); j=s.index('touch $R/walked; fi\n',i)+len('touch $R/walked; fi\n'); s=s[:i]+'\n'+s[j:]
rep('then later b 51-owed-b.sh; say "the nights are','then later b 53-owed-b.sh; say "the nights are')
rep('later a 50-owed-a.sh; later b 51-owed-b.sh; say "cut off','later a 50-owed-a.sh; say "cut off')
rep('{ sleep 15; later c 52-owed-c.sh; exit 0; }','{ sleep 5; later c 54-owed-c.sh; exit 0; }')
rep('[ -f $O/ready ] || exit 0; mkdir -p $R; cd $P; run $(','ready || exit 0; mkdir -p $R; cd $P; echo "pages of other jobs open as it began: $(ps aux | grep -c \'[t]ype=renderer\')" >> $R/summary.txt; run $(')
rep('later c 88-owed-c.sh','later c 59-owed-c.sh')
rep('d) [ -f $O/ready ] || exit 0;','d) ready || exit 0;'); rep('e) [ -f $O/ready ] || exit 0;','e) ready || exit 0;')
rep('(OUT=$R/bag/up CTX=phone ONLY=inv SIZES=320x553,360x650,384x650,375x553,384x704,360x780,390x844,412x785,430x932 run 560 bag-upright $W) &','(OUT=$R/bag/up1 CTX=phone ONLY=inv SIZES=320x553,360x650,384x650 run 560 bag-upright-1 $W) & (OUT=$R/bag/up2 CTX=phone ONLY=inv SIZES=375x553,384x704,360x780 run 560 bag-upright-2 $W) & (OUT=$R/bag/up3 CTX=phone ONLY=inv SIZES=390x844,412x785,430x932 run 560 bag-upright-3 $W) &')
rep('#   a  the finale','# (the machine has six lanes since 17:46 UTC and two of them take these: a, d and e go in at once, a hands over to b and b to c)\n#   a  the finale')
rep('then six chapters walked','every chapter walked'); rep('from the question to their cards; beside them the other fifteen chapters walked','from the question to their cards')
open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('mended')
