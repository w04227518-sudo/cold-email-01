import { mkdirSync, writeFileSync } from "node:fs";

const formula =
  "Your [painful problem] is costing [specific number] — here's the 3-minute fix [big companies] already use";

if (formula.length < 1 || formula.length > 180) throw new Error("entry length out of gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula + "\n", "utf8");
