/**
 * Model catalog contract: the TypeScript types and the atom tables that
 * `../scripts/validate-catalogs.ts` and `../scripts/generate-schema.ts` derive
 * from. The rules are in `../docs/schema.md`, the reasons in
 * `../docs/decisions.md`, and what readers rely on in `../docs/consumers.md`.
 *
 * Readers (the Agent Router and its dashboard):
 * - Both require `version: "1.0"` and the camelCase record fields below.
 * - Every enum here must stay a subset of what both accept. The dashboard
 *   drops unknown capabilities on read and rejects unknown modes,
 *   capabilities, and modalities on save and import.
 * - `additionalPricePerMillion`, `limits`, and `metadata` may gain keys, but
 *   the keys marked "the router reads" below keep their names and JSON types.
 * - Every price is a nonnegative decimal string in USD, `null` when the
 *   provider publishes it as unavailable or unbillable, or omitted when it is
 *   not published or does not apply.
 *
 * Genericity: a new instance of an existing concept is one entry in one atom
 * table here, with no edit to the validator or the generator. A new parameter
 * value (a TTL, a completion window) needs no edit. No key names a provider.
 */

// =============================================================================
// ENUMS
// =============================================================================

export const CATALOG_ENVELOPE_VERSION = "1.0" as const;

/** A catalog file stem and `providers.json` name, as the router accepts it. The set of providers is `providers.json`. */
export const PROVIDER_PATTERN = "^[a-z0-9]+$";

/** Every mode the router and dashboard accept. A record may carry any of them, but only `SERVED_MODES` may be enabled. */
export const MODEL_MODES = [
  "chat",
  "embedding",
  "image_generation",
  "rerank",
  "responses",
] as const;
export type ModelMode = (typeof MODEL_MODES)[number];
/** The modes AGENTS.md accepts for an enabled record. A record in another mode, such as `rerank`, stays `isEnabled: false`. */
export const SERVED_MODES = ["chat", "embedding", "image_generation", "responses"] as const satisfies readonly ModelMode[];

/** The router reads `prompt_caching`, `vision`, `computer_use`, `tool_choice`, and `reasoning` for `/v1/models`. */
export const MODEL_CAPABILITIES = [
  "code_execution",
  "computer_use",
  "embedding_image_input",
  "file_upload",
  "image_generation",
  "native_streaming",
  "pdf_support",
  "prompt_caching",
  "reasoning",
  "speech_recognition",
  "structured_outputs",
  "system_messages",
  "tool_choice",
  "url_context",
  "vision",
  "web_search",
] as const;
export type ModelCapability = (typeof MODEL_CAPABILITIES)[number];

export const MODEL_INPUT_MODALITIES = ["audio", "document", "image", "text", "video"] as const;
export type ModelInputModality = (typeof MODEL_INPUT_MODALITIES)[number];

export const MODEL_OUTPUT_MODALITIES = ["audio", "embedding", "image", "text"] as const;
export type ModelOutputModality = (typeof MODEL_OUTPUT_MODALITIES)[number];

// =============================================================================
// VALUE FORMATS — one definition, used by the JSON Schema and the validator
// =============================================================================
// Each `*_PATTERN` is an ECMAScript regex source. `generate-schema.ts` writes it
// into `catalog.schema.json` as is, and the validator compiles the same string.

/** A price or multiplier: a nonnegative decimal string with no sign, exponent, or leading zero, e.g. `"0"`, `"0.5"`, `"2.500"`. */
export const DECIMAL_PATTERN = "^(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?$";

/** An absolute URL: lowercase `https://`, a nonempty host, and no whitespace. The validator also requires it to parse as a URL. */
export const HTTPS_URL_PATTERN = "^https://[^\\s/?#]+(?:[/?#]\\S*)?$";

/** A ratio of two positive integers, e.g. `"21:9"`. */
export const RATIO_PATTERN = "^[1-9][0-9]*:[1-9][0-9]*$";

