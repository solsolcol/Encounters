import { open } from './page.mjs'; const T0=process.hrtime.bigint(), el=()=>(Number(process.hrtime.bigint()-T0)/1e9).toFixed(1)+'s'; const real=console.log; const ch=process.argv[2]||'e5c3';
const P=await open({ch}); real(el(),'scripts in; errs',P.errs.slice(0,4),'enc',typeof globalThis.__enc);
if(!globalThis.__enc) process.exit(1); const E=globalThis.__enc; for(let i=0;i<60;i++) await P.step(33,2); real(el(),'state',E.getState(),'errs',P.errs.slice(0,3).join('\n'));
document.getElementById('startBtn').click(); let last=''; for(let i=0;i<6000;i++){ await P.step(33,2); const s=E.getState()+(E.cine.active()?' cine '+E.cine.t().toFixed(1)+'/'+E.cine.dur().toFixed(1):''); if(i%200===0||s.split(' ')[0]!==last){ last=s.split(' ')[0]; real(el(),i,s,'pending',E.loads().pending,'errs',P.errs.length,'MB',(P.bytes/1048576).toFixed(0)); } if(E.cine.active()&&E.cine.t()>5) break; }
real(P.errs.slice(0,8).join('\n---\n')); real(P.log.slice(0,8).join('\n')); process.exit(0);
