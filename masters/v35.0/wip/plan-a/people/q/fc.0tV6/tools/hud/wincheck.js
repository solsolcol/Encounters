/* wincheck — ONE WINDOW, READ ON THE PAGE IT IS OPEN ON (docs/HUD-LAYOUT-PLAN.md section 8c; v30.0, 8 Dec 2026, R94: "other
   custom windows that only appear in very specific chapters ... Check them all thoroughly"). Loaded into the game's page
   by tools/hud/winsweep.mjs; window.__winCheck(selector) reads the window that selector names and answers with what is
   wrong with it, found by measure, with no list of what a window holds:

     off     words or a button drawn past the page's edge, with no way to scroll them in
     cut     words or a button clipped by a box that hides what overflows it (lost: nothing brings them back), or past the
             side of a box that no rule of the stylesheet ever meant to be scrolled sideways
     scroll  NOT a fault by itself: a box whose content is taller than it and that scrolls (how far), listed so a window
             that should hold everything at once can be told from one meant to scroll
     fold    a BUTTON that only scrolling reaches (how far): a fault where it is the window's way on (Continue under
             the fold of a card nobody knows scrolls), nothing where the window is a list (the credits, the chapters)
     under   a button that cannot be pressed where it is drawn: something else is on top of its middle
     meet    two pieces of words, or words and a button, drawn over one another
     falsecue  the mark that says "more below" laid over a box with nothing more below
     nocue   a box that scrolls with more than a line out of sight and NOTHING TO SAY SO (the game's own mark for it,
             .winCue.on, is looked for at that box's foot): a fault where the window is not a list
     small   a button under 40 px on its short side on a touch page (a finger's size)
     tiny    words drawn under 10 px (words inside a picture by the size they are DRAWN at: the picture's own scale)

   Also answered, for the record: how much smaller the window is drawn (winK, the game's own number for it), its
   smallest letters (minFont) and the smallest letters of a SENTENCE in it (minSentence: four words or more), so a
   window fitted by being drawn too small to read is caught by a number, not by somebody looking.

   What it reads: every element of the window that is really shown; of each, the words it holds itself (the boxes of its
   own text, never its children's) and whether it is something to press. A thing inside a box that scrolls is judged
   against that box, and is `off` or `cut` only where no scrolling reaches it. */
