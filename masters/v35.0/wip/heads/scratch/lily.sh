cd /tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree; export PY=/home/user/mpenv/bin/python ENC_DEPS=/home/user/deps FACE_ND=/home/user/deps; T=$(mktemp -d); W=cheekPuff,jawLeft,jawRight,mouthLeft,mouthRight,foldNaso,foldCrow,foldNose,foldUnder,foldChin; f=p53lilyhf; set -e
$PY -c "import json,gzip;json.dump(json.load(gzip.open('masters/v34.0/faces/data/e5c4-moments.json.gz'))['lily'],open('$T/lily.json','w'))"
node tools/face/mouthnew.mjs ../nine/$f.glb $T/$f.glb $T/lily.json --show=2.9 --low=1.0 --quiet
$PY tools/face/eyewhole.py $T/$f.glb $T/$f.eye --eyes="$($PY -c "import json;print(json.dumps(json.load(open('masters/v32.0/people/eyes.json'))['lily']))")"; mv $T/$f.eye $T/$f.glb
$PY tools/face/necktone.py $T/$f.glb $T/$f.neck; mv $T/$f.neck $T/$f.glb
sh masters/v32.0/people/mend.sh $T/$f.glb; $PY tools/face/jawties.py $T/$f.glb $T/$f.jaw; mv $T/$f.jaw $T/$f.glb; node tools/face/listpack.mjs $T/$f.glb ../final3/$f.glb --without=$W; rm -rf $T; echo LILY_DONE
