F=src/chapters/e4/e4c4.js; A='const LOST_RING = [[0.62, -0.02], [-0.64, 0.04], [0.30, 0.68], [-0.36, 0.62], [0.54, -0.44], [-0.40, -0.52], [0.02, 0.90]];'; mkdir -p /root/move/films/lost
mk() { python3 - "$1" "$2" <<'PY'
import sys
s=open('src/chapters/e4/e4c4.js',encoding='utf-8').read(); a="const LOST_RING = [[0.62, -0.02], [-0.64, 0.04], [0.30, 0.68], [-0.36, 0.62], [0.54, -0.44], [-0.40, -0.52], [0.02, 0.90]];"
assert s.count(a)==1; open(sys.argv[1],'w',encoding='utf-8').write(s.replace(a,'const LOST_RING = '+sys.argv[2]+';'))
PY
}
mk /tmp/lr2.js "[[0.36, -0.24], [-0.64, 0.04], [0.06, 0.42], [-0.36, 0.62], [0.54, -0.44], [-0.40, -0.52], [-0.20, 0.50]]"; mk /tmp/lr3.js "[[0.34, -0.30], [-0.64, 0.04], [0.00, 0.34], [-0.40, 0.56], [0.54, -0.44], [-0.40, -0.52], [-0.30, 0.42]]"
export OUTW=0 SHOT=400; go() { [ -n "$2" ] && export CHFILE=$2; node tools/gpu/recany.mjs /root/move/films/lost/$1 e4c4:lost; DESK=1 node tools/gpu/recany.mjs /root/move/films/lost/$1 e4c4:lost; }
(ENC_DIST=/root/dist go b0) & (go c28 $PWD/$F) & (go lr2 /tmp/lr2.js) & (go lr3 /tmp/lr3.js); wait; cd /root/move/films; find lost -name page -o -name small | xargs rm -rf; find lost -name '*.mp4' | xargs ls -la
