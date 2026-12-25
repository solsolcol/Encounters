import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("content: '#barTop, #barBot, #cineFade { transition: none !important; animation: none !important }'","content: '*, *::before, *::after { transition: none !important; animation: none !important }'")
rep("and the two bars stand where they stand at once, not eased by the page.","and nothing of the page is eased by the page's own clock: the bars stand where they stand, a window is open when it opens, and a lens that aims past its edge aims the same.")
open(p,'w',encoding='utf-8').write(s); print('ok')
