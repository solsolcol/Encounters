for n in go6.sh wt.sh pm.sh pe.sh try.sh; do pgrep -f "bash .*$n" | xargs -r kill 2>/dev/null; done; pgrep -f "waitprof.mjs|pagemem.mjs|peekerr.mjs" | xargs -r kill 2>/dev/null; echo stopped
