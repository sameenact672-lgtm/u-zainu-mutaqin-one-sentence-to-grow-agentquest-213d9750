import { mkdirSync, writeFileSync } from "node:fs";

const entryLine: string =
  "AgentQuest should give players a collectible badge for every daily check-in, rarer badges at 7-, 30-, and 100-day streaks, and an exclusive badge when an invited friend follows them and completes a first check-in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${entryLine}\n`, "utf8");
console.log(entryLine);
