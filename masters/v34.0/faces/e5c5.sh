#!/bin/sh
# e5c5.sh [<work folder>] · the finale's face file: chapter.sh (beside this) does it for every chapter now, and says how (v35.0). Kept because half a dozen pages name it
exec sh "$(dirname "$0")/chapter.sh" e5c5 "$@"
