# slots.py <record file> : the first address carries the others, sealed; plain links kept in links.txt (line n = address n)
import json,sys,subprocess,secrets,string,tempfile
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city-e5c4/'
s=open(sys.argv[1]).read(); d=json.loads(s[s.index('{'):s.rindex('}')+1]); U=d['uploads']; key=''.join(secrets.choice(string.ascii_letters+string.digits) for _ in range(24))
body=''.join(f'{i} {u["upload_url"]}\n' for i,u in enumerate(U[1:],2))
with tempfile.TemporaryDirectory() as t:
    subprocess.run(['openssl','enc','-aes-256-cbc','-pbkdf2','-salt','-pass','pass:'+key,'-out',t+'/s'],input=body.encode(),check=True)
    c=subprocess.run(['curl','-sS','-X','PUT','-H','Content-Type: application/octet-stream','-H','If-None-Match: *','-w','%{http_code}','--data-binary','@'+t+'/s',U[0]['upload_url']],capture_output=True,text=True).stdout
open(W+'links.txt','a').write(''.join(f'{u["url"]}\n' for u in U)); print('sent',c,len(U)); print(f"mkdir -p /root/city/e54/w; cd /root/city/e54/w; curl -sSf -o s {U[0]['url']}; openssl enc -d -aes-256-cbc -pbkdf2 -pass pass:{key} -in s > addr.txt; rm s; wc -l addr.txt")
