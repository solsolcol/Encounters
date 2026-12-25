import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a)); s=s.replace(a,b)
rep("await p.waitForFunction(() => !!window.__enc, null, { timeout: 240000 }); }","for (let i = 0; i < 2400 && !(await p.evaluate(() => !!window.__enc).catch(() => false)); i++) await p.waitForTimeout(100); }      // (asked again and again from here: a wait of the browser's own hangs on the page's frames, and those are this file's)")
open(p,'w',encoding='utf-8').write(s); print('ok')
