/* plan.mjs · THE FARM'S PLAN (.github/workflows/farm.yml): the asks this push laid in tools/farm/ask/, laid out as one job a machine. An ask (farm.py writes it):
     { "id", "commit": the full id of the commit to be tried, "patch": a file beside it to be laid on that commit, or none, "jobs": [{ "name", "run", "mins", "want": "build browser" | "browser" | "" }] }
   What cannot be read is told in a note and left out; nothing here may fail. */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const out = (k, v) => fs.appendFileSync(process.env.GITHUB_OUTPUT || '/dev/stdout', `${k}=${v}\n`), note = (t) => console.log('::notice title=plan::' + String(t).replace(/%/g, '%25').replace(/\r/g, '').replace(/\n/g, '%0A').slice(0, 3000));
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }), DIR = 'tools/farm/ask', jobs = [], B = process.env.BEFORE || '';
let files = []; try { /* (--no-renames: an old ask taken away and a new one laid in one push read as one file renamed, and twenty-nine jobs were passed over in silence) */ files = (B ? git('diff', '--no-renames', '--name-only', '--diff-filter=AM', B, 'HEAD', '--', DIR) : fs.readdirSync(DIR).map(f => DIR + '/' + f).join('\n')).split('\n').filter(f => f.endsWith('.json')); } catch (e) { note('the push could not be read: ' + e.message); }
/* the assets folder's own id: what a machine keeps between runs is kept by it (the project's store is nearly all assets, and they change seldom) */
const AS = {}, assetsOf = (c) => { if (!AS[c]) try { for (let i = 0; i < 3; i++) try { git('fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', c); break; } catch { /* once more */ } AS[c] = git('rev-parse', c + ':assets').trim(); } catch { AS[c] = 'none'; } return AS[c]; };
if (!files.length) note('this push laid no ask that can be read (an ask taken away, or a word in the folder)');
for (const f of files) try { const A = JSON.parse(fs.readFileSync(f, 'utf8')); if (!/^[0-9a-f]{40}$/.test(A.commit || '')) throw new Error('no whole commit id');
  A.jobs.forEach((j, i) => { const mins = Math.max(1, Math.min(330, +j.mins || 40)); jobs.push({ id: `${A.id}-${String(i + 1).padStart(2, '0')}`.replace(/[^\w.-]/g, '_'), ask: A.id, name: String(j.name || 'job ' + (i + 1)).slice(0, 80), run: String(j.run), mins: String(mins), cap: mins + 22, want: j.want == null ? 'build browser' : String(j.want), commit: A.commit, assets: assetsOf(A.commit), patch: A.patch ? DIR + '/' + A.patch : '' }); }); } catch (e) { note(`${f}: ${e.message}`); }
if (jobs.length > 250) { note(`${jobs.length} jobs: the first 250 are taken`); jobs.length = 250; }
out('any', jobs.length ? 'yes' : 'no'); out('jobs', JSON.stringify(jobs)); console.log(jobs.length + ' jobs: ' + jobs.map(j => j.name).join(', '));
