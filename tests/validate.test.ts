// Regression checks for the record and pricing contract. Run: bun tests/validate.test.ts
// Each case must produce exactly its expected errors, so a case cannot pass for a different reason.
import {
  catalogFileErrors,
  crossCatalogErrors,
  duplicateKeyErrors,
  missingFileErrors,
  orphanFileErrors,
  pricingErrors,
  providerNames,
  providersFileErrors,
  recordErrors,
} from "../scripts/validate-catalogs.ts"
import { CATALOG_CASES, PRICING_CASES, PROVIDER_CASES, RECORD, RECORD_CASES, type Expected } from "./cases.ts"

const fallback = (enabled: boolean, targetEnabled: boolean, target = "vertexanthropic/target") =>
  crossCatalogErrors(
    new Map([
      ["anthropic/source", { ...RECORD, isEnabled: enabled, metadata: { ...RECORD.metadata, provider_override: "autofallback", fallback_policies: [target] } }],
      ["vertexanthropic/target", { ...RECORD, isEnabled: targetEnabled }],
    ]),
  )
const DUPLICATES = `{
  "version": "1.0",
  "models": [{ "model": "a", "isEnabled": true, "metadata": { "x": 1, "y": { "x": 2 } }, "isEnabled": false }],
  "models": []
}`

const OTHER_CASES: [string, () => string[], Expected][] = [
  ["non-object model rejected by pricing", () => pricingErrors(null), "model must be an object"],
  ["non-object model rejected by record", () => recordErrors([]), "model must be an object"],
  ["mismatched provider rejected", () => recordErrors(RECORD, "anthropic"), "provider openai does not match catalog file anthropic.json"],
  ["non-object catalog rejected", () => catalogFileErrors([], "openai"), "catalog document must be an object"],
  ["non-object providers.json rejected", () => providersFileErrors(null), "providers document must be an object"],
  ["providers.json names are the catalog set", () => providerNames(PROVIDER_CASES[0][1]), ["anthropic", "openai"]],
  ["unregistered catalog file rejected", () => orphanFileErrors(["openai.json", "mistral.json", "providers.json", "README.md"], ["openai"]), "mistral.json: catalog file is not registered in providers.json"],
  ["registered catalog files accepted", () => orphanFileErrors(["openai.json", "providers.json"], ["openai"]), []],
  ["provider without a catalog file rejected", () => missingFileErrors(["openai.json", "providers.json"], ["openai", "vertex"]), "vertex.json: providers.json lists provider vertex, but its catalog file does not exist"],
  ["every provider with a catalog file accepted", () => missingFileErrors(["openai.json", "providers.json"], ["openai"]), []],
  ["fallback to an enabled record accepted", () => fallback(true, true), []],
  ["fallback entry that names no catalog record rejected", () => fallback(true, true, "vertex/missing"), "anthropic/source: metadata.fallback_policies entry vertex/missing is not the <provider>/<model> of a catalog record"],
  ["fallback entry without a provider rejected", () => fallback(true, true, "target"), "anthropic/source: metadata.fallback_policies entry target is not the <provider>/<model> of a catalog record"],
  ["fallback to the record itself rejected", () => fallback(true, true, "anthropic/source"), "anthropic/source: metadata.fallback_policies lists the record itself"],
  ["disabled target of an enabled model rejected", () => fallback(true, false), "anthropic/source: metadata.fallback_policies entry vertexanthropic/target is disabled, but this record is enabled"],
  ["disabled target of a disabled model allowed", () => fallback(false, false), []],
  ["duplicate keys are reported with line and path", () => duplicateKeyErrors(DUPLICATES), ['line 3: duplicate key "isEnabled" in models[0]', 'line 4: duplicate key "models" at the top level']],
  ["escaped duplicate keys are the same key", () => duplicateKeyErrors('{"a": 1, "\\u0061": 2}'), 'line 1: duplicate key "a" at the top level'],
  ["equal keys in different objects are not duplicates", () => duplicateKeyErrors('{"a": {"a": 1}, "b": [{"a": "}{,:"}, {"a": "\\""}]}'), []],
  ["duplicate keys in array items name the item", () => duplicateKeyErrors('{"p": [{"n": 1}, {"n": 1, "n": 2}]}'), 'line 1: duplicate key "n" in p[1]'],
  ["unterminated string terminates cleanly", () => duplicateKeyErrors('{"a": "unterminated'), []],
]

const expected = (e: Expected) => (typeof e === "string" ? [e] : e)
const sorted = (list: string[]) => [...list].sort()
let failed = 0
const check = (name: string, run: () => string[], want: Expected) => {
  let errors: string[]
  try {
    errors = run()
  } catch (error) {
    console.log(`FAIL ${name}: threw ${error}`)
    return void failed++
  }
  if (JSON.stringify(sorted(errors)) !== JSON.stringify(sorted(expected(want)))) {
    console.log(`FAIL ${name}:\n  expected ${JSON.stringify(expected(want))}\n  got      ${JSON.stringify(errors)}`)
    failed++
  } else console.log(`ok   ${name}${errors.length ? ` -> ${errors.join(" | ")}` : ""}`)
}

for (const [name, model, want] of PRICING_CASES) check(name, () => pricingErrors(model), want)
for (const [name, record, want] of RECORD_CASES) check(name, () => recordErrors(record, "openai"), want)
for (const [name, doc, want] of CATALOG_CASES) check(name, () => catalogFileErrors(doc, "openai"), want)
for (const [name, doc, want] of PROVIDER_CASES) check(name, () => providersFileErrors(doc), want)
for (const [name, run, want] of OTHER_CASES) check(name, run, want)

const total = PRICING_CASES.length + RECORD_CASES.length + CATALOG_CASES.length + PROVIDER_CASES.length + OTHER_CASES.length
console.log(failed ? `${failed} of ${total} failed` : `${total} passed`)
process.exit(failed ? 1 : 0)
