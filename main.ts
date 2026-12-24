// A stopwatch recipe, weighed to the gram: chocolate-silk yogurt base
// at 0:00, berries folded at 1:00, granola crown at 2:30 — roughly
// 50g of protein and the spoon is in by 4:00, a minute to spare.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "0:00 whisk 200g Greek yogurt, 30g whey, 10g cocoa into chocolate silk; 1:00 fold 80g berries; 2:30 crown 30g granola, 15g peanut butter, pinch salt. ~50g protein, spoon by 4:00.";
const cap = 180;
if (recipe.length > cap) {
  throw new Error(`recipe is ${recipe.length} chars, cap is ${cap}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${recipe}\n`, "utf8");
console.log(recipe);
console.log(`length ${recipe.length}/${cap}`);
