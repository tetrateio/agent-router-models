# Reading the Catalog

This page is for code that reads these files: the Tetrate Agent Router (the router), its dashboard, or your own tools. [schema.md](schema.md) defines each key.

## What stays stable

Readers can rely on these:

- Each file is `{ "version": "1.0", "models": [ ... ] }`. Records use the camelCase fields `model`, `provider`, `mode`, `isEnabled`, the four top-level prices, `contextWindow`, `capabilities`, `modalities`, `backendUrls`, `additionalPricePerMillion`, `limits`, and `metadata`.
- `mode`, `capabilities`, and `modalities` use only values that the router and the dashboard accept. The dashboard drops unknown capabilities when it reads a model, and it refuses unknown modes, capabilities, and modalities when it saves or imports one.
- `additionalPricePerMillion`, `limits`, and `metadata` can gain keys. The stable keys below keep their names and JSON types.

### Stable keys

| Key | Used for |
| --- | --- |
| `additionalPricePerMillion.image_generation` | Per-image prices, and the quality and size lists in the image playground |
| `additionalPricePerMillion.image_tokens` | Image-token prices (the input and output keys) |
| `limits.max_output_tokens`, `rpm`, `tpm`, `max_images_per_prompt` | The model list and the image playground |
| `metadata.upstream_model`, `provider_override`, `fallback_policies` | Routing |
| `metadata.deprecated`, `deprecated_date`, `retirement_date`, `preview`, `release_date` | Lifecycle: turning off retired models, and the preview and new badges |
| `metadata.replaced_by` | The reply to a request for a retired model. It names the replacement only while that model is enabled. |
| `metadata.display_name`, `description`, `aliases`, `options` | Display names and the image playground |

A wrong JSON type in these keys affects more than one model. The validator checks their types, and it also checks the typed metadata in `providers.json`.

### Public model API

The public model API returns the content of `additionalPricePerMillion` under the key `additionalPricePer1M`. A renamed key there changes that API. The 2026-12-03 `CHANGELOG.md` entry lists [every renamed key](../CHANGELOG.md#renamed-keys).

## How sync treats changes

When catalog sync loads the catalog:

- `metadata` is merged into the stored value. Catalog sync never removes a metadata key. Only a dashboard edit or import can.
- A missing or empty (`{}`) `limits` or `additionalPricePerMillion` is skipped.
- A non-empty `limits` or `additionalPricePerMillion` is stored again only when one of its published keys is new or has a new value. A section that only drops keys is not stored again, so synced data keeps the dropped keys until the section is next stored.
- Prices are compared by value, so `8` and `"8"` count as equal. Changing only a price's JSON type does not sync.

So treat every published key as permanent, and ignore keys that [schema.md](schema.md) does not define. When an update removes keys, its `CHANGELOG.md` entry says which keys synced data may keep.

## Price a request

1. **Pick the base rates.** For Standard, use the four top-level prices plus `rates`. For a service tier, use `services.<tier>.rates`. Never fill a missing service price from Standard.
2. **Count the prompt size** as [Long prompts](schema.md#long-prompts) defines it.
3. **Apply long-prompt tiers** from the same place: Standard `context_tiers`, or `services.<tier>.context_tiers`. The last tier that matches sets the rates:

   ```ts
   let rates = baseRates(model, service)
   for (const tier of contextTiers(model, service) ?? []) {
     const matched = tier.comparison === "gte" ? promptTokens >= tier.threshold : promptTokens > tier.threshold
     if (!matched) break
     rates = tier.rates
   }
   ```

4. **Look up each rate.** A `null` or missing rate is not billable. Reject or flag the request; never charge $0.
5. **Apply the regional surcharge.** When the request meets the provider's trigger in [schema.md](schema.md#multipliers), multiply the token prices by `multipliers.regional_processing_uplift`. On Anthropic, this covers long-prompt prices and Batch prices too, but not tool charges.
6. **Add tool charges** from `tools`, using the unit named in each key.
7. **Image models:** price `image_tokens` and `image_generation` as published. [Image prices](schema.md#image-prices) says when a record has both.
