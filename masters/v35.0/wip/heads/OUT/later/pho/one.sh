# one.sh <work> : the first half of his face, from his own file
set -e; cd /tmp/claude-0/s/917798009212/scratchpad/ag/heads/pho; T=../tree/tools/face; P=/home/user/mpenv/bin/python; W=$1; rm -rf "$W"; mkdir -p "$W"
node phobody.mjs ../tree/assets/pho.glb 1 body.glb > "$W/body.log" 2>&1; cp body.glb "$W/plain.glb"; $P -I $T/readhead.py body.glb "$W/full.npz" > "$W/read.log"; $P front.py body.glb "$W" >> "$W/read.log"; $P $T/lm.py "$W/front.png" "$W/lm.json" "$W/lm.png" > "$W/lm.log" 2>&1; $P -I $T/to3d.py "$W/full.npz" body.glb "$W/lm.json" "$W/front.log" 1024 0.30 "$W/lm3d.npy" > "$W/headdata.log"
export SHELLTRIS=1000; sh $T/newface.sh pho "$PWD/body.glb" --man --as-delivered --work "$W"
