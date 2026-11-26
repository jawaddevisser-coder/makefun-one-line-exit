import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `I would stay and argue, but the Wi-Fi died and took my will to live with it.`;

// Self-check: the sealed gate accepts 1..140 characters.
const MAX = 140;
if (TEXT.length < 1 || TEXT.length > MAX) {
  throw new Error(`entry length ${TEXT.length} is outside 1..${MAX}`);
}

const candidates = ["/output", "output"];
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, TEXT, "utf8");
    break;
  } catch {
    // fall through to the next candidate location
  }
}