/** A `YYYY-MM-DD` date. The schema adds `format: "date"`; `isCalendarDate` is the same check. */
export const DATE_PATTERN = "^[0-9]{4}-[0-9]{2}-[0-9]{2}$";

const DATE_PARTS = /^(\d\d\d\d)-(\d\d)-(\d\d)$/;
const DAYS_IN_MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const leapYear = (year: number) => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);

/** A real calendar date in `YYYY-MM-DD` form: what JSON Schema `format: "date"` accepts (RFC 3339 full-date). */
export function isCalendarDate(value: unknown): value is string {
  const match = typeof value === "string" ? DATE_PARTS.exec(value) : null;
  if (!match) return false;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  return month >= 1 && month <= 12 && day >= 1 && day <= (month === 2 && leapYear(year) ? 29 : DAYS_IN_MONTH[month]);
}

const TIME_PARTS = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;

/**
 * What JSON Schema `format: "date-time"` accepts, as ajv-formats checks it: an
 * RFC 3339 date and time with a time zone, e.g. `2026-12-03T00:00:00Z` or
 * `2026-12-03T09:30:00.5+05:30`. `T` may be lowercase or one whitespace
 * character, `Z` may be lowercase, and the offset may omit its colon or its
 * minutes. A leap second is valid only at 23:59:60 UTC.
 */
export function isDateTime(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const parts = value.split(/t|\s/i);
  if (parts.length !== 2 || !isCalendarDate(parts[0])) return false;
  const time = TIME_PARTS.exec(parts[1]);
  if (!time || !time[4]) return false;
  const [hour, minute, second] = [Number(time[1]), Number(time[2]), Number(time[3])];
  const sign = time[5] === "-" ? -1 : 1;
  const [offsetHour, offsetMinute] = [Number(time[6] ?? 0), Number(time[7] ?? 0)];
  if (offsetHour > 23 || offsetMinute > 59) return false;
  if (hour <= 23 && minute <= 59 && second < 60) return true;
  const utcMinute = minute - offsetMinute * sign;
  const utcHour = hour - offsetHour * sign - (utcMinute < 0 ? 1 : 0);
  return (utcHour === 23 || utcHour === -1) && (utcMinute === 59 || utcMinute === -1) && second < 61;
}

/**
 * A TTL or completion window inside a key: 1 to 59 minutes (`5m`, `30m`) or a
 * positive whole number of hours (`1h`, `12h`). Each time has one spelling:
 * 60 minutes is `1h`, and a time over an hour that is not whole hours, such as
 * 90 minutes, has none.
 */
export type Duration = `${number}${"m" | "h"}`;
export const DURATION_PATTERN = "(?:(?:[1-9]|[1-5][0-9])m|[1-9][0-9]*h)";

const alt = (atoms: readonly string[]) => `(?:${atoms.join("|")})`;

// =============================================================================
// PRICING — `additionalPricePerMillion`
// =============================================================================

/** USD as a `DECIMAL_PATTERN` string (`"0"` = free), or `null` when published as unavailable or unbillable. */
export type Price = string | null;

/** Standard text-token rates live in these top-level columns; services and tiers use the keys. */
export const TOP_LEVEL_PRICE_COLUMNS = {
  input: "inputTokensPricePerMillion",
  output: "outputTokensPricePerMillion",
  cached_input: "cachedTokensPricePerMillion",
  cache_write: "cachingTokensPricePerMillion",
} as const;
/** The token meters. `cache_write` is the provider's default TTL (5 minutes on Anthropic and DeepInfra, 30 minutes on OpenAI). */
export type TextRateKey = keyof typeof TOP_LEVEL_PRICE_COLUMNS;
export const TEXT_RATE_KEYS = Object.keys(TOP_LEVEL_PRICE_COLUMNS) as TextRateKey[];

