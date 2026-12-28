/* times2.js : e4c2: its films' own times */
const o = {}; for (const [n, T] of Object.entries({ OPEN, CALL, VISIT_T, EXAM, CLEARF })) o[n] = Object.fromEntries(Object.entries(T).filter(e => typeof e[1] === 'number').map(([k, v]) => [k, +v.toFixed(2)])); o.EX_TAKE = typeof EX_TAKE === 'number' ? EX_TAKE : 0; o.EX_BACK = typeof EX_BACK === 'number' ? EX_BACK : 0; return JSON.stringify(o);
