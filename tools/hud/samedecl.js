/* samedecl — EVERY DECLARATION THE BUILD REWROTE, PROVED TO COMPUTE THE SAME (docs/HUD-LAYOUT-PLAN.md §7; v30.0, 7 Dec
   2026, R84: "whether doing so will break many things silently"). tools/hud/unitize.py turns `46px` into
   `calc(46 * var(--u))`; this asks THE BROWSER IT RUNS IN, for each of them, whether the two give the same computed
   value. It is exhaustive over the stylesheet (every changed declaration, not the ones a test happened to reach), it
   needs no game state, and it runs wherever the page runs: here in the lab's browser, and on a phone in its own browser
   (the ?hud page), which is the only place a real Samsung Internet or Safari can answer.

   window.__sameDecl(decls) -> { n, bad: [{ sel, prop, plain, now, a, b }] }
     decls: [{ sel, prop, plain, new }] from `python3 -I tools/hud/unitize.py shell.html --decls FILE`
   Each value is set on a probe element, alone, and every longhand it sets is read back computed. A value the browser
   refuses is "not kept"; both refused is the same; one refused is a difference. A custom property is read through the
   three kinds of place a length is used in (a size, a box's padding, a move). */
(function () {
  'use strict';
  window.__sameDecl = function (decls) {
    var host = document.createElement('div');
    host.style.cssText = 'position:absolute;left:-9999px;top:0;width:400px;height:300px;font-size:16px;visibility:hidden;pointer-events:none';
    var el = document.createElement('div'); host.appendChild(el); document.body.appendChild(host);
    var BASE = 'position:absolute;display:block;';
    function read(prop, v) {
      v = String(v).replace(/\s*!important\s*$/, '');
      el.style.cssText = BASE;
      var n0 = el.style.length;
      if (prop.indexOf('--') === 0) {
        el.style.setProperty(prop, v);
        var out = [], uses = [['width', 'var(' + prop + ')'], ['padding', 'var(' + prop + ')'], ['transform', 'translateX(var(' + prop + '))'], ['height', 'var(' + prop + ')']];
        for (var u = 0; u < uses.length; u++) { el.style.setProperty(uses[u][0], uses[u][1]); out.push(getComputedStyle(el).getPropertyValue(uses[u][0])); el.style.removeProperty(uses[u][0]); }
        return { kept: el.style.getPropertyValue(prop) !== '', val: out.join(' / ') };
      }
      el.style.setProperty(prop, v);
      var kept = el.style.length > n0, cs = getComputedStyle(el), parts = [];
      for (var i = 0; i < el.style.length; i++) { var name = el.style[i]; if (name === 'position' || name === 'display') continue; parts.push(name + ':' + cs.getPropertyValue(name)); }
      /* (sorted: a shorthand holding var() lists its longhands in another order than the same shorthand written plainly) */
      return { kept: kept, val: parts.sort().join(';') };
    }
    var bad = [], seen = {}, n = 0, refused = 0;
    for (var k = 0; k < decls.length; k++) {
      var d = decls[k], key = d.prop + '|' + d.plain;
      if (seen[key]) continue; seen[key] = 1; n++;
      var a = read(d.prop, d.plain), b = read(d.prop, d['new']);
      if (!a.kept && !b.kept) refused++;
      if (a.kept !== b.kept || a.val !== b.val) bad.push({ sel: d.sel, prop: d.prop, plain: d.plain, now: d['new'], a: (a.kept ? '' : 'REFUSED ') + a.val, b: (b.kept ? '' : 'REFUSED ') + b.val });
    }
    host.remove();
    /* and the two properties themselves, as the page has them at its root */
    var rs = getComputedStyle(document.documentElement);
    return { n: n, refused: refused, bad: bad, u: rs.getPropertyValue('--u').trim(), uk: rs.getPropertyValue('--uk').trim(), hudK: rs.getPropertyValue('--hudK').trim() };
  };
})();