/** Media priced apart from text tokens: every input modality except text and image (image has its own sections). */
export type RateMedium = Exclude<ModelInputModality, "text" | "image">;
export const RATE_MEDIA = MODEL_INPUT_MODALITIES.filter((m): m is RateMedium => m !== "text" && m !== "image");
/** Media that can also be priced as output. */
export type OutputRateMedium = Extract<RateMedium, ModelOutputModality>;
export const OUTPUT_RATE_MEDIA = RATE_MEDIA.filter((m): m is OutputRateMedium =>
  (MODEL_OUTPUT_MODALITIES as readonly string[]).includes(m),
);

type InputMeter = Exclude<TextRateKey, "output"> | `cache_write_${Duration}`;
/**
 * USD per 1M tokens, eligible for context tiers:
 * `[<medium>_]input | cached_input | cache_write[_<duration>]`, or
 * `[<output medium>_]output`. `cache_write_<duration>` is a non-default TTL.
 */
export type TokenRateKey = InputMeter | `${RateMedium}_${InputMeter}` | "output" | `${OutputRateMedium}_output`;
const INPUT_METERS = TEXT_RATE_KEYS.filter(k => k !== "output");
export const TOKEN_RATE_PATTERN =
  `^(?:(?:${alt(RATE_MEDIA)}_)?${alt(INPUT_METERS)}|(?:${alt(RATE_MEDIA)}_)?cache_write_${DURATION_PATTERN}` +
  `|(?:${alt(OUTPUT_RATE_MEDIA)}_)?output)$`;
const TOKEN_RATE_RE = new RegExp(TOKEN_RATE_PATTERN);

export interface TokenRate {
  /** Absent for text tokens. */
  medium?: RateMedium;
  /** `cache_write` for every cache-write TTL. */
  meter: TextRateKey;
}
/** Parse a token-rate key, or return undefined when it is not one. */
export function parseTokenRate(key: string): TokenRate | undefined {
  if (!TOKEN_RATE_RE.test(key)) return undefined;
  const medium = RATE_MEDIA.find(m => key.startsWith(`${m}_`));
  const rest = medium ? key.slice(medium.length + 1) : key;
  return { medium, meter: rest.startsWith("cache_write_") ? "cache_write" : (rest as TextRateKey) };
}

/** Rates in other units, flat across context length: USD per 1M stored tokens per hour, and USD per processed input image. */
export const UNIT_RATE_KEYS = ["cache_storage_per_hour", "input_image"] as const;
export type UnitRateKey = (typeof UNIT_RATE_KEYS)[number];

export type RateKey = TokenRateKey | UnitRateKey;
export type Rates = Partial<Record<RateKey, Price>>;
/** Standard rates exclude the four keys held in top-level columns. */
export type StandardRates = Partial<Record<Exclude<RateKey, TextRateKey>, Price>>;
export type ContextTierRates = Partial<Record<TokenRateKey, Price>>;

/** USD per 1M image tokens. The router reads the input and output keys for image-token billing. */
export const IMAGE_TOKEN_KEYS = [
  "input_image_tokens_price_per_million",
  "output_image_tokens_price_per_million",
  "cached_input_image_tokens_price_per_million",
] as const;
export type ImageTokenKey = (typeof IMAGE_TOKEN_KEYS)[number];
export type ImageTokenPricing = Partial<Record<ImageTokenKey, Price>>;
/** Billing reads these Standard keys and treats a missing or `null` one as $0, so Standard omits rather than nulls them. */
export const BILLED_IMAGE_TOKEN_KEYS = ["input_image_tokens_price_per_million", "output_image_tokens_price_per_million"] as const;

/** The qualities that billing and the image playground use. */
export const IMAGE_QUALITIES = ["low", "medium", "high", "standard", "hd"] as const;
export type ImageQuality = (typeof IMAGE_QUALITIES)[number];
/** USD per generated image by quality, then by the provider's size label. The router reads this; Standard prices are never `null`. */
export type ImageGenerationPricing = Partial<Record<ImageQuality, Record<string, Price>>>;

