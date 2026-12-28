const r = (o) => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => typeof v === 'number').map(([k, v]) => [k, +v.toFixed(2)]));
return Object.entries({ OP: OP54, A: END54.A, B: END54.B, C: END54.C, D: END54.D, TN: TN54 }).map(([n, o]) => n + ' ' + Object.entries(r(o)).map(([a, b]) => a + ' ' + b).join(' · ')).join('\n');
