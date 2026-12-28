const r = (o) => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => typeof v === 'number').map(([k, v]) => [k, +v.toFixed(2)]));
return Object.entries({ OP: OP53, A: END53.A, B: END53.B, C: END53.C, D: END53.D }).map(([n, o]) => n + ' ' + Object.entries(r(o)).map(([a, b]) => a + ' ' + b).join(' · ')).join('\n');
