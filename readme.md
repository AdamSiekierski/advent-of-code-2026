# Advent of Code 2026

Solutions for [Advent of Code 2026](https://adventofcode.com/2026) in TypeScript, run with [Bun](https://bun.sh).

## Usage

```shell
bun install

bun gen day01      # scaffold src/day01 and download the input
bun test day01     # run tests for day01
bun start day01    # run day01 against the real input
bun typecheck
```

`bun gen day01` creates:

```
src/day01/main.ts
src/day01/part1.ts
src/day01/part2.ts
src/day01/__tests__/day01.test.ts
src/day01/resources/input.txt
```

To download inputs, put your session cookie (adventofcode.com → DevTools → Application → Cookies) in `.env`:

```
AOC_SESSION=your_session_value
```

Puzzle inputs are gitignored. AoC asks people not to publish them.
