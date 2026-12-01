import { exists, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { styleText } from 'node:util';

const YEAR = 2026;
const dayName = Bun.argv[2] ?? '';

// ponytail: AoC has 12 days since 2025
if (!/^day(0[1-9]|1[0-2])$/.test(dayName)) {
  console.error(styleText('red', '* error ') + 'Usage: bun gen dayXX (day01..day12)');
  process.exit(1);
}
const day = Number(dayName.slice(3));
const dir = `src/${dayName}`;

const files: Record<string, string> = {
  [`${dir}/main.ts`]: `// Advent of Code ${YEAR} - Day ${day}

import { part1 } from './part1.ts';
import { part2 } from './part2.ts';

const input = await Bun.file(\`\${import.meta.dir}/resources/input.txt\`).text();

console.log('--- Part One ---');
console.log('Result', part1(input));

console.log('--- Part Two ---');
console.log('Result', part2(input));
`,
  [`${dir}/part1.ts`]: `// Advent of Code ${YEAR} - Day ${day} - Part One

export function part1(input: string): number {
  return 0;
}
`,
  [`${dir}/part2.ts`]: `// Advent of Code ${YEAR} - Day ${day} - Part Two

export function part2(input: string): number {
  return 0;
}
`,
  [`${dir}/__tests__/${dayName}.test.ts`]: `// Advent of Code ${YEAR} - Day ${day}

import { describe, expect, test } from 'bun:test';
import { part1 } from '../part1.ts';
import { part2 } from '../part2.ts';

const example = \`\`;

describe('Day ${day}', () => {
  test('Part 1', () => {
    expect(part1(example)).toBe(0);
  });

  test('Part 2', () => {
    expect(part2(example)).toBe(0);
  });
});
`,
};

async function create(path: string, content: string) {
  if (await exists(path)) {
    console.log(styleText('yellow', '* ignoring ') + `${path} already exists`);
    return;
  }
  await mkdir(dirname(path), { recursive: true });
  await Bun.write(path, content);
  console.log(styleText('green', '* creating ') + path);
}

for (const [path, content] of Object.entries(files)) await create(path, content);

// Bun loads .env automatically
const session = process.env.AOC_SESSION;
if (!session) {
  console.log(styleText('yellow', '* skipping ') + 'input download, AOC_SESSION not set');
} else {
  const res = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
    headers: { cookie: `session=${session}` },
  });
  if (res.ok) await create(`${dir}/resources/input.txt`, (await res.text()).trimEnd());
  else console.error(styleText('red', '* error ') + `input download failed: ${res.status} ${res.statusText}`);
}
