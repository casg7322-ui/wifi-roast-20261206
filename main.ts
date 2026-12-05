// One Line, No Mercy: Roast Your Wi-Fi
// Writes the entry line to entry.txt inside the make.fun output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const roast =
  "My Wi-Fi plays every ad in flawless 4K, then buffers the video I actually clicked like it's negotiating a treaty.";

// The gate counts Unicode code points, so spread the string instead of
// trusting .length (which counts UTF-16 code units).
const count = [...roast].length;
if (count < 1 || count > 180) {
  throw new Error(`entry.txt must be 1-180 characters, got ${count}`);
}
if (roast.trim() === "") {
  throw new Error("entry.txt must not be only whitespace");
}
if (roast.includes("\n") || roast.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
// Roast check: it must name the network it burns.
if (!roast.includes("Wi-Fi")) {
  throw new Error("roast must name the Wi-Fi it roasts");
}

// Write only into the kit output directory; the grader mounts the repo
// read-only, so a cwd-relative write would crash the run.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), roast, "utf8");
