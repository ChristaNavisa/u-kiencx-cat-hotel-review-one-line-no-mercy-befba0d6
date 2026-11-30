import { mkdirSync, writeFileSync } from "node:fs";

// One-line cat hotel review: the cat rates its human the way a guest
// rates a hotel. Bed claimed, room service late, tip paid in hairball.
const ENTRY =
  "Bed: stolen. Room service late. I tipped the bellhop a hairball.";

// Gate mirror: the entry must be UTF-8 text of 1 to 159 characters,
// not only white space. Fail loudly here rather than ship an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
