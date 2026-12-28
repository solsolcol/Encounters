const R = []; const f = (o) => !o ? "none" : Object.entries(o).map(([k, v]) => typeof v === 'number' ? k + ' ' + v.toFixed(2) : v && typeof v === 'object' && !Array.isArray(v) ? '\n     ' + k + ': { ' + f(v) + ' }' : k + ' ' + String(JSON.stringify(v)).slice(0, 60)).join(', ');
for (const k of ['A', 'B', 'C', 'D']) R.push(k + ': ' + f(EN2[k])); R.push('HM51: ' + f(HM51)); R.push('KS51 ' + f(KS51)); R.push('CD51 ' + f(CD51));
R.push('F2PATH ' + JSON.stringify(F2PATH), 'F2SIT ' + JSON.stringify(F2SIT), 'F2EYE ' + JSON.stringify(F2EYE), 'F2P ' + JSON.stringify(F2P).slice(0, 900), 'LIV ' + JSON.stringify(LIV), 'HIS ' + JSON.stringify(HIS).slice(0, 900));
return R.join('\n');
