# mix.py <the card's copy of HIM's tree>: his places in the films until HIM has laid them himself (TO-HIM.md), for my own trials
import sys
R=sys.argv[1]+'/'; p=R+'masters/v31.0/parts/c_zzahim.js'; s=open(p,encoding='utf-8').read()
OPEN="""open: (O) => { const X = 0, LZ = 60, P = Math.PI; return [
  [0, { go: [[0, X + 0.4, LZ + 10.6], [4.9, X + 3.35, LZ + 4.85]] }],
  [5.0, { x: X + 3.35, z: LZ + 4.85, ry: P, at: [X + 3.42, 1.5, LZ + 3.9] }],
  [9.9, { x: X + 3.35, z: LZ + 4.85, ry: P, look: [X + 3.42, 1.18, LZ + 4.05] }],
  [12.2, { x: X + 3.35, z: LZ + 4.85, ry: P, look: [X + 1.4, 13.7, LZ + 2.6] }],
  [O.glass - 0.4, { go: [[O.glass - 0.4, X + 0.75, LZ + 2.0], [O.lift + 0.4, X + 0.2, LZ - 3.4]] }],
  [O.lift - 0.02, { x: X + 0.12, z: 4.12, ry: P, look: [X, 2.25, 3.3] }],
  [O.lift + 4.4, { go: [[O.lift + 4.4, X + 0.05, 4.12], [O.room - 0.56, X + 0.05, 2.75]] }],
  [O.room - 0.55, { go: [[O.room - 0.55, X + 0.45, -5.6], [O.room + 0.55, X + 0.98, -5.6]], look: [X + 3.6, 1.0, -4.6] }],
  [O.room + 2.0, { go: [[O.room + 2.0, X + 0.98, -5.6], [O.room + 3.7, X + 2.5, -4.15], [O.window + 0.4, X + 4.3, -3.7]] }]]; }, """
if 'open: (O)' not in s:
    a='marks: { door:'; assert s.count(a)==1; s=s.replace(a,'marks: { '+OPEN+'door:'); open(p,'w',encoding='utf-8').write(s)
print('mixed')
