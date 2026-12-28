#!/bin/bash
# circle.sh · ONE OF CIRCLECI'S MACHINES (.circleci/config.yml): which job of the ask is its own (by its place among them), and then what every machine of the farm does (machine.sh)
export RUNNER_TEMP=/tmp/farm GITHUB_REPOSITORY=solsolcol/encounters GITHUB_REF_NAME=claude/vigilant-maxwell-frsy11 FARM_PATCH=; mkdir -p $RUNNER_TEMP/out
eval "$(python3 - "$(cat $RUNNER_TEMP/id)" "${CIRCLE_NODE_INDEX:-0}" <<'P'
import json,sys,shlex
A=json.load(open('/tmp/farm/farm/tools/farm/circle/%s.json'%sys.argv[1])); J=A['jobs'][int(sys.argv[2])]
for k,v in dict(FARM_NAME=J['name'],FARM_ASK=A['id'],FARM_COMMIT=A['commit'],FARM_RUN=J['run'],FARM_MINS=J['mins'],FARM_WANT=J.get('want','build browser')).items(): print('export %s=%s'%(k,shlex.quote(str(v))))
P
)"
echo "$FARM_NAME" > $RUNNER_TEMP/out/name.txt; exec bash /tmp/farm/farm/tools/farm/machine.sh
