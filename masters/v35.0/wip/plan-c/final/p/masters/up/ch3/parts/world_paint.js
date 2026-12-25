  /* ---------------------------------------------------------- textures ----
     Four the engine does not carry, because only this chapter is a tent.   */

  // The canvas: the red-and-white vertical stripe every tentage in Singapore
  // is made of, dirtied down so it does not read as a circus.
  function makeStripe(cnv) {
    const s = 256, [c, ctx] = cnv(s);
    /* Dingy on purpose. The first pass used a clean near-white and a bright
       red at three stripes across, and from inside it read as a circus: this
       canvas has been up since Monday in the rain. */
    ctx.fillStyle = '#b0a99b'; ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = '#8c2a25';
    for (let i = 0; i < 4; i++) ctx.fillRect(i * (s / 4) + s / 8, 0, s / 8, s);
    // grime, and the weave
    ctx.globalAlpha = 0.16;
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = Math.random() < 0.5 ? '#000' : '#5a5348';
      ctx.fillRect(Math.random() * s, Math.random() * s, 2 + Math.random() * 7, 1.5);
    }
    // and the streaks that run down a canvas panel between its ties
    ctx.globalAlpha = 0.13;
    ctx.fillStyle = '#2a2620';
    for (let i = 0; i < 40; i++) {
      ctx.fillRect(Math.random() * s, 0, 1 + Math.random() * 3, s);
    }
    ctx.globalAlpha = 0.20;
    ctx.fillStyle = '#22211d';
    for (let y = 0; y < s; y += 3) ctx.fillRect(0, y, s, 1);
    ctx.globalAlpha = 1;
    const t = finishTex(c);
    t.repeat.set(4, 7);
    return t;
  }

  // Her top. A small floral print is the whole characterisation of an auntie
  // at a temple event, and it costs one canvas.
  function makeFloral(cnv) {
    const s = 128, [c, ctx] = cnv(s);
    ctx.fillStyle = '#2f4a4f'; ctx.fillRect(0, 0, s, s);
    const petals = ['#c98a9b', '#e0c07a', '#8fae92', '#d6d0c0'];
    for (let i = 0; i < 34; i++) {
      const x = Math.random() * s, y = Math.random() * s, r = 3 + Math.random() * 4;
      ctx.fillStyle = petals[(Math.random() * petals.length) | 0];
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7,
                    r * 0.5, r * 0.34, a, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const t = finishTex(c);
    t.repeat.set(2, 2);
    return t;
  }

  // Joss paper: gold leaf squared onto rough yellow stock.
  function makeGoldPaper(cnv) {
    const s = 128, [c, ctx] = cnv(s);
    ctx.fillStyle = '#d8bd6e'; ctx.fillRect(0, 0, s, s);
    ctx.globalAlpha = 0.6;
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = Math.random() < 0.5 ? '#c4a556' : '#e8d792';
      ctx.fillRect(Math.random() * s, Math.random() * s, 2, 2);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#b8912f';
    ctx.fillRect(s * 0.30, s * 0.30, s * 0.40, s * 0.40);
    ctx.fillStyle = '#e8d792';
    ctx.fillRect(s * 0.34, s * 0.34, s * 0.32, s * 0.32);
    return finishTex(c);
  }

  // the interact mark, the same exclamation the other two chapters float
  /* v14.7: the altar's mark is drawn as the engine's own hotspot mark (the
     jade diamond with a "!" — shell.html's .hmark), which is what the
     player has just followed to the amulet; the thin bare "!" before it
     read as a speck from the aisle. */
  function makeMark(cnv) {
    const s = 256, [c, ctx] = cnv(s);
    ctx.clearRect(0, 0, s, s);
    const h = s * 0.34;                                   // half the diamond's diagonal
    const diamond = () => {
      ctx.beginPath();
      ctx.moveTo(s / 2, s / 2 - h); ctx.lineTo(s / 2 + h, s / 2);
      ctx.lineTo(s / 2, s / 2 + h); ctx.lineTo(s / 2 - h, s / 2);
      ctx.closePath();
    };
    ctx.shadowColor = 'rgba(99,214,200,0.95)';
    ctx.shadowBlur = 22;
    diamond();
    ctx.fillStyle = 'rgba(8,22,24,0.72)';
    ctx.fill();
    ctx.lineWidth = s * 0.035;
    ctx.strokeStyle = '#8FE6DB';
    ctx.stroke();
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#e8fffa';
    ctx.beginPath();
    ctx.moveTo(s * 0.5 - s * 0.045, s * 0.33);
    ctx.lineTo(s * 0.5 + s * 0.045, s * 0.33);
    ctx.lineTo(s * 0.5 + s * 0.027, s * 0.57);
    ctx.lineTo(s * 0.5 - s * 0.027, s * 0.57);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.arc(s * 0.5, s * 0.645, s * 0.036, 0, Math.PI * 2);
    ctx.fill();
    return finishTex(c);
  }

  /* All four hand their canvas here rather than reaching for THREE
     themselves: build() has it from ctx, this scope does not. The reference
     is set on the first build and the makers are only ever called from
     inside one.                                                            */
  let _THREE = null;
  function finishTex(canvas) {
    const t = new _THREE.CanvasTexture(canvas);
    t.colorSpace = _THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = _THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }

