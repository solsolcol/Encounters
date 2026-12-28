#!/bin/bash
# mk7.sh: only joined again (HIM, ROAD, HEADS2 over OUT/opening.diff as it is) and sent; the link in w/mk7.link
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; rm -f $D/w/mk7.link; $D/w/withhim.sh && $D/w/send.sh $D/w/fin.tgz | tail -1 > $D/w/mk7.link; cat $D/w/mk7.link; echo MK7 DONE
