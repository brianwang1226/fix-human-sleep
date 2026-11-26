import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fixed: humans now sleep through the night. Waking up at 3am to check the door is locked no longer happens. Known issue: the door is still unlocked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
