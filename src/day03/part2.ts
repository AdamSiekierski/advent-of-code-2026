// Advent of Code 2026 - Day 3 - Part Two

const TREE = "#";

const buildAt = (map: string[][]) => {
  return (startX: number, startY: number) => {
    return map[startY]?.[startX] || null;
  };
};

function validateSquareDiagonal(
  map: string[][],
  x1: number,
  y1: number,
  x2: number,
  y2: number,
) {
  const at = buildAt(map);

  const shiftX = x2 - x1;
  const shiftY = y2 - y1;

  return (
    at(x1, y1) === TREE &&
    at(x2, y2) === TREE &&
    at(x2 - shiftY, y2 + shiftX) === TREE &&
    at(x1 - shiftY, y1 + shiftX) === TREE
  );
}

type Tree = [number, number];

export function part2(input: string): number {
  const map = input.split("\n").map((row) => row.split(""));

  const treesMap: Tree[][] = map.map((row, y) =>
    row
      .map((tree, x) => (tree === TREE ? ([x, y] as Tree) : null))
      .filter((t) => t !== null),
  );

  const allTrees: Tree[] = [...new Set(treesMap.flat(1))];
  const treePairs: [Tree, Tree][] = [];

  for (let i = 0; i < allTrees.length; i++) {
    for (let j = i + 1; j < allTrees.length; j++) {
      treePairs.push([allTrees[i] as Tree, allTrees[j] as Tree]);
    }
  }

  return (
    treePairs.reduce((squares, pair) => {
      if (
        validateSquareDiagonal(
          map,
          pair[0][0],
          pair[0][1],
          pair[1][0],
          pair[1][1],
        )
      ) {
        return squares + 1;
      }
      return squares;
    }, 0) / 2
  );
}
