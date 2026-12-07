/* samestyle — THE WHOLE PAGE UNDER THE TWO STYLESHEETS, ELEMENT BY ELEMENT (docs/HUD-LAYOUT-PLAN.md §7; v30.0, 7 Dec 2026,
   R84/R85). The build rewrites the stylesheet's lengths to follow one scale (tools/hud/unitize.py). This lays the SAME
   page, at the same instant, under the stylesheet as rewritten and under the stylesheet as written, and compares every
   element's every computed property (and its ::before and ::after, and its box on the page). Nothing is sampled and no
   list of elements is written by hand: every element in the document is read, the hidden windows too.

   window.__sameStyle(plainCss, roots) -> { n, props, differ: [{ path, inRoot, what: [[prop, asWritten, rewritten], ...] }] }
     plainCss: the stylesheet as written (the driver takes the rewrite back out of the page's own text)
     roots:    the scaled roots' selectors (unitize.HUD_ROOTS): an element inside one is `inRoot`
   Both readings are taken in one go (no frame drawn between them), so nothing the game moves can differ. */
(function () {
  'use strict';
  function pathOf(el) {
    var parts = [];
    for (var e = el; e && e.nodeType === 1 && e !== document.documentElement; e = e.parentElement) {
      var i = 1, s = e; while ((s = s.previousElementSibling)) i++;
      parts.unshift(e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + ':' + i);
    }
    return parts.join('>') || 'html';
  }
  function read(el, pseudo) {
    var cs = getComputedStyle(el, pseudo || null), o = {};
    if (pseudo && (cs.content === 'none' || cs.content === 'normal' || cs.content === '')) return null;
    for (var i = 0; i < cs.length; i++) { var n = cs[i]; if (n.charCodeAt(0) === 45 && n.charCodeAt(1) === 45) continue; o[n] = cs.getPropertyValue(n); }
    return o;
  }
  function snap(els) {
    var out = new Array(els.length);
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      out[i] = { main: read(els[i]), before: read(els[i], '::before'), after: read(els[i], '::after'), box: [r.left, r.top, r.width, r.height].map(function (v) { return Math.round(v * 100) / 100; }).join(',') };
    }
    return out;
  }
  function diff(a, b, tag, what) {
    if (!a && !b) return;
    if (!a || !b) { what.push([tag + '(drawn)', a ? 'yes' : 'no', b ? 'yes' : 'no']); return; }
    for (var k in a) if (a[k] !== b[k]) what.push([tag + k, a[k], b[k]]);
    for (var k2 in b) if (!(k2 in a)) what.push([tag + k2, '(none)', b[k2]]);
  }
  window.__sameStyle = function (plainCss, roots) {
    var st = document.querySelector('style'), nowCss = st.textContent;
    var els = [document.documentElement].concat(Array.prototype.slice.call(document.querySelectorAll('body, body *')));
    var rootSel = (roots || []).join(',');
    var B = snap(els);                          /* as rewritten (the page as it ships) */
    st.textContent = plainCss;
    var A = snap(els);                          /* as written */
    st.textContent = nowCss;
    var differ = [], quirk = [], props = 0;
    for (var i = 0; i < els.length; i++) {
      var what = [];
      diff(A[i].main, B[i].main, '', what); diff(A[i].before, B[i].before, '::before ', what); diff(A[i].after, B[i].after, '::after ', what);
      if (A[i].box !== B[i].box) what.push(['(box on the page)', A[i].box, B[i].box]);
      for (var k in B[i].main) props++;
      if (!what.length) continue;
      /* (THE SAME BOX, AN AUTOMATIC MARGIN REPORTED DIFFERENTLY: for `margin:auto` on a centred flex item the browser
         answers sometimes with the space it used and sometimes with 0, for the same box in the same place. Where an
         element's only differences are its margins' reported numbers and its box on the page is the same to the hundredth
         of a pixel, nothing was drawn differently: counted apart, never hidden) */
      var onlyMargins = what.every(function (w) { return /^margin-/.test(w[0]); });
      if (onlyMargins) { quirk.push({ path: pathOf(els[i]), what: what.slice(0, 4) }); continue; }
      var inRoot = false; try { inRoot = !!(rootSel && els[i].closest(rootSel)); } catch (e) {}
      differ.push({ path: pathOf(els[i]), inRoot: inRoot, what: what.slice(0, 12), more: Math.max(0, what.length - 12) });
    }
    return { n: els.length, props: props, differ: differ, quirk: quirk };
  };
})();
