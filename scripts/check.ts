// Run every catalog check in order: bun scripts/check.ts
// CI runs this same script. Each step runs even if an earlier one fails, and the exit code is 1 if any step failed.
// The first step installs the tools pinned in scripts/package.json and scripts/bun.lock
// (ajv, ajv-formats, TypeScript, Bun's types) into scripts/node_modules.
import { spawnSync } from "node:child_process"
import { join } from "node:path"

const bun = process.execPath
const root = join(import.meta.dir, "..")
const tsc = join(root, "scripts/node_modules/.bin/tsc")
const STEPS: [name: string, command: string[], cwd?: string][] = [
  ["Install pinned tools (scripts/bun.lock)", [bun, "install", "--frozen-lockfile"], join(root, "scripts")],
  ["Generated JSON Schema matches models.ts", [bun, "scripts/generate-schema.ts", "--check"]],
  ["Validator tests", [bun, "tests/validate.test.ts"]],
  ["Policy tests", [bun, "tests/catalog-policy.test.ts"]],
  ["Command-line tests", [bun, "tests/validate-cli.test.ts"]],
  ["Key pattern tests", [bun, "tests/grammar.test.ts"]],
  ["Schema and validator agree", [bun, "tests/schema.test.ts"]],
  ["jsonfmt tests", [bun, "tests/jsonfmt.test.ts"]],
  ["providers.json and every catalog", [bun, "scripts/validate-catalogs.ts"]],
  ["Every catalog against catalog.schema.json", [bun, "scripts/validate-schema.ts"]],
  ["Type check (schemas, scripts, tests)", [tsc, "-p", "scripts/tsconfig.json"]],
]

const failed: string[] = []
for (const [name, [command, ...args], cwd = root] of STEPS) {
  console.log(`\n== ${name}`)
  const { status, error } = spawnSync(command, args, { cwd, stdio: "inherit" })
  if (error) console.error(error.message)
  if (status !== 0) failed.push(name)
}
console.log(failed.length ? `\n${failed.length} failed: ${failed.join(", ")}` : "\nAll checks passed")
process.exit(failed.length ? 1 : 0)
