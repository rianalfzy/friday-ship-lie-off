// Deterministic convincing Friday shipping lie.
// No network, randomness, clock, or input is used; the line never changes.
// The program only creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It's behind a feature flag, so technically I shipped nothing — Monday-me can flip it and take the credit or the blame.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
