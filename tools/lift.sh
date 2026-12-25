#!/bin/sh
# lift.sh <chapter> <piece> [<piece> ...]: the lift desk (tools/lift.py says it all): the pieces of an older chapter laid in their order on the tip in a copy of its own, everything asked at once, one page: green, or what stopped it and which piece brought it. Nothing is merged
exec python3 -I "$(dirname "$0")/lift.py" "$@"
