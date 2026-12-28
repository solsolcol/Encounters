return JSON.stringify(await (async () => { let n = []; await PLAY('endA', (t, W) => { if (!n.length) n = Object.keys(W); }, 0, 0.2); return n; })());
