// Validator cases, shared by validate.test.ts (the runtime validator) and
// schema.test.ts (every case the validator accepts must also match the JSON Schema).
// Each case lists the exact errors expected: [] for valid input, otherwise every message.

type Bag = Record<string, any>
export type Expected = string | string[]
export type Case = [name: string, input: Bag, expected: Expected]

const tier = (threshold: number, rates: Bag, comparison = "gt") => ({ threshold, comparison, rates })
const withPrices = (additionalPricePerMillion: unknown) => ({ additionalPricePerMillion })
/** A text model with a 500k window and Standard text prices. */
const text = (additionalPricePerMillion: unknown, extra: Bag = {}) => ({
  inputTokensPricePerMillion: "2",
  outputTokensPricePerMillion: "6",
  contextWindow: 500000,
  additionalPricePerMillion,
  ...extra,
})
const ALL_MEDIA = { input: ["text", "audio", "image", "video"], output: ["text", "audio", "image"] }
const media = (additionalPricePerMillion: unknown, modalities: Bag = ALL_MEDIA) => ({
  modalities,
  contextWindow: 1048576,
  additionalPricePerMillion,
})
const BILLED_NULL = "is read by billing, which treats null as $0; omit it instead"
const HOURS = "a duration is 1 to 59 minutes or a whole number of hours"

