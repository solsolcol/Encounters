import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
# Jason's step up, and back at his name; the board lit by whoever's light is on it
edit('c_yfilm.js',[
 ("side: d0 > 0 ? -1 : 1, acts: [{ t: t0 + F.go,","side: d0 > 0 ? -1 : 1, acts: [...(n === 'jason' && T.zv54f1 != null ? [{ t: T.zv54f1 - 0.6, step: [-0.44, 0.10], secs: 0.75 }, { t: T.ly54f1 + 0.45, step: [0.34, -0.06], secs: 0.8 }] : []), { t: t0 + F.go,"),
 ("        beamAt(M, from, to, op); lensAt(i, from, op); poolAt(i, to, op * (far > 12 ? 0.8 : 0.5));","        if (n === 'meiling') HILL54.lit = HILL54.at ? 0.42 * smo(c01(1 - Math.hypot(to[0] - HILL54.at.x, to[1] - HILL54.at.y, to[2] - HILL54.at.z) / 3.2)) : 0;      // (the board answers whoever's light is on it: b_yhill.js hillTick)\n        beamAt(M, from, to, op); lensAt(i, from, op); poolAt(i, to, op * (far > 12 ? 0.8 : 0.5));"),
 ("null, () => { premOff(); beamsOff(); });","null, () => { premOff(); beamsOff(); HILL54.lit = 0; });"),
])
edit('b_yhill.js',[
 ("      HILL54.k += (want - HILL54.k)","      want = Math.max(want, HILL54.lit || 0);      // (somebody else's light on it, in the film at the stair's foot)\n      HILL54.k += (want - HILL54.k)"),
])
edit('c_zzahim.js',[
 ("turn: (T) => [[T.above, { out: true }], [T.back, null]],","turn: (T) => [[T.above, { out: true }], [T.back, null]],\n        /* (stand-in, DIR 13:35, for HIM: \"We stop here. Nobody goes up.\": as Jason sets a foot for the stair he takes a step before him; and at the end, when they have stopped and wait for him two by two, he goes past them along the hill's side to the front) */\n        fence: (T) => [[T.zv54f1 - 0.15, { x: -3.39, z: -174.18, ry: 1.6 }], [T.zv54f1 + 0.05, { cut: false, go: [[T.zv54f1 + 0.1, -3.39, -174.18], [T.zv54f1 + 0.75, -2.82, -174.08]] }], [T.zv54f1 + 0.9, { cut: false, x: -2.82, z: -174.08, ry: 1.6 }], [T.js54f2 - 0.15, null], [T.home - 0.15, { go: [[T.home - 0.1, -4.35, -174.2], [T.home + 0.9, -3.4, -172.85], [T.home + 2.2, -1.75, -171.95], [T.home + 2.9, -0.76, -171.7]] }], [T.zv54f7 + 1.5, null]],"),
])
p=T+'z_shots.js'; s=open(p,encoding='utf-8').read(); i=s.index("      fence: (F) => ["); j=s.index("      ],\n",i)+len("      ],\n")
NEW=r"""      fence: (F) => [
        { t: 0, eyes: true, why: 'the place itself: his torch goes up the stair to the fence, the wall, the name; and three more lights come up it after his' },
        { t: F.js54f1 - 0.2, wide: [[-6.4, 1.5, -176.2], [-6.0, 1.45, -175.7]], at: [[-0.6, 1.32, -172.5], [-0.6, 1.4, -172.3]], fov: [52, 27], key: UPLIT(28), focus: ['jason', 'meiling', 'rose', 'benny'], out: ['zavier'], why: 'all their faces, one behind another, turned up to it, lit by what they hold; and at the far end of them, small, a back: one who does not look at it. He looks down the road they came by, where one lamp burns. As at the supper: they all look one way, and he the other' },
        { t: F.bn54f1 - 0.25, wide: [[-2.35, 1.42, -174.45], [-2.5, 1.4, -174.3]], at: [[0.35, 1.34, -171.5], [0.3, 1.44, -171.55]], fov: [34, 19], key: UPLIT(32), focus: ['benny', 'rose'], out: ['desmond', 'jason', 'meiling', 'zavier'], why: 'the one kind move of the film: he sees a hospital, where people were looked after; and she, who knows all his stories, listens to this one' },
        { t: F.bn54f1 + 4.05, face: 'ryan', eye: [[3.0, 1.5, -168.05], [3.15, 1.5, -168.2]], size: [0.27, 0.32], key: POST(-30, 14), why: 'and one who hears nothing of it: he looks down the road they came by, and he is afraid. We are not shown of what' },
        { t: F.ml54f1 - 0.2, wide: [-3.7, 1.6, -174.4], at: [[-23.6, 11.4, -158.4], [-22.7, 12.0, -157.4]], fov: [12, 8], torch: 0, why: 'her light goes along the fence, and finds the words: the board, the line they do not cross' },
        { t: F.zv54f1 - 0.15, wide: [[2.4, 1.45, -177.6], [2.6, 1.4, -178.4]], at: [[-5.6, 2.4, -171.9], [-6.3, 2.75, -171.0]], fov: [56, 46], key: SKY, focus: ['jason', 'zavier'], why: 'one of them sets a foot for the stair; and he takes a step, and stands before him, small under it' },
        { t: F.js54f2 - 0.15, wide: [-22.9, 13.7, -157.7], at: [[-0.2, 0.2, -172.3], [-0.2, 0.4, -172.3]], fov: [40, 20], hand: 0, key: Object.assign({}, SKY, { side: 150, far: 18 }), why: 'FROM UP THERE, dead still: small lights at the bottom of a dark slope, a thin voice; and one of the lights comes up, and goes over it. Nobody answers' },
        { t: F.zv54f2 - 0.15, face: 'zavier', eye: [[-2.75, 1.42, -172.6], [-2.75, 1.42, -172.4]], size: [0.21, 0.25], push: 1.15, key: UPLIT(-22, -4), out: ['jason', 'meiling', 'desmond'], why: 'eleven seconds on one face: he tells them; and then his eyes go up to the house and stay there. He feels it, and does not tell them' },
        { t: F.js54f3 - 0.15, wide: [[-3.2, 1.42, -175.85], [-3.0, 1.42, -175.6]], at: [[-1.4, 1.3, -173.8], [-1.35, 1.38, -173.7]], fov: [43, 23], key: UPLIT(30), focus: ['jason', 'meiling'], out: ['zavier'], why: 'one way to take it: he laughs at it, to her. Behind them the others, and the lamp they came by' },
        { t: F.ds54f1 - 0.15, wide: [[-3.75, 1.46, -172.9], [-3.6, 1.45, -172.75]], at: [[-2.12, 1.32, -171.1], [-1.95, 1.4, -171.15]], fov: [34, 22], key: UPLIT(28), focus: 'desmond', out: ['jason', 'meiling', 'zavier'], why: 'the other way to take it: his light is on the road home before he has asked' },
        { t: F.zv54f4 - 0.15, wide: [4.5, 1.5, -180.8], at: [-1.7, 3.0, -172.9], fov: [62, 48], key: SKY, why: 'how small they are under it; and home is to the left' },
        { t: F.back + 0.05, face: 'zavier', eye: [[-4.35, 1.55, -174.95], [-4.4, 1.55, -174.85]], size: [0.24, 0.29], key: UPLIT(-40, -4), why: 'they go home with their lights; and something makes him look back: we see him see it before we see it' },
        { t: F.vision, eyes: true, why: 'his sight opens: red smoke from the ground to the roof' },
        { t: F.home - 0.15, wide: [[2.35, 1.5, -168.2], [2.6, 1.45, -168.6]], at: [[-2.0, 1.25, -173.0], [-2.0, 1.4, -172.9]], fov: [44, 28], key: UPLIT(-30), focus: 'zavier', why: 'they have not gone: they have stopped, and wait for him, two by two, their lights down; and he goes past them, to the front' },
        { t: F.zv54f7 + 1.5, eyes: true, why: 'THE LENS BECOMES HIS EYES (LENS: into): the road home; and under its one lamp something red' }
      ],
"""
s=s[:i]+NEW+s[j:]; os.remove(p); open(p,'w',encoding='utf-8').write(s); print('fence list')