(function () {
  const seen = (el) => {
    if (typeof el.checkVisibility === 'function') return el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || !(parseFloat(cs.opacity) > 0)) return false; }
    return true;
  };
  const nm = (el) => (el.id ? '#' + el.id : el.tagName.toLowerCase() + (el.classList.length ? '.' + Array.from(el.classList).slice(0, 2).join('.') : ''));
  /* WHICH BOXES ARE MEANT TO BE SCROLLED SIDEWAYS: those a rule of the page's own stylesheet says so of (`overflow-x`, or
     `overflow` for both). A box that only says `overflow-y:auto` ANSWERS `auto` for both ways, because a browser makes
     the other one so; and a button pushed past the right edge of such a window was taken for one that "only scrolling
     reaches", and waved through as a list's: the planted faults' own finding (tools/hud/winplant.mjs buttonOffRight,
     missed in 4 of 4, 24 Dec 2026). Nobody scrolls a window sideways to find its button */
  let SIDEWAYS = null;
  const sideways = (el) => {
    if (!SIDEWAYS) {
      SIDEWAYS = [];
      const read = (rules) => { for (const r of rules) { if (r.style && r.selectorText && /auto|scroll/.test(r.style.overflowX || '')) SIDEWAYS.push(r.selectorText); if (r.cssRules && r.cssRules.length) read(r.cssRules); } };
      for (const sh of document.styleSheets) { let rs = null; try { rs = sh.cssRules; } catch (e) { rs = null; } if (rs) read(rs); }
    }
    return SIDEWAYS.some((q) => { try { return el.matches(q); } catch (e) { return false; } });
  };
  const R = (q) => [Math.round(q.l), Math.round(q.t), Math.round(q.r - q.l), Math.round(q.b - q.t)];
  const PRESS = 'button, a[href], input, select, textarea, [role="button"], [role="tab"], [tabindex]:not([tabindex="-1"])';
  window.__winCheck = function (sel, o) {
    o = o || {};
    const W = window.innerWidth, H = window.innerHeight, root = document.querySelector(sel);
    if (!root) return { missing: true };
    if (!seen(root)) return { hidden: true };
    const path = (el) => { const a = []; for (let e = el; e && e !== root.parentElement && a.length < 3; e = e.parentElement) a.unshift(nm(e)); return a.join(' > '); };
    const all = [root].concat(Array.from(root.querySelectorAll('*'))).filter(seen);
    /* WHAT CLIPS A THING, AND WHETHER SCROLLING BRINGS THE REST IN. Walked outward from the thing. A box that scrolls
       (and really has more than it shows) can bring the thing into itself: from there outward the thing is judged as
       standing INSIDE that box, so an outer box that hides its overflow (the page itself does) does not count the
       same pixels again as lost: a first cut did, and called every card that scrolls "cut by the page". A box that
       hides its overflow loses what is past it for good.
       `vis`: what can be seen of the thing right now, as nothing is scrolled (null where none of it can) */
    const reach = (el, q0) => {
      const q = { l: q0.l, t: q0.t, r: q0.r, b: q0.b }, v = { l: q0.l, t: q0.t, r: q0.r, b: q0.b };
      let cutX = 0, cutY = 0, scrX = 0, scrY = 0, by = null;
      for (let a = el.parentElement; a && a.nodeType === 1; a = a.parentElement) {
        const cs = getComputedStyle(a), ox = cs.overflowX, oy = cs.overflowY;
        if (ox === 'visible' && oy === 'visible') continue;
        /* (a thing with no box of its own clips nothing, whatever its overflow says: an inline run of words, or a
           wrapper laid out as its children alone (display: contents, the gallery's right column on a phone). Read by
           its client box, which is 0 x 0, the first cut called every word inside one "cut by its whole height") */
        if (cs.display === 'contents' || cs.display === 'inline' || (a.clientWidth === 0 && a.clientHeight === 0)) continue;
        const ar = a.getBoundingClientRect(), l = ar.left + a.clientLeft, t = ar.top + a.clientTop, r = l + a.clientWidth, b = t + a.clientHeight;
        if (ox !== 'visible') {
          const out = Math.max(0, l - q.l, q.r - r);
          if (out > 1) { if ((ox === 'auto' || ox === 'scroll') && a.scrollWidth - a.clientWidth > 1 && sideways(a)) scrX = Math.max(scrX, out); else { cutX = Math.max(cutX, out); by = by || a; } }
          q.l = Math.min(Math.max(q.l, l), r); q.r = Math.max(Math.min(q.r, r), l); v.l = Math.max(v.l, l); v.r = Math.min(v.r, r);
        }
        if (oy !== 'visible') {
          const out = Math.max(0, t - q.t, q.b - b);
          if (out > 1) { if ((oy === 'auto' || oy === 'scroll') && a.scrollHeight - a.clientHeight > 1) scrY = Math.max(scrY, out); else { cutY = Math.max(cutY, out); by = by || a; } }
          q.t = Math.min(Math.max(q.t, t), b); q.b = Math.max(Math.min(q.b, b), t); v.t = Math.max(v.t, t); v.b = Math.min(v.b, b);
        }
      }
      v.l = Math.max(v.l, 0); v.t = Math.max(v.t, 0); v.r = Math.min(v.r, W); v.b = Math.min(v.b, H);
      return { cutX, cutY, scrX, scrY, offX: Math.max(0, -q.l, q.r - W), offY: Math.max(0, -q.t, q.b - H), by, vis: v.r - v.l > 0.5 && v.b - v.t > 0.5 ? v : null };
    };
    /* WHAT A FINGER LANDS ON may be larger than what is drawn: a button's ::before or ::after laid out past its own edges
       (and not shut to presses) takes the press for it. The box read for `small` is the two together */
    const hit = (el, q) => {
      const o2 = { l: q.left, t: q.top, r: q.right, b: q.bottom };
      var isStatic = getComputedStyle(el).position === 'static';
      for (const ps of (isStatic ? [] : ['::before', '::after'])) {
        const cs = getComputedStyle(el, ps);
        if (!cs || cs.content === 'none' || cs.content === 'normal' || cs.position !== 'absolute' || cs.pointerEvents === 'none' || cs.display === 'none') continue;
        const t = parseFloat(cs.top), l = parseFloat(cs.left), r = parseFloat(cs.right), b = parseFloat(cs.bottom);
        if (![t, l, r, b].every(Number.isFinite)) continue;
        const bx = el.clientLeft, by = el.clientTop;       // (its insets count from inside the button's border)
        o2.l = Math.min(o2.l, q.left + bx + l); o2.t = Math.min(o2.t, q.top + by + t); o2.r = Math.max(o2.r, q.right - bx - r); o2.b = Math.max(o2.b, q.bottom - by - b);
      }
      /* (AND WHAT THE GAME ITSELF GIVES IT: since build 38 a press that lands on nothing pressable, within a finger's
         reach of a small button, is that button's (main.js pressAt). The game is asked, at the four points a finger's
         half-width from the button's middle: where it answers with this button, the button's reach goes that far) */
      var PA = window.__enc && window.__enc.pressAt;
      if (PA) {
        var cx = (q.left + q.right) / 2, cy = (q.top + q.bottom) / 2, D = 19.9;
        try {
          if (PA(cx - D, cy) === el) o2.l = Math.min(o2.l, cx - D - 0.1);
          if (PA(cx + D, cy) === el) o2.r = Math.max(o2.r, cx + D + 0.1);
          if (PA(cx, cy - D) === el) o2.t = Math.min(o2.t, cy - D - 0.1);
          if (PA(cx, cy + D) === el) o2.b = Math.max(o2.b, cy + D + 0.1);
        } catch (e) { /* (a build before it: the button's own box) */ }
      }
      return o2;
    };
    const texts = [], press = [], faults = [], scrolls = [];
    let minFont = 1e9, minFontWhat = '', minSent = 1e9, minSentWhat = '', minPic = 1e9, minPicWhat = '';
    for (const el of all) {
      let l = 1e9, t = 1e9, r = -1e9, b = -1e9, str = '';
      const rs = [];
      for (const n of el.childNodes) {
        if (n.nodeType !== 3 || !n.nodeValue.trim()) continue;
        const rg = document.createRange(); rg.selectNodeContents(n);
        for (const q of rg.getClientRects()) { if (q.width < 0.5 || q.height < 0.5) continue; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); rs.push({ l: q.left, t: q.top, r: q.right, b: q.bottom }); }
        str += n.nodeValue.trim() + ' ';
      }
      if (r > l) {
        /* (words CUT SHORT ON PURPOSE, to a number of lines or with an ellipsis, are read as far as they are shown: an
           episode's title is held to three lines in its tab, and its unseen fourth "met" the line under it) */
        { const c0 = getComputedStyle(el); if ((c0.webkitLineClamp && c0.webkitLineClamp !== 'none') || c0.textOverflow === 'ellipsis') { const q = el.getBoundingClientRect(); l = Math.max(l, q.left); t = Math.max(t, q.top); r = Math.min(r, q.right); b = Math.min(b, q.bottom); } }
        if (!(r > l && b > t)) continue;
        /* (WORDS INSIDE A PICTURE ARE DRAWN AT THE PICTURE'S SCALE: the size the stylesheet writes is in the picture's own units.
           The episode card's map is drawn 520 units wide into 300 px and less on a phone, so letters written 10 were
           drawn 6, and this check read 10: 24 Dec 2026, found by reading) */
        let fs = parseFloat(getComputedStyle(el).fontSize) || 0;
        const inPic = el.namespaceURI !== 'http://www.w3.org/1999/xhtml';
        if (inPic && el.getScreenCTM) { const m = el.getScreenCTM(); if (m) fs *= Math.hypot(m.c, m.d); }
        texts.push({ el, l, t, r, b, s: str.trim().slice(0, 48), fs, rs });
        /* (words drawn inside a picture are sized by the picture: kept in a record of their own, never the window's) */
        if (inPic) { if (fs < minPic) { minPic = fs; minPicWhat = str.trim().slice(0, 32); } }
        else {
          if (fs < minFont) { minFont = fs; minFontWhat = str.trim().slice(0, 32); }
          if (str.trim().split(/\s+/).length >= 4 && fs < minSent) { minSent = fs; minSentWhat = str.trim().slice(0, 32); }
        }
      }
      if (el.matches(PRESS) && !el.disabled) { const q = el.getBoundingClientRect(); if (q.width >= 1 && q.height >= 1) { const hb = hit(el, q); press.push({ el, l: q.left, t: q.top, r: q.right, b: q.bottom, hw: hb.r - hb.l, hh: hb.b - hb.t, s: (el.textContent || el.getAttribute('aria-label') || nm(el)).replace(/\s+/g, ' ').trim().slice(0, 32) }); } }
      const cs = getComputedStyle(el);
      if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && el.scrollHeight - el.clientHeight > 1) scrolls.push({ el, what: path(el), more: el.scrollHeight - el.clientHeight, box: [el.clientWidth, el.clientHeight] });
      else if ((cs.overflowY === 'hidden' || cs.overflowY === 'clip') && el.scrollHeight - el.clientHeight > 2 && el.clientHeight > 0 && !o.quietClip) {
        /* (a box that hides its overflow and holds more than it shows: only a fault where what is hidden is words or a
           button, which the per-thing reading below says; noted here with its size for the record) */
        scrolls.push({ what: path(el), more: el.scrollHeight - el.clientHeight, box: [el.clientWidth, el.clientHeight], hidden: true });
      }
    }
    /* (things that stay over the page beside this window, the round buttons: nothing of the window may be drawn under
       them. Read for what meets them only) */
    if (o.extra) for (const el of document.querySelectorAll(o.extra)) {
      if (root.contains(el) || !seen(el)) continue;
      const q0 = el.getBoundingClientRect(); if (q0.width < 1 || q0.height < 1) continue;
      /* (ALL of it: a round button's key label is drawn beside it on a desktop, outside the button's own box; read by
         the button alone, the bag's "Inventory" label lay on the decision's Step back and the check was blind to it
         until that button could no longer be pressed where it was drawn) */
      const q = { left: q0.left, top: q0.top, right: q0.right, bottom: q0.bottom };
      for (const c of el.querySelectorAll('*')) { if (!seen(c)) continue; const r = c.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue; q.left = Math.min(q.left, r.left); q.top = Math.min(q.top, r.top); q.right = Math.max(q.right, r.right); q.bottom = Math.max(q.bottom, r.bottom); }
      press.push({ el, l: q.left, t: q.top, r: q.right, b: q.bottom, s: nm(el) + ' (stays over the page)', out: true, vis: { l: q.left, t: q.top, r: q.right, b: q.bottom } });
    }
    /* DOES A BOX THAT SCROLLS SAY SO? The game's mark for it is looked for where it is laid: over that box's foot */
    /* (THIS window's marks: those of its own layer, and below, only those laid over the foot of a box of ITS OWN that
       can scroll. The bigger view of an item opens over the bag inside the bag's own layer, and the bag's mark, lit
       under it and covered by it, was called a mark of the bigger view's: 49 cases of the check's own, seen for what
       they were in the first picture of one) */
    const lay0 = root.closest('.layer') || root;
    const cues = Array.from(document.querySelectorAll('.winCue.on')).filter((c) => lay0.contains(c) && seen(c)).map((c) => c.getBoundingClientRect());
    /* (every box of this window that CAN scroll, kept with its place: asked below whether a mark laid over its foot
       has anything under it) */
    const canScroll = [];
    for (const el of all) { const cs = getComputedStyle(el); if (cs.overflowY === 'auto' || cs.overflowY === 'scroll') { const q = el.getBoundingClientRect(); canScroll.push({ el, l: q.left, r: q.right, foot: Math.min(q.bottom, H) }); } }
    /* HOW MUCH OF WHAT A BOX HOLDS IS OUT OF SIGHT BELOW ITS FOOT: by the things in it (its words, its buttons, its
       pictures), the lowest of them against the foot; never by the box's own scroll length, which counts the air at
       its foot (its padding, a card's padding under its last line) and anything a moving ornament reaches. A box with
       none of those in it is taken at its scroll length */
    const pics = all.filter((el) => /^(canvas|img|video)$/i.test(el.tagName)).map((el) => { const q = el.getBoundingClientRect(); return { el, b: q.bottom, w: q.width, h: q.height }; }).filter((x) => x.w >= 12 && x.h >= 12);
    const belowOf = (el, foot) => {
      const inside = texts.concat(press.filter((x) => !x.out), pics).filter((x) => x.el !== el && el.contains(x.el));
      return inside.length ? Math.max.apply(null, inside.map((x) => x.b - foot)) : el.scrollHeight - el.clientHeight - el.scrollTop;
    };
    const own = (el) => getComputedStyle(el).getPropertyValue('--winOwn').trim() === '1';
    const lettersUnder = (el, foot) => { let low = -Infinity; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), r = document.createRange(); for (let n; (n = w.nextNode());) { if (!n.data.trim()) continue; r.selectNodeContents(n); for (const b of r.getClientRects()) if (b.width > 0 && b.height > 0) low = Math.max(low, b.bottom); } return low - foot; };
    for (const sc of scrolls) {
      if (sc.hidden || !sc.el) continue;
      const q = sc.el.getBoundingClientRect(), foot = Math.min(q.bottom, H);
      sc.cue = cues.some((c) => Math.abs(c.bottom - foot) < 6 && c.left < q.right - 4 && c.right > q.left + 4);
      sc.below = Math.round(belowOf(sc.el, foot));
      /* (24 Dec 2026: A LINE CUT THROUGH ITS LETTERS IS OUT OF SIGHT TOO. In a box that scrolls by design (--winOwn) what lies under the fold is words, and up to 20 px of them could be cut with nothing said and nothing found: 7 px of the torch's line on a sideways page, 14 of the Yant Hah Taew's at 800 x 600, seen in
         pictures. There the letters themselves are read, and 4 px is a fault) */
      if (own(sc.el) && !sc.cue && sc.below <= 20 && lettersUnder(sc.el, foot) > 4) faults.push({ kind: 'nocue', what: 'a line of words cut at the foot of a box that does not say so', by: Math.round(lettersUnder(sc.el, foot)), where: sc.what, box: R({ l: q.left, t: q.top, r: q.right, b: q.bottom }) });
      if (sc.below > 20 && !sc.cue && sc.el.scrollTop + sc.el.clientHeight < sc.el.scrollHeight - 8) faults.push({ kind: 'nocue', what: 'a box that scrolls and does not say so', by: Math.round(sc.more), where: sc.what, box: R({ l: q.left, t: q.top, r: q.right, b: q.bottom }) });
      delete sc.el;
    }
    for (const sc of scrolls) delete sc.el;
    const said = !faults.some((f) => f.kind === 'nocue');
    const judge = (x, kind) => {
      const k = reach(x.el, x);
      if (k.cutX > 1.5 || k.cutY > 1.5) faults.push({ kind: 'cut', what: kind + ' "' + x.s + '"', by: Math.round(Math.max(k.cutX, k.cutY)), where: path(x.el), clip: k.by ? nm(k.by) : '', box: R(x) });
      else if (k.offX > 1.5 || k.offY > 1.5) faults.push({ kind: 'off', what: kind + ' "' + x.s + '"', by: Math.round(Math.max(k.offX, k.offY)), where: path(x.el), box: R(x) });
      x.scr = Math.max(k.scrX, k.scrY); x.gone = k.cutX > 1.5 || k.cutY > 1.5 || k.offX > 1.5 || k.offY > 1.5; x.vis = k.vis;
      /* (a BUTTON that only scrolling reaches: named, so a window whose way on is under its fold can be told from a
         list that is meant to be scrolled) */
      if (kind === 'button' && x.scr > 1.5 && !x.gone) faults.push({ kind: 'fold', what: 'button "' + x.s + '"', by: Math.round(x.scr), where: path(x.el), box: R(x), said });
    };
    for (const x of texts) { judge(x, 'words'); if (x.fs > 0 && x.fs < 10 && !x.gone) faults.push({ kind: 'tiny', what: 'words "' + x.s + '"', by: Math.round(x.fs * 10) / 10, where: path(x.el), box: R(x) }); }
    for (const x of press) {
      if (x.out) continue;
      judge(x, 'button');
      if (o.touch && Math.min(x.hw, x.hh) < 39.5) faults.push({ kind: 'small', what: 'button "' + x.s + '"', by: Math.round(Math.min(x.hw, x.hh)), where: path(x.el), box: R(x) });
      /* can it be pressed where it is drawn? (asked at its middle, where that is on the page and not scrolled away) */
      const cx = (x.l + x.r) / 2, cy = (x.t + x.b) / 2;
      if (!x.gone && !(x.scr > 1) && x.vis && cx >= 0 && cx < W && cy >= 0 && cy < H) {
        const hit = document.elementFromPoint(cx, cy);
        if (hit && hit !== x.el && !x.el.contains(hit) && !hit.contains(x.el)) faults.push({ kind: 'under', what: 'button "' + x.s + '"', by: 0, where: path(x.el), over: path(hit), box: R(x) });
      }
    }
    /* DOES A MARK THAT SAYS "MORE BELOW" HAVE ANYTHING BELOW IT? (the other half of `nocue`; build 32's seal: the
       mark came on over the foot of a list that held nothing more, only the end of an unseen ring's swelling.) A mark
       is true when it lies over the foot of a box that can scroll AND something in that box (words, a button, a
       picture) ENDS BELOW THAT FOOT, by more than 8 px (a card swollen by its seal pokes 3 px under its list's foot
       and is not "more"; the least line of words is taller than that) */
    for (const c of cues) {
      const mine = canScroll.filter((b) => Math.abs(c.bottom - b.foot) < 6 && c.left < b.r - 4 && c.right > b.l + 4);
      if (!mine.length) continue;
      const real = mine.some((b) => belowOf(b.el, b.foot) > 8 || (own(b.el) && lettersUnder(b.el, b.foot) > 2));
      if (!real) faults.push({ kind: 'falsecue', what: 'a mark that says there is more, over a box with nothing more', by: Math.round(c.height), where: path(mine[0].el), box: R({ l: c.left, t: c.top, r: c.right, b: c.bottom }) });
    }
    /* words over words, words over a button that is not theirs */
    const things = texts.map((x) => Object.assign({ k: 'words' }, x)).concat(press.map((x) => Object.assign({ k: 'button' }, x)));
    for (let i = 0; i < things.length; i++) for (let j = i + 1; j < things.length; j++) {
      const a = things[i], b = things[j];
      if (!a.vis || !b.vis || a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el) || (a.out && b.out)) continue;
      /* (by what can be SEEN of each: a card scrolled under the foot of its list does not "meet" the button below the list) */
      const w = Math.min(a.vis.r, b.vis.r) - Math.max(a.vis.l, b.vis.l), h = Math.min(a.vis.b, b.vis.b) - Math.max(a.vis.t, b.vis.t);
      /* (a line of words is measured by its line's box, which stands taller than its ink by the letters' own headroom:
         a big sign's box reaches a little over the small words above it and touches nothing. An overlap shallower
         than a fifth of the larger letters' size is that headroom) */
      /* (and LINE BY LINE where words run over more than one: the box round two lines of a name covers the whole of
         both, so a badge set after the name's last word, on its second line, lay "inside the name" and was called a
         meeting (the short form's rarity, R95). Two things meet where a line of one lies on a line, or the box, of
         the other) */
      const deep = Math.max(3, 0.2 * Math.max(a.fs || 0, b.fs || 0));
      const lines = (x) => (x.rs && x.rs.length > 1 ? x.rs : [x]).map((q) => ({ l: Math.max(q.l, x.vis.l), t: Math.max(q.t, x.vis.t), r: Math.min(q.r, x.vis.r), b: Math.min(q.b, x.vis.b) }));
      const la = lines(a), lb = lines(b);
      if (w > 3 && h > deep && la.some((p) => lb.some((q) => Math.min(p.r, q.r) - Math.max(p.l, q.l) > 3 && Math.min(p.b, q.b) - Math.max(p.t, q.t) > deep))) faults.push({ kind: 'meet', what: a.k + ' "' + a.s + '" x ' + b.k + ' "' + b.s + '"', by: Math.round(w * h), where: path(a.el) + ' | ' + path(b.el), box: R({ l: Math.max(a.vis.l, b.vis.l), t: Math.max(a.vis.t, b.vis.t), r: Math.min(a.vis.r, b.vis.r), b: Math.min(a.vis.b, b.vis.b) }) });
    }
    /* the window's own panel: the largest thing in it, other than the layer itself, that draws a face (a background or
       a border) */
    let panel = null, pa = 0;
    for (const el of all) {
      if (el === root) continue;
      const cs = getComputedStyle(el), q = el.getBoundingClientRect();
      const face = (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') || cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0;
      /* (never a decoration: the episode card's turning rays are 900 px square with a face of their own, cut by the
         card that holds them; taken for "the window", they put its top 335 px off a phone turned sideways) */
      if (face && q.width * q.height > pa && q.width < W * 1.5 && !el.closest('[aria-hidden="true"]')) { pa = q.width * q.height; panel = el; }
    }
    const pq = (panel || root).getBoundingClientRect();
    /* (the window's own panel past the page's top or left: no scrolling goes there, a card stood in the middle of a
       page shorter than itself loses its head) */
    if (panel && (pq.top < -2 || pq.left < -2)) faults.push({ kind: 'off', what: 'the window itself (its top or left edge)', by: Math.round(Math.max(-pq.top, -pq.left)), where: path(panel), box: [Math.round(pq.left), Math.round(pq.top), Math.round(pq.width), Math.round(pq.height)] });
    let winK = 1;
    for (const el of [root].concat(Array.from(root.querySelectorAll('*')))) { const v = parseFloat(el.style && el.style.getPropertyValue('--winK')); if (v > 0 && v < winK) winK = v; }
    return { page: [W, H], panel: [Math.round(pq.left), Math.round(pq.top), Math.round(pq.width), Math.round(pq.height)], panelOff: Math.round(Math.max(0, -pq.left, -pq.top, pq.right - W, pq.bottom - H)),
      texts: texts.length, press: press.length, winK, minFont: minFont < 1e9 ? Math.round(minFont * 10) / 10 : null, minFontWhat,
      minSentence: minSent < 1e9 ? Math.round(minSent * 10) / 10 : null, minSentenceWhat: minSentWhat,
      minPicture: minPic < 1e9 ? Math.round(minPic * 10) / 10 : null, minPictureWhat: minPicWhat, scrolls, faults: faults.slice(0, 60), nfaults: faults.length };
  };
})();
