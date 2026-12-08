/* scalecheck — DID EVERYTHING ON THE HUD FOLLOW THE SCALE? (docs/HUD-LAYOUT-PLAN.md §7; v30.0, 7 Dec 2026). The build's
   rewrite reaches every length written in the STYLESHEET. A size written anywhere else (an attribute on a drawing, a
   number main.js writes into an element's own style, a canvas drawn at a fixed size) would stay at full size while all
   round it shrinks, and nothing would say so. This reads every thing drawn inside the scaled roots at full size and
   again at a stated smaller scale, on the same page at the same instant, and lists what did not follow:
     words whose size stayed the same, and painted boxes whose width AND height both stayed the same.
   A box that is as wide as the page allows (a share of the screen) is not a miss: only its words and its height show.

   window.__scaleCheck(roots, k, unscaled) -> { k, n, missed: [{ path, why, a, b }] }   (needs window.__enc.hudScale) */
(function () {
  'use strict';
  function pathOf(el) {
    var parts = [];
    for (var e = el; e && e.nodeType === 1 && e !== document.body; e = e.parentElement) parts.unshift(e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : ''));
    return parts.join('>');
  }
  function alpha(c) { var m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return 0; var p = m[1].split(/[,\/\s]+/).filter(Boolean); return p.length > 3 ? parseFloat(p[3]) : 1; }
  function paints(el, cs) {
    var t = el.tagName;
    if (t === 'IMG' || t === 'CANVAS' || t === 'VIDEO') return true;
    if (el instanceof SVGElement) return t !== 'svg' && t !== 'g' && t !== 'defs';
    return alpha(cs.backgroundColor) > 0.04 || (cs.backgroundImage && cs.backgroundImage !== 'none') || parseFloat(cs.borderTopWidth) > 0;
  }
  function hasOwnText(el) { for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return true; return false; }
  function read(els) {
    return els.map(function (el) { var cs = getComputedStyle(el), r = el.getBoundingClientRect(); return { fs: parseFloat(cs.fontSize), w: r.width, h: r.height, text: hasOwnText(el), paints: paints(el, cs), shown: r.width > 0.5 && r.height > 0.5 && cs.visibility !== 'hidden' && cs.display !== 'none' }; });
  }
  window.__scaleCheck = function (roots, k, unscaled) {
    var E = window.__enc, sel = roots.join(','), els = [], skip = (unscaled || []).join(',');
    /* (a thing the registry declares `unscaled` keeps its full size by design: it and what is inside it are not read) */
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (r) { els.push(r); Array.prototype.push.apply(els, r.getElementsByTagName('*')); });
    if (skip) els = els.filter(function (e) { return !e.closest(skip); });
    E.hudScale(1); var A = read(els);
    E.hudScale(k); var B = read(els);
    E.hudScale(null);
    var missed = [], n = 0, near = function (x, y) { return Math.abs(x - y) <= Math.max(0.02 * y, 0.26); };
    for (var i = 0; i < els.length; i++) {
      var a = A[i], b = B[i]; if (!a.shown || !b.shown) continue; n++;
      if (a.text && near(b.fs, a.fs) && a.fs > 0) missed.push({ path: pathOf(els[i]), why: 'words the same size', a: a.fs, b: b.fs });
      else if (a.paints && a.w > 3 && a.h > 3 && near(b.w, a.w) && near(b.h, a.h)) missed.push({ path: pathOf(els[i]), why: 'box the same size', a: Math.round(a.w) + 'x' + Math.round(a.h), b: Math.round(b.w) + 'x' + Math.round(b.h) });
    }
    return { k: k, n: n, missed: missed };
  };
})();
