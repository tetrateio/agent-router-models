// Generate schemas/catalog.schema.json from the tables in schemas/models.ts.
//   bun scripts/generate-schema.ts          write the file
//   bun scripts/generate-schema.ts --check  fail if the file is stale (CI)
// The JSON Schema covers structure and the single-record rules a schema can
// state; cross-field, cross-record, and policy rules live in validate-catalogs.ts
// and catalog-policy.ts. check.ts validates every catalog against it with ajv.
import { readFileSync, writeFileSync } from "node:fs"
import {
  CATALOG_ENVELOPE_VERSION,
  CONTEXT_TIER_COMPARISONS,
  DATE_PATTERN,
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
  MULTIPLIER_KEYS,
  PROVIDER_PATTERN,
  RATIO_PATTERN,
  REQUIRED_METADATA,
  SERVICE_TIER_PATTERN,
  TEXT_RATE_KEYS,
  TOKEN_RATE_PATTERN,
  TOOL_KEY_PATTERN,
  TOP_LEVEL_PRICE_COLUMNS,
  UNIT_RATE_KEYS,
  type FieldKind,
} from "../schemas/models.ts"

const ref = (name: string) => ({ $ref: `#/$defs/${name}` })
const nullable = (schema: object) => ({ oneOf: [{ type: "null" }, schema] })
const enumOf = (values: readonly string[]) => ({ type: "string", enum: [...values] })
const uniqueOf = (items: object) => ({ type: "array", uniqueItems: true, items })
const integer = (minimum: number) => ({ type: "integer", minimum, maximum: INT32_MAX })
const nonemptyText = { type: "string", minLength: 1, pattern: "\\S" }

/** A closed, nonempty object whose listed keys all share one value schema. */
const closedMap = (keys: readonly string[], value: object) => ({
  type: "object",
  minProperties: 1,
  additionalProperties: false,
  properties: Object.fromEntries(keys.map(k => [k, value])),
})

/** A closed, nonempty object whose keys match a grammar (plus any listed keys); all share one value schema. */
const grammarMap = (pattern: string, value: object, keys: readonly string[] = []) => ({
  ...closedMap(keys, value),
  patternProperties: { [pattern]: value },
})

const KIND_SCHEMAS = {
  positive: integer(1),
  nonnegative: integer(0),
  dimensions: { ...uniqueOf(integer(1)), minItems: 1 },
  ratio: { type: "string", pattern: RATIO_PATTERN },
  text: nonemptyText,
  string: { type: "string" },
  url: { type: "string", pattern: HTTPS_URL_PATTERN },
  date: ref("IsoDate"),
  bool: { type: "boolean" },
  list: { ...uniqueOf(nonemptyText), minItems: 1 },
  options: {
    type: "object",
    minProperties: 1,
    propertyNames: nonemptyText,
    additionalProperties: { ...uniqueOf(nonemptyText), minItems: 1 },
  },
  autofallback: { const: "autofallback" },
} satisfies Record<FieldKind, object>
const fieldProperties = (fields: Record<string, FieldKind>) =>
  Object.fromEntries(Object.entries(fields).map(([k, kind]) => [k, KIND_SCHEMAS[kind]]))

const tiers = {
  type: "array",
  minItems: 1,
  items: ref("ContextTier"),
  $comment:
    "Each tier starts above the one before it and no later than the input ceiling: gt t starts at t + 1 tokens, gte t at t.",
}
const rates = grammarMap(TOKEN_RATE_PATTERN, ref("Price"), UNIT_RATE_KEYS)

