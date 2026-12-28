cd /root/pla; . env.sh; python3 - <<'E'
import base64,lzma
b="""/Td6WFoAAATm1rRGAgAhARwAAAAQz1jM4AcwA3xdADSbSme4Ujxz7TSDKsGvFvrdaNLc0R7hDaoCgaGLnBgs54KIYYCqmqcRQbaA1l0agkPOG6N2Dkt4Gnq60DuG4w538xH07C8wtSak5EJXXsSgNTyMpz2U5AupZCZ+IstUQIy85kSYSU65h8E/9bIg7xtcFWQaOS/T+yis5+XxhgeBT1pJdOaUpIHNIyTe33xiMlPU3w+CQsf46zcDk3MqG/+NRQ/ZrdFGYY87L0CZnRhy5ZuHV4Y6lCIIxf+EWvws3Mpww6Ppv1UA4BbyGq1qBICzmjo2KQiYcqUGVoHs43TUXZlQSgklFCt+Qa99UH6WQ49mbdioA7YuHzRCHs7i8Sx0tObQvh27PCNo1ZauO4FxrOuMvDCMahzxAc3G3XnM3xAgZhZqgUgjm41Mlnj32ebj/+R6aCENidzPp73kXVGcBHktkO83WcnlWs58MKcY4g1+YFy1lfbmB4L1Rz3wcpbkj3DcvOridVrQNIIkdcAOf0JB/S90DlIXII8dagzzFsDtd+O+HNsqpCjWL/uRGBLsYQllcW+gdxYmiIvelEvRiQB+9EJA2Osu/vth6ODQ628XaSBesly8XcmE1Sp6XF1wdRXHjl1QQxjhAI6EP8koZgdOoD9xveCeOqJ/nxlurNNl/E0DdgCJeWIaCQK6j8zwLjp14CVb5lYs1fxTwoQH+iZAXwjsYygb/1meJiFFHkr7z3OApuQOOGCos5SvtxjZW1rsREjXmJDTx3UFbYYunHmnrAVk45SAv7nxOD9Glot79l69FskNhEOOYeqb72bqxzB5rMPYaoOYMVCmFceTDepEm2OcOBaEy+gVTgsirDv2f03PklkkRSVrwN0UOSPuuO1gF3z2V1Gt2KfVkWU5Ut8ysKvJdL71j2U6rn7usEPybOR+td6AZC3s9IcZHDwNmLaJuSux4Agbner+S1FWPQpc+qLhqxpb7oXPts9fTvzZ/pkPWIO9X36j5wykWMbNqIIu1IhZXFY4mTw4IvoHRfGRYmySTjfUZ7xmEp9FBVMHvGeumVlZG7P0Su4+FbhT4S6UYkBCUWn3R0sx/b3MK5w5OIZNkIXTTAiK6NSVQiyPVH8JKCFakcqS4kkUHJSppsl/MEhMM2nC8obC721B0NEok10sSTyy3zkdAHRiIB1ln/7L6is40GsWG7hPQzxw11HcUfR308hUw6oAndx7Z5lmd28AAZgHsQ4AABaYEC+xxGf7AgAAAAAEWVo="""
open('/root/pla/ed32.py','wb').write(lzma.decompress(base64.b64decode(b)))
E
python3 ed32.py tree/src/people && node --check tree/src/people/arms.mjs && ./mk.sh | tail -n 1; cp tree/src/people/*.mjs /workspace/pla-people/; cd run; DECL=e2c5.a.json ONLY=endA ../bg.sh la2 "timeout 300 node lab.mjs e2c5 ../out/na2.json"; for i in $(seq 1 20); do grep -q DONE-BG ../out/la2.log 2>/dev/null && break; sleep 2; done; tail -n 2 ../out/la2.log | cut -c1-100 ; cat > armt.py <<'E'
import json,sys
J=json.load(open(sys.argv[1])); n,F=sys.argv[2],sys.argv[3]; a,b,s=float(sys.argv[4]),float(sys.argv[5]),int(sys.argv[6]); D=57.2958
A=[q['lib']['who'][n]['arms'] for q in J['films'][F]['R'] if q['lib']['who'].get(n) and q['lib']['who'][n].get('arms')][-1]
for r in A: print('ribs %.3f thigh %.3f shoulder %.3f elbow r %.3f hand r %.3f outT %.0f'%tuple(r[13:18]+[r[6]*D]))
for q in J['films'][F]['R']:
    if not a<=q['t']<=b or round(q['t']*30)%s: continue
    w=q['lib']['who'].get(n)
    if not w or not w.get('arms') or not w['arms'][0]: continue
    print('%.2f %-10s'%(q['t'],w['cur'][:10]),' | '.join('out %3.0f>%3.0f fwd %3.0f bend %3.0f palm %3.0f k %.2f t1 %4.0f t2 %4.0f hand %.3f'%(r[0]*D,r[9]*D,r[1]*D,r[2]*D,r[4]*D,r[5],r[11]*D,r[12]*D,r[10]) for r in w['arms']))
E
python3 armt.py ../out/na2.json encik endA 37.4 38.8 3; python3 armt.py ../out/na2.json encik endA 43.9 47.5 6; tail -n 1 ../out/tpe.log | cut -c1-30