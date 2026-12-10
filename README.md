# One Line, One Whole Story — v2

[![Make.fun](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/Namskuy/one-line-one-whole-story-v2/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/Namskuy/one-line-one-whole-story-v2/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)

A Make.fun program/v1 entry (competition `u-quick-wren-74-4139-one-line-one-whole-story-dc69208a`).
Tier-check v2: an improved version of the v1 entry, built because v1 scored
round 1 rank 552 of 1960 (judge 556.680) — outside the top 10 prize places.

## The line

> My father ran a tab at the Anchor for 40 years and died owing £312; last night the landlord tore it up and said, 'He paid it — every Christmas, a tenner, in your name.'

168 characters, one line, one whole tiny story: a character (the narrator and
his father), a turn (a £312 pub tab the narrator believed his father died
owing becomes a debt the father secretly paid off), and an ending that lands
("in your name" reframes the whole debt — the narrator was the beneficiary
all along).

## How it works

`main.ts` writes that single line to `entry.txt` inside the output directory
(`MAKEFUN_OUTPUT_DIR`, falling back to `/output`). It is deterministic and
self-contained: no network, no secrets, no input files.

## How to run

```sh
node main.ts
```

or with an explicit output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Funnel

See `FUNNEL.md` for the full 30 → 12 → 6 → 3 → 1 funnel, the v1 diagnosis,
L3 pre-screen (5/5), and the honest note that no Antigravity verdict exists
for this entry (quota exhausted since 2026-12-08).

## Verification

Grader-sim (`run-sim.sh`, read-only copy, uid 65534, Node 22): run twice,
exit 0 both times, byte-identical `entry.txt`. See the build report for the
exact outputs.
