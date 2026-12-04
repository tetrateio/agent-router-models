# Model Catalogs

These files list the providers and models for the Tetrate Agent Router (TARS), along with each model's prices and limits. Catalog sync loads them into the router, and its dashboard imports them.

## Files

| File | Holds |
| --- | --- |
| `providers.json` | The list of providers. Each provider has one catalog file below. |
| `anthropic.json` | Anthropic |
| `openai.json` | OpenAI |
| `gemini.json` | Google Gemini API |
| `xai.json` | xAI |
| `groq.json` | Groq |
| `deepinfra.json` | DeepInfra |
| `vertex.json` | Google Vertex AI (Agent Platform) |
| `vertexanthropic.json` | Anthropic Claude models on Google Vertex AI |
| `CHANGELOG.md` | What each update changed, its sources, and open items |

Keep the `.json` files in the repository root with these names. Deployments download them by URL.

## Read next

| You want to | Read |
| --- | --- |
| Learn the record format and its rules | [docs/schema.md](docs/schema.md) |
| Read the catalog from code, or price a request | [docs/consumers.md](docs/consumers.md) |
| Understand why the schema looks this way, or change it | [docs/decisions.md](docs/decisions.md) |
| Add or update models | [AGENTS.md](AGENTS.md), then [docs/schema.md](docs/schema.md). Agents use the [update-models skill](.agents/skills/update-models/SKILL.md). |

## Folders

| Folder | Holds |
| --- | --- |
| `schemas/` | `models.ts` is the schema source: types and key lists. `catalog.schema.json` is generated from it. `providers.ts` describes `providers.json`. |
| `scripts/` | `check.ts` runs every check. Also `generate-schema.ts`, the validator `validate-catalogs.ts` with its policy checks `catalog-policy.ts`, and the formatting helper `jsonfmt.ts`. |
| `tests/` | Tests for the validator, the policy checks, the command line, the key patterns, and the types |
| `docs/` | The guides above |
| `announcements/` | Drafts of the release posts |
| `.agents/skills/update-models/` | The update skill. Also linked at `.claude/skills/update-models`. |
| `audits/` | Local source evidence and reports. Git ignores this folder. |

## Validate

You need [Bun](https://bun.sh). Run this before you commit:

```sh
bun scripts/check.ts
```

It runs every check, and CI runs the same script:

- The generated JSON Schema matches `models.ts`.
- Every catalog passes the JSON Schema, and no catalog or `providers.json` repeats a JSON key.
- The tests pass.
- `providers.json` and every catalog pass the validator.
- The types compile.

It installs the pinned versions of the tools it uses, so Bun is all you need. After you change `schemas/models.ts`, run `bun scripts/generate-schema.ts` first.

The checks prove that the files are consistent, but not that the prices are right. Only the provider's official pages prove that.

`bun scripts/jsonfmt.ts` reports, for each catalog, whether a script may rewrite the whole file or it must be edited by hand. It is a helper, not a check.

## Updates

An AI agent runs each update with the update-models skill. It reads each provider's change feed and pages, and applies what changed: prices, limits, capabilities, new models, deprecations, and retirements. Then it runs the checks and adds a dated entry to the top of `CHANGELOG.md`.
