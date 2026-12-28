#!/bin/sh
# get.sh <n> <out> : what my address r<n> brought home
U=$(sed -n "$1p" /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a/links.txt); for i in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20; do curl -sSf "$U" -o "$2" 2>/dev/null && { ls -la "$2" | awk '{print $5}'; exit 0; }; sleep 3; done; echo "nothing at $1"; exit 1
