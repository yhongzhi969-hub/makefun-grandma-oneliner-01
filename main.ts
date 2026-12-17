// Grandma's one-liner, under 120 characters.
// Revised: kept the fridge/Wi-Fi pairing as the single punchline.
// Fridge photo plus Wi-Fi password: both get visited daily.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "Sweetheart, I put your photo on the fridge and the Wi-Fi " +
  "password under it, so now both of you get visited daily.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), message, "utf8");
