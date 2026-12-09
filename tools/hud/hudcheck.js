/* hudcheck — EVERY thing the page draws read against every other (docs/HUD-LAYOUT-PLAN.md §3; v30.0, 7 Dec 2026, R85/R88:
   "Your automated tests are weak and prone to missing things"; "You dont see this overlap and collision?": capsizes
   measured the subtitle against a list I wrote, and said "clear" under a picture with the party tiles over the objective).

   Runs IN THE PAGE (a probe injects it; the game's own ?hud page will run the same file). It is given no list of things:
   it FINDS them. window.__hudCheck(opts) answers { win, units, faults } where a fault is one of
     meet     two things' drawn shapes share pixels (sampled by hit-testing, so a round button's empty corner is no meeting)
     off      a thing drawn (partly) off the page
     cut      words that do not fit the box that clips them
     small    something to press under 40 px on a touch screen
     gone     a thing wholly off the page that nothing says is parked there (opts.parked: [selector, why])
     covered  something to press whose middle is under another thing
   A THING (unit) is found by structure, never by name: walking down from <body>, a box that covers the whole page, or that
   holds something pinned to the page (position:fixed) deeper down, is a LAYER and is walked into; the first box that is
   neither is one thing, and its extent is the union of what it really draws (words, pictures, backgrounds, borders),
   not its own empty box. A layer that itself paints the page (a window's dark backdrop) puts what is inside it OVER
   what is outside: those meetings are reported apart, as `under` (a window over the HUD is how a window works).

   opts: { allow: [[selA, selB, why], ...]  pairs meant to meet (each with its reason; kept in the driver, reviewed),
           skip: [sel, ...]                 things left out (the 3D picture itself),
           touch: bool                      check sizes of things to press,
           step: px                         the sampling grid (2) } */
