# mend72.py <folder>/ : the two new measures in the manual's table
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('docs/WORKFLOW.md',[
("| what a frame costs, before and after a change | ",
 "| what a change costs a frame, a WHOLE chapter: every film, ending and phase of play | `COST=1 SLOW=4 BASE=<the build before> ENC_DIST=<the build> node tools/gpu/hsame.mjs <chapter>` (two pages play the same seconds by turns, so a busy minute weighs on both; it names every piece dearer by more than 2 ms and its dearest seconds: tools/gpu/cost.mjs). The rule for a lift: not more than 2 ms dearer at a mid phone's speed | 5 to 15 min, two places |\n| what a whole night costs a phone, and what it still holds at its end | `END=A PHONE=1 G=1 METER=10 SLOW=4 OPEN=whole NOSHOT=1 ENC_DIST=... OUT=... node tools/probes/e5c5whole.mjs`, then `python3 tools/gpu/q/held.py <OUT> [<another ending's OUT> ...]`: a line every ten seconds (milliseconds, megabytes, programs, the page's memory), what grows, and every picture held that no ending draws | as long as the night, 12 min |\n| what a frame costs, before and after a change | "),
])