/** pricingErrors(input). Valid inputs are merged onto RECORD for the schema test. */
export const PRICING_CASES: Case[] = [
  // Price representation
  ["decimal string and null prices", { inputTokensPricePerMillion: "2.500", outputTokensPricePerMillion: "0", cachedTokensPricePerMillion: null }, []],
  ["zero and fractions below one accepted", { inputTokensPricePerMillion: "0.5", outputTokensPricePerMillion: "0.000", cachingTokensPricePerMillion: "10" }, []],
  ["numeric top-level price rejected", { inputTokensPricePerMillion: 1 }, "inputTokensPricePerMillion must be a decimal string or null"],
  ["exponent price rejected", { inputTokensPricePerMillion: "1e9" }, "inputTokensPricePerMillion must be a decimal string or null"],
  ["leading-zero price rejected", { inputTokensPricePerMillion: "01.5" }, "inputTokensPricePerMillion must be a decimal string or null"],
  ["leading-zero integer price rejected", { outputTokensPricePerMillion: "007" }, "outputTokensPricePerMillion must be a decimal string or null"],
  ["numeric additional price rejected", withPrices({ tools: { web_search_per_thousand_calls: 10 } }), "tools.web_search_per_thousand_calls must be a decimal string or null"],
  ["negative additional price rejected", withPrices({ tools: { web_search_per_thousand_calls: "-1" } }), "tools.web_search_per_thousand_calls must be a decimal string or null"],
  ["empty additionalPricePerMillion rejected", withPrices({}), "additionalPricePerMillion must be omitted when empty"],
  ["array pricing rejected", withPrices([]), "additionalPricePerMillion must be an object"],
  ["null pricing rejected", withPrices(null), "additionalPricePerMillion must be an object"],
  ["unknown pricing section rejected", withPrices({ invented: "1" }), "unknown key additionalPricePerMillion.invented"],
  ["removed flat batch key rejected", withPrices({ batch_input_tokens_price_per_million: "1" }), "unknown key additionalPricePerMillion.batch_input_tokens_price_per_million"],

  // Standard rates and durations
  ["standard 1h cache and storage rates", withPrices({ rates: { cache_write_1h: "0.2", cache_storage_per_hour: "1" } }), []],
  ["any cache-write TTL is a parameter", withPrices({ rates: { cache_write_12h: "0.4", cache_write_24h: "0.6", cache_write_5m: "0.1", cache_write_59m: "0.2" } }), []],
  ["whole hours must be written in hours", withPrices({ rates: { cache_write_60m: "0.2" } }), "rates.cache_write_60m must write 60m as 1h"],
  ["a time over an hour that is not whole hours has no spelling", withPrices({ rates: { cache_write_90m: "0.2" } }), `rates.cache_write_90m: ${HOURS}`],
  ["zero TTL rejected", withPrices({ rates: { cache_write_0h: "0.2" } }), "unknown key rates.cache_write_0h"],
  ["day TTL rejected", withPrices({ rates: { cache_write_1d: "0.2" } }), "unknown key rates.cache_write_1d"],
  ["TTL on a meter other than cache_write rejected", withPrices({ rates: { cached_input_1h: "0.2" } }), "unknown key rates.cached_input_1h"],
  ["a minute count on another meter is only an unknown key", withPrices({ rates: { cached_input_120m: "0.2" } }), "unknown key rates.cached_input_120m"],
  ["text keys belong in top-level columns", withPrices({ rates: { input: "2" } }), "rates.input belongs in the top-level inputTokensPricePerMillion column"],
  ["empty rates rejected", withPrices({ rates: {} }), "rates must be a nonempty object"],
  ["removed rates.image_input rejected", media({ rates: { image_input: "1" } }), "unknown key rates.image_input"],

  // Image tokens and per-image tables (read by billing)
  ["image_tokens accepted", media({ image_tokens: { input_image_tokens_price_per_million: "8", output_image_tokens_price_per_million: "30", cached_input_image_tokens_price_per_million: null } }), []],
  ["service image_tokens accepted", media({ services: { batch: { image_tokens: { output_image_tokens_price_per_million: "15" } } } }), []],
  ["image_tokens output requires image output", media({ image_tokens: { output_image_tokens_price_per_million: "30" } }, { input: ["text", "image"], output: ["text"] }), "image_tokens.output_image_tokens_price_per_million requires modalities.output to include image"],
  ["image_tokens input requires image input", media({ image_tokens: { input_image_tokens_price_per_million: "8" } }, { input: ["text"], output: ["image"] }), "image_tokens.input_image_tokens_price_per_million requires modalities.input to include image"],
  ["unknown image_tokens key rejected", media({ image_tokens: { batch_input_image_tokens_price_per_million: "4" } }), "unknown key image_tokens.batch_input_image_tokens_price_per_million"],
  ["numeric image_tokens price rejected", media({ image_tokens: { input_image_tokens_price_per_million: 8 } }), "image_tokens.input_image_tokens_price_per_million must be a decimal string or null"],
  ["image_generation table accepted", media({ image_generation: { standard: { "1K": "0.01", "1024x1024": "0.04" } } }), []],
  ["Standard image_generation null rejected (billing treats it as $0)", media({ image_generation: { standard: { "1K": "0.01", "1024x1024": null } } }), `image_generation.standard.1024x1024 ${BILLED_NULL}`],
  ["service image_generation null accepted", media({ services: { batch: { image_generation: { standard: { "1024x1024": null } } } } }), []],
  ["Standard image_tokens input null rejected", media({ image_tokens: { input_image_tokens_price_per_million: null } }), `image_tokens.input_image_tokens_price_per_million ${BILLED_NULL}`],
  ["Standard image_tokens output null rejected", media({ image_tokens: { output_image_tokens_price_per_million: null } }), `image_tokens.output_image_tokens_price_per_million ${BILLED_NULL}`],
  ["service image_tokens null accepted", media({ services: { batch: { image_tokens: { output_image_tokens_price_per_million: null } } } }), []],
  ["image_generation quality outside the billed set rejected", media({ image_generation: { auto: { "1024x1024": "0.04" } } }), "image_generation.auto is not one of low, medium, high, standard, hd"],
  ["numeric image_generation price rejected", media({ image_generation: { low: { "1024x1024": 0.009 } } }), "image_generation.low.1024x1024 must be a decimal string or null"],
  ["empty image_generation rejected", media({ image_generation: {} }), "image_generation must be a nonempty quality/size table"],
  ["array image_generation sizes rejected", media({ image_generation: { standard: ["0.01"] } }), "image_generation.standard must be a nonempty size table"],
  ["blank image_generation size rejected", media({ image_generation: { standard: { " ": "0.01" } } }), "image_generation.standard has an empty size"],
  ["image_generation requires image output", media({ services: { batch: { image_generation: { standard: { "1K": "0.034" } } } } }, { input: ["text", "image"], output: ["text"] }), "services.batch.image_generation requires modalities.output to include image"],

  // Media rates
  ["input_image requires image input", media({ services: { batch: { rates: { input_image: "0" } } } }, { input: ["text"], output: ["text"] }), "services.batch.rates.input_image requires modalities.input to include image"],
  ["audio_output requires audio output", media({ services: { fast_mode: { rates: { audio_output: "80" } } } }, { input: ["text", "audio"], output: ["text"] }), "services.fast_mode.rates.audio_output requires modalities.output to include audio"],
  ["video_input requires video input", media({ services: { batch: { rates: { video_input: "6" } } } }, { input: ["text"], output: ["embedding"] }), "services.batch.rates.video_input requires modalities.input to include video"],
  ["document rates follow the document modality", media({ rates: { document_input: "1", document_cache_write_1h: "2" } }, { input: ["text", "document"], output: ["text"] }), []],
  ["document_input requires document input", media({ rates: { document_input: "1" } }, { input: ["text"], output: ["text"] }), "rates.document_input requires modalities.input to include document"],
  ["video_output is not a rate (video is input-only)", media({ rates: { video_output: "1" } }), "unknown key rates.video_output"],
  ["audio tier may drop below base", media({ rates: { audio_input: "1", audio_cache_write: "1" }, context_tiers: [tier(200000, { audio_input: "0.3", audio_cache_write: "0.3" })] }), []],
  ["audio tier needs a published audio base", media({ rates: { audio_input: null }, context_tiers: [tier(200000, { audio_input: "0.3" })] }), "context_tiers[0].rates.audio_input needs a published base or prior-tier rate"],

  // Context tiers
  ["single tier", text({ context_tiers: [tier(272000, { input: "4", output: "12" })] }), []],
  ["three ascending tiers", text({ context_tiers: [tier(32000, { input: "3", output: "9" }), tier(128000, { input: "4", output: "12" }), tier(256000, { input: "5", output: "15" })] }), []],
  ["empty context_tiers rejected", text({ context_tiers: [] }), ["context_tiers must be a nonempty array", "context_tiers must publish at least one numeric rate on the model"]],
  ["non-object tier rejected", text({ context_tiers: ["200000"] }), ["context_tiers[0] must be an object", "context_tiers must publish at least one numeric rate on the model"]],
  ["removed application field rejected", text({ context_tiers: [{ ...tier(200000, { input: "4", output: "12" }), application: "whole_request" }] }), "unknown key context_tiers[0].application"],
  ["invalid comparison rejected", text({ context_tiers: [tier(200000, { input: "4", output: "12" }, "ge")] }), "context_tiers[0].comparison must be gt or gte"],
  ["fractional threshold rejected", text({ context_tiers: [tier(200000.5, { input: "4", output: "12" })] }), "context_tiers[0].threshold must be a positive integer"],
  ["repeated gt threshold rejected", text({ context_tiers: [tier(128000, { input: "3", output: "9" }), tier(128000, { input: "4", output: "12" })] }), "context_tiers[1] (gt 128000) starts at 128001 tokens, not after the previous tier's start at 128001"],
  ["descending thresholds rejected", text({ context_tiers: [tier(128000, { input: "3", output: "9" }, "gte"), tier(64000, { input: "4", output: "12" }, "gte")] }), "context_tiers[1] (gte 64000) starts at 64000 tokens, not after the previous tier's start at 128000"],
  ["gte t then gt t ascends (t, then t + 1)", text({ context_tiers: [tier(100000, { input: "3", output: "9" }, "gte"), tier(100000, { input: "4", output: "12" }, "gt")] }), []],
  ["gt t then gte t + 1 is the same bracket twice", text({ context_tiers: [tier(100000, { input: "3", output: "9" }, "gt"), tier(100001, { input: "4", output: "12" }, "gte")] }), "context_tiers[1] (gte 100001) starts at 100001 tokens, not after the previous tier's start at 100001"],
  ["tier must restate base rates", text({ context_tiers: [tier(200000, { input: "4", output: "12" })] }, { cachedTokensPricePerMillion: "0.2" }), "context_tiers[0].rates.cached_input must be restated (tiers are self-contained)"],
  ["tier may restate a base rate as null", text({ context_tiers: [tier(200000, { input: "4", output: "12", cached_input: null })] }, { cachedTokensPricePerMillion: "0.2" }), []],
  ["tier rate needs a published base", text({ context_tiers: [tier(200000, { input: "4", output: "12", cached_input: "1" })] }, { cachedTokensPricePerMillion: null }), "context_tiers[0].rates.cached_input needs a published base or prior-tier rate"],
  ["tier text rate below base rejected", text({ context_tiers: [tier(200000, { input: "1", output: "12" })] }), "context_tiers[0].rates.input 1 is below the prior rate 2"],
  ["tier needs output", text({ context_tiers: [tier(200000, { input: "4" })] }, { outputTokensPricePerMillion: null }), "context_tiers[0].rates.output is missing"],
  ["tier needs input", text({ context_tiers: [tier(200000, { output: "12" })] }, { inputTokensPricePerMillion: null }), "context_tiers[0].rates.input is missing"],
  ["gt threshold at the input cap rejected", text({ context_tiers: [tier(272000, { input: "4", output: "12" })] }, { limits: { max_input_tokens: 272000 } }), "context_tiers[0] (gt 272000) starts at 272001 tokens, which is not reachable; input caps at 272000"],
  ["gte threshold at the input cap allowed", text({ context_tiers: [tier(500000, { input: "4", output: "12" }, "gte")] }), []],
  ["tiers need an input ceiling", text({ context_tiers: [tier(100000, { input: "4", output: "12" })] }, { contextWindow: null }), "context_tiers needs an input ceiling (limits.max_input_tokens or contextWindow)"],
  ["unit rates do not vary by context", text({ rates: { cache_storage_per_hour: "1" }, context_tiers: [tier(200000, { input: "4", output: "12", cache_storage_per_hour: "2" })] }), "context_tiers[0].rates.cache_storage_per_hour does not vary by context length"],
  ["unknown tier rate rejected", text({ context_tiers: [tier(200000, { input: "4", output: "12", bogus: "2" })] }), "unknown key context_tiers[0].rates.bogus"],
  ["all-null tiers rejected", text({ context_tiers: [tier(200000, { input: null, output: null })] }), "context_tiers must publish at least one numeric rate on the model"],
  ["all-null service tier allowed beside a numeric Standard tier", text({ context_tiers: [tier(100000, { input: "4", output: "12" }, "gte")], services: { batch: { rates: { input: "1", output: "3" }, context_tiers: [tier(100000, { input: null, output: null }, "gte")] } } }), []],

  // Services
  ["service tier compares with its own base", text({ services: { batch: { rates: { input: "1", output: "3" }, context_tiers: [tier(100000, { input: "1.5", output: "4.5" })] } } }), []],
  ["service tier cannot undercut its own base", text({ services: { batch: { rates: { input: "1", output: "3" }, context_tiers: [tier(100000, { input: "0.5", output: "4.5" })] } } }), "services.batch.context_tiers[0].rates.input 0.5 is below the prior rate 1"],
  ["service null base cannot be treated as zero", text({ services: { batch: { rates: { input: null, output: "3" }, context_tiers: [tier(100000, { input: "1", output: "4" })] } } }), "services.batch.context_tiers[0].rates.input needs a published base or prior-tier rate"],
  ["service context_tiers require service rates", text({ services: { batch: { image_tokens: { output_image_tokens_price_per_million: "1" }, context_tiers: [tier(100000, { input: "4", output: "12" })] } } }, { modalities: { input: ["text"], output: ["text", "image"] } }), "services.batch.context_tiers requires services.batch.rates"],
  ["embedding service needs no output", { modalities: { input: ["text"], output: ["embedding"] }, ...withPrices({ services: { batch: { rates: { input: "0.05" } } } }) }, []],
  ["image-only service needs no rates", media({ services: { batch: { image_generation: { standard: { "1K": "0.034" } } } } }), []],
  ["text service needs output", withPrices({ services: { flex: { rates: { input: "1" } } } }), "services.flex.rates.output is missing"],
  ["text service needs input", withPrices({ services: { flex: { rates: { output: "3" } } } }), "services.flex.rates.input is missing"],
  ["unknown service section rejected", text({ services: { batch: { rates: { input: "1", output: "3" }, tools: { web_search_per_thousand_calls: "5" } } } }), "unknown key services.batch.tools"],
  ["removed deferred tier rejected", withPrices({ services: { deferred: { rates: { input: "1", output: "2" } } } }), "unknown service tier deferred"],
  ["ultrafast tier accepted", text({ services: { ultrafast: { rates: { input: "12", output: "60", cache_write_12h: "30" } } } }), []],
  ["background windows are a parameter", text({ services: { background_2h: { rates: { input: "1.4", output: "7" } }, background_24h: { rates: { input: "1", output: "5" } }, background_30m: { rates: { input: "1.6", output: "8" } } } }), []],
  ["background window must be canonical", text({ services: { background_120m: { rates: { input: "1.4", output: "7" } } } }), "services.background_120m must write 120m as 2h"],
  ["background window over an hour must be whole hours", text({ services: { background_90m: { rates: { input: "1.4", output: "7" } } } }), `services.background_90m: ${HOURS}`],
  ["background without a window rejected", text({ services: { background: { rates: { input: "1.4", output: "7" } } } }), "unknown service tier background"],
  ["default is not a service tier", text({ services: { default: { rates: { input: "2", output: "6" } } } }), "unknown service tier default"],
  ["standard is not a service tier", text({ services: { standard: { rates: { input: "2", output: "6" } } } }), "unknown service tier standard"],
  ["empty service rejected", withPrices({ services: { batch: {} } }), "services.batch needs rates, image_tokens, or image_generation"],
  ["empty services rejected", withPrices({ services: {} }), "services must be a nonempty object"],

  // Tools and multipliers
  ["free and null tool prices", withPrices({ tools: { web_search_per_thousand_calls: "0", code_execution_per_hour: null } }), []],
  ["tools must be an object", withPrices({ tools: [] }), "tools must be a nonempty object"],
  ["removed web_search_per_thousand_sources rejected", withPrices({ tools: { web_search_per_thousand_sources: "10" } }), "unknown key tools.web_search_per_thousand_sources"],
  ["tool keys are <tool>_per_<unit>", withPrices({ tools: { web_search_per_thousand_queries: "14", maps_search_per_thousand_prompts: "25", file_search_per_thousand_requests: "2.5", code_execution_per_gib_hour: "0.09" } }), []],
  ["tool key without a unit rejected", withPrices({ tools: { web_search_per_thousand: "14" } }), "unknown key tools.web_search_per_thousand"],
  ["renamed grounding key rejected", withPrices({ tools: { grounding_google_search_per_thousand: "14" } }), "unknown key tools.grounding_google_search_per_thousand"],
  ["renamed collections_search key rejected", withPrices({ tools: { collections_search_per_thousand_calls: "2.5" } }), "unknown key tools.collections_search_per_thousand_calls"],
  ["renamed inference_geo_us multiplier rejected", withPrices({ multipliers: { inference_geo_us: "1.1" } }), "unknown key multipliers.inference_geo_us"],
  ["renamed non_global_endpoint multiplier rejected", withPrices({ multipliers: { non_global_endpoint: "1.1" } }), "unknown key multipliers.non_global_endpoint"],
  ["multiplier accepted", withPrices({ multipliers: { regional_processing_uplift: "1.1" } }), []],
  ["numeric multiplier rejected", withPrices({ multipliers: { regional_processing_uplift: 1.1 } }), "multipliers.regional_processing_uplift must be a decimal string"],
  ["null multiplier rejected", withPrices({ multipliers: { regional_processing_uplift: null } }), "multipliers.regional_processing_uplift must be a decimal string"],
  ["multiplier below 1 rejected", withPrices({ multipliers: { regional_processing_uplift: "0.5" } }), "multipliers.regional_processing_uplift 0.5 is outside [1, 100]"],
  ["multiplier above 100 rejected", withPrices({ multipliers: { regional_processing_uplift: "1000000000" } }), "multipliers.regional_processing_uplift 1000000000 is outside [1, 100]"],
  ["unknown multiplier is only an unknown key", withPrices({ multipliers: { batch_discount: "0.5" } }), "unknown key multipliers.batch_discount"],
]

