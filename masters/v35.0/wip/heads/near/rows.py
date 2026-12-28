import json
R=[['open',8.6,'benny',.24,24],['open',13.2,'rose',.24,-20],['open',17.6,'lily',.24,-30],['open',22.3,'ryan',.28,26],['open',32.6,'jason',.24,14],['open',36.0,'meiling',.24,-16],['open',43.4,'desmond',.30,12],['open',53.5,'lily',.30,14],['open',80.9,'ryan',.42,30],
['fence',11.5,'rose',.25,15],['fence',16.0,'benny',.26,20],['fence',21.2,'meiling',.26,-20],['fence',44.2,'desmond',.26,-16],['turn',11.5,'ryan',.32,0],
['A',3.9,'ryan',.32,-10],['A',14.6,'desmond',.24,15],['A',18.6,'jason',.24,-15],['A',37.9,'lily',.26,20],['A',41.0,'ryan',.28,-20],['A',60.5,'lily',.24,15],['A',91.5,'ryan',.28,25],['A',113.6,'ryan',.26,-20],
['B',12.2,'ryan',.30,10],['B',19.4,'rose',.26,15],['B',21.7,'meiling',.26,20],['B',40.6,'rose',.26,-18],['B',43.2,'benny',.26,15],['B',54.5,'rose',.24,15],['B',73.5,'lily',.28,15],
['C',9.0,'ryan',.34,0],['C',12.9,'jason',.24,10],['C',20.3,'ryan',.32,0],['C',48.6,'jason',.24,-12],['C',51.6,'meiling',.24,12],['C',53.9,'rose',.24,-12],['C',101.0,'ryan',.26,18],
['D',14.6,'ryan',.32,10],['D',20.2,'rose',.28,10],['D',38.5,'lily',.26,-15],['D',66.0,'ryan',.28,20],['D',20.9,'mala',.26,12],['D',18.4,'ravi',.26,-12]]
json.dump(R,open('rows.json','w')); N={'open':'opening'}; M={}
for r in R: M.setdefault(N.get(r[0],r[0]),[]).append(r[1])
print(' '.join('%s=%s'%(k,','.join('%g'%t for t in sorted(v))) for k,v in M.items())); print(len(R))
