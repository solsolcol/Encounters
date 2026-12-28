# matrix.py : which of the finale's things would CLEARLY better each film (●), help it a little (o), or have no place in it (-): my reading of each film's own beats and his picks; txt/98-matrix.md
import os; P=os.path.dirname(os.path.abspath(__file__))+'/'
C=['faces and lips','eyes, listening','light on people','baked place','focus','blur','grade','framing, lens','steps, breath','ADD']
M={'e5c4':{'open':'2220201 21a','fence':'1120101 22-','turn':'2220201 11a','endA':'2221201 22a','endB':'2221101 21a','endC':'2221211 22a','endD':'2121111 22a'},
'e5c3':{'open':'0112201 10-','door':'1122121 10-','lift':'2222101 21a','endA':'2222101 20a','endB':'2222101 20-','endC':'0012011 21-','endD':'1112021 21-'},
'e5c2':{'open':'2121101 12-','turn':'2222201 00-','call':'2222201 21-','teach':'2222201 10-','endA':'2222101 21-','endB':'2222101 20-','endC':'2220101 02-','endD':'2222111 12a'},
'e5c1':{'open':'1121101 02-','keepsake':'2222201 10-','cord':'2222111 11-','home':'0012101 12a','endA to endD':'2222111 12-'},
'e4c5':{'open':'2220101 01-','devotee':'2222201 11a','prepare':'2220101 11-','together':'1110010 00-','bagtied':'2222201 10-','collector':'2222201 10-','endA to endD':'2222201 10-'},
'e4c4':{'open':'1221101 01-','trance':'2222201 11-','lost':'0111000 00-','endA':'2222111 01a','endB':'2222121 01a','endC':'2222201 01a','endD':'2222201 01a'},
'e4c3':{'open':'0010201 10-','festival':'1120201 11-','between':'0020101 11a','tell':'1212201 10-','answers':'2212201 10-','endA to endD':'2212201 11-'},
'e4c2':{'open':'1111201 00-','call':'0021101 20-','visit':'1122101 01-','exam':'2222201 21-','clear':'2222101 11-','endA':'1121101 10a','endB':'2222101 11-','endC':'2222101 11-','endD':'2122101 00-'},
'e4c1':{'open':'1122201 01-','storm':'2222111 11a','endA':'2221101 11-','endB':'2221201 11-','endC':'1121121 22-','endD':'1120101 01-'}}
# what the films' own pictures and numbers changed (24 Dec, late): column 7 the framing, column 9 a moment to add
O={'e4c3':{'open':'0-','festival':'0-','between':'0a','tell':'1-','answers':'1-','endA to endD':'2-'},'e5c1':{'open':'0-','keepsake':'1-','cord':'2-','home':'1a','endA to endD':'2a'},'e4c5':{'open':'0-','devotee':'2a','prepare':'1-','together':'0-','bagtied':'2a','collector':'2-','endA to endD':'2-'},
'e4c4':{'open':'1-','trance':'1-','lost':'0-','endA':'2a','endB':'2a','endC':'2a','endD':'2a'},'e4c2':{'open':'0-','call':'1-','visit':'1-','exam':'2-','clear':'0-','endA':'1a','endB':'2a','endC':'2a','endD':'0a'},
'e4c1':{'open':'2-','storm':'0a','endA':'1-','endB':'2-','endC':'1-','endD':'0-'}}
for ch,F in O.items():
    for f,v in F.items(): r=M[ch][f].replace(' ',''); M[ch][f]=r[:7]+v[0]+r[8]+v[1]
S={'2':'●','1':'o','0':'-','-':'-','a':'ADD'}; L=['# 10 · WHAT WOULD BETTER WHICH FILM (● clearly, o a little, - leave it)','','| film | '+' | '.join(C)+' |','|'+'---|'*(len(C)+1)]; n=[0]*10; t=0
for ch,F in M.items():
    for f,r in F.items():
        r=r.replace(' ',''); assert len(r)==10,(ch,f,r); k=4 if ' to ' in f else 1; t+=k
        for i,c in enumerate(r): n[i]+=k*(c in '2a')
        L.append('| %s %s | %s |'%(ch,f,' | '.join(S[c] for c in r)))
L+=['','Clearly better in how many of the %d films and endings: '%t+', '.join('%s %d'%(c,v) for c,v in zip(C,n))+'. **Light on people and faces lead by far; blur is wanted in very few. What is asked of the lens is where a face stands in the picture and what a page cuts off (each chapter\'s section 6); no move, cut or length he directed is touched.**']
open(P+'txt/98-matrix.md','w',encoding='utf-8').write('\n'.join(L)); print(t,dict(zip(C,n)))
