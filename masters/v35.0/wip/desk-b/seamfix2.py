# the finale's own assembler writes the table's part too, with the chapter (the cut of 00:14 gave it back and nobody wrote it)
import sys
p=sys.argv[1]+'masters/v33.0/assemble.py'; s=open(p,encoding='utf-8').read()
a="""    open(tmp, 'w', encoding='utf-8').write(text)
    os.replace(tmp, out)
    print('wrote %s: %s' % (os.path.relpath(out, ROOT), say))"""
assert s.count(a)==1,s.count(a)
s=s.replace(a,"""    open(tmp, 'w', encoding='utf-8').write(text)
    if table is not None: t = os.path.join(PARTS_DIR, 'a_twins.js'); open(t + '.tmp', 'w', encoding='utf-8').write(table); os.replace(t + '.tmp', t)
    os.replace(tmp, out)
    print('wrote %s: %s' % (os.path.relpath(out, ROOT), say))"""); open(p,'w',encoding='utf-8').write(s); print('the part is written with the chapter')
