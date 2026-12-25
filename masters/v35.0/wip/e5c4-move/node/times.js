(() => { const OUT = []; for (const k of ['A', 'B', 'C', 'D']) { const T = END54[k], L = Object.entries(T).filter(e => typeof e[1] === 'number').sort((a, b) => a[1] - b[1]); OUT.push(k + ': ' + L.map(e => e[0] + ' ' + e[1].toFixed(1)).join(' · ')); }
  try { OUT.push('OP: ' + Object.entries(OP54).filter(e => typeof e[1] === 'number').sort((a, b) => a[1] - b[1]).map(e => e[0] + ' ' + e[1].toFixed(1)).join(' · ')); } catch (e) { OUT.push('no OP54 ' + e.message); }
  return OUT.join('\n'); })()
