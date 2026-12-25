# patch9.py : `all`, how much of everything laid on a body is there (stand.mjs: somebody far off comes into it from nothing). PLAN-A, 25 Dec 2026: at the edge the arms came at once, 54 to 77 mm in one picture
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/enc/'
p=H+'src/faces/body.mjs'; s=open(p,encoding='utf-8').read()
a="""hang(P, B, b, o, smo(c01(S.arm)) * (1 - hw)); }      // (as a walk or a turn on the spot begins, the arms are the walk's within three tenths of a second: drawn in, never carried through a door; back over six)
}"""
assert s.count(a)==1,s.count(a)
s=s.replace(a,"""hang(P, B, b, o, smo(c01(S.arm)) * (1 - hw)); }      // (as a walk or a turn on the spot begins, the arms are the walk's within three tenths of a second: drawn in, never carried through a door; back over six)
  if (o.all < 1) {      // (`all`: how much of everything laid here is there, unsaid the whole of it: bone for bone between what was and what is, so that somebody far off comes into it from nothing at all)
    const a = Math.max(0, o.all), mix = (b, q) => b.quaternion.copy(_q.copy(q).slerp(b.quaternion, a)); B.hips.position.lerpVectors(B.hp, B.hips.position, a); mix(B.hips, B.hq); for (const x of B.spine) mix(x.b, x.s); for (const x of B.sh) { mix(x.b, x.s); mix(x.arm, x.sa); mix(x.fore, x.sf); mix(x.hand, x.sh); } for (const L of B.leg) { mix(L.u, L.su); mix(L.low, L.sl); mix(L.foot, L.sf); } if (B.nk) { mix(B.neck, B.nq); mix(P.head, B.dq); } B.hips.updateWorldMatrix(true, true); }
}""")
open(p,'w',encoding='utf-8').write(s); print('patch9: everything laid fades in from nothing')
