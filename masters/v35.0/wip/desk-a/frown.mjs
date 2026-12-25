// how far her mouth is pulled down, before and after `frown`: her own person, each mood she wears in the finale held for a minute, listening
import * as N from './tree/src/faces/mix.mjs'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const src = fs.readFileSync('./tree/masters/v33.0/parts/c_zface.js', 'utf8'), P = /cheryl: FACE\.person\((\{[^\n]*?\})\)/.exec(src)[1], opt = eval('(' + P + ')'); console.log(Object.keys(N).join(' ').slice(0, 300)); console.log(JSON.stringify(opt).slice(0, 200));
