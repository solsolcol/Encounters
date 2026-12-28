import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/filmcheck.mjs',[
 ("} catch (x) { console.log('the lean browser did not answer","} catch (x) { if (PLAIN) { console.error('no page in plain Node: ' + String(x.message).slice(0, 200)); process.exit(2); } console.log('the lean browser did not answer"),
])
