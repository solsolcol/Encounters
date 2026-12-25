# filmit4.sh: the four endings with the build this job has put together, both screens; then three strips for the judge and fourteen for my own eyes (the ones as they are from /workspace/base/e5c4)
W=$PWD; . /root/env.sh; export PHONES=2 DESKS=2; echo "dist $ENC_DIST"; ls $ENC_DIST/assets/e5c4.*.js; bash tools/gpu/recall.sh $FARM_OUT/films e5c4:endD e5c4:endB e5c4:endC e5c4:endA; echo RECALL $? $(date -u +%H:%M:%S)
export NEWJ=$FARM_OUT/films/e5c4; cd $FARM_OUT && /root/mp/bin/python3 $W/farm-with/pairs3.py judge11 4111 $W/farm-with/moments4.txt && /root/mp/bin/python3 $W/farm-with/pairs3.py eyes11 4112 $W/farm-with/moments5.txt; ls judge11 eyes11 | wc -l; python3 -c "
import zipfile,glob
z=zipfile.ZipFile('judge11.zip','w',zipfile.ZIP_STORED)
for f in sorted(glob.glob('judge11/*.jpg')+glob.glob('eyes11/*.jpg')): z.write(f)
z.write('judge11.key.json'); z.write('eyes11.key.json'); z.close()"; ls -la $FARM_OUT/judge11.zip
