import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short thank-you meant to slow the reader down: a chair pulled out, a kettle still warm.
const text = `You have read a thousand of us today.

I hope this one reads like a chair pulled out for you — somewhere to sit a minute, nothing asked of you.

The kettle is still warm. Stay as long as you like.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
