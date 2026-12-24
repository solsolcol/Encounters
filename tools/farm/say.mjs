/* say.mjs <verdict> <the command's seconds> <all the seconds> <folder> · a farm job's words, as notes on its job (the way home that needs no file fetched): the verdict with its last words first, then all of them, 60,000 letters a note, the last 420,000 at the most. */
import fs from 'node:fs';
const [, , verdict, secs, all, dir] = process.argv, esc = (s) => s.replace(/%/g, '%25').replace(/\r/g, '').replace(/\n/g, '%0A'), note = (title, s) => process.stdout.write(`::notice title=${title}::${esc(s)}\n`);
let w = ''; try { w = fs.readFileSync(dir + '/words.txt', 'utf8'); } catch { /* it said nothing */ } let m = ''; try { m = fs.readFileSync(dir + '/machine.txt', 'utf8'); } catch { /* nor the machine */ }
fs.writeFileSync(dir + '/verdict.json', JSON.stringify({ name: process.env.FARM_NAME, verdict, secs: +secs, all: +all, commit: process.env.FARM_COMMIT, run: process.env.FARM_RUN }) + '\n');
const stop = 'enc' + Math.random().toString(36).slice(2); console.log('::stop-commands::' + stop); console.log(w.slice(-3000000)); console.log(`::${stop}::`);
note('verdict', JSON.stringify({ verdict, secs: +secs, all: +all, commit: (process.env.FARM_COMMIT || '').slice(0, 8), last: w.trimEnd().split('\n').slice(-12).join('\n').slice(-2400), machine: verdict.startsWith('NOT RUN') ? m.slice(-3000) : '' }));
const t = w.slice(-420000); for (let i = 0, k = 1; i < t.length && k <= 7; i += 60000, k++) note('words ' + k, t.slice(i, i + 60000)); if (m) note('machine', m.slice(-20000));
