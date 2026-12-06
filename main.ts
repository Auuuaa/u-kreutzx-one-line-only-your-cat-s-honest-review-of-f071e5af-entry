import { mkdirSync, writeFileSync } from "node:fs";

// One fixed line, written verbatim every run: no randomness, no input,
// no trailing newline, so the gate counts exactly the review itself.
const review =
  "Performance review: food late, doors shut, laptop stolen for naps, 3am zoomies frowned on. Kept him — he is warm.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
