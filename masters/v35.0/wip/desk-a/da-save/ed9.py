import sys,os
p=sys.argv[1]+'/masters/v33.0/parts/c_yfilm.js'; s=open(p,encoding='utf-8').read(); a="SH(0, c1, 'room', E6(3.98, 1.12, 3.64), E6(5.22, 1.12, 1.43), [63, 45], E6(4.04, 1.14, 3.50), E6(5.21, 1.13, 1.43), [60, 42], {"; assert s.count(a)==1
open(p+'.t','w',encoding='utf-8').write(s.replace(a,"SH(0, c1, 'room', E6(5.00, 1.30, 3.84), E6(5.14, 1.22, 1.43), [67, 47], E6(4.97, 1.31, 3.66), E6(5.14, 1.23, 1.43), [66, 45], {")); os.replace(p+'.t',p); print('ed9 laid')
