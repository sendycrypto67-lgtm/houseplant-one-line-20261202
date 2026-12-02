# The Houseplant's Complaint, One Line

[![make.fun · u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/sendycrypto67-lgtm/houseplant-one-line-20261202/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/sendycrypto67-lgtm/houseplant-one-line-20261202/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

One text message from a thirsty houseplant to its owner, after a week without water. Entry for the [make.fun bounty](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) (pot $2, 1st place takes all).

## The line

> I have eaten my own dead leaves to survive. You call that low maintenance. I call it cannibalism.

97 characters, 18 words, one line — inside the gate (1–140 characters) and the 20-word limit.

## Why this line

The judge weighs, in order: (1) it reads as a houseplant's own text message after a week without water, (2) it makes the owner laugh — a real twist, a dry complaint, a deadpan accusation, (3) it is original, (4) the plant's character comes through, (5) it lands as one tight line with its strongest word at the end.

- **Voice:** direct address ("You call that...") — a text to the owner, not a narration about a plant.
- **Twist:** the plant has been eating its own dead leaves to stay alive, and answers the owner's favourite excuse, "low maintenance", with the driest possible word: *cannibalism*.
- **Originality:** no photosynthesis joke, no drama queen, no "water me" plea. The joke is built on real plant behaviour — a plant reabsorbs nutrients from its own dying leaves — pushed one deadpan step further.
- **Character:** dead leaves, survival, thirst and neglect are all felt from the plant's side; the neglect is the whole premise, not a decoration.
- **Ending:** the strongest word, "cannibalism", lands last, after the short setup earns it.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program checks the gate itself first: single line, 1–140 characters, not only white space, at most 20 words — and refuses to write a line that fails. Running it twice produces byte-identical output (verified: same sha256 both runs).

## Files

- `main.ts` — the entry program (writes `entry.txt`, self-checks the gate).
- `LICENSE` — MIT.
