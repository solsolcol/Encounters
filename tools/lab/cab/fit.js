(()=>{ try { const P=cast.driver, K=WORLD.CAB; let cabG=null; scene.traverse(o=>{ if(!cabG && o.isMesh && !o.isSkinnedMesh && o.name==='cab_1') cabG=o; });
  if (!cabG) return 'no cab mesh';
  const cw=(p)=>{ const q=WORLD.cabWorld(p); return new THREE.Vector3(q.x,q.y,q.z); }; const C0=cw([0,0,0]), ex=cw([1,0,0]).sub(C0), ey=cw([0,1,0]).sub(C0), ez=cw([0,0,1]).sub(C0);
  const toCab=(v,o)=>{ const dx=v.x-C0.x, dy=v.y-C0.y, dz=v.z-C0.z; o.set(dx*ex.x+dy*ex.y+dz*ex.z, dx*ey.x+dy*ey.y+dz*ey.z, dx*ez.x+dy*ez.y+dz*ez.z); return o; };
  if (!window.__CABT) { const T=[], a=new THREE.Vector3(), b=new THREE.Vector3(), c=new THREE.Vector3(); cabG.updateMatrixWorld(true); const p=cabG.geometry.attributes.position, idx=cabG.geometry.index, N=idx?idx.count:p.count, M=cabG.matrixWorld;
    for (let i=0;i<N;i+=3) { a.fromBufferAttribute(p, idx?idx.getX(i):i).applyMatrix4(M); b.fromBufferAttribute(p, idx?idx.getX(i+1):i+1).applyMatrix4(M); c.fromBufferAttribute(p, idx?idx.getX(i+2):i+2).applyMatrix4(M); toCab(a,a); toCab(b,b); toCab(c,c);
      if (Math.max(a.x,b.x,c.x)<-0.15 || Math.min(a.x,b.x,c.x)>1.0 || Math.max(a.z,b.z,c.z)<-1.1 || Math.min(a.z,b.z,c.z)>0.55 || Math.min(a.y,b.y,c.y)>1.5) continue; T.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z); }
    window.__CABT=new Float32Array(T); window.__CABAT=[C0.x,C0.y,C0.z]; }
  const T=window.__CABT, out={ tris:T.length/9 };
  /* grids: the seat back's front (min z) and rear (max z) faces over (x,y); the cushion's top (max y) over (x,z) */
  const grid=(u0,u1,v0,v1,pick,w0,w1,far)=>{ const C=0.02, NU=Math.round((u1-u0)/C), NV=Math.round((v1-v0)/C), G=new Float32Array(NU*NV).fill(NaN);
    for (let i=0;i<T.length;i+=9) { const A=pick(T,i), B=pick(T,i+3), D=pick(T,i+6); if (Math.max(A[2],B[2],D[2])<w0 || Math.min(A[2],B[2],D[2])>w1) continue; const det=(B[1]-D[1])*(A[0]-D[0])+(D[0]-B[0])*(A[1]-D[1]); if (Math.abs(det)<1e-10) continue;
      const i0=Math.max(0,Math.floor((Math.min(A[0],B[0],D[0])-u0)/C)), i1=Math.min(NU-1,Math.floor((Math.max(A[0],B[0],D[0])-u0)/C)), j0=Math.max(0,Math.floor((Math.min(A[1],B[1],D[1])-v0)/C)), j1=Math.min(NV-1,Math.floor((Math.max(A[1],B[1],D[1])-v0)/C));
      for (let j=j0;j<=j1;j++) for (let k=i0;k<=i1;k++) { const u=u0+(k+0.5)*C, v=v0+(j+0.5)*C, s=((B[1]-D[1])*(u-D[0])+(D[0]-B[0])*(v-D[1]))/det, t=((D[1]-A[1])*(u-D[0])+(A[0]-D[0])*(v-D[1]))/det, r=1-s-t; if (s<-0.001||t<-0.001||r<-0.001) continue;
        const w=s*A[2]+t*B[2]+r*D[2]; if (w<w0||w>w1) continue; const q=j*NU+k, g=G[q]; if (g!==g || (far? w>g : w<g)) G[q]=w; } }
    return { G, NU, NV, u0, v0, C, at(u,v){ const k=Math.floor((u-u0)/C), j=Math.floor((v-v0)/C); if (k<0||j<0||k>=NU||j>=NV) return NaN; return G[j*NU+k]; } }; };
  if (!window.__SG) window.__SG={ front: grid(0.12,0.66,0.45,1.15,(T,i)=>[T[i],T[i+1],T[i+2]],-0.30,0.45,false), rear: grid(0.12,0.66,0.45,1.15,(T,i)=>[T[i],T[i+1],T[i+2]],0.0,0.45,true), top: grid(0.12,0.66,-0.60,0.05,(T,i)=>[T[i],T[i+2],T[i+1]],0.30,0.66,true) };
  const SG=window.__SG; out.frontMid=[0.55,0.65,0.75,0.85,0.95,1.05].map(y=>+SG.front.at(0.39,y).toFixed(3)); out.rearMid=[0.55,0.65,0.75,0.85,0.95,1.05].map(y=>+SG.rear.at(0.39,y).toFixed(3)); out.topMid=[-0.5,-0.4,-0.3,-0.2,-0.1,0.0].map(z=>+SG.top.at(0.39,z).toFixed(3));
  /* the driver's posed skin in the cab's frame */
  P.group.updateWorldMatrix(true,true); const pts=[], v=new THREE.Vector3(); P.group.traverse(o=>{ if(!o.isSkinnedMesh||!o.visible) return; o.skeleton.update(); const N=o.geometry.attributes.position.count, st=Math.max(1,Math.floor(N/5000)); for (let i=0;i<N;i+=st) { o.getVertexPosition(i,v); v.applyMatrix4(o.matrixWorld); toCab(v,v); pts.push(v.x,v.y,v.z); } });
  out.pts=pts.length/3; window.__DRVPTS=new Float32Array(pts);
  const stat=(dz,dy)=>{ let behind=0, inBack=0, maxBack=-9, gapSh=9, sink=-9, nS=0, floatMin=9; for (let i=0;i<pts.length;i+=3) { const x=pts[i], y=pts[i+1]+dy, z=pts[i+2]+dz; const r=SG.rear.at(x,y), f=SG.front.at(x,y), t=SG.top.at(x,z);
      if (r===r && z>r+0.003) behind++; if (f===f && y>0.62) { const d=z-f; if (d>maxBack) maxBack=d; if (d>0.01) inBack++; if (y>0.92 && y<1.05 && Math.abs(x-0.39)<0.12) gapSh=Math.min(gapSh, f-z); }
      if (t===t && y<0.75 && z<-0.02) { const d=t-y; if (d>sink) sink=d; if (d>0.01) nS++; floatMin=Math.min(floatMin, y-t); } }
    return { dz, dy, behindRear:behind, intoBackCm:+(maxBack*100).toFixed(1), pointsInBack:inBack, shoulderGapCm:+(gapSh*100).toFixed(1), intoCushionCm:+(sink*100).toFixed(1), pointsInCushion:nS, lowestOverCushionCm:+(floatMin*100).toFixed(1) }; };
  out.fit=[]; for (const dz of [0.085,0.06,0.04,0.02,0,-0.02,-0.04]) out.fit.push(stat(dz,0)); out.fitY=[]; for (const dy of [-0.02,0,0.02,0.04]) out.fitY.push(stat(0,dy));
  out.seat=K.seats.driver; return JSON.stringify(out); } catch(e) { return 'ERR '+e.message+' '+(e.stack||'').slice(0,300); } })()
