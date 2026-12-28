const r = await PLAY('collector', (t, W, G) => t.toFixed(2) + ' ' + YAW() + ' ' + Object.keys(W).filter(n => W[n].ready && G.shows(W[n])).join(','), 1, 1.2); return r.join('\n');
