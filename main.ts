// Author: 书童. Node.js 22+ entry: writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "I held your crooked star, 43 baubles and a cat since December 1st, and nobody refilled my water — so yes, I am dropping needles in your socks on purpose.\n");
