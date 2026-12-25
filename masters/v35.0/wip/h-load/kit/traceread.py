# traceread.py <trace.json> : the page's main thread between Start and the film, each kind of work's OWN time
import json,sys,collections
T=json.load(open(sys.argv[1]))['traceEvents']; st=fi=None; pid=tid=None
for e in T:
    if e.get('name')=='hl-start': st=e['ts']; pid=e['pid']; tid=e['tid']
    if e.get('name')=='hl-film': fi=e['ts']
E=[e for e in T if e.get('pid')==pid and e.get('tid')==tid and e.get('ph')=='X' and e['ts']<fi and e['ts']+e.get('dur',0)>st]; E.sort(key=lambda e:(e['ts'],-e.get('dur',0)))
print('window', (fi-st)/1e6,'s; events',len(E)); own=collections.Counter(); inc=collections.Counter(); n=collections.Counter(); stack=[]
def nm(e):
    a=e.get('args',{}); k=e['name']
    if k in('ThreadControllerImpl::RunTask','ThreadPool_RunTask'): s=(a.get('task') or {}).get('posted_from') if isinstance(a.get('task'),dict) else None; k='task '+str((a.get('src_file') or (s or {}).get('file_name') or ''))[-60:]+' '+str(a.get('src_func') or (s or {}).get('function_name') or '')
    if k=='FunctionCall': d=a.get('data') or {}; k='js '+str(d.get('functionName'))
    return k
for e in E:
    t0=max(e['ts'],st); t1=min(e['ts']+e.get('dur',0),fi); d=max(0,t1-t0)
    while stack and stack[-1][1]<=e['ts']: stack.pop()
    if stack: own[stack[-1][0]]-=d
    k=nm(e); own[k]+=d; n[k]+=1
    if not any(s[0]==k for s in stack): inc[k]+=d
    stack.append((k,e['ts']+e.get('dur',0)))
print('own time, ms'); 
for k,v in own.most_common(60): print('  %8.0f own  %8.0f with  x%d  %s'%(v/1000,inc[k]/1000,n[k],k))
