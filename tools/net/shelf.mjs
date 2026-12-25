/* shelf.mjs · WHERE THE PAGE'S LIBRARY LIES (jsdom: not the project's own, and laid beside other packages npm would sweep those away): a shelf of its own, ~/.cache/enc-net, or NET_SHELF, fetched ONCE, by whoever asks first; whoever asks meanwhile waits for it.
   25 Dec 2026: on a machine of GitHub's, bare each time, "motion check e4c5" and "inventory e4c5" began in the same second and both fetched it into the one folder: ENOTEMPTY in one, "Cannot find package jsdom" in the other, two reds that were nobody's. Four tools had the same line of their own; it is here now.
     import { shelf } from './shelf.mjs'; const S = shelf('who asks');      // the folder, whole; or the program ends and says why */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
export function shelf(who = 'the page', want = 'jsdom@31.3.0') {
  const S = process.env.NET_SHELF || path.join(os.homedir(), '.cache', 'enc-net'), L = S + '.fetching', J = path.join(S, 'node_modules', 'jsdom', 'package.json'), nap = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms), old = () => { try { return Date.now() - fs.statSync(L).mtimeMs; } catch { return -1; } };
  fs.mkdirSync(path.dirname(S), { recursive: true });
  for (;;) { if (old() < 0 && fs.existsSync(J)) return S; try { fs.mkdirSync(L); break; } catch { if (old() > 300000) fs.rmSync(L, { recursive: true, force: true }); nap(250); } }      // (one that died as it fetched is waited for five minutes, no longer)
  let bad = ''; try { if (!fs.existsSync(J)) { fs.mkdirSync(S, { recursive: true }); console.log('jsdom is fetched, once, to ' + S); const r = spawnSync('npm', ['i', '--no-save', '--no-audit', '--no-fund', '--ignore-scripts', '--prefix', S, want], { encoding: 'utf8' }); if (r.status || !fs.existsSync(J)) bad = `${who}: jsdom could not be fetched to ${S}: ` + (r.stderr || String(r.error || '')).slice(-300); } } finally { fs.rmSync(L, { recursive: true, force: true }); }
  if (bad) { console.error(bad); process.exit(2); } return S;
}
