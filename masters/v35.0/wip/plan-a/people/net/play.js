await PLAY('FILMNAME', (t, W) => { take('FILMNAME', t, Object.fromEntries(WHO.map(n => [n, W[n]]))); }, 0, 999); return JSON.stringify(out);
