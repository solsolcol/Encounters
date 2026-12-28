import os
p='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/c_yways.js'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("ryan: [[-9, at('ry54o2', 0.9), 'Elbow', 0]] }; },","ryan: [[at('zv54o3', -0.15), at('ry54o2', 0.9), 'Front', 1]] }; },")
rep("lily: wayRows('lily', S, T, -9, 1e6, 'Front'), benny:","lily: wayRows('lily', S, T, -9, at('ds54o2', -0.45), 'Front', 2), benny:")
rep("Auntie Lily's hands together wherever she does not talk with them. And the boy holds himself by the elbow all evening, and lets go when he has said \"Nothing, Auntie.\" */","Auntie Lily's hands together wherever she does not talk with them, till the lens is near her. And the boy, whom the lens is near to all evening (a hand that floats at the edge of a face is read as a fault): from the one picture that has him whole his hands are together before him, and he lets go when he has said \"Nothing, Auntie.\" */")
os.remove(p); open(p,'w',encoding='utf-8').write(s); print('arms15 in')