/** A valid enabled record. */
export const RECORD = {
  model: "test-model",
  provider: "openai",
  mode: "chat",
  isEnabled: true,
  inputTokensPricePerMillion: "1.000",
  outputTokensPricePerMillion: "2.000",
  cachedTokensPricePerMillion: null,
  cachingTokensPricePerMillion: null,
  contextWindow: 128000,
  capabilities: ["tool_choice", "vision"],
  modalities: { input: ["text", "image"], output: ["text"] },
  backendUrls: ["https://api.openai.com/v1/"],
  limits: { max_input_tokens: 100000, max_output_tokens: 16384 },
  metadata: {
    display_name: "Test Model",
    description: "A test model.",
    source_url: "https://developers.openai.com/api/docs/models/test",
    release_date: "2026-01-15",
  },
}
const withRecord = (changes: Bag): Bag => ({ ...RECORD, ...changes })
const withMetadata = (changes: Bag): Bag => withRecord({ metadata: { ...RECORD.metadata, ...changes } })
const { cachingTokensPricePerMillion: _, ...missingColumn } = RECORD
const DATE = "must be a valid YYYY-MM-DD calendar date"
const INVALID_DATES: unknown[] = ["", "2026-02-29", "2026-02-30", "1900-02-29", "2026-04-31", "2026-00-10", "2026-13-01", "2026-01-00", "2026-9-14", "2026-09-14T00:00:00Z", " 2026-09-14", "not sooner than 2026-09-14", 20260914, false]

