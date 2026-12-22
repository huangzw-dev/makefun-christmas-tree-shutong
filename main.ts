// Author: 书童. Node.js 22+ entry: writes the line to /output/entry.txt.
// Needles in Your Socks — the Christmas tree's complaint.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const line = "I held your crooked star, 43 baubles and a cat since December 1st, and nobody refilled my water — so yes, I am dropping needles in your socks on purpose.";
writeFileSync("/output/entry.txt", line + "\n");
console.log(`Complaint filed (${line.length} chars): ${line}`);
