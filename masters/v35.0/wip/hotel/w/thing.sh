#!/bin/bash
# thing.sh: THE THING AND HIS BREATH alone, over the tip my tree stands on: OUT/thing.diff (my larger piece is put aside in w/parts.big and laid back afterwards)
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; B=$S/ag/hotel/w/parts.big; cd $S/ag/hotel/tree; P=masters/v31.0/parts
git reset -q -- masters tools/net/allow 2>/dev/null || true; for f in $(git diff --name-only HEAD -- $P); do rm -f $f; git show HEAD:$f > $f; done; rm -f $P/b_worldx_smoke.js; cp $B/b_worldx_smoke.js $B/c_play.js $P/
python3 - <<'P'
import sys
D='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/'; P=D+'tree/masters/v31.0/parts/'; B=D+'w/parts.big/'
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        if s.count(a)!=1: sys.exit('%s: %d x %r'%(f,s.count(a),a[:140]))
        s=s.replace(a,b)
    open(P+f,'w',encoding='utf-8').write(s)
big=open(B+'b_worldl_light.js',encoding='utf-8').read(); i=big.index("    /* ---------------------------------------------------------------- THE SAME LIGHT, READ ON THE PROCESSOR"); j=big.index("    /* what stays of a look's own even light, over each place's share:"); cube=big[i:j]
ed('b_worldl_light.js',[
 ("      uLH: { value: rlV4(2) } };","      uLH: { value: rlV4(2) },\n      /* his breath as it goes by (b_worldx_smoke.js breathLight): x, y, z, strength */\n      uBR: { value: new THREE.Vector4(0, 0, 0, 0) } };"),
 ("uLH[2], uPL[2]; uniform vec3 uLC;","uLH[2], uPL[2], uBR; uniform vec3 uLC;"),
 ("    rE /= 1.0 + max(rE.r, max(rE.g, rE.b)) * uRLp.w;","    if (uBR.w > 0.0) { vec3 L = uBR.xyz - vRLp; float d2 = dot(L, L); rE += vec3(1.0, 0.62, 0.20) * (uBR.w * max(0.0, dot(rn, L) * inversesqrt(d2 + 1e-4)) / (d2 + 0.09)) * smoothstep(7.0, 2.0, d2); }\\n    rE /= 1.0 + max(rE.r, max(rE.g, rE.b)) * uRLp.w;"),
  ("    function rlTick(at) { if (!RLP.on) return;",big[big.index('    function rlTick(at) { {'):big.index('      if (!RLP.on) return; ',big.index('    function rlTick(at) { {'))]+"      if (!RLP.on) return; if (!SV.gw || !SV.gw.visible) RLU.uBR.value.w = 0;"),
 ("if (!V) { T[i].value = rlNo; continue; } T[i].value = V.tex; W[i] = 1;","RLNOW[i] = V || null; if (!V) { T[i].value = rlNo; continue; } T[i].value = V.tex; W[i] = 1;"),
 ("    /* what stays of a look's own even light, over each place's share:",cube+"    /* what stays of a look's own even light, over each place's share:")])
ed('b_world.js',[("plantAside, chairB, lightTable,","plantAside, chairB, lightTable, lightCube, wallNear,")])
P
git diff --quiet HEAD -- $P/c_yfilm.js $P/z_shots.js $P/z_tail.js || { echo 'STOP: a file of DIR3s is changed'; exit 1; }
grep -q 'mGlass.depthWrite' $P/b_worldl_light.js || { echo 'STOP: the glass is not in it'; exit 1; }
$S/ag/hotel/w/asm.sh; git add -N $P tools/net/allow/e5c3-thing.json 2>/dev/null; git diff --binary HEAD -- $P src/chapters/e5/e5c3.js docs/inventory/allow.json tools/net/allow/e5c3-thing.json > $S/ag/hotel/OUT/thing.diff; git diff --stat HEAD -- $P src/chapters docs/inventory tools/net/allow | cat; wc -c < $S/ag/hotel/OUT/thing.diff; cp src/chapters/e5/e5c3.js $S/ag/hotel/w/thing.e5c3.js
# my larger piece laid back
git reset -q -- masters tools/net/allow 2>/dev/null || true; for f in $(ls $B); do cmp -s $B/$f $P/$f || { rm -f $P/$f; cp $B/$f $P/$f; }; done; $S/ag/hotel/w/asm.sh | head -1 | cut -c1-60
