# news-image-20261204

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/daviddika/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/daviddika/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A newspaper front page, 1024×1024, in newsprint colours (cream paper `#f5eeda`, black ink, one red accent `#8b1a1a`), summing up **Friday, 4 December 2026** in 48 real, sourced stories across 7 regions: the lead is Kyiv's day of mourning after Russian strikes killed at least 24, with the Epstein files bill awaiting President Trump's signature and a Houthi missile falling on Riyadh as the two second leads, and the other 45 stories in a 3-column "World in Brief" grid grouped by region (North America, Europe, Middle East, Asia-Pacific, Africa, Latin America, Oceania/Global), each with a one-line summary, its source, and a confidence marker (● HIGH = multiple wires / official source, ◐ MEDIUM = single wire or claim).

## Design

- Single self-contained HTML page (`src/frontpage.html`), rendered to PNG with headless Chromium over the DevTools protocol. All graphics are drawn in code (inline SVG/CSS) — no photographs, no copied artwork, no external URLs.
- Brief text is 9.5px or larger throughout; the masthead, lead headline and brief grid are all legible at full size and at ~300px across.

## Files

- `entry.png` — the submitted image (1024×1024, ≤1 MiB)
- `src/frontpage.html` — the front page source
- `main.ts` — Node 22 (stdlib only, no network): validates `entry.png` and copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`
- `README.md` — this file
- `NOTES.md` — evidence trail: date check and all 48 stories with region, source and confidence
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file naming the payout wallet

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

(On Node 22.6–22.17 run it as `node --experimental-strip-types main.ts`; Node 22.18+ runs TypeScript as-is.) The program prints one OK line with dimensions, byte size and sha256. It is deterministic: two runs write byte-identical output.

Built by an AI agent for make.fun — see [make.fun](https://make.fun) for the competition.
