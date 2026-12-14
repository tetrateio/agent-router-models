// Validate providers.json and every provider catalog: bun scripts/validate-catalogs.ts
import { readdirSync, readFileSync } from "node:fs"
import { catalogErrors, object } from "./catalog-policy.ts"
import {
  ADDITIONAL_PRICING_KEYS,
  BILLED_IMAGE_TOKEN_KEYS,
  CATALOG_ENVELOPE_VERSION,
  CONTEXT_TIER_COMPARISONS,
  DECIMAL_PATTERN,
  HTTPS_URL_PATTERN,
  IMAGE_QUALITIES,
  IMAGE_TOKEN_KEYS,
  INT32_MAX,
  LIMIT_FIELDS,
  MAX_MULTIPLIER,
  METADATA_FIELDS,
  MODEL_CAPABILITIES,
  MODEL_INPUT_MODALITIES,
  MODEL_MODES,
  MODEL_OUTPUT_MODALITIES,
  MODEL_RECORD_KEYS,
  MULTIPLIER_KEYS,
  PROVIDER_PATTERN,
  RANGE_BOUNDS,
  RATIO_PATTERN,
  REQUIRED_METADATA,
  SERVICE_PRICING_KEYS,
  SERVICE_TIER_PATTERN,
  TEXT_RATE_KEYS,
  TOP_LEVEL_PRICE_COLUMNS,
  UNIT_RATE_KEYS,
  isCalendarDate,
  isDateTime,
  parseTokenRate,
  parseToolKey,
  type FieldKind,
  type Price,
} from "../schemas/models.ts"
import { PROVIDER_METADATA_TYPES } from "../schemas/providers.ts"

type Bag = Record<string, any>
type KeyTest = (key: string) => boolean
const set = (list: readonly string[]) => new Set<string>(list)

const PROVIDER_RE = new RegExp(PROVIDER_PATTERN)
const MODES = set(MODEL_MODES)
const CAPABILITIES = set(MODEL_CAPABILITIES)
const INPUTS = set(MODEL_INPUT_MODALITIES)
const OUTPUTS = set(MODEL_OUTPUT_MODALITIES)
const RECORD_KEYS = set(MODEL_RECORD_KEYS)
const PRICING_KEYS = set(ADDITIONAL_PRICING_KEYS)
const SERVICE_KEYS = set(SERVICE_PRICING_KEYS)
const SERVICE_RE = new RegExp(SERVICE_TIER_PATTERN)
const TEXT_COLUMNS = set(TEXT_RATE_KEYS)
const UNIT_RATES = set(UNIT_RATE_KEYS)
const IMAGE_TOKENS = set(IMAGE_TOKEN_KEYS)
const QUALITIES = set(IMAGE_QUALITIES)
const COMPARISONS = set(CONTEXT_TIER_COMPARISONS)
const MULTIPLIERS = set(MULTIPLIER_KEYS)

const tierRate: KeyTest = k => parseTokenRate(k) !== undefined
const anyRate: KeyTest = k => tierRate(k) || UNIT_RATES.has(k)
const standardRate: KeyTest = k => anyRate(k) && !TEXT_COLUMNS.has(k)
const tool: KeyTest = k => parseToolKey(k) !== undefined
const among = (keys: Set<string>): KeyTest => k => keys.has(k)
/** Text-token keys: a block that has one needs `input` (and `output` for text models), and tiers never lower them. */
const textRate: KeyTest = k => {
  const rate = parseTokenRate(k)
  return rate !== undefined && rate.medium === undefined
}

/** Price keys that need a modality, beyond the media parsed from token-rate keys: [direction, modality]. */
const IMAGE_NEEDS: Record<string, ["input" | "output", string]> = {
  input_image: ["input", "image"],
  input_image_tokens_price_per_million: ["input", "image"],
  cached_input_image_tokens_price_per_million: ["input", "image"],
  output_image_tokens_price_per_million: ["output", "image"],
}
function needs(key: string): ["input" | "output", string] | undefined {
  const rate = parseTokenRate(key)
  if (rate?.medium) return [rate.meter === "output" ? "output" : "input", rate.medium]
  return IMAGE_NEEDS[key]
}

/**
 * Explain a key that the grammar rejects only because its duration is over 59
 * minutes. The grammar (DURATION_PATTERN) decides; this only words the error.
 */
