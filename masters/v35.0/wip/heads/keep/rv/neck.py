import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from body import *
R=[]
for f in sys.argv[2:]:
    b=Body(f); at=b.c.copy(); at[1]=b.lo[1]+(b.hi[1]-b.lo[1])*.86; print(f.split('/')[-1],{n:(q['N'],len(q['idx'])) for n,q in b.P.items()},[ (n,q['im'].shape) for n,q in b.P.items() if q['im'] is not None]); R.append(see(b,at=at,half=(150,190),k=3.6,lit=False)); R.append(see(b,at=at,half=(150,190),k=3.6,yaw=-30))
cv2.imwrite(sys.argv[1],np.hstack(R))
