import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('z_tail.js',[
 ("['@home'], [0.5], ['zv54f7', 0.5], ['@stop']]);","['@home'], [1.3], ['zv54f7', 0.7], ['@stop']]);"),
 ("    T.end = T.stop + 0.3;\n    return T;\n  })();\n  function filmFence(","    /* (28 Dec 2026, two strangers: \"they have just set off that way, so why is the pavement empty?\": a second more, for one picture of the nine who have stopped and wait for him; `past`: he is at their head, and the picture becomes his own eyes) */\n    T.past = T.zv54f7 + 0.95;\n    T.end = T.stop + 0.3;\n    return T;\n  })();\n  function filmFence("),
])
edit('c_yfilm.js',[
 ("      keys.push(keyAt(T.end, 'hand', [A.x, EYE, A.z],","      if (T.past != null) keys.push(keyAt(T.past, 'hand', [A.x, EYE, A.z], [A.x - Math.sin(A.ry) * 4, 1.4, A.z - Math.cos(A.ry) * 4], { fp: 72, fd: 72, cut: true }));      // (from T.home to here the picture is not his eyes: he goes past them to the front)\n      keys.push(keyAt(T.end, 'hand', [A.x, EYE, A.z],"),
])
edit('c_zzahim.js',[
 ("[T.zv54f7 + 1.5, null]],","[T.past, null]],"),
 ("[T.zv54o4 - 0.15, { x: 0.331, z: 92.60, ry: 0.12 }], [T.road + 0.3, null]],","[T.zv54o4 - 0.15, { x: 0.331, z: 92.60, ry: 0.12 }], [T.turn - 0.15, null]],"),
])
edit('z_shots.js',[
 ("        { t: O.road + 0.35, eyes: true, why: 'THE LENS BECOMES HIS EYES (LENS: into): from behind his shoulder, the road before him, forward past his cheek; and it is his eyes. Where it stood in the first picture there is nothing' }","        { t: O.road - 0.1, into: 'eyes', from: 'shoulder', secs: 2.4, why: 'THE LENS BECOMES HIS EYES: from behind his shoulder, the road before him, forward past his cheek; and it is his eyes. Where it stood in the first picture there is nothing' }"),
 ("        { t: F.zv54f7 + 1.5, eyes: true, why: 'THE LENS BECOMES HIS EYES (LENS: into): the road home; and under its one lamp something red' }","        { t: F.past, into: 'eyes', from: 'shoulder', secs: 2.1, why: 'THE LENS BECOMES HIS EYES: at the head of them, the road home; and under its one lamp something red' }"),
 ("        { t: T.stop - 0.45, eyes: true, why: 'the question: the boy' }","        { t: T.stop - 2.0, into: 'eyes', from: 'shoulder', secs: 2.2, why: 'the question: past his shoulder, the boy, small under the great limb; and it is his eyes that have to answer it' }"),
])
