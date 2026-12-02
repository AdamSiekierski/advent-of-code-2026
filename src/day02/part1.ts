// Advent of Code 2026 - Day 2 - Part One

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


export function calculateDistance(route: string[]) {
  const { distance } = route.reduce<{ distance: number; prev: string }>(
    ({ distance, prev }, point) => {
      return {
        prev: point,
        distance: distance + getPointsDistance(prev, point),
      };
    },
    {
      distance: 0,
      prev: "r",
    },
  );

  return distance
}

export function part1(input: string): number {
  const route = input.split("");

  return calculateDistance(route);
}
