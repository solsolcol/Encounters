import sys,re
R=sys.argv[1].rstrip('/')+'/'
p=R+'masters/v32.0/parts/c_zzahim.js'; s=open(p,encoding='utf-8').read()
i=s.index("      /* THE SUPPER: HE BEGINS AMONG THEM"); j=s.index("turn: (T) => [[T.above, { out: true }]")
s=s[:i]+"""      /* THE SUPPER: HE BEGINS AMONG THEM (28 Dec 2026: two readers of the storyboard who heard nothing took the man who stood before them all from the first second for a stranger, or a ghost). He stands at the old couple's table with them; is called ("Brother, this one my nephew") and comes, round behind Auntie Rose, in the light, to a step behind the boy's shoulder, and turns to
         him: "Welcome, Ryan." There he is one of ten people: he looks at whoever speaks, at the boy, and once where the boy looks. When it has fallen to him he makes up his mind, goes through them out onto the path, where the film's own eyes have stood all along, says the first word with his last step and the rest to their faces (DIR's places and seconds, seen on both screens: ag/dir/OUT/PLACES-OPENING.md) */
      marks: { open: (T) => [[0, { x: -2.40, z: 98.20, ry: Math.PI / 2, at: () => HIM54.spot('benny') }], [T.ly54o2 - 0.2, { cut: false, go: [[T.ly54o2 + 0.1, -2.40, 98.20], [T.ly54o2 + 1.14, -2.2, 99.6], [T.ly54o2 + 2.54, -0.3, 99.5], [T.ly54o2 + 3.74, 0.65, 98.25], [T.ly54o2 + 4.64, 1.72, 97.55]] }],
          [T.zv54o3 + 1.2, { cut: false, go: [[T.zv54o3 + 1.48, 1.72, 97.55], [T.zv54o3 + 2.43, 0.60, 96.95], [T.zv54o3 + 3.48, 0.35, 95.55], [T.zv54o4 + 0.40, 0.20, 94.10]] }], [T.zv54o4 + 0.75, null]], """+s[j:]
a=s.index("looks: { open: (T) => ["); b=s.index("[T.ry54o1, T.ly54o2, 'ryan']",a); e=s.index("[T.zv54o2 - 0.65, T.zv54o2 + 1.45, 'ryan']",b)
s=s[:a]+"""looks: { open: (T) => [[0, T.rs54o1 - 0.15, 'benny'], [T.rs54o1 - 0.15, T.ly54o1 - 0.1, 'rose'], [T.ly54o1 - 0.1, T.ry54o1, 'lily'], [T.ry54o1, T.ly54o2, 'ryan'], [T.ly54o2, T.ly54o2 + 0.6, 'lily'], [T.ly54o2 + 0.6, T.ly54o2 + 1.7, [-0.3, 1.42, 99.5]], [T.ly54o2 + 1.7, T.ly54o2 + 3.1, 'lily'], [T.ly54o2 + 3.1, T.zv54o2 - 0.65, 'ryan'], """+s[e:]
open(p,'w',encoding='utf-8').write(s); print('ok')
