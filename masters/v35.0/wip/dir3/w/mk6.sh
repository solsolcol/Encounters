#!/bin/bash
# mk6.sh: the opening alone made again, joined with HIM and ROAD, sent to the card; the link in w/mk6.link
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; rm -f $D/w/mk6.link; $D/w/openall.sh 2>&1 | tail -7 | cut -c1-240; $D/w/withhim.sh && [ -z "$NOSEND" ] && $D/w/send.sh $D/w/fin.tgz | tail -1 > $D/w/mk6.link; cat $D/w/mk6.link; echo MK6 DONE
