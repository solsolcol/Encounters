/* swap.mjs (v33.0, R16 and R17 of the finale) · TRY A FILE WITHOUT A BUILD: a probe's page is served another file in place
   of a shipped asset, so a take already made (laid on a body by tools/retarget.mjs) is photographed and measured in the
   game before anything is built. SWAP="<asset stem>=<file>[;<stem>=<file>...]": every request for assets/<stem>.<hash>.<ext>
   (the hosted build's fingerprinted name; never another stem that begins the same) is answered with <file>'s bytes.
   Unset, nothing is routed: the probe reads the build as it is.
     import { swapAssets } from './swap.mjs'; ... const p = await ctx.newPage(); await swapAssets(p); */
import fs from 'node:fs';
export async function swapAssets(page, spec = process.env.SWAP || '') {
  const pairs = spec.split(';').map(s => s.trim()).filter(Boolean).map(s => { const i = s.indexOf('='); return [s.slice(0, i), s.slice(i + 1)]; });
  for (const [stem, file] of pairs) {
    if (!stem || !file || !fs.existsSync(file)) throw new Error('SWAP: no file for ' + stem + ' (' + file + ')');
    const body = fs.readFileSync(file), ext = file.split('.').pop();
    const rx = new RegExp('/assets/' + stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\.[0-9a-f]{6,}\\.' + ext + '(\\?.*)?$');
    await page.route(rx, (route) => route.fulfill({ status: 200, body, contentType: ext === 'glb' ? 'model/gltf-binary' : 'application/octet-stream' }));
    console.log('SWAP', stem, '<-', file, body.length + ' bytes');
  }
}
