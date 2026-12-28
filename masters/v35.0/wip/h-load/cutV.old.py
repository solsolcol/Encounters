# cutV.py <tree> : THE SEAMS' TABLE MADE AGAIN, THE TOOL THAT WRITES IT MENDED, AND A TEST THAT IT IS THE VERY FILES' THAT SHIP
from cutlib import *
NEWROWS={'p55cheryl':"0: [943089780, [-0.456709494308298, -1, -0.16846217230750452, 0.456709494308298, 1, 0.16846217230750452]]",
 'p55cherylh0':"0: [723562593, [-0.456587420270394, -1, -0.1683400982696005, 0.456587420270394, 1, 0.1683400982696005]]",
 'w55worn':"0: [851283230, [-0.7078463087862789, -1, -0.966673787652211, 0.7078463087862789, 1, 0.966673787652211]], 1: [1558929996, [-0.859004486220893, -1, -0.3664967802972503, 0.859004486220893, 1, 0.3664967802972503]]"}
FILES='e4devaf 20f56cd156ac, e4devam 70a389489740, e4devbf 4a4a8a821364, e4devbm af831755058a, e4devcf 685a049d5878, e4devcm 486978c1a48b, e4devdf 60bbf17ec446, e4devdm 22208965902a, e4devef f2c951b29437, e4devem 53911484dc3b, e4devff 128959b0087a, e4devfm 495ccdf296aa, e4devgf 1ff143663cd0, e4devgm 41f0bfb66e39, p55cheryl 71662c795969, p55cherylh 0fb7d54c8b51, p55clerk 74f8508a7e38, p55drv 6593cf0f4a0c, p55zav bb5cc6973658, p55zavh 0cfaa65b0815, w55worn c2052b6dd444'
for p in ('masters/v33.0/parts/a_twins.js','src/chapters/e5/e5c5.js'):
    if not os.path.exists(R+p): continue
    s=get(p)
    s=rep(s,"      p55cheryl: { 0: [4270219838, [-0.456709494308298, -1, -0.16846217230750452, 0.456709494308298, 1, 0.16846217230750452]] },","      p55cheryl: { "+NEWROWS['p55cheryl']+" },")
    s=rep(s,"      p55cherylh: { 0: [2903551060, [-0.456587420270394, -1, -0.1683400982696005, 0.456587420270394, 1, 0.1683400982696005]],","      p55cherylh: { "+NEWROWS['p55cherylh0']+",")
    i=s.index("      p55zavh: { 0: ["); j=s.index("\n    };",i); assert '\n' not in s[i:j] and s[j-1]=='}', s[j-60:j+10]
    s=s[:j]+",\n      w55worn: { "+NEWROWS['w55worn']+" }"+s[j:]
    s=rep(s,"       MADE AGAIN whenever a body's file is: node tools/twins.mjs --write */","       MADE AGAIN whenever a body's file is: node tools/twins.mjs --write (chaptertest.mjs holds the line below to the files that ship: from build 199 to 205 two bodies had been made again and one was new, and every phone searched them, a second and more of its loading, without a word)\n       THE FILES IT WAS MADE FROM, the first twelve of each one's sha1: "+FILES+" */")
    put(p,s)
if os.path.exists(R+'tools/twins.mjs'):
    s=get('tools/twins.mjs')
    s=rep(s,"m + ': [' + table[k][m].join(', ') + ']'","m + ': ' + JSON.stringify(table[k][m]).replace(/,/g, ', ')")
    s=rep(s,"fs.writeFileSync(PART, t.slice(0, i) + 'const TWINS55 = {","const made = Object.keys(table).sort().map(k => [k, path.join(HERE, '../assets', k + '.glb')]).filter(([, f]) => fs.existsSync(f)).map(([k, f]) => k + ' ' + createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 12)).join(', '), head = t.slice(0, i), line = /(THE FILES IT WAS MADE FROM[^:\\n]*: )[^\\n]*? \\*\\//; if (!line.test(head)) { console.log('the line of the files is gone from', PART); process.exit(2); }\nfs.writeFileSync(PART, head.replace(line, (_, a) => a + made + ' */') + 'const TWINS55 = {")
    s=rep(s,"import path from 'node:path';","import path from 'node:path'; import { createHash } from 'node:crypto';")
    s=rep(s,"an old table costs loading time, never a wrong body. */","an old table costs loading time, never a wrong body.\n   (24 Dec 2026: --write joined a row's box into the row itself, a table the game would have read as no box and points to mend that were never there; no such table ever shipped. A row is now written as it is read, and chaptertest.mjs reads every row's shape) */")
    put('tools/twins.mjs',s)
if os.path.exists(R+'chaptertest.mjs'):
    s=get('chaptertest.mjs')
    a="console.log('errors:', errs.length ? errs : 'none');\n"; assert s.count(a)==1
    s=s.replace(a,"""/* v34.0 (24 Dec 2026, the wait before the finale's opening): THE TABLE OF SEAMS IS THE VERY FILES' THAT SHIP. The finale does not search its people's skins for the twins of a seam at every loading: what the search found is written once a file (masters/v33.0/parts/a_twins.js, tools/twins.mjs).
   A body made again without the table is searched as it always was, right and slow, and nothing says so: Cheryl's two files and Zavier's new bag were, from build 199 to 205, a second and more of every phone's loading. So here: every body with bones that the chapter loads has its row, every row is whole, and each was made from the file that ships */
{ const P = join(DIR, 'masters/v33.0/parts/a_twins.js'), again = 'ENC_DIST=<a build> node tools/twins.mjs --write, then put the chapter together again';
  if (existsSync(P)) {
    const t = readFileSync(P, 'utf8'), T = new Function(t.slice(t.indexOf('const TWINS55 = {')) + '\\nreturn TWINS55;')(), of = Object.fromEntries(((/THE FILES IT WAS MADE FROM[^:\\n]*: ([^\\n]*?) \\*\\//.exec(t) || [])[1] || '').split(', ').map(x => x.split(' ')));
    const file = (k) => join(DIR, 'assets', k + '.glb'), bones = (f) => { const b = readFileSync(f); return b.toString('utf8', 20, 20 + b.readUInt32LE(12)).includes('"skins":['); }, list = (/\\n\\s*assets:\\s*\\[([\\s\\S]*?)\\]/.exec(readFileSync(join(chapDir, 'e5/e5c5.js'), 'utf8')) || [])[1] || ''; let n = 0;
    for (const m of list.matchAll(/'([a-z0-9_]+)'/g)) if (existsSync(file(m[1])) && bones(file(m[1])) && !T[m[1]]) errs.push(`twins: assets/${m[1]}.glb has bones and no row in the finale's table of seams, so every phone searches it at every loading: ${again}`);
    for (const k in T) { n++; if (!Object.values(T[k]).every(r => Number.isInteger(r[0]) && Array.isArray(r[1]) && r[1].length === 6 && r[1].every(Number.isFinite) && r.length % 2 === 0 && r.slice(2).every(x => Number.isInteger(x) && x >= 0))) errs.push(`twins: ${k}'s row in a_twins.js is not a row (a print, its box of six, then points two by two): ${again}`);
      if (existsSync(file(k)) && createHash('sha1').update(readFileSync(file(k))).digest('hex').slice(0, 12) !== of[k]) errs.push(`twins: assets/${k}.glb was made again after the finale's table of seams, so every phone searches it at every loading: ${again}`); }
    console.log(`the finale's table of seams is its bodies' own: ${!errs.some(e => /^twins:/.test(e))} (${n} bodies)`);
  } }

"""+a)
    put('chaptertest.mjs',s)
print('V laid')
