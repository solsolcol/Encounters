const o={}; for (const n of RING.order) o[n]=[+RING.at[n].x.toFixed(2),+RING.at[n].z.toFixed(2)]; const f={}; for (const n of FENCE.order) f[n]=[+FENCE.at[n].x.toFixed(2),+FENCE.at[n].z.toFixed(2),+(FENCE.at[n].ry*57.3).toFixed(0)];
const L={}; for (const [k,ord,st] of [['turn',LINE.back.filter(n=>n!=='ryan'),STATION.turn],['in',LINE.in,STATION.in],['fence',LINE.back,STATION.fence]]) { L[k]={}; ord.forEach((n,i)=>{const q=lineSpot(i,ord.length,st.line.s,st.line.dir),[x,z]=roadPos(q.s,q.d); L[k][n]=[+x.toFixed(2),+z.toFixed(2)];}); }
return JSON.stringify({ring:o,fence:f,line:L,me:RING.me});
