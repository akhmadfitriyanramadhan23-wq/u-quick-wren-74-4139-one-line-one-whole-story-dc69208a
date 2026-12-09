// One Line, One Whole Story — make.fun entry.
// Writes a single-line tiny story to /output/entry.txt.
// Node 22 stdlib only. Deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Mara kept the lighthouse lamp burning for eleven years after the sea took her husband, and tonight she let it go dark — because the boat slipping into the harbor was his, and he had steered home by her light all along.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