/** recordErrors(input, "openai"). Valid inputs must also match the JSON Schema. */
export const RECORD_CASES: Case[] = [
  ["valid record", RECORD, []],
  ["disabled record without backendUrls accepted", withRecord({ isEnabled: false, backendUrls: [] }), []],
  ["provider outside the router's name pattern rejected", withRecord({ provider: "Open-AI" }), 'provider "Open-AI" must match ^[a-z0-9]+$'],
  ["blank model rejected", withRecord({ model: " " }), "model must be a nonempty string"],
  ["unknown record field rejected", withRecord({ updatedAt: "2026-01-01T00:00:00Z" }), "unknown record field updatedAt"],
  ["removed mode completion rejected", withRecord({ mode: "completion" }), 'mode "completion" is not in MODEL_MODES'],
  ["string isEnabled rejected", withRecord({ isEnabled: "false" }), "isEnabled must be a boolean"],
  ["every top-level price column is required", missingColumn, "cachingTokensPricePerMillion is required"],
  ["contextWindow above int32 rejected", withRecord({ contextWindow: 2 ** 31 }), "contextWindow must be null or an integer from 1 to 2147483647"],
  ["capabilities must be an array", withRecord({ capabilities: "vision" }), "capabilities must be an array"],
  ["unknown capability rejected", withRecord({ capabilities: ["video_generation"] }), 'unknown capabilities value "video_generation"'],
  ["duplicate capability rejected", withRecord({ capabilities: ["vision", "vision"] }), "duplicate capabilities value vision"],
  ["modalities must be an object", withRecord({ modalities: [] }), "modalities must be an object"],
  ["unknown modalities key rejected", withRecord({ modalities: { ...RECORD.modalities, reasoning: ["text"] } }), "unknown key modalities.reasoning"],
  ["removed output modality code rejected", withRecord({ modalities: { input: ["text"], output: ["code"] } }), 'unknown modalities.output value "code"'],
  ["backendUrls must be an array", withRecord({ backendUrls: "https://api.openai.com/v1/" }), "backendUrls must be an array"],
  ["relative backend URL rejected", withRecord({ backendUrls: ["/v1/images/generations"] }), 'backendUrls entry "/v1/images/generations" must be an https:// URL'],
  ["uppercase URL scheme rejected", withRecord({ backendUrls: ["HTTPS://api.openai.com/v1/"] }), 'backendUrls entry "HTTPS://api.openai.com/v1/" must be an https:// URL'],
  ["URL without a host rejected", withRecord({ backendUrls: ["https:///v1/"] }), 'backendUrls entry "https:///v1/" must be an https:// URL'],
  ["duplicate backendUrls rejected", withRecord({ backendUrls: ["https://api.openai.com/v1/", "https://api.openai.com/v1/"] }), "duplicate backendUrls entry https://api.openai.com/v1/"],
  ["enabled record without backendUrls rejected", withRecord({ backendUrls: [] }), "backendUrls must list at least one URL on an enabled record"],
  ["limits must be an object", withRecord({ limits: [] }), "limits must be an object"],
  ["empty limits rejected", withRecord({ limits: {} }), "limits must be omitted when empty"],
  ["max_input_tokens above contextWindow rejected", withRecord({ limits: { max_input_tokens: 200000 } }), "limits.max_input_tokens 200000 exceeds contextWindow 128000"],
  ["fractional max_output_tokens rejected", withRecord({ limits: { max_output_tokens: 8192.5 } }), "limits.max_output_tokens must be an integer from 1 to 2147483647"],
  ["max_output_tokens above int32 rejected", withRecord({ limits: { max_output_tokens: 2 ** 31 } }), "limits.max_output_tokens must be an integer from 1 to 2147483647"],
  ["unknown limit rejected", withRecord({ limits: { max_input_images: 3 } }), "unknown key limits.max_input_images"],
  ["max_request_size_mb accepted", withRecord({ limits: { max_request_size_mb: 128 } }), []],
  ["ordered range accepted", withRecord({ limits: { width_minimum: 256, width_default: 1024, width_maximum: 2048 } }), []],
  ["range default above maximum rejected", withRecord({ limits: { num_images_default: 4, num_images_maximum: 2 } }), "limits.num_images_default 4 exceeds limits.num_images_maximum 2"],
  ["range minimum above maximum rejected", withRecord({ limits: { height_minimum: 4096, height_maximum: 2048 } }), "limits.height_minimum 4096 exceeds limits.height_maximum 2048"],
  ["num_inference_steps_minimum may be 0", withRecord({ limits: { num_inference_steps_minimum: 0 } }), []],
  ["num_inference_steps_minimum stays nonnegative", withRecord({ limits: { num_inference_steps_minimum: -1 } }), "limits.num_inference_steps_minimum must be an integer from 0 to 2147483647"],
  ["width_minimum stays positive", withRecord({ limits: { width_minimum: 0 } }), "limits.width_minimum must be an integer from 1 to 2147483647"],
  ["embedding_dimensions accepted", withRecord({ limits: { embedding_dimensions: [256, 1024] } }), []],
  ["empty embedding_dimensions rejected", withRecord({ limits: { embedding_dimensions: [] } }), "limits.embedding_dimensions must be a nonempty array of positive integers"],
  ["duplicate embedding_dimensions rejected", withRecord({ limits: { embedding_dimensions: [256, 256] } }), "limits.embedding_dimensions contains duplicate entries"],
  ["ratio accepted", withRecord({ limits: { max_long_edge_to_short_edge_ratio: "21:9" } }), []],
  ["ratio with a zero side rejected", withRecord({ limits: { max_long_edge_to_short_edge_ratio: "21:0" } }), "limits.max_long_edge_to_short_edge_ratio must be N:M with positive integers N and M"],
  ["ratio with a leading zero rejected", withRecord({ limits: { max_long_edge_to_short_edge_ratio: "021:9" } }), "limits.max_long_edge_to_short_edge_ratio must be N:M with positive integers N and M"],
  ["metadata must be an object", withRecord({ metadata: null }), "metadata must be an object"],
  ["missing required metadata rejected", withRecord({ metadata: { display_name: "Test", description: "" } }), "metadata.source_url is required"],
  ["blank display_name rejected", withMetadata({ display_name: " " }), "metadata.display_name must be a nonempty string"],
  ["non-string description rejected", withMetadata({ description: 1 }), "metadata.description must be a string"],
  ["http source_url rejected", withMetadata({ source_url: "http://example.com" }), "metadata.source_url must be an https:// URL"],
  ["unknown metadata key rejected", withMetadata({ bogus: 1 }), "unknown key metadata.bogus"],
  ["removed launch_stage rejected", withMetadata({ launch_stage: "ga" }), "unknown key metadata.launch_stage"],
  ["removed max_cost_per_request rejected", withMetadata({ max_cost_per_request: "1" }), "unknown key metadata.max_cost_per_request"],
  ["preview and deprecated booleans accepted", withMetadata({ preview: true, deprecated: true }), []],
  ["string boolean rejected", withMetadata({ deprecated: "yes" }), "metadata.deprecated must be a boolean"],
  ["aliases must be a list of strings", withMetadata({ aliases: "a" }), "metadata.aliases must be a nonempty array of nonempty strings"],
  ["empty aliases rejected", withMetadata({ aliases: [] }), "metadata.aliases must be a nonempty array of nonempty strings"],
  ["duplicate aliases rejected", withMetadata({ aliases: ["a", "a"] }), "metadata.aliases contains duplicate entries"],
  ...INVALID_DATES.map((date): Case => [`retirement_date ${JSON.stringify(date)} rejected`, withMetadata({ retirement_date: date }), `metadata.retirement_date ${DATE}`]),
  ["release_date must be a calendar date", withMetadata({ release_date: "2026-02-30" }), `metadata.release_date ${DATE}`],
  ["leap days accepted", withMetadata({ release_date: "2024-02-29", knowledge_cutoff: "2000-02-29" }), []],
  ["deprecated_date after retirement_date rejected", withMetadata({ deprecated_date: "2026-08-25", retirement_date: "2026-08-24" }), "metadata.deprecated_date 2026-08-25 is after metadata.retirement_date 2026-08-24"],
  ["fallback_policies with autofallback accepted", withMetadata({ provider_override: "autofallback", fallback_policies: ["vertexanthropic/claude"] }), []],
  ["fallback_policies without autofallback rejected", withMetadata({ fallback_policies: ["vertexanthropic/claude"] }), 'metadata.provider_override "autofallback" and metadata.fallback_policies must appear together'],
  ["autofallback without fallback_policies rejected", withMetadata({ provider_override: "autofallback" }), 'metadata.provider_override "autofallback" and metadata.fallback_policies must appear together'],
  ["empty fallback_policies rejected", withMetadata({ provider_override: "autofallback", fallback_policies: [] }), "metadata.fallback_policies must be a nonempty array of nonempty strings"],
  ["null fallback_policies rejected", withMetadata({ provider_override: "autofallback", fallback_policies: null }), "metadata.fallback_policies must be a nonempty array of nonempty strings"],
  ["provider_override other than autofallback rejected", withMetadata({ provider_override: "vertex", fallback_policies: ["vertexanthropic/claude"] }), 'metadata.provider_override must be "autofallback"'],
  ["replaced_by on a deprecated model accepted", withMetadata({ deprecated: true, replaced_by: "test-model-2" }), []],
  ["replaced_by on a retiring model accepted", withMetadata({ retirement_date: "2027-01-01", replaced_by: "test-model-2" }), []],
  ["replaced_by on a current model rejected", withMetadata({ replaced_by: "test-model-2" }), "metadata.replaced_by requires metadata.deprecated: true or metadata.retirement_date"],
  ["options accepted", withMetadata({ options: { quality: ["low", "high"] } }), []],
  ["empty options rejected", withMetadata({ options: {} }), "metadata.options must map nonempty option names to nonempty arrays of unique nonempty strings"],
  ["blank option name rejected", withMetadata({ options: { " ": ["high"] } }), "metadata.options must map nonempty option names to nonempty arrays of unique nonempty strings"],
  ["empty option values rejected", withMetadata({ options: { quality: [] } }), "metadata.options must map nonempty option names to nonempty arrays of unique nonempty strings"],
  ["blank option value rejected", withMetadata({ options: { quality: [" "] } }), "metadata.options must map nonempty option names to nonempty arrays of unique nonempty strings"],
  ["duplicate option values rejected", withMetadata({ options: { quality: ["high", "high"] } }), "metadata.options must map nonempty option names to nonempty arrays of unique nonempty strings"],
  ["options must map to string arrays", withMetadata({ options: { quality: "high" } }), "metadata.options must map nonempty option names to nonempty arrays of unique nonempty strings"],
]

