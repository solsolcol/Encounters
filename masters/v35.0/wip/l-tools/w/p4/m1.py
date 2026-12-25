import sys
A,C,P=sys.argv[1:4]
def go(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:90]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
go(C,[("Change it there, or give the chapter an edit of its own (`edits` in its chapter.json)' % (key, b, name, lost[0]))","Change it there, or give the chapter an edit of its own (%s)' % (key, b, name, lost[0], 'the EDITS of ' + C['old'] if C.get('old') else '`edits` in ' + A.rel(C['told'])))")])
go(A,[("    if C.get('old'):\n        D = from_old(C); S = C.get('script')\n","    if C.get('old'):\n        if 'edits' in C or 'copy' in C: die('%s: `edits` and `copy` stand in %s until --own takes them over: told in both, one list would be lost' % (rel(f), C['old']))\n        D = from_old(C); S = C.get('script')\n")])
go(P,[("k='e5c2'; o=conf[k][1]['out']; F=rd(o).split('\\n'); m=next(i for i in range(int(len(F)*0.6),len(F)) if re.match(r'^\\s+(const|let) \\w+ = [^`/*]*;$',F[i]));","k='e5c2'; o=conf[k][1]['out']; F=rd(o).split('\\n'); own=[l for l in rd('masters/v30.0/parts/c_play.js').split('\\n') if re.match(r'^\\s+(const|let) \\w+ = [^`/*]*;$',l)]; m=next(F.index(l) for l in own if F.count(l)==1);")])
print('mended')
