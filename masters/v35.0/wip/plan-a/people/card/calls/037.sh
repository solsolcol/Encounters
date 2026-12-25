mkdir -p /workspace/pla-people && cp /root/pla/tree/src/people/*.mjs /workspace/pla-people/ && date -u; cd /root/pla/run && . ../env.sh; cat > ../bg.sh <<'E'
#!/bin/bash
# bg.sh <name> <command...>: in the background, its words in out/<name>.log, DONE at its end
n=$1; shift; (setsid nohup bash -c "$* > /root/pla/out/$n.log 2>&1; echo DONE-BG >> /root/pla/out/$n.log" > /dev/null 2>&1 &)
E
chmod +x ../bg.sh; CHAP=/root/pla/out/e5c4.nop.js DECL=nine.json ONLY=endA ../bg.sh la "timeout 200 node lab.mjs e5c4 ../out/n.json"; for i in $(seq 1 22); do grep -q DONE-BG ../out/la.log 2>/dev/null && break; sleep 2; done; tail -n 2 ../out/la.log | cut -c1-120; ls -la --time-style=+%H:%M:%S ../out/n.json | awk '{print $5,$6}'