const lifecycle = (model: string, metadata: Bag) => ({ ...RECORD, model, metadata: { ...RECORD.metadata, ...metadata } })
const catalog = (...models: Bag[]) => ({ version: "1.0", models })
const EXPORTED_AT = "exportedAt must be an RFC 3339 date-time with a time zone, e.g. 2026-12-03T00:00:00Z"

/** catalogFileErrors(input, "openai"). Valid inputs must also match the JSON Schema. */
export const CATALOG_CASES: Case[] = [
  ["empty catalog accepted", catalog(), []],
  ["envelope version 2.0 rejected", { version: "2.0", models: [] }, 'version must be "1.0"'],
  ["envelope totalCount rejected", { version: "1.0", totalCount: 0, models: [] }, "unknown top-level key totalCount"],
  ["models must be an array", { version: "1.0", models: {} }, "models must be an array"],
  ["exportedAt accepted", { ...catalog(), exportedAt: "2026-12-03T09:30:00.5+05:30" }, []],
  ...["2026-12-03", "2026-12-03T00:00:00", "December 3, 2026", "12/03/2026", "1", "2026-02-30T00:00:00Z", 1764720000].map(
    (exportedAt): Case => [`exportedAt ${JSON.stringify(exportedAt)} rejected`, { ...catalog(), exportedAt }, EXPORTED_AT],
  ),
  ["duplicate model rejected", catalog(RECORD, RECORD), "duplicate model identity openai/test-model"],
  ["replaced_by target in the same file accepted", catalog(lifecycle("old", { deprecated: true, replaced_by: "new" }), lifecycle("new", {})), []],
  ["replaced_by chain accepted", catalog(lifecycle("a", { deprecated: true, replaced_by: "b" }), lifecycle("b", { deprecated: true, replaced_by: "c" }), lifecycle("c", {})), []],
  ["replaced_by target missing from the file rejected", catalog(lifecycle("old", { deprecated: true, replaced_by: "anthropic/new" }), lifecycle("new", {})), "old: metadata.replaced_by anthropic/new is not a model in openai.json"],
  ["replaced_by naming the model itself rejected", catalog(lifecycle("old", { deprecated: true, replaced_by: "old" })), "old: metadata.replaced_by names the model itself"],
  ["replaced_by target retiring first rejected", catalog(lifecycle("old", { retirement_date: "2027-01-01", replaced_by: "new" }), lifecycle("new", { retirement_date: "2027-01-01" })), "old: metadata.replaced_by new retires on 2027-01-01, not after 2027-01-01"],
  ["replaced_by target retiring later accepted", catalog(lifecycle("old", { retirement_date: "2027-01-01", replaced_by: "new" }), lifecycle("new", { retirement_date: "2027-06-01" })), []],
  ["replaced_by two-model cycle rejected", catalog(lifecycle("a", { deprecated: true, replaced_by: "b" }), lifecycle("b", { deprecated: true, replaced_by: "a" })), "a: metadata.replaced_by forms a cycle a -> b -> a"],
  ["replaced_by longer cycle rejected once", catalog(lifecycle("x", { deprecated: true, replaced_by: "a" }), lifecycle("a", { deprecated: true, replaced_by: "b" }), lifecycle("b", { deprecated: true, replaced_by: "c" }), lifecycle("c", { deprecated: true, replaced_by: "a" })), "a: metadata.replaced_by forms a cycle a -> b -> c -> a"],
]

