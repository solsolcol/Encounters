/* pagebars — THE PAGE A PHONE'S BROWSER REALLY LEAVES (docs/HUD-CODEREVIEW.md section 3c, L20; 24 Dec 2026).

   A phone's browser keeps its bars over a page that never scrolls, as this one never does. The page that is SEEN is then
   shorter than the page the browser would give with its bars away, and the stylesheet's `vh` is a share of THAT LARGER
   ONE: about 56 px taller in Chrome on Android, 81 in Safari on an iPhone held upright, about 104 in Samsung Internet,
   which keeps two bars. `dvh`, innerHeight, percentages of a fixed layer and everything measured are the page seen.
   A lab page has no bars: there the two are the same, and no check run on one could ever show a thing that leans on the
   difference (the kin of R102: every lab phone answers as an honest phone does). Found by reading, not by a sweep.

   BARS=<px> with any of tools/hud's checks (states.mjs openPlay) gives them the page of a browser whose bars take that
   many pixels: every `vh` of the page, in its stylesheet and in what the code sets, is read against a page that much
   taller; everything else is the page as it is seen. BARS=0, or none: the lab's page, untouched.

     BARS=104 SIZES=384x650    his Samsung page with both bars        BARS=81 SIZES=390x664    an iPhone 14 in Safari
     BARS=56  SIZES=384x704    Chrome on the same Samsung phone       BARS=56 SIZES=740x304    Chrome, turned sideways */
const VH = /(?<![\w.#-])(-?(?:\d+\.\d+|\d+|\.\d+))vh\b/g;
export async function pageBars(ctx, px) {
  const n = +px || 0;
  if (!(n > 0)) return;
  /* what the code sets, from before anything of the page runs */
  await ctx.addInitScript((src) => {
    const re = new RegExp(src, 'g'), set0 = CSSStyleDeclaration.prototype.setProperty;
    CSSStyleDeclaration.prototype.setProperty = function (k, v, pr) { return set0.call(this, k, typeof v === 'string' ? v.replace(re, 'calc($1 * var(--tvh))') : v, pr || ''); };
  }, VH.source);
  /* what the stylesheet says: the document as served, with each `Nvh` read against the larger page */
  await ctx.route((u) => u.pathname === '/' || u.pathname.endsWith('/index.html'), async (route) => {
    const r = await route.fetch(), t = await r.text();
    let k = 0;
    const body = t.replace(/<style>([\s\S]*?)<\/style>/g, (all, css) => '<style>:root{--tvh:calc((100dvh + ' + n + 'px) / 100)}' + css.replace(VH, (m, v) => { k++; return 'calc(' + v + ' * var(--tvh))'; }) + '</style>');
    if (!k) throw new Error('pagebars: no vh found in the page: the page was not read');
    const headers = { ...r.headers() }; delete headers['content-length']; delete headers['content-encoding'];
    await route.fulfill({ status: r.status(), headers, body });
  });
}
