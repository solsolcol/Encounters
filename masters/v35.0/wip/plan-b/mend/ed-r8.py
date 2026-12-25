import sys
d=sys.argv[1]
def ed(p, prs):
    s=open(p,encoding='utf-8').read()
    for a,b in prs: assert s.count(a)==1,(p,a[:70],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
ed(d+'/e4c5-bag.py',[
("Pho again for the doctor and the electrician. Both lenses","Pho again for the doctor; and the room as it was, the four of them round Mr Koh, for the electrician. Both lenses"),
("      if (t >= T.ph5b3 - 0.1 && t < T.lift) { const a = [-10.41, 1.53, -4.26];\n        return [eyesKey5(T.ph5b3 - 0.1, 'doctor', a, B.pho, 49, 40, 0.10, 0.18), eyesKey5(e3 + 0.4, 'doctor',",
 "      if (t >= T.ph5b3 - 0.1 && t < T.ph5b3 + 3.95) { const a = [-10.41, 1.53, -4.26];                 // (the breath after \"see a doctor\")\n        return [eyesKey5(T.ph5b3 - 0.1, 'doctor', a, B.pho, 49, 40, 0.10, 0.18), eyesKey5(T.ph5b3 + 3.95, 'doctor',"),
("e1 = T.ph5b1 + SECS.ph5b1, e3 = T.ph5b3 + SECS.ph5b3;","e1 = T.ph5b1 + SECS.ph5b1;")])
ed(d+'/e4c5-shop.py',[("who === 'col' ? 0.14 : -0.05, o)","who === 'col' ? 0.14 : 0.04, o)")])
print('edited')
