# judge.py : the pairs for a blind judge out of pic/e1's l*/h* folders: numbered, X and Y by lot, the key beside the folder
import os,json,shutil,secrets
S='/tmp/claude-0/s/917798009212/scratchpad/ag/heads2/'; P=S+'pic/e1/'; O=S+'OUT/judge/'; shutil.rmtree(O,ignore_errors=True); os.makedirs(O)
L=[('2','phone',t) for t in ('turn-010.00','turn-018.60','turn-034.00','call-040.00','call-058.60','ending_A-025.20','ending_B-037.00','ending_C-003.20','ending_D-047.00')]+[('2','desk',t) for t in ('turn-003.00','turn-022.60','call-050.00','ending_A-012.00')]+[('3','phone',t) for t in ('ending_A-004.20','ending_A-009.00','ending_D-050.40','ending_A-024.10','ending_B-027.80','lift-005.70')]+[('3','desk',t) for t in ('ending_A-002.00','ending_A-018.60','ending_A-045.60','ending_B-039.70','ending_C-040.60')]
K={}; order=list(range(len(L))); order.sort(key=lambda i: secrets.randbits(32))
for n,i in enumerate(order,1):
    c,s,t=L[i]; x=secrets.randbits(1); a,b=P+'l%s%s/%s.jpg'%(c,s,t),P+'h%s%s/%s.jpg'%(c,s,t); assert os.path.exists(a) and os.path.exists(b),(a,b)
    shutil.copy(b if x else a,O+'%02d-X.jpg'%n); shutil.copy(a if x else b,O+'%02d-Y.jpg'%n); K['%02d'%n]={'new':'X' if x else 'Y','chapter':'e5c'+c,'page':s,'moment':t}
json.dump(K,open(S+'OUT/judge-key.json','w'),indent=1); print(len(K),'pairs'); os.system('du -sh '+O)