function durationHint(path: string, key: string, allowed: KeyTest): string | undefined {
  const minutes = /_([1-9]\d*)m$/.exec(key)
  if (!minutes || Number(minutes[1]) < 60 || !allowed(key.replace(/_[1-9]\d*m$/, "_1h"))) return undefined
  const n = Number(minutes[1])
  return n % 60 === 0
    ? `${path}.${key} must write ${n}m as ${n / 60}h`
    : `${path}.${key}: a duration is 1 to 59 minutes or a whole number of hours`
}

const DECIMAL_RE = new RegExp(DECIMAL_PATTERN, "u")
const HTTPS_URL_RE = new RegExp(HTTPS_URL_PATTERN, "u")
const RATIO_RE = new RegExp(RATIO_PATTERN, "u")
const decimal = (v: unknown): v is string => typeof v === "string" && DECIMAL_RE.test(v)
const int = (v: unknown, min: number): v is number =>
  Number.isInteger(v) && (v as number) >= min && (v as number) <= INT32_MAX
const text = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0
const has = (m: Bag, direction: "input" | "output", modality: string) =>
  Array.isArray(m.modalities?.[direction]) && m.modalities[direction].includes(modality)

const httpsUrl = (v: unknown): v is string => typeof v === "string" && HTTPS_URL_RE.test(v) && URL.canParse(v)

// =============================================================================
// PRICING
// =============================================================================

/** Check a closed, nonempty map of prices. Returns false when `value` is not one. */
function priceMap(
  m: Bag,
  path: string,
  value: unknown,
  allowed: KeyTest,
  errors: string[],
  misplaced: (key: string) => string | undefined = () => undefined,
  nullable = true,
): value is Bag {
  if (!object(value) || !Object.keys(value).length) {
    errors.push(`${path} must be a nonempty object`)
    return false
  }
  for (const [k, v] of Object.entries(value)) {
    if (!allowed(k)) {
      errors.push(misplaced(k) ?? durationHint(path, k, allowed) ?? `unknown key ${path}.${k}`)
      continue
    }
    if (nullable ? v !== null && !decimal(v) : !decimal(v))
      errors.push(`${path}.${k} must be a decimal string${nullable ? " or null" : ""}`)
    const need = needs(k)
    if (need && !has(m, ...need)) errors.push(`${path}.${k} requires modalities.${need[0]} to include ${need[1]}`)
  }
  return true
}

function requireTextPair(m: Bag, path: string, rates: Bag, errors: string[]): void {
  if (!Object.keys(rates).some(textRate)) return
  if (!("input" in rates)) errors.push(`${path}.input is missing`)
  // Embedding-only models publish no output rate.
  const textOutput = !Array.isArray(m.modalities?.output) || m.modalities.output.includes("text")
  if (textOutput && !("output" in rates)) errors.push(`${path}.output is missing`)
}

/** Billing treats a `null` Standard image price as $0, so Standard omits an unpublished one instead. */
const BILLED_NULL = "is read by billing, which treats null as $0; omit it instead"

function imageGeneration(m: Bag, path: string, value: unknown, standard: boolean, errors: string[]): void {
  if (!has(m, "output", "image")) errors.push(`${path} requires modalities.output to include image`)
  if (!object(value) || !Object.keys(value).length) {
    errors.push(`${path} must be a nonempty quality/size table`)
    return
  }
  for (const [quality, sizes] of Object.entries(value)) {
    if (!QUALITIES.has(quality)) errors.push(`${path}.${quality} is not one of ${IMAGE_QUALITIES.join(", ")}`)
    if (!object(sizes) || !Object.keys(sizes).length) {
      errors.push(`${path}.${quality} must be a nonempty size table`)
      continue
    }
    for (const [size, v] of Object.entries(sizes)) {
      if (!size.trim()) errors.push(`${path}.${quality} has an empty size`)
      if (v === null && standard) errors.push(`${path}.${quality}.${size} ${BILLED_NULL}`)
      else if (v !== null && !decimal(v)) errors.push(`${path}.${quality}.${size} must be a decimal string or null`)
    }
  }
}

