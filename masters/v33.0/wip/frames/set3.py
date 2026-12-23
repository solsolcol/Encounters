import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from live import *
base()
print(ev("return JSON.stringify(WORLD.RL.G.L)")); 
for v in (0.35,):
    print(ev("WORLD.RL.G.L.street=%s; return 'street '+WORLD.RL.G.L.street"%v)); pic('O',47.0,'O47st%d'%int(v*100)); pic('C',142,'C142st%d'%int(v*100))
# asleep: from low in front, and from the side at three depths
C=(4.45,77.7)
L="let U=WORLD.RL; if(!window.FLS0){ window.FLS0=filmLightSet; } "
print(ev("window.AFL={rim:[0.30,0.30,0.31],key:[0.24,0.24,0.25],face:[0.44,0.44,0.45],side:1}; filmLightSet(window.AFL); return 'light'"))
pic('C',146.4,'Cfront',[C[0]+0.34,0.68,C[1]+1.32],[C[0],0.98,C[1]+0.10],38,pre="filmLightSet(window.AFL)")
pic('C',146.4,'Cfront2',[C[0]+0.52,0.80,C[1]+1.30],[C[0],0.99,C[1]+0.10],38,pre="filmLightSet(window.AFL)")
for d in (0.10,0.02):
    print(ev("SEAT55.dozeDf=%s; return 'df '+SEAT55.dozeDf"%d)); pic('C',146.4,'Cside%d'%int(d*100),[C[0]+1.55,0.72,C[1]+0.25],[C[0],0.62,C[1]+0.12],46)
print(ev("SEAT55.dozeDf=0.10; filmLightSet(null); return 'back'"))
