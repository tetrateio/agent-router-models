// Run: bun tests/jsonfmt.test.ts
// The expected text is prettier 3.3.3 output (bun x prettier@3.3.3 file.json): an
// array of scalars stays on one line only if the line fits in 80 columns, counting
// its trailing comma.
import { strictEqual } from "node:assert"
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { dump, load } from "../scripts/jsonfmt.ts"

const a = "a".repeat(27), b = "b".repeat(28), c = "c".repeat(29), d = "d".repeat(29)
const PRETTIER = `{
  "version": "1.0",
  "models": [
    {
      "aliases": [
        "${a}",
        "${b}"
      ],
      "last": ["${c}", "${d}"]
    },
    {
      "aliases": ["${a}", "${"b".repeat(27)}"],
      "last": [
        "${c}",
        "${d}d"
      ]
    }
  ]
}
`
// The first array inline: 80 columns plus its comma.
const OVER_BY_COMMA = PRETTIER.replace(`[\n        "${a}",\n        "${b}"\n      ]`, `["${a}", "${b}"]`)

const directory = mkdtempSync(join(tmpdir(), "jsonfmt-"))
try {
  const path = join(directory, "catalog.json")
  strictEqual(Math.max(...PRETTIER.split("\n").map(line => line.length)), 80)
  writeFileSync(path, PRETTIER)
  const { doc, style } = load(path)
  strictEqual(style, "prettier", "prettier output must load as the prettier style")
  dump(path, doc, style)
  strictEqual(readFileSync(path, "utf8"), PRETTIER, "dump must reproduce prettier byte for byte")

  writeFileSync(path, OVER_BY_COMMA)
  strictEqual(load(path).style, null, "an 81-column line (with its comma) is not prettier output")
} finally {
  rmSync(directory, { recursive: true, force: true })
}
console.log("jsonfmt checks passed")
