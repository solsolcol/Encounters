return LAMPS.map(l => [l.s, +l.x.toFixed(2), +l.z.toFixed(2), l.st, +l.k.toFixed(2)]).map(String).join(' | ');
