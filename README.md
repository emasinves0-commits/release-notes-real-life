# Release Notes From Real Life

One brutally honest changelog line for an everyday life bug, built for the make.fun bounty [Release Notes From Real Life](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040).

[![Bounty status](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![Rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/emasinves0-commits/release-notes-real-life/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![Reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/emasinves0-commits/release-notes-real-life/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)

## The line

> v1.9.9 Hotfix: no longer answers "fine" to "how are you?" Regression: answered "fine" to "how's the divorce going?"

(115 characters, one line.)

The joke is the regression: the autopilot "fine" that answers every "how are you?" is patched out, and the changelog records the one question that reflex should never have answered. The release-note voice never breaks — version, hotfix, regression, both trigger phrases quoted exactly — and the twist is the darker second layer: the reflex didn't just misfire, it flattened the worst question a person can be asked into small talk.

## How to run

```sh
node main.ts              # writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
node main.ts --self-test  # validates the line and the guards
```

Node 22+, no dependencies. `main.ts` checks the line before writing: it must be non-blank, at most 160 characters, a single line, and carry changelog vocabulary with a version number. After writing, it reads the file back and refuses to finish if the content differs.
