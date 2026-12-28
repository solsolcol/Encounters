cd /root/pla; . env.sh; cat > mkd.py <<'E'
# mkd.py : distd's engine = out/game.js with what is inside each body told as well (for looking, never shipped)
import glob,os,re
s=open('/root/pla/out/game.js').read(); i=s.index('told: (X'); v=re.search(r'told: \((\w+)\)',s[i:i+40]).group(1); j=s.index('cur: ',i)
s=s[:j]+"hl: X2.hl ? [X2.hl.px, X2.hl.pz].map((v) => Math.round(v * 1e3) / 1e3) : null, gp: [X2.group.position.x, X2.group.position.z, X2.group.rotation.y], mine: !!X2.own, ft: X2.feet ? X2.feet.f.map((f) => [f.x, f.z, f.ox, f.oz, +f.down, +f.own, f.u, f.oh].map((v) => Math.round(v * 1e3) / 1e3)) : null, ftt: X2.feet ? [X2.feet.turn, X2.feet.sh, X2.feet.side, X2.con ? X2.con.map(Number) : null] : null, cutt: X2.cut, pcc: X2.pc ? { ...X2.pc } : null, ".replace('X2',v)+s[j:]
g=glob.glob('/root/pla/distd/assets/game.*.js')[0]; open(g+'.n','w').write(s); os.replace(g+'.n',g)
E
python3 mkd.py; cat > seex.sh <<'E'
#!/bin/bash
# seex.sh <chapter> <film> <from> <to> <who> "<js of v (told), L (their body)>" [every]: anything inside the library, picture by picture
. /root/pla/env.sh; cd /root/pla/tip; export LEAN=/workspace/lp/lightpanda ENC_DIST=/root/pla/distd
TRY=people timeout 52 node tools/filmcheck/see.mjs $1 $2 $3 $4 "(() => { const L = W['$5'], Z = Object.entries(window.__enc.people().who).filter(([k, v]) => v && v.seen).map(([k, v]) => [Math.hypot(v.gp[0] - L.group.position.x, v.gp[1] - L.group.position.z), k, v]).sort((a, b) => a[0] - b[0])[0]; const v = Z && Z[2]; return v ? ($6) : 'unseen'; })()" ${7:-1}
E
chmod +x seex.sh; ./seex.sh e4c4 endA 13.8 14.05 amma "JSON.stringify([v.k, v.cutt, v.ft, v.ftt, v.how, v.speed])" | cut -c1-420; tail -n 1 out/tpc.log | cut -c1-30