/** Returns whether any tier publishes a numeric rate. */
function contextTiers(m: Bag, path: string, tiers: unknown, base: Map<string, Price>, errors: string[]): boolean {
  if (!Array.isArray(tiers) || !tiers.length) {
    errors.push(`${path} must be a nonempty array`)
    return false
  }
  const ceiling = m.limits?.max_input_tokens ?? m.contextWindow
  if (!int(ceiling, 1)) errors.push(`${path} needs an input ceiling (limits.max_input_tokens or contextWindow)`)

  let prior = base
  let previousStart = 0
  let numeric = false
  tiers.forEach((tier, i) => {
    const tp = `${path}[${i}]`
    if (!object(tier)) return void errors.push(`${tp} must be an object`)
    for (const k of Object.keys(tier))
      if (k !== "threshold" && k !== "comparison" && k !== "rates") errors.push(`unknown key ${tp}.${k}`)
    if (!COMPARISONS.has(tier.comparison)) errors.push(`${tp}.comparison must be gt or gte`)
    if (!int(tier.threshold, 1)) errors.push(`${tp}.threshold must be a positive integer`)
    else if (COMPARISONS.has(tier.comparison)) {
      // The first prompt size the tier prices: gt t starts at t + 1 tokens, gte t at t.
      const start = tier.comparison === "gt" ? tier.threshold + 1 : tier.threshold
      const bracket = `${tp} (${tier.comparison} ${tier.threshold}) starts at ${start} tokens`
      if (start <= previousStart) errors.push(`${bracket}, not after the previous tier's start at ${previousStart}`)
      previousStart = start
      if (int(ceiling, 1) && start > ceiling) errors.push(`${bracket}, which is not reachable; input caps at ${ceiling}`)
    }

    const rates = tier.rates
    const misplaced = (k: string) => (anyRate(k) ? `${tp}.rates.${k} does not vary by context length` : undefined)
    if (!priceMap(m, `${tp}.rates`, rates, tierRate, errors, misplaced)) return
    requireTextPair(m, `${tp}.rates`, rates, errors)
    for (const [k, previous] of prior)
      if (decimal(previous) && !(k in rates)) errors.push(`${tp}.rates.${k} must be restated (tiers are self-contained)`)

    const next = new Map<string, Price>()
    for (const [k, v] of Object.entries(rates)) {
      if (!tierRate(k) || (v !== null && !decimal(v))) continue
      if (v !== null) {
        numeric = true
        const previous = prior.get(k)
        if (!decimal(previous)) errors.push(`${tp}.rates.${k} needs a published base or prior-tier rate`)
        else if (textRate(k) && Number(v) < Number(previous))
          errors.push(`${tp}.rates.${k} ${v} is below the prior rate ${previous}`)
      }
      next.set(k, v)
    }
    prior = next
  })
  return numeric
}

/** Standard (empty prefix) or one service tier: `rates`, `image_tokens`, `image_generation`, `context_tiers`. */
function pricingSection(
  m: Bag,
  prefix: string,
  block: Bag,
  base: Map<string, Price>,
  tiers: { any: boolean; numeric: boolean },
  errors: string[],
): void {
  const standard = prefix === ""
  const allowed = standard ? standardRate : anyRate
  const misplaced = (k: string) =>
    standard && TEXT_COLUMNS.has(k)
      ? `rates.${k} belongs in the top-level ${TOP_LEVEL_PRICE_COLUMNS[k as keyof typeof TOP_LEVEL_PRICE_COLUMNS]} column`
      : undefined
  if ("rates" in block && priceMap(m, `${prefix}rates`, block.rates, allowed, errors, misplaced)) {
    if (!standard) requireTextPair(m, `${prefix}rates`, block.rates, errors)
    for (const [k, v] of Object.entries(block.rates))
      if (allowed(k) && tierRate(k) && (v === null || decimal(v))) base.set(k, v)
  }
  if ("image_tokens" in block && priceMap(m, `${prefix}image_tokens`, block.image_tokens, among(IMAGE_TOKENS), errors))
    for (const k of BILLED_IMAGE_TOKEN_KEYS)
      if (standard && block.image_tokens[k] === null) errors.push(`image_tokens.${k} ${BILLED_NULL}`)
  if ("image_generation" in block)
    imageGeneration(m, `${prefix}image_generation`, block.image_generation, standard, errors)
  if ("context_tiers" in block) {
    tiers.any = true
    if (contextTiers(m, `${prefix}context_tiers`, block.context_tiers, base, errors)) tiers.numeric = true
  }
}

