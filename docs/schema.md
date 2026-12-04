# Catalog Schema

This page lists every field and key in a catalog record, with its rules.

- **Why** the rules look this way: [decisions.md](decisions.md). Each section below links to its reason.
- **How to read** the data and price a request: [consumers.md](consumers.md).

[schemas/models.ts](../schemas/models.ts) is the source of the schema, and [catalog.schema.json](../schemas/catalog.schema.json) is generated from it. [The checks](../README.md#validate) run that JSON Schema and [validate-catalogs.ts](../scripts/validate-catalogs.ts) on every catalog. Together they check every rule on this page except the ones marked *(source rule)*. Those depend on what the provider publishes, so only a reviewer who reads the provider's page can check them. Run the checks before you commit.

## At a glance

```text
catalog file   { "version": "1.0", "models": [ record, ... ] }

record
├─ model, provider, mode, isEnabled
├─ 4 Standard text prices        input, output, cached (cache read), caching (cache write)
├─ contextWindow, capabilities, modalities, backendUrls
├─ additionalPricePerMillion     every other price
│  ├─ rates                      more Standard rates: other media, other cache times, per-unit prices
│  ├─ image_tokens               Standard image-token rates
│  ├─ image_generation           Standard price per image, by quality and size
│  ├─ context_tiers              Standard prices for long prompts
│  ├─ services.<tier>            Batch, Flex, ...: the same 4 sections, with full prices
│  ├─ tools                      built-in tool charges
│  └─ multipliers                regional surcharge
├─ limits                        technical caps
└─ metadata                      names, links, lifecycle, routing
```

Most rules follow from five ideas:

1. **The router and dashboard must not need a code change.** So some names and types are fixed. ([why](decisions.md#the-fixed-rule))
2. **Prices are strings.** `"0"` is free, `null` is unavailable, and a missing key is not published. ([why](decisions.md#d2-zero-null-and-missing))
3. **One shape, used again for each tier.** Standard and every service tier use the same four sections, with full prices, never factors. ([why](decisions.md#d3-service-tiers-store-full-prices))
4. **Keys follow patterns made from short word lists.** A new tier, cache time, tool, or unit is one word in one list, and a typo fails the checks. ([why](decisions.md#d4-keys-follow-closed-patterns))
5. **Facts come from official provider pages.** The checks prove that the files agree with each other, not with the provider.

## Example record

`anthropic/claude-haiku-5-5` as of 2026-12-03, shortened: some capabilities, limits, and metadata are left out.

```json
{
  "model": "claude-haiku-5-5", "provider": "anthropic", "mode": "chat", "isEnabled": true,
  "inputTokensPricePerMillion": "0.1000000000",
  "outputTokensPricePerMillion": "0.5000000000",
  "cachedTokensPricePerMillion": "0.0100000000",
  "cachingTokensPricePerMillion": "0.1250000000",
  "contextWindow": 1000000,
  "capabilities": ["code_execution", "prompt_caching", "tool_choice", "vision", "web_search"],
  "modalities": { "input": ["document", "image", "text"], "output": ["text"] },
  "backendUrls": ["https://api.anthropic.com/v1/"],
  "additionalPricePerMillion": {
    "rates": { "cache_write_1h": "0.2" },
    "context_tiers": [{ "threshold": 100000, "comparison": "gt",
      "rates": { "input": "0.5", "output": "2.5", "cached_input": "0.05", "cache_write": "0.625", "cache_write_1h": "1" } }],
    "services": { "batch": {
      "rates": { "input": "0.05", "output": "0.25", "cached_input": "0.005", "cache_write": "0.0625", "cache_write_1h": "0.1" },
      "context_tiers": [{ "threshold": 100000, "comparison": "gt",
        "rates": { "input": "0.25", "output": "1.25", "cached_input": "0.025", "cache_write": "0.3125", "cache_write_1h": "0.5" } }]
    } },
    "tools": { "code_execution_per_hour": "0.05", "web_search_per_thousand_calls": "10" },
    "multipliers": { "regional_processing_uplift": "1.1" }
  },
  "limits": { "max_output_tokens": 128000, "max_request_size_mb": 128 },
  "metadata": {
    "display_name": "Claude Haiku 5.5",
    "description": "For high-volume, latency-sensitive tasks such as classification, extraction, and routing.",
    "source_url": "https://platform.claude.com/docs/en/models/haiku-5-5/overview"
  }
}
```

| Key | Means |
| --- | --- |
| The 4 top-level prices | Standard text prices in USD per 1M tokens: $0.10 input, $0.50 output, $0.01 cache read, and $0.125 cache write (5 minutes) |
| `rates.cache_write_1h` | Writing to a 1-hour cache costs $0.20 |
| `context_tiers` | A prompt over 100,000 tokens pays these rates for the whole request |
| `services.batch` | Batch API prices, with their own long-prompt tier |
| `tools` | $0.05 per container hour of code execution, and $10 per 1,000 web searches |
| `multipliers` | US-only processing (`inference_geo: "us"`) costs 1.1 times the token prices |

## Words used here

| Word | Means |
| --- | --- |
| Standard | Normal processing. Its prices are the 4 top-level prices plus `rates`, `image_tokens`, `image_generation`, and `context_tiers`. |
| Service tier | A processing option that a caller picks per request, such as Batch or Flex. Stored under `services.<tier>`. |
| Context tier | A price bracket for long prompts |
| Base rates | The rates that a context tier replaces. For Standard, the 4 top-level prices plus `rates`. For a service tier, its own `rates`. |
| Duration | A time inside a key, such as `5m`, `1h`, or `12h` |
| Word list | A short list in `models.ts`, such as `SERVICE_TIERS` or `TOOL_UNITS`. Key patterns are built from these lists. |
| Catalog endpoint | The API URL in `backendUrls`. A record's prices and capabilities describe this endpoint only. |

## Prices

- Every price is a non-negative decimal string in USD with no leading zeros, such as `"2.5"` or `"0.0336"` (never `"02.5"`), or `null`. This includes every price inside `additionalPricePerMillion`. ([why](decisions.md#d1-prices-are-strings))
- Multipliers are decimal strings too, never `null`. `threshold`, `contextWindow`, and limits are JSON integers.

| Value | Means |
| --- | --- |
| `"0"` | Free |
| `null` | The provider shows it as unavailable or not billable. Never read it as $0. |
| Missing | Not published, or does not apply. Never copy the price from another tier or service. *(source rule)* |

- Standard image prices are never `null`. In `image_generation.<quality>.<size>` and in the `image_tokens` input and output keys, leave out a price that is not published. ([why](decisions.md#d12-standard-image-prices-are-never-null))
- Leave out `additionalPricePerMillion` and `limits` when they are empty. No section accepts unknown keys.

## Pricing sections

| Section | Holds |
| --- | --- |
| `rates` | Standard rates that the 4 top-level prices don't cover |
| `image_tokens` | Standard image-token rates |
| `image_generation` | Standard price per image: `{ <quality>: { <size>: price } }`. The quality is `low`, `medium`, `high`, `standard`, or `hd`. |
| `context_tiers` | Standard [long-prompt](#long-prompts) brackets |
| `services` | One block per [service tier](#service-tiers) |
| `tools` | [Built-in tool](#tools) charges |
| `multipliers` | The [regional surcharge](#multipliers) |

### Durations

A key that names a cache time or a completion window ends in a duration: 1 to 59 minutes, or a whole number of hours, such as `5m`, `1h`, or `12h`. Write 60 minutes as `1h`, never `60m`. A new duration needs no schema change. ([why](decisions.md#d5-durations-are-a-parameter))

### Rate keys

Text is the default, so text keys have no prefix. Audio, document, and video tokens take a prefix. Images have their own sections. ([why](decisions.md#d6-one-pattern-for-token-rate-keys))

```text
[<medium>_]input     [<medium>_]cached_input     [<medium>_]cache_write[_<duration>]
output               audio_output
```

| Key | Price for | Where | Needs |
| --- | --- | --- | --- |
| `input`, `output`, `cached_input`, `cache_write` | 1M text tokens | Services and context tiers. Standard uses the top-level prices. | — |
| `cache_write_<duration>` | 1M tokens written to a cache that lasts that long | Anywhere | — |
| `<medium>_input`, `<medium>_cached_input`, `<medium>_cache_write[_<duration>]`, such as `audio_input` | 1M tokens of that medium | Anywhere | The medium in `modalities.input` |
| `audio_output` | 1M audio tokens | Anywhere | `audio` in `modalities.output` |
| `cache_storage_per_hour` | 1M stored tokens for one hour | Standard `rates` and `services.<tier>.rates` (not `context_tiers`) | — |
| `input_image` | One input image | Standard `rates` and `services.<tier>.rates` (not `context_tiers`) | `image` in `modalities.input` |

- `cachingTokensPricePerMillion` and `cache_write` are the provider's default cache time: 5 minutes on Anthropic and DeepInfra, and 30 minutes on OpenAI. Any other time uses `cache_write_<duration>`, such as Anthropic's `cache_write_1h` or OpenAI's `cache_write_12h`. *(source rule)*
- In a service's `rates` and in every context tier's `rates`, a block with any text key (`input`, `output`, `cached_input`, `cache_write`, or `cache_write_<duration>`) needs `input`. It also needs `output` when the model outputs text.

### Image prices

- `input_image_tokens_price_per_million` and `cached_input_image_tokens_price_per_million` need image input. `output_image_tokens_price_per_million` and `image_generation` need image output.
- These modality rules apply even when the price is `"0"` or `null`.
- `image_generation` and `output_image_tokens_price_per_million` can be two views of one charge. A reader adds both, so publish both only when the provider says both apply. *(source rule)*

## Service tiers

Why these tiers and not others: [D7](decisions.md#d7-service-tiers).

| Tier | The caller picks it with |
| --- | --- |
| `batch` | The provider's Batch API |
| `flex`, `priority`, `ultrafast` | The provider's `service_tier` request value, such as OpenAI `service_tier: "ultrafast"` |
| `fast_mode` | The provider's fast mode. OpenAI renamed Priority processing to Fast mode. |
| `background_<duration>` | OpenAI Responses `background: true` with `background_options.completion_window` set to that time, on Standard processing without streaming. It is not a `service_tier` value. |

- Store full prices, never a factor. When a provider only gives a percentage of Standard, store the computed prices and name the percentage in `CHANGELOG.md`. *(source rule)* ([why](decisions.md#d3-service-tiers-store-full-prices))
- Each service needs `rates`, `image_tokens`, or `image_generation`. A service with `context_tiers` also needs `rates`.
- A service's `rates` follows the text-key rule in [Rate keys](#rate-keys).

## Long prompts

`context_tiers` sets prices for prompts above a size. Standard uses `context_tiers`, and a service uses `services.<tier>.context_tiers`.

- The prompt size counts every input token: new, cached, cache-write, and media tokens.
- When a tier matches, its rates price the whole request, not just the tokens above the threshold. [consumers.md](consumers.md#price-a-request) shows the lookup.

```json
"inputTokensPricePerMillion": "2.5",
"outputTokensPricePerMillion": "10",
"cachedTokensPricePerMillion": "0.5",
"cachingTokensPricePerMillion": null,
"contextWindow": 256000,
"additionalPricePerMillion": {
  "context_tiers": [
    { "threshold": 32000, "comparison": "gt", "rates": { "input": "5", "output": "15", "cached_input": "1" } },
    { "threshold": 128000, "comparison": "gt", "rates": { "input": "6.25", "output": "18.5", "cached_input": "1.25" } }
  ]
}
```

- Each tier has a positive integer `threshold`, a `comparison` of `"gt"` (more than) or `"gte"` (at least), and a non-empty `rates` map of token-rate keys.
- Each tier starts at a larger prompt size than the tier before it. A `"gt"` tier starts at `threshold` + 1 tokens, and a `"gte"` tier starts at `threshold`.
- Each threshold must be reachable within `limits.max_input_tokens`, or within `contextWindow` when there is no `max_input_tokens`. A threshold equal to that cap works only with `"gte"`.
- Each tier is complete on its own. A rate that has a number in the base rates or in the tier before must appear again, as a number or as `null`.
- A tier can give a number only to a key that had a number immediately before it: in the base rates for the first tier, or in the tier before for a later tier, within Standard or the same service tier.
- Each tier's `rates` follows the text-key rule in [Rate keys](#rate-keys).
- Text rates never go down from one tier to the next. Media rates may, as Vertex Gemini 2.5 Flash audio does above 200K tokens.
- A model with tiers needs at least one tier rate that is a number. The tiers of Standard or of one service tier may hold only `null` rates, to record a provider's empty table cells, if other tiers of the record have a number.

## Tools

A tool key is `<tool>_per_<unit>`. The tool names the capability the model must have. The unit is the one the provider's page bills by. ([why](decisions.md#d8-tool-keys-name-a-tool-and-a-unit))

| Tool | Needs capability | Covers |
| --- | --- | --- |
| `web_search` | `web_search` | Anthropic, OpenAI, and xAI web search, and Google Search grounding on Gemini and Vertex |
| `x_search` | `web_search` | xAI X Search |
| `maps_search` | `web_search` | Google Maps grounding on Gemini and Vertex |
| `enterprise_web_search` | `web_search` | Vertex Web Grounding for Enterprise |
| `code_execution` | `code_execution` | Anthropic and xAI code execution, and OpenAI Hosted Shell and Code Interpreter containers |
| `file_attachments` | `file_upload` | xAI attachment search |
| `file_search` | None, because it searches the customer's own data | xAI collections search (xAI lists `collections_search` and `file_search` as one tool), and Vertex grounding with your data. OpenAI prices file search for the Responses API only. |

| Unit | One unit is |
| --- | --- |
| `thousand_calls` | 1,000 tool calls |
| `thousand_queries` | 1,000 search queries. One prompt may make several (Vertex "Grounding Queries", Google Maps "search queries"). |
| `thousand_prompts` | 1,000 grounded prompts, charged once each however many queries they make (Gemini 2.5 grounding, and Vertex grounding with your data on Gemini 3 and later) |
| `thousand_requests` | 1,000 requests, as the page words it (Gemini API Google Search on Gemini 3 and later, and Vertex grounding with your data on Gemini 2.5) |
| `thousand_posts`, `thousand_user_profiles` | 1,000 X posts or user profiles returned |
| `hour` | One container hour |
| `gib_hour` | 1 GiB of container memory for one hour. OpenAI writes "GB" but defines it as 2^30 bytes in a pricing footnote, so the key says `gib`. |

- A tool key needs its capability even when its price is `null`.
- Store the price in effect today. Put a scheduled price in `CHANGELOG.md` until it starts. *(source rule)*
- A price with no matching key, such as a minimum charge, a session block, or an unclear image unit, goes in the `CHANGELOG.md` notes and the local `audits/` files. *(source rule)*

## Multipliers

`regional_processing_uplift` is a decimal string from 1 to 100 (never `null`). When a request meets the provider's trigger below, it multiplies the record's token prices. Each provider has one regional surcharge, set off by its own trigger. ([why](decisions.md#d9-one-regional-multiplier))

| Provider | Applies when |
| --- | --- |
| Anthropic | The request sets `inference_geo: "us"` (Claude 4.6 and later) |
| OpenAI | The request uses a data residency (regional processing) endpoint, for models released on or after March 5, 2026 |
| xAI | The request uses the US regional endpoint, `https://us.api.x.ai/v1` |
| Vertex | The request uses a non-global endpoint (generally available Gemini 3 and later) |

- On Anthropic, it applies to every token price: input, output, cache reads, and cache writes. That includes long-prompt prices, such as Claude Haiku 5.5 above 100,000 tokens, and Batch prices. It is a per-token factor, so it does not apply to per-call tool charges.
- For the other providers, the catalog records only the trigger. Their pages give the exact scope.

## Limits

Why limits work this way: [D10](decisions.md#d10-limits).

- Technical caps only, as JSON integers from 1 to 2,147,483,647. `num_inference_steps_minimum` may also be 0.
- Two limits are not single integers: `embedding_dimensions` is a nonempty list of unique positive integers, and `max_long_edge_to_short_edge_ratio` is a string of two positive integers, such as `"21:9"`.
- `max_input_tokens` cannot be more than `contextWindow`.
- `RANGE_LIMITS` lists the range subjects. Each subject has `<subject>_minimum`, `_default`, and `_maximum`, and minimum ≤ default ≤ maximum.
- `max_file_size_mb`, `max_image_size_mb`, and `max_request_size_mb` hold the provider's number in the provider's unit (MB or MiB), not converted. `max_request_size_mb` is the request size limit as published (on Vertex, compressed). *(source rule)*
- `min_cacheable_prompt_tokens` covers both explicit and automatic caching. *(source rule)*

## Metadata

- Required: `display_name`, `description`, and an `https://` `source_url`.
- A key belongs here only if an official provider source states it, or if the catalog must write it for routing or display. A setting that a deployment chooses stays out. *(source rule)* ([why](decisions.md#d11-metadata))
- Dates are real `YYYY-MM-DD` dates, and `deprecated_date` is not after `retirement_date`.
- Lists (`aliases`, `fallback_policies`, `regions`, and `reasoning_efforts`) are nonempty and have no repeated entries. `options` is a nonempty map from nonempty names to nonempty lists of unique nonempty strings.
- `preview` means the model is not generally available yet. `deprecated` means it has a replacement but can still be called until its `retirement_date`.
- `provider_override: "autofallback"` and a non-empty `fallback_policies` appear together or not at all.
- `replaced_by` names the provider's replacement model:
  - The model is `deprecated: true` or has a `retirement_date`.
  - The value is the exact `model` of another record in the same file: not `<provider>/<model>`, and not the model itself.
  - When both models have a `retirement_date`, the replacement retires later.
  - Replacements never loop back to a model already in the chain.
  - The value has no provider in it. If another catalog has a record with the same `model`, it must be the same model, so the name means one thing wherever a reader looks it up. *(source rule)*

## Records and files

- `provider` matches `^[a-z0-9]+$` and the file name. ([why](decisions.md#d13-one-provider-list))
- `contextWindow` is a positive integer up to 2,147,483,647, or `null`.
- Every URL (`backendUrls`, `source_url`, and `apiBaseUrl`) starts with a lowercase `https://`.
- `backendUrls` has no repeated entries. An enabled record has at least one.
- A model must be disabled on and after its `retirement_date` (UTC).
- `providers.json` lists every provider, each with an `apiBaseUrl` and metadata of the right types. Every listed provider has a `<name>.json` file, and any other `.json` file in the root fails the checks.
- Each `(provider, model)` pair is unique.
- Each `fallback_policies` entry is written `<provider>/<model>` and names a record in a catalog, not the record itself. It must be enabled when its source model is enabled. The router looks up each entry by its full text as a model name.

## Modes, capabilities, and modalities

[AGENTS.md](../AGENTS.md) holds the source rules: which models the catalog accepts, and how documented features map to capabilities. The checks enforce these parts:

- An enabled record has mode `chat`, `embedding`, `image_generation`, or `responses`. A record in another mode, such as `rerank`, stays disabled.
- An enabled record takes text input and outputs text or image (never audio, even alongside text). An `embedding` record may output embeddings instead.
- Image input needs `vision`, audio input needs `speech_recognition`, and image output needs `image_generation`.
- Function calling, tool use, and parallel function calling are `tool_choice`. The capabilities `function_calling` and `parallel_function_calling` are not allowed.
- Image generation can be enabled only for `openai` and `gemini`. This covers `mode: "image_generation"`, image output, and the `image_generation` capability. Image input alone does not count.

## Changing the schema

A new instance of an existing idea is one word in one list in `models.ts`. A new parameter value, such as a duration, a threshold, or a size, needs no change at all. ([why](decisions.md#d4-keys-follow-closed-patterns))

| To add | Change |
| --- | --- |
| A cache time or a background window | Nothing. Use `cache_write_<duration>` or `background_<duration>`. |
| A service tier | Add it to `SERVICE_TIERS`, or to `WINDOWED_SERVICE_TIERS` if it takes a window. Add a row to the [Service tiers](#service-tiers) table. |
| A tool or a billing unit | Add it to `TOOLS` with its capability, or to `TOOL_UNITS`. |
| A priced medium | Add it to `MODEL_INPUT_MODALITIES` after the router and the dashboard accept it. The rate keys follow. |
| A limit | Add it to `LIMIT_FIELDS` with its type, or add a subject to `RANGE_LIMITS`. |
| A metadata key | Add it to `METADATA_FIELDS`, only if it passes the [metadata rule](#metadata). Never remove a key that readers use. |

In the same change, add a record that uses the new word, limit, or metadata key, because `tests/grammar.test.ts` fails on an unused one. Then run `bun scripts/generate-schema.ts` and [all the checks](../README.md#validate).
