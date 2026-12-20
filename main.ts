// Funniest One-Line Excuse for Forgetting a Birthday — max 200 characters. Revised after check.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I didn't forget your birthday, I just scheduled my apology for the anniversary of me forgetting it, so technically I'm early.";
if (line.length > 200) throw new Error(`Line is ${line.length} chars, limit is 200.`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