export const CONTEXT_TIER_COMPARISONS = ["gt", "gte"] as const;
export type ContextTierComparison = (typeof CONTEXT_TIER_COMPARISONS)[number];

/**
 * A long-context bracket: when total prompt input tokens pass `threshold`,
 * `rates` replace the base rates for the whole request. A tier starts at
 * `threshold + 1` tokens for `gt` and at `threshold` for `gte`. Each tier
 * starts above the one before it and no later than the input ceiling, and
 * restates every rate it carries over (see schema.md).
 */
export interface ContextTier {
  threshold: number;
  comparison: ContextTierComparison;
  rates: ContextTierRates;
}

/** Service tiers, each the provider's own request value (e.g. OpenAI `service_tier: "ultrafast"`). */
export const SERVICE_TIERS = ["batch", "flex", "fast_mode", "priority", "ultrafast"] as const;
/** Service tiers keyed by a completion window: `background_2h` is a background request with a 2-hour window. */
export const WINDOWED_SERVICE_TIERS = ["background"] as const;
export type ServiceTier =
  | (typeof SERVICE_TIERS)[number]
  | `${(typeof WINDOWED_SERVICE_TIERS)[number]}_${Duration}`;
export const SERVICE_TIER_PATTERN = `^(?:${alt(SERVICE_TIERS)}|${alt(WINDOWED_SERVICE_TIERS)}_${DURATION_PATTERN})$`;

/** A service tier's absolute prices, in the same sections as Standard. */
export interface ServicePricing {
  rates?: Rates;
  image_tokens?: ImageTokenPricing;
  image_generation?: ImageGenerationPricing;
  context_tiers?: ContextTier[];
}
export const SERVICE_PRICING_KEYS = ["rates", "image_tokens", "image_generation", "context_tiers"] as const;

/** Each priced tool and the capability it requires (`null`: search over customer data, no capability). */
export const TOOLS = {
  web_search: "web_search",
  x_search: "web_search",
  maps_search: "web_search",
  enterprise_web_search: "web_search",
  code_execution: "code_execution",
  file_attachments: "file_upload",
  file_search: null,
} as const satisfies Record<string, ModelCapability | null>;
export type Tool = keyof typeof TOOLS;
/** Billing units, as each provider page names them. GiB: OpenAI's "GB" is 2^30 bytes. */
export const TOOL_UNITS = [
  "thousand_calls",
  "thousand_queries",
  "thousand_prompts",
  "thousand_requests",
  "thousand_posts",
  "thousand_user_profiles",
  "hour",
  "gib_hour",
] as const;
export type ToolUnit = (typeof TOOL_UNITS)[number];
/** USD per unit of tool use: `<tool>_per_<unit>`, e.g. `web_search_per_thousand_queries`. */
export type ToolKey = `${Tool}_per_${ToolUnit}`;
export const TOOL_KEY_PATTERN = `^${alt(Object.keys(TOOLS))}_per_${alt(TOOL_UNITS)}$`;
const TOOL_KEY_RE = new RegExp(TOOL_KEY_PATTERN);
/** Parse a tool key, or return undefined when it is not one. */
export function parseToolKey(key: string): { tool: Tool; unit: ToolUnit; capability: ModelCapability | null } | undefined {
  if (!TOOL_KEY_RE.test(key)) return undefined;
  const [tool, unit] = key.split("_per_") as [Tool, ToolUnit];
  return { tool, unit, capability: TOOLS[tool] };
}

/** Dimensionless surcharge factors, as `DECIMAL_PATTERN` strings in `[1, 100]`. Each provider's trigger is in schema.md#multipliers. */
export const MULTIPLIER_KEYS = ["regional_processing_uplift"] as const;
export type MultiplierKey = (typeof MULTIPLIER_KEYS)[number];
export const MAX_MULTIPLIER = 100;

