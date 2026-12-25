#!/bin/bash
# bg.sh <name> <command...>: in the background, its words in out/<name>.log, DONE at its end
. /root/pla/env.sh; n=$1; shift; (setsid nohup bash -c "$* > /root/pla/out/$n.log 2>&1; echo DONE-BG >> /root/pla/out/$n.log" > /dev/null 2>&1 &)
