# xend.py <lab> <A|B|C|D> <ledger letters or -> <name=expr;...>: an ending's own pictures at moments of its clock, played by the ending's film alone (the exchange's live state as a clean run leaves it)
import sys; k,L,ms=sys.argv[2],sys.argv[3],sys.argv[4]; import subprocess
led='new Set([%s])'%','.join("'%s'"%c for c in ('' if L=='-' else L))
expr="(()=>{ const L=%s, T=endClock('%s',L); const X=FILMSAPI.end('%s',T,L); return { T, X }; })()"%(led,k,k)
subprocess.run(['python3','xfilm.py',sys.argv[1],k,expr,ms])
