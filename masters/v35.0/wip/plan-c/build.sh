#!/bin/sh
# build.sh (PLAN-C): the survey put together from its sections
cd "$(dirname "$0")"; cat s/00-head.md > SURVEY.md; for f in $(ls s/*.md | grep -v 00-head | sort); do printf '\n' >> SURVEY.md; cat $f >> SURVEY.md; done; wc -w SURVEY.md; grep -c "@@" SURVEY.md
