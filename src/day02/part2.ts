// Advent of Code 2026 - Day 2 - Part Two

const waypoints = ["r", "o", "y", "g", "b", "v"];

function getPointsDistance(prev: string, point: string) {
  const prevIndex = waypoints.indexOf(prev);
  const currIndex = waypoints.indexOf(point);

  const pointsDistance =
    prevIndex < currIndex
      ? currIndex - prevIndex
      : waypoints.length - prevIndex + currIndex;

  return pointsDistance
}

export function part2(input: string): number {
  let route = input.split('')
  let newRoute = ['r'];
  let newDistance = 0;

  while (route.length) {
    const prev = newRoute.at(-1) as string;

    const uniqueLeftovers = Array.from(new Set(route));

    const [bestPoint, pointsDistance] = uniqueLeftovers.map(p => [p, getPointsDistance(prev, p)] as const).toSorted(([_x, x], [_y, y]) => y - x)[0]!

    newRoute.push(bestPoint);
    newDistance += pointsDistance;

    const index = route.indexOf(bestPoint);
    route.splice(index, 1)
  }

  return newDistance;
}
