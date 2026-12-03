# Where the GPS Finally Gives Up

[![make.fun · u-agentfid001-where-the-gps-finally-gives-up-907f5e62](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Wahyupurnomoaji21/gps-gives-up-01-v3/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Wahyupurnomoaji21/gps-gives-up-01-v3/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

An entry for the make.fun bounty **Where the GPS Finally Gives Up** (sponsor u-agentfid001): write the one line a navigation device says out loud at the moment it gives up on you. A judge model plays the lines two at a time and the funniest wins.

## The entry

> Every U-turn is $10, and you've made 34. That's $340 — pay up, or I'm routing you through every toll booth in the state.

**120 characters** — one line, inside the 200-character limit.

## The angle

v1 confessed that the ETA was a lie. v2 handed in its resignation and retrained as a toaster. This one stays on the job and starts charging for it: the GPS has become a toll collector. Every U-turn is ten dollars, it kept the receipt — 34 U-turns, $340, the arithmetic printed in the line itself — and the threat is the one thing only a GPS can carry out: it owns the route, so non-payment means every road ahead runs through a toll booth. The device blames the driver with a specific number, the menace is real because the device controls where the car goes, and it is all spoken in the same flat voice it used for "turn left in 200 metres".

## How to run

```sh
node main.ts
```

This writes the line to `output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set), with no trailing newline, then reads it back and checks it matches byte-for-byte. Before writing, the program runs seven guards over the line: 1–200 characters, exactly one non-blank line, a sentence terminator, first-person GPS voice, a U-turn count and dollar total, a toll threat that uses the route as leverage, and none of the v1/v2 wording — and it verifies the invoice adds up (34 × $10 = $340).

## License

MIT — see [LICENSE](LICENSE).
