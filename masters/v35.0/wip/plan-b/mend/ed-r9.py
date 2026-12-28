import sys
d=sys.argv[1]
def ed(p, prs):
    s=open(p,encoding='utf-8').read()
    for a,b in prs: assert s.count(a)==1,(p,a[:70],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
ed(d+'/e4c5-bag.py',[
("Mr Koh as the word reaches him, from beside Pho, his eyes going slowly to the floor; Pho again for the doctor;","Mr Koh as the word reaches him, from beside Pho, his eyes going slowly to the floor, and coming up again as he is asked whether he sleeps; Pho for \"see a doctor\";"),
("      if (t >= T.ph5b2 + 1.2 && t < T.ph5b3 - 0.1) {","      if (t >= T.ph5b2 + 1.2 && t < T.ph5b3 + 2.25) {"),
("eyesKey5(T.ph5b3 - 0.1, 'mend', [a[0] - 0.05, a[1] - 0.02, a[2] - 0.037], B.low, 49, 39, 0.0, -0.18)]; }",
 "eyesKey5(T.ph5b3 + 0.7, 'mend', [a[0] - 0.05, a[1] - 0.02, a[2] - 0.037], B.low, 49, 39, 0.0, -0.18), eyesKey5(T.ph5b3 + 2.25, 'mend', [a[0] - 0.06, a[1] - 0.02, a[2] - 0.044], B.koh, 48, 38, -0.02, -0.18)]; }"),
("      if (t >= T.ph5b3 - 0.1 && t < T.ph5b3 + 3.95) {","      if (t >= T.ph5b3 + 2.25 && t < T.ph5b3 + 3.95) {"),
("eyesKey5(T.ph5b3 - 0.1, 'doctor', a,","eyesKey5(T.ph5b3 + 2.25, 'doctor', a,"),
])
ed(d+'/e4c5-shop.py',[("{ t: 1.8, name: 'jun',","{ t: 1.42, name: 'jun',"),("{ t: 1.85, name: 'room',","{ t: 1.47, name: 'room',")])
print('edited')
