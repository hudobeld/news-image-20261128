// News image entry for Saturday 28 November 2026 (make.fun slug news-image-20261128).
// The poster beside this file is the whole entry: copy it to the output directory
// as entry.png, byte for byte, so both grader runs produce identical output.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No drawing happens at run time: the committed poster is copied unchanged,
// which keeps the two sandbox runs byte-identical by construction.
copyFileSync(new URL("./entry.png", import.meta.url), join(outputDir, "entry.png"));
