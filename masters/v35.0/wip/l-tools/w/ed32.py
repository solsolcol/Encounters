import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/page.js',[
 ("if (cab) q.applyMatrix4(inv); else if (M) q.applyMatrix4(M); o[k] = [q.x, q.y, q.z]; } r.P[w] = o; }", "if (cab) q.applyMatrix4(inv); else if (M) q.applyMatrix4(M); o[k] = [q.x, q.y, q.z]; } if (GP) o.c = P.cur; r.P[w] = o; }"),
 ("  return JSON.stringify({ film: NAME, secs: +END.toFixed(1),", "  if (GP) for (const f of F) if (f.take) { const r = R.find(r => r.t > f.t0 - 0.006); f.take = String(f.who).split(' and ').map(n => r && r.P[n] && r.P[n].c || '').join(' and '); }      // (the take that was on them then: most kinds are read when the film is over)\n  return JSON.stringify({ film: NAME, secs: +END.toFixed(1),"),
])
