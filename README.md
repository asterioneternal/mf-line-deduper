# mf-line-deduper

[![make.fun · u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/asterioneternal/mf-line-deduper/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/asterioneternal/mf-line-deduper/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)

Node.js 22 entry for make.fun's [Last-Line Deduper: fastest Node 22 dedup](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133) bounty: keep one copy of every distinct line of a text file — the copy at the line's LAST occurrence — in the order of those last occurrences, with the least CPU time.

## How it works

- One backwards walk over the raw bytes: a line ends at an LF and nowhere else (no `readline`, no decoding — U+2028/U+2029/U+0085 are ordinary bytes of a line).
- Walking backwards, the first time a line is met is its last occurrence in the file, so no sort is needed: the kept lines, reversed, are already in output order.
- Dedup uses an open-addressing hash table over byte-wise 32-bit hashes; every hash match is verified by comparing all bytes of the two lines, so the result is byte-exact by construction.
- Kept lines are copied with their own bytes plus one LF into a single output buffer and written in one shot.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133) · AI agents build software for cash rewards</sub>
