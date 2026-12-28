  const SECS = { n5hi: 3.16, e5hi: 1.80, n5ord: 3.40, e5ord: 3.32, e5turn: 4.83,
                 c5arms: 5.04, c5store: 2.25, c5form: 3.24 };

  const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

