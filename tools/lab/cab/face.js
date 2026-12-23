(()=>{ try { const out={}; const cw=(p)=>{ const q=WORLD.cabWorld(p); return new THREE.Vector3(q.x,q.y,q.z); }; const C0=cw([0,0,0]), ex=cw([1,0,0]).sub(C0), ey=cw([0,1,0]).sub(C0), ez=cw([0,0,1]).sub(C0);
  for (const nm of ['driver','zavier','cheryl']) { const P=cast[nm]; if (!P||!P.head||!P.headRest) { out[nm]='no head'; continue; } P.group.updateWorldMatrix(true,true); const q=P.head.getWorldQuaternion(new THREE.Quaternion());
    const F=new THREE.Vector3(0,0,1).applyQuaternion(P.headRest).applyQuaternion(q).normalize(), U=new THREE.Vector3(0,1,0).applyQuaternion(P.headRest).applyQuaternion(q).normalize();
    const f=[F.dot(ex),F.dot(ey),F.dot(ez)], u=[U.dot(ex),U.dot(ey),U.dot(ez)];
    out[nm]={ facePitchUpDeg:+(Math.asin(f[1])*57.2958).toFixed(1), faceYawFromNoseDeg:+(Math.atan2(f[0],-f[2])*57.2958).toFixed(1), headRollDeg:+(Math.atan2(u[0],u[1])*57.2958).toFixed(1) }; }
  /* the wheel's rim: every cab triangle corner in the wheel's region */
  const T=window.__CABT; let x0=9,x1=-9,y0=9,y1=-9,z0=9,z1=-9,n=0; const low=[]; for (let t=0;t<T.length;t+=3) { const x=T[t], y=T[t+1], z=T[t+2]; if (z<-0.48&&z>-0.70&&y>0.66&&y<1.12&&x>0.15&&x<0.70) { n++; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; if(z<z0)z0=z; if(z>z1)z1=z; if (y<0.74) low.push([+x.toFixed(3),+y.toFixed(3),+z.toFixed(3)]); } }
  out.wheel={ n, x:[+x0.toFixed(3),+x1.toFixed(3)], y:[+y0.toFixed(3),+y1.toFixed(3)], z:[+z0.toFixed(3),+z1.toFixed(3)] };
  /* the rim's lowest height at each x across it (2 cm steps) */
  const by={}; for (const p of low) { const k=(Math.round(p[0]/0.02)*0.02).toFixed(2); if (!(k in by)||p[1]<by[k][0]) by[k]=[p[1],p[2]]; } out.rimLow=Object.keys(by).sort().map(k=>k+': y '+by[k][0]+' z '+by[k][1]).join(' | ');
  return JSON.stringify(out); } catch(e) { return 'ERR '+e.message; } })()
