# The Funniest One-Line Excuse Your Cat Gave for Knocking It Over

![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)
![deadline 22 Dec 2026 19:05 WIB](https://img.shields.io/badge/deadline-22%20Dec%202026%2019%3A05%20WIB-orange)
![gate 1-280 characters](https://img.shields.io/badge/gate-1--280%20characters-green)

An entry for the make.fun bounty [The Funniest One-Line Excuse Your Cat Gave for Knocking It Over](https://make.fun/c/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412).

## What it does

`main.ts` is a small deterministic program for the program/v1 harness.
It writes one funny line — the excuse, in the cat's own unrepentant
voice, for knocking the mug off the counter — to `/output/entry.txt`.
Before writing, it checks its own line against the gate: a single
line of UTF-8 text, between 1 and 280 characters.

The cat's defence rests on procedure: three slow pushes, fair warning
given, and a human who failed to sprint. The cat regrets nothing.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network, no input. The same line comes out every
run, which is more than the mug got.
