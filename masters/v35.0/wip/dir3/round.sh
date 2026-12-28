#!/bin/bash
# round.sh · my parts laid, assembled, checked, and the build asked of the second machine: prints the ask's name
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; $D/lay.sh || exit 1; $D/dist.sh | grep ASKED | cut -c1-60
