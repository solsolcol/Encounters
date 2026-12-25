cd /root/pla; . env.sh; mkdir -p distd; [ -d distd/assets ] || cp -al distt/. distd/; python3 - <<'E'
import glob,os
s=open('/root/pla/out/game.js').read(); import re
i=s.index('told: (X'); j=s.index('cur: ',i); s=s[:j]+"hl: X2.hl ? [X2.hl.px, X2.hl.pz, X2.hl.hx, X2.hl.hz, X2.hl.x, X2.hl.z].map((v) => Math.round(v * 1e3) / 1e3) : null, " .replace('X2',re.search(r'told: \((\w+)\)',s[i:i+40]).group(1))+s[j:]
g=glob.glob('/root/pla/distd/assets/game.*.js')[0]; open(g+'.n','w').write(s); os.replace(g+'.n',g); print(s[i:i+300])
E
cd tip; export LEAN=/workspace/lp/lightpanda ENC_DIST=/root/pla/distd; TRY=people timeout 45 node tools/filmcheck/see.mjs e3c3 trance 6.75 7.0 "Object.entries(window.__enc.people().who).filter(([k,v]) => v && v.cur === 'Walking').map(([k,v]) => k + ' ' + JSON.stringify([v.hl, v.soft, v.ease, v.speed])).join(' ; ')" 2>&1 | cut -c1-600 | tail -9