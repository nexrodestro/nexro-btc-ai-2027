import { mkdirSync, writeFileSync } from "node:fs";

// One bold, checkable 2027 call: Bitcoin tops $300,000 on 4 July 2027,
// the same day an AI agent pays its first $1 million tax bill in BTC.
// The line names Bitcoin, AI, and 2027 together, gives an exact date and
// two concrete thresholds, and lives in a lane no other entrant has used:
// the first AI tax bill paid in BTC.
const LINE =
  "On 4 July 2027, Bitcoin tops $300,000 the day an AI agent pays its first $1 million tax bill in BTC.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
