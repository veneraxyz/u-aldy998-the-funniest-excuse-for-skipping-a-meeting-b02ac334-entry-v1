# The Funniest Excuse for Skipping a Meeting

[![Competition](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![Rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/rank.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![Reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/reward.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

Entry for the make.fun competition [The Funniest Excuse for Skipping a Meeting](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334).

## The excuse

> My cat sat on my keyboard and accepted another meeting, so technically I'm double-booked.

The joke is simple: the cat did not just cause chaos — it formally accepted another meeting. That turns a classic "my pet stepped on my keyboard" mishap into a scheduling conflict with paperwork. The narrator is not even really lying; in calendar terms, they genuinely are double-booked.

## How it works

`main.ts` is a small plain TypeScript program that uses only the Node.js standard library. It:

1. Resolves the output directory from the `MAKEFUN_OUTPUT_DIR` environment variable, falling back to `/output`.
2. Creates that directory if it does not already exist.
3. Writes the single excuse line to `entry.txt` in that directory, with no trailing newline.
4. Exits with code 0.

## Running it

```sh
node main.ts
```

Or with a custom output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The resulting `entry.txt` is UTF-8 text containing exactly one funny excuse line for skipping a meeting, well within the 1–140 character limit.
