import sys
p=sys.argv[1]+'net.mjs'; s=open(p,encoding='utf-8').read()
i=s.index("export const strays = "); j=s.index("\n",i)
s=s[:i]+"""export const strays = (a, halves) => { const W = new Set(); for (const h of halves) { const B = new Map(); for (const d of compare({ ...a, loose: [] }, h, true)) { if (/^(lens|length|line)$/.test(d.kind) && (d.kind !== 'lens' || d.to - d.from > 1)) W.add(d.seg); if (d.kind === 'body' && d.size > 25 && d.to - d.from > 2) { B.set(d.seg, (B.get(d.seg) || 0) + 1); if (B.get(d.seg) > 2) W.add(d.seg); } } } return [...W].filter(s => !/^(opening|play begins)$/.test(s)); };      // (the lens, a film's length, a line, or three people and more; one who strolls by in the street behind is held loosely instead)"""+s[j:]
open(p,'w',encoding='utf-8').write(s); print('ok')
