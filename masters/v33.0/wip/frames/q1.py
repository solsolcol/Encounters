import sys; sys.path.insert(0,'/home/user/Encounters/tools/lab'); from hot import *
r=put('frames',"(()=>{ const o={}; o.R6o=[R6.X(0),R6.Z(0),R6.X(1),R6.Z(1)]; o.FL9=[FL9.x,FL9.z]; o.dz4=FL9.z+doorZ(B914); o.dz6=FL9.z+doorZ(B916); o.COR=COR; o.LC=WORLD.LOBCHAIR; o.LB=WORLD.place.LB; o.asp=camera.aspect; return JSON.stringify(o); })()",60)
print(r[:900])
