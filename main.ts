// v3 candidate: readUInt32LE hashing + manual byte compare on match.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const inName = readdirSync("/input").find((f) => f.endsWith(".in"));
const buf = readFileSync("/input/" + inName);
const N = buf.length;

function hashRange(lo, hi) {
  let h = (0x9e3779b1 ^ (hi - lo)) >>> 0;
  const end4 = lo + ((hi - lo) & ~3);
  let i = lo;
  for (; i < end4; i += 4) h = Math.imul(h ^ buf.readUInt32LE(i), 0x85ebca6b) >>> 0;
  for (; i < hi; i++) h = Math.imul(h ^ buf[i], 0x85ebca6b) >>> 0;
  h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) | 0;
}

let cap = 1024;
while (cap < 2 * (N / 8) + 1024) cap <<= 1;
let tab = new Int32Array(cap);
let hsh = new Int32Array(cap);
let mask = cap - 1;

const keptLoA = [];
const keptHiA = [];
let count = 0;

let hi = N - 1;
while (true) {
  const prevNl = buf.lastIndexOf(10, hi - 1);
  const lo0 = prevNl + 1;
  const h = hashRange(lo0, hi);
  const hu = h >>> 0;
  let idx = hu & mask;
  const step = ((hu >>> 16) | 1) & mask;
  let slot = -1;
  let dup = false;
  for (;;) {
    const v = tab[idx];
    if (v === 0) { slot = idx; break; }
    if (hsh[idx] === h) {
      const s = keptLoA[v - 1], e = keptHiA[v - 1];
      if (hi - lo0 === e - s) {
        let a = lo0, b = s, eq = true;
        while (a < hi) { if (buf[a] !== buf[b]) { eq = false; break; } a++; b++; }
        if (eq) { dup = true; break; }
      }
      idx = (idx + step) & mask;
      continue;
    }
    idx = (idx + step) & mask;
  }
  if (!dup) {
    if (count === keptLoA.length) { keptLoA.push(0); keptHiA.push(0); }
    keptLoA[count] = lo0; keptHiA[count] = hi;
    tab[slot] = count + 1; hsh[slot] = h;
    count++;
    if (count * 2 > cap) {
      const ncap = cap << 1;
      const ntab = new Int32Array(ncap), nhsh = new Int32Array(ncap);
      const nmask = ncap - 1;
      for (let j = 0; j < cap; j++) {
        if (tab[j] !== 0) {
          const hh = hsh[j], hhu = hh >>> 0;
          let k = hhu & nmask;
          const st = ((hhu >>> 16) | 1) & nmask;
          while (ntab[k] !== 0) k = (k + st) & nmask;
          ntab[k] = tab[j]; nhsh[k] = hh;
        }
      }
      tab = ntab; hsh = nhsh; cap = ncap; mask = nmask;
    }
  }
  if (prevNl === -1) break;
  hi = prevNl;
}

const n = count;
let total = 0;
for (let i = n - 1; i >= 0; i--) total += keptHiA[i] - keptLoA[i] + 1;
const out = Buffer.allocUnsafe(total);
let o = 0;
for (let i = n - 1; i >= 0; i--) {
  const len = buf.copy(out, o, keptLoA[i], keptHiA[i]);
  out[o + len] = 10;
  o += len + 1;
}
writeFileSync("/output/" + inName.slice(0, -3) + ".out", out);
