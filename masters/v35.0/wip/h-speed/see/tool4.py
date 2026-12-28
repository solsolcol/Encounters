import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:120],s.count(a)); s=s.replace(a,b)
rep("      if (n && worst <= 2 && !/a picture in it/.test(bad)) return","      if (!n) return { bad: null, side: 1, idle, on: a.things, off: b.things };      // (only a mirror's own picture differs, and not where anyone sees it)\n      if (worst <= 2) return")
rep("      if (n && big === 0 && few <= 40 && !/a picture in it/.test(bad)) return","      if (big === 0 && few <= 40) return")
rep("      if (n) bad += few + ' places,","      bad += few + ' places,")
rep("if (r.faint) faints++;","if (r.faint) faints++; if (r.side) sides++;")
rep("faints = 0,","faints = 0, sides = 0,")
rep("a difference of two of 255 or less in ' + faints : ''}`","a difference of two of 255 or less in ' + faints : ''}${sides ? '; a mirror\\'s own picture differed in ' + sides + ', nothing of it seen' : ''}`")
open(p,'w',encoding='utf-8').write(s)
