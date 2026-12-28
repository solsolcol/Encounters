cd /root/pla; . env.sh; python3 - <<'E'
import glob,os,re
s=open('/root/pla/out/game.js').read(); i=s.index('told: (X'); v=re.search(r'told: \((\w+)\)',s[i:i+40]).group(1); j=s.index('cur: ',i); s=s[:j]+"hl: X2.hl ? [X2.hl.px, X2.hl.pz].map((v) => Math.round(v * 1e3) / 1e3) : null, gp: [X2.group.position.x, X2.group.position.z, X2.group.rotation.y], mine: !!X2.own, ".replace('X2',v)+s[j:]
g=glob.glob('/root/pla/distd/assets/game.*.js')[0]; open(g+'.n','w').write(s); os.replace(g+'.n',g)
E
cat > seeb.sh <<'E'
#!/bin/bash
# seeb.sh <chapter> <film> <from> <to> <who>: one body as it is and as laid, side by side: hips over the ground, facing of the hips, takes; and what the library says of whoever stands nearest it
. /root/pla/env.sh; cd /root/pla/tip; export LEAN=/workspace/lp/lightpanda ENC_DIST=/root/pla/distd
H="const L = W['$5'], h = (L.hips || (L.bone && L.bone('Hips'))), e = h.matrixWorld.elements, hy = Math.atan2(e[8], e[10]) * 57.3, r = (v) => v.toFixed(3);"
X0="(() => { $H return [r(e[12]), r(e[13]), r(e[14]), hy.toFixed(0), Object.entries(L.w || {}).filter(q => q[1] > 0.004).map(q => q[0].slice(0, 9) + ':' + q[1].toFixed(2)).join(' ') || String(L.cur).slice(0, 12)].join(' '); })()"
X1="(() => { $H const Z = Object.entries(window.__enc.people().who).filter(([k, v]) => v && v.seen).map(([k, v]) => [Math.hypot(v.gp[0] - L.group.position.x, v.gp[1] - L.group.position.z), k, v]).sort((a, b) => a[0] - b[0])[0]; const v = Z && Z[2]; return [r(e[12]), r(e[13]), r(e[14]), hy.toFixed(0)].join(' ') + (v ? ' ' + Z[1] + (v.mine ? '!' : '') + ' v' + v.speed.toFixed(2) + ' hl' + (v.hl || []).join(',') + ' so' + (v.soft || []).map(q => typeof q === 'number' ? q.toFixed(2) : +q).join(',') + ' ea' + (v.ease || []).map(q => q.toFixed(1)).join(',') + ' rt' + v.rate.toFixed(2) + ' own' + v.own.toFixed(1) + ' fit' + (v.fits || []).map(q => typeof q === 'number' ? q.toFixed(1) : +q).join(',') + ' lt' + v.late.toFixed(2) + ' k' + v.k.toFixed(1) : ''); })()"
(TRY=people timeout 50 node tools/filmcheck/see.mjs $1 $2 $3 $4 "$X1" ${EV:-1} > /root/pla/out/sb1.txt 2>&1 &); timeout 50 node tools/filmcheck/see.mjs $1 $2 $3 $4 "$X0" ${EV:-1} > /root/pla/out/sb0.txt 2>&1; for i in 1 2 3 4 5 6; do [ $(wc -l < /root/pla/out/sb1.txt) -ge $(wc -l < /root/pla/out/sb0.txt) ] && break; sleep 1; done
paste -d'|' <(cut -c1-58 /root/pla/out/sb0.txt) <(cut -c9-150 /root/pla/out/sb1.txt)
E
chmod +x seeb.sh; EV=2 ./seeb.sh ch1 endD 0.1 1.2 her | head -22; EV=1 ./seeb.sh ch3 intro 10.55 10.8 standman | head -10