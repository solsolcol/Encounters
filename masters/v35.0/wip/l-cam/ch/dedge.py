L='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/ch/'
p=L+'e5c4/mine.py'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    if s.count(b): print('there already'); return
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
rep(": k === 'B' ? [HX - 3.5, 1.36, -1.6] : [HX - 3.2, 1.35, -1.6]);",": k === 'B' ? [HX - 3.5, 1.36, -1.6] : k === 'D' ? [HX - 3.48, 1.35, -1.6] : [HX - 3.2, 1.35, -1.6]);")
rep("it backs before them into the room, and a desktop's frame has all three) */","it backs before them into the room, and a desktop's frame has all three. In D five come in: a desktop's lens ends a foot further to the left, or the last of them, in green, is half a face at its side) */")
open(p,'w',encoding='utf-8').write(s)
