(()=>{ try { const P=cast.driver, K=WORLD.CAB, C=__C__, take=TAKES.driver.rest, F=F1.curFilm, TT=C.t||30, out={};
  const bone=(n)=>{ let b=null; P.group.traverse(o=>{ if(!b&&o.isBone&&o.name===n) b=o; }); return b; };
  const cw=(p)=>{ const q=WORLD.cabWorld(p); return new THREE.Vector3(q.x,q.y,q.z); };
  const fr=()=>{ P.eb=null; FT55=TT; F.frame(TT); P.eb=null; F.frame(TT); };
  /* 1. CLEAN: every bone of his as the take itself has it (the mixer does not write a bone again whose value did not change, so anything a lab script left on a bone stays) */
  const clean=()=>{ const act=P.acts[take], clip=act.getClip(), tm=act.time; let n=0; for (const tr of clip.tracks) { const pn=THREE.PropertyBinding.parseTrackName(tr.name), b=bone(pn.nodeName); if (!b) continue; const v=tr.createInterpolant(new Float32Array(tr.getValueSize())).evaluate(tm); if (pn.propertyName==='quaternion') { b.quaternion.fromArray(v).normalize(); n++; } else if (pn.propertyName==='position') b.position.fromArray(v); } return [n, +tm.toFixed(3)]; };
  K.drvFit=null; P.restLegs=null; P.sliftTo=null; P.sliftOn=null; P.sliftBy={ [take]: null }; K.seats.driver=[C.x, C.y, C.z];
  P.group.rotation.order='YXZ'; P.group.rotation.x=0; fr(); out.clean=clean(); P.group.updateWorldMatrix(true,true); P.group.updateMatrixWorld(true);
  /* 2. the feet flat as his bind has them (the ankle-to-toe line at its bind slope), then toes up by fp about the car's own left-to-right line: heels on the floor, toes on the toe board */
  let sk=null; P.group.traverse(o=>{ if(o.isSkinnedMesh&&!sk) sk=o.skeleton; }); const bp=(b)=>new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(sk.boneInverses[sk.bones.indexOf(b)]).invert());
  const carX=cw([1,0,0]).sub(cw([0,0,0])).normalize(), W={};
  for (const S0 of ['Left','Right']) { const f=bone(S0+'Foot'), tb=bone(S0+'ToeBase'), q=f.getWorldQuaternion(new THREE.Quaternion()), a=f.getWorldPosition(new THREE.Vector3()), d=tb.getWorldPosition(new THREE.Vector3()).sub(a), db=bp(tb).sub(bp(f)), pb=Math.atan2(-db.y, Math.hypot(db.x,db.z));
    const h=d.clone(); h.y=0; h.normalize().multiplyScalar(Math.cos(pb)); h.y=-Math.sin(pb); const fix=new THREE.Quaternion().setFromUnitVectors(d.clone().normalize(), h.normalize());
    W[S0]=new THREE.Quaternion().setFromAxisAngle(carX, (C.fp||0)*Math.PI/180).multiply(fix.multiply(q)); }
  /* 3. his recline, then each leg's ankle and knee direction in his own frame */
  P.group.rotation.x=-C.tilt*Math.PI/180; P.group.updateWorldMatrix(true,true); P.group.updateMatrixWorld(true); const gq=P.group.getWorldQuaternion(new THREE.Quaternion()), legs={};
  for (const S0 of ['Left','Right']) { const up=bone(S0+'UpLeg'), a=C.feet[S0], hip=up.getWorldPosition(new THREE.Vector3()), aw=cw(a), pw=hip.clone().add(aw).multiplyScalar(0.5).add(cw([a[0]+C.kx[S0], a[1]+0.6, a[2]+0.25]).sub(cw(a)));
    legs[S0]={ ank:P.group.worldToLocal(aw.clone()).toArray().map(x=>+x.toFixed(4)), pole:P.group.worldToLocal(pw.clone()).toArray().map(x=>+x.toFixed(4)), footQ:gq.clone().invert().multiply(W[S0]).toArray().map(x=>+x.toFixed(5)) }; }
  /* 4. the legs laid by the game's own code, no arms yet; then each wrist's height found: the hand's skin `gap` clear of the leg under it */
  K.drvFit={ legs, arms:{} }; K.seats.driver=[C.x, C.y, C.z, C.tilt*Math.PI/180]; P.restLegs=null; P.sliftTo=null; fr(); P.sliftTo=null; P.sliftBy={ [take]: null }; fr();
  P.group.updateWorldMatrix(true,true); P.group.updateMatrixWorld(true); const v=new THREE.Vector3(); let mesh=null; P.group.traverse(o=>{ if(o.isSkinnedMesh&&o.visible&&!mesh) mesh=o; });
  const g=mesh.geometry, N=g.attributes.position.count, si=g.attributes.skinIndex, sw=g.attributes.skinWeight, bn=mesh.skeleton.bones, HV={Left:[],Right:[]}, LV=[];
  for (let i=0;i<N;i++) { let bi=si.getX(i), bw=sw.getX(i); if (sw.getY(i)>bw) { bi=si.getY(i); bw=sw.getY(i); } if (sw.getZ(i)>bw) { bi=si.getZ(i); bw=sw.getZ(i); } const nm=bn[bi].name; if (/^LeftHand/.test(nm)) HV.Left.push(i); else if (/^RightHand/.test(nm)) HV.Right.push(i); else if (/(UpLeg|Leg)$/.test(nm)) LV.push(i); }
  mesh.skeleton.update(); const LP=new Float32Array(LV.length*3); LV.forEach((i,k)=>{ mesh.getVertexPosition(i,v); v.applyMatrix4(mesh.matrixWorld); LP[k*3]=v.x; LP[k*3+1]=v.y; LP[k*3+2]=v.z; });
  const arms={}; for (const S0 of ['Left','Right']) { const up=bone(S0+'Arm'), fo=bone(S0+'ForeArm'), hd=bone(S0+'Hand'), q0=up.quaternion.clone(), q1=fo.quaternion.clone(), h=C.hands[S0], po=C.pole[S0], pole=cw([h[0]+(S0==='Left'?-po[0]:po[0]), h[1]+po[1], h[2]+po[2]]);
    const gap=(y)=>{ up.quaternion.copy(q0); fo.quaternion.copy(q1); up.updateWorldMatrix(true,true); armTo({ up, fore:fo, hand:hd }, cw([h[0],y,h[2]]), pole); P.group.updateMatrixWorld(true); mesh.skeleton.update(); let best=9, low=9;
      for (const i of HV[S0]) { mesh.getVertexPosition(i,v); v.applyMatrix4(mesh.matrixWorld); for (let k=0;k<LP.length;k+=3) { const dx=v.x-LP[k], dy=v.y-LP[k+1], dz=v.z-LP[k+2], d=dx*dx+dy*dy+dz*dz; if (d<best) { best=d; low=dy; } } } return [Math.sqrt(best), low]; };
    let lo=h[1]-0.10, hi=h[1]+0.14; for (let k=0;k<13;k++) { const y=(lo+hi)/2, r=gap(y); if (r[0]>C.gap && r[1]>=0) hi=y; else lo=y; } const yF=hi+(C.margin||0), rF=gap(yF);
    arms[S0]={ at:P.group.worldToLocal(cw([h[0],yF,h[2]])).toArray().map(x=>+x.toFixed(4)), pole:P.group.worldToLocal(pole.clone()).toArray().map(x=>+x.toFixed(4)) }; out['gap'+S0]=+(rF[0]*100).toFixed(2); out['wristY'+S0]=+yF.toFixed(4);
    up.quaternion.copy(q0); fo.quaternion.copy(q1); up.updateWorldMatrix(true,true); }
  /* 5. everything through the game's own code from here */
  K.drvFit={ legs, arms }; P.restLegs=null; P.sliftTo=null; P.sliftBy=null; P.sliftOn=null; fr(); fr();
  out.seat=K.seats.driver.map(x=>+x.toFixed(4)); out.drvFit=K.drvFit; out.state={ legs:!!P.restLegs, to:!!P.sliftTo };
  return JSON.stringify(out); } catch(e) { return 'ERR '+e.message+' '+(e.stack||'').slice(0,400); } })()
