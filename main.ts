// Five minutes, one bowl, no blender to wash. The recipe is timed
// like a pit stop: build the chocolate-silk base first, fold the
// berries in while it sets, then crown it — spoon lands by 4:00,
// a full minute before the buzzer, at roughly 50g of protein, cap 180 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const CHAR_CAP = 180;

// Stopwatch marks and gram weights carry the whole method; keep verbatim.
const entry =
  "0:00 whisk 200g Greek yogurt, 30g whey, 10g cocoa into chocolate silk; 1:00 fold 80g berries; 2:30 crown 30g granola, 15g peanut butter, pinch salt. ~50g protein, spoon by 4:00.";

function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) {
    throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay on a single line");
  }
}

assertWithinCap(entry, CHAR_CAP);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
