"""try54.py <z_shots.js in> <out>: DIR's list with the pictures I propose for what is new in the bodies (a trial for the card, not a part of my diff)"""
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b,w):
    global s
    if s.count(a)!=1: sys.exit(f'{w}: {s.count(a)}')
    s=s.replace(a,b)
rep("{ t: T.zv54D2 - 0.1, wide: [10.1, 1.4, 4.4], at: [11.2, 1.3, -5.0],","{ t: T.zv54D2 - 0.1, wide: [10.4, 1.3, 2.6], at: [11.0, 1.15, -5.0],",'run')
rep("        { t: T.walk + 0.26, with: 'jason',","""        { t: T.js54D2 - 2.72, wide: [9.35, 0.2, 1.7], at: [10.95, 0.42, -0.6], fov: [50, 38], hand: 0, key: UPLIT(-35, 6), why: 'on the road itself: running feet; his foot goes from under him, his slipper comes down before us and turns over in somebody\\'s light; the others run past him' },
        { t: T.js54D2 - 1.18, wide: [10.35, 0.75, 2.9], at: [10.95, 0.85, -4.0], fov: [40, 30], hand: 0, key: UPLIT(-35, 6), focus: 'benny', why: 'and when they are past there is one old man on the road, and behind him, too far off, the one who told them to shine' },
        { t: T.walk + 0.26, with: 'jason',""",'fall')
i=s.index("{ t: T.zv54C4 - 0.1, wide: [13.6, 0.22, -6.6]"); s=s[:i]+"{ t: T.zv54C3 + 3.05, wide: [9.4, 7.4, -17.6], at: [11.3, 0.9, -9.4], fov: [42, 32], hand: 0, why: '\"Eyes down.\": from above, held: one after another the faces go out, until only hair is left; and one stays' },\n        "+s[i:]
open(sys.argv[2],'w',encoding='utf-8').write(s); print('try54 laid')
