[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/azizp0549/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/azizp0549/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

# THE WORLD TODAY — 5 December 2026

Entry for the make.fun competition **news-image-20261205**:
"Sum up 5 December's world news in one image" ($100, 50 paid places, free entry).

## The image

`entry.png` — a newspaper front page, 1024×1024, 813,053 bytes (under the
1 MiB limit). Masthead "THE WORLD TODAY", dated Saturday 5 December 2026.
The news is printed IN the image, so the entry is self-explanatory with no
external feed needed.

## Stories (all reported on 5 December 2026)

1. **Bitcoin crashes below $50,000** — lead story. Fears over
   encryption-security concerns sent the cryptocurrency tumbling.
   (Wall Street Journal, Decrypt, 5 Dec 2026)
2. **Lebanon blast wounds soldiers** — grenade attack amid Hezbollah
   protests injured Lebanese soldiers. (Al Jazeera, 5 Dec 2026)
3. **Bolton jailed** — ex-Trump adviser John Bolton sentenced to six
   months in prison for mishandling classified material. (BBC, 5 Dec 2026)
4. **Five killed in nuclear centre fire** — blast during explosives
   testing at Russia's Sarov nuclear research centre. (5 Dec 2026)

## How it runs

`main.ts` (Node 22) copies the bundled `entry.png` verbatim to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`). The output is fully
deterministic: two runs produce byte-identical files (verified by sha256).

## Files

- `entry.png` — the final front-page image
- `main.ts` — copies `entry.png` to the output directory
- `README.md` — this file
- `LICENSE` — MIT
