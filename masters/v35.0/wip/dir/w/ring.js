const o={}; for (const n of RING.order) o[n]=[+RING.at[n].x.toFixed(2),+RING.at[n].z.toFixed(2),+(RING.at[n].ry*57.3).toFixed(0)];
o.c=RING.c; o.me=RING.me; o.faceIn=+(faceIn(RS.ring)*57.3).toFixed(0); o.RS=RS; o.XS=XS;
o.fence={}; for (const n of FENCE.order) o.fence[n]=[+FENCE.at[n].x.toFixed(2),+FENCE.at[n].z.toFixed(2),+(FENCE.at[n].ry*57.3).toFixed(0)];
o.turnF=+(faceIn(STATION.turn.line.s)*57.3).toFixed(0); o.st=STATION; o.p=[roadPos(RS.ring,0),roadPos(RS.ring+5,0),roadPos(RS.ring,2),roadPos(RS.ring,-4)];
o.hips={}; for (const n of NINE) { const P=cast[n]; o.hips[n]=P&&P.H?+P.H.toFixed(2):null; }
return JSON.stringify(o);