(function () {
  'use strict';
  function alphaOf(c) { var m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return 0; var p = m[1].split(/[,\/\s]+/).filter(Boolean); return p.length > 3 ? parseFloat(p[3]) : 1; }
  function seen(el) {
    if (typeof el.checkVisibility === 'function') return el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) { var cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || !(parseFloat(cs.opacity) > 0)) return false; }
    return true;
  }
  /* (opacity is multiplied down the tree: a thing at 0.02 is not on screen for anyone) */
  function opacityOf(el) { var o = 1; for (var e = el; e && e.nodeType === 1; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o; }
  function draws(el, cs) {
    var t = el.tagName;
    if (t === 'IMG' || t === 'VIDEO' || t === 'CANVAS' || t === 'INPUT' || t === 'SELECT' || t === 'TEXTAREA') return true;
    if (el instanceof SVGElement) { if (t === 'svg' || t === 'g' || t === 'defs') return false; return (cs.fill !== 'none' && alphaOf(cs.fill) > 0.04) || (cs.stroke !== 'none' && alphaOf(cs.stroke) > 0.04 && parseFloat(cs.strokeWidth) > 0); }
    if (alphaOf(cs.backgroundColor) > 0.04) return true;
    if (cs.backgroundImage && cs.backgroundImage !== 'none') return true;
    var bw = ['Top', 'Right', 'Bottom', 'Left'];
    for (var i = 0; i < 4; i++) if (parseFloat(cs['border' + bw[i] + 'Width']) > 0 && cs['border' + bw[i] + 'Style'] !== 'none' && alphaOf(cs['border' + bw[i] + 'Color']) > 0.04) return true;
    return false;
  }
  function textRects(el) {
    var out = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (!/\S/.test(n.nodeValue)) continue;
      var pe = n.parentElement; if (!pe || !seen(pe)) continue;
      var r = document.createRange(); r.selectNodeContents(n);
      var rs = r.getClientRects();
      for (var i = 0; i < rs.length; i++) if (rs[i].width > 0.5 && rs[i].height > 0.5) out.push({ l: rs[i].left, t: rs[i].top, r: rs[i].right, b: rs[i].bottom, el: pe });
    }
    return out;
  }
  /* what of a box is really drawn: cut by every ancestor that clips (overflow not visible), up to the thing's own root.
     A shine sweeping across a tile, wider than the tile and clipped by it, is not "off the page" */
  function clipTo(q, el, root) {
    var l = q.l, t = q.t, r = q.r, b = q.b;
    for (var e = el.parentElement; e; e = e.parentElement) {
      var cs = getComputedStyle(e);
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
        var c = e.getBoundingClientRect();
        /* (BUT NOT BY A BOX THAT IS THE PAGE ITSELF, since build 39: the page's root and every layer that covers the page
           clip at the page's edge, and "cut at the page's edge" is exactly what being off the page means. Trimmed
           there first, a subtitle pushed 60 px off the left of a 390 x 844 page was reported as standing at 0, and
           a button pushed 30 px off the right as 1 px off: found by the planted faults (tools/hud/hudplant.mjs), the
           first time the check's own strength was measured. `off` had only ever fired by a rounding's leftovers) */
        if (c.left <= 0.5 && c.top <= 0.5 && c.right >= window.innerWidth - 0.5 && c.bottom >= window.innerHeight - 0.5) { if (e === root) break; continue; }
        if (cs.overflowX !== 'visible') { l = Math.max(l, c.left); r = Math.min(r, c.right); }
        if (cs.overflowY !== 'visible') { t = Math.max(t, c.top); b = Math.min(b, c.bottom); }
      }
      if (e === root) break;
    }
    if (r - l < 0.5 || b - t < 0.5) return null;
    return { l: l, t: t, r: r, b: b, el: q.el };
  }
  function nameOf(el) {
    if (el.id) return '#' + el.id;
    var c = (typeof el.className === 'string' ? el.className : (el.className && el.className.baseVal) || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.');
    var p = el.parentElement, up = '';
    for (var k = 0; p && k < 4 && !up; k++, p = p.parentElement) if (p.id) up = '#' + p.id + ' ';
    var sib = '';
    if (el.parentElement) { var same = Array.prototype.filter.call(el.parentElement.children, function (x) { return x.tagName === el.tagName && x.className === el.className; }); if (same.length > 1) sib = ':nth(' + (same.indexOf(el) + 1) + ')'; }
    return up + el.tagName.toLowerCase() + (c ? '.' + c : '') + sib;
  }
  function hasFixedBelow(el) {
    var all = el.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) if (getComputedStyle(all[i]).position === 'fixed') return true;
    return false;
  }
  /* MOVING PARTS HELD STILL. A breathing button or a sweeping shine is in a different place every time it is looked at,
     so the same page could pass one run and fail the next. __hudFreeze(phase) holds every CSS animation and transition
     at a stated moment: one that ends is put at its end (the settled thing), one that loops at `phase` of its loop
     (0: its start, 0.5: its middle, where a pulse is widest). It answers what it held; __hudThaw(held) lets them run
     again from where they were. A driver checks at both phases and reports what either finds */
  window.__hudFreeze = function (phase) {
    var held = [], as = document.getAnimations ? document.getAnimations() : [];
    for (var i = 0; i < as.length; i++) {
      var a = as[i];
      try {
        var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
        var was = { a: a, state: a.playState, time: a.currentTime };
        a.pause();
        if (t) {
          var loops = t.iterations === Infinity || t.endTime === Infinity;
          var dur = typeof t.duration === 'number' ? t.duration : 0;
          a.currentTime = loops ? (t.delay || 0) + (phase || 0) * dur : (isFinite(t.endTime) ? t.endTime : a.currentTime);
          was.loops = loops;
        }
        held.push(was);
      } catch (e) {}
    }
    return held;
  };
  window.__hudThaw = function (held) {
    for (var i = 0; i < (held || []).length; i++) { var w = held[i]; try { if (w.loops) { w.a.currentTime = w.time; if (w.state === 'running') w.a.play(); } } catch (e) {} }
  };
  window.__hudCheck = function (opts) {
    opts = opts || {};
    var W = window.innerWidth, H = window.innerHeight, step = opts.step || 2;
    var skip = (opts.skip || ['#scene', 'canvas#scene']).map(function (s) { try { return Array.prototype.slice.call(document.querySelectorAll(s)); } catch (e) { return []; } }).reduce(function (a, b) { return a.concat(b); }, []);
    var units = [];
    /* things that follow a point in the 3D world (a mark over a target, a word over a place): where they stand is the
       world's, so a meeting with one is reported apart, as `world` */
    var worldSel = opts.world || [];
    function isWorld(el) { for (var i = 0; i < worldSel.length; i++) { try { if (el.closest(worldSel[i])) return true; } catch (e) {} } return false; }
    function unitOf(el, backdrop) {
      var prims = [], all = [el].concat(Array.prototype.slice.call(el.getElementsByTagName('*')));
      for (var i = 0; i < all.length; i++) {
        var e = all[i]; if (!seen(e)) continue;
        var cs = getComputedStyle(e); if (!draws(e, cs)) continue;
        var r = e.getBoundingClientRect(); if (r.width < 0.5 || r.height < 0.5) continue;
        var pq = clipTo({ l: r.left, t: r.top, r: r.right, b: r.bottom, el: e }, e, el); if (pq) prims.push(pq);
      }
      var tx = textRects(el).map(function (q) { return clipTo(q, q.el, el) || (q.el === el ? q : null); }).filter(Boolean);
      var boxes = prims.concat(tx);
      if (!boxes.length) return null;
      var u = { el: el, name: nameOf(el), l: 1e9, t: 1e9, r: -1e9, b: -1e9, prims: prims, text: tx, backdrop: backdrop, op: opacityOf(el), world: isWorld(el) };
      for (var j = 0; j < boxes.length; j++) { u.l = Math.min(u.l, boxes[j].l); u.t = Math.min(u.t, boxes[j].t); u.r = Math.max(u.r, boxes[j].r); u.b = Math.max(u.b, boxes[j].b); }
      /* which drawn piece reaches furthest past the page (named in an `off` fault, so the report says what sticks out) */
      var far = null, farBy = 0.75;
      for (var j2 = 0; j2 < boxes.length; j2++) { var o2 = Math.max(-boxes[j2].l, -boxes[j2].t, boxes[j2].r - W, boxes[j2].b - H); if (o2 > farBy) { farBy = o2; far = boxes[j2].el; } }
      u.far = far;
      if (u.op < 0.06) return null;
      return u;
    }
    function walk(el, backdrop) {
      if (el.nodeType !== 1) return;
      var t = el.tagName; if (t === 'SCRIPT' || t === 'STYLE' || t === 'LINK' || t === 'META' || t === 'TEMPLATE') return;
      if (skip.indexOf(el) >= 0) return;
      if (!seen(el)) return;
      var cs = getComputedStyle(el), r = el.getBoundingClientRect();
      var full = r.width >= W - 2 && r.height >= H - 2 && r.left <= 1 && r.top <= 1;
      if (full || hasFixedBelow(el)) {
        /* a layer. One that paints the page itself (a window's backdrop) puts its inside over the rest */
        var paints = full && (alphaOf(cs.backgroundColor) > 0.12 || (cs.backdropFilter && cs.backdropFilter !== 'none'));
        var bd = paints ? (backdrop || nameOf(el)) : backdrop;
        var own = textRects(el).filter(function (q) { return q.el === el; });
        if (own.length) { var uo = unitOf(el, bd); if (uo) { uo.layerText = true; units.push(uo); return; } }
        for (var i = 0; i < el.children.length; i++) walk(el.children[i], bd);
        return;
      }
      var u = unitOf(el, backdrop); if (u) units.push(u);
    }
    for (var i = 0; i < document.body.children.length; i++) walk(document.body.children[i], null);

    /* hit-testing sees only what takes pointer events: for the length of the check, everything does */
    var st = document.createElement('style'); st.textContent = '*{pointer-events:auto!important}'; document.head.appendChild(st);
    function drawnAt(u, x, y, stack) {
      for (var i = 0; i < u.text.length; i++) { var q = u.text[i]; if (x >= q.l && x < q.r && y >= q.t && y < q.b) return true; }
      for (var k = 0; k < stack.length; k++) {
        var e = stack[k]; if (e !== u.el && !u.el.contains(e)) continue;
        for (var j = 0; j < u.prims.length; j++) if (u.prims[j].el === e) return true;
      }
      return false;
    }
    var allow = opts.allow || [];
    function allowed(a, b) {
      for (var i = 0; i < allow.length; i++) {
        var A = allow[i][0], B = allow[i][1];
        try { if ((a.el.matches(A) && b.el.matches(B)) || (a.el.matches(B) && b.el.matches(A))) return allow[i][2] || 'allowed'; } catch (e) {}
      }
      return null;
    }
    var faults = [], smalls = [];
    for (var a = 0; a < units.length; a++) for (var b = a + 1; b < units.length; b++) {
      var A = units[a], B = units[b];
      var l = Math.max(A.l, B.l), t = Math.max(A.t, B.t), r = Math.min(A.r, B.r), bt = Math.min(A.b, B.b);
      if (r - l <= 0.75 || bt - t <= 0.75) continue;
      var hits = 0, n = 0, x0 = Math.max(0, l), y0 = Math.max(0, t), x1 = Math.min(W, r), y1 = Math.min(H, bt);
      for (var y = y0 + 0.5; y < y1; y += step) for (var x = x0 + 0.5; x < x1; x += step) {
        n++; var stack = document.elementsFromPoint(x, y);
        if (drawnAt(A, x, y, stack) && drawnAt(B, x, y, stack)) hits++;
      }
      if (!hits) continue;
      var why = allowed(A, B);
      var kind = why ? 'meant' : (A.backdrop !== B.backdrop ? 'under' : ((A.world || B.world) ? 'world' : 'meet'));
      faults.push({ kind: kind, a: A.name, b: B.name, px: hits * step * step, box: [Math.round(l), Math.round(t), Math.round(r - l), Math.round(bt - t)], why: why || undefined });
    }
    for (var i2 = 0; i2 < units.length; i2++) {
      var U = units[i2];
      /* (a thing that follows the 3D picture stands where the world puts it: a mark over something at the picture's edge
         runs off the page with it, and that is no fault of the layout) */
      if (!U.world && (U.l < -0.75 || U.t < -0.75 || U.r > W + 0.75 || U.b > H + 0.75)) {
        var out = Math.round(Math.max(-U.l, -U.t, U.r - W, U.b - H));
        var gone = U.r <= 0 || U.b <= 0 || U.l >= W || U.t >= H;
        /* (A THING WHOLLY OFF THE PAGE IS A FAULT TOO, since build 39: `gone`. It was left out on purpose once (a thing
           parked off the page is not "sticking out"), and that was the check's blind spot: the eye's button stood
           23 px under the foot of a 568 x 320 page for a whole build and was in no list, until a smaller scale
           brought one pixel of it back. What IS parked off the page on purpose is named by the caller (opts.parked),
           each with its reason, as the pairs that are meant to meet are) */
        var parkedWhy = null;
        if (gone) { var pk = opts.parked || []; for (var pi = 0; pi < pk.length; pi++) { try { if (U.el.matches(pk[pi][0])) { parkedWhy = pk[pi][1] || 'parked'; break; } } catch (e) {} } }
        if (!gone) faults.push({ kind: 'off', a: U.name, b: U.far && U.far !== U.el ? nameOf(U.far) : undefined, px: out, box: [Math.round(U.l), Math.round(U.t), Math.round(U.r - U.l), Math.round(U.b - U.t)] });
        else if (!parkedWhy) faults.push({ kind: 'gone', a: U.name, px: out, box: [Math.round(U.l), Math.round(U.t), Math.round(U.r - U.l), Math.round(U.b - U.t)] });
      }
      /* words that do not fit the box that clips them */
      var els = [U.el].concat(Array.prototype.slice.call(U.el.getElementsByTagName('*')));
      for (var k2 = 0; k2 < els.length; k2++) {
        var e2 = els[k2]; if (!(e2 instanceof HTMLElement) || !seen(e2)) continue;
        var c2 = getComputedStyle(e2);
        var clipX = c2.overflowX !== 'visible', clipY = c2.overflowY !== 'visible';
        if (!clipX && !clipY) continue;
        var words = textRects(e2); if (!words.length) continue;
        var scrolls = /auto|scroll/.test(c2.overflowX + c2.overflowY);
        var cb = e2.getBoundingClientRect(), worst = 0;
        for (var w2 = 0; w2 < words.length; w2++) {
          var q2 = words[w2];
          if (clipX) worst = Math.max(worst, cb.left - q2.l, q2.r - cb.right);
          if (clipY) worst = Math.max(worst, cb.top - q2.t, q2.b - cb.bottom);
        }
        var dots = c2.textOverflow === 'ellipsis' && e2.scrollWidth > e2.clientWidth + 1;
        if ((!scrolls && worst > 1.5) || dots) faults.push({ kind: 'cut', a: U.name, b: nameOf(e2), px: Math.round(Math.max(worst, dots ? e2.scrollWidth - e2.clientWidth : 0)), box: [Math.round(cb.left), Math.round(cb.top), Math.round(cb.width), Math.round(cb.height)] });
      }
      /* things to press */
      var press = els.filter(function (q) { return q.tagName === 'BUTTON' || q.getAttribute('role') === 'button' || q.tagName === 'A' || q.tagName === 'INPUT'; });
      for (var k3 = 0; k3 < press.length; k3++) {
        var pb = press[k3]; if (!seen(pb)) continue;
        var pr = pb.getBoundingClientRect(); if (pr.width < 1 || pr.height < 1) continue;
        var cx = (pr.left + pr.right) / 2, cy = (pr.top + pr.bottom) / 2;
        /* what a finger can press is what answers a press: measured outward from the middle, a pixel at a time, as far as
           the page still gives the press to this thing (its drawn box may be smaller than what it answers to) */
        if (opts.touch && (pr.width < 40 || pr.height < 40) && cx > 0 && cy > 0 && cx < W && cy < H) smalls.push({ pb: pb, cx: cx, cy: cy, pr: pr });
        if (cx > 0 && cy > 0 && cx < W && cy < H) {
          var top = document.elementFromPoint(cx, cy);
          if (top && top !== pb && !pb.contains(top) && !top.contains(pb)) {
            /* (only a thing that DRAWS there covers it: an empty layer over it does not hide it from the eye) */
            var tcs = getComputedStyle(top);
            if (draws(top, tcs) || textRects(top).some(function (q) { return cx >= q.l && cx < q.r && cy >= q.t && cy < q.b; })) faults.push({ kind: 'covered', a: nameOf(pb), b: nameOf(top), px: 0, box: [Math.round(pr.left), Math.round(pr.top), Math.round(pr.width), Math.round(pr.height)] });
          }
        }
      }
    }
    st.remove();
    /* WHAT A FINGER CAN PRESS (read with the page's own pointer rules back in force: a press goes where it really would):
       outward from a small button's middle, a pixel at a time, as far as the page still gives the press to that button.
       Its drawn box may be smaller than what it answers to (the round buttons keep their full pressable area when the
       HUD's scale draws them smaller) */
    for (var s4 = 0; s4 < smalls.length; s4++) {
      var S4 = smalls[s4];
      /* (a box that hands its presses to the one button inside it counts as that button's reach: the party list's
         rows do, main.js) */
      var mine = function (e) { return !!e && (e === S4.pb || S4.pb.contains(e) || (e.classList && e.classList.contains('tpRow') && e.contains(S4.pb))); };
      /* (TO A TENTH OF A PIXEL, since build 39: the walk outward is a pixel at a time, then the last pixel is halved four
         times. Read in whole pixels from a middle that is seldom on one, a row of exactly 40 px read 38 or 39 and
         was reported small on four pages for three builds) */
      var reach = function (dx, dy) { var n = 0; for (var d = 1; d <= 40; d++) { if (mine(document.elementFromPoint(S4.cx + dx * d, S4.cy + dy * d))) n = d; else break; }
        if (n < 40) { var lo = n, hi = n + 1; for (var bi = 0; bi < 4; bi++) { var mid = (lo + hi) / 2; if (mine(document.elementFromPoint(S4.cx + dx * mid, S4.cy + dy * mid))) lo = mid; else hi = mid; } n = lo; }
        return n; };
      var hw = reach(-1, 0) + reach(1, 0), hh = reach(0, -1) + reach(0, 1);
      if (hw < 39.5 || hh < 39.5) faults.push({ kind: 'small', a: nameOf(S4.pb), px: Math.round(Math.min(hw, hh)), box: [Math.round(S4.pr.left), Math.round(S4.pr.top), Math.round(S4.pr.width), Math.round(S4.pr.height)] });
    }
    return { win: [W, H], units: units.map(function (u) { return { name: u.name, box: [Math.round(u.l), Math.round(u.t), Math.round(u.r - u.l), Math.round(u.b - u.t)], backdrop: u.backdrop || undefined, world: u.world || undefined, op: +u.op.toFixed(2) }; }), faults: faults };
  };
})();
