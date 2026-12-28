import fs from 'node:fs';
const fits = (p, s) => p === undefined || String(p).split('|').some(q => new RegExp('^' + q.trim().replace(/[.+?^${}()[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$', 'i').test(s));
const R = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); for (const w of ["the phones in their hands 9 < the road", "the phones' light on the path 4x0 < the road", "the fallen torch's light 4 < the tree's hold on Ryan (the game's last", "Plane 4 < the tree's hold on Ryan (the game's last"]) console.log(R.map(r => fits(r.who, w) ? 1 : 0).join(''), w);
