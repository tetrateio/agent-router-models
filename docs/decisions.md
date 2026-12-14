# Why the Schema Looks This Way

[schema.md](schema.md) says what the rules are. This page says why, and which other options were turned down. Read it before you change the shape of the schema. A normal price or model update only needs schema.md.

## The fixed rule

The router and the dashboard must keep working without a code change. So these stay as they are:

- The file wrapper `"version": "1.0"` and the camelCase record fields.
- The values of `mode`, `capabilities`, and `modalities`. The dashboard keeps fixed lists of them.
- The `image_generation` shape (quality, then size, then a price string) and the `image_tokens` key names, because billing reads them.
- The limits and metadata keys in [consumers.md](consumers.md#stable-keys).

The rest of `additionalPricePerMillion`, `limits`, and `metadata` was free to design. Renaming a key in `additionalPricePerMillion` changes the [public model API](consumers.md#public-model-api) but needs no code change. The 2026-12-03 entry in `CHANGELOG.md` lists [every renamed key](../CHANGELOG.md#renamed-keys).

[How sync treats changes](consumers.md#how-sync-treats-changes) shaped two choices. Catalog sync merges `metadata` and never removes a key, so a misspelled key would stay in synced data until someone removes it in the dashboard. So `metadata` is closed. Catalog sync stores a section again when one of its keys is new, so renamed keys reach synced data.

## Goals

After the fixed rule, three goals count the same:

- **Coverage.** Every price or limit that a provider publishes for a catalog endpoint has a key, or is written down as a known gap.
- **Small.** As few ideas, keys, and lines as possible.
- **General.** Shared ideas instead of names tied to one provider or one value.

Catching typos is a safety check, not a goal. It counted only where a test run showed that it mattered.

Every fact comes from the provider's live official page. A saved copy only shows where to look: on 2026-12-03, a copy saved two days earlier was already wrong about four facts.

## Decisions

### D1. Prices are strings

Every price is a decimal string, as the four top-level prices already were. The stable image keys are read as strings, so a JSON number there makes the price unreadable. With one type for every price, a reader never has to handle both.

### D2. Zero, null, and missing

`"0"` is free, `null` is published as unavailable, and a missing key is not published. A billing system that read `null` or a missing key as $0 would charge nothing for paid use, so the three stay apart.

### D3. Service tiers store full prices

A service tier never stores a factor. When a provider publishes only a percentage, the catalog stores the computed prices and `CHANGELOG.md` names the percentage. A reader never has to guess which base price a factor applies to.

### D4. Keys follow closed patterns

Each family of keys is a pattern built from short word lists in `models.ts`. The generator writes each pattern into `catalog.schema.json` as `patternProperties` with `additionalProperties: false`, so the JSON Schema rejects an unknown key by itself.

The test for "general enough":

> A new instance of an existing idea is one word in one list in `models.ts`, with no change to the validator, the generator, or a second list. A new parameter value (a cache time, a window, a threshold, or a size) needs no change. No key carries a provider's brand.

Every word in a list, and every limit and metadata key, must be used by at least one record. `tests/grammar.test.ts` checks this. An unused word is a guess about the future. Words copied from a fixed list are the exception: the rate media come from `MODEL_INPUT_MODALITIES`, so `document` exists even though no record prices it yet.

**Turned down: open keys, plus a check for names that look like typos.** In this design, `services`, `tools`, `multipliers`, and most `limits` would accept any name, and a check would flag names close to existing ones. It was the most general idea, but test runs showed these problems:

- It missed almost every typo when all records shared one misspelled new key, such as a new tier `ultrafsat`.
- It let through 100% of typos in keys that only one record uses.
- It flagged real keys as typos of their neighbors, such as Groq's `itpm` and `otpm` and OpenAI's `ipm`.
- It accepted `services.default`, which would be a second Standard tier.

Closed patterns are just as easy to extend in the cases that really happen, and they keep every key rule inside `catalog.schema.json`.

### D5. Durations are a parameter

Cache times and completion windows are a number followed by `m` or `h`, as in `cache_write_12h` and `background_2h`.

- A duration is a number the provider publishes, like a context-tier `threshold`. A wrong duration is a wrong fact, the same kind of mistake as a wrong price, and no list can stop either one.
- A fixed list of times would still accept a typo that happens to match another time on the list.
- A duration is 1 to 59 minutes or a whole number of hours (`5m`, `1h`, `12h`, never `60m`), so each time has one spelling. The JSON Schema and the validator use the same pattern. No provider publishes a time such as 90 minutes, so the simpler pattern costs nothing today.
- No provider publishes cache times in days, so there is no `d`.

This made three new keys free to add: `cache_write_12h`, `background_2h`, and `background_8h`.

### D6. One pattern for token-rate keys

The keys are `[<medium>_]input`, `[<medium>_]cached_input`, `[<medium>_]cache_write[_<duration>]`, `output`, and `audio_output`.

- Text is the default, so text keys have no prefix.
- Images have their own sections, `image_tokens` and `image_generation`, whose names are fixed by [the fixed rule](#the-fixed-rule).
- The media are the input modalities minus text and image, so a new medium needs no change here.
- `output` takes a prefix only for a medium that is also an output (`audio`). The pattern enforces this, so `video_output` fails in the JSON Schema itself.

### D7. Service tiers

The tiers are `batch`, `flex`, `fast_mode`, `priority`, `ultrafast`, and `background_<duration>`. Each one is something a caller picks per request.

- `ultrafast` is OpenAI's `service_tier: "ultrafast"`, the same kind of value as `flex`. It is not a brand.
- The background window is a request parameter (`background_options.completion_window`), so it is a duration.

Turned down:

- **Contributor.** It is an invite-only account state with its own data terms, not a per-request choice.
- **Deferred.** It exists only on Google's Interactions API, and the catalog records GenerateContent endpoints.
- **`default` or `standard`.** Standard is the top-level prices.

### D8. Tool keys name a tool and a unit

There are 7 tools and 8 units. Each tool names the capability it needs, so the AGENTS.md rule "a tool price needs its capability" is one table lookup.

**Why the Google grounding keys were renamed.** Four grounding keys, such as `grounding_google_search_per_thousand`, mixed two or three billing units across 103 values:

- Gemini 2.5 Search costs $35 per 1,000 grounded prompts.
- Vertex Gemini 3 and later costs $14 per 1,000 queries, and one prompt can make several queries.
- The Gemini API bills Gemini 3 and later per 1,000 requests.

Adding these up under one key hides a real difference in cost. Each key now names the unit its page bills by.

**Why no brands.** Google Search grounding and web search are the same capability, so one key serves every provider. `x_search` stays separate because X Search has its own units: posts and user profiles.

**Units as published.** A key uses the unit and tool that the provider's page bills by, even when the page uses another word. [schema.md](schema.md#tools) gives the two cases: OpenAI container memory (`gib_hour`) and xAI collections search (`file_search`).

Turned down:

- **A list of allowed units for each tool.** It blocks only pairs that nobody publishes, such as `x_search_per_gib_hour`. It can't catch the common mistake, which is the wrong unit among a tool's real units, and it costs one more list per tool.
- **`{ price, unit, capability }` objects.** These would move the capability rule into every tool price in the data, and change the type of every tool price that the public model API returns.

### D9. One regional multiplier

`regional_processing_uplift` replaced three flat keys: `inference_geo_us_multiplier` (Anthropic), `non_global_endpoint_multiplier` (Vertex), and `regional_processing_uplift_multiplier` (OpenAI and xAI). Every provider publishes one 10% regional surcharge per model, each with a different trigger, and no record had two. The one counter-example raised, a separate EU surcharge, had no source. The trigger is documentation, so it lives in a [table in schema.md](schema.md#multipliers), not in the key name.

### D10. Limits

`limits` is a closed list of keys, and each key has a value type. `RANGE_LIMITS` gives each range subject its minimum type, and the validator checks that minimum ≤ default ≤ maximum.

- **Each subject has its own minimum type.** Every draft allowed zero for every minimum. That would have loosened 4 existing checks (`width`, `height`, `num_images`, and `num_results`). Only `num_inference_steps` can be 0.
- **`_mb` keeps the published number.** Vertex publishes 500 MiB. In MB that is 524.288, which is not an integer and is not what the page says.

Turned down: **open limit keys.** In the test run, a misspelled limit passed, and a real key with a different unit (`max_file_size_gb`) was flagged as a typo.

### D11. Metadata

`metadata` stays closed (see [the fixed rule](#the-fixed-rule)). A key belongs there only if an official source states it, or if the catalog must write it for routing or display. Deployment settings, such as a per-request cost cap, stay out even when the router reads them.

**`replaced_by`.** The router names this model in its reply to a request for a retired model, while the replacement is enabled. So the validator checks [the `replaced_by` rules](schema.md#metadata): the target is another model in the same file, it retires later when both models have dates, and the chain never loops.

An earlier draft compared the target's retirement date with the date the checks run, so its answer changed from day to day. Comparing the two models' dates gives the same answer on any day.

**`provider_override` and `fallback_policies` go together.** One without the other means nothing, and readers need `fallback_policies` to be a list.

### D12. Standard image prices are never null

Readers price images from the Standard `image_generation` table and the `image_tokens` input and output keys. With no `null` there, a reader has two cases: a price, or a missing key that means not published. A `null` would look like a published price with no amount. So the validator rejects `null` there, and an unpublished price is left out. Service tiers keep the general rule, where `null` means unavailable.

The rule lives in the validator so Standard and service tiers can share one `ImageGenerationPricing` and one `ImageTokenPricing` type and JSON Schema definition instead of duplicating them. The generated schema states the rule in a `$comment`.

### D13. One provider list

A provider list hard-coded in the scripts repeated `providers.json`, so it was removed, and `providers.json` is now the only list. `provider` must match the router's provider-name rule, `^[a-z0-9]+$`, and the file name. Any other `.json` file in the root fails the checks, so a catalog can't be added without registering its provider. Every listed provider must also have its `<name>.json` file, so a provider can't be registered without its catalog.

### D14. Where each rule lives

- `catalog.schema.json` checks the shape of each value: closed objects, every key pattern, value types, enum values, integer ranges, and the formats of prices, dates, and URLs. `bun scripts/check.ts` runs it on every catalog, and so does CI.
- `scripts/validate-catalogs.ts` also checks structure, so its messages name the record and field. It adds the rules that a JSON Schema cannot express: the order of dates, modality needs, tier order and completeness, the `null` rules, lifecycle, the [policy rules from AGENTS.md](schema.md#modes-capabilities-and-modalities), and references between records and files.
- No check compares key names across files. The patterns already make an unknown key impossible.
- Rules that depend on provider pages are marked *(source rule)* in schema.md. No code can check them.

## Left out on purpose

None of these is a per-record price or limit that a request picks, so each one is a note in `CHANGELOG.md` instead of a key:

- Free grounding allowances and daily caps
- Minimum charges and container session blocks
- Storage prices
- Fixed blocks of search-content tokens
- Per-request fees for breaking usage rules
- Account-state tiers, such as Contributor
- Tuned endpoints, which the catalog has no records for
- Unclear image units on disabled DeepInfra records

Two features were removed because no record used them and no provider page that was checked publishes them: marginal long-prompt pricing (charging only the tokens above a threshold) and per-source web search pricing.

## Where to find more

- Every schema change, key rename, and data fix: the 2026-12-03 entry in `CHANGELOG.md`, including its [table of renamed keys](../CHANGELOG.md#renamed-keys).
- Open questions about data, such as records that need a decision: the newest `CHANGELOG.md` entry, under "Follow-up work".
