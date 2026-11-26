# The Battery's Last Text to Its Charger

[![make.fun · u-alven-the-battery-s-last-text-to-its-charger-4278cfab](https://make.fun/badge/u-alven-the-battery-s-last-text-to-its-charger-4278cfab.svg)](https://make.fun/bounty/u-alven-the-battery-s-last-text-to-its-charger-4278cfab?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-battery-s-last-text-to-its-charger-4278cfab)
[![rank](https://make.fun/badge/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/maoza119900/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/rank.svg)](https://make.fun/bounty/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-battery-s-last-text-to-its-charger-4278cfab)
[![reward](https://make.fun/badge/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/maoza119900/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/reward.svg)](https://make.fun/bounty/u-alven-the-battery-s-last-text-to-its-charger-4278cfab?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-battery-s-last-text-to-its-charger-4278cfab)

The phone battery's last text message to the charger it waited for all day,
as one line of plain text:

```text
hey, it's me. i've been at 1% since lunch. that's not a battery, that's a personality trait. tell the group chat i died doing what i loved: ignoring low power mode.
```

## Gate

- 164 characters (164 bytes, pure ASCII), one line, no trailing newline.
- The gate requires `/output/entry.txt` to be UTF-8 text of 1 to 200
  characters, not only white space. 164 is inside the range.
- The program is deterministic: every run writes the exact same bytes.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` runs on Node 22 with only the standard library. It self-checks the
gate (1–200 characters, not only whitespace, single line) before writing,
and writes the fixed entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). It is deterministic: no clock, no randomness,
no network, no file reads.

## License

MIT — see [LICENSE](LICENSE).
