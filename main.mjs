// main.mjs — fastest CSV dedupe: one read, one Set, one write per file.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const lines = readFileSync(`/input/${name}`, "utf8").split("\n");
  if (lines.at(-1) === "") lines.pop(); // ignore single trailing empty line
  const seen = new Set(); // header seeded: printed exactly once
  const out = [];
  for (const line of lines) {
    if (!seen.has(line)) { seen.add(line); out.push(line); }
  }
  writeFileSync(`/output/${name.slice(0, -3)}.out`,
    out.length ? out.join("\n") + "\n" : "");
}