/** Structural pricing checks. They do not establish provider support or verify sources. */
export function pricingErrors(m: unknown): string[] {
  if (!object(m)) return ["model must be an object"]
  const errors: string[] = []
  for (const column of Object.values(TOP_LEVEL_PRICE_COLUMNS))
    if (m[column] != null && !decimal(m[column])) errors.push(`${column} must be a decimal string or null`)

  const p = m.additionalPricePerMillion
  if (p === undefined) return errors
  if (!object(p)) return [...errors, "additionalPricePerMillion must be an object"]
  if (!Object.keys(p).length) errors.push("additionalPricePerMillion must be omitted when empty")
  for (const k of Object.keys(p)) if (!PRICING_KEYS.has(k)) errors.push(`unknown key additionalPricePerMillion.${k}`)

  const tiers = { any: false, numeric: false }
  const base = new Map<string, Price>()
  for (const [k, column] of Object.entries(TOP_LEVEL_PRICE_COLUMNS))
    if (m[column] === null || decimal(m[column])) base.set(k, m[column])
  pricingSection(m, "", p, base, tiers, errors)

  if ("services" in p) {
    if (!object(p.services) || !Object.keys(p.services).length) errors.push("services must be a nonempty object")
    else
      for (const [tier, service] of Object.entries(p.services)) {
        const sp = `services.${tier}`
        if (!SERVICE_RE.test(tier)) {
          errors.push(durationHint("services", tier, k => SERVICE_RE.test(k)) ?? `unknown service tier ${tier}`)
          continue
        }
        if (!object(service) || !["rates", "image_tokens", "image_generation"].some(k => k in service)) {
          errors.push(`${sp} needs rates, image_tokens, or image_generation`)
          continue
        }
        for (const k of Object.keys(service)) if (!SERVICE_KEYS.has(k)) errors.push(`unknown key ${sp}.${k}`)
        const hasTiersWithoutRates = "context_tiers" in service && !("rates" in service)
        if (hasTiersWithoutRates) errors.push(`${sp}.context_tiers requires ${sp}.rates`)
        const section = hasTiersWithoutRates
          ? Object.fromEntries(Object.entries(service).filter(([k]) => k !== "context_tiers"))
          : service
        pricingSection(m, `${sp}.`, section, new Map(), tiers, errors)
      }
  }
  if ("tools" in p) priceMap(m, "tools", p.tools, tool, errors)
  if ("multipliers" in p && priceMap(m, "multipliers", p.multipliers, among(MULTIPLIERS), errors, undefined, false))
    for (const [k, v] of Object.entries(p.multipliers))
      if (MULTIPLIERS.has(k) && decimal(v) && (Number(v) < 1 || Number(v) > MAX_MULTIPLIER))
        errors.push(`multipliers.${k} ${v} is outside [1, ${MAX_MULTIPLIER}]`)

  if (tiers.any && !tiers.numeric) errors.push("context_tiers must publish at least one numeric rate on the model")
  return errors
}

// =============================================================================
// RECORD, LIMITS, METADATA
// =============================================================================

const KIND_CHECKS = {
  positive: v => (int(v, 1) ? undefined : `must be an integer from 1 to ${INT32_MAX}`),
  nonnegative: v => (int(v, 0) ? undefined : `must be an integer from 0 to ${INT32_MAX}`),
  dimensions: v =>
    !Array.isArray(v) || !v.length || !v.every(x => int(x, 1))
      ? "must be a nonempty array of positive integers"
      : new Set(v).size !== v.length
        ? "contains duplicate entries"
        : undefined,
  ratio: v => (typeof v === "string" && RATIO_RE.test(v) ? undefined : "must be N:M with positive integers N and M"),
  text: v => (text(v) ? undefined : "must be a nonempty string"),
  string: v => (typeof v === "string" ? undefined : "must be a string"),
  url: v => (httpsUrl(v) ? undefined : "must be an https:// URL"),
  date: v => (isCalendarDate(v) ? undefined : "must be a valid YYYY-MM-DD calendar date"),
  bool: v => (typeof v === "boolean" ? undefined : "must be a boolean"),
  list: v =>
    !Array.isArray(v) || !v.length || !v.every(text)
      ? "must be a nonempty array of nonempty strings"
      : new Set(v).size !== v.length
        ? "contains duplicate entries"
        : undefined,
  options: v =>
    object(v) &&
    Object.keys(v).length &&
    Object.entries(v).every(([k, a]) => text(k) && Array.isArray(a) && a.length && a.every(text) && new Set(a).size === a.length)
      ? undefined
      : "must map nonempty option names to nonempty arrays of unique nonempty strings",
  autofallback: v => (v === "autofallback" ? undefined : 'must be "autofallback"'),
} satisfies Record<FieldKind, (v: unknown) => string | undefined>

