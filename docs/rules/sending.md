# WHERE IT GOES LIVE

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

## Live targets

- **Netlify (the real site)**: project `masterz-encounters-game` (id 4133ded1-c901-49ac-8a93-0cfd34128e06) →
  masterz-encounters-game.netlify.app. Deploy = the dist zip on the site's Deploys page, or the Netlify MCP `deploy-site`
  npx command **run from INSIDE `dist/`, never the repo root**: the uploader ships its cwd verbatim, and from the root it
  publishes the repo (no index at /, site down: it happened at v4.3; LEARNINGS has the write-up). Byte-verify against
  dist/ after every deploy: `python3 tools/byteverify.py dist` (every served file fetched and compared; `_headers` is
  Netlify's config, never served). **Since v24.20 the deploy is `tools/netlifydeploy.py`** (Chad: "You need to find a way
  since obviously the size will one day go way past this": the MCP's zip upload is refused once the unpacked site passes
  ~600 MiB, as v24.20's did): get a fresh proxy URL from the Netlify MCP's deploy-site (a 30-minute credential: pass it as
  an argument, never write it to a file), then from the repo root `python3 -I tools/netlifydeploy.py dist "<proxyUrl>"
  4133ded1-c901-49ac-8a93-0cfd34128e06`. The zip carries only what the live site does not already serve byte for byte
  (index.html, _headers, every new or changed file); Netlify's build lays the rest back from the live deploy, each file
  checked against its sha1, and FAILS (nothing published) on one mismatch. The tool then fetches every served file from
  the live site, compares it with dist/, checks the cache headers are in force, and exits non-zero unless all of it holds
  (Chad: "the final deployed site is always perfect and identical to the latest build you built"). In a fresh container:
  `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --ignore-scripts`, and `CHROMIUM_PATH=/opt/pw-browsers/chromium` for every
  harness and probe when testlib's built-in browser path is absent. **His `chadsor` project is his personal resume site:
  NEVER touch it.**
- **Retired: the claude.ai preview artifact** (Chad's call, 30 Aug 2026: the game is fully on Netlify). Never republished
  in a release. Its old link holds its version history up to v3.3 if ever wanted:
  https://claude.ai/code/artifact/21317842-7db2-4d6a-95a4-eef816d9e68a
- He may later point `game.triplegem.asia` at the Netlify site.

