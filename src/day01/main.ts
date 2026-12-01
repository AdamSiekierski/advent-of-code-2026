// Advent of Code 2026 - Day 1

import { part1 } from "./part1.ts";
import { part2 } from "./part2.ts";

const input = await Bun.file(`${import.meta.dir}/resources/input.txt`).text();

console.log("--- Part One ---");
console.log("Result", part1(input));

console.log("--- Part Two ---");
console.log("Result", part2(input));