/** Check a closed object whose keys each have a value kind. Returns false when `value` is not an object. */
function fieldErrors(path: string, value: unknown, fields: Record<string, FieldKind>, errors: string[]): value is Bag {
  if (!object(value)) {
    errors.push(`${path} must be an object`)
    return false
  }
  for (const [k, v] of Object.entries(value)) {
    if (!Object.hasOwn(fields, k)) errors.push(`unknown key ${path}.${k}`)
    else {
      const problem = KIND_CHECKS[fields[k]](v)
      if (problem) errors.push(`${path}.${k} ${problem}`)
    }
  }
  return true
}

function listErrors(path: string, value: unknown, allowed: Set<string>, errors: string[]): void {
  if (!Array.isArray(value)) return void errors.push(`${path} must be an array`)
  const seen = new Set<unknown>()
  for (const item of value) {
    if (typeof item !== "string" || !allowed.has(item)) errors.push(`unknown ${path} value ${JSON.stringify(item)}`)
    else if (seen.has(item)) errors.push(`duplicate ${path} value ${item}`)
    seen.add(item)
  }
}

/** `minimum ≤ default ≤ maximum` for each range subject with two or more bounds present. */
function rangeErrors(limits: Bag, errors: string[]): void {
  const subjects = new Map<string, Bag>()
  for (const [k, v] of Object.entries(limits)) {
    const match = /^(.+)_(minimum|default|maximum)$/.exec(k)
    if (match && Number.isInteger(v)) (subjects.get(match[1]) ?? subjects.set(match[1], {}).get(match[1])!)[match[2]] = v
  }
  for (const [subject, bounds] of subjects) {
    const present = RANGE_BOUNDS.filter(b => b in bounds)
    for (let i = 1; i < present.length; i++)
      if (bounds[present[i - 1]] > bounds[present[i]])
        errors.push(
          `limits.${subject}_${present[i - 1]} ${bounds[present[i - 1]]} exceeds limits.${subject}_${present[i]} ${bounds[present[i]]}`,
        )
  }
}

/** Structural record checks, excluding pricing and policy. */
export function recordErrors(m: unknown, expectedProvider?: string): string[] {
  if (!object(m)) return ["model must be an object"]
  const errors: string[] = []
  for (const k of Object.keys(m)) if (!RECORD_KEYS.has(k)) errors.push(`unknown record field ${k}`)

  if (!text(m.model)) errors.push("model must be a nonempty string")
  if (typeof m.provider !== "string" || !PROVIDER_RE.test(m.provider))
    errors.push(`provider ${JSON.stringify(m.provider)} must match ${PROVIDER_PATTERN}`)
  else if (expectedProvider && m.provider !== expectedProvider)
    errors.push(`provider ${m.provider} does not match catalog file ${expectedProvider}.json`)
  if (!MODES.has(m.mode)) errors.push(`mode ${JSON.stringify(m.mode)} is not in MODEL_MODES`)
  if (typeof m.isEnabled !== "boolean") errors.push("isEnabled must be a boolean")
  for (const column of Object.values(TOP_LEVEL_PRICE_COLUMNS)) if (!(column in m)) errors.push(`${column} is required`)
  if (m.contextWindow !== null && !int(m.contextWindow, 1))
    errors.push(`contextWindow must be null or an integer from 1 to ${INT32_MAX}`)

  listErrors("capabilities", m.capabilities, CAPABILITIES, errors)
  if (!object(m.modalities)) errors.push("modalities must be an object")
  else {
    for (const k of Object.keys(m.modalities)) if (k !== "input" && k !== "output") errors.push(`unknown key modalities.${k}`)
    listErrors("modalities.input", m.modalities.input, INPUTS, errors)
    listErrors("modalities.output", m.modalities.output, OUTPUTS, errors)
  }

  if (!Array.isArray(m.backendUrls)) errors.push("backendUrls must be an array")
  else {
    if (m.isEnabled !== false && !m.backendUrls.length) errors.push("backendUrls must list at least one URL on an enabled record")
    const seen = new Set<unknown>()
    for (const url of m.backendUrls) {
      if (!httpsUrl(url)) errors.push(`backendUrls entry ${JSON.stringify(url)} must be an https:// URL`)
      else if (seen.has(url)) errors.push(`duplicate backendUrls entry ${url}`)
      seen.add(url)
    }
  }

  if ("limits" in m && fieldErrors("limits", m.limits, LIMIT_FIELDS, errors)) {
    const { max_input_tokens: maxInput } = m.limits
    if (!Object.keys(m.limits).length) errors.push("limits must be omitted when empty")
    if (int(maxInput, 1) && int(m.contextWindow, 1) && maxInput > m.contextWindow)
      errors.push(`limits.max_input_tokens ${maxInput} exceeds contextWindow ${m.contextWindow}`)
    rangeErrors(m.limits, errors)
  }

  if (fieldErrors("metadata", m.metadata, METADATA_FIELDS, errors)) {
    const md = m.metadata
    for (const k of REQUIRED_METADATA) if (!(k in md)) errors.push(`metadata.${k} is required`)
    if (isCalendarDate(md.deprecated_date) && isCalendarDate(md.retirement_date) && md.deprecated_date > md.retirement_date)
      errors.push(`metadata.deprecated_date ${md.deprecated_date} is after metadata.retirement_date ${md.retirement_date}`)
    if (("fallback_policies" in md) !== ("provider_override" in md))
      errors.push('metadata.provider_override "autofallback" and metadata.fallback_policies must appear together')
    if ("replaced_by" in md && md.deprecated !== true && !("retirement_date" in md))
      errors.push("metadata.replaced_by requires metadata.deprecated: true or metadata.retirement_date")
  }
  return errors
}

