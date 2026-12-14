// Validate every catalog against schemas/catalog.schema.json: bun scripts/validate-schema.ts
// Uses ajv (JSON Schema 2020-12) and ajv-formats at the versions pinned in
// scripts/bun.lock; check.ts installs them first.
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import Ajv2020 from "ajv/dist/2020.js"
import addFormats from "ajv-formats"
import { providerNames } from "./validate-catalogs.ts"

const SCHEMA_PATH = join(import.meta.dir, "../schemas/catalog.schema.json")

const ajv = new Ajv2020({ allErrors: true, strict: true })
addFormats(ajv)
const validate = ajv.compile(JSON.parse(readFileSync(SCHEMA_PATH, "utf8")))

/** JSON Schema errors for a catalog document, one line each; empty when it is valid. */
export function schemaErrors(doc: unknown): string[] {
  if (validate(doc)) return []
  return (validate.errors ?? []).map(e => {
    const extra = e.params && "additionalProperty" in e.params ? ` (${e.params.additionalProperty})` : ""
    return `${e.instancePath || "/"} ${e.message}${extra}`
  })
}

if (import.meta.main) {
  let bad = 0
  const providers = providerNames(JSON.parse(readFileSync("providers.json", "utf8")))
  let checked = 0
  for (const provider of providers) {
    const file = `${provider}.json`
    // A missing catalog is reported by validate-catalogs.ts, not here.
    if (!existsSync(file)) continue
    checked++
    try {
      const errors = schemaErrors(JSON.parse(readFileSync(file, "utf8")))
      for (const error of errors) console.error(`${file}: ${error}`)
      bad += errors.length
      if (!errors.length) console.log(`ok   ${file}`)
    } catch (error) {
      console.error(`${file}: ${error instanceof Error ? error.message : error}`)
      bad++
    }
  }
  if (!providers.length) {
    console.error("providers.json lists no providers")
    bad++
  }
  console.log(bad ? `${bad} schema violation(s)` : `${checked} catalogs match ${SCHEMA_PATH.split("/").slice(-2).join("/")}`)
  process.exit(bad ? 1 : 0)
}
