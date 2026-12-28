# desk.py <c_yfilm.js> : (24 Dec 2026, the fresh judge on the desktop's pairs: "the picture on the wrong side is the clerk's own ... turn the clerk's picture to look left; then all agree") and his way out of the lift ("one leg crossed over the other", both rows)
import sys,os
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
r("""        faceF(T.ck55o1 - 0.12, T.ck55o1 + 1.45, 'atHim', 'clerk', [LOB.x - 3.32, 1.62, LOB.z - 1.62], [0.18, 0.20], null, { side: [null, 0.12] }),      // (a phone: room on the side he looks to; he stood at the right, looking out of the picture)""",
  """        faceF(T.ck55o1 - 0.12, T.ck55o1 + 1.45, 'atHim', 'clerk', [LOB.x - 3.24, 1.61, LOB.z - 4.50], [0.18, 0.20], null, { pe: [[LOB.x - 3.32, 1.62, LOB.z - 1.62]], side: [null, 0.20] }),      // (a phone: he looks to the right, at the two whose pictures look left. A desktop: he looks to the left, as he stands in the whole lobby just before and over her shoulder just after: a fresh judge, "turn the clerk's picture to look left; then all agree")""")
r("""const Z9 = [CARZ, [FL9.x - 0.06, FL9.z + 3.50], [FL9.x - 0.08, FL9.z + 3.05], [FL9.x - 0.34, FL9.z + 2.0], [FL9.x - 0.34, FL9.z - 12]]""",
  """const Z9 = [CARZ, [FL9.x - 0.25, FL9.z + 3.58], [FL9.x - 0.09, FL9.z + 3.34], [FL9.x - 0.07, FL9.z + 3.00], [FL9.x - 0.34, FL9.z + 1.6], [FL9.x - 0.34, FL9.z - 12]]""")
r("""(to the doorway's middle INSIDE the car, then through it: from his corner the straight way out took his shoulder through the jamb)""",
  """(to the doorway's middle INSIDE the car, then through it: from his corner the straight way out took his shoulder through the jamb; he in one long line, a third of a metre aside over half a metre on: over a hand and a half he went sideways, one leg across the other, the fresh judge of 24 Dec 2026)""")
open(p+'.t','w',encoding='utf-8').write(s); os.replace(p+'.t',p); print('desk laid')
