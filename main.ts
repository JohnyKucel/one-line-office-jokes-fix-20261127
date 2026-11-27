import * as fs from "node:fs";

const ENTRY = "The printer only jams when the deadline is in five minutes and the boss is watching.";

if (ENTRY.length < 1 || ENTRY.length > 200) throw new Error("entry must be 1-200 characters");
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) throw new Error("entry must be a single non-empty line");

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
