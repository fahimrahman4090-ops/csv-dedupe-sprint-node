// main.mjs — fastest CSV dedupe: one read, one Set, one write per file.
// First occurrence wins, so the header is printed exactly once; a single
// trailing empty line from the final newline is ignored.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });

function dedupe(text) {
  const lines = text.split("\n");
  if (lines.at(-1) === "") lines.pop();
  const seen = new Set();
  const out = [];
  for (const line of lines) {
    if (!seen.has(line)) {
      seen.add(line);
      out.push(line);
    }
  }
  return out.length ? out.join("\n") + "\n" : "";
}

for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const inputPath = `/input/${name}`;
  const outputPath = `/output/${name.slice(0, -3)}.out`;
  writeFileSync(outputPath, dedupe(readFileSync(inputPath, "utf8")));
}
