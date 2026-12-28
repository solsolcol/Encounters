# net.sh <key> · the net on this chapter with the camera's layer: what differs, kind by kind
k=$1; O=${FARM_OUT:-/tmp/out}; mkdir -p $O; timeout 1500 node tools/net/net.mjs check $k --all --jobs 2 > $O/$k-net.txt 2>&1; echo "NET $k: exit $? · $(tail -n 1 $O/$k-net.txt | cut -c1-200)"; grep -v INVENTORY $O/$k-net.txt | cut -c1-230 | head -60
