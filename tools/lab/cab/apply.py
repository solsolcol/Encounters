import sys,json,re,subprocess
S=__import__('os').environ['LABHOME'].rstrip('/')+'/'
src=open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/apply.js').read().replace('__C__',sys.argv[1])
r=subprocess.run(['python3',S+'q.py','n',src],capture_output=True,text=True,cwd=S).stdout
m=re.search(r'"(.*)"\s*$',r,flags=re.S)
try:
    d=json.loads(json.loads('"'+m.group(1)+'"'))
    if isinstance(d,str): d=json.loads(d)
    open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/applied.json','w').write(json.dumps(d,indent=1)); print(json.dumps(d))
except Exception as e: print('ERR',e,r[:1500])
