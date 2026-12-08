// The Funniest CAPTCHA One-Liner — entry for make.fun.
// A CAPTCHA challenge speaks to the human trying to prove they are
// not a robot: polite, suspicious, and faintly smug.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Finisher revision (v2): the sting now turns the accusation around —
// the machine tells the human a robot would have passed. Same grid
// detail, sharper twist, still the CAPTCHA's own smug voice.
const ENTRY =
  "Please select all squares containing a fire hydrant. There is exactly one. You clicked four. A robot would have clicked one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