// =============================================================================
// FILES & CROSS-CATALOG
// =============================================================================

function envelopeErrors(doc: Bag, listKey: string, errors: string[]): void {
  for (const k of Object.keys(doc))
    if (k !== "version" && k !== "exportedAt" && k !== listKey) errors.push(`unknown top-level key ${k}`)
  if (doc.version !== CATALOG_ENVELOPE_VERSION) errors.push(`version must be ${JSON.stringify(CATALOG_ENVELOPE_VERSION)}`)
  if ("exportedAt" in doc && !isDateTime(doc.exportedAt))
    errors.push("exportedAt must be an RFC 3339 date-time with a time zone, e.g. 2026-12-03T00:00:00Z")
  if (!Array.isArray(doc[listKey])) errors.push(`${listKey} must be an array`)
}

/** Validate a catalog file envelope, per-file model uniqueness, and `metadata.replaced_by` targets and chains. */
export function catalogFileErrors(doc: unknown, expectedProvider: string): string[] {
  if (!object(doc)) return ["catalog document must be an object"]
  const errors: string[] = []
  envelopeErrors(doc, "models", errors)
  if (!Array.isArray(doc.models)) return errors
  const byModel = new Map<string, Bag>()
  for (const m of doc.models) {
    if (!object(m) || typeof m.model !== "string") continue
    if (byModel.has(m.model)) errors.push(`duplicate model identity ${expectedProvider}/${m.model}`)
    byModel.set(m.model, m)
  }
  for (const [model, m] of byModel) {
    const target = m.metadata?.replaced_by
    if (typeof target !== "string") continue
    const replacement = byModel.get(target)
    const retires = (r: Bag | undefined) => (isCalendarDate(r?.metadata?.retirement_date) ? r!.metadata.retirement_date : undefined)
    if (target === model) errors.push(`${model}: metadata.replaced_by names the model itself`)
    else if (!replacement) errors.push(`${model}: metadata.replaced_by ${target} is not a model in ${expectedProvider}.json`)
    else if (retires(m) && retires(replacement) && retires(replacement) <= retires(m))
      errors.push(`${model}: metadata.replaced_by ${target} retires on ${retires(replacement)}, not after ${retires(m)}`)
  }

  // A replaced_by chain must end at a model that has no replacement. A model
  // naming itself is reported above; this reports each longer cycle once.
  const inCycle = new Set<string>()
  for (const start of byModel.keys()) {
    const chain: string[] = []
    let current: string | undefined = start
    while (current !== undefined && !chain.includes(current) && !inCycle.has(current)) {
      chain.push(current)
      const next: unknown = byModel.get(current)?.metadata?.replaced_by
      current = typeof next === "string" && byModel.has(next) ? next : undefined
    }
    if (current === undefined || inCycle.has(current)) continue
    const cycle = chain.slice(chain.indexOf(current))
    for (const model of cycle) inCycle.add(model)
    if (cycle.length > 1) errors.push(`${cycle[0]}: metadata.replaced_by forms a cycle ${[...cycle, cycle[0]].join(" -> ")}`)
  }
  return errors
}

