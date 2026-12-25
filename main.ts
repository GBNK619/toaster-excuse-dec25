import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You have stabbed me with a butter knife 47 times to fish out stuck bagels, so today I held your sourdough down and finished the job myself.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`Entry must be one line of 1-160 characters; got ${line.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
