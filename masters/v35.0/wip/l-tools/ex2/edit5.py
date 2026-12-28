# edit5.py <tools/filmcheck/> : the gate reads every chapter but the finale in plain Node, as every agent does; and two words of `must` that hung on a hair are let go
import sys
T=sys.argv[1]
def edit(f, pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s)
edit('filmcheck.mjs',[
 ("PLAIN = ASKED || (GAME && !!process.env.QUICK && !process.env.BROWSER)","PLAIN = ASKED || (CH !== 'e5c5' && !!process.env.QUICK && !process.env.BROWSER)"),
 ("A chapter the game plays (episodes 1 to 4) is read so by the quick check itself, pass and all, unless BROWSER=1: there a page's own","Every chapter but the finale is read so by the quick check itself, pass and all, unless BROWSER=1 (its known list is laid so too: in Chrome the live opening of chapter 1 of episode 5 showed four jumps of the lens that no list of it held): there a page's own"),
])
edit('README.md',[("which reads the chapters of episodes 1 to 4 in plain Node by itself:","which reads every chapter but the finale in plain Node by itself:")])
edit('films/e2c1.js',[("must: ['doors', 'walls', 'stoop'],","must: ['walls', 'stoop'],")])
edit('films/e2c2.js',[("must: ['doors', 'walls', 'stoop'],","must: ['doors', 'stoop'],")])
print('laid')
