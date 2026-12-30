exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
W=E('c_yhome.js')
W.rep("const see = (n, pt, k = 1) => { const P = cast[n]; if (P && P.ready) lookNow(P, pt, k, 0.95, 0); };","const see = (n, pt) => { const P = cast[n]; if (!P || !P.ready) return; const p = P.group.position, ry = P.group.rotation.y, a0 = Math.atan2(pt[0] - p.x, pt[2] - p.z) - ry, a = ry + Math.max(-1.7, Math.min(1.7, Math.atan2(Math.sin(a0), Math.cos(a0)))); lookNow(P, [p.x + Math.sin(a) * 3, pt[1], p.z + Math.cos(a) * 3], smo(c01((t - h + 2.6) / 0.8)), 0.95, 0); };",'see')
W.done()
