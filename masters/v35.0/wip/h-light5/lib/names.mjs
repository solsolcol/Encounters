import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const R=createRequire('/home/user/Encounters/package.json'); const acorn=R('acorn');
const src=fs.readFileSync(process.argv[2],'utf8'), T=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script',allowReturnOutsideFunction:true}); const want=new RegExp(process.argv[3]); const O=[];
(function walk(n,B){ if(!n||typeof n.type!=='string') return; const b=n.type==='BlockStatement'||n.type==='Program'?n:B; if(n.type==='FunctionDeclaration'&&n.id&&want.test(n.id.name)) O.push([n.id.name,'fn',n.end-n.start,b.start]); if(n.type==='VariableDeclaration') for(const d of n.declarations) if(d.id.type==='Identifier'&&want.test(d.id.name)) O.push([d.id.name,n.kind,d.end-d.start,b.start]);
 for(const k in n){ if(k==='type'||k==='start'||k==='end') continue; const v=n[k]; if(Array.isArray(v)) v.forEach(c=>walk(c,b)); else if(v&&typeof v==='object'&&typeof v.type==='string') walk(v,b);} })(T,null);
for(const o of O) console.log(o.join(' '));
