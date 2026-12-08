// The Funniest CAPTCHA One-Liner — entry for make.fun.
// A CAPTCHA challenge speaks to the human trying to prove they are
// not a robot: polite, suspicious, and faintly smug.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit the string: the judges compare
// the exact bytes.
const ENTRY =
  "Please select all squares containing a fire hydrant. There is exactly one. You clicked four. We are concerned.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
