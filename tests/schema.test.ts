// The JSON Schema and the validator must agree. Run: bun tests/schema.test.ts (needs bun install in scripts/)
// 1. Every case the validator accepts also matches catalog.schema.json.
// 2. On each shared value format, the schema and the validator accept exactly the same values.
import { schemaErrors } from "../scripts/validate-schema.ts"
import { catalogFileErrors, pricingErrors, recordErrors } from "../scripts/validate-catalogs.ts"
import { CATALOG_CASES, PRICING_CASES, RECORD, RECORD_CASES } from "./cases.ts"

type Bag = Record<string, any>
let failed = 0
let passed = 0
const fail = (message: string) => {
  console.log(`FAIL ${message}`)
  failed++
}
const catalog = (record: Bag) => ({ version: "1.0", models: [record] })

// -----------------------------------------------------------------------------
// 1. Valid fixtures match the schema
// -----------------------------------------------------------------------------

const accepted: [string, Bag][] = [
  ...PRICING_CASES.filter(([, , want]) => !want.length).map(([name, model]): [string, Bag] => [name, catalog({ ...RECORD, ...model })]),
  ...RECORD_CASES.filter(([, , want]) => !want.length).map(([name, record]): [string, Bag] => [name, catalog(record)]),
  ...CATALOG_CASES.filter(([, , want]) => !want.length).map(([name, doc]): [string, Bag] => [name, doc]),
]
for (const [name, doc] of accepted) {
  const errors = schemaErrors(doc)
  if (errors.length) fail(`valid case "${name}" fails the schema: ${errors.join("; ")}`)
  else passed++
}
console.log(`${accepted.length} cases the validator accepts match the schema`)

// -----------------------------------------------------------------------------
// 2. One rule per value format
// -----------------------------------------------------------------------------

/** For each format: samples, and how the validator and the schema see one sample. */
const FORMATS: [name: string, samples: unknown[], runtime: (v: any) => string[], schema: (v: any) => Bag][] = [
  [
    "price",
    ["0", "0.5", "0.000", "2.500", "10", "1234567.0000000001", "01.5", "007", "00", "-0", "1.", ".5", "1e3", " 1", "1 ", "+1", "1.2.3", "", "١", 1, null],
    v => pricingErrors({ inputTokensPricePerMillion: v }),
    v => catalog({ ...RECORD, inputTokensPricePerMillion: v }),
  ],
  [
    "https URL",
    ["https://api.openai.com/v1/", "https://example.com", "https://a", "https://example.com?x=1", "https://example.com#top", "https://example.com:8443/v1",
      "HTTPS://example.com", "Https://example.com", "http://example.com", "ftp://example.com", "https://", "https:///v1", "https://?q", "https://#f",
      "https:// example.com", "https://exa mple.com", "https://example.com/a b", "https://example.com/\t", " https://example.com", "https://example.com\n", 1],
    v => recordErrors({ ...RECORD, backendUrls: [v] }, "openai"),
    v => catalog({ ...RECORD, backendUrls: [v] }),
  ],
  [
    "ratio",
    ["21:9", "1:1", "3:1", "100:1", "21:0", "0:1", "021:9", "21:09", "21/9", "21:9:1", " 21:9", "1.5:1", ":", "", 3],
    v => recordErrors({ ...RECORD, limits: { max_long_edge_to_short_edge_ratio: v } }, "openai"),
    v => catalog({ ...RECORD, limits: { max_long_edge_to_short_edge_ratio: v } }),
  ],
  [
    "date",
    ["2026-02-28", "2024-02-29", "2000-02-29", "0000-02-29", "9999-12-31", "2026-02-29", "1900-02-29", "2026-02-30", "2026-04-31", "2026-00-10",
      "2026-13-01", "2026-01-00", "2026-01-32", "2026-9-14", "26-09-14", "2026-09-14T00:00:00Z", " 2026-09-14", "2026-09-14 ", "20260914",
      "２０２６-01-01", "", 20260914],
    v => recordErrors({ ...RECORD, metadata: { ...RECORD.metadata, release_date: v } }, "openai"),
    v => catalog({ ...RECORD, metadata: { ...RECORD.metadata, release_date: v } }),
  ],
  [
    "date-time",
    ["2026-12-03T00:00:00Z", "2026-12-03t00:00:00z", "2026-12-03 00:00:00Z", "2026-12-03T00:00:00.123+05:30", "2026-12-03T00:00:00+0530",
      "2026-12-03T00:00:00+05", "2026-12-03T00:00:00-00:00", "2026-12-03T23:59:60Z", "2026-12-03T22:59:60-01:00", "2026-12-04T00:59:60+01:00",
      "2026-12-03T23:59:60+01:00", "2026-12-03T00:00:00", "2026-12-03", "1", "December 3, 2026", "12/03/2026", "2026-02-30T00:00:00Z",
      "2026-12-03T24:00:00Z", "2026-12-03T00:60:00Z", "2026-12-03T00:00:60Z", "2026-12-03T00:00:00+24:00", "2026-12-03T00:00:00+05:60",
      "2026-12-03TT00:00:00Z", "2026-12-03T00:00:00Z ", " 2026-12-03T00:00:00Z", "2026-12-03 00:00:00Z", "2026-12-03T00:00:00.Z",
      "2026-12-03T0:00:00Z", "2026-12-03T00:00Z", 1764720000],
    v => catalogFileErrors({ version: "1.0", exportedAt: v, models: [] }, "openai"),
    v => ({ version: "1.0", exportedAt: v, models: [] }),
  ],
  [
    "duration in a cache-write key",
    ["1m", "5m", "30m", "59m", "1h", "12h", "24h", "168h", "60m", "61m", "90m", "120m", "0m", "0h", "05m", "01h", "1d", "1H", "1M", "1", "m", "1.5h", "1h30m"],
    v => pricingErrors({ additionalPricePerMillion: { rates: { [`cache_write_${v}`]: "1" } } }),
    v => catalog({ ...RECORD, additionalPricePerMillion: { rates: { [`cache_write_${v}`]: "1" } } }),
  ],
  [
    "multiplier",
    ["1", "1.1", "100", "01.1", "-1", "", 1.1, null],
    v => pricingErrors({ additionalPricePerMillion: { multipliers: { regional_processing_uplift: v } } }),
    v => catalog({ ...RECORD, additionalPricePerMillion: { multipliers: { regional_processing_uplift: v } } }),
  ],
  [
    "embedding_dimensions",
    [[256], [256, 1024], [], [0], [256, 256], [256.5], ["256"]],
    v => recordErrors({ ...RECORD, limits: { embedding_dimensions: v } }, "openai"),
    v => catalog({ ...RECORD, limits: { embedding_dimensions: v } }),
  ],
  [
    "metadata list",
    [["a"], ["a", "b"], [], [" "], ["a", "a"], "a", null],
    v => recordErrors({ ...RECORD, metadata: { ...RECORD.metadata, aliases: v } }, "openai"),
    v => catalog({ ...RECORD, metadata: { ...RECORD.metadata, aliases: v } }),
  ],
  [
    "metadata options",
    [{ quality: ["low", "high"] }, {}, { " ": ["low"] }, { quality: [] }, { quality: [""] }, { quality: ["low", "low"] }, { quality: "low" }],
    v => recordErrors({ ...RECORD, metadata: { ...RECORD.metadata, options: v } }, "openai"),
    v => catalog({ ...RECORD, metadata: { ...RECORD.metadata, options: v } }),
  ],
  [
    "duration in a background window",
    ["1m", "59m", "1h", "2h", "24h", "60m", "120m", "90m", "0h", "02h", "1d"],
    v => pricingErrors({ additionalPricePerMillion: { services: { [`background_${v}`]: { rates: { input: "1", output: "2" } } } } }),
    v => catalog({ ...RECORD, additionalPricePerMillion: { services: { [`background_${v}`]: { rates: { input: "1", output: "2" } } } } }),
  ],
]

