#!/bin/sh
# fetch.sh <out> <url> <log line>: one take from the connector's content link into raw/ or audition/ (the link is used
# once here and never written to a file), its line appended to spend.log
set -e
curl -sS --fail -o "$1" "$2"
echo "$(date -u +%FT%TZ) $3" >> "$(dirname "$0")/spend.log"
ls -la "$1" | awk '{print $5, $9}'
