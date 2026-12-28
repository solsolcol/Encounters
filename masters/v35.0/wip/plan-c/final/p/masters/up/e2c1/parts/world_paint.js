  /* ---------------------------------------------------------- textures ---- */
  function makeTiles(THREE, cnv) {
    const s = 256, [c, ctx] = cnv(s);
    ctx.fillStyle = '#9da39e'; ctx.fillRect(0, 0, s, s);
    const n = 4, t = s / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const v = 226 + ((x * 7 + y * 13) % 5) * 4;
      ctx.fillStyle = `rgb(${v},${v + 2},${v - 2})`;
      ctx.fillRect(x * t + 3, y * t + 3, t - 6, t - 6);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 3);
    return tex;
  }
  function makeTarmac(THREE, cnv) {
    const s = 256, [c, ctx] = cnv(s);
    ctx.fillStyle = '#4c4e50'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 2600; i++) {
      const v = 60 + Math.random() * 40;
      ctx.fillStyle = `rgb(${v},${v},${v + 3})`;
      ctx.fillRect(Math.random() * s, Math.random() * s, 2, 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(24, 36);
    return tex;
  }
  function makeTerrazzo(THREE, cnv) {
    const s = 256, [c, ctx] = cnv(s);
    ctx.fillStyle = '#b9b3a4'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 900; i++) {
      const v = 120 + Math.random() * 90;
      ctx.fillStyle = `rgba(${v},${v - 6},${v - 14},0.9)`;
      ctx.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 3, 1 + Math.random() * 3);
    }
    ctx.strokeStyle = 'rgba(60,60,60,0.35)'; ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, s - 2, s - 2);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(10, 7);
    return tex;
  }
  function makeBoard(THREE, cnv) {
    const s = 512, [c, ctx] = cnv(s);
    ctx.fillStyle = '#3d5a3a'; ctx.fillRect(0, 0, s, s);           // green baize
    ctx.fillStyle = '#7a5a34'; ctx.fillRect(0, 0, s, 14); ctx.fillRect(0, s - 14, s, 14);
    ctx.fillRect(0, 0, 14, s); ctx.fillRect(s - 14, 0, 14, s);
    const sheet = (x, y, w, h, rot, lines) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.fillStyle = '#efe9d8'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#222'; ctx.font = 'bold 22px sans-serif';
      lines.forEach((l, i) => ctx.fillText(l, 14, 34 + i * 28));
      ctx.fillStyle = '#c33'; ctx.beginPath(); ctx.arc(w / 2, 8, 5, 0, 7); ctx.fill();
      ctx.restore();
    };
    sheet(40, 40, 210, 170, -0.04, ['HAWK COY', 'WEEK 2', 'LIVE FIRING', 'RANGE 0700']);
    sheet(280, 60, 190, 140, 0.05, ['DUTY ROSTER', 'BUNK 3', 'LIGHTS OUT', '2200']);
    sheet(70, 260, 180, 160, 0.03, ['STANDBY BED', '1 PILLOW', '1 BLANKET', 'BOOTS UNDER']);
    sheet(300, 250, 170, 200, -0.06, ['NO TALKING', 'AFTER', 'LIGHTS OUT', '', '- PLT SGT']);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  /* a 64 px glyph for the standby-bed sequence: a shape per item, the
     initial over it, drawn in code (no download, no sheet) */
  /* v9.4 · THE FOUR THINGS ON THE BED, drawn at 96 px for the drag-and-match.
     Chad sent a photograph of each -- a green army towel, black tactical
     boots, an olive field dressing, a coil of green cord. The photographs
     themselves could not be reached from this session (not on disk, not in
     Drive), so these are drawn from them in canvas: no download, CSP-safe,
     and they read at a thumb's size, which a photograph shrunk to 44 px
     would not. Swapping a real image in later is one `icon:` line each --
     evIconNode already takes an asset key.
     They are drawn at 96 and shown at 44/62, so the phone gets a sharp
     icon rather than an upscaled one. */
  function itemIcon(cnv, label) {
    const s = 96, [c, ctx] = cnv(s);
    ctx.clearRect(0, 0, s, s);
    const shade = (x, y, w, h, a, b) => {
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, a); g.addColorStop(1, b);
      ctx.fillStyle = g; return g;
    };
    const shapes = {
      /* the towel: folded in three, the darker band across the middle */
      Towel: () => {
        shade(14, 22, 68, 52, '#5d7d52', '#3b5636');
        ctx.beginPath(); ctx.roundRect(14, 22, 68, 52, 5); ctx.fill();
        ctx.strokeStyle = 'rgba(20,30,18,.55)'; ctx.lineWidth = 2;
        for (const y of [39, 57]) { ctx.beginPath(); ctx.moveTo(14, y); ctx.lineTo(82, y); ctx.stroke(); }
        ctx.fillStyle = 'rgba(225,235,215,.22)'; ctx.fillRect(14, 22, 68, 5);
      },
      /* the boots: a pair seen from the side, laces and a lugged sole */
      Boots: () => {
        for (const [ox, oy] of [[10, 16], [30, 26]]) {
          shade(ox, oy, 40, 44, '#33312e', '#141312');
          ctx.beginPath(); ctx.roundRect(ox + 6, oy, 22, 36, 3); ctx.fill();
          ctx.beginPath(); ctx.roundRect(ox, oy + 30, 46, 12, 4); ctx.fill();
          ctx.fillStyle = '#0b0b0c'; ctx.fillRect(ox, oy + 38, 46, 5);
          ctx.strokeStyle = 'rgba(215,215,205,.65)'; ctx.lineWidth = 1.6;
          for (let i = 0; i < 4; i++) {
            const y = oy + 5 + i * 6;
            ctx.beginPath(); ctx.moveTo(ox + 8, y); ctx.lineTo(ox + 26, y + 3); ctx.stroke();
          }
        }
      },
      /* the field dressing: an olive pouch, its white cross and its tie */
      'Field dressing': () => {
        shade(20, 20, 56, 56, '#79763f', '#4c4a24');
        ctx.beginPath(); ctx.roundRect(20, 20, 56, 56, 4); ctx.fill();
        ctx.fillStyle = 'rgba(240,240,232,.92)';
        ctx.fillRect(42, 32, 12, 32); ctx.fillRect(32, 42, 32, 12);
        ctx.strokeStyle = 'rgba(25,25,18,.6)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(20, 30); ctx.lineTo(76, 30); ctx.stroke();
        ctx.fillStyle = '#2b2a1c'; ctx.fillRect(44, 14, 8, 8);
      },
      /* the cord: a coil of green rope, three turns and a loose end */
      Cord: () => {
        ctx.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = i % 2 ? '#4e7a46' : '#3c6337';
          ctx.lineWidth = 8;
          ctx.beginPath(); ctx.arc(48, 48, 28 - i * 8, 0.5, 5.9); ctx.stroke();
        }
        ctx.strokeStyle = '#4e7a46'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(70, 62); ctx.quadraticCurveTo(84, 74, 74, 86); ctx.stroke();
        ctx.strokeStyle = 'rgba(225,235,215,.28)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(48, 48, 28, 0.6, 2.2); ctx.stroke();
      }
    };
    (shapes[label] || (() => { ctx.fillStyle = '#e8e2d2'; ctx.beginPath(); ctx.arc(48, 48, 30, 0, 7); ctx.fill(); }))();
    return c;
  }
  /* ALL OF A THING'S PIECES OF ONE MATERIAL BECOME ONE: the four taps are sixty small shapes to make and three draws to show. What is hidden, instanced or named in `keep` is left as it is */
  function fuse(THREE, g, keep = []) {
    g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), by = new Map(), v = new THREE.Vector3(), N = new THREE.Matrix3(), gone = [];
    const walk = (o) => { if (keep.includes(o) || !o.visible) return; if (o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material)) { if (!by.has(o.material)) by.set(o.material, []); by.get(o.material).push(o); gone.push(o); } for (const c of o.children) walk(c); }; for (const c of g.children) walk(c);
    for (const [mat, list] of by) { let nv = 0, ni = 0; for (const o of list) { nv += o.geometry.attributes.position.count; ni += o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count; }
      const P = new Float32Array(nv * 3), M = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let a = 0, b = 0;
      for (const o of list) { const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), q = o.geometry, p = q.attributes.position, n = q.attributes.normal, u = q.attributes.uv, x = q.index, flip = m.determinant() < 0; N.getNormalMatrix(m);
        for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m).toArray(P, (a + i) * 3); v.fromBufferAttribute(n, i).applyMatrix3(N).normalize().toArray(M, (a + i) * 3); if (u) { U[(a + i) * 2] = u.getX(i); U[(a + i) * 2 + 1] = u.getY(i); } }
        const c = x ? x.count : p.count; for (let i = 0; i < c; i += 3) { const e = [i, flip ? i + 2 : i + 1, flip ? i + 1 : i + 2]; for (let k = 0; k < 3; k++) I[b + i + k] = a + (x ? x.getX(e[k]) : e[k]); } a += p.count; b += c; }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(M, 3)); G.setAttribute('uv', new THREE.BufferAttribute(U, 2)); G.setIndex(new THREE.BufferAttribute(I, 1)); const one = new THREE.Mesh(G, mat); one.castShadow = list[0].castShadow; one.receiveShadow = list[0].receiveShadow; g.add(one); }
    for (const o of gone) { o.parent.remove(o); } for (const o of new Set(gone.map(o => o.geometry))) o.dispose(); return g;
  }
  /* (v35.0) one line of falling water: thin, clear at its foot, gone at its head */
  function makeWaterLine(THREE, cnv) {
    const [c, x] = cnv(64), g = x.createLinearGradient(0, 2, 0, 62); x.clearRect(0, 0, 64, 64);
    g.addColorStop(0, 'rgba(235,243,255,0)'); g.addColorStop(0.55, 'rgba(235,243,255,0.35)'); g.addColorStop(0.92, 'rgba(255,255,255,0.95)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(31, 2, 2, 60); x.globalAlpha = 0.35; x.fillRect(30, 20, 4, 40);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function makeStreaks(THREE, cnv) {
    const s = 128, [c, ctx] = cnv(s);
    ctx.clearRect(0, 0, s, s);
    for (let i = 0; i < 26; i++) {
      const x = (i * 37) % s, len = 24 + (i * 53) % 60, y0 = (i * 71) % s;
      const g = ctx.createLinearGradient(0, y0, 0, y0 + len);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(x, y0, 2, len);
      if (y0 + len > s) { ctx.save(); ctx.translate(0, -s); ctx.fillRect(x, y0, 2, len); ctx.restore(); }     // wraps, so the scroll is seamless (v35.0: with its own shade: it was drawn in the clear end of it, and every such streak was cut off flat)
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1, 3);
    return tex;
  }
  /* v7.2: the wire mesh under a top bunk — a diamond lattice, transparent
     between the wires, so the mattress above shows through it */
  function makeMesh(THREE, cnv) {
    const s = 64, [c, ctx] = cnv(s);
    ctx.clearRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(210,214,220,1)'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, s / 2); ctx.lineTo(s / 2, 0); ctx.lineTo(s, s / 2); ctx.lineTo(s / 2, s); ctx.closePath();
    ctx.moveTo(0, 0); ctx.lineTo(0, s / 2); ctx.moveTo(s, 0); ctx.lineTo(s, s / 2);
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(16, 8);
    return tex;
  }
  function makeWeave(THREE, cnv) {
    const s = 128, [c, ctx] = cnv(s);
    ctx.fillStyle = '#2a3a30'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < s; i += 4) {
      ctx.fillStyle = (i / 4) % 2 ? '#3d5044' : '#1a2620';
      ctx.fillRect(i, 0, 2, s); ctx.fillRect(0, i, s, 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 4);
    return tex;
  }
  /* v7.9: what is outside the bunk's windows in Chad's photograph — an
     overcast Tekong sky, a tree line, and a far block behind it. Painted
     into the pane because the wall is one box and cutting an opening in it
     would move the blockers the whole chapter is walked against. */
  function makeWinView(THREE, cnv) {
    const w = 256;
    const [c, ctx] = cnv(w);
    c.width = w; c.height = w;
    const sky = ctx.createLinearGradient(0, 0, 0, w);
    sky.addColorStop(0, '#cfe0ea'); sky.addColorStop(0.55, '#e6eef2'); sky.addColorStop(1, '#dfe6e2');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, w);
    // a far block, low and pale
    ctx.fillStyle = 'rgba(196,198,188,0.75)';
    ctx.fillRect(24, 128, 104, 60);
    ctx.fillStyle = 'rgba(168,170,162,0.55)';
    for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) ctx.fillRect(32 + k * 16, 136 + r * 14, 9, 8);
    // the tree line
    const puff = (x, y, r, g0, g1) => {
      const gr = ctx.createRadialGradient(x, y, 1, x, y, r);
      gr.addColorStop(0, g0); gr.addColorStop(1, g1);
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    };
    for (let i = 0; i < 26; i++) {
      const x = (i * 47 % 280) - 12, y = 176 + ((i * 31) % 26), r = 26 + ((i * 17) % 22);
      puff(x, y, r, 'rgba(86,118,68,0.96)', 'rgba(70,100,58,0.10)');
    }
    for (let i = 0; i < 18; i++) {
      const x = (i * 71 % 290) - 14, y = 204 + ((i * 23) % 22), r = 30 + ((i * 13) % 18);
      puff(x, y, r, 'rgba(64,94,54,0.98)', 'rgba(52,80,46,0.12)');
    }
    ctx.fillStyle = '#4e6c46'; ctx.fillRect(0, 232, w, w - 232);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  /* v7.9 (Chad): "the clock, change it to an analog one, not digital." The
     dial is drawn at 256 square — a white face in a dark rim, twelve marks
     with the quarters heavier, the twelve numerals, black hour and minute
     hands and a thin red second hand. `set` keeps taking 'HH:MM', so every
     call site (build, lights-out, 03:00, the restore) is untouched; the
     string is parsed into hand angles instead of printed. */
  /* (v35.0) SINGAPORE'S FLAG, AS THE OFFICIAL DRAWING HAS IT, and nothing round it: two to three, red over white in equal halves, the crescent (a white disc and the red one that cuts it) and
     five upright stars in a regular ring by the pole. In the drawing's own units, 54 by 36, over the WHOLE of a square picture, which the cloth, two to three, draws out again: there is no margin,
     so no edge of another colour at any distance. (It had a black sixth above and below, and the crescent and stars were not the drawing's.) */
  function sgFlagPaint(x, S) {
    const RED = '#ee2536', disc = (cx, r, col) => { x.fillStyle = col; x.beginPath(); x.arc(cx, 9, r, 0, Math.PI * 2); x.fill(); };
    x.save(); x.scale(S / 54, S / 36); x.fillStyle = '#ffffff'; x.fillRect(0, 0, 54, 36); x.fillStyle = RED; x.fillRect(0, 0, 54, 18);
    disc(11.405, 6.625, '#ffffff'); disc(15.03, 7.25, RED); x.fillStyle = '#ffffff';
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5, sx = 15.03 + Math.sin(a) * 3.8, sy = 9 - Math.cos(a) * 3.8; x.beginPath();
      for (let j = 0; j < 10; j++) { const r = j % 2 ? 0.659 : 1.725, t = j * Math.PI / 5; x.lineTo(sx + Math.sin(t) * r, sy - Math.cos(t) * r); }
      x.closePath(); x.fill();
    }
    x.restore();
  }
  function makeClock(THREE, cnv) {
    const w = 256;
    const [c, ctx] = cnv(w);
    c.width = w; c.height = w;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const R = w / 2, cx = R, cy = R;
    const hand = (ang, len, wid, col, back) => {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.strokeStyle = col; ctx.lineWidth = wid; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, back || 0); ctx.lineTo(0, -len); ctx.stroke();
      ctx.restore();
    };
    const set = (text) => {
      const m = /^(\d{1,2}):(\d{2})$/.exec(String(text || '')) || [0, 0, 0];
      const hh = (+m[1] || 0) % 12, mm = +m[2] || 0;
      ctx.clearRect(0, 0, w, w);
      // the case, then the face
      ctx.fillStyle = '#20242a';
      ctx.beginPath(); ctx.arc(cx, cy, R - 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2efe6';
      ctx.beginPath(); ctx.arc(cx, cy, R - 14, 0, Math.PI * 2); ctx.fill();
      // the marks
      for (let i = 0; i < 60; i++) {
        const a = i / 60 * Math.PI * 2, big = i % 5 === 0;
        const r0 = R - 22, r1 = r0 - (big ? 16 : 7);
        ctx.strokeStyle = big ? '#1b1f24' : '#8b8f95';
        ctx.lineWidth = big ? 5 : 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0);
        ctx.lineTo(cx + Math.sin(a) * r1, cy - Math.cos(a) * r1);
        ctx.stroke();
      }
      // the numerals
      ctx.fillStyle = '#1b1f24'; ctx.font = 'bold 26px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let n = 1; n <= 12; n++) {
        const a = n / 12 * Math.PI * 2, r = R - 52;
        ctx.fillText(String(n), cx + Math.sin(a) * r, cy - Math.cos(a) * r + 1);
      }
      // the hands
      const aM = mm / 60 * Math.PI * 2;
      const aH = (hh + mm / 60) / 12 * Math.PI * 2;
      hand(aH, R - 92, 11, '#1b1f24', 16);
      hand(aM, R - 40, 8, '#1b1f24', 20);
      hand(Math.PI * 1.2, R - 34, 3, '#c0392b', 24);            // the second hand, parked
      ctx.fillStyle = '#1b1f24';
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c0392b';
      ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
      tex.needsUpdate = true;
    };
    return { tex, set };
  }

