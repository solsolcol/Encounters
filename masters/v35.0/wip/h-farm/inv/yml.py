import sys, pathlib
p=pathlib.Path(sys.argv[1]); s=p.read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("""    steps:
      - name: what a machine kept from before
        id: kept
        continue-on-error: true
        uses: actions/cache/restore@v5
""","""    steps:
      # (what was overtaken by a newer build or taken back says so and goes, before it lays out what machines keep: 297 of them in an hour and a half had each held a machine for 27 seconds, 19 of them for that, 25 Dec 2026)
      - name: is it still wanted
        id: wanted
        continue-on-error: true
        shell: bash
        env:
          FARM_ASK: ${{ matrix.job.ask }}
        run: |
          mkdir -p "$RUNNER_TEMP/new" && cd "$RUNNER_TEMP/new" && git init -q . && git remote add origin "https://github.com/$GITHUB_REPOSITORY"
          git fetch -q --depth 1 --filter=blob:none origin "$GITHUB_REF_NAME" || exit 0
          if git show FETCH_HEAD:tools/farm/dropped.txt | grep -qx -- "$FARM_ASK"; then echo "left=yes" >> "$GITHUB_OUTPUT"; fi
          case "$FARM_ASK" in 'build '*) N=$(git show FETCH_HEAD:build.py | sed -n 's/^BUILD = "\\([0-9]*\\)".*/\\1/p'); if [ "${N:-0}" -gt "${FARM_ASK#build }" ]; then echo "left=yes" >> "$GITHUB_OUTPUT"; fi;; esac
          exit 0
      - name: what a machine kept from before
        id: kept
        if: steps.wanted.outputs.left != 'yes'
        continue-on-error: true
        uses: actions/cache/restore@v5
""")
rep("""        if: always() && strategy.job-index == 0 && steps.kept.outputs.cache-hit != 'true'
""","""        if: always() && strategy.job-index == 0 && steps.wanted.outputs.left != 'yes' && steps.kept.outputs.cache-hit != 'true'
""")
p.write_text(s,encoding='utf-8'); print('written')
