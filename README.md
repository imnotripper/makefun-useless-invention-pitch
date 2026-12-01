[![make.fun · u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/imnotripper/makefun-useless-invention-pitch/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/imnotripper/makefun-useless-invention-pitch/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

# ToastAlert — The Useless Invention Pitch Tank

ToastAlert is a toaster that texts you when your toast is done — and then texts again to apologize, because it burned your toast while it was busy texting you. It takes the one job a toaster has, adds a phone, and somehow makes breakfast worse, then charges $79 for the privilege and asks you to pre-order. Entered in [The Useless Invention Pitch Tank](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7).

## Run

```sh
node main.ts
```

This writes the one-line pitch to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). The gate is enforced in code: the line must be 1–200 characters, a single line, with no leading or trailing whitespace, no control characters, and no invisible formatting characters — checked both before writing and again on the text read back from disk. Any failure prints an error and exits 1.

## Files

- `main.ts` — entrypoint; writes the pitch and enforces the gate
- `BUILD-NOTES.md` — brief, winner bar, the 10 candidates, and the duel rationale
- `LICENSE` — MIT license
