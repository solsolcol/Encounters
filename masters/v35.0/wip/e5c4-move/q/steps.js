FILM('endD'); const J = globalThis.__RJ, N = ['jason','benny','desmond','ravi','mala','meiling','rose','lily'], out = [];
for (let t = 20.8; t < 25.3; t += 0.35) out.push(t.toFixed(2) + '  ' + N.map(n => { const a = journeyAt(J[n], t); return n.slice(0,3) + ' ' + (((a[3] % 1) + 1) % 1).toFixed(2) + (a[4] > 0.9 ? '' : '-'); }).join('  '));
return out.join('\n');