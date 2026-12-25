const R = []; const f = (o) => Object.entries(o).filter(([k, v]) => typeof v === 'number').sort((a, b) => a[1] - b[1]).map(([k, v]) => k + ' ' + v.toFixed(2)).join(', ');
for (const k of ['A', 'B', 'C', 'D']) { FM_('end' + k); R.push(k + ': ' + f(EN2[k])); try { const B = typeof BAR2 === 'function' ? BAR2(EN2[k]) : BAR2[k] || BAR2; R.push('   BAR ' + f(B)); } catch (e) { R.push('   BAR? ' + e.message); } }
const [X, T] = FM_('open'); R.push('open: ' + f(T)); const [Y, TH] = FM_('home'); R.push('home: ' + f(TH));
R.push('OPEN1 ' + JSON.stringify(OPEN1).slice(0, 1500)); R.push('F2PATH ' + JSON.stringify(F2PATH)); R.push('F2P ' + JSON.stringify(F2P).slice(0, 1500)); R.push('EYE ' + EYE + ' GY ' + GY + ' F2HX ' + F2HX);
return R.join('\n');
