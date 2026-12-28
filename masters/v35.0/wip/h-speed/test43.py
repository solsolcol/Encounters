# test43.py <chapter file> <out> : the crowd chapter with a door for the proof (every clock to its start; a bow begun; every bone of every driver, and of everybody shown)
import sys
s=open(sys.argv[1],encoding='utf-8').read(); a="    let windClock = 0;\n"; assert s.count(a)==1
s=s.replace(a,a+"""    window.__reset43 = () => { windClock = 0; for (const P of people) { if (P.owed > 0) P.owed = 0; P.clock = (P.o.phase || 0) * 10; for (const k in P.acts) if (P.acts[k].timeScale) P.acts[k].time = 0.37 * (P.o.phase || 0); } return 'every clock at its start'; };
    window.__bow43 = (secs) => { crowdBow(secs, true); return 'a bow begun'; };
    window.__who43 = () => people.filter(P => P.ready && (P.driver ? !P.idle : P.group.visible)).map((P, i) => { const L = []; P.group.traverse(o => { if (o.isBone) L.push(...o.matrixWorld.elements); }); let h = 0; return { k: i + ' ' + P.key + ' ' + (P.o.take || '') + ' ' + (P.o.phase || 0).toFixed(2), d: !!P.driver, seen: P.driver ? P.members.filter(m => { const u = m.group.userData.__sc; return m.group.visible && u && !u.out; }).length : 1, q: L }; });
""")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('door laid')
