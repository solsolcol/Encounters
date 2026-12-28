const [X, T] = FILM('open'); return Object.keys(T).filter(k => Number.isFinite(T[k])).map(k => k + ' ' + T[k].toFixed(2)).join(', ');
