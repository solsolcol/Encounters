import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 ("const [ox, oz] = slow ? W.o : away(ux, uz);", "const [ox, oz] = m && (m.sit || m.kneel) ? [0, 0] : slow ? W.o : away(ux, uz);      /* (on a seat, or a knee, he is where the mark says to a hair: the table he sits at does not push him off his stool) */\n   "),
 ("else if (S.sit > 0.5 && S.seat && S.seat.ry != null) want = S.seat.ry; else if", "else if (S.sit > 0.5 && m && m.sit) want = m.ry != null ? m.ry : S.B; else if (S.kn > 0.05) want = S.B; else if (S.sit > 0.5 && S.seat && S.seat.ry != null) want = S.seat.ry; else if"),
])
ed('src/people/himself.mjs',[
 ("{ const h = sitHead(), c = Math.cos(M.ry), s = Math.sin(M.ry); K.put(P,", "{ const H = sitHead(), h = typeof M.seat === 'number' ? { x: H.at.x, y: H.y, z: H.at.z, hip: H.hip } : H, c = Math.cos(M.ry), s = Math.sin(M.ry);      /* (by a seat's height: his hips over the spot; by his eyes alone: his head over it) */\n      K.put(P,"),
 ("SH.hip = P.hips ? P.hips.getWorldPosition(p).y - P.group.position.y : 0.52; return SH; }", "SH.hip = P.hips ? P.hips.getWorldPosition(p).y - P.group.position.y : 0.52; SH.at = P.hips ? p.sub(P.group.position).applyAxisAngle(UP, -P.group.rotation.y).clone() : SH; return SH; }"),
])
