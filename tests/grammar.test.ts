// Key grammars and atom tables against the catalogs. Run: bun tests/grammar.test.ts
import { existsSync, readFileSync } from "node:fs"
import {
  LIMIT_FIELDS,
  METADATA_FIELDS,
  MULTIPLIER_KEYS,
  RATE_MEDIA,
  SERVICE_TIER_PATTERN,
  SERVICE_TIERS,
  TEXT_RATE_KEYS,
  TOKEN_RATE_PATTERN,
  TOOL_KEY_PATTERN,
  TOOL_UNITS,
  TOOLS,
  UNIT_RATE_KEYS,
  WINDOWED_SERVICE_TIERS,
  parseTokenRate,
  parseToolKey,
} from "../schemas/models.ts"

type Bag = Record<string, any>
let failed = 0
const check = (name: string, problems: string[]) => {
  if (problems.length) {
    failed++
    console.log(`FAIL ${name}:\n  ${problems.slice(0, 20).join("\n  ")}${problems.length > 20 ? `\n  ... ${problems.length - 20} more` : ""}`)
  } else console.log(`ok   ${name}`)
}

// -----------------------------------------------------------------------------
// Every key in every record parses
// -----------------------------------------------------------------------------

const providers: string[] = JSON.parse(readFileSync("providers.json", "utf8")).providers.map((p: Bag) => p.name)
const used = {
  rates: new Set<string>(),
  services: new Set<string>(),
  tools: new Set<string>(),
  multipliers: new Set<string>(),
  limits: new Set<string>(),
  metadata: new Set<string>(),
}
const unparsed: string[] = []
// A missing catalog is reported by validate-catalogs.ts, not here.
for (const provider of providers.filter(p => existsSync(`${p}.json`)))
  for (const m of JSON.parse(readFileSync(`${provider}.json`, "utf8")).models as Bag[]) {
    const p: Bag = m.additionalPricePerMillion ?? {}
    const id = `${provider}/${m.model}`
    const rates = (block: Bag, where: string, unitRates: boolean) => {
      for (const k of Object.keys(block.rates ?? {})) {
        used.rates.add(k)
        if (!parseTokenRate(k) && !(unitRates && (UNIT_RATE_KEYS as readonly string[]).includes(k))) unparsed.push(`${id} ${where}rates.${k}`)
      }
      for (const [i, tier] of (block.context_tiers ?? []).entries())
        for (const k of Object.keys(tier.rates)) if (!parseTokenRate(k)) unparsed.push(`${id} ${where}context_tiers[${i}].rates.${k}`)
    }
    rates(p, "", true)
    for (const [tier, service] of Object.entries(p.services ?? {})) {
      used.services.add(tier)
      if (!new RegExp(SERVICE_TIER_PATTERN).test(tier)) unparsed.push(`${id} services.${tier}`)
      rates(service as Bag, `services.${tier}.`, true)
    }
    for (const k of Object.keys(p.tools ?? {})) {
      used.tools.add(k)
      if (!parseToolKey(k)) unparsed.push(`${id} tools.${k}`)
    }
    for (const k of Object.keys(p.multipliers ?? {})) used.multipliers.add(k)
    for (const k of Object.keys(m.limits ?? {})) used.limits.add(k)
    for (const k of Object.keys(m.metadata ?? {})) used.metadata.add(k)
  }
check("every rate, service, and tool key in every record parses", unparsed)

// -----------------------------------------------------------------------------
// No word ships without data: every atom, limit (each range bound too), and
// metadata key is used by at least one record. RATE_MEDIA is exempt: it is
// derived from MODEL_INPUT_MODALITIES, which readers fix.
// -----------------------------------------------------------------------------

const unusedAtoms = [
  ...SERVICE_TIERS.filter(t => !used.services.has(t)).map(t => `SERVICE_TIERS ${t}`),
  ...WINDOWED_SERVICE_TIERS.filter(t => ![...used.services].some(s => s.startsWith(`${t}_`))).map(t => `WINDOWED_SERVICE_TIERS ${t}`),
  ...Object.keys(TOOLS).filter(t => ![...used.tools].some(k => parseToolKey(k)?.tool === t)).map(t => `TOOLS ${t}`),
  ...TOOL_UNITS.filter(u => ![...used.tools].some(k => parseToolKey(k)?.unit === u)).map(u => `TOOL_UNITS ${u}`),
  ...MULTIPLIER_KEYS.filter(k => !used.multipliers.has(k)).map(k => `MULTIPLIER_KEYS ${k}`),
  ...UNIT_RATE_KEYS.filter(k => !used.rates.has(k)).map(k => `UNIT_RATE_KEYS ${k}`),
  ...Object.keys(LIMIT_FIELDS).filter(k => !used.limits.has(k)).map(k => `LIMIT_FIELDS ${k}`),
  ...Object.keys(METADATA_FIELDS).filter(k => !used.metadata.has(k)).map(k => `METADATA_FIELDS ${k}`),
]
check("every authored word is used by at least one record", unusedAtoms)

// -----------------------------------------------------------------------------
// Single-edit mutants: a grammar accepts a one-character typo only inside a Duration
// -----------------------------------------------------------------------------

const ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789_"
function mutants(key: string): Set<string> {
  const out = new Set<string>()
  for (let i = 0; i <= key.length; i++) for (const c of ALPHABET) out.add(key.slice(0, i) + c + key.slice(i))
  for (let i = 0; i < key.length; i++) {
    out.add(key.slice(0, i) + key.slice(i + 1))
    for (const c of ALPHABET) out.add(key.slice(0, i) + c + key.slice(i + 1))
    if (i + 1 < key.length) out.add(key.slice(0, i) + key[i + 1] + key[i] + key.slice(i + 2))
  }
  out.delete(key)
  return out
}
/** The key with its Duration parameter, if any, replaced by a placeholder. */
const shape = (key: string) => key.replace(/_[1-9]\d*[mh]$/, "_<duration>")
const DURATIONS = ["5m", "1h", "12h"]

const INPUT_METERS = TEXT_RATE_KEYS.filter(k => k !== "output")
const GRAMMARS: [string, string, string[]][] = [
  [
    "token rates",
    TOKEN_RATE_PATTERN,
    ["", ...RATE_MEDIA.map(m => `${m}_`)].flatMap(prefix => [
      ...INPUT_METERS.map(meter => prefix + meter),
      ...DURATIONS.map(d => `${prefix}cache_write_${d}`),
    ]).concat(["output", ...RATE_MEDIA.filter(m => parseTokenRate(`${m}_output`)).map(m => `${m}_output`)]),
  ],
  ["service tiers", SERVICE_TIER_PATTERN, [...SERVICE_TIERS, ...WINDOWED_SERVICE_TIERS.flatMap(t => DURATIONS.map(d => `${t}_${d}`))]],
  ["tools", TOOL_KEY_PATTERN, Object.keys(TOOLS).flatMap(t => TOOL_UNITS.map(u => `${t}_per_${u}`))],
]
for (const [name, pattern, keys] of GRAMMARS) {
  const re = new RegExp(pattern)
  const escaped: string[] = []
  let total = 0
  for (const key of keys) {
    if (!re.test(key)) escaped.push(`sample ${key} does not match its own grammar`)
    for (const mutant of mutants(key)) {
      total++
      if (re.test(mutant) && shape(mutant) !== shape(key)) escaped.push(`${key} -> ${mutant}`)
    }
  }
  check(`${name}: ${total} single-edit mutants of ${keys.length} keys are rejected outside a Duration`, escaped)
}

console.log(failed ? `${failed} failed` : "grammar checks passed")
process.exit(failed ? 1 : 0)
