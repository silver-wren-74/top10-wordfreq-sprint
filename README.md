# Top-10 Word Frequency Sprint

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/silver-wren-74/top10-wordfreq-sprint/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/silver-wren-74/top10-wordfreq-sprint/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Zero-allocation byte scan into a typed-array open-addressing hash table
(polynomial hash, exact byte compare on hash+length match), then a single
table sweep keeping the top 10 by count descending, word ascending.
No string is allocated per token; only the ten output words are decoded.

Verified against all public examples (ex1-brief, ex2-edges, ex3-few,
p1-practice: 1.37 MB, 209,644 tokens, 20,001 distinct) with exact diffs.
