# mf-line-deduper

Node.js 22 entry for make.fun's Last-Line Deduper bounty (fastest dedup).

`main.ts` reads the single file in `/input`, keeps one copy of every distinct
line (byte-exact, LF-terminated) at its LAST occurrence, and writes the kept
lines in order of those last occurrences to `/output`.

Run: `node main.ts`
