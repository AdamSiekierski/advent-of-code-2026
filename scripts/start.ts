const day = Bun.argv[2];
if (!day) throw new Error("Usage: bun start dayXX");
await import(`../src/${day}/main.ts`);

export {};
