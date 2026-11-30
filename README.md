[![make.fun · u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/gp897318-beep/g290-cutest-dog/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/gp897318-beep/g290-cutest-dog/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

# Cutest Dog Picture Showdown — g290 entry

Entry for the make.fun bounty
[Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
($2, by u-mfnakmal).

## The picture

**"Corgi Burrito"** — an AI-generated portrait of a tiny corgi puppy wrapped
snugly in a soft yellow knitted blanket like a burrito, only its face peeking
out: huge sparkling dark eyes looking straight at the camera, pointy ears,
and a tiny smile with the tip of its tongue showing. One clear subject,
centered, warm cozy light, plain beige background, no distractions.

Four variants were generated (golden retriever puppy, corgi burrito, shiba
with a daisy flower crown, pomeranian after a bath) and compared in
`variants.md`; the corgi burrito won on all five judging criteria — cuteness,
charm, composition, craft, and originality.

## How it works

`main.ts` reads `dog.png` from its own directory, validates the competition
gates (valid PNG, at most 1 MiB, at most 1024×1024 px), and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`).

- `dog.png` — the winning picture: 896×896 px, 965,012 bytes (PNG)
- `main.ts` — the entry program
- `variants.md` — the 4-variant comparison

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/cutest-dog node main.ts
```
