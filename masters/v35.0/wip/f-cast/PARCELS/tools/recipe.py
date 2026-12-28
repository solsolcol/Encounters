import sys
T=sys.argv[1]; p=T+'/tools/face/herspots.sh'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
one("the lining is drawn back behind the skin (tuck.py), nothing else of the file is touched: her shape,","the lining is drawn back behind the skin (tuck.py), her two eyes, painted 0.8 and 1.5 mm toward her nose, made to look the same way (straight.py), nothing else of the file is touched: her shape,")
one('''(cd "$ND" && node glbspot.mjs "$F" "$W/p55cherylh.glb" sheet="$W/sheet.png" mouth="$W/places.npy"); sh''','''(cd "$ND" && node glbspot.mjs "$F" "$W/one.glb" sheet="$W/sheet.png" mouth="$W/places.npy"); mkdir -p "$W/dump2"; (cd "$ND" && node facedump.mjs "$W/one.glb" "$W/dump2") >> "$W/dump.log" 2>&1
SCALE=$(python3 -c "import json, sys; print(json.load(open(sys.argv[1] + '/index.json')).get('scale') or 0.876)" "$W/dump2") node "$T/faceraw.mjs" "$W/one.glb" "$W/dump2" >> "$W/dump.log" 2>&1; $MP "$T/straight.py" "$W/dump2" "$W/eyes.npy" 0.2; (cd "$ND" && node glbspot.mjs "$W/one.glb" "$W/p55cherylh.glb" face="$W/eyes.npy"); sh''')
open(p,'w',encoding='utf-8').write(s)
p=T+'/masters/v34.0/faces/rig/heads.sh'; s=open(p,encoding='utf-8').read(); one("the lining behind her lips kept behind the skin","the lining behind her lips kept behind the skin, her two eyes looking the same way"); open(p,'w',encoding='utf-8').write(s)
