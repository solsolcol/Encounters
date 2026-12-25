# mend25.py <folder>/ : the counter of lists stands in a place of its own, so a three patched by the build before is patched on, not twice
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/patchthree.mjs',[
(r"\n\n/* encounters v34.0: one number for every list begun, whichever scene\'s it is */\nlet _encTurn = 0;",""),
("  { what: 'who stands in front is drawn first: the list begun',\n",
 "  { what: 'one number for every list begun',\n    orig: 'function WebGLRenderList() {\\n',\n    ours: '/* encounters v34.0 (tools/patchthree.mjs): one number for every list begun, whichever scene\\'s it is */\\nlet _encTurn = 0;\\n\\nfunction WebGLRenderList() {\\n' },\n  { what: 'who stands in front is drawn first: the list begun',\n"),
])
