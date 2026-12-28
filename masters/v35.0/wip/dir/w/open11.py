import os,re
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
s=open(T+'z_shots.js',encoding='utf-8').read(); i=s.index("        { t: O.ly54o3 + 3.85, wide: "); j=s.index('\n',i); print(s[i:j][:120])
edit('z_shots.js',[(s[i:j],"        { t: O.ly54o3 + 3.85, over: 'lily', on: 'jason', size: [0.2, 0.17], with: [null, ['meiling']][0], out: ['desmond', 'zavier', 'ryan'], focus: 'jason', why: '\"Don\\'t anyhow point, don\\'t anyhow say.\": past her grey head, on whom it is said to: the grin goes; and his eyes look for somebody to hide behind: \"Auntie,\"' },")])
s=open(T+'z_shots.js',encoding='utf-8').read(); i=s.index("open: (O) => ["); k=s.index("{ t: 0,",i); print(s[k:k+420])
edit('c_zzahim.js',[("looks: { open: (T) => [[0, T.rs54o1 - 0.1, 'benny'],","looks: { open: (T) => [[0, 5.3, [-1.68, 0.76, 98.3]], [5.3, T.rs54o1 - 0.1, 'benny'],")])
