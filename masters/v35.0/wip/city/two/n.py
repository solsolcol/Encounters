# n.py <dir> <tag> : the street by NIGHT: the opening's jam from the cab, the porch, the lobby films of the endings
import json,sys
d,tag=sys.argv[1:3]
film=lambda f,t,**k: dict(film=f,t=t,out=f'{tag}-{f}-{t}',**k)
S=[film('open',t) for t in (5,9,13,16.5,20,25,29,33,38,44,50,56,62,68,74,80,86,92,97)]+[film('endA',t) for t in (99,104,108,114)]+[film('endB',t) for t in (100,108,116)]+[film('endC',t) for t in (126,134)]+[film('endD',t) for t in (160,168)]
json.dump(dict(shots=S),open(f'/root/city/{d}/in/1.json','w')); print(len(S))
