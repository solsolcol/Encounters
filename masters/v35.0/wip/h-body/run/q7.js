(() => { const P = cast.cheryl, out = []; if (!P) return 'none'; return Object.keys(P).filter(k => /trunk|self|cur/.test(k)).join(' '); })()
