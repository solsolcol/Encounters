# short.py <set folder> : the finale's one line of declarations is changed by its own few words, so the set lies whether the title work is in the tree or not
import sys
p=sys.argv[1]+'/edits.py'; s=open(p,encoding='utf-8').read(); i=s.index("edit('masters/v33.0/parts/a_head.js', ["); j=s.index('])\n',i)+3
s=s[:i]+"edit('masters/v33.0/parts/a_head.js', [\n  ('    render: { freePictures: true, grade: GRADES.ROOM, far: 1700', '    render: { freePictures: true, frontFirst: true, grade: GRADES.ROOM, far: 1700'),\n])\n"+s[j:]
open(p,'w',encoding='utf-8').write(s); print('shortened')
