(()=>{ try { const T=window.__CABT; if(!T) return 'run fit.js first';
  /* a grid of the cab's triangles (cab frame), 5 cm cells */
  if (!window.__VG) { const C=0.05, X0=-0.2, Y0=-0.1, Z0=-1.15, NX=25, NY=33, NZ=35, cells=new Map(); const key=(i,j,k)=>(i*NY+j)*NZ+k;
    for (let t=0;t<T.length;t+=9) { const i0=Math.max(0,Math.floor((Math.min(T[t],T[t+3],T[t+6])-X0)/C)), i1=Math.min(NX-1,Math.floor((Math.max(T[t],T[t+3],T[t+6])-X0)/C)), j0=Math.max(0,Math.floor((Math.min(T[t+1],T[t+4],T[t+7])-Y0)/C)), j1=Math.min(NY-1,Math.floor((Math.max(T[t+1],T[t+4],T[t+7])-Y0)/C)), k0=Math.max(0,Math.floor((Math.min(T[t+2],T[t+5],T[t+8])-Z0)/C)), k1=Math.min(NZ-1,Math.floor((Math.max(T[t+2],T[t+5],T[t+8])-Z0)/C));
      for (let i=i0;i<=i1;i++) for (let j=j0;j<=j1;j++) for (let k=k0;k<=k1;k++) { const q=key(i,j,k); let a=cells.get(q); if(!a) cells.set(q,a=[]); a.push(t); } }
    window.__VG={ C, X0, Y0, Z0, NX, NY, NZ, cells, key }; }
  const G=window.__VG;
  /* signed distance of a point to the nearest cab triangle within `R` cells: + on the side its normal faces (the cabin's air), - behind it */
  const sd=(px,py,pz,R=2)=>{ const ci=Math.floor((px-G.X0)/G.C), cj=Math.floor((py-G.Y0)/G.C), ck=Math.floor((pz-G.Z0)/G.C); let best=1e9, sg=0, bt=-1;
    for (let i=ci-R;i<=ci+R;i++) { if(i<0||i>=G.NX) continue; for (let j=cj-R;j<=cj+R;j++) { if(j<0||j>=G.NY) continue; for (let k=ck-R;k<=ck+R;k++) { if(k<0||k>=G.NZ) continue; const a=G.cells.get(G.key(i,j,k)); if(!a) continue;
      for (const t of a) { const ax=T[t],ay=T[t+1],az=T[t+2], abx=T[t+3]-ax, aby=T[t+4]-ay, abz=T[t+5]-az, acx=T[t+6]-ax, acy=T[t+7]-ay, acz=T[t+8]-az, apx=px-ax, apy=py-ay, apz=pz-az;
        const d1=abx*apx+aby*apy+abz*apz, d2=acx*apx+acy*apy+acz*apz; let qx,qy,qz;
        if (d1<=0&&d2<=0) { qx=ax;qy=ay;qz=az; } else { const bpx=apx-abx,bpy=apy-aby,bpz=apz-abz, d3=abx*bpx+aby*bpy+abz*bpz, d4=acx*bpx+acy*bpy+acz*bpz;
          if (d3>=0&&d4<=d3) { qx=ax+abx;qy=ay+aby;qz=az+abz; } else { const vc=d1*d4-d3*d2; if (vc<=0&&d1>=0&&d3<=0) { const v=d1/(d1-d3); qx=ax+v*abx;qy=ay+v*aby;qz=az+v*abz; } else { const cpx=apx-acx,cpy=apy-acy,cpz=apz-acz, d5=abx*cpx+aby*cpy+abz*cpz, d6=acx*cpx+acy*cpy+acz*cpz;
            if (d6>=0&&d5<=d6) { qx=ax+acx;qy=ay+acy;qz=az+acz; } else { const vb=d5*d2-d1*d6; if (vb<=0&&d2>=0&&d6<=0) { const w=d2/(d2-d6); qx=ax+w*acx;qy=ay+w*acy;qz=az+w*acz; } else { const va=d3*d6-d5*d4; if (va<=0&&(d4-d3)>=0&&(d5-d6)>=0) { const w=(d4-d3)/((d4-d3)+(d5-d6)); qx=ax+abx+w*(acx-abx);qy=ay+aby+w*(acy-aby);qz=az+abz+w*(acz-abz); }
              else { const den=1/(va+vb+vc), v=vb*den, w=vc*den; qx=ax+abx*v+acx*w;qy=ay+aby*v+acy*w;qz=az+abz*v+acz*w; } } } } } }
        const dx=px-qx, dy=py-qy, dz=pz-qz, d=dx*dx+dy*dy+dz*dz; if (d<best) { best=d; const nx=aby*acz-abz*acy, ny=abz*acx-abx*acz, nz=abx*acy-aby*acx; sg=dx*nx+dy*ny+dz*nz; bt=t; } } } } }
    return best>1e8 ? null : [Math.sqrt(best)*(sg<0?-1:1), bt]; };
  window.__SD=sd; const out={ cells:G.cells.size };
  /* is the cab wound with its normals to the air? points in the open cabin, and points inside the seat */
  out.air=[[0.39,1.25,-0.3],[0.39,0.95,-0.45],[0.0,1.0,-0.3],[0.39,0.3,-0.75],[0.2,0.75,-0.35]].map(p=>{ const r=sd(p[0],p[1],p[2],3); return r? +r[0].toFixed(3):null; });
  out.solid=[[0.39,0.45,-0.25],[0.39,0.42,-0.4],[0.39,0.8,0.1],[0.39,0.95,0.2],[0.3,0.4,-0.15]].map(p=>{ const r=sd(p[0],p[1],p[2],3); return r? +r[0].toFixed(3):null; });
  /* profiles down the driver's middle and each leg's line: the first surface met from above (max y) and the floor */
  const col=(x,z,y0,y1)=>{ let top=-9; for (let t=0;t<T.length;t+=9) { const ax=T[t],az=T[t+2],bx=T[t+3],bz=T[t+5],cx=T[t+6],cz=T[t+8], det=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz); if (Math.abs(det)<1e-12) continue; const s=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/det, u=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/det, r=1-s-u; if (s<0||u<0||r<0) continue; const y=s*T[t+1]+u*T[t+4]+r*T[t+7]; if (y>=y0&&y<=y1&&y>top) top=y; } return top>-8? +top.toFixed(3):null; };
  out.cushionTop={}; for (const x of [0.28,0.39,0.50]) out.cushionTop[x]=[-0.70,-0.65,-0.60,-0.55,-0.50,-0.45,-0.40,-0.30,-0.20,-0.10].map(z=>col(x,z,0.28,0.70));
  out.floor={}; for (const x of [0.25,0.39,0.52]) out.floor[x]=[-0.95,-0.85,-0.75,-0.65,-0.55,-0.45,-0.35].map(z=>col(x,z,-0.1,0.27));
  return JSON.stringify(out); } catch(e) { return 'ERR '+e.message+' '+(e.stack||'').slice(0,300); } })()
