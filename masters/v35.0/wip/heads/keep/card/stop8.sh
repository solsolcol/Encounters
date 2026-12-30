for s in go7.sh after7.sh; do for p in $(ps -eo pid,args | awk -v s=$s '$2=="bash" && $3==s {print $1}'); do kill $p; done; done; echo ok
