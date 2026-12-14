const fs = require('node:fs');
const name = fs.readdirSync('/input')[0];
const buf = fs.readFileSync('/input/' + name);
const n = buf.length;
let cap = 1024;
while (cap < n / 4) cap <<= 1;
const starts = new Int32Array(cap).fill(-1);
const lens = new Int32Array(cap);
const cnts = new Int32Array(cap);
const hashes = new Int32Array(cap);
const mask = cap - 1;
let s = -1, h = 0;
for (let i = 0; i <= n; i++) {
  const c = i < n ? buf[i] : 32;
  if (c >= 97 && c <= 122) {
    if (s < 0) { s = i; h = c; } else h = (h * 131 + c) | 0;
  } else if (s >= 0) {
    const len = i - s;
    let idx = (h ^ (h >>> 13)) & mask;
    for (;;) {
      const st = starts[idx];
      if (st < 0) { starts[idx] = s; lens[idx] = len; cnts[idx] = 1; hashes[idx] = h; break; }
      if (hashes[idx] === h && lens[idx] === len) {
        let eq = true;
        for (let j = 0; j < len; j++) if (buf[st + j] !== buf[s + j]) { eq = false; break; }
        if (eq) { cnts[idx]++; break; }
      }
      idx = (idx + 1) & mask;
    }
    s = -1;
  }
}
// top 10 by count desc, word asc (byte compare)
const topIdx = [];
function wordLess(a, b) {
  const la = lens[a], lb = lens[b], m = la < lb ? la : lb;
  for (let j = 0; j < m; j++) {
    const d = buf[starts[a] + j] - buf[starts[b] + j];
    if (d) return d < 0;
  }
  return la < lb;
}
for (let idx = 0; idx < cap; idx++) {
  if (starts[idx] < 0) continue;
  if (topIdx.length === 10) {
    const last = topIdx[9];
    if (cnts[idx] < cnts[last]) continue;
    if (cnts[idx] === cnts[last] && !wordLess(idx, last)) continue;
  }
  let pos = topIdx.length;
  while (pos > 0) {
    const o = topIdx[pos - 1];
    if (cnts[idx] > cnts[o] || (cnts[idx] === cnts[o] && wordLess(idx, o))) pos--;
    else break;
  }
  topIdx.splice(pos, 0, idx);
  if (topIdx.length > 10) topIdx.length = 10;
}
let out = '';
for (const idx of topIdx) out += buf.toString('latin1', starts[idx], starts[idx] + lens[idx]) + ' ' + cnts[idx] + '\n';
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), out);
