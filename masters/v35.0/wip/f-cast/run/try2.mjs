import { open, page } from './page.mjs'; const real=console.log, T0=process.hrtime.bigint(), el=()=>(Number(process.hrtime.bigint()-T0)/1e9).toFixed(1)+'s'; const ch=process.argv[2]||'e5c3';
page.patch=(f,c)=> f.startsWith('game.') ? c.replace('var o0={};RF(o0,{','var o0={};globalThis.__THREE=o0;RF(o0,{') : c;
const P=await open({ch}); const E=globalThis.__enc; for(let i=0;i<40;i++) await P.step(33,2); real(el(),E.getState(),'THREE',typeof globalThis.__THREE, globalThis.__THREE&&typeof globalThis.__THREE.Raycaster);
E.renderer.render=(s,c)=>{ if(s.matrixWorldAutoUpdate!==false) s.updateMatrixWorld(); if(!c.parent) c.updateMatrixWorld(); };
document.getElementById('startBtn').click(); for(let i=0;i<4000&&!(E.cine.active()&&E.cine.t()>0.5);i++) await P.step(33,3); real(el(),'film',E.cine.dur());
for(let i=0;i<600&&E.cine.active();i++) await P.step(66,1);
real(el(),'state',E.getState(),'cine',E.cine.active()?E.cine.t():'-'); real('voices',JSON.stringify(E.voices().slice(0,6))); real('stings',JSON.stringify(E.stings().slice(0,4)));
const seen=[]; E.scene.traverse(o=>{ if(!o.isSkinnedMesh) return; let v=true; for(let a=o;a;a=a.parent) if(!a.visible) v=false; const hb=o.skeleton.bones.find(b=>/head/i.test(b.name)&&!/end|top|front/i.test(b.name)); seen.push([v,o.name,o.geometry.attributes.position.count,o.geometry.index?o.geometry.index.count/3:0,hb&&hb.name,(o.material&&o.material.name)||'',o.parent&&o.parent.name]); }); real(seen.length); for(const s of seen.slice(0,40)) real(JSON.stringify(s));
real('films',Object.keys(E.chapter.films||{}),'scenes',(E.chapter.scenes||[]).length,'errs',P.errs.slice(0,4).join('\n')); process.exit(0);
