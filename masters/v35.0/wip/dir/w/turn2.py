import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
p=T+'z_shots.js'; s=open(p,encoding='utf-8').read(); i=s.index("      turn: (T) => ["); j=s.index("      ],\n",i)+len("      ],\n")
NEW=r"""      turn: (T) => [
        { t: 0, wide: [10.95, 0.3, -20.8], at: [11.78, [0.78, 0.62], -10.58], fov: [40, 25], hand: 0, focus: 'zavier', why: 'two legs that stand still, white shoes, a torch let fall and burning; and between them, far off under the lamp, the others, who had walked on and have stopped, and the man who has turned round' },
        { t: T.ry54t1 - 0.15, eyes: true, why: 'what he sees: the boy\'s back on the path under the great limb: it is said without a face; then, the chapter\'s own cut, from above, through the leaves' },
        { t: T.back, wide: [[10.64, 2.05, -20.98], [10.205, 1.45, -21.35]], at: [[11.21, 1.27, -18.14], [11.7, 1.2, -16.58]], fov: [50, 24], hand: 0, focus: 'ryan', soft: 0.5, key: { side: [-28, -36], up: 48, color: 0xc2d2ff, wide: 40, far: 2.4 }, why: 'at last his face, near and cold, lifted past us; and over his shoulder, small, in the warm lamplight, the man who has stopped: "I knew that look." is said on the look' },
        { t: T.zv54t1 + 1.25, face: 'zavier', size: [0.24, 0.3], side: 20, push: 1.3, starts: 1.9, ends: 3.0, key: POST(-40), why: 'he had it once himself: his eyes begin to go where the boy\'s have gone, up; and he stops them, and brings them down again, to the boy. That is all this chapter teaches, in one second' },
        { t: T.stop - 2.0, into: 'eyes', from: 'shoulder', secs: 2.2, why: 'the question: past his shoulder, the boy, small under the great limb; and it is his eyes that have to answer it' }
      ],
"""
s=s[:i]+NEW+s[j:]; os.remove(p); open(p,'w',encoding='utf-8').write(s); print('turn')
p=T+'c_zzahim.js'; s=open(p,encoding='utf-8').read(); a="D: himAltar54, fence: himFence54,"; print(s.count(a))
if s.count(a)==1:
    s=s.replace(a,"D: himAltar54, fence: himFence54, turn: (T) => [[0, T.zv54t1 + 1.55, 'ryan'], [T.zv54t1 + 1.55, T.zv54t1 + 2.55, [9.4, 6.4, -20.5]], [T.zv54t1 + 2.55, T.end, 'ryan']],"); os.remove(p); open(p,'w',encoding='utf-8').write(s)