export function buildCatalogSchema() {
  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    $id: "https://raw.githubusercontent.com/tetrateio/agent-router-models/main/schemas/catalog.schema.json",
    title: "Agent Router Model Catalog",
    description:
      "Generated from schemas/models.ts by scripts/generate-schema.ts. Structure and single-record rules; " +
      "scripts/validate-catalogs.ts adds cross-field and cross-record rules. See docs/schema.md.",
    type: "object",
    required: ["version", "models"],
    additionalProperties: false,
    properties: {
      version: { const: CATALOG_ENVELOPE_VERSION },
      exportedAt: { type: "string", format: "date-time" },
      models: { type: "array", items: ref("ExtractedModel") },
    },
    $defs: {
      Decimal: { type: "string", pattern: DECIMAL_PATTERN },
      Price: nullable(ref("Decimal")),
      IsoDate: { type: "string", pattern: DATE_PATTERN, format: "date" },
      ImageTokenPricing: closedMap(IMAGE_TOKEN_KEYS, ref("Price")),
      ImageGenerationPricing: closedMap(IMAGE_QUALITIES, {
        type: "object",
        minProperties: 1,
        propertyNames: { pattern: "\\S" },
        additionalProperties: ref("Price"),
      }),
      ContextTier: {
        type: "object",
        required: ["threshold", "comparison", "rates"],
        additionalProperties: false,
        properties: {
          threshold: integer(1),
          comparison: enumOf(CONTEXT_TIER_COMPARISONS),
          rates: grammarMap(TOKEN_RATE_PATTERN, ref("Price")),
        },
      },
      ServicePricing: {
        type: "object",
        minProperties: 1,
        additionalProperties: false,
        properties: {
          rates,
          image_tokens: ref("ImageTokenPricing"),
          image_generation: ref("ImageGenerationPricing"),
          context_tiers: tiers,
        },
      },
      AdditionalPricing: {
        type: "object",
        minProperties: 1,
        additionalProperties: false,
        properties: {
          rates: { ...rates, propertyNames: { not: enumOf(TEXT_RATE_KEYS) } },
          image_tokens: ref("ImageTokenPricing"),
          image_generation: ref("ImageGenerationPricing"),
          context_tiers: tiers,
          services: grammarMap(SERVICE_TIER_PATTERN, ref("ServicePricing")),
          tools: grammarMap(TOOL_KEY_PATTERN, ref("Price")),
          multipliers: closedMap(MULTIPLIER_KEYS, ref("Decimal")),
        },
        $comment:
          `Multipliers are decimal strings in [1, ${MAX_MULTIPLIER}]. Standard image_generation prices and ` +
          "image_tokens input and output prices are never null (billing treats null as $0); omit them instead.",
      },
      ExtractedModel: {
        type: "object",
        required: [
          "model",
          "provider",
          "mode",
          "isEnabled",
          ...Object.values(TOP_LEVEL_PRICE_COLUMNS),
          "contextWindow",
          "capabilities",
          "modalities",
          "backendUrls",
          "metadata",
        ],
        additionalProperties: false,
        properties: {
          model: nonemptyText,
          provider: { type: "string", pattern: PROVIDER_PATTERN },
          mode: enumOf(MODEL_MODES),
          isEnabled: { type: "boolean" },
          ...Object.fromEntries(Object.values(TOP_LEVEL_PRICE_COLUMNS).map(c => [c, ref("Price")])),
          additionalPricePerMillion: ref("AdditionalPricing"),
          contextWindow: nullable(integer(1)),
          capabilities: uniqueOf(enumOf(MODEL_CAPABILITIES)),
          modalities: {
            type: "object",
            required: ["input", "output"],
            additionalProperties: false,
            properties: {
              input: uniqueOf(enumOf(MODEL_INPUT_MODALITIES)),
              output: uniqueOf(enumOf(MODEL_OUTPUT_MODALITIES)),
            },
          },
          backendUrls: uniqueOf(KIND_SCHEMAS.url),
          limits: { type: "object", minProperties: 1, additionalProperties: false, properties: fieldProperties(LIMIT_FIELDS) },
          metadata: {
            type: "object",
            required: [...REQUIRED_METADATA],
            additionalProperties: false,
            properties: fieldProperties(METADATA_FIELDS),
          },
        },
        if: { required: ["isEnabled"], properties: { isEnabled: { const: false } } },
        else: { properties: { backendUrls: { type: "array", minItems: 1 } } },
        $comment: "An enabled record lists at least one backend URL.",
      },
    },
  }
}

if (import.meta.main) {
  const outPath = "schemas/catalog.schema.json"
  const rendered = JSON.stringify(buildCatalogSchema(), null, 2) + "\n"
  if (process.argv.includes("--check")) {
    if (readFileSync(outPath, "utf8") !== rendered) {
      console.error(`${outPath} is out of date; run: bun scripts/generate-schema.ts`)
      process.exit(1)
    }
    console.log(`${outPath} is up to date`)
  } else {
    writeFileSync(outPath, rendered)
    console.log(`wrote ${outPath}`)
  }
}
