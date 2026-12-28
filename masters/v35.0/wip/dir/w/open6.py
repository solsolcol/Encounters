p='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/z_shots.js'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:100]); s=s.replace(a,b)
one("wide: [[-1.45, 1.46, 95.45], [-1.3, 1.42, 94.9]], at: [[-1.58, 1.02, 99.0], [-1.55, 1.16, 99.0]], fov: [36, 20], to: { eye: [[-1.5, 1.42, 95.75], [-1.36, 1.4, 95.35]] }","wide: [[-1.5, 1.46, 94.55], [-1.3, 1.42, 94.9]], at: [[-1.58, 1.08, 99.0], [-1.55, 1.16, 99.0]], fov: [41, 20], to: { eye: [[-1.53, 1.44, 94.95], [-1.36, 1.4, 95.35]] }")
one("only: 'desktop', wide: [1.9, 1.5, 93.5], at: [1.42, 1.36, 96.6], fov: 20.5, to: { eye: [3.25, 1.5, 93.95], at: [1.78, 1.4, 96.25], fov: 23 }, starts: 10.7, ends: 13.6,","only: 'desktop', wide: [1.9, 1.5, 93.3], at: [1.36, 1.34, 96.4], fov: 26, to: { eye: [3.35, 1.5, 93.85], at: [1.75, 1.4, 96.3], fov: 24.5 }, starts: 10.7, ends: 13.6,")
one("only: 'phone', wide: [2.5, 1.5, 92.9], at: [1.93, 1.27, 96.65], fov: 31, to: { eye: [2.45, 1.5, 93.2] },","only: 'phone', wide: [2.55, 1.5, 92.55], at: [1.93, 1.2, 96.65], fov: 42, to: { eye: [2.52, 1.5, 92.85] },")
one("only: 'phone', wide: [1.35, 1.5, 93.6], at: [0.86, 1.27, 96.9], fov: 46,","only: 'phone', wide: [1.4, 1.5, 92.2], at: [0.9, 1.2, 96.7], fov: 45,")
one("only: 'phone', wide: [3.2, 1.5, 93.5], at: [1.84, 1.33, 96.2], fov: 45,","only: 'phone', wide: [4.1, 1.5, 92.8], at: [1.8, 1.24, 96.3], fov: 50,")
one("only: 'phone', wide: [0.28, 1.42, 97.45], at: [0.28, 1.28, 100.8], fov: 40,","only: 'phone', wide: [0.28, 1.42, 96.9], at: [0.28, 1.2, 100.8], fov: 43,")
one("wide: [[4.6, 1.52, 94.9], [3.6, 1.5, 95.4]], at: [[1.85, 1.36, 96.25], [1.75, 1.42, 96.3]], fov: [40, 22],","wide: [[5.6, 1.52, 94.4], [4.0, 1.5, 95.2]], at: [[1.85, 1.24, 96.3], [2.0, 1.44, 96.22]], fov: [44, 24],")
one("        { t: O.ly54o3 - 0.15, face: 'lily', eye: [0.75, 1.4, 98.35], size: [0.26, 0.33], out: ['desmond'], why: 'THE RULE, to Jason and to us: an old woman, stern now; and behind her the two backs that are turned to it, and the dark' },\n",
"""        { t: O.ly54o3 - 0.15, only: 'desktop', wide: [0.72, 1.18, 98.6], at: [1.42, 1.38, 96.7], fov: 27, focus: 'lily', out: ['desmond'], why: 'THE RULE, to Jason and to us: an old woman, stern now, with the dark behind her. Master Zavier has turned round to hear it; the boy has not' },
        { t: O.ly54o3 - 0.15, only: 'phone', face: 'lily', eye: [0.75, 1.3, 98.35], size: 0.26, out: ['desmond', 'zavier'], why: 'THE RULE, to Jason and to us: an old woman, stern now, with the dark behind her' },
""")
one("wide: [1.9, 1.5, 93.6], at: [[1.76, 1.36, 96.3], [1.62, 1.42, 96.3]], fov: [46, 22],","wide: [[1.95, 1.5, 91.6], [1.9, 1.5, 93.6]], at: [[1.79, 1.24, 96.2], [1.75, 1.42, 96.3]], fov: [43, 23.5],")
one("wide: [[1.05, 1.52, 93.9], [0.78, 1.5, 94.15]], at: [[1.05, 1.42, 96.0], [1.2, 1.47, 96.1]], fov: [40, 26],","wide: [[1.05, 1.52, 93.9], [0.78, 1.5, 94.15]], at: [[1.12, 1.36, 96.0], [1.13, 1.47, 96.1]], fov: [47, 28],")
one("wide: [[0.9, 1.5, 89.6], [0.9, 1.45, 89.9]], at: [[0.77, 1.3, 94.6], [0.55, 1.36, 94.9]], fov: [49, 26],","wide: [[0.9, 1.5, 88.8], [0.9, 1.45, 89.9]], at: [[0.93, 1.05, 94.0], [0.55, 1.36, 94.9]], fov: [57, 27],")
one("wide: [[0.28, 1.62, 103.6], [0.28, 1.6, 103.1]], at: [0.3, 1.32, 92.6], fov: [36, 23], to: { eye: [[0.28, 1.6, 103.1], [0.28, 1.58, 102.5]] },","wide: [[0.28, 1.64, 104.5], [0.28, 1.6, 103.1]], at: [[0.3, 1.2, 92.6], [0.3, 1.32, 92.6]], fov: [37, 23], to: { eye: [[0.28, 1.62, 104.0], [0.28, 1.58, 102.6]] },")
open(p,'w',encoding='utf-8').write(s); print('frames mended')
f='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/c_yfilm.js'; q=open(f,encoding='utf-8').read()
a="      for (const key of said) { if (T[key] == null || !LINES[key] || WHO_KEY[LINES[key][0]] !== n) continue; const a = T[key], b = a + (SECS[key] || 2.5);\n        if (t >= a - 0.4"
assert q.count(a)==1; q=q.replace(a,a.replace("!== n) continue;","!== n || key === 'ry54o2') continue;      /* (stand-in, DIR: \"Nothing, Auntie.\": he only turns his head to her: his talking take began by swinging it 50 degrees the other way, to the road) */\n       "))
import os; os.remove(f); open(f,'w',encoding='utf-8').write(q); print('his answer without the take')
