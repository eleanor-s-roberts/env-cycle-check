import * as readline from "node:readline";
const seen = new Set<string>();
let cycles = 0;
const rl = readline.createInterface({ input: process.stdin });
rl.on("line", (raw: string) => {
  const pair = raw.trim();
  if (!pair) return;
  const rev = pair.split("->").reverse().join("->");
  if (seen.has(rev)) { console.error(`cycle: ${pair}`); cycles++; }
  seen.add(pair);
});
rl.on("close", () => process.exit(cycles > 0 ? 1 : 0));