export interface AdditionalPricing extends Omit<ServicePricing, "rates"> {
  rates?: StandardRates;
  services?: Partial<Record<ServiceTier, ServicePricing>>;
  tools?: Partial<Record<ToolKey, Price>>;
  multipliers?: Partial<Record<MultiplierKey, string>>;
}
export const ADDITIONAL_PRICING_KEYS = [...SERVICE_PRICING_KEYS, "services", "tools", "multipliers"] as const;

// =============================================================================
// LIMITS & METADATA — closed objects, keyed by value kind
// =============================================================================

/** JSON integers are capped at 2^31 - 1, because the router stores `max_output_tokens` as a 32-bit integer. */
export const INT32_MAX = 2_147_483_647;

/**
 * Range limits: each subject `<s>` has `<s>_minimum` (of the kind given),
 * `<s>_default`, and `<s>_maximum` (positive), with minimum ≤ default ≤ maximum.
 */
export const RANGE_LIMITS = {
  width: "positive",
  height: "positive",
  num_images: "positive",
  num_inference_steps: "nonnegative",
  num_results: "positive",
} as const;
export const RANGE_BOUNDS = ["minimum", "default", "maximum"] as const;
type RangeLimitKey = `${keyof typeof RANGE_LIMITS}_${(typeof RANGE_BOUNDS)[number]}`;

/**
 * Technical caps. The router reads `max_output_tokens`, `rpm`, `tpm`, and
 * `max_images_per_prompt`; a non-integer `max_output_tokens` on an enabled
 * model breaks the whole model list. `_mb` limits hold the
 * provider's published integer in its published unit (MB or MiB), unconverted.
 */
export const LIMIT_FIELDS = {
  max_input_tokens: "positive",
  max_output_tokens: "positive",
  max_prompt_length: "positive",
  min_cacheable_prompt_tokens: "positive",
  tool_use_system_prompt_tokens: "positive",
  explicit_cache_granularity_tokens: "positive",
  rpm: "positive",
  tpm: "positive",
  tps: "positive",
  max_file_size_mb: "positive",
  max_image_size_mb: "positive",
  /** The request payload limit as published (Vertex: compressed). */
  max_request_size_mb: "positive",
  max_images_per_prompt: "positive",
  max_video_seconds_per_request: "positive",
  max_edge_px: "positive",
  edge_multiple_px: "positive",
  min_total_pixels: "positive",
  max_total_pixels: "positive",
  experimental_above_total_pixels: "positive",
  max_long_edge_to_short_edge_ratio: "ratio",
  embedding_dimensions: "dimensions",
  ...(Object.fromEntries(
    Object.entries(RANGE_LIMITS).flatMap(([subject, minimum]) =>
      RANGE_BOUNDS.map(bound => [`${subject}_${bound}`, bound === "minimum" ? minimum : "positive"]),
    ),
  ) as Record<RangeLimitKey, "positive" | "nonnegative">),
} as const satisfies Record<string, FieldKind>;

/**
 * Model metadata. A key belongs here only if its value is a fact about the
 * model that an official provider source states, or routing or descriptive
 * data the catalog must author for the record. Sync merges published keys
 * into stored metadata and never removes one, so do not drop a key a reader
 * uses.
 * The router reads: `display_name`, `description`, `upstream_model`,
 * `provider_override`, `fallback_policies` (routing; must be an array),
 * `preview`, `deprecated`, `deprecated_date`, `retirement_date`,
 * `release_date`, `replaced_by` (lifecycle), `aliases`, and `options` (image
 * playground). Deployment settings stay out of the catalog.
 */
