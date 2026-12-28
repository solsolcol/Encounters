import os
p='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/masters/v32.0/parts/z_shots_ac.js'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
one("wide: [[11.3, 1.2, -10.2], [11.15, 1.2, -10.2]], at: [[11.44, 1.44, -4.0], [11.32, 1.40, -4.0]]","wide: [[11.75, 1.2, -10.2], [11.6, 1.2, -10.2]], at: [[11.45, 1.44, -4.0], [11.38, 1.40, -4.0]]")
one("at: [[0.0, 1.40, 83.06], [0.0, 1.38, 83.06]], fov: [38, 25], stand:","at: [[0.0, 1.40, 82.98], [0.0, 1.38, 83.0]], fov: [39, 25], stand:")
open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print('mended')
