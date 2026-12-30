# net5.py <the reasons' file> : the telephones are small lit rectangles now, drawn all nine in one go (they were nine points)
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read(); a="the phones in their hands 9 < the road"
if s.count(a)==1: s=s.replace(a,"the phones in their hands 4x* < the road"); open(p,'w',encoding='utf-8').write(s); print('net5 laid')
elif 'the phones in their hands 4x* < the road' in s: print('net5 stands')
else: sys.exit('net5: the row is not there')