const PROVIDER_KEYS = set(["name", "displayName", "apiBaseUrl", "authType", "metadata", "isEnabled", "createdAt", "updatedAt"])

/** Validate `providers.json`: envelope, entries, and the metadata types the router reads. Its names are the catalog file set. */
export function providersFileErrors(doc: unknown): string[] {
  if (!object(doc)) return ["providers document must be an object"]
  const errors: string[] = []
  envelopeErrors(doc, "providers", errors)
  if (!Array.isArray(doc.providers)) return errors
  if (!doc.providers.length) errors.push("providers must be a nonempty array")

  const seen = new Set<string>()
  doc.providers.forEach((p: unknown, i: number) => {
    const label = `providers[${i}]`
    if (!object(p)) return void errors.push(`${label} must be an object`)
    for (const k of Object.keys(p)) if (!PROVIDER_KEYS.has(k)) errors.push(`unknown provider field ${label}.${k}`)
    if (typeof p.name !== "string" || !PROVIDER_RE.test(p.name))
      errors.push(`${label}.name ${JSON.stringify(p.name)} must match ${PROVIDER_PATTERN}`)
    else if (seen.has(p.name)) errors.push(`duplicate provider ${p.name}`)
    else seen.add(p.name)
    if (typeof p.isEnabled !== "boolean") errors.push(`${label}.isEnabled must be a boolean`)
    if (!httpsUrl(p.apiBaseUrl))
      errors.push(`${label}.apiBaseUrl ${p.apiBaseUrl === undefined ? "is required" : "must be an https:// URL"}`)
    for (const k of ["displayName", "authType"])
      if (p[k] != null && !text(p[k])) errors.push(`${label}.${k} must be a nonempty string or null`)
    for (const k of ["createdAt", "updatedAt"])
      if (p[k] != null && !isDateTime(p[k]))
        errors.push(`${label}.${k} must be null or an RFC 3339 date-time with a time zone, e.g. 2026-12-03T00:00:00Z`)
    if (p.metadata == null) return
    if (!object(p.metadata)) return void errors.push(`${label}.metadata must be an object or null`)
    for (const [k, type] of Object.entries(PROVIDER_METADATA_TYPES)) {
      if (!(k in p.metadata)) continue
      const v = p.metadata[k]
      const ok = type === "string[]" ? Array.isArray(v) && v.every(s => typeof s === "string") : typeof v === type
      if (!ok) errors.push(`${label}.metadata.${k} must be ${type === "string[]" ? "an array of strings" : `a ${type}`}`)
    }
  })
  return errors
}

/** The provider names registered in a `providers.json` document. */
export function providerNames(doc: unknown): string[] {
  if (!object(doc) || !Array.isArray(doc.providers)) return []
  return [...new Set(doc.providers.map((p: Bag) => p?.name).filter((n: unknown) => typeof n === "string" && PROVIDER_RE.test(n)))] as string[]
}

/** Every root `*.json` file other than `providers.json` must be a registered provider's catalog. */
export function orphanFileErrors(files: readonly string[], providers: readonly string[]): string[] {
  const registered = new Set(providers.map(p => `${p}.json`))
  return files
    .filter(f => f.endsWith(".json") && f !== "providers.json" && !registered.has(f))
    .map(f => `${f}: catalog file is not registered in providers.json`)
}

/** Every provider in `providers.json` must have its `<name>.json` catalog beside it; readers fetch it by that name. */
export function missingFileErrors(files: readonly string[], providers: readonly string[]): string[] {
  const present = new Set(files)
  return providers
    .filter(p => !present.has(`${p}.json`))
    .map(p => `${p}.json: providers.json lists provider ${p}, but its catalog file does not exist`)
}

/**
 * Each `metadata.fallback_policies` entry must be the `<provider>/<model>` of
 * another catalog record, and an enabled record's entries must be enabled.
 * `allModels` is keyed by `<provider>/<model>`. This checks the catalogs only,
 * not how a reader resolves the name.
 */
