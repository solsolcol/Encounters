import fs from 'node:fs';
let s = fs.readFileSync('shadecmp.mjs', 'utf8'); s = s.slice(0, s.indexOf('const cpu ='));
s = s.replace("const run = (code) => {", "const run = (code) => { code = code.replace('for (let j = 0; j < h; j++) { R1', 'const t9 = performance.now(); for (let j = 0; j < h; j++) { R1').replace('x.putImageData(I, 0, 0);', 'globalThis.TT.push(+(performance.now() - t9).toFixed(1)); x.putImageData(I, 0, 0);');");
s += "globalThis.TT = []; const t0 = performance.now(); run(cut('final/e4c5.js')); console.log('whole', (performance.now() - t0).toFixed(1), 'each sheet', TT.join(' '));\nTT.length = 0; const t1 = performance.now(); run(cut('final/e4c5.js')); console.log('again', (performance.now() - t1).toFixed(1), TT.join(' '));";
fs.writeFileSync('shadet2.mjs', s);
