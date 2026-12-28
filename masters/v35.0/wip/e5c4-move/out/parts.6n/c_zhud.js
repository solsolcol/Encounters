    /* ================================================================ THE GAME'S OWN HUD, DRAWN (masters/v32.0/parts/c_zhud.js;
       his R41 of docs/V32.0-E5C4-PLAN.md: "the hud ui looks so bad, cant you polish it to look better?"). Every mark of
       the way back is painted here, on the seam's own canvas (a mark may paint itself: main.js railsPaint, `draw`).
       ONE HAND FOR ALL OF IT, the game's own: thin gold lines with a light of their own on dark glass, as the
       objective's box is; pale for what is only there; amber for what is coming; RED only for what is about to land.
       Pure drawing: nothing here reads the game (c_zgame.js says what to draw, where, and how far along it is), so
       each piece can be drawn alone on a blank page and judged (masters/v32.0/hud/proto.html). Lengths in CSS pixels. */
    const H54 = (() => {
      const TAU = Math.PI * 2, GOLD = '#F3D58C', GOLDHI = '#FFF1C6', AMBER = '#FFB14A', RED = '#FF4633', PALE = '#E6EDF6';
      const c01 = (v) => Math.max(0, Math.min(1, v)), ease = (u) => u * u * (3 - 2 * u);
      const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; };
      const lit = (g, color, blur) => { g.shadowColor = color; g.shadowBlur = blur; };
      const unlit = (g) => { g.shadowColor = 'rgba(0,0,0,0)'; g.shadowBlur = 0; };
      const ring = (g, x, y, r, a0, a1) => { g.beginPath(); g.arc(x, y, Math.max(0.2, r), a0, a1); g.stroke(); };
      const plate = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.arcTo(x + w, y, x + w, y + r, r); g.lineTo(x + w, y + h - r); g.arcTo(x + w, y + h, x + w - r, y + h, r);
        g.lineTo(x + r, y + h); g.arcTo(x, y + h, x, y + h - r, r); g.lineTo(x, y + r); g.arcTo(x, y, x + r, y, r); g.closePath(); };
      /* words set letter by letter (a canvas's own letter spacing is not in every phone's browser), centred on x */
      function caps(g, text, x, y, px, gap, color, a) {
        g.font = '700 ' + px + 'px Inter, "Helvetica Neue", Arial, system-ui, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left';
        let w = 0; const ws = []; for (const ch of text) { const m = g.measureText(ch).width; ws.push(m); w += m + gap; } w -= gap;
        let cx = x - w / 2; g.fillStyle = rgba(color, a); for (let i = 0; i < text.length; i++) { g.fillText(text[i], cx, y); cx += ws[i] + gap; }
        return w; }
      /* A SMALL FLAME: tip up, its foot at (x, y); `h` its height. Lit: a pale heart in gold with its own light */
      function flame(g, x, y, h, lean) {
        const w = h * 0.36, tx = x + lean * h;
        g.beginPath(); g.moveTo(tx, y - h);
        g.bezierCurveTo(x + w * 1.15, y - h * 0.52, x + w * 0.95, y - h * 0.02, x, y);
        g.bezierCurveTo(x - w * 0.95, y - h * 0.02, x - w * 1.15, y - h * 0.52, tx, y - h); g.closePath(); }

      /* ---- THE RING ON A GHOST. `st`: 'there' (it only stands or hangs: pale), 'near' (it is coming: amber), 'red' (its
         strike is on its way: `u` 0 to 1 is how far its ring has closed; at 1 it lands). `r` is the ring's own radius
         on the page; `age` seconds since it was first seen (it locks on: its marks fly in); `t` the game's clock */
      function reticle(g, x, y, r, o) {
        /* (ITS SIZE IS A MARK'S, NOT THE THING'S: build 47's pictures had the ring of a bundle four metres off half the
           screen across. It hugs what it is on: never smaller than a finger can find, never larger than a mark; `k` the
           page's own scale. `o.free` lets a caller's own size stand: the tree's small lights) */
        const t = o.t || 0, age = o.age == null ? 9 : o.age, inK = 1 - ease(c01(age / 0.28)), kk = o.k || 1,
              /* (`o.small`: a mark on a POINT OF LIGHT, not on a body: the tree's lights on its strands and its hair's tips. Sized as a
                 body's they stood 150 px across on a phone, two of them over Ryan: the fight's first picture, 15 Dec 2026) */
              r0 = o.free ? Math.max(9, r) : o.small ? Math.max((o.st === 'red' ? 15 : 12) * kk, Math.min((o.st === 'red' ? 22 : 17) * kk, r))
                 : o.st === 'red' ? Math.max(24 * kk, Math.min(58 * kk, r)) : Math.max(18 * kk, Math.min((o.st === 'near' ? 44 : 36) * kk, r)),
              R = r0 * (1 + 0.85 * inK), al = (1 - 0.6 * inK) * (o.a == null ? 1 : o.a);
        g.lineCap = 'round';
        if (o.st === 'red') {
          const u = c01(o.u), beat = 0.5 + 0.5 * Math.sin(t * (10 + 14 * u)), rc = R * (1 + 1.15 * (1 - u));
          /* THE MARK IT WILL LAND ON: a ring with four ticks pointing in; and THE RING THAT CLOSES ONTO IT FROM OUTSIDE:
             when the two meet, it lands. It frames the thing and never covers it (build 47's pictures: its heart and
             its ring, closing inward, lay over a far body's face) */
          g.globalAlpha = al * 0.9; lit(g, RED, 6); g.strokeStyle = RED; g.lineWidth = 1.6; ring(g, x, y, R, 0, TAU);
          for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * TAU / 4; g.beginPath(); g.moveTo(x + Math.cos(a) * R * 0.98, y + Math.sin(a) * R * 0.98); g.lineTo(x + Math.cos(a) * R * 0.76, y + Math.sin(a) * R * 0.76); g.stroke(); }
          g.globalAlpha = al; lit(g, RED, 10 + 10 * u); g.strokeStyle = u > 0.8 ? rgba('#FFD9D0', 1) : RED; g.lineWidth = 2.5 + 2.5 * u; ring(g, x, y, rc, 0, TAU);
          /* (its last fifth: the mark itself beats) */
          if (u > 0.8) { unlit(g); g.globalAlpha = al * 0.16 * beat; g.fillStyle = RED; g.beginPath(); g.arc(x, y, R, 0, TAU); g.fill(); }
          unlit(g); g.globalAlpha = 1; return; }
        const near = o.st === 'near', col = near ? AMBER : PALE, spin = t * (near ? 0.9 : 0.32) + (o.seed || 0);
        /* four arcs of a ring, turning; each with a tick at its middle pointing in; a faint whole ring inside for one that is coming */
        g.globalAlpha = al * (near ? 0.95 : 0.8); g.strokeStyle = col; g.lineWidth = near ? 2.4 : 1.5; lit(g, col, near ? 9 : 5);
        const half = (near ? 30 : 24) * Math.PI / 180;
        for (let i = 0; i < 4; i++) { const a = spin + i * TAU / 4; ring(g, x, y, R, a - half, a + half);
          g.beginPath(); g.moveTo(x + Math.cos(a) * R * 0.99, y + Math.sin(a) * R * 0.99); g.lineTo(x + Math.cos(a) * R * 0.84, y + Math.sin(a) * R * 0.84); g.stroke(); }
        if (near) { unlit(g); g.globalAlpha = al * 0.4; g.lineWidth = 1; g.setLineDash([3, 5]); ring(g, x, y, R * 0.7, 0, TAU); g.setLineDash([]); }
        unlit(g); g.globalAlpha = 1;
      }

      /* ---- THE NINE: a plate of dark glass under the objective; their name; nine small flames (one gone to an ember for
         each of them who has stopped); and their nerve as a line of light under them, red and beating when it is low.
         (cx, top): the plate's top middle. Answers the plate's height */
      function nine(g, cx, top, o) {
        const t = o.t || 0, k = c01(o.nerve), gone = o.broken | 0, w = Math.min(236, o.w || 236), h = 50, x0 = cx - w / 2, low = k < 0.3, pulse = 0.5 + 0.5 * Math.sin(t * 8);
        g.save();
        lit(g, 'rgba(0,0,0,0.55)', 14); const gr = g.createLinearGradient(0, top, 0, top + h); gr.addColorStop(0, 'rgba(30,25,17,0.80)'); gr.addColorStop(1, 'rgba(9,8,6,0.84)');
        plate(g, x0, top, w, h, 10); g.fillStyle = gr; g.fill(); unlit(g);
        g.lineWidth = 1; g.strokeStyle = rgba(low ? RED : GOLD, low ? 0.45 + 0.35 * pulse : 0.5); plate(g, x0 + 0.5, top + 0.5, w - 1, h - 1, 10); g.stroke();
        g.strokeStyle = rgba(GOLD, 0.14); plate(g, x0 + 3.5, top + 3.5, w - 7, h - 7, 7); g.stroke();
        caps(g, o.label || '', cx, top + 10.5, 9, 2.6, low ? '#FFB8AC' : GOLD, 0.92);
        /* the flames */
        const pitch = Math.min(22, (w - 34) / 8), fx0 = cx - pitch * 4, fy = top + 35;
        for (let i = 0; i < 9; i++) { const x = fx0 + i * pitch, out = i >= 9 - gone;
          if (out) { unlit(g); g.fillStyle = '#3A1410'; g.beginPath(); g.arc(x, fy - 3, 2.6, 0, TAU); g.fill(); g.strokeStyle = 'rgba(170,60,46,0.75)'; g.lineWidth = 1; g.stroke(); continue; }
          /* (R100: the chant flares the nine's flames, taller and brighter, and they settle) */
          const fr = c01(o.flare || 0), fl = Math.sin(t * 9 + i * 1.9) * 0.5 + Math.sin(t * 15.3 + i * 0.7) * 0.5, hh = (12.5 + 1.6 * fl) * (low ? 0.82 + 0.14 * Math.sin(t * 21 + i) : 1) * (1 + 0.55 * fr), lean = 0.06 * Math.sin(t * 5.2 + i * 2.3);
          lit(g, AMBER, 9 + 16 * fr); const fg = g.createLinearGradient(0, fy - hh, 0, fy); fg.addColorStop(0, rgba(AMBER, 0.95)); fg.addColorStop(0.55, GOLD); fg.addColorStop(1, GOLDHI);
          flame(g, x, fy, hh, lean); g.fillStyle = fg; g.fill(); unlit(g);
          flame(g, x, fy - 0.6, hh * 0.5, lean * 0.6); g.fillStyle = 'rgba(255,252,238,0.9)'; g.fill(); }
        /* their nerve */
        const bx = x0 + 16, bw = w - 32, by = top + h - 8.5;
        g.lineCap = 'round'; g.lineWidth = 3; g.strokeStyle = 'rgba(0,0,0,0.6)'; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + bw, by); g.stroke();
        g.lineWidth = 1; g.strokeStyle = rgba(GOLD, 0.2); g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + bw, by); g.stroke();
        if (k > 0.01) { const ex = bx + bw * k, lg = g.createLinearGradient(bx, 0, ex, 0), col = low ? RED : GOLD; lg.addColorStop(0, rgba(col, 0.55)); lg.addColorStop(1, low ? '#FFC9C0' : GOLDHI);
          lit(g, col, low ? 6 + 8 * pulse : 7); g.lineWidth = 3; g.strokeStyle = lg; g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, by); g.stroke();
          g.fillStyle = low ? '#FFE1DB' : '#FFFBEA'; g.beginPath(); g.arc(ex, by, 2.3, 0, TAU); g.fill(); }
        g.restore(); return h;
      }

      /* ---- HIS BREATH: five beads of gold on an arc over the EYES DOWN button (hx, hy its middle, hr its radius). `n`
         how many he has; `part` how far the next one has come back (0 to 1) while his eyes are down */
      function breath(g, hx, hy, hr, o) {
        const of = o.of || 5, n = o.n | 0, t = o.t || 0, R = hr + 19, a0 = -150 * Math.PI / 180, a1 = -30 * Math.PI / 180;
        g.save(); g.lineCap = 'round';
        g.strokeStyle = rgba(GOLD, 0.22); g.lineWidth = 1; ring(g, hx, hy, R, a0 - 0.12, a1 + 0.12);
        for (let i = 0; i < of; i++) { const a = a0 + (a1 - a0) * i / (of - 1), x = hx + Math.cos(a) * R, y = hy + Math.sin(a) * R, on = i < n, r = 6.6;
          if (on) { lit(g, GOLD, 11); const rg = g.createRadialGradient(x - 1.6, y - 1.9, 0.5, x, y, r); rg.addColorStop(0, '#FFFDF2'); rg.addColorStop(0.45, GOLD); rg.addColorStop(1, '#B9812F');
            g.fillStyle = rg; g.beginPath(); g.arc(x, y, r * (1 + 0.04 * Math.sin(t * 3 + i)), 0, TAU); g.fill(); unlit(g); }
          else { g.fillStyle = 'rgba(10,9,7,0.7)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = rgba(GOLD, 0.38); g.lineWidth = 1.2; g.stroke();
            if (i === n && o.part > 0.02) { lit(g, GOLD, 6); g.strokeStyle = GOLDHI; g.lineWidth = 2.2; ring(g, x, y, r - 1.4, -Math.PI / 2, -Math.PI / 2 + TAU * c01(o.part)); unlit(g); } } }
        g.restore();
      }

      /* ---- SOMETHING COMING THAT IS NOT IN HIS SIGHT: two chevrons at the screen's edge, pointing the way to turn */
      function edge(g, x, y, ang, o) {
        const t = o.t || 0, col = o.red ? RED : AMBER, ph = (t * (o.red ? 2.6 : 1.5)) % 1;
        g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round'; g.lineJoin = 'round';
        for (let i = 0; i < 2; i++) { const dx = -i * 9 + ph * 5, al = (i ? 0.45 : 1) * (0.55 + 0.45 * (1 - ph));
          g.globalAlpha = al; lit(g, col, 10); g.strokeStyle = col; g.lineWidth = 3.2; g.beginPath(); g.moveTo(dx - 6, -9); g.lineTo(dx + 3, 0); g.lineTo(dx - 6, 9); g.stroke(); }
        g.restore();
      }

      /* ---- THE CHANT GATHERING: a small ring at the screen's foot filling with gold, a flame growing in it */
      function chant(g, x, y, r, k, t, label) {
        g.save(); k = c01(k);
        if (label) caps(g, label, x, y + r + 10, 9, 2.2, GOLD, 0.55 + 0.4 * k);
        lit(g, 'rgba(0,0,0,0.5)', 8); g.fillStyle = 'rgba(12,10,7,0.72)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); unlit(g);
        g.strokeStyle = rgba(GOLD, 0.28); g.lineWidth = 1; ring(g, x, y, r, 0, TAU);
        g.lineCap = 'round'; lit(g, GOLD, 8); g.strokeStyle = GOLDHI; g.lineWidth = 3; ring(g, x, y, r - 3, -Math.PI / 2, -Math.PI / 2 + TAU * k); unlit(g);
        const hh = r * (0.55 + 0.55 * k) * (1 + 0.05 * Math.sin((t || 0) * 11)); lit(g, AMBER, 6);
        const fg = g.createLinearGradient(0, y + r * 0.5 - hh, 0, y + r * 0.5); fg.addColorStop(0, rgba(AMBER, 0.5 + 0.45 * k)); fg.addColorStop(1, rgba(GOLDHI, 0.55 + 0.45 * k));
        flame(g, x, y + r * 0.5, hh, 0.04 * Math.sin((t || 0) * 6)); g.fillStyle = fg; g.fill();
        g.restore();
      }

      /* ---- THE TREE LOOKS: its regard comes down from the crown over him. (Build 74's pictures: white rings and a pale wash,
         white being holy light here, read as light from heaven coming down; and the outer ring, a thin grey curve across the
         whole screen at its middle, read as a wire over the path.) A spirit's own is dark (his R57): the top of his sight
         darkens from its edge down, the further the nearer it is to having him; dark smoke reaches down out of it, swaying,
         its edges lit red; a slow red pulse at the very top. 'held' (his eyes down under it): the dark drawn back up. 'seen':
         one red stroke from the top as it has him, fading */
      function look(g, W, H, o) {
        const u = c01(o.u), st = o.st, t = o.t || 0, seen = st === 'seen';
        const k = st === 'warn' ? 0.3 + 0.7 * ease(u) : st === 'held' ? 0.8 * (1 - u) : (1 - u);
        if (k <= 0.002) return;
        g.save();
        const reach = H * (0.16 + 0.3 * k);
        const dk = g.createLinearGradient(0, 0, 0, reach);
        dk.addColorStop(0, 'rgba(7,2,2,' + (0.8 * k).toFixed(3) + ')'); dk.addColorStop(0.5, 'rgba(12,3,3,' + (0.34 * k).toFixed(3) + ')'); dk.addColorStop(1, 'rgba(12,3,3,0)');
        g.fillStyle = dk; g.fillRect(0, 0, W, reach);
        /* its smoke reaching down: seven wisps from the top edge, each swaying on its own, longer as it comes */
        g.lineCap = 'round';
        for (let i = 0; i < 7; i++) {
          const x0 = W * (0.07 + 0.86 * i / 6) + W * 0.03 * Math.sin(t * 0.7 + i * 2.1);
          const len = reach * (0.62 + 0.3 * Math.sin(i * 1.7 + 1)) * (0.55 + 0.45 * k) * (1 + 0.08 * Math.sin(t * 1.3 + i)), sw = W * 0.05 * Math.sin(t * 0.9 + i * 1.3);
          lit(g, rgba(RED, (0.45 * k).toFixed(3)), 16); g.strokeStyle = 'rgba(9,3,3,' + (0.7 * k).toFixed(3) + ')'; g.lineWidth = Math.max(2, W * (i % 2 ? 0.012 : 0.02));
          g.beginPath(); g.moveTo(x0, -6); g.bezierCurveTo(x0 + sw, len * 0.35, x0 - sw * 0.8, len * 0.7, x0 + sw * 0.4, len); g.stroke(); unlit(g);
        }
        /* the red at the very top: a slow pulse as it comes; a stroke of it when it has him */
        const pulse = seen ? 0.8 * (1 - u) : 0.16 * k * (0.6 + 0.4 * Math.sin(t * 5.0));
        const rd = g.createLinearGradient(0, 0, 0, H * (seen ? 0.18 : 0.07)); rd.addColorStop(0, rgba(RED, pulse.toFixed(3))); rd.addColorStop(1, rgba(RED, 0));
        g.fillStyle = rd; g.fillRect(0, 0, W, H * (seen ? 0.18 : 0.07));
        g.restore();
      }
      /* ---- HIS EYES DOWN (build 74's picture: the whole screen one flat pale-gold field, the path his torch lit at his feet
         and nothing else, read as a filter laid over the game). His lids come down: the top and the foot of his sight close
         in toward its middle, dark; the path at his feet is seen between them, dimmed; and at the foot, faint and breathing,
         the gold of his own breath as he chants (gold is his breath here: his R57 rule) */
      function lids(g, W, H, o) {
        const k = c01(o.k); if (k <= 0.002) return;
        g.save();
        const top = H * 0.34 * k, bot = H * 0.26 * k, soft = H * 0.12;
        let gr = g.createLinearGradient(0, 0, 0, top + soft);
        gr.addColorStop(0, 'rgba(4,3,2,' + (0.95 * k).toFixed(3) + ')'); gr.addColorStop(top / (top + soft), 'rgba(4,3,2,' + (0.8 * k).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(4,3,2,0)');
        g.fillStyle = gr; g.fillRect(0, 0, W, top + soft);
        gr = g.createLinearGradient(0, H, 0, H - bot - soft);
        gr.addColorStop(0, 'rgba(4,3,2,' + (0.95 * k).toFixed(3) + ')'); gr.addColorStop(bot / (bot + soft), 'rgba(4,3,2,' + (0.8 * k).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(4,3,2,0)');
        g.fillStyle = gr; g.fillRect(0, H - bot - soft, W, bot + soft);
        g.fillStyle = 'rgba(6,4,2,' + (0.38 * k).toFixed(3) + ')'; g.fillRect(0, 0, W, H);
        const b = 0.5 + 0.5 * Math.sin((o.t || 0) * 2.2), gg = g.createRadialGradient(W / 2, H * 1.04, 0, W / 2, H * 1.04, H * 0.4);
        gg.addColorStop(0, rgba(GOLD, (0.24 * k * (0.7 + 0.3 * b)).toFixed(3))); gg.addColorStop(1, rgba(GOLD, 0));
        g.fillStyle = gg; g.fillRect(0, H * 0.6, W, H * 0.4);
        g.restore();
      }
      /* ================================================================ R97 (16 Dec 2026, his ticks "Every clear hits hard", "Show misses
         and hit side", "Tear free from a grab", "Show the streak", "Results screen"): five more pieces, in the same hand */
      const capsW = (g, text, px, gap) => { g.font = '700 ' + px + 'px Inter, "Helvetica Neue", Arial, system-ui, sans-serif'; let w = 0; for (const ch of text) w += g.measureText(ch).width + gap; return Math.max(0, w - gap); };
      const FONT = (wt, px) => wt + ' ' + px + 'px Inter, "Helvetica Neue", Arial, system-ui, sans-serif';
      /* ---- WHERE THE LAST HIT CAME FROM: a red crescent on a ring round the middle of his sight, on the side it came from (the
         top is ahead of him, the right his right, the foot behind him), a pointer outward on it, beating once and fading.
         `a` its side in radians clockwise from ahead; `u` 0 to 1 how far it has faded; `k` the page's scale */
      function hurt(g, W, H, o) {
        const u = c01(o.u); if (u >= 1) return;
        const k = o.k || 1, R = Math.min(W, H) * 0.34, cx = W / 2, cy = H / 2, ang = -Math.PI / 2 + (o.a || 0), sp = 0.36, al = (1 - u) * (1 - u), beat = 1 + 0.07 * Math.sin(Math.min(1, u * 3) * Math.PI);
        g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
        g.globalAlpha = al; lit(g, RED, 20 * k); g.strokeStyle = RED; g.lineWidth = 6.5 * k; ring(g, cx, cy, R * beat, ang - sp, ang + sp);
        g.strokeStyle = 'rgba(255,214,206,0.9)'; g.lineWidth = 1.6 * k; ring(g, cx, cy, R * beat, ang - sp * 0.45, ang + sp * 0.45); unlit(g);
        /* (two chevrons outward on its middle, as the game's own edge marks are drawn: the way it came) */
        const rr = R * beat + 14 * k; g.translate(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr); g.rotate(ang); lit(g, RED, 10 * k); g.strokeStyle = RED; g.lineWidth = 3.2 * k;
        for (let i = 0; i < 2; i++) { const dx = i * 9 * k; g.globalAlpha = al * (i ? 0.5 : 1); g.beginPath(); g.moveTo(dx - 5 * k, -8 * k); g.lineTo(dx + 4 * k, 0); g.lineTo(dx - 5 * k, 8 * k); g.stroke(); }
        g.restore();
      }
      /* ---- A TAP'S MARK where the finger came down: on a hit, a gold flash with four rays (larger for a PERFECT); on a miss, a
         grey ring with a cross that sinks and fades, and the word under it. `u` 0 to 1 its age */
      function tapMark(g, x, y, o) {
        const u = c01(o.u), k = o.k || 1; if (u >= 1) return;
        g.save(); g.lineCap = 'round';
        if (o.miss) { const r = (11 + 12 * ease(u)) * k, a = (1 - u) * 0.9, yy = y + 9 * u * k, cs = 4.6 * k;
          g.globalAlpha = a; lit(g, 'rgba(0,0,0,0.7)', 6); g.strokeStyle = 'rgba(206,212,220,0.95)'; g.lineWidth = 1.8 * k; ring(g, x, yy, r, 0, TAU);
          g.beginPath(); g.moveTo(x - cs, yy - cs); g.lineTo(x + cs, yy + cs); g.moveTo(x + cs, yy - cs); g.lineTo(x - cs, yy + cs); g.stroke();
          caps(g, o.word || 'MISS', x, yy + r + 10 * k, 10 * k, 2.4 * k, '#DCE2E8', a); unlit(g);
        } else { /* (a hit: a burst OUTWARD, rays outside its ring, a light at its heart: never the miss's cross inside a ring) */
          const big = o.perfect ? 1.4 : 1, r = (8 + 18 * ease(u)) * k * big, a = 1 - u, nr = o.perfect ? 8 : 4;
          g.globalAlpha = a; lit(g, GOLD, 14); g.strokeStyle = o.perfect ? GOLDHI : GOLD; g.lineWidth = (3 - 1.6 * u) * k; ring(g, x, y, r, 0, TAU);
          for (let i = 0; i < nr; i++) { const an = i * TAU / nr, r0 = r * 1.25, r1 = r * (1.6 + 0.5 * (1 - u)); g.beginPath(); g.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); g.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); g.stroke(); }
          if (u < 0.4) { g.globalAlpha = (1 - u / 0.4) * 0.7; g.fillStyle = GOLDHI; g.beginPath(); g.arc(x, y, r * 0.55, 0, TAU); g.fill(); }
          unlit(g); }
        g.restore();
      }
      /* ---- THE STREAK: clears in a row on a small plate of dark glass, its number large and IN A ROW beside it, under the nine's
         plate; it jumps and flashes with each clear; brighter from five, burning from ten. LOST (a miss or a hit): it goes grey
         and falls away. (cx, top): its top middle. `bump` 0 to 1 since the last clear; `lost` 0 to 1 since it was lost (or null) */
      function streak(g, cx, top, o) {
        const n = o.n | 0, t = o.t || 0, bu = c01(o.bump), lost = o.lost != null && o.lost >= 0 && o.lost < 1, lu = lost ? c01(o.lost) : 0;
        if (!lost && n < 2) return;
        const show = lost ? (o.lostN | 0) : n, hot = lost ? 0 : show >= 10 ? 2 : show >= 5 ? 1 : 0, num = String(show), label = o.label || 'IN A ROW';
        g.save();
        g.font = FONT('800', 22); const nw = g.measureText(num).width, lw = capsW(g, label, 9, 2.2), w = nw + 9 + lw + 24, h = 30, pop = lost ? 1 : 1 + 0.3 * (1 - ease(bu));
        g.translate(cx, top + h / 2 + (lost ? 16 * ease(lu) : 0)); g.scale(pop, pop); g.globalAlpha = lost ? 1 - lu : 1;
        const x0 = -w / 2, y0 = -h / 2;
        lit(g, 'rgba(0,0,0,0.55)', 12); const gr = g.createLinearGradient(0, y0, 0, y0 + h); gr.addColorStop(0, 'rgba(30,25,17,0.82)'); gr.addColorStop(1, 'rgba(9,8,6,0.86)');
        plate(g, x0, y0, w, h, 9); g.fillStyle = gr; g.fill(); unlit(g);
        g.lineWidth = 1; g.strokeStyle = lost ? 'rgba(205,96,84,0.6)' : rgba(hot ? GOLDHI : GOLD, hot ? 0.75 : 0.5); plate(g, x0 + 0.5, y0 + 0.5, w - 1, h - 1, 9); g.stroke();
        const col = lost ? '#A7ADB4' : hot === 2 ? AMBER : hot === 1 ? GOLDHI : GOLD;
        if (!lost) lit(g, col, hot === 2 ? 14 + 6 * Math.sin(t * 13) : hot ? 12 : 7);
        g.font = FONT('800', 22); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = col; g.fillText(num, x0 + 12, 1);
        unlit(g); caps(g, label, x0 + 12 + nw + 9 + lw / 2, 1.5, 9, 2.2, lost ? '#A7ADB4' : GOLD, 0.92);
        if (!lost && bu < 1) { g.globalAlpha = (1 - bu) * 0.45; g.fillStyle = GOLDHI; plate(g, x0, y0, w, h, 9); g.fill(); }
        /* (what it pays, under it, from the third in a row) */
        if (!lost && o.sub) { g.globalAlpha = 1; caps(g, o.sub, 0, h / 2 + 10, 8, 1.9, GOLD, 0.78); }
        g.restore();
      }
      /* ---- SEIZED: a soldier's hands on his face, and the fight to break their hold. The edges of his sight dark red; a ring
         at the middle filling with gold at every tap; a red ring outside it closing in as his time runs out; a fingertip
         tapping in its middle; the words over it. `k` how full, `u` how much of his time has gone, `s` the page's scale */
      function grab(g, W, H, o) {
        const k = c01(o.k), u = c01(o.u), t = o.t || 0, s = o.s || 1, cx = W / 2, cy = H * 0.55, R = 44 * s, bu = c01(o.bump);
        g.save();
        const vg = g.createRadialGradient(cx, cy, Math.min(W, H) * 0.22, cx, cy, Math.max(W, H) * 0.72); vg.addColorStop(0, 'rgba(40,0,0,0)'); vg.addColorStop(1, 'rgba(78,4,4,' + (0.38 + 0.3 * u).toFixed(3) + ')');
        g.fillStyle = vg; g.fillRect(0, 0, W, H);
        const pr = R * (1 + 0.14 * (1 - ease(bu)));
        lit(g, 'rgba(0,0,0,0.6)', 14); g.fillStyle = 'rgba(12,8,6,0.6)'; g.beginPath(); g.arc(cx, cy, pr, 0, TAU); g.fill(); unlit(g);
        g.lineCap = 'round'; g.globalAlpha = 0.95; lit(g, RED, 12); g.strokeStyle = RED; g.lineWidth = 3 * s; ring(g, cx, cy, pr + 9 * s + 30 * s * (1 - u), 0, TAU); unlit(g); g.globalAlpha = 1;
        g.strokeStyle = rgba(GOLD, 0.28); g.lineWidth = 2 * s; ring(g, cx, cy, pr - 6 * s, 0, TAU);
        if (k > 0.005) { lit(g, GOLD, 16); g.strokeStyle = GOLDHI; g.lineWidth = 7 * s; ring(g, cx, cy, pr - 6 * s, -Math.PI / 2, -Math.PI / 2 + TAU * k); unlit(g); }
        const tp = (t * 5.5) % 1, dip = tp < 0.3 ? 4 * s * Math.sin(tp / 0.3 * Math.PI) : 0;
        g.strokeStyle = rgba(GOLDHI, (1 - tp) * 0.85); g.lineWidth = 1.6 * s; ring(g, cx, cy, 7 * s + 17 * s * tp, 0, TAU);
        lit(g, GOLD, 10); g.fillStyle = rgba(GOLDHI, 0.95); g.beginPath(); g.arc(cx, cy + dip, 6.5 * s, 0, TAU); g.fill(); unlit(g);
        caps(g, o.word || 'TAP FAST TO BREAK FREE', cx, cy - pr - 30 * s, 13 * s, 2.4 * s, '#FFFFFF', 0.96);
        g.restore();
      }
      /* ---- THE WAY BACK'S RESULTS: a card of dark glass in the middle of his sight. Its title; the five stretches, each its rank
         in a ring (a stretch not played in this sitting: a dash); what he cleared, how many PERFECT, how true his breath went,
         how often he was hit, how many of the nine are still walking; the way back's own rank, large, with the best he has had
         (NEW BEST when it is); how to go on. Laid by measure in the room it is given (X, Y, Wd, Hd): tall, one column; wide, two
         side by side; drawn smaller to fit, never so small its words stop being read (three quarters). `age` seconds since it
         was opened: it comes in, its rings one by one, its numbers counted up, the rank set down last */
      const RANKC = { S: GOLDHI, A: GOLD, B: PALE, C: '#E59484' };
      function card(g, X, Y, Wd, Hd, o) {
        const age = o.age || 0, t = o.t || 0, L = o.words || {}, wide = Wd / Math.max(1, Hd) > 1.3, dw = wide ? 560 : 300, dh = wide ? 250 : 430;
        const sc = Math.max(0.72, Math.min(1.3, Wd / dw, Hd / dh)), w = dw * sc, h = dh * sc, x0 = X + (Wd - w) / 2, y0 = Y + (Hd - h) / 2, inU = ease(c01(age / 0.35));
        g.save(); g.globalAlpha = inU; g.translate(x0 + w / 2, y0 + h / 2); g.scale(sc * (0.94 + 0.06 * inU), sc * (0.94 + 0.06 * inU)); g.translate(-dw / 2, -dh / 2);
        lit(g, 'rgba(0,0,0,0.6)', 24); const gr = g.createLinearGradient(0, 0, 0, dh); gr.addColorStop(0, 'rgba(30,25,17,0.9)'); gr.addColorStop(1, 'rgba(8,7,5,0.93)');
        plate(g, 0, 0, dw, dh, 16); g.fillStyle = gr; g.fill(); unlit(g);
        g.lineWidth = 1.2; g.strokeStyle = rgba(GOLD, 0.6); plate(g, 0.5, 0.5, dw - 1, dh - 1, 16); g.stroke();
        g.strokeStyle = rgba(GOLD, 0.16); plate(g, 5.5, 5.5, dw - 11, dh - 11, 12); g.stroke();
        const ranks = o.ranks || [], n = 5, count = (v, d) => Math.round(v * ease(c01((age - d) / 0.6)));
        /* (a column: [x0, x1] the room it has) */
        const head = (cx, y) => { caps(g, L.title || 'THE WAY BACK', cx, y, 15, 3.2, GOLD, 0.95); g.strokeStyle = rgba(GOLD, 0.3); g.lineWidth = 1; g.beginPath(); g.moveTo(cx - 90, y + 15); g.lineTo(cx + 90, y + 15); g.stroke(); };
        const medals = (cx, y) => { const pitch = 52;
          for (let i = 0; i < n; i++) { const x = cx + (i - (n - 1) / 2) * pitch, r = ranks[i] || '', d = 0.25 + i * 0.12, ku = ease(c01((age - d) / 0.25)), col = RANKC[r] || '#7E848B';
            caps(g, String(i + 1), x, y - 30, 9, 1, PALE, 0.55 * ku);
            g.globalAlpha = inU * ku; g.fillStyle = 'rgba(10,9,7,0.85)'; g.beginPath(); g.arc(x, y, 19, 0, TAU); g.fill();
            if (r === 'S') lit(g, GOLD, 14); g.strokeStyle = r ? rgba(col, 0.85) : 'rgba(126,132,139,0.5)'; g.lineWidth = 1.6; ring(g, x, y, 19 * (1 + 0.25 * (1 - ku)), 0, TAU); unlit(g);
            g.font = FONT('800', 19); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; if (r === 'S') lit(g, GOLD, 10); g.fillText(r || '–', x, y + 1); unlit(g); g.textAlign = 'left'; g.globalAlpha = inU; } };
        const rows = (xa, xb, y, lh) => { const R = o.rows || [];
          for (let i = 0; i < R.length; i++) { const yy = y + i * lh, d = 0.85 + i * 0.1, ku = ease(c01((age - d) / 0.3)), v = R[i][1];
            g.globalAlpha = inU * ku; g.font = FONT('500', 14); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = 'rgba(230,237,246,0.82)'; g.fillText(R[i][0], xa, yy);
            g.font = FONT('700', 15); g.textAlign = 'right'; g.fillStyle = GOLD; g.fillText(typeof v === 'number' ? String(count(v, d)) + (R[i][2] || '') : String(v), xb, yy); g.textAlign = 'left';
            g.strokeStyle = rgba(GOLD, 0.09); g.lineWidth = 1; g.beginPath(); g.moveTo(xa, yy + lh / 2); g.lineTo(xb, yy + lh / 2); g.stroke(); }
          g.globalAlpha = inU; };
        const big = (cx, y) => { const d = 1.6, ku = c01((age - d) / 0.3), stamp = 1 + 0.9 * (1 - ease(ku)), r = o.rank || '–', col = RANKC[r] || PALE;
          caps(g, L.rank || 'RANK', cx, y - 40, 10, 2.6, PALE, 0.7 * ku);
          if (ku > 0) { g.save(); g.translate(cx, y); g.scale(stamp, stamp); g.globalAlpha = inU * ku; lit(g, col, 18 + 6 * Math.sin(t * 4)); g.font = FONT('900', 56); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(r, 0, 2); unlit(g); g.restore(); }
          const bu = ease(c01((age - d - 0.35) / 0.3));
          if (o.newBest) caps(g, L.newBest || 'NEW BEST', cx, y + 42, 11, 2.6, GOLDHI, bu * (0.75 + 0.25 * Math.sin(t * 6)));
          else if (o.best) caps(g, (L.best || 'BEST {r}').replace('{r}', o.best), cx, y + 42, 10, 2.4, PALE, 0.7 * bu); };
        /* (its last line drawn smaller where it would not fit its column: the desktop's longer words ran into the card's edge, build 108's desktop picture) */
        const foot = (cx, y, mw) => { const fu = c01((age - 1.2) / 0.4), txt = L.go || 'Tap to continue', w0 = capsW(g, txt, 11, 2.2), k = Math.min(1, mw / Math.max(1, w0)); caps(g, txt, cx, y, 11 * k, 2.2 * k, '#FFFFFF', fu * (0.55 + 0.35 * (0.5 + 0.5 * Math.sin(t * 3.2)))); };
        if (!wide) { head(dw / 2, 30); medals(dw / 2, 98); rows(26, dw - 26, 148, 27); g.strokeStyle = rgba(GOLD, 0.25); g.beginPath(); g.moveTo(40, 286); g.lineTo(dw - 40, 286); g.stroke(); big(dw / 2, 344); foot(dw / 2, dh - 20, dw - 44); }
        else { head(150, 30); medals(150, 104); big(150, 190); g.strokeStyle = rgba(GOLD, 0.22); g.beginPath(); g.moveTo(300, 26); g.lineTo(300, dh - 26); g.stroke(); rows(322, dw - 26, 44, 30); foot(430, dh - 22, dw - 300 - 36); }
        g.restore();
      }
      return { reticle, nine, breath, edge, chant, look, lids, hurt, tapMark, streak, grab, card, GOLD, AMBER, RED, PALE };
    })();