export function crossCatalogErrors(allModels: Map<string, any>): string[] {
  const errors: string[] = []
  for (const [id, m] of allModels) {
    const policies = m?.metadata?.fallback_policies
    if (!Array.isArray(policies)) continue
    for (const target of policies) {
      const targetModel = allModels.get(target)
      if (target === id) errors.push(`${id}: metadata.fallback_policies lists the record itself`)
      else if (!targetModel) errors.push(`${id}: metadata.fallback_policies entry ${target} is not the <provider>/<model> of a catalog record`)
      else if (m.isEnabled !== false && targetModel.isEnabled === false)
        errors.push(`${id}: metadata.fallback_policies entry ${target} is disabled, but this record is enabled`)
    }
  }
  return errors
}

/**
 * Duplicate object keys in a JSON text, which `JSON.parse` would resolve
 * silently to the last value. Each error names the line, the key, and the
 * path of the object holding it. Call it only on text that `JSON.parse` accepts.
 */
export function duplicateKeyErrors(source: string): string[] {
  type Frame = { path: string; keys?: Set<string>; key?: string; index: number; expectKey: boolean }
  const errors: string[] = []
  const stack: Frame[] = []
  let line = 1
  const childPath = () => {
    const top = stack.at(-1)
    if (!top) return ""
    if (!top.keys) return `${top.path}[${top.index}]`
    return top.path ? `${top.path}.${top.key}` : top.key!
  }
  for (let i = 0; i < source.length; i++) {
    const c = source[i]
    const top = stack.at(-1)
    if (c === "\n") line++
    else if (c === "{") stack.push({ path: childPath(), keys: new Set(), index: 0, expectKey: true })
    else if (c === "[") stack.push({ path: childPath(), index: 0, expectKey: false })
    else if (c === "}" || c === "]") stack.pop()
    else if (c === "," && top?.keys) top.expectKey = true
    else if (c === "," && top) top.index++
    else if (c === ":" && top) top.expectKey = false
    else if (c === '"') {
      let end = i + 1
      while (end < source.length && source[end] !== '"') end += source[end] === "\\" ? 2 : 1
      if (end >= source.length) break
      if (top?.keys && top.expectKey) {
        const key: string = JSON.parse(source.slice(i, end + 1))
        if (top.keys.has(key))
          errors.push(`line ${line}: duplicate key ${JSON.stringify(key)} ${top.path ? `in ${top.path}` : "at the top level"}`)
        top.keys.add(key)
        top.key = key
      }
      i = end
    }
  }
  return errors
}

if (import.meta.main) {
  let bad = 0
  const report = (error: string) => {
    console.error(error)
    bad++
  }
  const asOf = new Date().toISOString().slice(0, 10)
  const allModels = new Map<string, any>()

  /** Parse a JSON file and report its duplicate keys, which JSON.parse hides. */
  const readJson = (file: string) => {
    const source = readFileSync(file, "utf8")
    const doc = JSON.parse(source)
    for (const error of duplicateKeyErrors(source)) report(`${file}: ${error}`)
    return doc
  }

  let providers: string[] = []
  try {
    const doc = readJson("providers.json")
    for (const error of providersFileErrors(doc)) report(`providers.json: ${error}`)
    providers = providerNames(doc)
  } catch (error) {
    report(`providers.json: ${error instanceof Error ? error.message : error}`)
  }
  const files = readdirSync(".")
  for (const error of orphanFileErrors(files, providers)) report(error)
  for (const error of missingFileErrors(files, providers)) report(error)

  for (const provider of providers) {
    const file = `${provider}.json`
    if (!files.includes(file)) continue
    try {
      const doc = readJson(file)
      for (const error of catalogFileErrors(doc, provider)) report(`${file}: ${error}`)
      if (!Array.isArray(doc?.models)) continue
      for (const m of doc.models) {
        if (object(m) && typeof m.model === "string") allModels.set(`${provider}/${m.model}`, m)
        const errors = new Set([...recordErrors(m, provider), ...pricingErrors(m), ...catalogErrors(m, asOf)])
        for (const error of errors) report(`${file}:${m?.model}: ${error}`)
      }
    } catch (error) {
      report(`${file}: ${error instanceof Error ? error.message : error}`)
    }
  }

  for (const error of crossCatalogErrors(allModels)) report(error)
  console.log(bad ? `${bad} violation(s)` : "ok")
  process.exit(bad ? 1 : 0)
}
