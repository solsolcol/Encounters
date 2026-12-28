# mkfull.py : the whole set of moments of the tree chapter, was and new, one list a page
import json,re,sys
R=json.load(open('num.json')); row=lambda d:'{'+','.join('%s:%g'%q for q in d.items())+'}'
F=open('first.js').read().strip()
SET="SETP(%s,%s,%s,%s,{turn:[[0,99,{lit:7}]]})"%(row(R['road']),row(R['village']),row(R['flat']),R['numbers'])
T={'opening':[4,12,20,27,36,42,54,66,78,85],'fence':[6,14,24,32,40,52,60],'turn':[3,8,14],'A':[8,20,34,48,62,76,90,104],'B':[3,18,27,40,52,64,78,90,104],'C':[4,12,20,34,48,58,70,80,92],'D':[8,21,30,40,52,62,70,84,96],'phase:in':[4,12,20],'phase:back':[5,16]}
SETS=[["was","LT.off(true)"],["new",SET]]
P=[['opening','fence','turn','phase:in'],['A','B','phase:back'],['C','D']]
for k,q in enumerate(P): json.dump({"first":F,"items":[{"what":w,"t":T[w],"sets":SETS if not w.startswith("phase") else [["was","(__enc.yaw.rotation.y+=Math.PI,LT.off(true))"],["new",SET]],"ask":"RP()"} for w in q]},open('f%d.json'%(k+1),'w'))
print([sum(len(T[w]) for w in q)*2 for q in P])