/**
 * Values the validator rejects although they match HTTPS_URL_PATTERN: it also
 * requires the URL to parse, which no regex states exactly.
 */
const RUNTIME_ONLY = new Set(["https://:443", "https://[::1", "https://1.2.3.999", "https://example.com:99999"])

for (const [name, samples, runtime, schema] of FORMATS) {
  let agreed = 0
  for (const sample of samples) {
    const runtimeOk = runtime(sample).length === 0
    const schemaOk = schemaErrors(schema(sample)).length === 0
    if (runtimeOk === schemaOk) agreed++
    else fail(`${name} ${JSON.stringify(sample)}: validator ${runtimeOk ? "accepts" : "rejects"}, schema ${schemaOk ? "accepts" : "rejects"}`)
  }
  passed += agreed
  console.log(`${name}: schema and validator agree on ${agreed} of ${samples.length} samples`)
}
for (const url of RUNTIME_ONLY) {
  const runtimeOk = recordErrors({ ...RECORD, backendUrls: [url] }, "openai").length === 0
  const schemaOk = schemaErrors(catalog({ ...RECORD, backendUrls: [url] })).length === 0
  if (runtimeOk || !schemaOk) fail(`https URL ${JSON.stringify(url)} should match the pattern but fail URL parsing`)
  else passed++
}

// Date-times: random single edits of valid values, so the two checks agree beyond the samples above.
let seed = 20261203
const random = (n: number) => ((seed = (seed * 1103515245 + 12345) % 2 ** 31), seed % n)
const ALPHABET = "0123456789:-+.TtZz  x"
const SEEDS = ["2026-12-03T23:59:60Z", "2024-02-29t12:30:45.5+05:30", "2026-01-01 00:00:00-0800", "2026-06-30T23:59:60+00"]
let fuzzed = 0
for (let i = 0; i < 20000; i++) {
  const value = SEEDS[random(SEEDS.length)]
  const at = random(value.length + 1)
  const edit = random(3)
  const c = ALPHABET[random(ALPHABET.length)]
  const mutant = edit === 0 ? value.slice(0, at) + c + value.slice(at) : edit === 1 ? value.slice(0, at) + value.slice(at + 1) : value.slice(0, at) + c + value.slice(at + 1)
  const runtimeOk = catalogFileErrors({ version: "1.0", exportedAt: mutant, models: [] }, "openai").length === 0
  const schemaOk = schemaErrors({ version: "1.0", exportedAt: mutant, models: [] }).length === 0
  if (runtimeOk !== schemaOk) fail(`date-time ${JSON.stringify(mutant)}: validator ${runtimeOk ? "accepts" : "rejects"}, schema ${schemaOk ? "accepts" : "rejects"}`)
  else fuzzed++
}
passed += fuzzed
console.log(`date-time: schema and validator agree on ${fuzzed} random edits`)

console.log(failed ? `${failed} failed` : `${passed} schema checks passed`)
process.exit(failed ? 1 : 0)
