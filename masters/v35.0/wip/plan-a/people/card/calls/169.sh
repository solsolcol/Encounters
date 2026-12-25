cd /root/pla/run; . ../env.sh; f=$(ls ../dist/assets/e4c5.*.js ../distq/assets/e4c5.*.js 2>/dev/null | head -1); ls -la $f | awk '{print $5,$9}'; grep -c "    const cast = {};" $f; python3 - <<'E'
import json
a="    const cast = {};"; b=a+"\n    if (ctx.lib) { const LIB = ctx.lib.people(THREE, { who: { ton: { P: () => cast.ton, not: ['play'] }, jun: { P: () => cast.jun, not: ['play'] }, pho: { P: () => cast.pho, not: ['play'] } } }); window.__X = { ton: () => LIB.of('ton'), jun: () => LIB.of('jun'), pho: () => LIB.of('pho') }; }"
json.dump([[a,b]],open('e4c5.json','w'))
E
DECL=e4c5.json ONLY=intro ../bg.sh l45 "timeout 300 node lab.mjs e4c5 ../out/n45.json"; for i in $(seq 1 18); do grep -q DONE-BG ../out/l45.log 2>/dev/null && break; sleep 2; done; tail -n 4 ../out/l45.log | cut -c1-240; [ -f ../out/n45.json ] && timeout 15 python3 jolt.py ../out/n45.json | cut -c1-190; for f in ../shoot/fin/*.log; do echo "$f $(stat -c %s $f)"; done