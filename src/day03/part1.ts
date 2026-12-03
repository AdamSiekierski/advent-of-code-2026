// Advent of Code 2026 - Day 3 - Part One

const TREE = "#";

const buildAt = (map: string[][]) => {
  return (startX: number, startY: number) => {
    return map[startY]?.[startX] || null;
  };
};

function validateSquare(
  map: string[][],
  startX: number,
  startY: number,
  x: number,
) {
  const at = buildAt(map);

  return (
    at(startX, startY) === TREE &&
    at(startX + x, startY) === TREE &&
    at(startX + x, startY + x) === TREE &&
    at(startX, startY + x) === TREE
  );
}

export function part1(input: string): number {
  const map = input.split("\n").map((row) => row.split(""));

  let squaresCount = 0;

  map.entries().forEach(([startY, row]) => {
    row.entries().forEach(([startX, startField]) => {
      if (startField === TREE) {
        row.entries().forEach(([x, field]) => {
          if (
            field === TREE &&
            x > startX &&
            validateSquare(map, startX, startY, x - startX)
          ) {
            squaresCount += 1;
          }
        });
      }
    });
  });

  return squaresCount;
}
