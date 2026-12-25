import sys, pathlib
R = pathlib.Path(sys.argv[1]); n = 0
def rep(f, a, b, k=1):
    global n
    p = R / f; s = p.read_text(encoding='utf-8'); assert s.count(a) == k, (f, s.count(a), a[:120]); p.write_text(s.replace(a, b), encoding='utf-8'); n += 1
F = 'tools/farm/farm.py'
# the ask's own commit, whoever has committed since (another's commit in the same second had been taken for it)
rep(F, """dict(A, tip=git('rev-parse', 'HEAD'), t=time.time())""", """dict(A, tip=git('log', '-1', '--format=%H', '--', str(paths[0].relative_to(R))), t=time.time())""")
rep(F, """        for r in reversed(api('actions/workflows/farm.yml/runs?per_page=60&event=push', fresh=15).get('workflow_runs', [])):
""", """        first = True
        for r in reversed(api('actions/workflows/farm.yml/runs?per_page=60&event=push', fresh=15).get('workflow_runs', [])):
""")
rep(F, """                J = jobs_of(r['id'], 20, a); ids = {j['ask'] for j in J}      # (the oldest run that carries the ask is its own: one job done there by the plan's machine is this ask's)
                if a['id'] in ids or (ids == {None} and want & {j['name'] for j in J}): f.write_text(str(r['id'])); return a, str(r['id'])
""", """                J = jobs_of(r['id'], 20, a); ids = {j['ask'] for j in J}
                if J and J[0].get('solo'): mine = r['head_sha'] == a['tip'] or (first and r['status'] == 'completed')      # (one job, done there by the plan's own machine: this ask's when the push was, or when that is the oldest push that carries it)
                else: mine = a['id'] in ids or (ids == {None} and want & {j['name'] for j in J})
                if mine: f.write_text(str(r['id'])); return a, str(r['id'])
                first = False
""")
rep(F, """ids = {j.get('art') or f'{id_}-{i + 1:02d}': j['name'] for i, j in enumerate(a['jobs'])}""", """ids = {j.get('art') or f'{a["id"]}-{i + 1:02d}': j['name'] for i, j in enumerate(a['jobs'])}""")
Y = '.github/workflows/farm.yml'
rep(Y, """  plan:
    name: plan
    runs-on: ubuntu-latest
    timeout-minutes: 8
""", """  plan:
    name: plan
    runs-on: ubuntu-latest
    timeout-minutes: 352      # (an ask of one job is done here, below: it has its own limit, machine.sh)
""")
rep(Y, """          git checkout -q "$GITHUB_SHA" && BEFORE="$BEFORE" node tools/farm/plan.mjs
""", """          git checkout -q "$GITHUB_SHA" && BEFORE="$BEFORE" node tools/farm/plan.mjs
      # AN ASK OF ONE JOB (or of a few short ones, done side by side: farm.py `together`) IS DONE BY THE MACHINE THAT PLANNED IT: one place in GitHub's line and not two. The same three steps as every other machine's
      - name: what a machine kept from before
        if: steps.plan.outputs.solo != ''
        continue-on-error: true
        uses: actions/cache/restore@v5
        with:
          path: |
            ~/enc/.git
            ~/.enc-kept
            ~/.cache/ms-playwright
          key: farm-1-${{ fromJson(steps.plan.outputs.solo || '{}').assets }}
          restore-keys: farm-1-
      - name: the job
        if: steps.plan.outputs.solo != ''
        continue-on-error: true
        shell: bash
        env:
          FARM_NAME: ${{ fromJson(steps.plan.outputs.solo || '{}').name }}
          FARM_ASK: ${{ fromJson(steps.plan.outputs.solo || '{}').ask }}
          FARM_COMMIT: ${{ fromJson(steps.plan.outputs.solo || '{}').commit }}
          FARM_RUN: ${{ fromJson(steps.plan.outputs.solo || '{}').run }}
          FARM_MINS: ${{ fromJson(steps.plan.outputs.solo || '{}').mins }}
          FARM_WANT: ${{ fromJson(steps.plan.outputs.solo || '{}').want }}
          FARM_PATCH: ${{ fromJson(steps.plan.outputs.solo || '{}').patch }}
        run: |
          mkdir -p "$RUNNER_TEMP/farm" && cd "$RUNNER_TEMP/farm" && git init -q . && git remote add origin "https://github.com/$GITHUB_REPOSITORY" && git sparse-checkout set --no-cone '/tools/farm/'
          for i in 1 2 3; do git fetch -q --depth 1 --filter=blob:none origin "$GITHUB_SHA" && break; sleep 3; done
          git checkout -q "$GITHUB_SHA" && bash tools/farm/machine.sh
      - name: its words and pictures
        if: always() && steps.plan.outputs.solo != ''
        continue-on-error: true
        uses: actions/upload-artifact@v5
        with:
          name: ${{ fromJson(steps.plan.outputs.solo || '{}').id || 'none' }}
          path: ${{ runner.temp }}/out
          retention-days: 3
          if-no-files-found: ignore
""")
print(n, 'edits')
