import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });

// One line, under 280 characters: midnight fridge optimism, same cold pasta.
const line =
  "I check the fridge at midnight like an airport departures board, hoping something new landed since dinner, then eat the same cold pasta barefoot over the sink.";

writeFileSync("/output/entry.txt", line + "\n", "utf8");
