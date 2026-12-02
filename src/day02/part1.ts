// Advent of Code 2026 - Day 2 - Part One

const waypoints = ["r", "o", "y", "g", "b", "v"];

export function calculateDistance(route: string[]) {
  const { distance } = route.reduce<{ distance: number; prev: string }>(
    ({ distance, prev }, point) => {
      const prevIndex = waypoints.indexOf(prev);
      const currIndex = waypoints.indexOf(point);

      const pointsDistance =
        prevIndex < currIndex
          ? currIndex - prevIndex
          : waypoints.length - prevIndex + currIndex;

      return {
        prev: point,
        distance: distance + pointsDistance,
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
