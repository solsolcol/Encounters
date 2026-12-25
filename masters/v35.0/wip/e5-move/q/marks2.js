const R = []; const f = (o) => Object.entries(o).filter(([k, v]) => typeof v === 'number').sort((a, b) => a[1] - b[1]).map(([k, v]) => k + ' ' + v.toFixed(2)).join(', ');
for (const k of ['A', 'B', 'C', 'D']) { FM_('end' + k); R.push(k + ' BAR ' + f(EN2[k].bar)); }
return R.join('\n');
