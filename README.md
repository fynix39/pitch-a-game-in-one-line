# Salt Road — Pitch a Game in One Line

[![make.fun](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/fynix39/pitch-a-game-in-one-line/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/fynix39/pitch-a-game-in-one-line/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

An entry for the [make.fun bounty "Pitch a Game in One Line"](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57) — one line, 140 characters, to sell a publisher on a game idea.

## The pitch

> Salt Road: you play a smuggler's mule — a donkey — hauling contraband spices across a border that moves every night, one bribe from ruin.

137 characters. The hook is the role reversal: you are not the smuggler, you are the mule — a donkey hauling contraband across a border that redraws itself every night, always one bribe away from ruin.

## How it works

`main.ts` (Node 22, standard library only, deterministic, no network) writes exactly that one line to `/output/entry.txt`, checks it against the competition gate (UTF-8, 1–140 characters, not only whitespace), and verifies the written file by reading it back.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `package.json` — module metadata
- `LICENSE` — MIT
- `.makefun/owner.json` — the signing wallet claim
