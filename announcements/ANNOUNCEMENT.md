*New models*

Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6, on the Claude API and on Google Cloud:

• Claude *Opus 5.6* — *$4 / $20* per 1M tokens, 1,000,000-token context, 128,000 max output. Anthropic now names it the model to start with for most work, including long-running agentic coding. Cache reads cost $0.20, and cache writes $5 (5 minutes) or $8 (1 hour). On the Claude API, Batch is half price. On Google Cloud, fast mode costs *$8 / $40*; the Claude API offers no fast mode for this model.
• Claude *Sonnet 5.6* — *$2 / $10* per 1M tokens, 1,000,000-token context, 128,000 max output. Built for well-scoped coding, agent, and business work. Cache reads cost $0.10, and cache writes $2.50 or $4. Batch is half price on both the Claude API and Google Cloud.

Both read text, images, and PDFs, support tool use, structured outputs, prompt caching, web search, and computer use, and always think, with five effort levels (medium by default). US-only processing on the Claude API, and the `us` and `eu` endpoints on Google Cloud, cost 1.1 times as much.

*Also worth knowing* :information_source:

:rotating_light: *Before you switch to the 5.6 models*
• *Claude Opus 5.6 needs 30-day data retention.* An organization that uses zero data retention, and is not approved for this model, gets an error. Use Claude Opus 5.5 instead.
• Both 5.6 models reject forced tool use, sampling settings, and prefilled replies. Structured outputs can end with the new stop reason `schema_enforcement_failed`. Read Anthropic's migration guides first.
• Claude Opus 5.5 and Sonnet 5.5 are now legacy models. They stay available at the same prices, with no retirement date.

:lock: *Added, but turned off*
• *OpenAI GPT-6.2 Cyber* — *$40 / $200* per 1M tokens ($80 / $300 above 272K input tokens), 1,050,000-token context, 128,000 max output. For authorized security research only: it needs Daybreak Red, a separate model approval, and an IP allowlist.

:no_entry: *Retired since Dec 21*
• No new retirements. *Dec 24* — DeepInfra Inkling Small retires, and it is already off. Use Inkling 2 Small.

:calendar: *Retiring soon*
• *Dec 31* — DeepInfra Phi-4. Use Gemma 4 26B A4B.
• *Jan 10, 2027* — DeepInfra LingSante 3.1 Air VL. DeepInfra names no replacement.
• *Jan 14, 2027* — OpenAI GPT-4o, GPT-4o mini, GPT-4.1, and GPT-4.1 mini. Use GPT-6 Luna.
• *Jan 22, 2027* — Claude Opus 4.5. Use Claude Opus 5.6, or Claude Opus 5.5 without 30-day data retention.
• *Apr 1, 2027* — OpenAI GPT-5.1 and GPT-5.3-Codex. Use GPT-6.2 Sol.

:moneybag: *Price changes*
• No current prices changed.
• *Coming up* — On Jan 1, 2027, Gemini 3.8 Flash and 3.6 Flash go to $1.50 / $7.50, and Gemini Robotics ER 2 goes to $2 / $10. On Jan 12, 2027, cache writes on Gemini Carbon, Neon, Helium, and Hydrogen cost 1.25 times the input price.

:warning: *On promotional rates*
DeepInfra still has 9 promotions with no published end date on enabled models. Budget for the list price.

:globe_with_meridians: *Availability and access*
• *OpenAI* GPT-6 Cyber no longer needs its own model approval; Daybreak Red is enough. It stays turned off in the catalog.
• *Google Cloud* keeps Claude Opus 5.6 and Sonnet 5.6 available until at least Dec 21, 2027.
