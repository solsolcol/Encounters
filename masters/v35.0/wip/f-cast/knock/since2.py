import sys
F=sys.argv[1]; p=F+'/since.py'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
one("#   A blink inside what is gone goes with it;","#   A LINE PERFORMED AGAIN (its note changed: what is felt in it, act/act3.py run in a work folder whose ch2, zv2, ck2.json name these lines alone, listen.json none): what that folder's out/ holds of it, with whoever listens as they were. made=<that out/ folder>\n#   A blink inside what is gone goes with it;")
one("#     /home/user/mpenv/bin/python masters/v34.0/faces/since.py e5c5 ch55b7 ch55c4        then","#     /home/user/mpenv/bin/python masters/v34.0/faces/since.py e5c5 ch55b7 ch55c4        (or: since.py e5c5 made=<work>/out ch55k1 ch55k2)        then")
one("K, LINES = sys.argv[1], sys.argv[2:]","K, LINES = sys.argv[1], [q for q in sys.argv[2:] if not q.startswith('made=')]; MADE = next((q[5:] for q in sys.argv[2:] if q.startswith('made=')), None)")
one("    for k in LINES:\n","    for k in LINES if MADE else ():\n        A, L = (json.load(open(f'{MADE}/{q}.json'))[k] for q in ('acts', 'rows3')); O['rows-held'][k], O['acts'][k] = L, {'a': A['a'], 'h': A['h'] or O['acts'].get(k, ACTS[k])['h']}; print(k + ': performed again')\n    for k in () if MADE else LINES:\n")
one("% (os.path.relpath(OUT, R), len(O['rows']), len(b) // 1024)","% (os.path.relpath(OUT, R), len(O['acts']), len(b) // 1024)")
open(p,'w',encoding='utf-8').write(s)
p=F+'/chapter.sh'; s=open(p,encoding='utf-8').read(); one('''print("changed since:", " ".join(S["rows"]))''','''print("changed since:", " ".join(sorted({k for L in S.values() for k in L})))'''); open(p,'w',encoding='utf-8').write(s)
