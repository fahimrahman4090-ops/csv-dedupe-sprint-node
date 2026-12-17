"""One Pass, One Set — Fastest CSV Dedupe in Node.

Entry for make.fun bounty u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96 ($2, no entry fee).
Writes the entry exactly to /output/entry.txt (gate: 1-1000 characters).
"""

from pathlib import Path

ENTRY = '// main.mjs — fastest CSV dedupe: one read, one Set, one write per file.\nimport { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";\n\nmkdirSync("/output", { recursive: true });\nfor (const name of readdirSync("/input")) {\n  if (!name.endsWith(".in")) continue;\n  const lines = readFileSync(`/input/${name}`, "utf8").split("\\n");\n  if (lines.at(-1) === "") lines.pop(); // ignore single trailing empty line\n  const seen = new Set(); // header seeded: printed exactly once\n  const out = [];\n  for (const line of lines) {\n    if (!seen.has(line)) { seen.add(line); out.push(line); }\n  }\n  writeFileSync(`/output/${name.slice(0, -3)}.out`,\n    out.length ? out.join("\\n") + "\\n" : "");\n}'
OUTPUT = Path("/output/entry.txt")


def main() -> None:
    assert 1 <= len(ENTRY) <= 1000 and ENTRY.strip()
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(ENTRY, encoding="utf-8")


if __name__ == "__main__":
    main()
