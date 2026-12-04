// Type-level contract checks. check.ts compiles this file with the rest: tsc -p scripts/tsconfig.json
import type {
  AdditionalPricing,
  ContextTier,
  ExtractedModel,
  ModelCatalogFile,
  ModelLimits,
  ModelMetadata,
} from "../schemas/models"
import type { Providers } from "../schemas/providers"

const valid: AdditionalPricing = {
  rates: { cache_write_1h: "0.2", cache_write_12h: "0.4", cache_storage_per_hour: "1", audio_input: "1", document_input: "1", input_image: null },
  image_tokens: {
    input_image_tokens_price_per_million: "8",
    output_image_tokens_price_per_million: "30",
    cached_input_image_tokens_price_per_million: "2",
  },
  image_generation: { low: { "1024x1024": "0.006" }, standard: { "1K": "0.04" } },
  context_tiers: [
    { threshold: 32000, comparison: "gt", rates: { input: "5", output: "15", cached_input: "1" } },
    { threshold: 128000, comparison: "gte", rates: { input: "6.25", output: "18.5", cached_input: null } },
  ],
  services: {
    batch: {
      rates: { input: "2", output: "6", video_input: "6", input_image: "0.0006" },
      image_tokens: { output_image_tokens_price_per_million: "15" },
      image_generation: { standard: { "1K": "0.067" } },
      context_tiers: [{ threshold: 32000, comparison: "gt", rates: { input: "4", output: "12" } }],
    },
    flex: { rates: { cache_storage_per_hour: "0.5" } },
    fast_mode: { rates: { input: "10", output: "60", cached_input: null } },
    priority: { rates: { input: "3.6", output: "21.6", audio_cached_input: null } },
    ultrafast: { rates: { input: "12", output: "60", cache_write_12h: "30" } },
    background_2h: { rates: { input: "1.4", output: "7" } },
  },
  tools: { web_search_per_thousand_queries: "14", file_search_per_thousand_calls: "0", code_execution_per_gib_hour: "0.09" },
  multipliers: { regional_processing_uplift: "1.1" },
}
const limits: ModelLimits = {
  max_input_tokens: 922000,
  max_request_size_mb: 128,
  num_inference_steps_minimum: 0,
  embedding_dimensions: [128, 256],
  max_long_edge_to_short_edge_ratio: "21:9",
}
const metadata: ModelMetadata = {
  display_name: "Example",
  description: "Example model",
  source_url: "https://example.com",
  provider_override: "autofallback",
  fallback_policies: ["vertexanthropic/example"],
  preview: true,
  deprecated: true,
  replaced_by: "example-2",
  options: { quality: ["low", "high"] },
}
const file: ModelCatalogFile = { version: "1.0", models: [] as ExtractedModel[] }
const providersFile: Providers = {
  version: "1.0",
  providers: [
    { name: "openai", apiBaseUrl: "https://api.openai.com/v1", isEnabled: true, metadata: { first_party: true, backend_schema: "openai" } },
  ],
}

// @ts-expect-error Prices are decimal strings, not numbers.
const numericPrice: AdditionalPricing = { tools: { web_search_per_thousand_calls: 10 } }
// @ts-expect-error Standard text rates belong in the top-level columns.
const standardInput: AdditionalPricing = { rates: { input: "1" } }
// @ts-expect-error Image-token rates live in image_tokens, not rates.
const imageInRates: AdditionalPricing = { rates: { image_output: "30" } }
// @ts-expect-error Per-image qualities are the five that billing uses.
const autoQuality: AdditionalPricing = { image_generation: { auto: { "1024x1024": "0.04" } } }
// @ts-expect-error Unit rates do not vary by context length.
const storageInTier: ContextTier = { threshold: 200000, comparison: "gt", rates: { cache_storage_per_hour: "1" } }
// @ts-expect-error Tiers always apply to the whole request; `application` is gone.
const applicationInTier: ContextTier = { threshold: 200000, comparison: "gt", application: "marginal", rates: { input: "2" } }
// @ts-expect-error `deferred` is not a service tier.
const deferred: AdditionalPricing = { services: { deferred: { rates: { input: "1" } } } }
// @ts-expect-error Video is input-only, so it has no output rate.
const videoOutput: AdditionalPricing = { rates: { video_output: "1" } }
// @ts-expect-error Tool keys name a tool from TOOLS, not a provider brand.
const brandedTool: AdditionalPricing = { tools: { grounding_google_search_per_thousand: "14" } }
// @ts-expect-error Tool keys need a unit from TOOL_UNITS.
const unitlessTool: AdditionalPricing = { tools: { web_search_per_thousand: "14" } }
// @ts-expect-error One regional multiplier; the provider's trigger is in schema.md.
const regionalBrand: AdditionalPricing = { multipliers: { inference_geo_us: "1.1" } }
// @ts-expect-error Multipliers are decimal strings, never null.
const nullMultiplier: AdditionalPricing = { multipliers: { regional_processing_uplift: null } }
// @ts-expect-error `background` needs a completion window.
const windowless: AdditionalPricing = { services: { background: { rates: { input: "1" } } } }
// @ts-expect-error Pricing has no catch-all.
const unknownPricing: AdditionalPricing = { invented_price: "1" }
// @ts-expect-error Limits are closed.
const unknownLimit: ModelLimits = { max_input_images: 3 }
// @ts-expect-error `launch_stage` is gone; use `preview` and `deprecated`.
const launchStage: ModelMetadata = { display_name: "X", description: "", source_url: "https://x.com", launch_stage: "ga" }
// @ts-expect-error The only provider override is "autofallback".
const override: ModelMetadata = { display_name: "X", description: "", source_url: "https://x.com", provider_override: "vertex" }
// @ts-expect-error display_name, description, and source_url are required.
const missingSource: ModelMetadata = { display_name: "X", description: "" }
// @ts-expect-error The router reads first_party as a boolean.
const stringFirstParty: Providers = { version: "1.0", providers: [{ name: "openai", apiBaseUrl: "https://api.openai.com/v1", isEnabled: true, metadata: { first_party: "true" } }] }
// @ts-expect-error Every provider has an apiBaseUrl.
const noBaseUrl: Providers = { version: "1.0", providers: [{ name: "openai", isEnabled: true }] }
// @ts-expect-error The envelope stays at version "1.0".
const badEnvelope: ModelCatalogFile = { version: "2.0", models: [] }

void [
  valid, limits, metadata, file, providersFile, numericPrice, standardInput, imageInRates, autoQuality,
  storageInTier, applicationInTier, deferred, videoOutput, brandedTool, unitlessTool, regionalBrand, nullMultiplier, windowless,
  unknownPricing, unknownLimit, launchStage, override, missingSource, stringFirstParty, noBaseUrl, badEnvelope,
]
