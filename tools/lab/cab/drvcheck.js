(()=>{ try { const P=cast.driver, sd=window.__SD, SG=window.__SG, TT=__T__, out={ t:TT };
  const F=F1.curFilm; P.eb=null; FT55=TT; F.frame(TT); P.eb=null; F.frame(TT);
  const cw=(p)=>{ const q=WORLD.cabWorld(p); return new THREE.Vector3(q.x,q.y,q.z); }; const C0=cw([0,0,0]), ex=cw([1,0,0]).sub(C0), ey=cw([0,1,0]).sub(C0), ez=cw([0,0,1]).sub(C0);
  const toCab=(v,o)=>{ const dx=v.x-C0.x, dy=v.y-C0.y, dz=v.z-C0.z; return o.set(dx*ex.x+dy*ex.y+dz*ex.z, dx*ey.x+dy*ey.y+dz*ey.z, dx*ez.x+dy*ez.y+dz*ez.z); };
  const bone=(n)=>{ let b=null; P.group.traverse(o=>{ if(!b&&o.isBone&&o.name===n) b=o; }); return b; };
  P.group.updateWorldMatrix(true,true); P.group.updateMatrixWorld(true);
  const v=new THREE.Vector3(), reg={}, ex2={}, prof={}; let n=0, headTop=-9, lowSole=9; const HV={Left:[],Right:[]}, LEGP=[];
  P.group.traverse(o=>{ if(!o.isSkinnedMesh||!o.visible) return; o.skeleton.update(); const g=o.geometry, N=g.attributes.position.count, st=Math.max(1,Math.floor(N/7000)), si=g.attributes.skinIndex, sw=g.attributes.skinWeight, bn=o.skeleton.bones;
    for (let i=0;i<N;i+=st) { o.getVertexPosition(i,v); v.applyMatrix4(o.matrixWorld); toCab(v,v); n++;
      let bi=si.getX(i), bw=sw.getX(i); if (sw.getY(i)>bw) { bi=si.getY(i); bw=sw.getY(i); } if (sw.getZ(i)>bw) { bi=si.getZ(i); bw=sw.getZ(i); } const nm=bn[bi].name, part=/Foot|Toe/.test(nm)?'foot':/UpLeg/.test(nm)?'thigh':/Leg/.test(nm)?'shin':/Hand/.test(nm)?'hand':/ForeArm/.test(nm)?'forearm':/Arm|Shoulder/.test(nm)?'arm':/Head|head|neck/.test(nm)?'head':'torso';
      if (v.y>headTop) headTop=v.y; if (part==='foot') lowSole=Math.min(lowSole, v.y-0.24);
      if (part==='hand') HV[/Left/.test(nm)?'Left':'Right'].push(v.x,v.y,v.z); if (part==='thigh'||part==='shin') LEGP.push(v.x,v.y,v.z);
      if ((part==='torso'||part==='head'||part==='arm') && Math.abs(v.x-0.42)<0.12 && v.y>0.5 && v.y<1.4) { const k=(Math.floor(v.y/0.05)*0.05).toFixed(2); if (!(k in prof) || v.z>prof[k]) prof[k]=v.z; }
      const r=sd(v.x,v.y,v.z,2); if (r && r[0]<-0.006 && r[0]>-0.045) { const where = v.y>1.3?'roof': v.x>0.63?'door': v.x<0.2?'console': (v.z<-0.5&&v.y>0.66)?'wheel': v.y<0.33?'floor': v.z>-0.09&&v.y>0.5?'seatback': 'cushion', k=part+'>'+where, q=reg[k]||(reg[k]=[0,0]); q[0]++; if (r[0]<q[1]) { q[1]=r[0]; ex2[k]=[+v.x.toFixed(2),+v.y.toFixed(2),+v.z.toFixed(2)]; } } } });
  out.inside=Object.fromEntries(Object.entries(reg).map(([k,r])=>[k, r[0]+' pts, deepest '+(-r[1]*100).toFixed(1)+' cm at '+ex2[k].join(',')]));
  out.headTopY=+headTop.toFixed(3); out.soleOverFloorCm=+(lowSole*100).toFixed(1); out.gaps={}; for (const S0 of ['Left','Right']) { let best=9; const H=HV[S0]; for (let a=0;a<H.length;a+=3) for (let k=0;k<LEGP.length;k+=3) { const dx=H[a]-LEGP[k], dy=H[a+1]-LEGP[k+1], dz=H[a+2]-LEGP[k+2], d=dx*dx+dy*dy+dz*dz; if (d<best) best=d; } out.gaps[S0]=+(Math.sqrt(best)*100).toFixed(2); }
  out.prof=Object.keys(prof).sort().map(k=>[+k, +prof[k].toFixed(3), (()=>{ const f=SG.front.at(0.42, +k+0.025); return f===f? +f.toFixed(3):null; })()]);
  const b=(nm)=>{ const q=bone(nm).getWorldPosition(new THREE.Vector3()); toCab(q,q); return [+q.x.toFixed(3),+q.y.toFixed(3),+q.z.toFixed(3)]; }; out.bones={ hips:b('Hips'), spine:b('Spine'), neck:b('neck'), head:b('Head'), headEnd:b('head_end'), kneeL:b('LeftLeg'), kneeR:b('RightLeg'), ankleL:b('LeftFoot'), ankleR:b('RightFoot'), handL:b('LeftHand'), handR:b('RightHand') };
  out.state={ hd:!!P.hd, legs:!!P.restLegs, to:!!P.sliftTo, tilt:+(P.group.rotation.x*57.3).toFixed(1), order:P.group.rotation.order, seat:WORLD.CAB.seats.driver.map(x=>+x.toFixed(3)) };
  return JSON.stringify(out); } catch(e) { return 'ERR '+e.message+' '+(e.stack||'').slice(0,300); } })()
