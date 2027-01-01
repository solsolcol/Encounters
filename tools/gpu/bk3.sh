cd / && tar xf /root/stage.tar && mkdir -p /home/user/gm/bake /home/user/gm/out && cd /home/user/Encounters
PY=/root/bpyenv/bin/python; export N=${N:-384} NS=1
for j in "biz biza 0" "biz bizb 1" "office office 0"; do set -- $j; t=$(date +%s); if [ "$3" = 1 ]; then export BIG=1; else unset BIG; fi; $PY masters/up/e3c1/$1/$1.py bake > /root/bk-$2.log 2>&1; echo "$2 $(( $(date +%s) - t )) s: $(grep -c BAKE /root/bk-$2.log) parts, $(grep '^on ' /root/bk-$2.log | head -1) $(grep -i 'error' /root/bk-$2.log | tail -1 | cut -c1-200)"; done
ls -la /home/user/gm/bake | awk '{print $5,$9}'; echo BK3_DONE
