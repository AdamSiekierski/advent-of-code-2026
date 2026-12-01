// Advent of Code 2026 - Day 1 - Part One

const idCounts: Record<string, number> = {};

export function part1(input: string): number {
  const ids = input.split("\n");

  ids.forEach((id) => {
    idCounts[id] = (idCounts[id] || 0) + 1;
  });

  const commonIds = Object.entries(idCounts)
    .toSorted(([_keyX, x], [_keyY, y]) => y - x)
    .slice(0, 3);

  console.log(commonIds);

  return commonIds.reduce((acc, [i]) => acc * Number(i), 1);
}