export const METADATA_FIELDS = {
  display_name: "text",
  description: "string",
  source_url: "url",
  /** Provider model ID when it differs from the catalog ID. */
  upstream_model: "text",
  /** Only `"autofallback"`, together with a nonempty `fallback_policies`. */
  provider_override: "autofallback",
  /**
   * Ordered fallback targets, each the `<provider>/<model>` of another catalog
   * record; the router uses the first five.
   */
  fallback_policies: "list",
  aliases: "list",
  regions: "list",
  reasoning_efforts: "list",
  release_date: "date",
  knowledge_cutoff: "date",
  preview: "bool",
  /** Superseded but still callable until `retirement_date`. */
  deprecated: "bool",
  deprecated_date: "date",
  /** On and after this date the model must be disabled. */
  retirement_date: "date",
  deprecated_reason: "text",
  /**
   * The provider's named replacement: the exact `model` of another record in
   * the same file. The router returns it in the retired-model reply while
   * the target is enabled.
   */
  replaced_by: "text",
  /** Weight quantization, e.g. "FP8". */
  quantization: "text",
  /** Request option values by option name. */
  options: "options",
  catalog_note: "text",
} as const satisfies Record<string, FieldKind>;
export const REQUIRED_METADATA = ["display_name", "description", "source_url"] as const;

/**
 * The value kinds of `LIMIT_FIELDS` and `METADATA_FIELDS`, with their TypeScript
 * types. `generate-schema.ts` and `validate-catalogs.ts` each map every kind
 * with `satisfies Record<FieldKind, ...>`, so a new kind fails the type check
 * until both handle it.
 */
interface FieldValue {
  positive: number;
  nonnegative: number;
  dimensions: number[];
  ratio: string;
  text: string;
  string: string;
  url: string;
  date: string;
  bool: boolean;
  list: string[];
  options: Record<string, string[]>;
  autofallback: "autofallback";
}
export type FieldKind = keyof FieldValue;
type Fields<T extends Record<string, FieldKind>> = { -readonly [K in keyof T]?: FieldValue[T[K]] };

export type ModelLimits = Fields<typeof LIMIT_FIELDS>;
export type ModelMetadata = Fields<typeof METADATA_FIELDS> &
  Required<Pick<Fields<typeof METADATA_FIELDS>, (typeof REQUIRED_METADATA)[number]>>;

// =============================================================================
// RECORD & FILE
// =============================================================================

export interface ModelModalities {
  input: ModelInputModality[];
  output: ModelOutputModality[];
}

export interface ExtractedModel {
  /** Catalog ID, unique within `provider`. The router routes by this name. */
  model: string;
  /** The catalog file stem, registered in `providers.json`. */
  provider: string;
  mode: ModelMode;
  isEnabled: boolean;

  /** Standard USD per 1M tokens as decimal strings, e.g. `"0.2900000000"`, or `null`. */
  inputTokensPricePerMillion: Price;
  outputTokensPricePerMillion: Price;
  cachedTokensPricePerMillion: Price;
  cachingTokensPricePerMillion: Price;
  /** Omitted when empty. */
  additionalPricePerMillion?: AdditionalPricing;

  contextWindow: number | null;
  capabilities: ModelCapability[];
  modalities: ModelModalities;
  /** Unique `HTTPS_URL_PATTERN` endpoints; at least one when `isEnabled`. */
  backendUrls: string[];
  /** Omitted when empty. */
  limits?: ModelLimits;
  metadata: ModelMetadata;
}
export const MODEL_RECORD_KEYS = [
  "model",
  "provider",
  "mode",
  "isEnabled",
  ...Object.values(TOP_LEVEL_PRICE_COLUMNS),
  "additionalPricePerMillion",
  "contextWindow",
  "capabilities",
  "modalities",
  "backendUrls",
  "limits",
  "metadata",
] as const satisfies readonly (keyof ExtractedModel)[];

export interface ModelCatalogFile {
  version: typeof CATALOG_ENVELOPE_VERSION;
  /** Optional export time: an `isDateTime` string. */
  exportedAt?: string;
  models: ExtractedModel[];
}
