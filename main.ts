import { mkdirSync, writeFileSync } from "node:fs";

// Final pass: the formula keeps its four slots and gains a
// length guard so a filled-in version still fits a subject line.
type Entry = { text: string; limit: number };

function buildEntry(): Entry {
  const pain = "[painful problem]";
  const cost = "[specific number]";
  const fix = "the 3-minute fix";
  const proof = "[big companies]";
  return {
    text: `Your ${pain} is costing ${cost} — here's ${fix} ${proof} already use`,
    limit: 180,
  };
}

function validate(entry: Entry): string {
  const clean = entry.text.trim().replace(/\s+/g, " ");
  if (!clean || clean.length > entry.limit) {
    throw new Error(`entry length ${clean.length} outside 1-${entry.limit}`);
  }
  if (clean.includes("\n")) throw new Error("entry must be one line");
  return clean;
}

const finalText = validate(buildEntry());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", finalText + "\n", "utf8");
console.log(finalText);
