# filmit.sh: my chapter's films with the build this job has put together, then the judge's strips (the ones as they are from /workspace/base/e5c4)
W=$PWD; . /root/env.sh; export PHONES=2 DESKS=2; echo "dist $ENC_DIST"; ls $ENC_DIST/assets/e5c4.*.js; bash tools/gpu/recall.sh $FARM_OUT/films e5c4:endD e5c4:endA e5c4:endC e5c4:endB e5c4:turn e5c4:intro; echo RECALL $? $(date -u +%H:%M:%S)
export NEWJ=$FARM_OUT/films/e5c4; cd $FARM_OUT && /root/mp/bin/python3 $W/farm-with/pairs3.py judge8 2903 $W/farm-with/moments.txt && ls judge8 | wc -l && python3 -c "
import zipfile,glob
z=zipfile.ZipFile('judge8.zip','w',zipfile.ZIP_STORED)
for f in sorted(glob.glob('judge8/*.jpg')): z.write(f)
z.write('judge8.key.json'); z.close()"; ls -la $FARM_OUT/judge8.zip
