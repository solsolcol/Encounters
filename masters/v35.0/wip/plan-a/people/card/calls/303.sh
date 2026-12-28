cd /root/pla; . env.sh; python3 - <<'E'
import base64,lzma
b="""/Td6WFoAAATm1rRGAgAhARwAAAAQz1jM4AhAA3RdADSbSme4Ujxz7TSDKsGvFvrdaNLc0R7hDaoCgaGLnBgs54KIYYCqmqcRQbaA1l0agkPOG6N2Dkt4Gnq60DuG4w538xH07C8wtSak5EJXXsSgNTyMpz2U5AupZCZ+IstUQIy85kSYSU65h8E/9bIg7xtcFWQaOS/T+yis5+XxhgeBT1pJdOaUpIHNIyTe33xiMlPU3w+CQsf46zcDk3MqG/+NRQ/ZrdFGYY87L0CZnRhy5ZuHV4Y6lCIIxf+EWvws3Mpww6Ppv1UA4BbwuVxmVSUI8FrHXrc2NSzFNMYh9E5UaQ3wa8rQ0N9tgqSwzFu4UGQByPdochi+o2COF7iKRm9RiOhrkjwUvB7mF4/T/+QqdDDQF3dH+hnlK527xrxG7weJDZw7NK6fxZ8bGsH7QZtIDDEm0dA/8XO2tZdkYDkdyGBulrWuBSxA3ARBTzkn0MNCNIkvST9OafU1g+2MiwTQPa0gQzffgTZ4OpujErNK9DBWS7y5tDU7+9Z/5oYY9R8a53HeQMU3ltFv3p1P3pWmqqOc/eojLMmBWDW/mEAS2KPoHHmTZG9KCwiqZLo5SSy5BxX/6+C3VP2j1frhukbxGflhU0EdS22EUWHWt5hUhbfgDqgyXn6Cs6cersAf6tkrJirhxc63pWZ7xpwqGdLOmt1oqUH0aretI0TWGaZ3rNzUyuioisYNR2D//mTHs+9c7SucPz/H2EuMDhCjct2lJREWeVgW/AgXVCjeeM9EIO2pz6gCdFseB+mzgoSwA2pULlZAp/84jZvsqLdsXl+M6SFQjfg2I+/oJ1W36UaUbC5n+owJi6jess+pgSFMyFUFstJdcLwt6e6pys6DHqTb4pSU6SAILlMPEMBqgldMXKEdOA4w+jX7Ld4R97BCNDY/YgL+uHsr6UBQ0qebvWGup9UxqVmWdCMEwYL/LOzF4maxn/tyK9ad3WIKpJL7ZEFUzZYnyitv5oDaV2+zBTGqrzEY31KvKlWW4A9jrityWdACAia1wpEM39Zk9V+jOzUNA19wlm/QzS1rrH3GzbWMpFFynGFlgmQ1BWajZA3zrMEyFj1mi1Zc7BiKPS8dIlv0o+p4Ye4NvC2vhAah9FawUf36pEua45ZEeFxrr3Ygoay184mblFLz9JtX2Le19aWOMEcfLwFfZGHhy/KCQ36U66qoAHuE75RaYtLWAAGQB8EQAACdNMS+scRn+wIAAAAABFla"""
open('/root/pla/ed33.py','wb').write(lzma.decompress(base64.b64decode(b)))
E
python3 ed33.py tree/src/people && node --check tree/src/people/arms.mjs && ./mk.sh | tail -n 1; cp tree/src/people/*.mjs /workspace/pla-people/; cd run; DECL=e2c5.a.json ONLY=endA ../bg.sh la2 "timeout 300 node lab.mjs e2c5 ../out/na2.json"; for i in $(seq 1 20); do grep -q DONE-BG ../out/la2.log 2>/dev/null && break; sleep 2; done; tail -n 2 ../out/la2.log | cut -c1-100 ; python3 armt.py ../out/na2.json encik endA 37.5 38.4 3; python3 armt.py ../out/na2.json encik endA 44.0 47.5 6 | tail -n +3; cat > handj.py <<'E'
# handj.py <lab.json> <who>: the hands' second difference as it is and as laid, a film
import json,sys,math
J=json.load(open(sys.argv[1])); n=sys.argv[2]
for F in J['films']:
    R=[q for q in J['films'][F]['R'] if n in (q['raw'] or {}) and n in (q['laid'] or {}) and q['raw'][n].get('hands')]; o=[]
    for st in ('raw','laid'):
        w=[(0,0),(0,0)]; c=[0,0]
        for i in range(2,len(R)):
            if R[i]['lib'].get('seg')!=R[i-2]['lib'].get('seg') or R[i]['t']-R[i-2]['t']>0.08: continue
            for h in (0,1):
                a=[R[i-k][st][n]['hands'][h] for k in (0,1,2)]; z=1000*math.sqrt(sum((a[0][j]-2*a[1][j]+a[2][j])**2 for j in range(3))); c[h]+=z>46
                if z>w[h][0]: w[h]=(z,R[i]['t'])
        o.append('%s L %d (%.0f at %.1f) R %d (%.0f at %.1f)'%(st,c[0],*w[0],c[1],*w[1]))
    print(F,' | '.join(o))
E
python3 handj.py ../out/na2.json encik; tail -n 1 ../out/tpe.log | cut -c1-30