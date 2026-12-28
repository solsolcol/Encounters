  const SECS = { z2arrive: 2.27, z2join: 3.63, lw2what: 2.19, yai2dance: 1.33, z2kneel: 4.60, z2slip1: 1.88, z2slip2: 1.80, z2peak: 2.19,
                 lw2look: 2.72, lw2pull: 2.59 };

  const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const smooth = k => k * k * (3 - 2 * k);

