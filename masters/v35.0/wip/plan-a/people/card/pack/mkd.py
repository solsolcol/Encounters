# mkd.py : distd's engine = out/game.js with what is inside each body told as well (for looking, never shipped)
import glob,os,re
s=open('/root/pla/out/game.js').read(); i=s.index('told: (X'); v=re.search(r'told: \((\w+)\)',s[i:i+40]).group(1); j=s.index('cur: ',i)
s=s[:j]+"hl: X2.hl ? [X2.hl.px, X2.hl.pz].map((v) => Math.round(v * 1e3) / 1e3) : null, gp: [X2.group.position.x, X2.group.position.z, X2.group.rotation.y], mine: !!X2.own, ft: X2.feet ? X2.feet.f.map((f) => [f.x, f.z, f.ox, f.oz, +f.down, +f.own, f.u, f.oh].map((v) => Math.round(v * 1e3) / 1e3)) : null, ftt: X2.feet ? [X2.feet.turn, X2.feet.sh, X2.feet.side, X2.con ? X2.con.map(Number) : null] : null, cutt: X2.cut, pcc: X2.pc ? { ...X2.pc } : null, ".replace('X2',v)+s[j:]
g=glob.glob('/root/pla/distd/assets/game.*.js')[0]; open(g+'.n','w').write(s); os.replace(g+'.n',g)