const providers = (entry: Bag = {}, names = ["openai"]) => ({
  version: "1.0",
  providers: names.map(name => ({ name, apiBaseUrl: "https://example.com", isEnabled: true, ...entry })),
})
const { apiBaseUrl: __, ...noApiBaseUrl } = providers().providers[0]

/** providersFileErrors(input). */
export const PROVIDER_CASES: Case[] = [
  ["valid providers.json", providers({ displayName: "OpenAI", authType: null, createdAt: "2026-12-03T00:00:00Z", updatedAt: null, metadata: { first_party: true, backend_schema: "openai", passthrough_formats: ["openai"] } }, ["anthropic", "openai"]), []],
  ["null provider metadata accepted", providers({ metadata: null }), []],
  ["providers must be an array", { version: "1.0", providers: {} }, "providers must be an array"],
  ["empty providers array rejected", { version: "1.0", providers: [] }, "providers must be a nonempty array"],
  ["provider entry must be an object", { version: "1.0", providers: ["openai"] }, "providers[0] must be an object"],
  ["unknown provider field rejected", providers({ region: "global" }), "unknown provider field providers[0].region"],
  ["provider name outside the router's pattern rejected", providers({}, ["open_ai"]), 'providers[0].name "open_ai" must match ^[a-z0-9]+$'],
  ["duplicate provider rejected", providers({}, ["openai", "openai"]), "duplicate provider openai"],
  ["string isEnabled rejected", providers({ isEnabled: "true" }), "providers[0].isEnabled must be a boolean"],
  ["missing apiBaseUrl rejected", { version: "1.0", providers: [noApiBaseUrl] }, "providers[0].apiBaseUrl is required"],
  ["null apiBaseUrl rejected", providers({ apiBaseUrl: null }), "providers[0].apiBaseUrl must be an https:// URL"],
  ["http apiBaseUrl rejected", providers({ apiBaseUrl: "http://example.com" }), "providers[0].apiBaseUrl must be an https:// URL"],
  ["blank displayName rejected", providers({ displayName: "" }), "providers[0].displayName must be a nonempty string or null"],
  ["invalid createdAt rejected", providers({ createdAt: "2026-12-03" }), "providers[0].createdAt must be null or an RFC 3339 date-time with a time zone, e.g. 2026-12-03T00:00:00Z"],
  ["numeric updatedAt rejected", providers({ updatedAt: 1764720000 }), "providers[0].updatedAt must be null or an RFC 3339 date-time with a time zone, e.g. 2026-12-03T00:00:00Z"],
  ["provider metadata must be an object", providers({ metadata: [] }), "providers[0].metadata must be an object or null"],
  ["string first_party rejected (breaks the router's provider list)", providers({ metadata: { first_party: "true" } }), "providers[0].metadata.first_party must be a boolean"],
  ["numeric backend_schema rejected", providers({ metadata: { backend_schema: 1 } }), "providers[0].metadata.backend_schema must be a string"],
  ["non-array passthrough_formats rejected", providers({ metadata: { passthrough_formats: "openai" } }), "providers[0].metadata.passthrough_formats must be an array of strings"],
]
