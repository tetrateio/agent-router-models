# 2026-12-22 TARS MODEL UPDATE

This update covers the eight API catalogs and the ChatGPT catalog. The run read each provider's change feed from December 21 to December 22, 2026. DeepInfra has no feed, so its index was compared with the December 21 capture. Every record was compared with its provider's pages. The API catalogs now contain 561 records, up from 556: 5 added (4 enabled) and none removed. The ChatGPT catalog is unchanged, with 12 disabled records.

## New Models:

- [Anthropic] Claude Opus 5.6 (`claude-opus-5-6`) launched on December 21, 2026. Anthropic now names it the model to start with for most work, including long-running agentic coding and knowledge work. It reads text, images, and PDFs and returns text. The context window holds 1,000,000 tokens, and one response holds up to 128,000 tokens, also on Batch. Thinking is always on, with five effort levels (low, medium, high, xhigh, and max); the default is medium. It supports tool use, structured outputs, prompt caching, web search, code execution, computer use, and the Files API. It costs $4 for input and $20 for output per million tokens. Cache writes cost $5 (5 minutes) and $8 (1 hour), and cache reads cost $0.20. Batch costs half. US-only processing costs 1.1 times as much. The Claude API offers no fast mode for this model. Claude Opus 5.6 needs 30-day data retention: an organization that uses zero data retention, and is not approved to use this model with it, gets an error.
- [Anthropic] Claude Sonnet 5.6 (`claude-sonnet-5-6`) launched on December 21, 2026, for well-scoped coding, agent, and business work. It reads text, images, and PDFs and returns text. The context window holds 1,000,000 tokens, and one response holds up to 128,000 tokens, also on Batch. Thinking is always on and cannot be turned off, with five effort levels; the default is medium. It supports the same tools and features as Claude Opus 5.6. It costs $2 for input and $10 for output per million tokens. Cache writes cost $2.50 (5 minutes) and $4 (1 hour), and cache reads cost $0.10. Batch costs half. US-only processing costs 1.1 times as much.
- [Anthropic] Code written for Claude Opus 5.5 or Claude Sonnet 5.5 can break on the new models. Both new models reject forced tool use, sampling settings, and prefilled replies. Structured outputs and strict tool calls can end with the new stop reason `schema_enforcement_failed` when the output never matches the schema. Thinking summaries arrive only after the reasoning ends. Read Anthropic's migration guides before you switch.
- [VertexAnthropic] Claude Opus 5.6 on Google Cloud (`claude-opus-5-6`) is generally available since December 21, 2026. It reads text, images, and PDFs and returns text. The context window holds 1,000,000 tokens, and one response holds up to 128,000 tokens. It supports function calls, structured outputs, prompt caching, computer use, and web search. It uses adaptive thinking only; a request that sets a thinking budget gets a `400` error. It costs $4 for input, $0.20 for cached input, and $20 for output per million tokens. A 5-minute cache write costs $5 and a 1-hour cache write $8. Fast mode costs twice as much for every token type: $8, $0.40, $40, $10, and $16. Web search costs $10 per 1,000 searches. It runs on the global, `us`, and `eu` endpoints; `us` and `eu` cost 1.1 times the global price. The global endpoint allows 4,000 requests and 40,000,000 input tokens per minute. Google keeps it available until at least December 21, 2027.
- [VertexAnthropic] Claude Sonnet 5.6 on Google Cloud (`claude-sonnet-5-6`) is generally available since December 21, 2026. It reads text, images, and PDFs and returns text. The context window holds 1,000,000 tokens, and one response holds up to 128,000 tokens. It supports function calls, structured outputs, prompt caching, computer use, web search, and batch predictions. It uses adaptive thinking only. It costs $2 for input, $0.10 for cached input, and $10 for output per million tokens. A 5-minute cache write costs $2.50 and a 1-hour cache write $4. Batch costs half: $1, $0.05, and $5, with cache writes at $1.25 and $2. Web search costs $10 per 1,000 searches. It runs on the global, `us`, and `eu` endpoints; `us` and `eu` cost 1.1 times the global price. Google grants its quota when you enable the model. Google keeps it available until at least December 21, 2027.

## Deprecated Models:

- [Anthropic] Claude Opus 4.5 (`claude-opus-4-5` and `claude-opus-4-5-20251101`) still retires on January 22, 2027. Anthropic now names Claude Opus 5.6 as the replacement. Organizations that cannot use 30-day data retention should move to Claude Opus 5.5.

## Other Updates:

- [Anthropic] Claude Opus 5.5 and Claude Sonnet 5.5 are now legacy models. They stay available at the same prices, with no retirement date.
- [VertexAnthropic] Google no longer calls Claude Opus 5.5 its most advanced Opus model. Its prices and limits do not change.
- [OpenAI] GPT-6 Cyber (`gpt-6-cyber`) no longer needs its own model approval. Any API organization with Daybreak Red can use it. The record stays off, because Daybreak Red is still an approved-access program.
- [OpenAI] OpenAI lists a new legal configuration, GPT-6.3 Astra for Law (`gpt-6.3-astra-law`), at a promotional price through March 31, 2027. It has no model page, so it stays out of the catalog.
- [Gemini/xAI/Groq/DeepInfra/Vertex/ChatGPT] No model, price, limit, or date changed. Every record still matches its provider's pages.

## Notes:

### Models that are added but not enabled

- [OpenAI] GPT-6.2 Cyber (`gpt-6.2-cyber`) is added but not enabled. OpenAI released it on December 21, 2026, for authorized security research: finding vulnerabilities in code and binaries and checking fixes. It needs Daybreak Red, a separate model approval, and an IP allowlist or an approved workload identity setup, so the record stays off, as for GPT-6 Cyber. It works only in the Responses API. It accepts text and returns text. The context window holds 1,050,000 tokens. One request accepts up to 922,000 input tokens and returns up to 128,000 output tokens. It supports reasoning, structured output, and prompt caching. It costs $40 for input, $2 for cached input, $50 for a 30-minute cache write, $100 for a 12-hour cache write, and $200 for output per million tokens. Above 272,000 input tokens it costs $80, $4, $100, $200, and $300. The pricing page lists no Batch, Flex, or Fast mode price for it.

### Follow-up work

- [Anthropic] Claude Opus 5.6 is enabled, like the Claude Fable models, which carry the same 30-day data retention requirement. If the router's Anthropic organization uses zero data retention, the record should be disabled, and the Claude Opus 4.5 replacement should go back to Claude Opus 5.5.
- [Anthropic] The deprecations page now names Claude Sonnet 5.6 as the replacement for the retired Claude Sonnet 4.5. The two retired records keep Claude Sonnet 5.5, the replacement named when they retired on November 30, as the catalog does for retired DeepInfra models.
- [Anthropic] Claude Opus 5.6 and Claude Sonnet 5.6 reject forced tool use (`tool_choice` types `any` and `tool`). Their migration guides list this as a change only for older models, so Claude Opus 5.5 and Claude Sonnet 5.5 likely reject it already. The records keep the `tool_choice` capability, which marks tool use in this catalog, as `claude-opus-5-5` and the Claude Fable records do.
- [Anthropic/VertexAnthropic] Claude Haiku 4.5 (`claude-haiku-4-5` and `claude-haiku-4-5-20251001`) still falls back to the Google Cloud Claude Haiku 4.5 record, which shuts down on February 28, 2027. The fallback must change before then. The two disabled Claude Sonnet 4.5 records still fall back to the disabled Google Cloud Sonnet 4.5 record; no request breaks.
- [Anthropic] The model deprecations page still shows Claude Haiku 4.5 as Active, with a retirement "not sooner than October 15, 2026". That date has passed, but it is still tentative, so the record stays enabled with no retirement date.
- [Anthropic] Async tools (launched December 9, 2026) still have no catalog field; Anthropic now lists them for Claude Opus 5.6 and Claude Sonnet 5.6 too. Thinking titles (beta, December 21) have no field either. Retired records keep their release date, knowledge cutoff, abilities, and limits, though Anthropic no longer publishes them. The four disabled Claude Opus 4 and Claude Sonnet 4 records keep a 1,024-token caching minimum that the prompt caching page no longer lists.
- [VertexAnthropic] The partner pricing page lists Batch prices for Claude Opus 5.6 on Google Cloud: $2 for input, $0.10 for cached input, and $10 for output per million tokens, with cache writes at $2.50 and $4. But its model page does not list batch predictions, and the batch page does not name it. The record has no Batch prices until Google's pages agree.
- [VertexAnthropic] The one-hour cache write for Claude Opus 4.5 is still missing from the global price table. The record keeps $10, the regional $11 divided by 1.1. Claude Opus 4.5 still shuts down on January 22, 2027.
- [OpenAI] The GPT-6.2 Cyber page lists no tools, no streaming, no rate limits, no knowledge cutoff, and no reasoning efforts, so the record has none of them. If OpenAI adds tools to the page, the record needs the matching abilities and tool prices.
- [OpenAI] GPT-6.3 Astra audio still has a published price only for Standard prompts up to 272,000 tokens. The long-context audio cells stay `null`, and the service tiers carry no audio prices. OpenAI bills 1,200 audio input tokens per minute; there is no field for that.
- [OpenAI] Fields that still do not exist: Private Inference (alpha, 40% above Standard), the FedRAMP 10% uplift, the video understanding tool, file storage, ChatKit storage, container session blocks, and the fixed 8,000-token search-content block for `gpt-4o-mini` and `gpt-4.1-mini` web search. Fast mode with EU data residency still ends on January 11, 2027 for `gpt-5.2`, `gpt-5.4`, and `gpt-5.4-mini`.
- [OpenAI] GPT-6.2 Astra and GPT-6.2 Sol Ultrafast stay out: 3 times Standard through February 28, 2027, then 6 times, and US data residency only.
- [OpenAI] Still open: the GPT Image 2.6 Batch conflict (the pricing page lists Batch prices, the model pages say Batch is not supported), the GPT-4o snapshot records, the search preview and audio preview records, the Daybreak aliases (no 12-hour cache write or service prices on their pages), `gpt-5-search-api` (a price but no model page), the GPT Image 2 experimental size threshold, and the `responses` mode of retired `o1-mini` and `o1-preview`, whose pages say the Responses API is not supported.
- [ChatGPT] GPT-5.6 Sol and GPT-5.6 Terra switch to GPT-6.2 Sol and GPT-6.1 Terra in Codex from December 23. GPT-5.6 Sol stays on Daybreak Blue, and workspaces with UAE inference residency keep GPT-5.6 Terra, so the records keep no retirement date. The next run should check whether the models page drops either model after the switch.
- [ChatGPT] The Model Release Notes say GPT-5.6 Luna stays in ChatGPT Work and Codex, but the models page does not list it. It stays out, as decided on December 14.
- [Gemini] From January 12, 2027, cache writes on all Gemini 4 models cost 1.25 times the input price of the service tier, and cache reads stay at 0.05 times. Batch is not part of this change yet. Google's long-decode guide counts Gemini Helium as a Gemini 4 model, so the change likely covers Gemini Carbon, Neon, Helium, and Hydrogen. `cachingTokensPricePerMillion` on these four records must change on that date.
- [Gemini] The January 1, 2027 price increases still stand. Gemini 3.8 Flash and Gemini 3.6 Flash go from $0.75 to $1.50 for input and from $3.75 to $7.50 for output per million tokens, with matching Batch, Flex, Priority, cache, and storage changes. Gemini Robotics ER 2 Preview and Streaming Preview go from $1 to $2 for input and from $5 to $10 for output.
- [Gemini] The caching guide's table names only seven of the catalog's models, so only those seven records carry the 4,096-token minimum. The custom-tools endpoint of Gemini 3.1 Pro Preview is not named and does not carry it.
- [Gemini] The invite-only Contributor tier still costs $2 for input and $10 for output on Gemini Carbon, and $1.50 and $7.50 on Gemini Neon. It has no catalog field.
- [Gemini] Still open: the Flex and Priority conflict of Gemini 2.5 Flash Image (the pricing page has Flex and Priority prices, but the model page says they are not supported), the unpublished Batch prices of Gemini 3 Pro Image and Gemini 3.1 Flash Image, the missing thinking levels of `gemini-robotics-er-2-streaming-preview`, and the grounding allowances without a field.
- [Gemini] Gemini image records store both a per-image price and a per-token image-output price, and Google presents the per-image price as the equivalent of the token price. A reader that adds both counts the charge twice. The OpenAI-compatible image guide still names only two image models, so the endpoint of the other image records also needs a check.
- [Gemini/Vertex/xAI] Provider docs still redirect: Gemini API pages to `aistudio.google.com/docs`, Google Cloud pages to `docs.cloud.google.com/gemini/platform/`, and `docs.x.ai` pages to `docs.grok.com`. Every record keeps its current link, and the two new Google Cloud records use the same path as their siblings. Move the links, and the update procedure's source paths, in one later change. The old xAI API host, `api.x.ai`, still answers, and xAI has named no end date for it.
- [Vertex] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash go to $1.50 for input, $0.15 for cached input, and $7.50 for output per million tokens. Gemini Robotics ER 2 goes to $2, $0.20, and $10, and its cache storage to $1 per hour. On January 12, 2027, Gemini Neon and its Cyber Permissive version, Gemini Hydrogen, and Gemini Helium start billing cache writes at 1.25 times the input price: $3.75 for Neon ($6.75 on Priority) and $1.875 for Hydrogen and Helium ($3.375 on Priority). Until then, cache creation bills at the input price.
- [Vertex] Gemini 3 Flash Preview still has no Standard output price, so the record stays off. GLM-5.2 and DeepSeek-V4.1-Flash have passed their "available until at least" dates with no shutdown notice, so they stay on. DeepSeek-V4.1-Flash-1017 says "at least December 31, 2026".
- [Vertex] The Deferred tier also covers Gemini Helium. It has no field. No grounding price row names Gemini Robotics ER 2; its $14 web search price stays, and its Maps and grounding-with-your-data cells stay empty.
- [Vertex] The OpenAI models on Google Cloud cost 1.1 times their global price on the US endpoint, but the catalog defines the Vertex regional surcharge only for generally available Gemini 3 and later. Whether the seven GPT records should take the `openai/` prefix is still a decision for the catalog owner.
- [Vertex] The open-model Batch prediction page still lists no Llama model, but the Llama 4 Maverick and Scout pages list Batch prediction. Their Batch prices stay until the pages agree.
- [Vertex] The Gemini 4 and Gemini Helium pages give 1,048,576 output tokens, which needs long decodes. The records keep 65,536, the single-response limit. Gemini 3.1 Flash-Lite Image keeps image and text output, although its modalities row says text is input only. Grok 4.1 Fast still has no replacement, because Google gave only examples ("such as Grok 4.2 or Grok 4.3").
- [Vertex] The pricing page still says "Gemini 4 Carbon", "Gemini 4 Neon", "Gemini 4 Argon", and "Gemini 4 Hydrogen", while the model pages use the new names. Text Embedding 005 and Text Multilingual Embedding 002 are still priced per 1,000 characters; the records keep the per-character price times 1,000.
- [Vertex] Watch for Gemini Titanium and GLM-5.3-Flash. Both still have prices on Google Cloud but no model page or model ID.
- [DeepInfra] Inkling Small (`thinkingmachines/Inkling-Small`) still retires on December 24, 2026, at 14:22 UTC. The record is already disabled. After that date, its retirement note should say that it has retired.
- [DeepInfra] Phi-4 (`microsoft/phi-4`) still retires on December 31, 2026, at 21:54 UTC, with `google/gemma-4-26B-A4B-it` as the replacement. The record must be disabled by then. LingSante 3.1 Air VL (`inclusionAI/LingSante-3.1-air-VL`) still retires on January 10, 2027, with no named replacement.
- [DeepInfra] Ling 3.0 Flash, Ling 3.0 Flash VL, Wan 2.6 T2I, and Wan 2.6 Image Edit have retired but are still in the DeepInfra model index, so the disabled records stay. Their model pages still return HTTP 404. Remove the records when they leave the index.
- [DeepInfra] Nine enabled models still show a promotion with no published end date: Kimi K3.1 Pro (5%), Qwen3.8-27B (25%), MiMo-V2.6-Pro (10%), GLM-5.2 (25%), GLM-5.3 (37.5%), DeepSeek-V4-Flash-Vision-Exp (51%), DeepSeek-V4.1-Flash (30%), DeepSeek-V4.1-Flash-1017 (51%), and DeepSeek-V4.1-Flash-1214 (51%). The retired Step-3.7-Flash, MiMo-V2.5, and MiMo-V2.5-Pro also still show one.
- [DeepInfra] The Inkling 2 Small context window conflict stays open: 1,048,576 tokens from the API and the page header, 262,144 in the page body. The record keeps 262,144.
- [DeepInfra] Qwen3.7-Max: DeepInfra still publishes three input-length tiers, and Alibaba still lists `qwen3.7-max` at one flat price. DeepInfra's own rate governs the record. Tier boundaries still read "32K" as 32,000 and "128K" as 128,000 tokens. Batch long-context prices stay at 0.8 times the real-time long-context prices, per the Batch guide.
- [DeepInfra] The six embedding records without the `openai` index tag still need a live request; they stay enabled on the user's 2026-12-01 decision. Image-unit prices on the disabled image records still have no field. The pricing page still omits the four deprecated FLUX models, but their index entries carry the same prices. The four rerank records do not change.
- [xAI] The model pages for Grok 4.5 and Grok 4.3 still list reasoning efforts that the reasoning guide does not. The Grok 4.20 Multi-Agent page still says function calling is supported, but the multi-agent guide says client-side tools are not. The records keep the model-page values.
- [xAI] The $0.05 usage-guideline violation fee, file storage, collection storage, and download prices still have no field. The two Grok Imagine records keep a 20 MB input image limit that no xAI page states, and the `grok-imagine-image` aspect ratios still differ from the image generation guide.
- [Groq] Groq has still published no changelog entry or start date for the December 14 GPT-OSS price increase. groq.com/pricing still redirects to the homepage, so built-in tool prices cannot be checked. The Safety GPT OSS 20B source conflicts are unchanged. The rate limits page gives lower Developer plan base limits than the models page; the records keep the models page values. The records keep Groq's rounded cached prices.
- [All] No browser was available in this run. Every value comes from `curl`. Browser verification is still open for every provider.

### Schema and catalog changes

- [Anthropic] Added `claude-opus-5-6` and `claude-sonnet-5-6` (enabled, `mode: chat`), in the shape of `claude-opus-5-5` and `claude-sonnet-5-5`: `rates.cache_write_1h`, `services.batch.rates`, `tools.web_search_per_thousand_calls` (10), `tools.code_execution_per_hour` (0.05), `multipliers.regional_processing_uplift` (1.1), `limits.max_output_tokens` 128,000, `limits.max_images_per_prompt` 600, `limits.min_cacheable_prompt_tokens` 512, `limits.tool_use_system_prompt_tokens` 287, `knowledge_cutoff` 2026-10-01, and `release_date` 2026-12-21. Neither record has `services.fast_mode`.
- [Anthropic] `metadata.replaced_by` changes from `claude-opus-5-5` to `claude-opus-5-6` on `claude-opus-4-5` and `claude-opus-4-5-20251101`. Their `metadata.deprecated_reason` names the new replacement and Claude Opus 5.5 for organizations without 30-day data retention, as the deprecations page does.
- [VertexAnthropic] Added `claude-opus-5-6` (`mode: chat`, enabled, `regions: [global, us, eu]`, `rates.cache_write_1h`, `services.fast_mode.rates` at 2 times every Standard token price, `tools.web_search_per_thousand_calls`, `limits.max_output_tokens: 128000`, `limits.rpm: 4000`, `limits.tpm: 40000000`), with no `services.batch`. Added `claude-sonnet-5-6` (`mode: chat`, enabled, `regions: [global, us, eu]`, `rates.cache_write_1h`, `services.batch.rates`, `tools.web_search_per_thousand_calls`, `limits.max_output_tokens: 128000`), with no `limits.rpm` or `limits.tpm`. Both copy the capabilities of `claude-opus-5-5` and have `release_date` 2026-12-21 and no `retirement_date`. `metadata.description` changes on `claude-opus-5-5`.
- [OpenAI] Added `gpt-6.2-cyber` (`mode: responses`, `isEnabled: false`) in the shape of `gpt-6-cyber`: `cachingTokensPricePerMillion` 50 for the 30-minute write, `rates.cache_write_12h` 100, one `context_tiers` entry above 272,000 tokens (`gt`) with input 80, cached input 4, output 300, `cache_write` 100, and `cache_write_12h` 200, `limits.max_input_tokens: 922000`, `limits.max_output_tokens: 128000`, and capabilities `prompt_caching`, `reasoning`, and `structured_outputs`. It has no `tools`, `services`, or `regional_processing_uplift`, because the data residency guide does not list cyber models. `metadata.release_date` is 2026-12-21.
- [Gemini/xAI/Groq/DeepInfra/Vertex/ChatGPT] No change.

### Models that stay out of the catalog

- [OpenAI] GPT-6.3 Astra for Law (`gpt-6.3-astra-law`) costs $8 for input, $0.40 for cached input, $10 for a 30-minute cache write, $20 for a 12-hour cache write, and $40 for output per million tokens ($16, $0.80, $20, $40, and $60 above 272,000 input tokens), at a promotional price through March 31, 2027. Its model page returns HTTP 404, so it stays out, with `gpt-6.2-astra-law` and `gpt-6-astra-law`. Earlier exclusions stay, including GPT-Live-1.2, the healthcare configurations, and the realtime, live, transcription, and speech models.
- [ChatGPT] GPT-5.6 Luna and GPT-6.2 Cyber are not on the ChatGPT models page.
- [Gemini] Gemini Live Duplex 1 (`gemini-live-duplex-1`) now bills idle WebRTC sessions at $0.02 per minute. It still works only on the Live APIs and returns audio. Earlier exclusions stay, including the Interactions API agents.
- [Vertex] Gemini Titanium ($6 for input, $0.30 for cached input, and $30 for output per million tokens) and GLM-5.3-Flash ($0.15, $0.03, and $0.50) still have price rows but no model page or documented model ID. Gemini Decision 2 answers only on the Decisions API. Gemini Transcribe 1 and the models named on December 14 stay out for the same reasons.
- [DeepInfra] No model joined or left the DeepInfra index since December 21. The 108 index models outside the catalog stay out for the reasons given on December 21.
- [Groq] Llama 3.1 8B, Llama 3.3 70B, Muse Spark Open, and MiniMax M2.7 are still Enterprise (Contact Sales) models.
- [xAI] The Grok Imagine video models output video, and Grok 4.7 Fast is sold only in Grok Build, not on the API.
- [Anthropic] Claude Mythos Preview (`claude-mythos-preview`) is still deprecated, with its retirement "to be announced" and no published price. Voyage AI embedding models stay out.

### Prices that did not change

- [Anthropic] Every price on the other 29 records matches the pricing page: Standard, 5-minute and 1-hour cache writes, cache reads, Batch, fast mode, web search, code execution, and the 1.1 times US-only price. Claude Haiku 5.5 keeps its higher prices above 100,000 prompt tokens; every other 1M-token model, including Claude Opus 5.6 and Claude Sonnet 5.6, has one flat price.
- [OpenAI] Every token, cache, image, Batch, Flex, Fast mode, Background, tool, and regional price on the other 86 records matches the pricing page and model pages. `gpt-4.1` and `gpt-4.1-mini` (1,047,576 tokens), and `chat-latest`, `gpt-5.3-codex`, `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.1`, `gpt-5.4-mini`, and `gpt-5.4-nano` (400,000 tokens) have one flat price at every prompt length. `gpt-4o`, `gpt-4o-mini`, `gpt-4.1`, and `gpt-4.1-mini` still shut down on January 14, 2027.
- [Gemini] Every price on all 23 records matches the pricing page, including every Standard, Batch, Flex, and Priority table and the grounding prices. Gemini Carbon, Neon, Helium, and Hydrogen still have one price across their 1,048,576-token context.
- [xAI] All 9 records match the pricing page, including prompts of 200,000 tokens or more, Batch, Priority, tool prices, the 1.1 times US regional price, and the Grok Imagine per-image prices.
- [Groq] All 4 records match the models page and model pages.
- [DeepInfra] Every price on all 315 records matches the index and detail data. The long-context tiers of Qwen3.7-Max, Seed 2.0 Pro, and Seed 2.0 Code, and of the disabled Qwen3-Max and Qwen3-Max-Thinking, match DeepInfra's prices, including Batch. 64 enabled chat records with more than 200,000 tokens of context have one flat price at every input length.
- [Vertex/VertexAnthropic] Every other Gemini, Gemma, embedding, partner, and Claude price matches the pricing pages. All 72 non-global Gemini 4 and Gemini Helium prices are exactly 1.1 times the global price.
- [ChatGPT] All 12 records still match the prices, abilities, and input types of the same-named `openai.json` records.

### Prices that differ from the direct-API catalogs

- [VertexAnthropic] Claude Opus 5.6 on Google Cloud has fast mode at twice the Standard price and no Batch prices. The Claude API record has Batch prices and no fast mode. Their Standard prices match.
- [Vertex] On Google Cloud, Gemini Helium's cache-write price is the input price, $1.50. The Gemini API record stores $0.075. Google Cloud publishes no Flex price for Gemini Helium; the Gemini API does.

### Capabilities that differ from the direct-API catalogs

- [VertexAnthropic] Claude Opus 5.6 and Claude Sonnet 5.6 on Google Cloud do not list code execution, file upload, or reasoning, so the records leave them out, as for every other Claude model on Google Cloud. The Claude API records list all three.
- [Vertex] Gemini Helium lists system instructions on Google Cloud and file upload on the Gemini API. It is off on Google Cloud (limited access) and on in the Gemini API catalog.
- [Vertex] The Gemini API catalog no longer has Gemini Argon. On Google Cloud it stays generally available with no shutdown date, so `vertex/gemini-4-argon` stays on.

### Sources and coverage

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/overview), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing page](https://platform.claude.com/docs/en/about-claude/pricing), [model deprecations page](https://platform.claude.com/docs/en/about-claude/model-deprecations), the [API and data retention page](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention), the API overview, the context windows, fast mode, prompt caching, effort, tool use, and async tools pages, 19 model pages such as the [Claude Opus 5.6 page](https://platform.claude.com/docs/en/models/opus-5-6/overview) and the [Claude Sonnet 5.6 page](https://platform.claude.com/docs/en/models/sonnet-5-6/overview), both migration guides, and the feature pages that list supported models. The release notes were read from December 21 to December 22; the only new entry is dated December 21. 56 fetches: 51 returned HTTP 200 and 5 returned 404 (retired models and Claude Mythos Preview). 31 records and 1,510 fields checked after the update: 1,299 verified, 174 with no current official value (mostly retired models), 6 limits unset on retired records, 31 routing fields checked by the validator, and 2 replacement fields kept on the retired Claude Sonnet 4.5 records.
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [models index](https://developers.openai.com/api/docs/models), [pricing page](https://developers.openai.com/api/docs/pricing), [deprecations page](https://developers.openai.com/api/docs/deprecations), the [Daybreak guide](https://developers.openai.com/api/docs/guides/daybreak), 123 model page addresses (113 returned HTTP 200, including the new [GPT-6.2 Cyber page](https://developers.openai.com/api/docs/models/gpt-6.2-cyber)), and the tools, shell, image generation, embeddings, Fast mode, Ultrafast mode, background, Batch, Flex, prompt caching, reasoning, audio, video, and data residency guides. 158 fetches, 146 with HTTP 200. The changelog's only new entry since December 21 is GPT-6.2 Cyber. 87 records and 2,910 fields checked: 2,570 verified, 243 unpublished, 60 not applicable, 2 conflicting, and 35 kept on earlier decisions. The 86 existing records had no drift.
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog) (no entry after December 18), [models index](https://ai.google.dev/gemini-api/docs/models), 44 model pages such as the [Gemini Helium page](https://ai.google.dev/gemini-api/docs/models/gemini-helium), the [pricing page](https://ai.google.dev/gemini-api/docs/pricing), [deprecations page](https://ai.google.dev/gemini-api/docs/deprecations), the thinking, caching, OpenAI compatibility, and image generation guides, and the [documentation index](https://aistudio.google.com/llms.txt) with 28 more model pages. 115 fetches; 13 first got HTTP 429 and returned HTTP 200 on retry. 23 records and 988 fields checked; no drift.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models index](https://docs.x.ai/developers/models), 9 model pages, the [pricing page](https://docs.x.ai/developers/pricing), [rate limits](https://docs.x.ai/developers/rate-limits), [managing files](https://docs.x.ai/developers/files/managing-files), [regional endpoints](https://docs.x.ai/developers/advanced-api-usage/regions), the reasoning, multi-agent, image, Batch, priority, and tools guides, the two retirement pages, and the [sitemap](https://docs.grok.com/sitemap.xml). No new release note or retirement page. 9 records and 594 fields checked: 583 verified, 1 conflicting and kept, 6 unpublished, and no drift.
- [Groq] Sources: the [changelog](https://console.groq.com/docs/changelog), [models index](https://console.groq.com/docs/models), the 4 model pages, and the deprecations, rate limits, Batch, Flex, service tiers, prompt caching, reasoning, structured outputs, tool use, browser search, code execution, and vision pages. All 19 pages returned HTTP 200 as Markdown on the first try, none with a "404 - Page Not Found" body. The changelog and deprecations page have no entry after September 21. 4 records and 180 fields checked: 168 verified, 7 conflicting and kept, 4 unpublished tool prices, and no drift.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list) with 423 models (the same as on December 21), all 423 detail endpoints, the [Batch guide](https://docs.deepinfra.com/batch/introduction), the [pricing page](https://deepinfra.com/pricing), 40 model pages, Alibaba's [Model Studio pricing page](https://www.alibabacloud.com/help/en/model-studio/model-pricing), and the [BytePlus ModelArk pricing page](https://docs.byteplus.com/en/docs/ModelArk/1544106). Every detail response matched the December 21 capture byte for byte. 7 model pages of retired models returned HTTP 404. 315 records and 9,629 fields checked: 6,982 verified, 1,845 unpublished, 469 unmapped, 315 not applicable, 17 promotion notes, and 1 conflict.
- [Vertex/VertexAnthropic] Sources: the [release notes](https://docs.cloud.google.com/gemini/platform/release-notes) (newest entry December 21), the [pricing page](https://docs.cloud.google.com/gemini/platform/generative-ai/pricing) (52 tables, unchanged), the [partner model pricing page](https://cloud.google.com/model-garden/partner-models/pricing) (21 tables), the [Claude Opus 5.6 page](https://docs.cloud.google.com/gemini/platform/models/partner-models/claude/opus-5-6), the [Claude Sonnet 5.6 page](https://docs.cloud.google.com/gemini/platform/models/partner-models/claude/sonnet-5-6), the Claude fast mode, batch, and quotas pages, every model page in the documentation menu, the text embeddings, context caching, and grounding pages, and both deprecations pages. 321 of 341 fetches returned HTTP 200; the 404s are Markdown copies of retired or redirected pages. `curl` returned the full price tables. 92 records and 3,216 fields checked: 2,767 verified, 14 conflicting (9 differ on purpose, and the 5 Opus 5.6 Batch cells), 82 hold values no current page states, 23 on retired models whose pages redirect, 7 partial, and 323 not applicable.
- [ChatGPT] Sources: the [ChatGPT models page](https://learn.chatgpt.com/docs/models), the [Model Release Notes](https://help.openai.com/en/articles/9624314-model-release-notes) (latest entry still December 11), and the [Codex changelog](https://learn.chatgpt.com/docs/changelog) (latest entry still December 17). 12 records and 276 fields checked; no drift.
- [All] Every fetch used `curl`. No provider was checked in a browser.

---

# 2026-12-21 TARS MODEL UPDATE

This update covers the eight API catalogs and the ChatGPT catalog. The run read each provider's change feed from December 14 to December 21, 2026. DeepInfra has no feed, so its index was compared with the December 14 capture. Every record was compared with its provider's pages. The API catalogs now contain 556 records, up from 553: 4 added (3 enabled) and 1 removed. The ChatGPT catalog is unchanged, with 12 disabled records.

## New Models:

- [Gemini] Gemini Helium (`gemini-helium`) is generally available since December 18, 2026. Google calls it the successor to Gemini Hydrogen, for high-volume work, parallel subagents, computer use, and coding. It accepts text, images, video, audio, and documents, and it returns text. The context window holds 1,048,576 tokens, and one request returns up to 65,536 tokens. It supports thinking (minimal, low, medium, high, and xhigh), function calls, structured output, code execution, computer use, URL context, and grounding with Google Search and Google Maps. It costs $1.50 for input, $0.075 for cached input, and $7.50 for output per million tokens. Batch and Flex cost half. Priority costs $2.70, $0.135, and $13.50. Grounding costs $14 per 1,000 Google Search requests and $14 per 1,000 Google Maps queries after the free monthly allowance. Caching starts at 4,096 input tokens.
- [DeepInfra] DeepSeek-V4.1-Flash-1214 (`deepseek-ai/DeepSeek-V4.1-Flash-1214`) is a newer DeepSeek-V4.1-Flash release. It uses parallel tool calls to finish agentic coding and long tasks faster than DeepSeek-V4.1-Flash-1017. It reads text and images and returns text. The context window holds 1,048,576 tokens, with up to 393,216 output tokens. It supports reasoning, tool calls, structured outputs, and prompt caching. With DeepInfra's current 51% discount, it costs $0.098 for input, $0.00294 for cached input, and $0.294 for output per million tokens. Batch costs $0.0784 for input and $0.2352 for output. The list price is $0.20 for input, $0.006 for cached input, and $0.60 for output.
- [DeepInfra] Muse Glimmer 1.5 30B (`meta-models/Muse-Glimmer-1.5-30B`) is a 30B multimodal model from Meta for agentic coding and tool use. It reads text, images, and video and returns text. The context window holds 1,048,576 tokens. It supports reasoning, tool calls, structured outputs, and prompt caching. It costs $0.30 for input, $0.04 for cached input, and $1.20 for output per million tokens. Batch costs $0.24 for input and $0.96 for output. DeepInfra does not publish a maximum output length.

## Price Changes:

- [DeepInfra] The DaisyRose 27B (`RadixArk/DaisyRose-27B`) promotion has ended. Input goes from $0.15 to $0.20, cached input from $0.0375 to $0.05, and output from $1.875 to $2.50 per million tokens. Batch input goes from $0.12 to $0.16, and Batch output from $1.50 to $2.00.
- [DeepInfra] The Inkling 2 Small (`thinkingmachines/Inkling-2-Small`) promotion has ended. Input goes from $0.285 to $0.30, cached input from $0.0285 to $0.03, and output from $0.95 to $1.00 per million tokens. Batch input goes from $0.228 to $0.24, and Batch output from $0.76 to $0.80.

## Deprecated Models:

- [DeepInfra] Inkling Small (`thinkingmachines/Inkling-Small`) retires on December 24, 2026, because of low usage. Use `thinkingmachines/Inkling-2-Small`. The catalog disables it now, three days early, so no request reaches it after it retires.
- [DeepInfra] FLUX.1 dev (`black-forest-labs/FLUX-1-dev`), FLUX.1 schnell (`black-forest-labs/FLUX-1-schnell`), FLUX.2 dev (`black-forest-labs/FLUX-2-dev`), and FLUX.2 klein 4B (`black-forest-labs/FLUX-2-klein-4b`) retire on January 31, 2027. Use `black-forest-labs/FLUX-2-klein-9b`. The four records were already disabled, because the catalog does not enable DeepInfra image generation.

## Retired Models:

- [Gemini] Gemini 4 Argon (`gemini-4-argon`) is removed from the Gemini API catalog. It retired on December 15, 2026. Google no longer lists it or its prices. Requests from existing projects go to Gemini Carbon (`gemini-4-carbon`) at Gemini Carbon prices, and new projects cannot call it. On Google Cloud, Gemini Argon (`vertex/gemini-4-argon`) is still generally available and stays.

## Other Updates:

- [xAI] xAI now serves its API at `https://api.grok.com/v1`, and its docs moved to `docs.grok.com`. All nine xAI models now use the new host. The old host, `api.x.ai`, still answers, and xAI has named no end date for it.
- [xAI] xAI added ramp limits. A sudden, sharp rise in usage on a model can now return a `429` error with the code `slow_down`, even below your rate limits. The error carries a `retry-after` header. Batch requests are not subject to ramp limits.
- [Gemini] Google renamed its Gemini 4 models. Gemini 4 Carbon is now Gemini Carbon, Gemini 4 Neon is now Gemini Neon, and Gemini 4 Hydrogen is now Gemini Hydrogen. The model IDs and prices did not change.
- [Vertex] Google Cloud uses the same new names on its model pages: Gemini Carbon, Gemini Neon, Gemini Argon, and Gemini Hydrogen, and their Cyber Permissive versions. The model IDs do not change.
- [Vertex] Prompt caching on the Gemini Carbon, Neon, Argon, and Hydrogen models, their Cyber Permissive versions, and Gemini Helium needs at least 4,096 input tokens. The catalog now records this minimum.
- [Vertex] Gemini 3.7 Flash and Gemini 3.6 Flash now name Gemini Hydrogen (`vertex/gemini-4-hydrogen`) as their replacement. Gemini 2.5 Flash Image now names Gemini 3.1 Flash-Lite Image (`vertex/gemini-3.1-flash-lite-image`). These are the replacements Google names on each model page.
- [OpenAI] OpenAI's self-serve fine-tuning API shut down on December 15, 2026, as announced. Fine-tuned models still answer until their base model shuts down. No catalog record changes.
- [ChatGPT] Since December 15, new Codex chats default to GPT-6.3 Astra for eligible accounts with no model set. No ChatGPT record changes.
- [Anthropic/OpenAI/Groq/ChatGPT] No model, price, limit, or date changed. Every record still matches its provider's pages.

## Notes:

### Models that are added but not enabled

- [Vertex] Gemini Helium (`vertex/gemini-helium`) is added but not enabled, because only verified enterprise customers in some regions can use it, as for Gemini Carbon and Gemini Neon. It is generally available on Google Cloud from December 18, 2026. It accepts text, images, audio, video, and documents, and it returns text. The context window holds 1,048,576 tokens, and one response holds 65,536 output tokens. It supports function calls, structured output, reasoning (minimal to xhigh), prompt caching, code execution, computer use, URL context, and grounding, on the global and `us` endpoints. It costs $1.50 for input, $0.075 for cached input, and $7.50 for output per million tokens. Priority costs $2.70, $0.135, and $13.50, and Batch $0.75, $0.0375, and $3.75. Grounding with Google Search, Google Maps, or Web Grounding for Enterprise costs $14 per 1,000 queries, and grounding with your data $2.50 per 1,000 prompts. The `us` endpoint costs 1.1 times the global price.
- [DeepInfra] Inkling Small (`thinkingmachines/Inkling-Small`) is disabled early, on the user's decision, ahead of its December 24 retirement.

### Corrections to earlier updates

- [OpenAI] The 2026-12-14 follow-up item on self-serve fine-tuning is closed. The shutdown took effect on December 15, and it changes no catalog field.
- [Vertex] The 2026-12-14 follow-up on Muse Ember 1.1 is closed. Its introductory price ended at 11:59 PM Pacific time on December 15, 2026, and the regular price the record already holds is now in effect.
- [Vertex] The 2026-12-14 follow-up on missing replacements is partly closed: Gemini 3.7 Flash, Gemini 3.6 Flash, and Gemini 2.5 Flash Image now carry the replacement Google names. Grok 4.1 Fast still has none (see Follow-up work).

### Follow-up work

- [ChatGPT] GPT-5.6 Sol and GPT-5.6 Terra switch to GPT-6.2 Sol and GPT-6.1 Terra in Codex from December 23. GPT-5.6 Sol stays on Daybreak Blue, and workspaces with UAE inference residency keep GPT-5.6 Terra, so the records keep no retirement date.
- [ChatGPT] The Model Release Notes say GPT-5.6 Luna stays in ChatGPT Work and Codex, but the models page does not list it. It stays out, as decided on December 14.
- [DeepInfra] Phi-4 (`microsoft/phi-4`) still retires on December 31, 2026, at 21:54 UTC, with `google/gemma-4-26B-A4B-it` as the replacement. The record must be disabled by then. LingSante 3.1 Air VL (`inclusionAI/LingSante-3.1-air-VL`) still retires on January 10, 2027, with no named replacement.
- [DeepInfra] Ling 3.0 Flash, Ling 3.0 Flash VL, Wan 2.6 T2I, and Wan 2.6 Image Edit have retired but are still in the DeepInfra model index, so the disabled records stay. Their model pages now return HTTP 404. Remove the records when they leave the index.
- [DeepInfra] Nine enabled models still show a promotion with no published end date: Kimi K3.1 Pro (5%), Qwen3.8-27B (25%), MiMo-V2.6-Pro (10%), GLM-5.2 (25%), GLM-5.3 (37.5%), DeepSeek-V4-Flash-Vision-Exp (51%), DeepSeek-V4.1-Flash (30%), DeepSeek-V4.1-Flash-1017 (51%), and the new DeepSeek-V4.1-Flash-1214 (51%). The retired Step-3.7-Flash, MiMo-V2.5, and MiMo-V2.5-Pro also still show one.
- [DeepInfra] The Inkling 2 Small context window conflict stays open: 1,048,576 tokens from the API and the page header, 262,144 in the page body. The record keeps 262,144.
- [DeepInfra] Qwen3.7-Max: DeepInfra still publishes three input-length tiers, and Alibaba still lists `qwen3.7-max` at one flat price. DeepInfra's own rate governs the record. Tier boundaries still read "32K" as 32,000 and "128K" as 128,000 tokens; neither DeepInfra nor BytePlus defines K. Batch long-context prices stay at 0.8 times the real-time long-context prices, per the Batch guide.
- [DeepInfra] The six embedding records without the `openai` index tag still need a live request; they stay enabled on the user's 2026-12-01 decision. Image-unit prices on the disabled image records still have no field. DeepInfra now names newer replacements for 32 models that retired before December 1; the catalog keeps the replacement named when each retired. The pricing page no longer lists the four deprecated FLUX models, but their index entries still carry the same prices. The four rerank records do not change.
- [Gemini] From January 12, 2027, cache writes on all Gemini 4 models cost 1.25 times the input price of the service tier, and cache reads stay at 0.05 times. Batch is not part of this change yet. Google's long-decode guide counts Gemini Helium as a Gemini 4 model, so the change likely covers Gemini Carbon, Neon, Helium, and Hydrogen. `cachingTokensPricePerMillion` on these four records must change on that date.
- [Gemini] The January 1, 2027 price increases still stand. Gemini 3.8 Flash and Gemini 3.6 Flash go from $0.75 to $1.50 for input and from $3.75 to $7.50 for output per million tokens, with matching Batch, Flex, Priority, cache, and storage changes. Gemini Robotics ER 2 Preview and Streaming Preview go from $1 to $2 for input and from $5 to $10 for output.
- [Gemini] The caching guide's table names only seven of the catalog's models, so only those seven records carry the 4,096-token minimum. The custom-tools endpoint of Gemini 3.1 Pro Preview is not named and does not carry it.
- [Gemini] The invite-only Contributor tier moved. It now costs $2 for input and $10 for output on Gemini Carbon, and $1.50 and $7.50 on Gemini Neon. Gemini Hydrogen no longer shows it. It has no catalog field.
- [Gemini] Still open: the Flex and Priority conflict of Gemini 2.5 Flash Image, the unpublished Batch prices of Gemini 3 Pro Image and Gemini 3.1 Flash Image, the missing thinking levels of `gemini-robotics-er-2-streaming-preview`, and the grounding allowances without a field.
- [Gemini] Gemini image records store both a per-image price and a per-token image-output price, and Google presents the per-image price as the equivalent of the token price. A reader that adds both counts the charge twice. The OpenAI-compatible image guide still names only two image models, so the endpoint of the other image records also needs a check.
- [Gemini/Vertex/xAI] Provider docs moved again. Every Gemini API page now redirects to the same page under `aistudio.google.com/docs`, Google Cloud pages live under `docs.cloud.google.com/gemini/platform/`, and every `docs.x.ai` page redirects to `docs.grok.com`. Old links redirect, so every record keeps its current link. Move the links, and the update procedure's source paths, in one later change.
- [Vertex] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash go to $1.50 for input, $0.15 for cached input, and $7.50 for output per million tokens. Gemini Robotics ER 2 goes to $2, $0.20, and $10, and its cache storage to $1 per hour. On January 12, 2027, Gemini Neon and its Cyber Permissive version, Gemini Hydrogen, and Gemini Helium start billing cache writes at 1.25 times the input price: $3.75 for Neon ($6.75 on Priority) and $1.875 for Hydrogen and Helium ($3.375 on Priority). Until then, cache creation bills at the input price.
- [Vertex] Gemini 3 Flash Preview still has no Standard output price, so the record stays off. GLM-5.2 and DeepSeek-V4.1-Flash have passed their "available until at least" dates with no shutdown notice, so they stay on. DeepSeek-V4.1-Flash-1017 says "at least December 31, 2026".
- [Vertex] The Deferred tier now also covers Gemini Helium. It has no field. No grounding price row names Gemini Robotics ER 2; its $14 web search price stays, and its Maps and grounding-with-your-data cells stay empty.
- [Vertex] The OpenAI models on Google Cloud cost 1.1 times their global price on the US endpoint, but the catalog defines the Vertex regional surcharge for generally available Gemini 3 and later only. Whether these seven GPT records should take the `openai/` prefix is still a decision for the catalog owner.
- [Vertex] The open-model Batch prediction page still lists no Llama model, but the Llama 4 Maverick and Scout pages list Batch prediction. Their Batch prices stay until the pages agree.
- [Vertex] The Gemini 4 and Gemini Helium pages give 1,048,576 output tokens, which needs long decodes. The records keep 65,536, the single-response limit. Gemini 3.1 Flash-Lite Image keeps image and text output, although its modalities row says text is input only. Grok 4.1 Fast has no replacement, because Google gave only examples ("such as Grok 4.2 or Grok 4.3").
- [Vertex] The pricing page still says "Gemini 4 Carbon", "Gemini 4 Neon", "Gemini 4 Argon", and "Gemini 4 Hydrogen", while the model pages use the new names. Text Embedding 005 and Text Multilingual Embedding 002 are still priced per 1,000 characters; the records keep the per-character price times 1,000.
- [Vertex] Watch for Gemini Titanium and GLM-5.3-Flash. Both have prices on Google Cloud but no model page yet.
- [VertexAnthropic] The one-hour cache write for Claude Opus 4.5 is still missing from the global price table. The record keeps $10, the regional $11 divided by 1.1.
- [Anthropic/VertexAnthropic] Claude Haiku 4.5 (`claude-haiku-4-5` and `claude-haiku-4-5-20251001`) still falls back to the Google Cloud Claude Haiku 4.5 record, which shuts down on February 28, 2027. The fallback must change before then. The two disabled Claude Sonnet 4.5 records still fall back to the disabled Google Cloud Sonnet 4.5 record; no request breaks.
- [Anthropic] The model deprecations page still shows Claude Haiku 4.5 as Active, with a retirement "not sooner than October 15, 2026". That date has passed, but it is still tentative, so the record stays enabled with no retirement date.
- [Anthropic] Async tools (launched December 9, 2026) still have no catalog field. Retired records keep their release date, knowledge cutoff, abilities, and limits, though Anthropic no longer publishes them. The prompt caching page stopped listing the minimum for Claude Opus 4 and Claude Sonnet 4; their four disabled records keep 1,024 tokens.
- [OpenAI] GPT-6.3 Astra audio still has a published price only for Standard prompts up to 272,000 tokens. The long-context audio cells stay `null`, and the service tiers carry no audio prices. OpenAI bills 1,200 audio input tokens per minute; there is no field for that.
- [OpenAI] Fields that still do not exist: Private Inference (alpha, 40% above Standard), the FedRAMP 10% uplift, the video understanding tool, file storage, ChatKit storage, container session blocks, and the fixed 8,000-token search-content block for `gpt-4o-mini` and `gpt-4.1-mini` web search. Fast mode with EU data residency still ends on January 11, 2027 for `gpt-5.2`, `gpt-5.4`, and `gpt-5.4-mini`.
- [OpenAI] GPT-6.2 Astra and GPT-6.2 Sol Ultrafast stay out: 3 times Standard through February 28, 2027, then 6 times, and US data residency only.
- [OpenAI] Still open: the GPT Image 2.6 Batch conflict (the pricing page lists Batch prices, the model pages say Batch is not supported), the GPT-4o snapshot records, the search preview and audio preview records, the Daybreak aliases (no 12-hour cache write or service prices on their pages), `gpt-5-search-api` (a price but no model page), the GPT Image 2 experimental size threshold, and the `responses` mode of retired `o1-mini` and `o1-preview`, whose pages say the Responses API is not supported.
- [xAI] The model pages for Grok 4.5 and Grok 4.3 still list reasoning efforts that the reasoning guide does not. The Grok 4.20 Multi-Agent page still says function calling is supported, but the multi-agent guide says client-side tools are not. The records keep the model-page values.
- [xAI] The $0.05 usage-guideline violation fee, file storage, collection storage, and download prices still have no field. The two Grok Imagine records keep a 20 MB input image limit that no xAI page states, and the `grok-imagine-image` aspect ratios still differ from the image generation guide.
- [Groq] Groq has still published no changelog entry or start date for the December 14 GPT-OSS price increase. groq.com/pricing still redirects to the homepage, so built-in tool prices cannot be checked. The Safety GPT OSS 20B source conflicts are unchanged. The rate limits page gives lower Developer plan base limits than the models page; the records keep the models page values. The records keep Groq's rounded cached prices.
- [All] No browser was available in this run. Every value comes from `curl` or WebFetch of the official pages. Browser verification is still open for every provider.

### Schema and catalog changes

- [xAI] On the user's decision, all nine `xai.json` records change `backendUrls` from `https://api.x.ai/v1/` to `https://api.grok.com/v1/`, and the xAI entry in `providers.json` changes `apiBaseUrl` from `https://api.x.ai/v1` to `https://api.grok.com/v1`. Both hosts answered an unauthenticated request with HTTP 401 on December 21. The `docs.x.ai` source links stay.
- [Gemini] Removed the disabled `gemini-4-argon` record, following the user's earlier decision to remove retired models that Google no longer lists and whose names Google routes to another model. No `replaced_by` or `fallback_policies` value in any catalog pointed at it.
- [Gemini] Added `gemini-helium` (enabled, `mode: chat`), with `services.batch`, `services.flex`, and `services.priority` rates, `tools.web_search_per_thousand_requests` and `tools.maps_search_per_thousand_queries` at 14, `limits.max_output_tokens: 65536`, `limits.min_cacheable_prompt_tokens: 4096`, and `metadata.reasoning_efforts` minimal, low, medium, high, and xhigh. Like the other Gemini 4 records, `cachingTokensPricePerMillion` holds the cached-input price, because cache writes have no charge yet. `metadata.display_name` changes on `gemini-4-carbon`, `gemini-4-neon`, and `gemini-4-hydrogen`.
- [Vertex] Added `vertex/gemini-helium` (`mode: chat`, `isEnabled: false`, `regions: [global, us]`, `limits.max_output_tokens: 65536`, `limits.min_cacheable_prompt_tokens: 4096`, `limits.max_request_size_mb: 500`, and `multipliers.regional_processing_uplift` 1.1), in the shape of `vertex/gemini-4-hydrogen`. `cachingTokensPricePerMillion` holds the standard input price. The page gives no knowledge cutoff.
- [Vertex] `metadata.display_name` changes on `vertex/gemini-4-carbon`, `vertex/gemini-4-carbon-cyber-permissive`, `vertex/gemini-4-argon`, `vertex/gemini-4-argon-cyber-permissive`, `vertex/gemini-4-neon`, `vertex/gemini-4-neon-cyber-permissive`, and `vertex/gemini-4-hydrogen`. The three Cyber Permissive records and `vertex/gemini-4-argon` also rename the model in `metadata.description`. The same seven records add `limits.min_cacheable_prompt_tokens: 4096`. `metadata.replaced_by` is added on `vertex/gemini-3.7-flash` and `vertex/gemini-3.6-flash` (`vertex/gemini-4-hydrogen`) and on `vertex/gemini-2.5-flash-image` (`vertex/gemini-3.1-flash-lite-image`).
- [DeepInfra] `thinkingmachines/Inkling-Small` sets `deprecated`, `retirement_date` (2026-12-24), and `deprecated_reason`, and, on the user's decision, `isEnabled: false` ahead of its retirement. `black-forest-labs/FLUX-1-dev`, `black-forest-labs/FLUX-1-schnell`, `black-forest-labs/FLUX-2-dev`, and `black-forest-labs/FLUX-2-klein-4b` set the same three fields (2027-01-31) and stay `isEnabled: false`. DeepInfra publishes only an end timestamp, so none of the five has `deprecated_date`.
- [DeepInfra] `RadixArk/DaisyRose-27B` and `thinkingmachines/Inkling-2-Small` each change 3 top-level prices and 2 `services.batch.rates` cells. The Batch cells are 0.8 times the new Standard prices, per the Batch guide. Added 2 enabled `chat` records with `services.batch.rates`; `deepseek-ai/DeepSeek-V4.1-Flash-1214` has `limits.max_output_tokens` 393,216, and `meta-models/Muse-Glimmer-1.5-30B` has no `limits`. The catalog now has 315 DeepInfra records, 122 of them enabled.
- [Anthropic/OpenAI/Groq/VertexAnthropic/ChatGPT] No change.

### Models that stay out of the catalog

- [OpenAI] GPT-Live-1.2 (`gpt-live-1.2`, released December 18, 2026) takes audio, text, and video and returns audio and text. It bills per minute. Audio output is outside the accepted modes. Earlier exclusions stay, including the healthcare configurations and the realtime, live, transcription, and speech models.
- [Gemini] Gemini Live 1 (`gemini-live-1`) and Gemini Live Duplex 1 (`gemini-live-duplex-1`) work only on the Live APIs and return audio. Gemini Decision 2 (`gemini-decision-2`) answers only on the Decisions API and returns no generated tokens. Lyria 4 (`lyria-4`) generates music. Earlier exclusions stay, including the Interactions API agents.
- [Vertex] Gemini Titanium ($6 input, $0.30 cached input, $30 output per million tokens) and GLM-5.3-Flash ($0.15, $0.03, $0.50) have rows on the pricing pages but no model page or documented model ID. Gemini Decision 2 answers only on the Decisions API. Gemini Transcribe 1 and the models named on December 14 stay out for the same reasons.
- [DeepInfra] P-Image 2 (`PrunaAI/p-image-2`) is a new image-generation model billed per image; only OpenAI and Gemini records can enable image generation. HappyWan (`Wan-AI/HappyWan`) and LTX Layout to Render (`Lightricks/LTX-Layout-to-Render`) are video models billed per second. NVIDIA Nemotron 3.5 Decision 8B (`nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4`) returns a decision, not text. Higgs Audio V2.5 left the index; it was never in the catalog.
- [Groq] Llama 3.1 8B, Llama 3.3 70B, Muse Spark Open, and MiniMax M2.7 are still Enterprise (Contact Sales) models.
- [xAI] The Grok Imagine video models output video, and Grok 4.7 Fast is sold only in Grok Build, not on the API.
- [Anthropic] Claude Mythos Preview (`claude-mythos-preview`) is still deprecated with no retirement date and no published price. Voyage AI embedding models stay out.
- [ChatGPT] GPT-5.6 Luna is not on the ChatGPT models page.

### Prices that did not change

- [Anthropic] Every price on all 29 records matches the pricing page, including cache writes and reads, Batch, fast mode, web search, code execution, and the 1.1 times US-only price. Claude Haiku 5.5 keeps its higher prices above 100,000 prompt tokens; every other 1M-token model keeps one flat price.
- [OpenAI] Every token, cache, image, Batch, Flex, Fast mode, Background, tool, and regional price matches the pricing page and model pages. `gpt-4.1` and `gpt-4.1-mini` (1,047,576 tokens), and `chat-latest`, `gpt-5.3-codex`, `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.1`, `gpt-5.4-mini`, and `gpt-5.4-nano` (400,000 tokens) have one flat price at every prompt length. `gpt-4o`, `gpt-4o-mini`, `gpt-4.1`, and `gpt-4.1-mini` still shut down on January 14, 2027.
- [Gemini] Every price on the other 22 records matches the pricing page, including every Standard, Batch, Flex, and Priority table and the grounding prices. Gemini Helium, like the other Gemini 4 models, has one price across its 1,048,576-token context.
- [xAI] All 9 records match the pricing page, including prompts of 200,000 tokens or more, Batch, Priority, tool prices, the 1.1 times US regional price, and the Grok Imagine per-image prices.
- [Groq] All 4 records match the models page and model pages, including the GPT-OSS prices from December 14.
- [DeepInfra] The long-context tiers of Qwen3.7-Max, Seed 2.0 Pro, and Seed 2.0 Code, and of the disabled Qwen3-Max and Qwen3-Max-Thinking, match DeepInfra's prices, including Batch. 65 enabled chat records with more than 200,000 tokens of context have one flat price at every input length, including the two new models.
- [Vertex/VertexAnthropic] Every other Gemini, Gemma, embedding, partner, and Claude price matches the pricing pages. All 72 non-global Gemini 4 and Gemini Helium prices are exactly 1.1 times the global price.
- [ChatGPT] All 12 records still match the prices, abilities, and input types of the same-named `openai.json` records.

### Prices that differ from the direct-API catalogs

- [Vertex] On Google Cloud, Gemini Helium's cache-write price is the input price, $1.50. The Gemini API record stores $0.075. Google Cloud publishes no Flex price for Gemini Helium; the Gemini API does.

### Capabilities that differ from the direct-API catalogs

- [Vertex] Gemini Helium lists system instructions on Google Cloud and file upload on the Gemini API. It is off on Google Cloud (limited access) and on in the Gemini API catalog.
- [Vertex] The Gemini API catalog no longer has Gemini 4 Argon. On Google Cloud it stays generally available with no shutdown date, so `vertex/gemini-4-argon` stays on.

### Sources and coverage

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/overview), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing page](https://platform.claude.com/docs/en/about-claude/pricing), [model deprecations page](https://platform.claude.com/docs/en/about-claude/model-deprecations), the API overview, the context windows, fast mode, prompt caching, effort, tool use, and async tools pages, 17 model pages, and the feature pages that list supported models. 29 records and 1,414 fields checked: 1,205 verified, 174 with no current official value (mostly retired models), and no drift. The release notes from December 14 to 18 have no model, price, or lifecycle change.
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [models index](https://developers.openai.com/api/docs/models), [pricing page](https://developers.openai.com/api/docs/pricing), [deprecations page](https://developers.openai.com/api/docs/deprecations), 119 model pages (every catalog record's page and excluded models such as [GPT-Live-1.2](https://developers.openai.com/api/docs/models/gpt-live-1.2)), and the tools, file search, shell, embeddings, Fast mode, Ultrafast mode, background, image generation, reasoning, audio understanding, and data residency guides. 86 records and 2,886 fields checked: 2,516 verified, 243 unpublished, 2 conflicting, and no drift. The changelog has entries on December 14, 15, and 18.
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog) (latest entry December 18), [models index](https://ai.google.dev/gemini-api/docs/models), 44 model pages such as the [Gemini Helium page](https://ai.google.dev/gemini-api/docs/models/gemini-helium), the [pricing page](https://ai.google.dev/gemini-api/docs/pricing), [deprecations page](https://ai.google.dev/gemini-api/docs/deprecations), and the thinking, caching, OpenAI compatibility, and long-decode guides. Each link now redirects to `aistudio.google.com/docs`. All 84 fetches returned HTTP 200. 23 records and 991 fields checked before the update; no price drift.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models index](https://docs.x.ai/developers/models), 9 model pages, the [pricing page](https://docs.x.ai/developers/pricing), [rate limits](https://docs.x.ai/developers/rate-limits), [regional endpoints](https://docs.x.ai/developers/advanced-api-usage/regions), and the reasoning, multi-agent, image, Batch, priority, and tools guides. Every link now redirects to `docs.grok.com`. 9 records and 594 fields checked. The only new release note is ramp limits, and no retirement page was published.
- [Groq] Sources: the [changelog](https://console.groq.com/docs/changelog), [models index](https://console.groq.com/docs/models), the 4 model pages, and the deprecations, rate limits, Batch, Flex, prompt caching, reasoning, structured outputs, tool use, browser search, code execution, and vision pages. A first pass got HTTP 403 from `console.groq.com` and read the pages with WebFetch. A retry the same day fetched all 19 pages as Markdown with `curl` (HTTP 200, none with a "404 - Page Not Found" body). A script derived every compared value from the raw pages, and all of them match. 4 records and 180 fields checked: 168 verified, 7 conflicting and kept, 4 unpublished tool prices, and no drift. The changelog and deprecations page have no entry after September 21.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list) with 423 models (6 new and 1 removed since December 14), all 423 detail endpoints, the [Batch guide](https://docs.deepinfra.com/batch/introduction), the [pricing page](https://deepinfra.com/pricing), 36 model pages, Alibaba's [Model Studio pricing page](https://www.alibabacloud.com/help/en/model-studio/model-pricing), and the [BytePlus ModelArk pricing page](https://docs.byteplus.com/en/docs/ModelArk/1544106). 315 records and 9,459 fields checked: 6,812 verified, 1,845 unpublished, 469 unmapped, and 1 conflict. Five model pages of retired models returned HTTP 404.
- [Vertex/VertexAnthropic] Sources: the [release notes](https://docs.cloud.google.com/gemini/platform/release-notes) (latest entry December 18), the [pricing page](https://docs.cloud.google.com/gemini/platform/generative-ai/pricing) (52 tables), the [partner model pricing page](https://cloud.google.com/model-garden/partner-models/pricing) (21 tables), the [Gemini Helium page](https://docs.cloud.google.com/gemini/platform/models/gemini/helium), every model page in the documentation menu, the text embeddings, context caching, and grounding pages, and both deprecations pages. 317 of 340 fetches returned HTTP 200; the 404s are Markdown copies of retired or new pages. `curl` returned the full price tables. 90 records and 3,137 fields checked: 2,701 verified, 9 differ on purpose, and 82 hold values no current page states.
- [ChatGPT] Sources: the [ChatGPT models page](https://learn.chatgpt.com/docs/models), the [Model Release Notes](https://help.openai.com/en/articles/9624314-model-release-notes) (latest entry December 11), and the [Codex changelog](https://learn.chatgpt.com/docs/changelog) (entries December 14, 15, and 17). All 12 records were checked for listing, context window, and lifecycle against the models page, and for prices, abilities, and input types against `openai.json`. No drift.
- [All] Every fetch used `curl` or WebFetch. No provider was checked in a browser.

---

# 2026-12-14 TARS MODEL UPDATE

This update covers the eight API catalogs and the ChatGPT catalog. The run read each provider's change feed through December 14, 2026: from December 1 for Anthropic, OpenAI, Gemini, and Google Cloud, and from November 28 for xAI and Groq. DeepInfra has no feed, so its index was compared with the December 1 capture. Every record was compared with its provider's pages. The catalogs now contain 553 records, up from 545: 12 added (5 enabled) and 4 removed. The ChatGPT catalog adds GPT-6.3 Astra and removes GPT-5.5 and GPT-5.6 Luna. It now has 12 records, all disabled.

## New Models:

- [ChatGPT] GPT-6.3 Astra (`gpt-6.3-astra`) is added to the ChatGPT subscription catalog. The record holds a context window of 872,000 tokens, the most the Codex `model_context_window` setting allows. The Codex default is 272,000 tokens. It is available in Codex and in ChatGPT Work only when it appears in the model picker.
- [OpenAI] GPT-6.3 Astra (`gpt-6.3-astra`) is OpenAI's new flagship model for complex coding, visual design, and research. OpenAI released it on December 11, 2026. It accepts text, images, and audio, and it returns text. The context window holds 1,050,000 tokens, with up to 922,000 input and 128,000 output tokens. The knowledge cutoff is May 18, 2026. Reasoning effort can be low, medium, high, xhigh, or max. It costs $8 for input, $0.40 for cached input, $10 for 30-minute cache writes, $20 for 12-hour cache writes, and $40 for output per million tokens. Prompts over 272,000 tokens cost $16, $0.80, $20, $40, and $60. Audio input costs $8 and cached audio input $0.40 per million tokens. Batch is half price, and Fast mode is double. The 2-hour and 8-hour Background windows cost 30% and 40% less than Standard. It has no Flex or Ultrafast tier. Web search costs $10 and file search $2.50 per 1,000 calls. Regional data residency costs 1.1 times the price.
- [Gemini] Gemini Nano Banana 3 (`gemini-nano-banana-3`) is Google's new image generation and editing model, released on December 8, 2026. It accepts text, images, and video, and it returns images and text. It takes up to 131,072 input tokens and returns up to 65,536 tokens. It supports thinking (minimal, medium, and high) and grounding with Google Search. Input costs $1.50 and text output $7.50 per million tokens. Image output costs $30 per million tokens: about $0.0336 for a 1K image, $0.0504 for 2K, $0.113 for 4K, and $0.3402 for 8K. Batch is half of these prices. Google Search grounding costs $14 per 1,000 requests after the free allowance.
- [Vertex] Muse Ember 1.1 from Meta (`vertex/meta/muse-ember-1.1`) is in Preview on Google Cloud. It accepts text and images, and it returns text. The context window holds 1,048,576 tokens, and output reaches 524,288 tokens. It supports function calls, structured output, and reasoning, on the Responses API at the global endpoint. It costs $0.07 for input, $0.002 for cached input, and $0.35 for output per million tokens, at every prompt length.
- [DeepInfra] Ling 3.2 Flash (`inclusionAI/Ling-3.2-flash`) accepts text, images, and video, and it returns text. The context window holds 262,144 tokens. It supports reasoning, tool calls, structured outputs, and prompt caching. It costs $0.30 for input, $0.06 for cached input, and $0.90 for output per million tokens. Batch costs $0.24 for input and $0.72 for output.
- [DeepInfra] Qwen4-35B-A3B (`Qwen/Qwen4-35B-A3B`) accepts text, images, and video, and it returns text. The context window holds 1,048,576 tokens. It supports reasoning, tool calls, structured outputs, and prompt caching. It costs $0.06 for input, $0.003 for cached input, and $0.36 for output per million tokens. Batch costs $0.048 for input and $0.288 for output.

## Price Changes:

- [Groq] GPT-OSS 120B (`openai/gpt-oss-120b`) now costs $0.33 for input (was $0.15), $0.17 for cached input (was $0.075), and $0.71 for output (was $0.60) per million tokens. Batch is $0.165 for input and $0.355 for output. Flex costs the same as on-demand.
- [Groq] GPT-OSS 20B (`openai/gpt-oss-20b`) and GPT-OSS Safeguard 20B (`openai/gpt-oss-safeguard-20b`) now cost $0.17 for input (was $0.075), $0.09 for cached input (was $0.037), and $0.36 for output (was $0.30) per million tokens. GPT-OSS 20B Batch is $0.085 for input and $0.18 for output. Flex costs the same as on-demand.
- [DeepInfra] The GLM-5.3-Flash (`zai-org/GLM-5.3-Flash`) promotion has ended. Input goes from $0.09 to $0.15, cached input from $0.018 to $0.03, and output from $0.30 to $0.50 per million tokens. Batch input goes from $0.072 to $0.12, and Batch output from $0.24 to $0.40.
- [DeepInfra] LingSante 3.1 Air VL (`inclusionAI/LingSante-3.1-air-VL`) now costs twice as much. Input goes from $0.06 to $0.12, cached input from $0.012 to $0.024, and output from $0.18 to $0.36 per million tokens. Batch input goes from $0.048 to $0.096, and Batch output from $0.144 to $0.288.
- [Gemini] Gemini 2.5 Flash Image (`gemini-2.5-flash-image`) now lists a text-output price: $2.50 per million tokens, $1.25 for Batch and Flex, and $4.50 for Priority. The record had no text-output price before.
- [OpenAI] 43 existing Responses models and the new GPT-6.3 Astra now record the file search tool price: $2.50 per 1,000 calls, on the Responses API only. Each of these models lists file search on its model page.
- [Vertex] Gemini 3.8 Flash Cyber (`vertex/gemini-3.8-flash-cyber`) now supports Batch, at $0.75 for input, $0.075 for cached input, and $3.75 for output per million tokens.

## Deprecated Models:

- [OpenAI] `gpt-4o`, `gpt-4o-mini`, `gpt-4.1`, and `gpt-4.1-mini` shut down on January 14, 2027, with their dated snapshots. Use GPT-6 Luna (`gpt-6-luna`). They stay enabled until then.
- [OpenAI] OpenAI now names GPT-6.2 Sol (`gpt-6.2-sol`), not GPT-6 Sol, as the replacement for `gpt-5.1` and `gpt-5.3-codex`. Their shutdown date stays April 1, 2027.
- [DeepInfra] Phi-4 (`microsoft/phi-4`) retires on December 31, 2026. Use `google/gemma-4-26B-A4B-it`.
- [DeepInfra] LingSante 3.1 Air VL (`inclusionAI/LingSante-3.1-air-VL`) retires on January 10, 2027. DeepInfra names no replacement.

## Retired Models:

- [Gemini] Gemini 4 Argon (`gemini-4-argon`) retired on December 15, 2026. Google now sends its requests to Gemini 4 Carbon (`gemini-4-carbon`) at Gemini 4 Carbon prices. The record is disabled.
- [DeepInfra] Ling 3.0 Flash (`inclusionAI/Ling-3.0-flash`) and Ling 3.0 Flash VL (`inclusionAI/Ling-3.0-flash-VL`) retired on December 15, 2026. Use `inclusionAI/Ling-3.2-flash`. The records are disabled.
- [ChatGPT] GPT-5.5 (`gpt-5.5`) and GPT-5.6 Luna (`gpt-5.6-luna`) are removed from the ChatGPT catalog. GPT-5.5 retired for ChatGPT sign-in on October 14, 2026, and stays on the OpenAI API. The ChatGPT models page no longer lists GPT-5.6 Luna.
- [Gemini] Gemini 3.7 Flash (`gemini-3.7-flash`) and Gemini 3.5 Flash (`gemini-3.5-flash`) are removed from the catalog. Google no longer lists them and sends their requests to Gemini 3.8 Flash and Gemini 3.6 Flash.
- [Gemini] Gemini 2.5 Pro (`gemini-2.5-pro`) and Gemini 2.5 Flash (`gemini-2.5-flash`) are removed from the catalog. They retired on December 1, 2026. Google no longer lists them and sends their requests to Gemini 3.8 Flash and Gemini 3.5 Flash-Lite.
- [VertexAnthropic] Google moved the shutdown of Claude Sonnet 4.5 on Google Cloud (`claude-sonnet-4-5`) from November 30 to December 8, 2026. It is now shut down. Google names Claude Sonnet 4.6 as the replacement. The record was already disabled.
- [DeepInfra] Wan 2.6 T2I (`Wan-AI/Wan2.6-T2I`) and Wan 2.6 Image Edit (`Wan-AI/Wan2.6-Image-Edit`) retired on December 14, 2026. DeepInfra names `Qwen/Qwen-Image-3.0-Pro` as the replacement. Both records were already disabled.

## Other Updates:

- [ChatGPT] GPT-6.2 Sol (`gpt-6.2-sol`) now records a context window of 872,000 tokens, up from 500,000. The models page gives 872,000 as the most the Codex `model_context_window` setting allows for GPT-6.2 Sol and GPT-6.3 Astra. GPT-6.2 Astra (272,000) and GPT-6.1 Sol (500,000) keep their default, because the page gives no maximum for them.
- [Anthropic] Retired Claude models now name their replacement. Claude Opus 4.1 and Claude Opus 4 point to Claude Opus 4.8, Claude Sonnet 4 points to Claude Sonnet 5.5, and Claude Haiku 3.5 points to Claude Haiku 4.5.
- [OpenAI] GPT-6.2 Astra is no longer OpenAI's most capable model. Its description is now "A reasoning model for coding, computer use, and document editing."
- [Gemini] Google now names Gemini Nano Banana 3 as the replacement for Gemini 3.1 Flash Image (`gemini-3.1-flash-image`). The catalog now also records the replacements Google names for four more deprecated models: Gemini 3.1 Flash-Lite → Gemini 3.5 Flash-Lite, Gemini 2.5 Flash Image → Gemini 3.1 Flash-Lite Image, Gemini Embedding 001 → Gemini Embedding 2, and Gemini 2.5 Computer Use Preview → Gemini 3.8 Flash.
- [Gemini] Prompt caching needs at least 4,096 input tokens on Gemini 4 Neon, Carbon, Hydrogen, and Argon, Gemini 3.8 Flash, Gemini 3.6 Flash, and Gemini 3.1 Pro Preview. The catalog now records this minimum.
- [OpenAI] GPT Audio (`gpt-audio`) and GPT Audio mini (`gpt-audio-mini`) now name GPT Audio 1.5 (`gpt-audio-1.5`) as their replacement, as OpenAI's deprecations page does.
- [Vertex] The catalog now records the Web Grounding for Enterprise price, $14 per 1,000 grounding queries, on 17 Gemini 3 and Gemini 4 models: Gemini 4 Carbon, Argon, and Neon and their Cyber Permissive versions, Gemini 4 Hydrogen, Gemini 3.8 Flash and 3.8 Flash Cyber, Gemini 3.7, 3.6, and 3.5 Flash, Gemini 3.5 Flash-Lite and 3.1 Flash-Lite, Gemini 3.1 Pro Preview and its custom-tools endpoint, and Gemini 3 Flash Preview.
- [Vertex] The catalog now records Google Maps grounding ($14 per 1,000 queries) and grounding with your data ($2.50 per 1,000 prompts) on Gemini 3 Flash Preview (`vertex/gemini-3-flash-preview`, disabled). Google's grounding pages name this model, and Google published both prices before this update.
- [DeepInfra] Hy4 (`tencent/Hy4`) and Hy4 Flash (`tencent/Hy4-flash`) now run in FP8. Nemotron 3.5 Lightning (`nvidia/NVIDIA-Nemotron-3.5-Lightning`) now lists FP4.

## Notes:

### Models that are added but not enabled

- [ChatGPT] GPT-6.3 Astra (`gpt-6.3-astra`) stays disabled, like the other 11 ChatGPT models and the provider.
- [Vertex] Seven OpenAI models on Google Cloud are added but not enabled: GPT-6.3 Astra (`vertex/gpt-6.3-astra`), GPT-6.2 Astra, GPT-6 Astra, GPT-6.2 Sol, GPT-6.1 Sol, GPT-6.1 Terra, and GPT-6 Luna. Access is by application (Limited GA), and GPT-6 Astra and GPT-6.1 Sol are in Private Preview. They run on the Responses API only, take text and images, and return text. The context window holds 1,050,000 tokens, with up to 922,000 input and 128,000 output tokens. They support function calls, structured output, reasoning, and prompt caching, on the global and US endpoints. Their global Standard prices match the direct OpenAI prices. Above 272,000 input tokens, input, cached input, and cache-write prices double, and output rises 1.5 times.

### Corrections to earlier updates

- [Anthropic] The 2026-12-01 update noted that twelve records had a source link that redirects or points to the general models page. Those twelve now link to their own model page: Claude Opus 5, Fable 5, Mythos 5, Sonnet 5, Opus 4.8, Opus 4.7, Sonnet 4.6, Opus 4.6, Opus 4.5 (2 records), and Haiku 4.5 (2 records). Six retired records whose model pages are gone now link to the model deprecations page.
- [Gemini] The 2026-12-01 update found no Gemini API changelog entry after November 19. Google's changelog now has a December 1 entry that deprecates Gemini 4 Argon, and this update records it.
- [Vertex] Earlier updates took the release date of Gemini 3.1 Pro Preview's custom-tools endpoint from the Gemini API. The Google Cloud Versions block gives February 23, 2026, not February 19.
- [DeepInfra] The 2026-12-01 update said the ByteDance pricing page did not load. It loads now and lists Seed 2.0 Pro and Seed 2.0 Code at the same two prices as DeepInfra, split at 128K prompt tokens. It does not say whether K means 1,000 or 1,024 tokens.
- [OpenAI] The 2026-12-01 open item on `gpt-5.2-pro` reasoning efforts is closed: the page says medium, high, and xhigh, as the record does. The `gpt-6-cyber` multiplier item is closed too: the data residency guide lists no cyber model as eligible, so the record correctly has no multiplier.
- [OpenAI] The 2026-12-01 follow-up on GPT-5.6 Sol is closed. The pricing page and model page now publish $5, $0.50, $6.25, and $30, and every cell matches the record.

### Follow-up work

- [ChatGPT] Read the Model Release Notes and the Codex changelog, which this update did not read. The Release Notes list the workspaces that keep GPT-5.6 Sol and GPT-5.6 Terra after December 23.
- [Gemini] Remove Gemini 4 Argon once Google stops listing it.
- [Gemini] The caching guide says Gemini 4 and Gemini 3 models need at least 4,096 tokens and Gemini 2.5 models 2,048, but its table names only seven models. Only those seven records carry the minimum.
- [Gemini] From January 12, 2027, cache writes on all Gemini 4 models cost 1.25 times the base input price of the service tier, and cache reads stay at 0.05 times. Batch is not part of this change yet. `cachingTokensPricePerMillion` on the four Gemini 4 records must change on that date.
- [Gemini] On January 1, 2027, Gemini 3.8 Flash and Gemini 3.6 Flash go from $0.75 to $1.50 for input and from $3.75 to $7.50 for output per million tokens, with matching Batch, Flex, Priority, cache, and storage changes. Gemini Robotics ER 2 Preview and Streaming Preview go from $1 to $2 for input and from $5 to $10 for output.
- [Vertex] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash go to $1.50 for input, $0.15 for cached input, and $7.50 for output per million tokens. Gemini Robotics ER 2 goes to $2, $0.20, and $10, and its cache storage from $0.50 to $1 per hour. On January 12, 2027, Gemini 4 Neon and Neon Cyber Permissive get a $3.75 cache-write price ($6.75 on Priority), and Gemini 4 Hydrogen $1.875. Until then, cache creation bills at the input price.
- [Gemini] The invite-only Contributor tier now costs $2 for input and $10 for output for Gemini 4 Argon, and $0.75 and $3.75 for Gemini 4 Hydrogen. It has no catalog field. Contributor access does not carry over when Argon requests route to Carbon.
- [Gemini] Still open from earlier updates: the Flex and Priority conflict of Gemini 2.5 Flash Image (the model page shows price tabs and "not supported" badges), the unpublished Batch prices of Gemini 3 Pro Image and Gemini 3.1 Flash Image, the missing thinking levels of `gemini-robotics-er-2-streaming-preview`, and the grounding allowances without a field.
- [Gemini] Gemini image records store both a per-image price and a per-token image-output price, and Google presents the per-image price as the equivalent of the token price. A reader that adds both counts the charge twice. The OpenAI-compatible image guide names only two image models, so the endpoint of the other image records also needs a check. Gemini Nano Banana 3 follows the existing image records until both are settled.
- [OpenAI] GPT-6.3 Astra audio prices cover Standard prompts up to 272,000 tokens only. The long-prompt audio cells are `null`, and Batch, Fast mode, and Background have no audio price. OpenAI bills audio input at 1,200 tokens per minute; there is no field for that.
- [OpenAI] The new FedRAMP (+10%) and Private Inference (+40%, alpha) charges have no field. Self-serve fine-tuning shuts down on December 15, and Fast mode with EU data residency ends on January 11, 2027 for `gpt-5.2`, `gpt-5.4`, and `gpt-5.4-mini`; neither has a field.
- [OpenAI] Still open: the GPT Image 2.6 Batch conflict (the pricing page lists Batch prices, the model pages say Batch is not supported), the GPT-4o snapshot records, the Daybreak aliases (no Batch, Flex, Fast, or 12-hour cells on their pages), the search preview and audio preview records, and container session blocks, file storage, ChatKit storage, and the 8,000-token web search block. The image guide no longer states `gpt-image-2`'s experimental pixel limit or its background options; the record keeps them. Retired `o1-mini` and `o1-preview` use the `responses` mode, but their pages say the Responses API is not supported. The `o1-mini` page also lists file search under Responses tools, so it gets no file search price until the pages agree.
- [OpenAI] OpenAI removed the prices from the model pages of the shut-down GPT Image 1.5, GPT Image 1 mini, and ChatGPT Image Latest models, and the DALL·E 2 and DALL·E 3 pages have none. All five records stay disabled with their last verified prices. The data residency guide lists image models as eligible, but the pricing page does not state the 10% regional uplift for them, so the image records carry no multiplier.
- [OpenAI] GPT-6.2 Astra and GPT-6.2 Sol Ultrafast stay out: 3 times Standard through February 28, 2027, then 6 times, and available with US data residency only.
- [Groq] Groq published no changelog entry or effective date for the GPT-OSS price increase. The models page and all three model pages show the new prices, and the November 28 capture shows the old ones. Check the prices in a browser.
- [Groq] groq.com/pricing now redirects to the Groq homepage, so built-in tool prices still cannot be verified. The records carry no tool prices.
- [Groq] The `openai/gpt-oss-safeguard-20b` sources still disagree. Its model page mentions reasoning effort and code execution, but the reasoning and code execution pages leave it out. The browser search page lists it, but the tool use overview says it has no built-in tools. The record keeps `reasoning` and `web_search`, with no reasoning efforts and no `code_execution`.
- [Groq] The rate limits page now gives a base of 10 requests per minute and 100 per day for these models. The records keep the Developer plan limits from the models page.
- [xAI] The model pages for Grok 4.5 and Grok 4.3 list reasoning efforts that the reasoning guide does not. The guide says Grok 4.5 treats `xhigh` as `high`, and it gives Grok 4.3 only `none`, `low`, and `medium`. The records keep the model-page values.
- [xAI] The Grok 4.20 Multi-Agent model page says function calling is supported, but the multi-agent guide says client-side tools are not. The record keeps `tool_choice` until xAI resolves this.
- [xAI] The $0.05 usage-guideline violation fee per request, and file, collection, and download storage prices, still have no field.
- [Anthropic] Claude Haiku 4.5 falls back to the Google Cloud record, which shuts down on February 28, 2027. Its fallback must change before then. The two disabled Claude Sonnet 4.5 records still fall back to the disabled Google Cloud Sonnet 4.5 record; no request breaks.
- [Anthropic] Retired Claude records keep their release date, knowledge cutoff, and abilities, though Anthropic no longer publishes them. Async tools launched on December 9, 2026, and have no catalog field. Claude Haiku 4.5's tentative retirement date ("not sooner than October 15, 2026") has passed, but its status is still Active, so it stays enabled with no retirement date.
- [Vertex] Gemini 3 Flash Preview stays disabled until Google publishes its Standard output price.
- [Vertex] GLM-5.2 and DeepSeek-V4.1-Flash have passed their "available until at least" dates with no deprecation notice, so they stay enabled. The open-models page now promises Preview models at least 45 days of availability.
- [Vertex] The Deferred tier now covers the four Gemini 4 models, Gemini 3.8, 3.7, 3.6, and 3.5 Flash, Gemini 3.5 Flash-Lite and 3.1 Flash-Lite, Gemini 3.1 Pro, and two cyber models. It runs on the Interactions API at the global endpoint and has no field.
- [Vertex] No grounding price row names Gemini Robotics ER 2. Its existing $14 web search price stays; its Maps and grounding-with-your-data cells stay empty.
- [Vertex] The OpenAI models on Google Cloud cost 1.1 times their global price on the US endpoint. The catalog defines the Vertex regional surcharge for generally available Gemini 3 and later only, so these records carry no multiplier.
- [Vertex] The publisher mapping for Google Cloud model IDs gives `openai/` only to GPT-OSS, so the seven GPT models use their documented bare IDs, such as `vertex/gpt-6.3-astra`. Whether GPT models should also take the `openai/` prefix is a decision for the catalog owner.
- [Vertex] The model pages' Grounding rows leave out Google Maps and Vertex AI Search for several Gemini 3 models that Google's grounding pages list, including Gemini 3.1 Pro Preview, Gemini 3.1 Flash-Lite, Gemini 3.5 Flash, Gemini 3.8 Flash Cyber, and Gemini 3 Flash Preview. The records follow the grounding pages, as the 2026-11-10 update did. The grounding pages also list Gemini 3 Pro Image and Gemini 3.1 Flash Image, which are image records without Google Maps or grounding-with-your-data prices.
- [Vertex/Gemini] Google's documentation moved: Google Cloud pages now live under `docs.cloud.google.com/gemini/platform/`, and the Gemini API docs host also redirects. Old links redirect to the same pages, so every record keeps its current link. Move all Google Cloud and Gemini API links, and the update procedure's source paths, in one later change.
- [Vertex] The open-model Batch prediction page no longer names Llama 4 Maverick or Llama 4 Scout, but both model pages still list Batch prediction as supported. Their Batch prices stay until the two pages agree.
- [Vertex] Gemini 4 `max_output_tokens` stays 65,536: the model page table says 1,048,576, which is reached only through long decode. Gemini 3.1 Flash-Lite Image keeps image and text output, although its modalities row says text is input only. Google names replacements for Gemini 3.7 and 3.6 Flash (Gemini 4 Hydrogen), Gemini 2.5 Flash Image (Gemini 3.1 Flash-Lite Image), and Grok 4.1 Fast (Grok 4.3 or 4.6); these Vertex records do not carry `replaced_by` yet. The custom-tools endpoint of Gemini 3.1 Pro Preview uses older per-file limits.
- [VertexAnthropic] The one-hour cache write for Claude Opus 4.5 is still missing from the global price table. The record keeps $10, the regional $11 divided by 1.1.
- [DeepInfra] The tier boundaries still read "32K" as 32,000 and "128K" as 128,000 tokens. Alibaba defines K as 1,000 tokens; ByteDance does not define it. Alibaba still lists `qwen3.7-max` at one flat price, while DeepInfra still publishes three tiers; DeepInfra's rate governs the record.
- [DeepInfra] The Inkling 2 Small context window conflict stays open: 1,048,576 tokens from the API, 262,144 from the model page. The record keeps 262,144.
- [DeepInfra] 13 promotions still have no published end date. Ten apply to enabled models: Kimi K3.1 Pro, Qwen3.8-27B, DaisyRose 27B, Inkling 2 Small, MiMo-V2.6-Pro, GLM-5.2, GLM-5.3, DeepSeek-V4-Flash-Vision-Exp, DeepSeek-V4.1-Flash, and DeepSeek-V4.1-Flash-1017. Step-3.7-Flash, MiMo-V2.5, and MiMo-V2.5-Pro belong to retired models.
- [DeepInfra] The six embedding records without the `openai` tag still need a live request to `/v1/openai/embeddings`. They stay enabled on the user's 2026-12-01 decision. Image-unit prices on the disabled image records still have no field. DeepInfra's `zdr` value is a yes-or-no flag with no price.
- [DeepInfra] DeepInfra now names newer replacements for 31 models that retired before December 1. The catalog keeps the replacement that was named when each model retired. Remove the Wan 2.6 records when they leave the index.
- [All] No browser was available in this run. Every value comes from `curl` or WebFetch of the official pages. Browser verification is still open for every provider.

### Schema and catalog changes

- [Gemini] On the user's decision, retired Gemini API models that Google no longer lists and whose names Google routes to another model are removed. This removes 4 records: `gemini-3.7-flash`, `gemini-3.5-flash`, `gemini-2.5-pro`, and `gemini-2.5-flash`. No `replaced_by` or `fallback_policies` value in any catalog pointed at them. The Google Cloud records of these models follow Google Cloud's own lifecycle and stay.
- [Gemini] `gemini-4-argon` adds `metadata.deprecated`, `deprecated_date` (2026-12-01), `retirement_date` (2026-12-15), `deprecated_reason`, and `replaced_by: gemini-4-carbon`, and sets `isEnabled: false` because it retired on December 15. Google gives a fixed effective date, so this is not a tentative date. `gemini-2.5-flash-image` sets `outputTokensPricePerMillion` and the `output` cell of its `batch`, `flex`, and `priority` services. `gemini-3.1-flash-image` updates `deprecated_reason`. `replaced_by` is added on `gemini-3.1-flash-image` (`gemini-nano-banana-3`), `gemini-3.1-flash-lite` (`gemini-3.5-flash-lite`), `gemini-2.5-flash-image` (`gemini-3.1-flash-lite-image`), `gemini-embedding-001` (`gemini-embedding-2`), and `gemini-2.5-computer-use-preview-10-2025` (`gemini-3.8-flash`). `limits.min_cacheable_prompt_tokens: 4096` is added on `gemini-4-neon`, `gemini-4-carbon`, `gemini-4-hydrogen`, `gemini-4-argon`, `gemini-3.8-flash`, `gemini-3.6-flash`, and `gemini-3.1-pro-preview`.
- [OpenAI] Added `gpt-6.3-astra` with `rates.audio_input` and `rates.audio_cached_input`, `null` audio cells in its >272K `context_tiers`, `batch`, `fast_mode`, `background_2h`, and `background_8h` services, three tool keys, and `multipliers.regional_processing_uplift` 1.1. Background prices are the exact products of the published 30% and 40% discounts.
- [OpenAI] Added `tools.file_search_per_thousand_calls: "2.5"` to 43 existing `responses` records whose model page lists file search, including disabled ones, as the 2026-12-03 update did for container memory. The three dated GPT-4o snapshot records (`gpt-4o-2024-05-13`, `gpt-4o-2024-08-06`, and `gpt-4o-2024-11-20`) carry no tool prices and are skipped.
- [OpenAI] `gpt-4o`, `gpt-4o-mini`, `gpt-4.1`, and `gpt-4.1-mini` set `deprecated`, `deprecated_date` 2026-10-14, `retirement_date` 2027-01-14, `deprecated_reason`, and `replaced_by: gpt-6-luna`. The deprecations page now lists these exact alias IDs. `gpt-5.1` and `gpt-5.3-codex` change `deprecated_reason` and add `replaced_by: gpt-6.2-sol`. `gpt-4o-2024-11-20`, `gpt-4o-2024-08-06`, and `gpt-5.4-nano` add `replaced_by: gpt-6-luna`. `gpt-6.2-astra` changes `metadata.description`. `gpt-audio` and `gpt-audio-mini` add `replaced_by: gpt-audio-1.5`. The six models retired on December 11 change `deprecated_reason` to the file's retired style, such as "Retired December 11, 2026. Migrate to gpt-6.2-sol."; for `gpt-5-pro` and `o3-pro` it ends "with reasoning.mode: pro in the Responses API."
- [Anthropic] Eight retired records add `metadata.replaced_by` from the deprecation history: `claude-opus-4-1`, `claude-opus-4-1-20250805`, `claude-opus-4-0`, and `claude-opus-4-20250514` → `claude-opus-4-8`; `claude-sonnet-4-0` and `claude-sonnet-4-20250514` → `claude-sonnet-5-5`; `claude-3-5-haiku-latest` and `claude-3-5-haiku-20241022` → `claude-haiku-4-5-20251001`. 18 records change `metadata.source_url`.
- [Groq] Three records change their 3 top-level prices and 3 `services.flex.rates` cells: `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, and `openai/gpt-oss-safeguard-20b`. The first two also change 2 `services.batch.rates` cells each. Batch prices are 50% of Standard, per the Batch guide. Cached prices are Groq's published rounded values.
- [DeepInfra] `microsoft/phi-4` and `inclusionAI/LingSante-3.1-air-VL` set `deprecated`, `retirement_date`, and `deprecated_reason` and stay enabled until they retire. `inclusionAI/Ling-3.0-flash` and `inclusionAI/Ling-3.0-flash-VL` set the same three fields and `isEnabled: false`, because they retired on December 15. `Wan-AI/Wan2.6-T2I` and `Wan-AI/Wan2.6-Image-Edit` set the same three fields and stay `isEnabled: false`. DeepInfra publishes no notice date, so none of the six has `deprecated_date`.
- [DeepInfra] `deprecated_reason` moves to the past tense on `ibm-granite/granite-4.2-8b`, `Sao10K/L3-8B-Lunaris-v1-Turbo`, `Sao10K/L3.1-70B-Euryale-v2.2`, and `stabilityai/sdxl-turbo`. `metadata.quantization` changes on `tencent/Hy4` and `tencent/Hy4-flash` (fp4 to fp8) and is added to `nvidia/NVIDIA-Nemotron-3.5-Lightning` (fp4). The two Batch cells of `zai-org/GLM-5.3-Flash` and `inclusionAI/LingSante-3.1-air-VL` are 0.8 times the new Standard prices, per the Batch guide.
- [Vertex] 17 records add `tools.enterprise_web_search_per_thousand_queries: "14"`. `vertex/gemini-3-flash-preview` also adds `maps_search_per_thousand_queries: "14"` and `file_search_per_thousand_prompts: "2.5"`. `vertex/gemini-3.8-flash-cyber` adds `services.batch.rates`. `vertex/gemini-3.1-pro-preview-customtools` changes `metadata.release_date`.
- [Vertex] On the user's decision, `vertex/meta/muse-ember-1.1` records the regular price that starts after its introductory price ends. Google priced it at $0 from December 8 until 11:59 PM Pacific time on December 15, 2026, then $0.07, $0.35, and $0.002 per million tokens.
- [Vertex] The seven OpenAI records use the documented model IDs, such as `vertex/gpt-6.3-astra`, because the publisher mapping covers only GPT-OSS (`openai/`). They have `mode: responses`, one `context_tiers` entry above 272,000 input tokens, and `cachingTokensPricePerMillion` for the default 30-minute cache write.
- [VertexAnthropic] `claude-sonnet-4-5` changes `retirement_date` from 2026-11-30 to 2026-12-08, rewrites `deprecated_reason`, and adds `replaced_by: claude-sonnet-4-6`. `anthropic.json` names `claude-sonnet-5-5` for the same model; each file follows its own provider's notice.
- [ChatGPT] Added `gpt-6.3-astra` with the same shape as `gpt-6.2-astra`. Its prices, capabilities (`prompt_caching`, `reasoning`, `tool_choice`, `vision`), and text and image input come from the `openai.json` record. `contextWindow` is 872,000, the largest `model_context_window` value the models page gives.
- [ChatGPT] On the user's decision, `contextWindow` holds the largest context the models page gives for each model: the `model_context_window` maximum when the page states one, otherwise the Codex default. `gpt-6.2-sol` changes from 500,000 to 872,000.
- [ChatGPT] On the user's decision, `gpt-5.5` and `gpt-5.6-luna` are removed. `gpt-5.6-sol`, `gpt-5.6-terra`, `gpt-5.2`, and `gpt-5.3-codex` add `deprecated_reason`.

### Models that stay out of the catalog

- [OpenAI] The December 11 Healthcare configurations of GPT-6.3 Astra, GPT-6.1 Terra, and GPT-6 Luna have no model page and are for eligible customers only.
- [OpenAI] `gpt-realtime-2`, `gpt-live-1`, `gpt-realtime-2.1`, and `gpt-live-1.1` return audio. `gpt-5-search-api` has a price but no model page (HTTP 404) and no index entry.
- [Gemini] Gemini Transcribe 1 (`gemini-transcribe-1`) takes audio input only. Gemini 4 Live, Gemini 4 Live Translate, and Gemini Transcribe Live 1 work only on the Live API. The Interactions API agents (Deep Research, Managed Agents, and Antigravity) stay out, as before.
- [Vertex] Nano Banana 3 on Google Cloud generates images, and only OpenAI and Gemini records can enable image generation. Robotics ER 2 Streaming runs on the Live API only. CodeMender and the Interactions-only agents, Live Translate and Transcribe (audio), the Omni models (video), and Mistral OCR (documents only) also stay out.
- [DeepInfra] Ming Image 0.2 Design (`inclusionAI/Ming-Image-0.2-Design`) is a new image-generation model, billed per image unit. Only OpenAI and Gemini records can enable image generation.
- [DeepInfra] drex-max-v2 (`nace-ai/drex-max-v2`) returns a decision, not text. LTX Compositing (`Lightricks/LTX-Compositing`) and LTX Shot Edit (`Lightricks/LTX-Shot-Edit`) are video models, billed per second.
- [Groq] Llama 3.1 8B, Llama 3.3 70B, Muse Spark Open, and MiniMax M2.7 are Enterprise (Contact Sales) models.
- [Anthropic] Claude Mythos Preview (`claude-mythos-preview`) is deprecated with no retirement date, and Anthropic publishes no price for it.

### Prices that did not change

- [Anthropic] Every price on all 29 records matches the pricing page: Standard, cache, Batch, fast mode on Fable 5.2, Mythos 5.2, Opus 5.5, and Opus 5, the Claude Haiku 5.5 prices above 100,000 tokens, web search, code execution, and the 1.1 US-only multiplier. Every 1M-token Claude model other than Haiku 5.5 has one price across the full window.
- [OpenAI] Every other token, image, Batch, Flex, Fast mode, Ultrafast, and Background price matches the pricing page.
- [OpenAI] Nine enabled models with more than 200,000 tokens of context have one flat price at every prompt length: Chat Latest, GPT-5.3-Codex, GPT-5.2, GPT-5.2 Pro, GPT-5.1, GPT-5.4 mini, GPT-5.4 nano, GPT-4.1, and GPT-4.1 mini.
- [Gemini] Every other price on the other 21 records matches the pricing page, including Gemini 3.1 Pro Preview above 200,000 tokens and the Gemini 4 Carbon and Argon prices that started on December 1. The Gemini 4 models, Gemini 3.8 Flash, Gemini 3.6 Flash, Gemini 3.5 Flash-Lite, Gemini 3.1 Flash-Lite, Gemini 3 Flash Preview, and Gemini 2.5 Flash-Lite have one price across their 1,048,576-token context.
- [xAI] All nine records match the pricing page and model pages, including the 20% Batch discount on every text model, 2x Priority, the 1.1x US regional endpoint on Grok 4.7 and 4.6, tool prices, and Imagine per-image prices. The long-context tier starts above 200,000 prompt tokens on all seven text models.
- [Groq] Qwen3.8-27B (`qwen/qwen3.8-27b`) stays at $0.80 for input and $4 for output.
- [DeepInfra] Qwen4 Max (`Qwen/Qwen4-Max`) and Kimi K3 (`moonshotai/Kimi-K3`) still have one flat price at every input length. Qwen3.7-Max, Seed 2.0 Pro, and Seed 2.0 Code keep their long-context prices. In all, 63 enabled chat models with more than 200,000 tokens of context have one flat price at every input length.
- [Vertex/VertexAnthropic] Every other price matches the December 14 pages. Gemini Embedding still costs $0.15 per million tokens; only the unit label on the price row changed.

### Prices that differ from the direct-API catalogs

- [Vertex] Google Cloud Gemini records store the cache-write price as the input price. The Gemini API records store a separate, lower value, and they have a Batch cache storage price that Google Cloud does not publish.
- [Vertex] Gemini Embedding 001 Batch costs $0.12 per million tokens on Google Cloud and $0.075 on the Gemini API. Gemini 2.5 Flash-Lite Batch audio input costs $0.05 on Google Cloud and $0.15 on the Gemini API.
- [Vertex] Google Cloud publishes no Batch prices for Gemini Robotics ER 2 Preview; the Gemini API does.
- [Vertex] The OpenAI models on Google Cloud have the same Standard and >272K prices as the direct API, but no 12-hour cache write, no Batch, Flex, Fast mode, Ultrafast, or Background, and no hosted tool prices. The US endpoint costs 10% more.
- [VertexAnthropic] Claude Opus 5.5 Batch costs $2.50 input and $12.50 output per million tokens on Google Cloud, and $2 and $10 on the Anthropic API. Google Cloud publishes no Batch cache prices for Claude Sonnet 5 and no one-hour Batch cache write for Claude Haiku 4.5, and it rounds the Claude Sonnet 4.6 Batch cache write to $1.88, where the Anthropic API lists $1.875.

### Capabilities that differ from the direct-API catalogs

- [Vertex] Google Cloud Gemini records list system messages and leave out file upload; the Gemini API records do the opposite. Gemini Robotics ER 2 Preview supports computer use only on the Gemini API.
- [Vertex] Gemini 3 Pro Image, 3.1 Flash Image, and 3.1 Flash-Lite Image list prompt caching on Google Cloud but not on the Gemini API. All three are off on Google Cloud because they generate images.
- [Vertex] The OpenAI models on Google Cloud have no hosted web search, file search, code execution, computer use, or image generation, and their model pages list only text and image input.
- [VertexAnthropic] The Google Cloud Claude records leave out code execution and file upload. Claude Fable 5.2, Fable 5.1, Fable 5, Opus 5.5, Opus 5, Sonnet 5.5, Sonnet 5, Haiku 5.5, and Opus 4.5 also leave out reasoning, because their Google Cloud model pages do not list it. Claude Haiku 4.5 and Sonnet 4.5 leave out computer use for the same reason.

### Sources and coverage

- [Anthropic] Sources: the [API release notes](https://platform.claude.com/docs/en/release-notes/api), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing page](https://platform.claude.com/docs/en/about-claude/pricing), [model deprecations page](https://platform.claude.com/docs/en/about-claude/model-deprecations), the fast mode, context windows, prompt caching, and tool use guides, the API overview, and 18 model pages. 29 records and 1,421 fields checked: 26 changed (links and replacements), and 196 are no longer published, almost all on the 10 retired records. The release notes from December 1 to 11 have no model, price, or lifecycle change.
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [models index](https://developers.openai.com/api/docs/models), [pricing page](https://developers.openai.com/api/docs/pricing), [deprecations page](https://developers.openai.com/api/docs/deprecations), the audio, background, data residency, ultrafast, and image generation guides, and all 82 catalog model pages plus the [GPT-6.3 Astra page](https://developers.openai.com/api/docs/models/gpt-6.3-astra). 86 records and 3,020 fields checked: 147 changed, 185 unpublished (mostly kept prices of retired models), 74 unmapped on purpose, and 22 conflicting between OpenAI pages. The changelog has entries through December 11.
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models index](https://ai.google.dev/gemini-api/docs/models), [pricing page](https://ai.google.dev/gemini-api/docs/pricing), [deprecations page](https://ai.google.dev/gemini-api/docs/deprecations), the thinking and caching guides, and every model page, including the [Nano Banana 3 page](https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-3). 27 records (26 existing and 1 added) and 1,222 fields checked. All 73 fetches returned HTTP 200.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models page](https://docs.x.ai/developers/models), [pricing page](https://docs.x.ai/developers/pricing), rate limits page, nine model pages, and the reasoning, multi-agent, and image generation guides. 9 records and 518 fields checked. No drift. The release notes have no entry after November.
- [Groq] Sources: the [changelog](https://console.groq.com/docs/changelog), [models page](https://console.groq.com/docs/models), the four model pages, and the deprecations, rate limits, prompt caching, batch, flex, reasoning, structured outputs, vision, and tool use pages. Groq was read with WebFetch in both runs and again on December 14 with `curl` (a browser User-Agent and Accept header returned the raw pages). 4 records and 172 fields checked. The changelog has no entry after September 21.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list) with 418 models, all 418 detail endpoints, the [Batch guide](https://docs.deepinfra.com/batch/introduction), the [pricing page](https://deepinfra.com/pricing), 36 model pages, the Alibaba Model Studio pricing page, and the BytePlus ModelArk pricing page. Eight model pages of retired models return HTTP 404. 313 records and 7,772 fields checked: 81 changed, 35 hold earlier values DeepInfra no longer publishes, 7 conflict, 40 are rerank fields, and 38 are image-unit prices with no field.
- [Vertex/VertexAnthropic] Sources: the [pricing page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), the partner model pricing page, the release notes since December 1, the context cache overview, both deprecations pages, the deferred tier, grounding, and structured output guides, and every model page (165 of 166 fetches returned HTTP 200). `curl` returned the full price tables in this run. 89 records and 2,783 fields checked. No price drift on existing records apart from the changes above.
- [All] Every fetch used `curl` or WebFetch. No provider was checked in a browser.
- [ChatGPT] Sources: the [ChatGPT models page](https://learn.chatgpt.com/docs/models), read December 14, 2026. All 12 records were checked against it for listing, lifecycle, and context window, and against `openai.json` for prices, capabilities, and input types; all match. The ChatGPT change feeds, the [Model Release Notes](https://help.openai.com/en/articles/9624314-model-release-notes) and the [Codex changelog](https://learn.chatgpt.com/docs/changelog), were not read.

---

# 2026-12-12 MODEL CATALOG UPDATE

## New Models:

- [ChatGPT] Added 13 disabled Codex models for use with a ChatGPT plan. Their prices are the OpenAI API list prices of the same-named models, used as estimates, since ChatGPT plans do not bill per token.

## Price Changes:

There are no price changes.

## Deprecated Models:

- [ChatGPT] GPT-5.2 and GPT-5.3-Codex are deprecated in Codex with ChatGPT sign-in.
- [ChatGPT] GPT-5.6 Sol and GPT-5.6 Terra left the Codex model picker on December 2, 2026, and threads switch automatically to GPT-6.2 Sol and GPT-6.1 Terra starting December 23. Some workspaces keep them longer, so no retirement date is set.

## Retired Models:

- [ChatGPT] GPT-5.5 retired from Codex with ChatGPT sign-in on October 14, 2026. Its replacement is GPT-6.2 Sol (`gpt-6.2-sol`) on Plus, Pro, Business, Enterprise, and Edu plans and GPT-6 Luna (`gpt-6-luna`) on Free and Go plans.
- [OpenAI] GPT-5 nano, GPT-5 mini, GPT-5, GPT-5 Pro, o3, and o3 Pro reached their December 11, 2026 retirement dates and are now disabled.

## Other Updates:

- [ChatGPT] Added the disabled ChatGPT subscription provider with Responses passthrough metadata.

## Notes:

### Models that are added but not enabled

- [ChatGPT] All 13 models and the provider remain disabled.

### Schema and catalog changes

- Added `chatgpt.json` and registered the provider in `providers.json`. The models use the `responses` mode, matching the provider's Responses passthrough. Prices, capabilities (`prompt_caching`, `reasoning`, `tool_choice`, `vision`), and text and image input are copied from the same-named records in `openai.json`; GPT-5.2, GPT-5.3-Codex, and GPT-5.5 have no cache-write price there, so it stays `null`.
- The provider uses `authType: "none"`: requests carry the user's own ChatGPT sign-in, so the router holds no credential for it.

### Sources and coverage

- Model facts come from the [ChatGPT models page](https://learn.chatgpt.com/docs/models), read December 14, 2026. It states a default context window only for GPT-6.2 Sol (500,000), GPT-6.1 Sol (500,000), and GPT-6.2 Astra (272,000); the other ten models have `contextWindow: null`.
- GPT-6.3 Astra (`gpt-6.3-astra`) is on the models page but is not added: `openai.json` has no record of it to take prices from.

# 2026-12-03 TARS MODEL UPDATE

This update redesigns and simplifies the pricing, limits, and metadata schema of all eight provider catalogs. It tightens validation, generates a JSON Schema from the schema source, adds CI checks, and fixes older data problems. All 545 model records move to the new schema, and the `1.0` file envelope stays the same for the Agent Router and its dashboard. Price keys follow fixed patterns, so a new tier, cache time, tool, or unit is one word in one list. The update also records OpenAI's 12-hour cache writes, Ultrafast and Background tiers, and container memory price, along with replacement models and request-size limits. Prices and lifecycle facts added here come from official pages re-read on December 3, 2026.

## New Models:

There are no new models.

## Price Changes:

- [DeepInfra] Five models that already published a 5-minute prompt-cache write price now also record that price as their top-level cache-write rate: DeepSeek-V4-Flash ($0.1125), Kimi-K2.7-Code ($0.85), Kimi-K3 ($3.5625), NVIDIA Nemotron-3-Ultra-550B-A55B ($0.625), and GLM-5.2 ($0.703125) per million tokens. No provider prices changed.
- [OpenAI] Ten models now record the published 12-hour cache-write price beside the 30-minute one: `gpt-6.2-astra`, `gpt-6.2-sol`, `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6.1-terra`, `gpt-6-luna`, `gpt-6-sol`, `gpt-5.6-sol`, `gpt-5.6-terra`, and `gpt-5.6-luna`. Each model has it in every tier it offers, for short and long (>272K) prompts: Standard, Batch, and Fast mode on all 10, Flex on 8 (not GPT-6.2 Astra or GPT-6.2 Sol), Ultrafast on 2, and Background on 4. That is 96 prices. The 12-hour write is double the 30-minute write. Disabled `gpt-6-cyber` records $50 for short and $100 for long prompts, and disabled `gpt-5.6-cyber` records $31.25.
- [OpenAI] GPT-6 Astra and GPT-6.1 Sol add the Ultrafast tier (`service_tier: "ultrafast"`) at 6 times Standard: $60 input, $6 cached input, $75 30-minute write, $150 12-hour write, and $300 output per million tokens for GPT-6 Astra, and $12, $0.60, $15, $30, and $60 for GPT-6.1 Sol. Above 272K input tokens, input, cached input, and both cache writes double, and output rises 1.5 times, to $450 and $90.
- [OpenAI] GPT-6.2 Astra, GPT-6.2 Sol, GPT-6.1 Terra, and GPT-6 Luna add discounted Background completion windows: 30% below Standard for the 2-hour window and 40% below Standard for the 8-hour window. OpenAI publishes only the percentages, so the catalog stores the exact products of every Standard token rate, including the >272K tier. For example, GPT-6 Luna input costs $0.07 (2-hour) and $0.06 (8-hour) per million tokens.
- [OpenAI] All 42 Responses models with code execution record container memory at $0.09 per GiB-hour, from the published $0.03 per GB per 20-minute session. OpenAI defines GB as 2^30 bytes.
- [OpenAI] `gpt-6-cyber` now publishes a long-context cache-write price: $50 (30-minute) and $100 (12-hour) per million tokens above 272K input tokens. That long-prompt price was previously unpublished.
- [Vertex] Google now prices Grounding with Google Search for Gemini Robotics ER 2 Preview (`vertex/gemini-robotics-er-2-preview`) at $14 per 1,000 search queries. That price was previously unpublished.

## Deprecated Models:

- [OpenAI] OpenAI now names GPT-6.2 Sol (`gpt-6.2-sol`), not GPT-6.1 Sol, as the replacement for `gpt-5`, `gpt-5-pro`, `o3`, and `o3-pro` (with `reasoning.mode: pro` for the two Pro models). Their shutdown date stays December 11, 2026. Their deprecation notices now say so.

## Retired Models:

- [DeepInfra] Granite 4.2 8B (`ibm-granite/granite-4.2-8b`) reached its scheduled retirement date on December 3, 2026, and is now disabled. Replacement: `Qwen/Qwen3.5-9B`.

## Other Updates:

- [All] Long-context pricing, service tiers (Batch, Flex, Fast mode, and Priority), media rates, image-token and per-image prices, tool charges, and regional multipliers now use one structured format that supports any number of context brackets. Every price is a decimal string, as the top-level token prices already were.
- [DeepInfra] Four rerank models are now disabled: `nvidia/llama-nemotron-rerank-vl-1b-v2`, `Qwen/Qwen3-Reranker-0.6B`, `Qwen/Qwen3-Reranker-4B`, and `Qwen/Qwen3-Reranker-8B`. The catalog accepts only chat, embedding, image generation, and Responses models.
- [Vertex] Gemini 3 Flash Preview (`vertex/gemini-3-flash-preview`) is now disabled. Google's Vertex pricing table, read on December 3, 2026, still lists only its input prices ($0.50 for text, image, and video, and $1 for audio per million tokens) and no Standard output price, so it has no billable output price. It returns when Google publishes the price. The Gemini API record `gemini-3-flash-preview` is unchanged.
- [Vertex/VertexAnthropic] Removed a deployment-specific project setting from the Vertex entries in `providers.json`. Each deployment sets its own project.
- [Anthropic/OpenAI] Ten deprecated records now name their replacement model, which the router returns in its reply for a retired model: `claude-opus-4-5` and `claude-opus-4-5-20251101` → `claude-opus-5-5`; `claude-sonnet-4-5` and `claude-sonnet-4-5-20250929` → `claude-sonnet-5-5`; `gpt-5-nano` → `gpt-6-luna`; `gpt-5-mini` → `gpt-6.1-terra`; and `gpt-5`, `gpt-5-pro`, `o3`, and `o3-pro` → `gpt-6.2-sol`.
- [Anthropic/Vertex] Records now carry the published request-size limit: 128 MB on all 29 Anthropic records (Messages and Token Counting), and 500 MiB compressed on the 24 Vertex Gemini records whose model page lists the GenerateContent input size limit.

## Notes:

### Corrections to earlier updates

- [DeepInfra] Fixed 8 service blocks (`flex`/`priority` on 4 models) that contradicted themselves with `cache_write: null` beside a numeric 5-minute cache-write rate, and corrected retired `Qwen/Qwen3-235B-A22B-Thinking-2507`'s `deprecated_date` from `2026-08-25` to `2026-08-24` (matching its `retirement_date`).
- [OpenAI] Fixed 7 older image-generation records (`dall-e-2`, `dall-e-3`, `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `gpt-image-2`, `chatgpt-image-latest`) whose `backendUrls` used the relative path `/v1/images/generations` instead of `https://api.openai.com/v1/images/generations`. Removed stale `limits.max_input_tokens: 272000` from 4 retired `gpt-5*-chat-latest` records whose `contextWindow` is `128000`.
- [Anthropic] Removed 6 dead `metadata.fallback_policies` pointers on disabled Claude 4.0 and 4.1 records targeting removed `vertexanthropic` models (`claude-opus-4`, `claude-sonnet-4`, `claude-opus-4-1`). The same 6 records also drop `metadata.provider_override: "autofallback"`, which means nothing without fallback targets. Catalog sync merges `metadata`, so data synced earlier can keep both keys.
- [Vertex] Removed empty-string `metadata.retirement_date`, `metadata.deprecated_date`, and `metadata.deprecated_reason` values from 4 records. Catalog sync merges `metadata`, so data synced earlier can keep the old values.

### Follow-up work

- [OpenAI] Drift left for the next full refresh: the deprecations page now names `gpt-6.2-sol` as the replacement for `gpt-5.3-codex` and `gpt-5.1` (the records say `gpt-6-sol`), and lists new deprecations of `gpt-realtime-2` and `gpt-live-1` (shutdown June 1, 2027), which have no catalog records.
- [Vertex] Drift left for the next full refresh: the Gemini Embedding price row now reads per 1,000 tokens instead of per 1,000 count.
- [OpenAI] GPT-6.2 Astra and GPT-6.2 Sol Ultrafast stay out of the catalog: 3 times Standard through February 28, 2027, then 6 times, and available with US data residency only.
- [OpenAI] Containers bill in 20-minute session blocks, by the minute with a 5-minute minimum; `code_execution_per_gib_hour` records the memory rate only. File search ($2.50 per 1,000 calls, Responses API only), file storage ($0.10 per GiB-day after 1 GiB free), ChatKit storage, and the fixed 8,000-token search-content block for `gpt-4o-mini` and `gpt-4.1-mini` web search have no record field yet; OpenAI `file_search_per_thousand_calls` values wait for the next refresh, on Responses records whose model page lists File search.
- [Gemini/Vertex] Notes without a field: the Gemini API grounding allowances (5,000 free search requests per month across Gemini 3 and newer, a 1,500-requests-per-day default cap, and 1,500 free grounded prompts per day on Gemini 2.5), the Gemini 4 >32K completion billing rule, tuned endpoints at 1.5 times, and the invite-only Contributor tier, which is an account state rather than a per-request tier.
- [xAI] The $0.05 usage-guideline violation fee per request has no field.
- [DeepInfra/Groq] DeepInfra image units (disabled records), DeepInfra `zdr` pricing, regional residency availability, and Groq Compound routing pricing have no field. No checked provider page publishes marginal long-context billing or per-source web search pricing.
- [Vertex] Re-enable `vertex/gemini-3-flash-preview` when Google's Vertex pricing table publishes its Standard output price.
- [VertexAnthropic] 15 model names are also in `anthropic.json`. A `replaced_by` value names a model without its provider, so each shared name must keep meaning the same model in both files.

### Schema and catalog changes

- [Schema] Checked the contract against the Agent Router and its dashboard (2026-12-03). Neither needs a code change: both keep reading envelope `"version": "1.0"`, the camelCase record fields, and every enum value the catalogs use. [docs/consumers.md](docs/consumers.md#stable-keys) lists the keys the router reads.
- [Schema] Every price and multiplier inside `additionalPricePerMillion` is now a decimal string, matching the top-level prices. Before this update, that section held 2,790 JSON numbers, 48 of them multipliers. This includes the image prices on all 26 records that publish Standard image prices: 22 in `image_tokens` and 18 in `image_generation`. Catalog sync compares prices by value (`8` equals `"8"`), so a change of JSON type alone does not reach data synced earlier; four OpenAI image records (`gpt-image-2.6-sunburst`, `gpt-image-2.6-flare`, `dall-e-2`, and `dall-e-3`) only changed value types in `additionalPricePerMillion`.
- [Schema] `additionalPricePerMillion` has seven closed sections: `rates`, `image_tokens`, `image_generation`, self-contained `context_tiers`, `services` (each tier with the first four sections), `tools`, and `multipliers`. Service image-token rates were prefixed keys inside the one `image_tokens` object, such as `batch_input_image_tokens_price_per_million`. They now sit in `services.<tier>.image_tokens`. The flat `input_image_per_million_tokens` key on 4 embedding records moved into `image_tokens`. That makes 49 `image_tokens` blocks, all with the three stable key names: `input_image_tokens_price_per_million`, `output_image_tokens_price_per_million`, and `cached_input_image_tokens_price_per_million`. `image_generation` qualities are the five stable ones: `low`, `medium`, `high`, `standard`, and `hd`.
- [Schema] Removed unused contract surface: `context_tiers[].application` (every tier applies to the whole request), the `deferred` service tier, `tools.web_search_per_thousand_sources`, the `assistant_prefill` and `video_generation` capabilities, the `code` and `video` output modalities, the `audio_speech`, `audio_transcription`, `completion`, and `moderation` modes, and `metadata.max_cost_per_request`. No record used them.
- [Schema] Removed `metadata.launch_stage` from 77 records. It repeated `deprecated` and `preview`. The one Experimental record now sets `preview: true`.
- [Schema] Cache writes at the provider's default cache time now use only `cachingTokensPricePerMillion` (Standard) and `cache_write` (services and context tiers). The old `caching_5m_per_million` keys (111 cells on 49 records) are gone: 82 repeated an equal price and were dropped, 13 filled a `null` beside them (the 5 DeepInfra top-level writes and the 8 DeepInfra service blocks above), and 16 were the only cache-write key in their block and became `cache_write`. `caching_1h_per_million` became `cache_write_1h`.
- [Schema] Dropped 64 `output: null` cells from service blocks of models that output no text: 59 on embedding records and 5 on OpenAI image Batch blocks (`gpt-image-1`, `gpt-image-1-mini`, `gpt-image-2`, `gpt-image-2.5-sunburst`, and `gpt-image-2.5-flare`). Empty sections are now left out: `additionalPricePerMillion: {}` on 157 records (158 were empty, and `o1-mini` gained a tool price), and `limits: {}` on 211 records (202 were empty, and 9 became empty when `high_context*` moved into `context_tiers`). `vertex/gemini-2.5-flash`'s context tier is now self-contained.
- [Schema] Closed `limits` and `metadata`. Moved the `high_context*` limits into `context_tiers`, removed `limits.extra` and promoted its `min_cacheable_prompt_tokens` and `tool_use_system_prompt_tokens`, merged `max_input_images` into `max_images_per_prompt`, and renamed `steps_num_*` to `num_inference_steps_*`. Removed `updatedAt` from 106 DeepInfra records and a stray `totalCount` from `groq.json`. Data synced before this update can keep removed keys, such as `high_context*` and `launch_stage`. In particular, 42 records will keep dropped `limits` keys in synced data until another `limits` key is added or changed: 9 records whose `limits` became empty when `high_context*` moved (`deepinfra/ByteDance/Seed-2.0-code`, `deepinfra/ByteDance/Seed-2.0-pro`, `deepinfra/Qwen/Qwen3-Max`, `deepinfra/Qwen/Qwen3-Max-Thinking`, `deepinfra/Qwen/Qwen3.7-Max`, `vertex/xai/grok-4.20-non-reasoning`, `vertex/xai/grok-4.20-reasoning`, `vertex/xai/grok-4.6`, and `vertex/xai/grok-4.7`), and 33 records whose non-empty `limits` only dropped keys (29 dropping `high_context*` across Gemini, OpenAI, Vertex, VertexAnthropic, and xAI, plus the 4 retired `gpt-5*-chat-latest` records dropping `max_input_tokens: 272000`). Readers should ignore keys that [docs/schema.md](docs/schema.md) does not define; [docs/consumers.md](docs/consumers.md#how-sync-treats-changes) explains why they can stay.
- [Schema] Price keys now follow fixed patterns built from short word lists in `schemas/models.ts`. The generator writes each pattern into `catalog.schema.json` as `patternProperties`. A new tier, cache time, tool, or unit is one word in one list, and a misspelled key fails the JSON Schema:
  - A duration (1 to 59 minutes, or whole hours: `5m`, `1h`, `12h`) sets cache times and completion windows: `cache_write_1h`, `cache_write_12h`, `background_2h`.
  - Token-rate keys are `[<medium>_]input`, `[<medium>_]cached_input`, `[<medium>_]cache_write[_<duration>]`, `output`, and `audio_output`, with the media taken from the input modalities (`audio`, `document`, `video`).
  - Service tiers are `batch`, `flex`, `fast_mode`, `priority`, and the new `ultrafast`, plus `background_<duration>`.
  - Tool keys are `<tool>_per_<unit>` over 7 brand-free tools and 8 units, and each tool names the capability it requires.
  - `RANGE_LIMITS` derives the `<subject>_minimum`, `_default`, and `_maximum` limits; `max_request_size_mb` is new.
  - `PROVIDERS` is gone: `providers.json` is the provider list, and `provider` matches the router's `^[a-z0-9]+$`.
  - `metadata.replaced_by` is new.
- [Schema] Renamed keys in `additionalPricePerMillion`. The public model API returns this section under the key `additionalPricePer1M`, so its key names change too. [Renamed keys](#renamed-keys) lists every old key and its new name. The main changes:
  - Service tiers moved from key prefixes (`batch_`, `flex_`, `fast_mode_`, `priority_`) into `services.<tier>`, and long-prompt prices moved from `_high_context` suffixes into `context_tiers`.
  - Each Gemini and Vertex grounding key now names the unit its page bills by, so one key no longer hides two or three billing units. That is 103 grounding cells on 44 records.
  - xAI `collections_search_per_thousand_calls` became `file_search_per_thousand_calls`, because xAI lists `collections_search` and `file_search` as one tool. The 7 `x_search_per_thousand_calls: null` entries are removed.
  - Three flat multiplier keys became `multipliers.regional_processing_uplift`: `inference_geo_us_multiplier` (15 Anthropic records), `non_global_endpoint_multiplier` (15 Vertex records), and `regional_processing_uplift_multiplier` (16 OpenAI and 2 xAI records). That is 48 keys. Every provider publishes one 10% regional surcharge; [docs/schema.md](docs/schema.md#multipliers) names each provider's trigger.

  A renamed key is a new key, so catalog sync stores the section again with the new names.
- [Tooling] `bun scripts/check.ts` runs every check, and CI runs the same script. It checks that the generated JSON Schema matches `schemas/models.ts`, validates every catalog against that JSON Schema, fails on a repeated JSON key in a catalog or `providers.json`, and runs the tests, the validator, and the type check. It installs the pinned versions of the tools it uses. CI pins Bun, runs with read-only permissions, and also runs daily, so a record whose `retirement_date` has passed fails without waiting for another change.
- [Tooling] New validator rules:
  - Prices are decimal strings with no leading zeros, and multipliers are decimal strings in `[1, 100]` (never `null`). Integer limits and `contextWindow` fit int32. Limits are at least 1, except `num_inference_steps_minimum`, which may be 0. `embedding_dimensions` is a nonempty list of unique positive integers, and ratios have positive integers on both sides. Dates are real calendar dates, and URLs start with a lowercase `https://`.
  - Standard `image_generation` prices and the `image_tokens` input and output prices are never `null`. An unpublished one is left out.
  - Long-prompt tiers go up by the first prompt size each one covers: `"gt"` 100 covers 101 tokens and up, and `"gte"` 100 covers 100 and up.
  - Range limits are in order (minimum ≤ default ≤ maximum), and each duration has one spelling.
  - An enabled record uses the `chat`, `embedding`, `image_generation`, or `responses` mode. It takes text input, outputs text or image (never audio, even alongside text; an `embedding` record may output embeddings instead), and has at least one `backendUrls` entry.
  - Metadata lists (`aliases`, `fallback_policies`, `regions`, `reasoning_efforts`) and `options` are nonempty with unique nonempty entries. `provider_override: "autofallback"` and `fallback_policies` appear together, and a record does not list itself as a fallback.
  - `replaced_by` names another model in the same file, on a deprecated or retiring record. The replacement retires later when both have dates, and replacements never loop back.
  - Every provider in `providers.json` has an `https://` `apiBaseUrl`, RFC 3339 date-time (or `null`) `createdAt`/`updatedAt` timestamps when present, and metadata of the types readers expect, and every root `*.json` file is registered there.
- [Tooling] `tests/grammar.test.ts` checks that every key parses, that every word in the lists and every limit and metadata field is used by some record, and that every single-character typo of a key is rejected outside its duration. `schemas/models.ts` keys limits and metadata by value kind, so the validator and `scripts/generate-schema.ts` share one table instead of repeating each field. Added `.github/workflows/validate.yml`.
- [Docs/Skills] Split the docs by reader: `docs/schema.md` (the rules, formerly `docs/pricing.md`), `docs/decisions.md` (why the schema looks this way), and `docs/consumers.md` (what readers rely on, and how to price a request). Added `scripts/check.ts`, which runs every check, and CI now runs it. Moved `jsonfmt.ts` from the skill folder to `scripts/`, and the announcement drafts to `announcements/`. Rewrote `README.md`, removed `CLAUDE.md` in favor of shared `AGENTS.md`, and symlinked `.claude/skills/update-models` to `../../.agents/skills/update-models`.

#### Renamed keys

Every key in `additionalPricePerMillion` and `limits` whose name changed in this update. Old keys were flat. In the patterns below, `<tier>` is `batch`, `flex`, `fast_mode`, or `priority`, and `<rate>` is a rate name from the second table.

| Old key | New key |
| --- | --- |
| `<rate>` (Standard) | `rates.<new rate>`, or the top-level price for `input`, `output`, `cached_input`, and `cache_write` |
| `<rate>_high_context` | `context_tiers[0].rates.<new rate>` |
| `<rate>_high_context_2` | `context_tiers[1].rates.<new rate>` |
| `<tier>_<rate>` | `services.<tier>.rates.<new rate>` |
| `<tier>_<rate>_high_context` | `services.<tier>.context_tiers[0].rates.<new rate>` |
| `<tier>_<rate>_high_context_2` | `services.<tier>.context_tiers[1].rates.<new rate>` |
| `image_tokens.<tier>_<key>` | `services.<tier>.image_tokens.<key>` |
| `input_image_per_million_tokens` | `image_tokens.input_image_tokens_price_per_million` |
| `<tier>_input_image_per_million_tokens` | `services.<tier>.image_tokens.input_image_tokens_price_per_million` |
| `<tier>_image_generation` | `services.<tier>.image_generation` |
| `image_tokens.<key>` and `image_generation` (Standard) | Unchanged |
| `code_execution_per_hour`, `code_execution_per_thousand_calls`, `file_attachments_per_thousand_calls`, `web_search_per_thousand_calls`, `x_search_per_thousand_posts`, `x_search_per_thousand_user_profiles` | `tools.<same key>` |
| `grounding_google_search_per_thousand` | `tools.web_search_per_thousand_requests` (Gemini API, Gemini 3 and later), `tools.web_search_per_thousand_queries` (Vertex, Gemini 3 and later), or `tools.web_search_per_thousand_prompts` (Gemini 2.5) |
| `grounding_google_maps_per_thousand` | `tools.maps_search_per_thousand_queries` (Gemini 3 and later) or `tools.maps_search_per_thousand_prompts` (Gemini 2.5) |
| `web_grounding_enterprise_per_thousand` | `tools.enterprise_web_search_per_thousand_prompts` |
| `grounding_your_data_per_thousand` | `tools.file_search_per_thousand_prompts` (Gemini 3 and later) or `tools.file_search_per_thousand_requests` (Gemini 2.5) |
| `collections_search_per_thousand_calls` (xAI) | `tools.file_search_per_thousand_calls` |
| `x_search_per_thousand_calls` (xAI, all `null`) | Removed |
| `inference_geo_us_multiplier`, `non_global_endpoint_multiplier`, `regional_processing_uplift_multiplier` | `multipliers.regional_processing_uplift` |

| Old rate name | New rate name |
| --- | --- |
| `input_tokens_price_per_million` | `input` |
| `output_tokens_price_per_million` | `output` |
| `cached_tokens_price_per_million` | `cached_input` |
| `caching_tokens_price_per_million`, `caching_5m_per_million` | `cache_write` |
| `caching_1h_per_million` | `cache_write_1h` |
| `caching_storage_per_million_per_hour` | `cache_storage_per_hour` |
| `input_tokens_price_per_million_audio`, `input_audio_per_million_tokens` | `audio_input` |
| `cached_tokens_price_per_million_audio` | `audio_cached_input` |
| `caching_tokens_price_per_million_audio` | `audio_cache_write` |
| `output_tokens_price_per_million_audio` | `audio_output` |
| `input_video_per_million_tokens` | `video_input` |
| `input_image_price_per_image` | `input_image` |

| Old `limits` key | New key |
| --- | --- |
| `high_context`, `high_context_comparison` | `threshold` and `comparison` of `additionalPricePerMillion.context_tiers[0]`, and of each service's `context_tiers[0]`. A missing comparison was `"gt"`. |
| `high_context_2`, `high_context_2_comparison` | The same keys in `context_tiers[1]` |
| `extra.min_cacheable_prompt_tokens` | `min_cacheable_prompt_tokens` |
| `extra.tool_use_system_prompt_tokens` | `tool_use_system_prompt_tokens` |
| `max_input_images` | `max_images_per_prompt` |
| `steps_num_minimum`, `steps_num_maximum` | `num_inference_steps_minimum`, `num_inference_steps_maximum` |

### Sources and coverage

- [All] Every price, limit, and replacement added in this update was re-read live on December 3, 2026 from the official pages: OpenAI pricing, deprecations, Background, and Ultrafast guides; Anthropic API overview and model deprecations; Gemini API pricing; Google Cloud generative AI pricing and the 27 Vertex Gemini model pages; and xAI pricing. Every existing rate beside an added one matched the live page, except the drift fixed above (`gpt-6-cyber`, `vertex/gemini-robotics-er-2-preview`, and the four OpenAI replacements).
- [OpenAI] Background prices are computed from the published 30% (2-hour) and 40% (8-hour) discounts below Standard. Background requests use `background: true` with `background_options.completion_window`, Standard processing, and no streaming.

---

# 2026-12-01 TARS MODEL UPDATE

This update covers all eight catalogs. The run read the provider change feeds from November 28 to December 1, 2026, and compared every record with its provider. It also adds a second long-context price tier to the catalog format. The catalogs now contain 545 records.

## New Models:

There are no new models.

## Price Changes:

- [Gemini/Vertex] Gemini 4 Carbon and Gemini 4 Argon now cost $4 for input, $0.20 for cached input, and $20 for output per million tokens, on the Gemini API and on Google Cloud. The introductory price ended on November 30. On the Gemini API, Batch and Flex are $2, $0.10, and $10, and Priority is $7.20, $0.36, and $36. On Google Cloud, Batch is $2, $0.10, and $10, and Priority is $7.20, $0.36, and $36.
- [OpenAI] The GPT-5.6 Sol (`gpt-5.6-sol`) promotion ended on November 30, 2026. The record goes back to $5 for input, $0.50 for cached input, $6.25 for cache writes, and $30 for output per million tokens. Prompts of more than 272,000 tokens cost $10 for input and $45 for output. Batch and Flex are half of these prices, and Fast mode is double.
- [DeepInfra] The Hy4 (`tencent/Hy4`) promotion has ended. Input goes from $0.7089 to $0.834, cached input from $0.0357 to $0.042, and output from $2.12585 to $2.501 per million tokens. Batch input goes from $0.56712 to $0.6672, and Batch output from $1.70068 to $2.0008.
- [DeepInfra] Qwen3.7-Max (`Qwen/Qwen3.7-Max`) now records its long-context prices. DeepInfra charges more for longer prompts. The rate for the prompt's length applies to the whole request. Prices are USD per million tokens.

| Qwen3.7-Max input length | Input | Cached input | Output | Batch input | Batch output |
| --- | --- | --- | --- | --- | --- |
| Up to 32,000 tokens | $2.50 | $0.50 | $7.50 | $2 | $6 |
| 32,001 to 128,000 tokens | $5 | $1 | $15 | $4 | $12 |
| More than 128,000 tokens | $6.25 | $1.25 | $18.50 | $5 | $14.80 |

- [DeepInfra] Seed 2.0 Pro (`ByteDance/Seed-2.0-pro`) and Seed 2.0 Code (`ByteDance/Seed-2.0-code`) now record their long-context prices. Prices are USD per million tokens.

| Seed 2.0 Pro and Seed 2.0 Code input length | Input | Cached input | Output | Batch input | Batch output |
| --- | --- | --- | --- | --- | --- |
| Up to 128,000 tokens | $0.50 | $0.10 | $3 | $0.40 | $2.40 |
| More than 128,000 tokens | $1 | $0.20 | $6 | $0.80 | $4.80 |

## Deprecated Models:

There are no new deprecations.

## Retired Models:

- [Anthropic] Claude Sonnet 4.5 (`claude-sonnet-4-5-20250929` and `claude-sonnet-4-5`) retired on November 30, 2026. Requests now return an error. Use Claude Sonnet 5.5.
- [VertexAnthropic] Claude Sonnet 4.5 on Google Cloud (`claude-sonnet-4-5`) shut down on November 30, 2026. Google names no replacement.
- [Anthropic] Fast mode for Claude Opus 4.8 (`claude-opus-4-8`) ended on November 30, 2026. Requests with `speed: "fast"` now return an error. The model itself stays available at standard prices.
- [OpenAI] GPT Image 1.5 (`gpt-image-1.5`), GPT Image 1 mini (`gpt-image-1-mini`), and `chatgpt-image-latest` retire on December 1, 2026. Use GPT Image 2.6 Sunburst or GPT Image 2.6 Flare.
- [Gemini] Gemini 2.5 Pro (`gemini-2.5-pro`) and Gemini 2.5 Flash (`gemini-2.5-flash`) retire on the Gemini API on December 1, 2026. Google now sends Gemini 2.5 Pro requests to Gemini 3.8 Flash and Gemini 2.5 Flash requests to Gemini 3.5 Flash-Lite, at the prices of those models.
- [DeepInfra] Nemotron Content Safety 3.5 (`nvidia/Nemotron-Content-Safety-3.5`) retired on November 30, 2026. DeepInfra removed it from the model index, and its model page returns HTTP 404. The record is removed.
- [DeepInfra] L3 8B Lunaris v1 Turbo (`Sao10K/L3-8B-Lunaris-v1-Turbo`) retires on December 1, 2026. Use `meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo`.
- [DeepInfra] L3.1 70B Euryale v2.2 (`Sao10K/L3.1-70B-Euryale-v2.2`) retires on December 1, 2026. Use `meta-llama/Llama-3.3-70B-Instruct-Turbo`.
- [DeepInfra] SDXL Turbo (`stabilityai/sdxl-turbo`) retires on December 1, 2026. Use `black-forest-labs/FLUX-1-schnell`. The record was already disabled.

## Other Updates:

- [DeepInfra] DeepSeek-V4.1-Flash-1017 (`deepseek-ai/DeepSeek-V4.1-Flash-1017`) no longer offers the Priority service. The model page now lists only Flex. Standard, Flex, and Batch prices do not change.
- [OpenAI] GPT Image 2.6 Sunburst and GPT Image 2.6 Flare now list their custom image sizes. Width and height must be multiples of 16 pixels, neither edge can exceed 3,840 pixels, the aspect ratio must be between 1:3 and 3:1, and an image must have between 655,360 and 8,294,400 pixels.

## Notes:

### Corrections to earlier updates

- [DeepInfra] Earlier updates recorded only the lowest price tier for five models: Qwen3.7-Max, Qwen3-Max, Qwen3-Max-Thinking, Seed 2.0 Pro, and Seed 2.0 Code. DeepInfra publishes their input-length tiers in the `pricing.full` field of the model API, and on the model pages that still load (Qwen3.7-Max and both Seed 2.0 models; the Qwen3-Max pages return HTTP 404). All five records now carry every tier.
- [OpenAI] The 2026-11-28 update missed a wording change in the image generation guide. The custom-size limits, which earlier applied to GPT Image 2.5 only, now also apply to GPT Image 2.6 Sunburst and Flare. Both records now carry them.
- [Gemini] `gemini-2.5-computer-use-preview-10-2025` lacked its release date of October 7, 2025, from the deprecations page. `gemini-3.1-flash-image` lacked its thinking levels, `minimal` and `high`, from the image generation guide.
- [Vertex] Three records lacked a published knowledge cutoff. Llama 4 Maverick and Llama 4 Scout now show August 2024, and Gemini Embedding 2 shows November 2025.

### Follow-up work

- [OpenAI] OpenAI publishes no price for GPT-5.6 Sol after the promotion. Its model page says the promotional price was "available until November 30, 2026". The pricing page still lists $4 and $20 on December 1. On the user's decision, the record uses the price from before the promotion ($5, $0.50, $6.25, and $30, from the 2026-08-27 changelog block). OpenAI never published the old long-context, Batch, Flex, and Fast prices, so the record derives them from the ratios that every GPT-5.6 record uses: 2 times input and 1.5 times output for long context, half for Batch and Flex, and double for Fast mode. Check the next pricing page.
- [DeepInfra] The tier boundaries read "32K" as 32,000 tokens and "128K" as 128,000 tokens. Alibaba's Model Studio pricing page defines K as 1,000 tokens for its Qwen tiers. DeepInfra's own size labels count in units of 1,024, so the Seed 2.0 boundary rests on DeepInfra's text alone; the ByteDance pricing page did not load. If 128K means 131,072 tokens, the threshold must change.
- [DeepInfra] Alibaba now lists `qwen3.7-max` at one flat price, while DeepInfra still publishes three tiers. DeepInfra's own rate governs the record. Its tier text may be out of date, so check it in a browser at the next update.
- [DeepInfra] The Batch long-context prices are 0.8 times the real-time long-context prices. The Batch guide says Batch costs 20 percent less than the real-time price of the same request. DeepInfra does not publish separate Batch long-context prices.
- [Vertex] GLM-5.2 (`glm-5.2-maas`) is still "available until at least November 30, 2026, and availability might be extended". The model page still lists it with no deprecation notice, so the record stays enabled with no retirement date.
- [DeepInfra] The Inkling 2 Small context window conflict stays open. The index and detail endpoint give 1,048,576 tokens, and the model card gives 262,144. The record keeps 262,144.
- [DeepInfra] 14 promotions stay active with no published end date: Kimi K3.1 Pro, Qwen3.8-27B, DaisyRose 27B, Step-3.7-Flash, Inkling 2 Small, MiMo-V2.5, MiMo-V2.5-Pro, MiMo-V2.6-Pro, GLM-5.2, GLM-5.3, GLM-5.3-Flash, DeepSeek-V4-Flash-Vision-Exp, DeepSeek-V4.1-Flash, and DeepSeek-V4.1-Flash-1017.
- [DeepInfra] The four rerank records stay outside the accepted modes and do not change.
- [OpenAI] `gpt-daybreak-blue-latest` defaults to the `gpt-5.6-sol` snapshot, so it takes the same revert to $5 and $30. The record is disabled and has no pricing section on its page.
- [OpenAI] `gpt-5-search-api` has a price in the pricing page's Specialized table ($1.25 input, $0.125 cached, $10 output), but it is not in the model index and its model page returns HTTP 404. Its endpoint and abilities cannot be verified, so it stays out.
- [OpenAI] `gpt-6-cyber` (disabled) has no regional processing multiplier. The pricing page applies a 10 percent uplift to models released on or after March 5, 2026, but does not say whether the cyber model runs on regional endpoints.
- [OpenAI] The earlier open items stay open: the GPT Image 2.6 Batch conflict, the GPT-4o snapshot and alias records, the search preview and audio preview records, and the `gpt-5.2-pro` reasoning efforts.
- [Gemini] `gemini-robotics-er-2-streaming-preview` is not in the thinking guide's table, so it still has no thinking levels.
- [Gemini] Google gives no time zone for the December 1 changes. If it means Pacific time, the old Gemini 4 prices and the Gemini 2.5 models applied until 08:00 UTC on December 1.
- [Gemini] The invite-only Contributor tier (Gemini 4 Argon at $1 and $5, Gemini 4 Hydrogen at $0.75 and $3.75) has no catalog field. The earlier Gemini 2.5 Flash Image and Gemini 3 Pro Image conflicts stay open.
- [Vertex] DeepSeek-V4.1-Flash (`deepseek-v4.1-flash-maas`) was "available until at least November 28, 2026". It is still listed with no deprecation notice, so it stays enabled.
- [Vertex] Gemini 4 Carbon, Argon, and their cyber variants now support a Deferred tier. Deferred is on the Interactions API, global endpoint; the catalog records GenerateContent, so it has no field for it.
- [Groq] Groq's page for `openai/gpt-oss-safeguard-20b` mentions reasoning effort and code execution, but the reasoning and code execution pages name only GPT-OSS 20B and 120B. The record has neither. Groq tool prices remain unverifiable because groq.com/pricing has no price table.
- [DeepInfra] Six enabled embedding records have the OpenAI endpoint and Batch prices, but their index tags lack `openai`: `google/embeddinggemma-2`, `nvidia/Nemotron-3-Embed-1B-BF16`, `nvidia/Nemotron-3-Embed-1B-NVFP4`, `nvidia/Nemotron-3-Embed-8B`, `nvidia/Nemotron-3.5-Embed-1B-BF16`, and `nvidia/Nemotron-3.5-Embed-8B-BF16`. A live request to `/v1/openai/embeddings` should confirm them. On the user's decision, the records stay enabled until then.
- [Anthropic] Twelve records have a `source_url` that now redirects or points to the general models page. Several Claude 4.x fallbacks name Vertex records that are disabled or absent. Both are catalog hygiene; no request breaks.
- [All] The TARS gateway does not read any long-context price yet. It bills every request at the base price until it supports `high_context` and `high_context_2`.

### Schema and catalog changes

- [Schema] The catalog format adds a second long-context threshold for text-token prices. `limits.high_context_2` is the threshold, and `limits.high_context_2_comparison` is `gt` or `gte`, with `gt` when omitted. Prices use the `_high_context_2` suffix, with or without a `batch_`, `flex_`, `fast_mode_`, or `priority_` prefix. The second threshold must be above `limits.high_context` and reachable. Each second-tier price needs the first-tier price of the same key, and cannot be lower. Media and image-token rates keep one threshold. `schemas/models.ts`, `scripts/validate-catalogs.ts`, `docs/pricing.md`, and 13 new validator tests cover the change. The change only adds fields. A reader that ignores them charges the first-tier price above the second threshold.
- [Skills] Both updater skills now tell the DeepInfra run to read `pricing.full` for input-length tiers. They also correct the xAI file size note from 48 MB to 512 MB; the catalog value was already 512.
- [DeepInfra] `Qwen3.7-Max`, `Qwen3-Max`, and `Qwen3-Max-Thinking` set `limits.high_context: 32000` and `limits.high_context_2: 128000`, both `gt`, with input, output, cached, Batch input, and Batch output cells for both tiers. `Seed-2.0-pro` and `Seed-2.0-code` set `limits.high_context: 128000` (`gt`) with the same cells for one tier.
- [DeepInfra] `Sao10K/L3-8B-Lunaris-v1-Turbo` and `Sao10K/L3.1-70B-Euryale-v2.2` set `isEnabled: false`, `deprecated`, `retirement_date`, and `deprecated_reason`. `stabilityai/sdxl-turbo` sets the same three metadata fields. DeepInfra gives the end time as 21:42 to 21:46 UTC on December 1, so requests can still work until then. The validator disables a record on its retirement date.
- [DeepInfra] `tencent/Hy4` changes three token prices and two `batch_*` cells. `DeepSeek-V4.1-Flash-1017` removes four `priority_*` cells. `nvidia/Nemotron-Content-Safety-3.5` is removed.
- [Anthropic/VertexAnthropic/OpenAI/Gemini] Eight records set `isEnabled: false` and update `deprecated_reason` to the past tense: two Anthropic, one VertexAnthropic, three OpenAI, and two Gemini records. The validator required this change.
- [Anthropic] `claude-opus-4-8` removes its six `fast_mode_*` cells.
- [OpenAI] `gpt-5.6-sol` changes 4 top-level prices and 28 additional cells. `gpt-daybreak-blue-latest` changes 4 top-level prices and 4 long-context cells. `gpt-image-2.6-sunburst` and `gpt-image-2.6-flare` add `limits` with `max_edge_px`, `edge_multiple_px`, `max_long_edge_to_short_edge_ratio`, `min_total_pixels`, and `max_total_pixels`; `experimental_above_total_pixels` applies to GPT Image 2.5 only.
- [Gemini] `gemini-2.5-computer-use-preview-10-2025` adds `metadata.release_date`, and `gemini-3.1-flash-image` adds `metadata.reasoning_efforts`.
- [Gemini] On the user's decision, thinking levels now also come from the per-model table of the [thinking guide](https://ai.google.dev/gemini-api/docs/thinking) when the model page shows none. Ten records add `metadata.reasoning_efforts`: `minimal`, `low`, `medium`, and `high` for `gemini-3.6-flash`, `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`, `gemini-3-flash-preview`, and `gemini-robotics-er-2-preview`; `low`, `medium`, and `high` for `gemini-3.1-pro-preview`, `gemini-3.1-pro-preview-customtools`, `gemini-2.5-pro`, `gemini-2.5-flash`, and `gemini-2.5-flash-lite`. The existing levels of the other nine records match the guide.
- [xAI/Vertex] On the user's decision, five records remove a `metadata.knowledge_cutoff` that the provider no longer publishes: `xai/grok-4.6` (2026-02-01), and the disabled `vertex/gemini-2.5-pro`, `vertex/gemini-2.5-flash`, `vertex/gemini-2.5-flash-lite` (2025-01-01), and `vertex/gemini-2.5-flash-image` (2025-06-01). This follows the unpublished-metadata rule.
- [Vertex] `vertex/meta/llama-4-maverick-17b-128e-instruct-maas`, `vertex/meta/llama-4-scout-17b-16e-instruct-maas`, and `vertex/gemini-embedding-2` add `metadata.knowledge_cutoff`.
- [Gemini/Vertex] `gemini-4-carbon` and `gemini-4-argon` change 4 top-level prices and 9 service cells each. `vertex/gemini-4-carbon` and `vertex/gemini-4-argon` take the price cells of their Cyber Permissive variants, which Google lists in the same December 1 rows: 4 top-level prices and 6 service cells each.

### Models that stay out of the catalog

- [DeepInfra] Seedream 5.5 (`ByteDance/Seedream-5.5`) and Qwen Image 3.0 Pro (`Qwen/Qwen-Image-3.0-Pro`) are new image-generation models. Only OpenAI and Gemini records can enable image generation, so new DeepInfra image models are not added. Both also use per-image prices that depend on resolution.
- [DeepInfra] Seedance 2.5 (`ByteDance/Seedance-2.5`) is a video model, outside the accepted modes.

### Prices that did not change

- [DeepInfra] Qwen4 Max (`Qwen/Qwen4-Max`) and Kimi K3 (`moonshotai/Kimi-K3`) have one flat price at every input length. Their records do not change.
- [Vertex] The Gemini 4 Carbon Cyber Permissive and Gemini 4 Argon Cyber Permissive records already used the full price and do not change.

### Sources and coverage

- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list) with 412 models, 328 detail endpoints at `https://api.deepinfra.com/models/<owner>/<name>`, the [Batch guide](https://docs.deepinfra.com/batch/introduction), the [pricing page](https://deepinfra.com/pricing), and 12 model pages, which include the [Qwen3.7-Max page](https://deepinfra.com/Qwen/Qwen3.7-Max), the [Seed 2.0 Pro page](https://deepinfra.com/ByteDance/Seed-2.0-pro), the [Hy4 page](https://deepinfra.com/tencent/Hy4), and the [DeepSeek-V4.1-Flash-1017 page](https://deepinfra.com/deepseek-ai/DeepSeek-V4.1-Flash-1017).
- [DeepInfra] The compare script checked 311 records. 4,907 fields match. 38 prices use billing units that the script does not map, and none changed. 7 fields differ on purpose: the 5 kept prices of retired Ling-3.1-flash, the Inkling 2 Small context window, and one script artifact. The script now lists every record whose `pricing.full` field is not empty. The long-context cells were checked by hand against `pricing.full` and the model pages.
- [Anthropic] Sources: the [model deprecations page](https://platform.claude.com/docs/en/about-claude/model-deprecations) and the [API release notes](https://platform.claude.com/docs/en/release-notes/api).
- [OpenAI] Sources: the [deprecations page](https://developers.openai.com/api/docs/deprecations), the [pricing page](https://developers.openai.com/api/docs/pricing), the [GPT-5.6 Sol page](https://developers.openai.com/api/docs/models/gpt-5.6-sol), and the [changelog](https://developers.openai.com/api/docs/changelog).
- [Gemini] Sources: the [pricing page](https://ai.google.dev/gemini-api/docs/pricing), the [deprecations page](https://ai.google.dev/gemini-api/docs/deprecations), and the [changelog](https://ai.google.dev/gemini-api/docs/changelog).
- [Vertex/VertexAnthropic] Sources: the [pricing page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), the [partner model deprecations page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/partner-models), the [Claude Sonnet 4.5 page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/sonnet-4-5), and the [GLM-5.2 page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/maas/zaiorg/glm-52).
- [Anthropic] 29 records and 1,023 fields checked. No drift. The only feed entry since November 28 is the November 30 block: the Claude Sonnet 4.5 retirement and the end of Opus 4.8 fast mode.
- [OpenAI] 85 records and 1,451 fields checked by script, plus 84 specialized and image cells by hand. The changelog feed has no entry after November 24. Apart from the items above, the differences are known open items.
- [Gemini] 26 records, 483 price cells, and 438 model-page fields checked. No price, limit, or lifecycle drift. The changelog has no entry after November 19.
- [Vertex/VertexAnthropic] 81 records checked: 894 price cells and about 835 other fields, plus 304 non-global endpoint prices. No price drift. The only release note since November 28 is a security fix. Google removed Claude Sonnet 4.5 from the [Model Garden partner pricing](https://cloud.google.com/model-garden/partner-pricing) page.
- [xAI] 9 records and 331 fields checked. No drift. The release notes have no entry since November 28.
- [Groq] 4 records and 132 fields checked. No drift. `console.groq.com` returned HTTP 403 to `curl` from this network, so the Groq values come from WebFetch of the same pages. They match the 2026-11-28 captures.
- [All] All fetches used `curl` or WebFetch, not a browser. The Google Cloud pricing page returned its tables to `curl` in this run.

# 2026-11-28 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 546 records. The run read the provider change feeds from November 16 to November 28, 2026.

## New Models:

- [OpenAI] GPT-6.2 Astra (`gpt-6.2-astra`) is the most capable OpenAI model, for demanding reasoning and coding work. OpenAI released it on November 17, 2026. The context window holds 1,050,000 tokens. A request holds up to 922,000 input tokens, and one response holds up to 128,000 output tokens. The model accepts text and images, and it returns text. The knowledge cutoff is May 18, 2026. It works on the Responses API and Chat Completions, but tool calls need the Responses API. It does not take the `none` reasoning effort, and it does not support Flex. Web search costs $10 per 1,000 calls. Regional data residency costs 1.1 times the price. Prices are USD per million tokens. The long-context rows apply to prompts of more than 272,000 tokens.

| `gpt-6.2-astra` service | Input | Cached input | Cache write (30 minutes) | Output |
| --- | --- | --- | --- | --- |
| Standard | $8 | $0.40 | $10 | $40 |
| Standard, long context | $16 | $0.80 | $20 | $60 |
| Batch | $4 | $0.20 | $5 | $20 |
| Batch, long context | $8 | $0.40 | $10 | $30 |
| Fast | $16 | $0.80 | $20 | $80 |
| Fast, long context | $32 | $1.60 | $40 | $120 |

- [OpenAI] GPT-6.2 Sol (`gpt-6.2-sol`) is for everyday coding and agent work. OpenAI released it on November 17, 2026. It has the same limits, input types, and rules as GPT-6.2 Astra. The knowledge cutoff is June 1, 2026. Prices are USD per million tokens.

| `gpt-6.2-sol` service | Input | Cached input | Cache write (30 minutes) | Output |
| --- | --- | --- | --- | --- |
| Standard | $2 | $0.10 | $2.50 | $10 |
| Standard, long context | $4 | $0.20 | $5 | $15 |
| Batch | $1 | $0.05 | $1.25 | $5 |
| Batch, long context | $2 | $0.10 | $2.50 | $7.50 |
| Fast | $4 | $0.20 | $5 | $20 |
| Fast, long context | $8 | $0.40 | $10 | $30 |

- [Gemini] Gemini 4 Neon (`gemini-4-neon`) is a frontier model for fast work on complex software engineering, knowledge work, and science tasks. Google released it on November 18, 2026. The context window holds 1,048,576 tokens, and one response holds up to 65,536 output tokens. It supports the low, medium, high, and xhigh thinking levels. The default level is high. It is on the paid tier only. Grounding with Google Search and Google Maps costs $14 per 1,000 queries. Prices are USD per million tokens.

| `gemini-4-neon` service | Input | Cached input | Output |
| --- | --- | --- | --- |
| Standard | $3 | $0.15 | $15 |
| Batch and Flex | $1.50 | $0.075 | $7.50 |
| Priority | $5.40 | $0.27 | $27 |

- [Vertex] DeepSeek-V4.1-Flash-1017 on Google Cloud (`vertex/deepseek-ai/deepseek-v4.1-flash-1017-maas`) is in Public Preview from November 16, 2026. It is an update to DeepSeek-V4.1-Flash with better reasoning, coding, agent, and visual results. It accepts text and images, and it returns text. The context window holds 1,048,576 tokens. It runs on the global endpoint only, and it has no Batch price. It costs $0.30 for input, $0.006 for cached input, and $1.20 for output per million tokens.
- [DeepInfra] Qwen4 Max (`Qwen/Qwen4-Max`) is the next flagship Qwen model, for coding, office work, and complex agent tasks. It accepts text, images, and video, and it returns text. The context window holds 1,000,000 tokens. It supports reasoning, tool calls, structured outputs, and prompt caching.
- [DeepInfra] DaisyRose 27B (`RadixArk/DaisyRose-27B`) is a reasoning model from RadixArk, trained from Qwen3.8-27B for long agent tasks. It accepts text and images, and it returns text. The context window holds 262,144 tokens. You can turn reasoning off. It supports tool calls, structured outputs, and prompt caching. A 25 percent promotion with no published end date applies, so the record uses the promotional price. The list price is $0.20 for input, $0.05 for cached input, and $2.50 for output.
- [DeepInfra] LingSante 3.1 Air VL (`inclusionAI/LingSante-3.1-air-VL`) is a medical vision-language model from Ant Group. It accepts text, up to 16 images, and video, and it returns text. The context window holds 131,072 tokens, and one response holds up to 32,768 output tokens. It supports reasoning, tool calls, structured outputs, and prompt caching.
- [DeepInfra] Hy4 (`tencent/Hy4`) is the 770-billion-parameter flagship model from Tencent. It replaces Hy4 preview. It accepts text and images, and it returns text. The context window holds 1,048,576 tokens, and one response holds up to 131,072 output tokens. It supports reasoning, tool calls, structured outputs, and prompt caching. A 15 percent promotion with no published end date applies, so the record uses the promotional price. The list price is $0.834 for input, $0.042 for cached input, and $2.501 for output.
- [DeepInfra] Hy4 Flash (`tencent/Hy4-flash`) is the lowest-cost Tencent Hy model. It has the same limits, input types, and abilities as Hy4.
- [DeepInfra] Inkling 2 Mini (`thinkingmachines/Inkling-2-Mini`) is a small multimodal model from Thinking Machines Lab. It accepts text and images, and it returns text. The context window holds 1,048,576 tokens. It supports reasoning, tool calls, structured outputs, and prompt caching.

Prices of the new DeepInfra models are USD per million tokens. Batch has no cached input price.

| DeepInfra model | Input | Cached input | Output | Batch input | Batch output |
| --- | --- | --- | --- | --- | --- |
| `Qwen/Qwen4-Max` | $1.413 | $0.071 | $4.24 | $1.1304 | $3.392 |
| `RadixArk/DaisyRose-27B` | $0.15 | $0.0375 | $1.875 | $0.12 | $1.50 |
| `inclusionAI/LingSante-3.1-air-VL` | $0.06 | $0.012 | $0.18 | $0.048 | $0.144 |
| `tencent/Hy4` | $0.7089 | $0.0357 | $2.12585 | $0.56712 | $1.70068 |
| `tencent/Hy4-flash` | $0.07 | $0.003 | $0.281 | $0.056 | $0.2248 |
| `thinkingmachines/Inkling-2-Mini` | $0.075 | $0.015 | $0.30 | $0.06 | $0.24 |

## Price Changes:

- [DeepInfra] GLM-5.3-Flash (`zai-org/GLM-5.3-Flash`) has a new 40 percent promotion with no published end date. Input goes from $0.15 to $0.09, cached input from $0.03 to $0.018, and output from $0.50 to $0.30 per million tokens. Batch input goes from $0.12 to $0.072, and Batch output from $0.40 to $0.24.
- [DeepInfra] gpt-oss-120b and gpt-oss-20b now support prompt caching. Cached input costs half the input price: $0.0185 for gpt-oss-120b and $0.015 for gpt-oss-20b per million tokens. For gpt-oss-20b, cached input costs $0.0225 on Priority and $0.012 on Flex.

## Deprecated Models:

- [Anthropic] Anthropic deprecated Claude Opus 4.5 (`claude-opus-4-5` and `claude-opus-4-5-20251101`) on November 23, 2026. It retires on January 22, 2027. The replacement is `claude-opus-5-5`. The records stay enabled until then.
- [VertexAnthropic] Google deprecated Claude Opus 4.5 on Google Cloud on November 23, 2026. It shuts down on January 22, 2027. Only existing customers can use it. Google names no replacement. The record stays enabled until then.
- [Vertex] Gemini 3.6 Flash on Google Cloud now shuts down on January 28, 2027. From November 19, 2026, new and inactive projects cannot use it, but active projects keep access until the shutdown. The replacement is now `gemini-4-hydrogen`. The record stays enabled.
- [DeepInfra] Granite 4.2 8B (`ibm-granite/granite-4.2-8b`) retires on December 3, 2026. The replacement is `Qwen/Qwen3.5-9B`. The record stays enabled until then.
- [DeepInfra] Nemotron Content Safety 3.5 (`nvidia/Nemotron-Content-Safety-3.5`) retires on November 30, 2026. DeepInfra names no replacement. The record stays enabled until then.

## Retired Models:

- [xAI] Grok Build 0.1 (`grok-build-0.1`) reached end of life on November 19, 2026, and xAI no longer serves it. The models index and the pricing page no longer list it, and its model page returns 404. The record is removed.
- [DeepInfra] Hy4 preview (`tencent/Hy4-preview`) retired on November 27, 2026. The replacement is `tencent/Hy4`. The index still lists it, so the record is disabled.
- [DeepInfra] EmbeddingGemma 300M (`google/embeddinggemma-300m`) retired on November 23, 2026. The replacement is `google/embeddinggemma-2`. The index still lists it, so the record is disabled.
- [DeepInfra] Seed 1.8 and Seed 2.0 Mini (`ByteDance/Seed-1.8` and `ByteDance/Seed-2.0-mini`) retired on November 26, 2026. DeepInfra removed them from its index, so the records are removed.
- [DeepInfra] DeepInfra removed Qwen Image Max, Qwen Image Edit Max, and Qwen Image Edit from its index. The first two retired on November 26, 2026, and Qwen Image Edit on October 8, 2026. The three records were already disabled, and they are now removed.

## Other Updates:

- [OpenAI] OpenAI changed the description of GPT-6 Astra (`gpt-6-astra`). It is now a reasoning model for complex coding and professional work.
- [OpenAI] Flex processing is ending. GPT-6.2 and later models do not support Flex. Flex stays on the models that support it now, and OpenAI gives no end date.
- [OpenAI] From January 11, 2027, GPT-5.2, GPT-5.4, and GPT-5.4 mini do not support fast mode with EU data residency.
- [VertexAnthropic] Claude Haiku 4.5 on Google Cloud now has a firm shutdown date of February 28, 2027. Before, Google said "not sooner than December 7, 2026".
- [VertexAnthropic] From December 2, 2026, Google Cloud turns off web search by default for Claude Opus 4.5, Claude Sonnet 4.5, and Claude Haiku 4.5 in projects that belong to an organization. An administrator must allow it in the organization policy. If not, web search requests fail with HTTP 400 `FAILED_PRECONDITION`.
- [Vertex] Gemini 3.7 Flash on Google Cloud now names `gemini-4-hydrogen` as its replacement.
- [Vertex] Gemini Robotics-ER 2 on Google Cloud no longer supports computer use. Its page lists computer use as not supported, and the record removes it. The Gemini API record keeps it.
- [xAI] Grok 4.7 and Grok 4.6 now have the aliases `grok-4.7-latest` and `grok-4.6-latest`.
- [xAI] For image understanding, each image can now be up to 25 MiB, up from 20 MiB. WebP and ICO files are now accepted, and images must be at least 8 pixels on each side.
- [xAI] Grok Imagine Image and Grok Imagine Image 2.0 no longer list the `us-saltlake-2` region. They run in `us-east-1` and `us-west-2`.
- [DeepInfra] Qwen3 32B now gives a maximum output of 16,384 tokens.
- [DeepInfra] Muse Glimmer 30B now runs in BF16 precision, and Qwen3.8-27B runs in FP8.

## Notes:

### Models that are added but not enabled

- [Vertex] Gemini 4 Neon on Google Cloud (`vertex/gemini-4-neon`) is generally available from November 18, 2026. Only verified enterprise customers in some regions can use it, so the record stays off, as for Gemini 4 Carbon. It has the same token prices as on the Gemini API, with no Flex price. It runs on the global, `us`, and `eu` endpoints. Grounding with Google Search and Google Maps costs $14 per 1,000 queries, and grounding with your data costs $2.50 per 1,000 prompts. Regional endpoints cost 1.1 times the global price. The knowledge cutoff is March 2026.
- [Vertex] Gemini 4 Neon for cyber (`vertex/gemini-4-neon-cyber-permissive`) is a version of Gemini 4 Neon for defensive security work. It is generally available from November 23, 2026. Access needs an allowlist through the Fairwind Program, so the record stays off. Unlike Gemini 4 Carbon for cyber, it supports computer use. It runs on the global, `us`, and `eu` endpoints, and it has the same prices as Gemini 4 Neon.

### Corrections to earlier updates

- [Vertex] The 2026-11-16 update said that Gemini 3.6 Flash on Google Cloud retires on November 19, 2026, and that this update disables the record. On that date, Google blocked only new and inactive projects. The shutdown is now January 28, 2027, so the record stays enabled.

### Follow-up work

- [Anthropic/VertexAnthropic] Claude Sonnet 4.5 retires on both platforms on November 30, 2026. Fast mode for Claude Opus 4.8 ends on the same date. The next update disables the Sonnet 4.5 records and removes the Opus 4.8 fast mode prices.
- [Anthropic] Claude Haiku 4.5 on the Claude API still says "not sooner than October 15, 2026". That date has passed, and the deprecations page still lists the model as active. The record holds no date.
- [VertexAnthropic] The global Google Cloud table still has no one-hour cache write price for Claude Opus 4.5. The record keeps $10, the regional $11 divided by 1.1, as in earlier updates.
- [VertexAnthropic] The new Enterprise Frontier Safeguards page on Google Cloud, a data retention program in Preview, names Claude Mythos as supported. Google Cloud has no Mythos model page or price, so no record is added.
- [OpenAI] OpenAI does not publish the reasoning effort levels of GPT-6.2 Astra and GPT-6.2 Sol, so the records list none.
- [OpenAI] Background completion windows are in beta in the Responses API for GPT-6.2 Astra, GPT-6.2 Sol, GPT-6.1 Terra, and GPT-6 Luna. Token prices are 30 percent below Standard for the two-hour window and 40 percent below for the eight-hour window. The catalog has no field for these windows.
- [OpenAI] GPT-6.2 Ultrafast costs 3 times the Standard price through February 28, 2027, and 6 times after that ($24 and $120 for Astra, $6 and $30 for Sol). It needs US data residency. The catalog has no field for it.
- [OpenAI] GPT-6.2 has a 12-hour cache write price: $20 for Astra and $5 for Sol per million tokens. The catalog has no field for it.
- [OpenAI] The open OpenAI items of earlier updates stay open: the Batch conflict of GPT Image 2.6, the GPT-5.6 Sol promotion that ends on November 30, the GPT-4o snapshots, the alias names of the deprecated GPT-4o and GPT-4.1 models, `gpt-daybreak-blue-latest`, and the search preview and audio preview records.
- [Gemini/Vertex] From December 1, 2026, Gemini 4 Carbon and Gemini 4 Argon cost $4 for input, $0.20 for cached input, and $20 for output per million tokens. The Google Cloud 50 percent credit ends on the same date. It does not apply to the three cyber models.
- [Vertex] From January 12, 2027, a cache write on Gemini 4 Hydrogen and later models costs 1.25 times the standard input price. For Gemini 4 Neon, this is $3.75 per million tokens. Until then, the records hold the standard input price.
- [Gemini/Vertex] Gemini 4 Neon supports long decodes of up to 1,048,576 output tokens, as Gemini 4 Carbon and Gemini 4 Hydrogen do. The records keep 65,536 output tokens for the standard endpoints.
- [Gemini/Vertex] New prices for Gemini 3.8 Flash, Gemini 3.6 Flash, and Gemini Robotics-ER 2 apply from January 1, 2027. The pricing pages already showed them on November 16.
- [Vertex] Google Cloud added a Deferred tier for the Interactions API. It costs 50 percent less than Standard. The catalog has no field for it, and the records do not use the Interactions API.
- [Vertex] The regional output cell of Gemini 4 Argon for cyber now reads "Global $20.00". It read "Non-global $22.00" before. The record keeps the 1.1 regional multiplier.
- [Gemini] The invite-only Contributor tier now covers Gemini 4 Hydrogen and Gemini 4 Argon. The catalog has no field for this tier.
- [Gemini] The Flex and Priority conflict of Gemini 2.5 Flash Image stays open.
- [Vertex] `glm-5.2-maas` is still "available until at least November 30, 2026", so the record holds no retirement date. `deepseek-v4.1-flash-1017-maas` is "available until at least December 31, 2026".
- [xAI] The two Grok Imagine records keep `max_image_size_mb: 20`. The image generation page gives no input image size, and the 25 MiB limit covers only image understanding.
- [Groq] `groq.com/pricing` still returns a page with no price table. Prices come from the console model index.
- [DeepInfra] The Inkling 2 Small context window conflict stays open. The index and detail endpoint give 1,048,576 tokens, and the model card gives 262,144. The record keeps 262,144.
- [DeepInfra] 15 promotions stay active with no published end date. GLM-5.3-Flash (40 percent), DaisyRose 27B (25 percent), and Hy4 (15 percent) are new. The others are Kimi K3.1 Pro, Qwen3.8-27B, Step-3.7-Flash, Inkling 2 Small, MiMo-V2.5, MiMo-V2.5-Pro, MiMo-V2.6-Pro, GLM-5.2, GLM-5.3, DeepSeek-V4-Flash-Vision-Exp, DeepSeek-V4.1-Flash, and DeepSeek-V4.1-Flash-1017.
- [DeepInfra] The index now gives Hy3 a deprecation time of November 27, 2026, with `tencent/Hy4` as the replacement. Hy3 retired on October 8, 2026, so the disabled record keeps its first date and replacement.
- [DeepInfra] DeepInfra gives no notice date for Granite 4.2 8B or Nemotron Content Safety 3.5, so neither record has a deprecation date.
- [DeepInfra] The four rerank records stay outside the accepted modes and do not change.
- [All] Earlier unresolved items stay open.

### Schema and catalog changes

- [All] The catalogs grew from 540 to 546 records. This update adds 12 records and removes 6.
- [Anthropic] `claude-opus-4-5` and `claude-opus-4-5-20251101` set `deprecated: true`, `deprecated_date: 2026-11-23`, `retirement_date: 2027-01-22`, and `deprecated_reason`.
- [VertexAnthropic] `claude-opus-4-5` sets `launch_stage: Deprecated`, `deprecated: true`, the same two dates, and `deprecated_reason`. `claude-haiku-4-5` sets `retirement_date: 2027-02-28`. Its page still says generally available, so `deprecated` stays unset.
- [OpenAI] `gpt-6.2-astra` and `gpt-6.2-sol` copy the capabilities of `gpt-6.1-sol`. Each sets Standard, Batch, and fast mode cells with `_high_context` cells above 272,000 tokens, a 30-minute cache write price, web search at $10 per 1,000 calls, and a 1.1 regional multiplier. Neither sets `flex_*` cells or `metadata.reasoning_efforts`. `gpt-6-astra` changes `description`.
- [Gemini] `gemini-4-neon` copies the shape of `gemini-4-hydrogen`, with `metadata.reasoning_efforts: [low, medium, high, xhigh]`.
- [Vertex] `vertex/gemini-4-neon` and `vertex/gemini-4-neon-cyber-permissive` copy the shape of `vertex/gemini-4-hydrogen`. Both set `isEnabled: false`, `launch_stage: GA`, `regions: [global, us, eu]`, and `cachingTokensPricePerMillion` at the standard input price. The cyber record keeps `computer_use`.
- [Vertex] `vertex/deepseek-ai/deepseek-v4.1-flash-1017-maas` sets `launch_stage: preview`, `regions: [global]`, and no `batch_*` cells.
- [Vertex] `vertex/gemini-3.6-flash` changes `retirement_date` to `2027-01-28` and changes `deprecated_reason`. `vertex/gemini-3.7-flash` changes the replacement in `deprecated_reason`. `vertex/gemini-robotics-er-2-preview` removes `computer_use` from `capabilities`.
- [xAI] Removes `xai/grok-build-0.1`. `grok-4.7` and `grok-4.6` add `metadata.aliases`. Seven text records change `limits.max_image_size_mb` from 20 to 25. The two Imagine records remove `us-saltlake-2` from `metadata.regions`. The file is now in the prettier style, so `jsonfmt.ts` can rewrite it.
- [DeepInfra] The six new records copy the shape of `thinkingmachines/Inkling-2-Small`, with `batch_*` cells at 0.8 times the real-time price. `LingSante-3.1-air-VL`, `Hy4`, and `Hy4-flash` set `limits.max_output_tokens`. `Qwen4-Max` and `LingSante-3.1-air-VL` add `video` to `modalities.input`. The index gives cached input as a multiplier of the input price. For `Qwen4-Max`, `Hy4`, and `Hy4-flash`, the records use the rounded prices that the model pages show.
- [DeepInfra] `Hy4-preview` and `embeddinggemma-300m` set `isEnabled: false`, `deprecated`, `deprecated_date`, `retirement_date`, and `deprecated_reason`. `granite-4.2-8b` and `Nemotron-Content-Safety-3.5` set `deprecated`, `retirement_date`, and `deprecated_reason`. The update removes `ByteDance/Seed-1.8`, `ByteDance/Seed-2.0-mini`, and the three Qwen image records.
- [DeepInfra] `gpt-oss-120b` and `gpt-oss-20b` add `cachedTokensPricePerMillion` and the `prompt_caching` capability. `gpt-oss-20b` also adds `priority_cached_*` and `flex_cached_*` cells. `GLM-5.3-Flash` changes five price cells. `Qwen3-32B` sets `max_output_tokens: 16384`. `Muse-Glimmer-30B` and `Qwen3.8-27B` set `quantization`.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [OpenAI] The four healthcare model configurations of November 24 stay out: `gpt-6.2-astra-healthcare` ($8 and $40), `gpt-6.2-sol-healthcare` ($2 and $10), `gpt-6-astra-healthcare`, and `gpt-6.1-sol-healthcare`. `gpt-6.2-astra-law` ($8 and $40) also stays out. These have prices on the pricing page, but no model page or guide (HTTP 404).
- [OpenAI] GPT-6 Rosalind stays out. Access is for trusted customers only, and its model page returns 404. Its promotional price fell from $15 and $75 to $10 and $50.
- [OpenAI] GPT-Live-1.1 (`gpt-live-1.1`) answers only on the Live API, and it returns audio. The CSAM image classifier (`omni-moderation-csam-latest`) is a moderation model. Both fall outside the accepted modes.
- [Gemini] Genie 4 (`genie-4`) answers only on the Interactions API, and it returns video. It falls outside the accepted modes.
- [Vertex] GPT-6.2 Astra and GPT-6.2 Sol on Google Cloud are in Private Preview, as for the earlier OpenAI partner models.
- [VertexAnthropic] Claude on Google Cloud (Anthropic managed) uses `claude.googleapis.com` and stays out of both catalogs. Its model list now includes Claude Mythos 5 and 5.1.
- [DeepInfra] Audio8 TTS Preview (text to speech), FastWan QAD FP8 1.3B (video), and Seedance 1.5 Pro (video, now removed) fall outside the accepted modes.
- [All] The models of earlier updates stay out.

### Prices that did not change

- [Anthropic] All 27 compared records match every price: standard, cache, Batch, the 1.1 `inference_geo` multiplier, web search, code execution, and tool prompt tokens. Fast mode matches on 5 records, and long context on 1. The two retired Claude Haiku 3.5 records have no pricing row.
- [VertexAnthropic] The Claude partner tables did not change since November 16. All 157 price cells match.
- [OpenAI] 1,483 fields match, 70 of them on the two new records. The image model check matches 110 of 120 cells. The other cells are known items.
- [Gemini] 341 price cells match.
- [Vertex] All 49 pricing tables match the November 16 copy, except the new Gemini 4 Neon rows, the CodeMender, AlphaEvolve, and tuning tables, and one Gemini 4 Argon for cyber cell. All 36 partner and managed model records match the Model Garden prices.
- [xAI] All 9 records match every price: tokens, cached tokens, long context, Priority, Batch, tools, and Imagine per image. The pricing page now says "from 200k", which matches the catalog rule.
- [Groq] All 4 records match every price.
- [DeepInfra] 4,932 fields match. No other promotion changed.

### Prices that differ from the direct-API catalogs

- [Vertex] On Google Cloud, a Gemini 4 Neon cache write costs $3, the standard input price, until January 12, 2027. The Google Cloud records hold no Flex prices, as for the other Gemini 4 models.
- [Vertex] Google Cloud adds grounding with your data at $2.50 per 1,000 prompts and the 1.1 multiplier for regional endpoints.

### Capabilities that differ from the direct-API catalogs

- [Vertex] Gemini Robotics-ER 2 on Google Cloud does not support computer use, and it supports only implicit in-memory caching. The Gemini API page still lists computer use.
- [Vertex] Gemini 4 Neon for cyber has no Gemini API version. Unlike Gemini 4 Carbon for cyber, it supports computer use.

### Sources and coverage

- [All] This run compared all 546 records with current sources, field by field. It also compared the fetched sources with the November 16 captures. The fetch log records 662 sources. 654 returned HTTP 200, and 8 returned 404. The 404 pages are the Grok Build 0.1 page, the retired Grok Imagine Image Quality page, three OpenAI model pages and the OpenAI legal guide, and two old Google Cloud cyber model paths. The correct cyber model pages were found in the navigation.
- [All] The Chrome extension was not available in this run, so every source came from `curl`. The `curl` copy of the Google Cloud pricing page has all 49 tables, and the two copies of that page match. No price was read in a browser.
- [Anthropic] 29 records: page fields verified on 21 records, and the reasoning effort levels are unpublished for 1. Other source changes are wording or code sample changes. The pricing page now says that models before Claude 4.6 reject `inference_geo`, which the catalog already shows.
- [VertexAnthropic] 15 records: limits, capabilities, modalities, regions, release dates, and launch stages match, apart from the Claude Opus 4.5 change. The model pages still omit structured outputs, and the feature page still lists Claude 4.5 and later.
- [OpenAI] 1,483 fields match, 56 are unpublished, and 136 were not checked. The 49 fields that differ are the same 49 as on November 16. 13 descriptions differ in wording only.
- [Gemini] 438 model page fields match in 23 records. The two Gemini Robotics-ER 2 pages use a different layout and were checked by hand. All 26 records match the deprecations page. The pricing pages now use a new format, and the run rewrote its parsers.
- [Vertex] The run compared all 66 records with the model pages. The only new differences are the Gemini Robotics-ER 2 and Gemini 3.6 Flash changes.
- [xAI] 308 fields match in 9 records, and none differ.
- [Groq] 91 fields match in 4 records. The one known difference is the `max_file_size_mb` value of Qwen 3.8 27B, which the 2026-11-10 update removed on purpose. The changelog has no entry after September 21, 2026.
- [DeepInfra] 4,932 fields match. 38 prices use billing units that the script does not map, and none changed. The count fell from 41 because the three Qwen image records were removed. 7 fields differ on purpose: the 5 kept prices of retired Ling-3.1-flash, the Inkling 2 Small context window, and one script artifact. The index adds a `zdr` field, and no catalog field maps to it.
- [All] Evidence stays under ignored `audits/2026-11-28/`. It holds the fetched sources, the comparison output, and the apply scripts.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/api), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [effort](https://platform.claude.com/docs/en/build-with-claude/effort), [API overview](https://platform.claude.com/docs/en/api/overview), [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), and the model pages.
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [all models](https://developers.openai.com/api/docs/models/all), [comparison](https://developers.openai.com/api/docs/models/compare), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), [tools](https://developers.openai.com/api/docs/guides/tools), [fast mode](https://developers.openai.com/api/docs/guides/fast-mode), the [image generation guide](https://developers.openai.com/api/docs/guides/image-generation), the [GPT-6.2 Astra page](https://developers.openai.com/api/docs/models/gpt-6.2-astra), the [GPT-6.2 Sol page](https://developers.openai.com/api/docs/models/gpt-6.2-sol), and the other model pages.
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [OpenAI compatibility](https://ai.google.dev/gemini-api/docs/openai), the [Gemini 4 Neon page](https://ai.google.dev/gemini-api/docs/models/gemini-4-neon), the "What's new in Gemini 4 Neon" guide, and the other model pages.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), [rate limits](https://docs.x.ai/developers/rate-limits), [regions](https://docs.x.ai/developers/advanced-api-usage/regions), [files](https://docs.x.ai/developers/files/managing-files), [image understanding](https://docs.x.ai/developers/model-capabilities/images/understanding), and the model pages.
- [Groq] Sources: the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), [changelog](https://console.groq.com/docs/changelog), [rate limits](https://console.groq.com/docs/rate-limits), the model pages, and the feature pages.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list), 328 detail endpoints, the [Batch guide](https://docs.deepinfra.com/batch/introduction), and 25 model pages, which include the [Qwen4 Max page](https://deepinfra.com/Qwen/Qwen4-Max), the [Hy4 page](https://deepinfra.com/tencent/Hy4), and the [GLM-5.3-Flash page](https://deepinfra.com/zai-org/GLM-5.3-Flash).
- [Vertex] Sources: the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), the [pricing tables](https://docs.cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), the [Model Garden pricing](https://cloud.google.com/model-garden/pricing), the [context cache overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/context-cache/context-cache-overview), the [Gemini 4 Neon page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/4-neon), the [Gemini 3.6 Flash page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/3-6-flash), the [DeepSeek-V4.1-Flash-1017 page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/maas/deepseek/deepseek-v41-flash-1017), the deprecation pages, and the other model and guide pages.
- [VertexAnthropic] Sources: the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), 15 Claude model pages, the web search and Enterprise Frontier Safeguards pages, the [partner model deprecations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/partner-models), and the [partner model pricing](https://cloud.google.com/model-garden/partner-models/pricing).

</details>

# 2026-11-16 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 540 records. The run read the provider change feeds from November 10 to November 16, 2026.

## New Models:

- [Gemini] Gemini 4 Carbon (`gemini-4-carbon`) is the most capable Gemini reasoning model. It is for complex software engineering, mathematical and scientific problem solving, and autonomous multi-step agents. Google released it on November 10, 2026. The context window holds 1,048,576 tokens, and one response holds up to 65,536 output tokens. The model accepts text, images, video, audio, and PDF documents, and it returns text. It supports the low, medium, and high thinking levels. It also supports function calls, structured outputs, code execution, computer use, URL context, file search, and grounding with Google Search and Google Maps. It has no free tier. Through November 30, 2026, an introductory price applies. Prices are USD per million tokens.

| `gemini-4-carbon` service | Input | Cached input | Output |
| --- | --- | --- | --- |
| Standard | $2 | $0.10 | $10 |
| Batch and Flex | $1 | $0.05 | $5 |
| Priority | $3.60 | $0.18 | $18 |

- [Gemini] Gemini 4 Hydrogen (`gemini-4-hydrogen`) is a fast and efficient model for daily coding and agentic work. Google released it on November 12, 2026. It has the same limits, input types, and tools as Gemini 4 Carbon. It adds a fourth thinking level, xhigh, to low, medium, and high. The default level is high. The model is available on the free tier and the paid tier. Prices are USD per million tokens.

| `gemini-4-hydrogen` service | Input | Cached input | Output |
| --- | --- | --- | --- |
| Standard | $1.50 | $0.075 | $7.50 |
| Batch and Flex | $0.75 | $0.0375 | $3.75 |
| Priority | $2.70 | $0.135 | $13.50 |

- [Vertex] Gemini 4 Hydrogen on Google Cloud (`vertex/gemini-4-hydrogen`) is generally available from November 12, 2026. It runs on the global, `us`, and `eu` endpoints. It has the same token prices as on the Gemini API. Grounding with Google Search and Google Maps costs $14 per 1,000 queries. Grounding with your data costs $2.50 per 1,000 prompts. Regional endpoints cost 1.1 times the global price. The model accepts text, images, audio, video, and documents, and it returns text. The knowledge cutoff is March 2026.
- [DeepInfra] Inkling 2 Small (`thinkingmachines/Inkling-2-Small`) is a multimodal model from Thinking Machines Lab. It accepts text and images, and it returns text. It supports reasoning, tool calls, structured outputs, and prompt caching. A 5 percent promotion with no published end date applies, so the record uses the promotional price. The list price is $0.30 for input, $0.03 for cached input, and $1 for output per million tokens.

| `thinkingmachines/Inkling-2-Small` service | Input | Cached input | Output |
| --- | --- | --- | --- |
| Standard | $0.285 | $0.0285 | $0.95 |
| Batch | $0.228 | — | $0.76 |

## Price Changes:

- [All] No price of an existing record changed.

## Deprecated Models:

- [OpenAI] OpenAI deprecated GPT Image 2 (`gpt-image-2` and `gpt-image-2-2026-04-21`) on November 10, 2026. The model shuts down on February 10, 2027. The replacements are `gpt-image-2.6-sunburst` and `gpt-image-2.6-flare`. The record stays enabled until the shutdown date.

## Retired Models:

- [DeepInfra] Ling-3.1-flash (`inclusionAI/Ling-3.1-flash`) retired on November 11, 2026, four days before the announced date. Its model page returns HTTP 404. The replacement is `deepseek-ai/DeepSeek-V4.1-Flash-1017`. The record is disabled.

## Other Updates:

- [OpenAI] The deprecations page now names newer replacements for seven models that shut down on December 11, 2026. The shutdown date does not change.

| Records | Old replacement | New replacement |
| --- | --- | --- |
| `gpt-5`, `o3` | `gpt-5.6-sol` | `gpt-6.1-sol` |
| `gpt-5-mini` | `gpt-5.6-terra` | `gpt-6.1-terra` |
| `gpt-5-nano` | `gpt-5.6-luna` | `gpt-6-luna` |
| `gpt-5-pro`, `o3-pro` | `gpt-5.6-sol` with the pro reasoning mode | `gpt-6.1-sol` with the pro reasoning mode |

- [Gemini/Vertex] Google changed the description of Gemini 4 Argon. It is now the efficient Gemini 4 reasoning model, with faster responses and fewer tokens for each turn than Gemini 4 Carbon.
- [Vertex] Gemini 3.8 Flash is generally available in Canada (`northamerica-northeast1`) and Japan (`asia-northeast1`) from November 9, 2026.
- [Vertex] Gemini 4 Argon Cyber Permissive now runs on the `eu` endpoint also.
- [Vertex] The Muse Wonder and Muse Spark 1.3 pages now list text and image inputs only. PDF input is not supported. The records remove PDF support. The Muse model pages now give the reasoning effort levels. Muse Wonder and Muse Spark 1.3 take minimal, low, medium, high, and xhigh. Muse Ember 1.0 also takes max. Google renamed Muse Wonder 1.0 to Muse Wonder.
- [DeepInfra] Three models now run in FP4 precision: `inclusionAI/Ling-3.0-flash`, `inclusionAI/Ling-3.0-flash-VL`, and `thinkingmachines/Inkling-Small`.

## Notes:

### Models that are added but not enabled

- [Vertex] Gemini 4 Carbon on Google Cloud (`vertex/gemini-4-carbon`) is generally available from November 10, 2026. Only verified enterprise customers in some regions can use it, so the record stays off. This follows the earlier rule for models with limited access. It has the same introductory prices as on the Gemini API, and Priority costs $3.60, $0.18, and $18 per million tokens. It runs on the global, `us`, and `eu` endpoints. It accepts Microsoft Office and OpenDocument files in addition to PDF files.
- [Vertex] Gemini 4 Carbon for cyber (`vertex/gemini-4-carbon-cyber-permissive`) is a version of Gemini 4 Carbon for defensive security work. Access needs an allowlist through the Fairwind Program, so the record stays off. It does not support computer use. It runs on the global and `us` endpoints. The default thinking level is high. The introductory price does not apply to this model. Prices are USD per million tokens.

| `vertex/gemini-4-carbon-cyber-permissive` service | Input | Cached input | Output |
| --- | --- | --- | --- |
| Standard | $4 | $0.20 | $20 |
| Batch | $2 | $0.10 | $10 |
| Priority | $7.20 | $0.36 | $36 |

- [Vertex] `vertex/gemini-4-argon-cyber-permissive` and `vertex/gemini-3.8-flash-cyber` stay off, because Google serves them behind an allowlist.

### Corrections to earlier updates

- [Vertex] The 2026-11-10 update gave Muse Wonder 1.0 and Muse Spark 1.3 PDF input. The Google Cloud pages of that date listed PDF input. The pages now list PDF as not supported, and the records remove it.

### Follow-up work

- [Gemini/Vertex] From December 1, 2026, Gemini 4 Carbon costs $4 for input, $0.20 for cached input, and $20 for output per million tokens. On the Gemini API, Batch and Flex become $2, $0.10, and $10, and Priority becomes $7.20, $0.36, and $36. Gemini 4 Argon takes the same prices on the same date.
- [Vertex] The Google Cloud promotion for Gemini 4 Carbon and Gemini 4 Argon is a 50 percent credit on net spend. The pricing table shows the price after the credit. The records hold this price through November 30, 2026.
- [Vertex] From January 12, 2027, Gemini 4 Hydrogen and later models support cache control with a time-to-live setting. A cache write then costs 1.25 times the standard input price. For Gemini 4 Hydrogen, this is $1.875 on Standard, $3.375 on Priority, and $0.9375 on Batch per million tokens. Until that date, a cache write costs the standard input price. The record holds $1.50.
- [Vertex] Gemini 4 Hydrogen is a short-term generally available release. Google can retire it with 45 days of notice.
- [Gemini/Vertex] Gemini 4 Carbon and Gemini 4 Hydrogen support long decodes of up to 1,048,576 output tokens. The records use the standard endpoints, so the maximum output stays at 65,536 tokens, as for Gemini 4 Argon. From November 13, 2026, Google Cloud bills the tokens of completions of more than 32,000 tokens. If a request fails because of a timeout, these tokens are still billed.
- [Gemini] Gemini 4 Hydrogen has an invite-only Contributor tier at half the Standard price. The catalog has no field for this tier.
- [OpenAI] The Batch pricing table now gives prices for GPT Image 2.6 Sunburst and GPT Image 2.6 Flare. Text input costs $2.50, and cached text input costs $0.625 per million tokens. Image input costs $4, cached image input $1, and image output $15 per million tokens. The model pages say that Batch is not supported. The records keep no Batch prices until the sources agree.
- [OpenAI] The open items of the 2026-11-10 update stay open. They cover the GPT-4o snapshots and the alias names of the deprecated GPT-4o and GPT-4.1 models. They also cover `gpt-daybreak-blue-latest`, the two search preview records, and the two audio preview records.
- [DeepInfra] The Inkling 2 Small sources disagree about the context window. The index, the detail endpoint, and the page header give 1,048,576 tokens. The model card on the same page gives 262,144 tokens as the context window on DeepInfra. The record holds 262,144, the smaller value. The detail endpoint gives no maximum output.
- [DeepInfra] Before it retired, Ling-3.1-flash showed an 85 percent promotion: $0.045 for input, $0.009 for cached input, and $0.135 for output per million tokens. The disabled record keeps its last verified price.
- [DeepInfra] Twelve promotions stay active with no published end date. Inkling 2 Small (5 percent) is new. The others are Kimi K3.1 Pro, Qwen3.8-27B, Step-3.7-Flash, MiMo-V2.5, MiMo-V2.5-Pro, MiMo-V2.6-Pro, GLM-5.2, GLM-5.3, DeepSeek-V4-Flash-Vision-Exp, DeepSeek-V4.1-Flash, and DeepSeek-V4.1-Flash-1017.
- [Vertex] Google moved the minimum availability date of `glm-5.2-maas` from October 31 to November 30, 2026. The text says "available until at least", so the record holds no retirement date.
- [Vertex] Gemini 3.6 Flash on Google Cloud retires on November 19, 2026. The next update disables the record.
- [Anthropic/VertexAnthropic] Claude Sonnet 4.5 retires on November 30, 2026, on both platforms. Fast mode for Claude Opus 4.8 ends on the same date.
- [All] Earlier unresolved items stay open.

### Schema and catalog changes

- [All] The catalogs grew from 534 to 540 records. This update adds six records and removes none.
- [Gemini] `gemini-4-carbon` and `gemini-4-hydrogen` copy the shape of `gemini-4-argon`. Each sets `cachingTokensPricePerMillion` to its cached input price, and 9 `batch_*`, `flex_*`, and `priority_*` cells. `metadata.reasoning_efforts` is `[low, medium, high]` for Carbon and `[low, medium, high, xhigh]` for Hydrogen. `gemini-4-argon` changes `description`.
- [Vertex] `vertex/gemini-4-hydrogen`, `vertex/gemini-4-carbon`, and `vertex/gemini-4-carbon-cyber-permissive` copy the shape of `vertex/gemini-4-argon`. `cachingTokensPricePerMillion` holds the standard input price. Each record sets `knowledge_cutoff: 2026-03-01` and `launch_stage: GA`. The two Carbon records set `isEnabled: false`. `vertex/gemini-4-carbon-cyber-permissive` removes `computer_use` and sets `regions: [global, us]`.
- [Vertex] `vertex/gemini-4-argon` changes `description`. `vertex/gemini-4-argon-cyber-permissive` adds `eu` to `metadata.regions`. `vertex/gemini-3.8-flash` adds `northamerica-northeast1` and `asia-northeast1` to `metadata.regions`.
- [Vertex] `vertex/meta/muse-wonder-1.0` and `vertex/meta/muse-spark-1.3` remove `pdf_support` from `capabilities` and `document` from `modalities.input`. The three Muse records add `metadata.reasoning_efforts`. `vertex/meta/muse-wonder-1.0` changes `display_name` to "Muse Wonder".
- [OpenAI] `gpt-image-2` sets `deprecated: true`, `deprecated_date: 2026-11-10`, `retirement_date: 2027-02-10`, and `deprecated_reason`. Six records change the replacement name in `deprecated_reason`: `gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5-pro`, `o3`, and `o3-pro`.
- [DeepInfra] `inclusionAI/Ling-3.1-flash` sets `isEnabled: false`, `deprecated_date: 2026-11-11`, and `retirement_date: 2026-11-11`. `deprecated_reason` changes from "Scheduled for retirement" to "Retired". Three records change `metadata.quantization` to `fp4`: `Ling-3.0-flash` from no value, `Ling-3.0-flash-VL` from `fp16`, and `Inkling-Small` from `fp8`.
- [DeepInfra] `thinkingmachines/Inkling-2-Small` sets `contextWindow: 262144`, `quantization: fp4`, two `batch_*` cells at 0.8 times the real-time prices, and an empty `limits`.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [Gemini] Gemini Decision 1 (`gemini-decision-1`) answers only on the Decisions API, and it returns zero output tokens. It costs $0.10 per million input tokens. It falls outside the accepted modes.
- [Gemini] The models of earlier updates stay out: Gemini 3.5 Transcribe, Gemini Omni 1.2 Flash, the Live, text-to-speech, and Lyria models, and the three agents of the Interactions API.
- [DeepInfra] Four new Lightricks models stay out: `Lightricks/LTX-HDR`, `Lightricks/LTX-AlphaGen`, `Lightricks/LTX-Reframe`, and `Lightricks/LTX-Upscale`. They are video models with a price per second of output video, from $0.08 to $0.25. `nace-ai/drex-max-finance` stays out from the 2026-11-10 update.
- [OpenAI/Vertex] The models of the 2026-11-10 update stay out. These include GPT-6 Rosalind, GPT-6 Astra Law, and the four OpenAI partner models in Private Preview on Google Cloud.

### Prices that did not change

- [Anthropic] All 27 compared records match every price. The two retired Claude Haiku 3.5 records have no pricing row.
- [OpenAI] 1,412 fields match. The pricing page has a new layout with separate short-context and long-context rows. The GPT-6-Cyber long-context prices match the catalog.
- [Gemini] 329 price cells match in the earlier sections. The Gemini 4 Carbon and Gemini 4 Hydrogen sections are new.
- [xAI] Every price matches.
- [Groq] All checked fields match.
- [DeepInfra] 4,874 fields match. 306 records do not change.
- [Vertex/VertexAnthropic] The price check gives the same result as on November 10. 70 of 75 earlier records match every price cell. The other five are the three text embedding models with a price per 1,000 characters, `multimodalembedding@001`, and one regional table.

### Prices that differ from the direct-API catalogs

- [Vertex] On Google Cloud, a Gemini 4 Hydrogen cache write costs $1.50, the standard input price. On the Gemini API, the catalog holds $0.075. The Google Cloud records hold no Flex prices, as for Gemini 4 Argon.
- [Vertex] Google Cloud adds grounding with your data at $2.50 per 1,000 prompts and the 1.1 multiplier for regional endpoints.

### Capabilities that differ from the direct-API catalogs

- [Vertex] Gemini 4 Hydrogen on Google Cloud does not list file upload. It lists system instructions.
- [Vertex] Gemini 4 Carbon for cyber has no Gemini API version. Unlike Gemini 4 Carbon, it does not support computer use.

### Sources and coverage

- [All] This run compared all 540 records with current sources, field by field. It also compared the fetched sources with the November 10 captures. 247 sources changed.
- [All] The Chrome extension connected in this run. The run read the Vertex pricing page and the Inkling 2 Small page on DeepInfra in Chrome. The 49 Vertex pricing tables in Chrome match the `curl` copy cell for cell. All other sources came from `curl`.
- [Anthropic] All Anthropic changes are wording or link changes. The overview page now omits Claude Mythos 5.2 and Claude Mythos 5.1 from the 2.5 percent cache read note. The pricing page still gives them the same prices as the Fable models. The fast mode page lists Claude Mythos 5.2 as supported. No record changes.
- [OpenAI] 1,412 fields match, 54 are unpublished, and 136 were not checked. 49 fields differ, and none is a real change. 24 belong to `gpt-daybreak-blue-latest` and 13 to three GPT-4o snapshots, as in earlier updates. 12 are parser artifacts of the new short-context and long-context rows: four for GPT-6-Cyber, four for GPT-5.6-Cyber, and four for `gpt-daybreak-red-latest`. The short-context rows match the catalog. The GPT-5.6-Cyber long-context row has no prices. 14 descriptions differ in wording only. 8 known differences stay open.
- [OpenAI] The deprecations page now uses one table for all models. A script matched every row to the records. Only the rows of this update and the snapshot rows of earlier updates differ.
- [Gemini] Three differences stay from earlier updates: the reasoning levels of Gemini 3.1 Flash-Lite Image (a parser artifact) and the Flex and Priority conflict of Gemini 2.5 Flash Image. The Gemini API compatibility page for OpenAI maps `reasoning_effort` to Gemini 4 thinking levels, with xhigh for Gemini 4 Hydrogen only.
- [xAI] 350 fields match in 10 records, and no field differs. The only feed entry adds Files API support for image and video requests.
- [Groq] 91 fields match in 4 records. The one difference is the `max_file_size_mb` value of Qwen 3.8 27B, which the 2026-11-10 update removed on purpose. The Groq console sources did not change.
- [DeepInfra] 4,874 fields match in 311 records. 11 fields differed, and this update applies all of them. 41 price entries use billing units that the script does not map, as before. 2 image-token prices of the Nemotron-3.5-Embed models are not in the index, and their model pages match. 12 notes cover promotions.
- [Vertex/VertexAnthropic] The run compared limits, capabilities, modalities, lifecycle, and regions for all 78 records with the model pages. The 18 changed VertexAnthropic pages changed only in markup.
- [All] The fetch log records 644 sources, and all returned HTTP 200. One saved page carries "Page not found" text only inside its script data: the xAI pricing page, which has its full price data.
- [All] Evidence stays under ignored `audits/2026-11-16/`. It holds the fetched sources, the comparison output, and the apply scripts.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/api), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [effort](https://platform.claude.com/docs/en/build-with-claude/effort), [API overview](https://platform.claude.com/docs/en/api/overview), [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), and the model pages.
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [all models](https://developers.openai.com/api/docs/models/all), [comparison](https://developers.openai.com/api/docs/models/compare), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), [tools](https://developers.openai.com/api/docs/guides/tools), [fast mode](https://developers.openai.com/api/docs/guides/fast-mode), the [image generation guide](https://developers.openai.com/api/docs/guides/image-generation), and 80 model pages, which include the [GPT Image 2 page](https://developers.openai.com/api/docs/models/gpt-image-2).
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [OpenAI compatibility](https://ai.google.dev/gemini-api/docs/openai), [Decisions API](https://ai.google.dev/gemini-api/docs/decisions-api), the [Gemini 4 Carbon page](https://ai.google.dev/gemini-api/docs/models/gemini-4-carbon), the [Gemini 4 Hydrogen page](https://ai.google.dev/gemini-api/docs/models/gemini-4-hydrogen), the two "What's new" guides, and the other model pages.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), [rate limits](https://docs.x.ai/developers/rate-limits), [files](https://docs.x.ai/developers/files/managing-files), and the model pages.
- [Groq] Sources: the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), [changelog](https://console.groq.com/docs/changelog), [rate limits](https://console.groq.com/docs/rate-limits), the model pages, and the feature pages.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list), 322 detail endpoints, the [Batch guide](https://docs.deepinfra.com/batch/introduction), and the model pages of new and changed models, which include the [Inkling 2 Small page](https://deepinfra.com/thinkingmachines/Inkling-2-Small).
- [Vertex] Sources: the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), the [pricing tables](https://docs.cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), the [partner model pricing](https://cloud.google.com/model-garden/partner-models/pricing), the [context cache overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/context-cache/context-cache-overview), the [Gemini 4 Carbon page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/4-carbon), the [Gemini 4 Hydrogen page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/4-hydrogen), the deprecation pages, and 71 model and guide pages.
- [VertexAnthropic] Sources: the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), 15 Claude model pages, and the Claude pricing tables.

</details>

# 2026-11-10 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 534 records. The run read the provider change feeds from October 27 to November 10, 2026.

## New Models:

- [Anthropic] Claude Fable 5.2 (`claude-fable-5-2`) is for demanding reasoning and long-horizon agentic work. Anthropic released it on November 9, 2026. The context window holds 1,000,000 tokens, and one response holds up to 128,000 output tokens. The model accepts text, images, and PDF documents, and it returns text. It supports reasoning efforts from low to max, and the default is high. It also supports tool calls, structured outputs, web search, code execution, computer use, file uploads, and prompt caching. The knowledge cutoff is June 2026. The prices are the same for all prompt lengths. Prices are USD per million tokens.

| `claude-fable-5-2` service | Input | Cached input | 5-minute cache write | 1-hour cache write | Output |
| --- | --- | --- | --- | --- | --- |
| Standard | $8 | $0.20 | $10 | $16 | $40 |
| Batch | $4 | $0.10 | $5 | $8 | $20 |
| Fast mode | $16 | $0.40 | $20 | $32 | $80 |

- [VertexAnthropic] Claude Fable 5.2 on Google Cloud (`claude-fable-5-2`) is generally available from November 9, 2026. It has the same standard, cache, Batch, and fast mode prices as the direct Anthropic model. Web search costs $10 per 1,000 searches. The model runs on the global, `us`, and `eu` endpoints. The context window holds 1,000,000 tokens, and output holds up to 128,000 tokens. The model accepts text, images, and PDF documents.
- [OpenAI] GPT Image 2.6 Sunburst (`gpt-image-2.6-sunburst`) is for detailed visual work. GPT Image 2.6 Flare (`gpt-image-2.6-flare`) is for fast iteration. OpenAI released both models on November 4, 2026. They generate and edit images on the Image API only. The quality setting takes auto (the default), low, medium, high, xhigh, or max. The complexity setting takes low, medium, or high. Batch is not supported. Both models have the same prices, in USD per million tokens.

| Token type | Input | Cached input | Output |
| --- | --- | --- | --- |
| Text | $5 | $1.25 | — |
| Image | $8 | $2 | $30 |

- [Gemini] Gemini Embedding 001 (`gemini-embedding-001`) is back in the catalog. The pricing page again gives its price: $0.15 per million input tokens, and $0.075 on Batch. The 2026-09-14 update removed the record because no source gave a price. The model accepts text only, up to 2,048 tokens. It is deprecated, and Google names `gemini-embedding-2` as the replacement. Google lists May 14, 2028 as the earliest possible shutdown date, so the record holds no retirement date.
- [DeepInfra] Kimi K3.1 Pro (`moonshotai/Kimi-K3.1-Pro`) is a multimodal agentic model. It accepts text and images, and it returns text. The context window holds 1,048,576 tokens, and output holds up to 943,718 tokens. It supports reasoning, tool calls, structured outputs, and prompt caching. A 5 percent promotion with no published end date applies, so the record uses the promotional price. Prices are USD per million tokens.

| `moonshotai/Kimi-K3.1-Pro` service | Input | Cached input | Output |
| --- | --- | --- | --- |
| Standard (list price $2, $0.20, $10) | $1.90 | $0.19 | $9.50 |
| Priority | $2.85 | $0.285 | $14.25 |
| Flex | $1.52 | $0.152 | $7.60 |
| Batch | $1.52 | — | $7.60 |

- [Vertex] Gemini Robotics ER 2 Preview (`vertex/gemini-robotics-er-2-preview`) is an embodied reasoning model for robotics. Google built it on Gemini 3.5 Flash and released it on October 27, 2026. It runs on the global endpoint only. The model accepts text, images, audio, and video, and it returns text. The context window holds 131,072 tokens, and output holds up to 65,536 tokens. It supports thinking, function calls, structured outputs, code execution, URL context, computer use, and grounding with Google Search and Google Maps. Through December 31, 2026, input costs $1, cached input $0.10, and output $5 per million tokens. Cache storage costs $0.50 per million tokens per hour. Batch is not supported.
- [Vertex] Google added three Meta Muse models in Preview. All three run on the global endpoint only, through the OpenAI-compatible Responses API. The context window of each model holds 1,048,576 tokens. Each model page lists reasoning, function calls, and structured outputs. The pricing page gives a cache-hit price for each model. No model page or caching page names these models for prompt caching, so the records do not list it. Batch is not supported. Prices are USD per million tokens. For Muse Ember 1.0, the value in parentheses applies to prompts of more than 200,000 tokens.

| Model | Input | Cached input | Output | Input types | Maximum output | Release date |
| --- | --- | --- | --- | --- | --- | --- |
| `vertex/meta/muse-wonder-1.0` | $4 | $0.20 | $20 | Text, images, PDF | Not published | November 9, 2026 |
| `vertex/meta/muse-ember-1.0` | $0.10 ($0.30) | $0.004 ($0.012) | $0.50 ($1.50) | Text, images | 524,288 | November 9, 2026 |
| `vertex/meta/muse-spark-1.3` | $1.25 | $0.15 | $4.25 | Text, images, PDF | Not published | September 24, 2026 |

## Price Changes:

- [VertexAnthropic] Google now gives the $10 web search price for every Claude model on Google Cloud. The price row links to a list of supported models, and the list names all 15 Claude models. Nine records change from no price to $10 per 1,000 searches. These are Claude Fable 5.1, Fable 5, Opus 5.5, Opus 5, Opus 4.8, and Opus 4.7. The others are Sonnet 5.5, Sonnet 5, and Haiku 5.5. This closes the follow-up items of the 2026-09-29 and 2026-10-13 updates.
- [Vertex] Gemini 3.8 Flash Cyber now supports grounding with Google Search. The grounding pages for Google Maps and for your data also list the model. For all Gemini 3 and Gemini 4 models, Search and Maps grounding cost $14 per 1,000 queries. Grounding with your data costs $2.50 per 1,000 prompts. The record stays disabled.
- [Vertex] Cache storage for Gemini 3.8 Flash, Gemini 3.7 Flash, and Gemini 3.8 Flash Cyber now costs $1 per million tokens per hour. The storage table named these models before this update (see Corrections to earlier updates).
- [Gemini] The Batch cache price of Gemini 3.5 Flash-Lite fell from $0.02 to $0.015 per million tokens. The Flex cache price stays at $0.02.
- [Gemini] The pricing page now shows only the Standard tab for Gemini 3 Pro Image. The model page says that Flex and Priority are not supported. The record removes its Flex and Priority prices. It keeps its last published Batch prices, because the model page lists Batch. The Batch guide gives 50 percent of the Standard price.
- [DeepInfra] Three models changed price. Batch prices stay at 0.8 times the real-time prices. Prices are USD per million tokens, in the order input, cached input, and output.

| Model | Old price | New price | Reason |
| --- | --- | --- | --- |
| `nvidia/NVIDIA-Nemotron-3-Super-120B-A12B` | Input $0.085 | Input $0.075 | A lower input price. Output stays at $0.40. Priority input is $0.1125, and Flex input is $0.06. |
| `tencent/Hy4-preview` | $0.7923, $0.0399, $2.37595 | $0.834, $0.042, $2.501 | The 5 percent promotion ended. |
| `XiaomiMiMo/MiMo-V2.6-Flash` | $0.091, $0.00182, $0.182 | $0.14, $0.0028, $0.28 | The 35 percent promotion ended. |

## Deprecated Models:

- [Gemini] Google deprecated Gemini 2.5 Pro and Gemini 2.5 Flash on November 2, 2026. API access is limited to existing users who used the models before. From December 1, 2026, Google sends Gemini 2.5 Pro requests to Gemini 3.8 Flash at the Gemini 3.8 Flash prices. Requests to Gemini 2.5 Flash go to Gemini 3.5 Flash-Lite at its prices. Both records stay enabled until December 1.
- [VertexAnthropic] Google deprecated Claude Sonnet 4.5 on Google Cloud on September 29, 2026. Google shuts it down on November 30, 2026. Only existing customers can use it. Google names no replacement. The record stays enabled until the shutdown date. The direct Anthropic model retires on the same date.
- [Anthropic] Fast mode for Claude Opus 4.8 is deprecated. Anthropic announced this on October 30, 2026, and removes the feature on November 30, 2026. After that date, a request with `speed: "fast"` returns an error. Anthropic names fast mode on Claude Opus 5.5 as the replacement. The record keeps its fast mode prices until the removal date.
- [OpenAI] GPT Image 1.5, GPT Image 1 mini, and ChatGPT Image Latest still retire on December 1, 2026. The deprecations page now names GPT Image 2.6 Sunburst and GPT Image 2.6 Flare as their replacements.
- [DeepInfra] Ling-3.1-flash (`inclusionAI/Ling-3.1-flash`) retires on November 15, 2026. The replacement is `deepseek-ai/DeepSeek-V4.1-Flash-1017`. The record stays enabled until that date.

## Retired Models:

- [xAI] xAI retired Grok Imagine Image Quality (`grok-imagine-image-quality`) on November 2, 2026. Requests to this name and to `grok-imagine-image-pro` now go to `grok-imagine-image-2.0` with the quality set to low. That service costs $0.04 per 1K image and $0.06 per 2K image, plus $0.01 per input image on edits. The index, the price table, and the rate limit table no longer list the retired model. This update removes the record.
- [Gemini] Google deprecated Gemini Embedding 2 Preview on November 6, 2026. From that date, Google sends its requests to `gemini-embedding-2` at the same prices. The `gemini-embedding-2` record keeps `gemini-embedding-2-preview` as an alias.
- [Gemini] Google sends every request for Gemini 3.7 Flash (`gemini-3.7-flash`) to `gemini-3.8-flash`, and every request for Gemini 3.5 Flash (`gemini-3.5-flash`) to `gemini-3.6-flash`. The endpoints do not shut down, but another model answers. The pricing page has no table for either name. Both records are now disabled. Use `gemini-3.8-flash` or `gemini-3.6-flash`.
- [DeepInfra] DeepInfra retired five models. The records are now disabled.

| Model | Retirement date | Replacement |
| --- | --- | --- |
| `Gryphe/MythoMax-L2-13b` | October 29, 2026 | `Sao10K/L3-8B-Lunaris-v1-Turbo` |
| `stepfun-ai/Step-5-Preview` | October 29, 2026 | `zai-org/GLM-5.3-Flash` |
| `NousResearch/Hermes-3-Llama-3.1-405B` | November 2, 2026 | `deepseek-ai/DeepSeek-V4.1-Flash-1017` |
| `NousResearch/Hermes-3-Llama-3.1-70B` | November 2, 2026 | `deepseek-ai/DeepSeek-V4.1-Flash-1017` |
| `meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo` | November 3, 2026 | `meta-llama/Llama-3.3-70B-Instruct-Turbo` |

## Other Updates:

- [Anthropic] On October 28, 2026, Anthropic raised the maximum request size of the Messages API from 32 MB to 128 MB. The Token Counting API has the same limit. Partner platforms keep their own limits. The catalog does not store the request size (see Corrections to earlier updates).
- [Anthropic] The descriptions of Claude Mythos 5 and Claude Mythos 5.1 now refer to Anthropic's verification programs. Before this update, they named Project Glasswing and access by invitation.
- [OpenAI] The model page of GPT-5 nano no longer lists the image generation tool. The model page of GPT-4.1 mini now lists it.
- [OpenAI] GPT-5.6-Cyber has a new description. Access now covers all Daybreak Red customers. The two deep research models now have the description "Retired deep research model", from their model pages.
- [xAI] Grok Imagine Image 2.0 now also runs in `us-saltlake-2`.
- [xAI] The Grok 4.7 and Grok 4.6 model pages now list Batch as supported, with no region list. The Grok Imagine Image 2.0 page now limits Batch to `us-east-1` and `us-west-2`. The records do not change.
- [Vertex] Grok 4.7 on Google Cloud became generally available on October 27, 2026, on the global and US endpoints. The prices did not change.
- [Vertex] The Gemini 3.8 Flash Cyber page now lists Google Search, code execution, and function calling as supported. The record adds these capabilities and stays disabled.
- [DeepInfra] DeepInfra now publishes a larger maximum output for six DeepSeek models. DeepSeek-V4-Pro and DeepSeek-V4-Pro-0813 now also carry the reasoning tag.

| Model | Old maximum output | New maximum output |
| --- | --- | --- |
| `deepseek-ai/DeepSeek-V3.1` | 32,768 | 163,840 |
| `deepseek-ai/DeepSeek-V4-Flash` | 65,536 | 393,216 |
| `deepseek-ai/DeepSeek-V4.1-Flash` | 131,072 | 393,216 |
| `deepseek-ai/DeepSeek-V4.1-Flash-1017` | 131,072 | 393,216 |
| `deepseek-ai/DeepSeek-V4-Pro` | Not published | 393,216 |
| `deepseek-ai/DeepSeek-V4-Pro-0813` | Not published | 393,216 |

## Notes:

### Models that are added but not enabled

- [Anthropic] Claude Mythos 5.2 (`claude-mythos-5-2`) is the same model as Claude Fable 5.2, with the same specifications and prices. Only organizations that pass Anthropic's verification programs can use it. The record stays off, as for Claude Mythos 5.1.
- [OpenAI] GPT-6-Cyber (`gpt-6-cyber`) is a model for authorized vulnerability research. OpenAI released it on November 5, 2026. Access needs a Daybreak Red account, an extra approval, and an IP allowlist, so the record stays off.
- [OpenAI] GPT-6-Cyber costs $20 for input, $2 for cached input, $25 for a 30-minute cache write, and $100 for output per million tokens. The context window holds 1,050,000 tokens. One request accepts up to 922,000 input tokens and returns up to 128,000 output tokens. Batch is not supported.
- [OpenAI] Above 272,000 input tokens, GPT-6-Cyber costs $40 for input, $4 for cached input, and $150 for output per million tokens. OpenAI publishes no long-context cache write price. OpenAI added this tier to the model page and the pricing page on November 10, after the first fetch of this run.
- [Vertex] `vertex/gemini-3.8-flash-cyber` stays off from the September 22 update, because Google serves it behind an allowlist.

### Corrections to earlier updates

- [Vertex] The 2026-09-04 and 2026-09-14 updates recorded that the Vertex storage table omits Gemini 3.8 Flash and Gemini 3.7 Flash. Every saved capture of the table from September 23 to October 27, 2026, names both models at $1. The same row names Gemini 3.8 Flash Cyber. No capture from before September 23 exists, so this update cannot show whether the earlier statements were correct at that time. The updates from 2026-09-23 to 2026-10-27 did not apply the price. The three records now hold $1 per million tokens per hour.
- [Gemini] The Gemini deprecations page states that every listed shutdown date is "the earliest possible date". The update rules require an empty `retirement_date` for such dates. The 2026-08-17 update followed this rule. From the 2026-09-04 update, the records held these dates. The 2026-10-05 update disabled Gemini 2.5 Flash Image after its earliest date of October 2, 2026. Google then moved that date to March 15, 2027. `gemini-3.1-flash-lite` (May 7, 2027) and `gemini-2.5-flash-image` (March 15, 2027) now hold no retirement date, and their `deprecated_reason` gives the earliest possible date. Both records stay deprecated and enabled. The pricing page says that Gemini 2.5 Flash Image "will be shut down on March 15, 2027". The deprecations page calls the same date the earliest possible date. The record follows the deprecations page.
- [Anthropic] The field `max_file_size_mb` holds the file upload limit. Since the 2026-08-27 update, the Anthropic records held 32 MB, which was the request size limit of the Messages API. The Files API accepts files of up to 500 MB each. All 29 records now hold 500 MB. Eight retired records are not in the current Files API list of supported models, and they keep their last verified capabilities.
- [xAI] The field `limits.rpm` holds requests per minute at Tier 0. The rate limits page gives requests per second only. Until the 2026-10-05 capture, the page divided the per-minute budget by 60 to get the per-second limit. From the 2026-10-13 capture, it divides by 48. The per-second values did not change, so the per-minute budgets fell. The updates from 2026-10-13 to 2026-10-27 kept the old rule. The pricing page publishes the per-minute values in its model data, and the 10 records now hold them.

| Records | Old `rpm` | New `rpm` |
| --- | --- | --- |
| `grok-4.7`, `grok-4.6`, `grok-4.5` | 9,000 | 7,200 |
| `grok-4.3`, `grok-4.20-0309-reasoning`, `grok-4.20-0309-non-reasoning`, `grok-build-0.1` | 2,220 | 1,800 |
| `grok-4.20-multi-agent-0309` | 540 | 450 |
| `grok-imagine-image-2.0`, `grok-imagine-image` | 360 | 300 |

- [xAI] From the 2026-10-13 capture, the xAI model pages name the provider "SpaceXSI". Four descriptions still said "SpaceXAI" and now use the page text.
- [Anthropic] The 2026-07-25 and 2026-08-17 updates gave Claude Haiku 3.5 and Claude Opus 4.1 a note. The note said that Amazon Bedrock and Google Cloud still offer them. Google Cloud shut Claude Haiku 3.5 down on July 5, 2026, and Amazon Bedrock no longer lists it. Its two records drop the note. The Amazon Bedrock lifecycle page gives January 8, 2027 as the end-of-life date of Claude Opus 4.1. Its two records now say that Bedrock offers the model until that date. This closes the follow-up item of the 2026-10-27 update.
- [Groq] `groq/qwen/qwen3.8-27b` held `limits.max_file_size_mb: 20` and the `file_upload` capability since the 2026-08-27 update. The model page labels 20 MB as "MAX FILE SIZE". The vision guide gives 20 MB as the largest request with an image URL. The model page lists no file upload. The Groq Files API accepts only `.jsonl` Batch files. The record removes both values.
- [Vertex] `vertex/multimodalembedding@001` held `limits.max_file_size_mb: 20` since the 2026-09-11 update. The multimodal embeddings page gives 20 MB as the largest size of each image. The field holds the file upload limit, so the record removes it. The record stays disabled.
- [Vertex] From the 2026-09-04 update, the Grok records on Google Cloud listed `prompt_caching`. The only evidence was the cache-hit price on the pricing page. No Grok model page and no caching page names these models for prompt caching. The update rules accept only model pages and feature pages that name the model. The seven Grok records remove `prompt_caching` and keep their cached prices. The three new Muse records follow the same rule.
- [VertexAnthropic] Earlier updates did not give the Claude records on Google Cloud `structured_outputs`, because no Claude model page there lists it. The Claude structured outputs page on Google Cloud supports the feature "for all Anthropic Claude 4.5 and later models". All 15 records are Claude 4.5 or later, so they now include `structured_outputs`. An organization policy turns the feature off by default.
- [OpenAI] Two earlier rules for `file_upload` disagree. The 2026-08-17 update maps only the `file_uploads` feature to `file_upload`, and it maps the `file_search` tool to no capability. The 2026-09-30 update took `file_upload` for `gpt-6.1-sol` from `file_search`. From this update, a model page that lists the `file_uploads` feature or the `file_search` tool gives `file_upload`. The 22 records that list only `file_search`, including the new `gpt-6-cyber`, keep `file_upload`.
- [Gemini] The 2026-10-13 update kept `gemini-3.7-flash` and `gemini-3.5-flash` enabled after Google started to send their requests to other models. The update rules treat a name that redirects to another model as retired. Both records are now disabled.

### Follow-up work

- [All] The browser extension did not connect in this run. The run read every source over `curl`. Browser coverage is zero for all providers.
- [Anthropic/VertexAnthropic] Claude Fable 5.2 and Claude Mythos 5.2 retire "not sooner than November 9, 2027". This date is not firm, so the records hold no retirement date. Claude Opus 4.5 retires "not sooner than November 24, 2026" on both platforms.
- [Anthropic/VertexAnthropic] Claude Sonnet 4.5 retires on November 30, 2026, on both platforms. Fast mode for Claude Opus 4.8 ends on the same date. The first update after that date disables the Sonnet 4.5 records and removes the Opus 4.8 fast mode prices.
- [Anthropic] The sources for Claude Opus 4.1 on Google Cloud disagree. The Claude documentation still lists the model on Google Cloud (Google managed). The Google Cloud page of the model returns "404 Page Not Found", and the Google deprecations page does not list it. The records do not mention Google Cloud.
- [Anthropic] The six disabled records with `fallback_policies` targets that are not in `vertexanthropic.json` stay open from the 2026-10-27 update.
- [OpenAI] The promotional price of GPT-5.6 Sol now ends on November 30, 2026. The earlier text said "at least through November 21". The model page calls $4 input and $20 output a 20 percent and a 33 percent reduction. It does not state the price after the promotion. The record keeps $4 and $20.
- [OpenAI] The pricing page removed the rows of the models that OpenAI shut down on October 23. Their model pages keep the standard prices. The disabled records keep their last verified Batch, Flex, and fast mode prices.
- [OpenAI] GPT-6-Cyber has a 12-hour cache write price of $50 per million tokens. The 12-hour cache write prices still have no field.
- [OpenAI] The image generation guide gives pixel limits for GPT Image 2.5 only. The image tool of the Responses API does not list the GPT Image 2.6 models. The two records hold no pixel limits.
- [OpenAI] The image generation guide gives the xhigh and max quality settings to GPT Image 2.6 and GPT Image 2.5. The Image API reference names only the GPT Image 2.5 models for these settings. The 2.6 records follow the guide.
- [OpenAI] From the 2026-10-27 capture, the `gpt-4o`, `gpt-4o-mini`, `gpt-4.1`, and `gpt-4.1-mini` model pages show "Status: Deprecated". The deprecations page gives January 14, 2027 only for their dated snapshots, which the records list as aliases. The 2026-10-14 update kept these records unchanged. The pages give no date for the alias names, so the records still hold no deprecation fields.
- [OpenAI] The open items of the 2026-10-27 update stay open. They cover `gpt-daybreak-blue-latest`, the GPT-4o snapshots, the two search preview records, and the two audio preview records.
- [Gemini] The pricing page now shows only the Standard tab for Gemini 3 Pro Image and Gemini 3.1 Flash Image. Both model pages list Batch as supported. The records keep the 14 Batch cells of the October 27 Batch tab. Nine cells are 50 percent of the current Standard prices. The other five are rounded from 50 percent. The Batch input image price of Gemini 3 Pro Image is $0.0006, and half of Standard is $0.00055. The Batch image prices of Gemini 3.1 Flash Image are $0.022, $0.034, $0.05, and $0.076. Half of Standard is $0.0225, $0.0335, $0.0505, and $0.0755.
- [Gemini] The conflict about the Flex and Priority prices of Gemini 2.5 Flash Image stays open. The pricing page gives the prices, but the model page says that both services are not supported.
- [Gemini] Gemini 3.7 Flash and Gemini 3.5 Flash still have no pricing section. The disabled records keep their last verified prices. The thinking row of Nano Banana 2.1 still names no levels.
- [Gemini] Grounding with Google Search now has a default cap of 1,500 requests per day for each project. The catalog has no field for this cap.
- [Gemini/Vertex] The earlier future prices stand. From December 1, 2026, Gemini 4 Argon costs $4 for input, $0.20 for cached input, and $20 for output per million tokens. From January 1, 2027, Gemini 3.8 Flash costs $1.50 for input, $0.15 for cached input, and $7.50 for output per million tokens. Gemini 3.6 Flash on the Gemini API and Gemini 3.7 Flash on Google Cloud take the same prices. Gemini 3.6 Flash on Google Cloud retires on November 19, 2026, before this date.
- [Gemini/Vertex] On January 1, 2027, Gemini Robotics ER 2 prices double. Input becomes $2, cached input $0.20, and output $10 per million tokens. Storage becomes $1 per million tokens per hour.
- [Vertex] The $14 grounding price covers "Gemini 3 and Gemini 4 models". Google does not say whether this scope includes Gemini Robotics ER 2. The grounding page for your data also lists this model, and the same pricing section gives $2.50 per 1,000 prompts. The three grounding cells of this record stay null.
- [Vertex] The Gemini 3.8 Flash Cyber page lists only Google Search for grounding. The grounding pages for Google Maps and for your data list the model as supported. The record follows the grounding pages.
- [Vertex] Gemini Robotics ER 2 answers on the GenerateContent API only. Its page marks the Chat Completions API and the Interactions API as not supported.
- [Vertex] The Muse models answer only on the stateless Responses API, at `/v1/projects/PROJECT_ID/locations/global/publishers/meta/v1/responses`. The `store: true` setting is not supported. The request sends the bare model ID, for example `muse-wonder-1.0`. The documented Model ID and `upstream_model` are `meta/muse-wonder-1.0`.
- [Vertex] The fast mode page gives a multiplier of two for every token type, not a price table. The Claude Fable 5.2 record stores the products. Web search costs the same in fast mode.
- [Vertex] The Gemini pages add input size limits: 500 MiB for GenerateContent and 256 MiB for the Interactions API. The catalog has no field for these limits.
- [Vertex] The Claude Opus 5.5 regional price table lost its 5-minute cache write row. The Claude Opus 4.7 table shows the Batch output row twice. The global records do not change.
- [Vertex] Gemini 4 Argon long decodes are now generally available on the Interactions API. The record uses the v1 endpoint, so its maximum output stays at 65,536 tokens.
- [Vertex] The pricing tables still list the 16 retired MaaS models and the two Grok 4.1 Fast models. Their model pages now redirect. The records stay disabled until the pricing tables drop them.
- [Vertex] Google gives DeepSeek-V4.1-Flash an availability "until at least November 28, 2026". This date is not firm, so the record holds no retirement date.
- [DeepInfra] Twelve promotions stay active with no published end date. Kimi K3.1 Pro (5 percent) is new. The others are Ling-3.1-flash, Qwen3.8-27B, Step-3.7-Flash, MiMo-V2.5, MiMo-V2.5-Pro, MiMo-V2.6-Pro, GLM-5.2, GLM-5.3, DeepSeek-V4-Flash-Vision-Exp, DeepSeek-V4.1-Flash, and DeepSeek-V4.1-Flash-1017.
- [DeepInfra] DeepInfra changed the retirement timestamps and replacements of 11 records that retired earlier. Each new date is the date on which the old replacement retired. These models stopped serving before the new dates. The records keep the original dates and stay disabled. Their `deprecated_reason` still names the old replacement.

| Records | New index date | New replacement |
| --- | --- | --- |
| `Austism/chronos-hermes-13b-v2`, `Gryphe/MythoMax-L2-13b-turbo`, `KoboldAI/LLaMA2-13B-Tiefighter` | October 29, 2026 | `Sao10K/L3-8B-Lunaris-v1-Turbo` |
| `meta-llama/Meta-Llama-3.1-405B-Instruct`, `nvidia/Nemotron-4-340B-Instruct` | November 2, 2026 | `deepseek-ai/DeepSeek-V4.1-Flash-1017` |
| `Phind/Phind-CodeLlama-34B-v2`, `bigcode/starcoder2-15b-instruct-v0.1`, `mattshumer/Reflection-Llama-3.1-70B`, `meta-llama/Llama-2-70b-chat-hf`, `meta-llama/Meta-Llama-3-70B-Instruct`, `meta-llama/Meta-Llama-3.1-70B-Instruct` | November 3, 2026 | `meta-llama/Llama-3.3-70B-Instruct-Turbo` |

- [DeepInfra] The four rerank records fall outside the accepted modes. This update does not change them.
- [Groq] The `groq.com/pricing` page still returns HTTP 308 and redirects to the home page, which has no prices. The browser search and code execution guides link to this page for their prices. The tool charges of the GPT OSS models stay unverified, and the records hold no tool prices.
- [All] Earlier unresolved items stay open.

### Schema and catalog changes

- [All] The catalogs grew from 523 to 534 records. This update adds 12 records and removes one.
- [Anthropic] `claude-fable-5-2` and `claude-mythos-5-2` copy the shape of `claude-fable-5-1` and add six `fast_mode_*` cells. `limits` holds `max_output_tokens: 128000`, `max_file_size_mb: 500`, `max_images_per_prompt: 600`, and `extra.min_cacheable_prompt_tokens: 512`. `knowledge_cutoff` is 2026-06-01. `claude-mythos-5-2` sets `isEnabled: false`.
- [Anthropic] The 27 earlier records change `limits.max_file_size_mb` from 32 to 500, the per-file limit of the Files API. Four retired records change `deprecated_reason`. `claude-mythos-5` and `claude-mythos-5-1` change `description`.
- [OpenAI] `gpt-6-cyber` sets `isEnabled: false`, `mode: responses`, `cachingTokensPricePerMillion: 25` for the 30-minute write, and `web_search_per_thousand_calls: 10`. `limits` holds `max_input_tokens: 922000` and `max_output_tokens: 128000`. `limits.high_context` is 272000. It has four `_high_context` cells: input 40, cached input 4, output 150, and a null cache write. It has no `batch_*`, `flex_*`, or `fast_mode_*` cells.
- [OpenAI] The two `gpt-image-2.6-*` records set `mode: image_generation`, three `image_tokens` cells, and `metadata.options` for `quality` and `complexity`. They have no per-image `image_generation` table, because OpenAI bills these models by token.
- [OpenAI] `gpt-5-nano` removes `image_generation` from `capabilities`, and `gpt-4.1-mini` adds it. Three `deprecated_reason` values and three `description` values change.
- [Gemini] `gemini-embedding-001` sets `mode: embedding`, `contextWindow: 2048`, `batch_input_tokens_price_per_million: 0.075`, and `deprecated: true`. It holds no `retirement_date`. `gemini-3.1-flash-lite` and `gemini-2.5-flash-image` remove `retirement_date` and change `deprecated_reason` (see Corrections to earlier updates).
- [Gemini] `gemini-3.5-flash-lite` sets `batch_cached_tokens_price_per_million: 0.015`. `gemini-3-pro-image` removes 10 cells: six `flex_*` cells, two `priority_*` cells, and two `image_tokens.priority_*` cells.
- [Gemini] `gemini-2.5-pro` and `gemini-2.5-flash` set `deprecated: true`, `deprecated_date: 2026-11-02`, `retirement_date: 2026-12-01`, and `deprecated_reason`.
- [Gemini] `gemini-3.7-flash` and `gemini-3.5-flash` set `isEnabled: false`. Their lifecycle fields do not change.
- [xAI] This update removes `xai/grok-imagine-image-quality`. `xai/grok-imagine-image-2.0` adds `us-saltlake-2` to `metadata.regions`. Ten records change `limits.rpm`, and four records change `description`.
- [Groq] `totalCount` changes from 5 to 4. It was stale from the 2026-09-22 update, which removed `groq/qwen/qwen3.6-27b`. No schema, script, or test reads this field.
- [DeepInfra] The five retired records set `isEnabled: false`. `Meta-Llama-3.1-70B-Instruct-Turbo` and `Step-5-Preview` also set `deprecated: true`, `retirement_date`, and `deprecated_reason`. The other three change `deprecated_reason` from "Scheduled for retirement" to "Retired". `Ling-3.1-flash` sets the same three fields and stays enabled. Nine records that were already disabled make the same `deprecated_reason` change.
- [DeepInfra] Six DeepSeek records set `limits.max_output_tokens`. `DeepSeek-V4-Pro` and `DeepSeek-V4-Pro-0813` add `reasoning` to `capabilities`. Three records change their token prices and `batch_*` cells. `Nemotron-3-Super-120B-A12B` also changes its `priority_*` and `flex_*` input cells.
- [Vertex] `vertex/gemini-robotics-er-2-preview` sets `cachingTokensPricePerMillion: 1` (the Standard input price), `caching_storage_per_million_per_hour: 0.5`, and three null grounding cells. It sets `regions: [global]` and `launch_stage: Preview`.
- [Vertex] The three Muse records set `mode: responses`, `upstream_model: meta/<id>`, `regions: [global]`, and `launch_stage: Preview`. `vertex/meta/muse-ember-1.0` sets `limits.high_context: 200000` and three `_high_context` cells. The Muse records do not list `prompt_caching`, and the seven Grok records remove it.
- [Vertex] `vertex/gemini-3.8-flash-cyber` adds `code_execution`, `tool_choice`, and `web_search` to `capabilities`. It adds `grounding_google_search_per_thousand: 14`, `grounding_google_maps_per_thousand: 14`, `grounding_your_data_per_thousand: 2.5`, and `caching_storage_per_million_per_hour: 1`.
- [Vertex] `vertex/gemini-3.8-flash` and `vertex/gemini-3.7-flash` add `caching_storage_per_million_per_hour: 1`. `vertex/xai/grok-4.7` changes `launch_stage` from Preview to GA.
- [Vertex] `vertex/gemini-3-flash-preview` removes `limits.max_file_size_mb: 50`. The field holds the file upload limit, and the record has no `file_upload` capability. The model page also dropped the 50 MB PDF row. The page now gives 256 MB inline, 2 GiB minus 500 KiB from Cloud Storage, and 15 MiB from a public URL. No other Gemini record on Google Cloud holds this field.
- [Vertex] `vertex/multimodalembedding@001` removes `limits.max_file_size_mb: 20` (see Corrections to earlier updates). No `vertex.json` record holds this field now.
- [VertexAnthropic] `claude-fable-5-2` copies the shape of `claude-fable-5-1` and adds six `fast_mode_*` cells. Nine records change `web_search_per_thousand_calls` from null to 10. All 15 records add `structured_outputs` to `capabilities`.
- [VertexAnthropic] `claude-sonnet-4-5` sets `launch_stage: Deprecated`, `deprecated: true`, `deprecated_date: 2026-09-29`, `retirement_date: 2026-11-30`, and `deprecated_reason`.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [OpenAI] GPT-6 Rosalind (`gpt-6-rosalind`) is a life sciences model. It costs $15 for input and $75 for output per million tokens. Access needs approval through the trusted-access program. It has no model page, and the model page address returns HTTP 404.
- [OpenAI] GPT-6 Astra Law (`gpt-6-astra-law`) is a legal configuration at $10 for input and $50 for output per million tokens. It has no model page, and its guide returns HTTP 404.
- [OpenAI] `gpt-rosalind-research` and `gpt-rosalind-discovery` stay out, as in earlier updates. `gpt-5.5-cyber-preview` shuts down on February 1, 2027, and it was never in the catalog. SIP calls for `gpt-live` fall outside the accepted modes.
- [Gemini] Gemini 3.5 Transcribe (`gemini-3.5-transcribe`) is a transcription model. Gemini Omni 1.2 Flash (`gemini-omni-1.2-flash`) became generally available on November 5 and returns video. Both fall outside the accepted modes.
- [Gemini] Three agents answer only on the Interactions API: `deep-research-preview-04-2026`, `deep-research-max-preview-04-2026`, and `antigravity-preview-09-2026`. They stay out.
- [Groq] Muse Spark Open and MiniMax M2.7 are Enterprise models with contact-sales pricing. They stay out, as in earlier updates.
- [Vertex] Four OpenAI partner models are in Private Preview on Google Cloud: `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6.1-terra`, and `gpt-6-luna`. Neither pricing page gives a price for them.
- [Vertex] Gemini Omni 1.2 Flash returns video. Mistral OCR accepts documents without text input. Live, text-to-speech, Imagen, Veo, Lyria, AlphaFold 3, and AlphaGenome fall outside the accepted modes.
- [DeepInfra] Seven new index entries stay out. DeepInfra added `nace-ai/drex-max-finance` on November 10, after the first fetch of this run.

| Model | Reason |
| --- | --- |
| `Lightricks/LTX-2.3-Fast`, `Lightricks/LTX-2.3-Pro`, `Lightricks/LTX-2.5-Fast`, `Lightricks/LTX-2.5-Pro` | Text-to-video models with a price per second of video. |
| `nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B`, `nvidia/Nemo3-ASR-Streaming` | Speech recognition models with a price per second of input audio. |
| `nace-ai/drex-max-finance` | Decision model. The output is a decision, not text. |

### Prices that did not change

- [Anthropic] All 27 compared records match every price. The two retired Claude Haiku 3.5 records have no pricing row.
- [OpenAI] 1,492 fields match in the first fetch. A second fetch found the new GPT-6-Cyber long-context prices. The pricing page adds GPT-6-Cyber, GPT-6 Rosalind, GPT-6 Astra Law, and the two GPT Image 2.6 models.
- [Gemini] 329 price cells match in 33 pricing sections.
- [xAI] Every price matches. The pricing page removes the Grok Imagine Image Quality row only.
- [Groq] All 92 checked fields match. One of them is the `max_file_size_mb` value of Qwen 3.8 27B, which this update removes (see Corrections to earlier updates). Every Groq console source is the same, byte for byte, as on October 27.
- [DeepInfra] 4,885 fields match. 285 records do not change.
- [Vertex/VertexAnthropic] 70 of 75 records match every price cell. The three text embedding models use a price per 1,000 characters. `multimodalembedding@001` is disabled and has no price. The Claude Opus 4.5 one-hour cache write matches the regional tables.
- [Vertex] The promotional price of Gemini 4 Argon ($2 input and $10 output) applies through November 30, 2026.

### Prices that differ from the direct-API catalogs

- [Vertex] On Google Cloud, a Gemini Robotics ER 2 cache write costs $1, the Standard input price. On the Gemini API, it costs $0.10. Google Cloud has no Batch price for this model. Google Cloud grounding is null, and Gemini API grounding is $14 per 1,000 queries.
- [Vertex] Cache storage for Gemini 3.8 Flash and Gemini 3.7 Flash costs $1 per million tokens per hour on Google Cloud. On the Gemini API, it costs $0.50.
- [VertexAnthropic] Claude Fable 5.2 has the same token prices on both platforms. Regional endpoints on Google Cloud cost 1.1 times the global price. The record holds the global price only.

### Capabilities that differ from the direct-API catalogs

- [VertexAnthropic] Claude Fable 5.2 on Google Cloud does not list reasoning, code execution, or file upload. The record omits them, as for the other Claude models on Google Cloud.
- [Vertex] Grok on Google Cloud does not list prompt caching. The direct xAI records list it. The Google Cloud records keep the published cache-hit prices.
- [Vertex] Gemini Robotics ER 2 on Google Cloud does not list file upload.

### Sources and coverage

- [All] This run compared all 534 records with current sources, field by field. It also compared the fetched sources with the October 27 captures.
- [Anthropic] 717 fields match in 27 records. The effort page lists Claude Opus 4.5 as a supported model, and it does not name Claude Opus 4.5 for `xhigh` or `max`. The record keeps low, medium, and high.
- [OpenAI] 1,492 fields match, and 37 fields differ. 24 differences belong to `gpt-daybreak-blue-latest` and 10 to two GPT-4o snapshots, as in earlier updates (see Follow-up work). The other three are script artifacts: the script matched `gpt-4o-2024-05-13` to the `gpt-4o` row. 33 fields are unpublished, and 8 known differences stay open.
- [OpenAI] 117 cells were not checked. 80 are null in the catalog. 37 belong to disabled records whose pricing rows OpenAI removed. 14 descriptions differ from the page taglines in wording only.
- [Gemini] 329 price cells match. Three disabled records have no pricing section: Gemini 3.7 Flash, Gemini 3.5 Flash, and Gemini 2.5 Computer Use Preview. The parser checked none of their cells. In the other records, the parser did not check 22 entries. 9 entries hold the 14 Batch cells of the two image models, and 9 cells are null. The parser does not read the other four: three long-context cache-write cells and one image output cell.
- [Gemini] Of the three differences, one is a parser artifact. The other two are the Flex and Priority conflict of Gemini 2.5 Flash Image.
- [xAI] After the `limits.rpm` correction, 350 fields match in 10 records, and no field differs. The first comparison used the old rule of 60, so it did not find the error.
- [Groq] 92 fields match in 4 records, and no field differs. The `max_file_size_mb` match of Qwen 3.8 27B used a request size limit (see Corrections to earlier updates).
- [DeepInfra] 4,885 fields match in 310 records. The script does not map the billing units of 41 price entries. These are 33 image units, 4 time units, and 4 input-token prices of Google image models. These records keep their last verified prices. 12 notes cover promotions. 5 fields do not apply: the four rerank records and one output limit of -1.
- [DeepInfra] The image-token prices of the two Nemotron-3.5-Embed models come from `cents_per_image_token` in the API. The model pages show the same values.
- [Vertex/VertexAnthropic] The run compared limits, capabilities, modalities, lifecycle, and regions for all 75 records with the model pages. The fast mode cells match two times the base prices. The storage cells match the storage table.
- [Vertex] The Vertex pricing address now gives `cloud.google.com/model-garden/pricing` as its canonical address. The partner and open model tables moved to a separate [Partner Models Pricing](https://cloud.google.com/model-garden/partner-models/pricing) page. Both pages returned full tables over `curl`.
- [All] The fetch logs record 588 sources. 587 returned HTTP 200, and one returned HTTP 404: the xAI Grok Imagine Image Quality page. 28 requests failed on the first attempt, and a second attempt returned HTTP 200 for all 28.
- [All] A second fetch of the seven change feeds and the DeepInfra index found no new entries. The only new index entry is `nace-ai/drex-max-finance`, which stays out.
- [All] The run saved 75 more sources outside the fetch logs, for example the new Vertex pages and the moved pricing page.
- [All] Six saved pages are "not found" pages, and a check with `curl` returned HTTP 404 for each. Four are OpenAI pages: the `gpt-6-rosalind`, `gpt-6-astra-law`, and `gpt-rosalind-research` model pages, and the legal guide. Two are the xAI `grok-imagine-image-pro` and `grok-imagine-image-quality` pages.
- [All] Two pages carry "Page not found" text only inside their script data: the xAI pricing page and the Groq home page. The xAI pricing page has its full price data. The Groq home page is the redirect target of `groq.com/pricing`.
- [Groq] A second fetch on November 10 returned HTTP 200 for all 20 Groq sources. The 19 console pages match the first fetch byte for byte. The Groq home page has the same build ID, and only the position of one script block differs.
- [All] Some feed items change no catalog field. These are the Anthropic watermark note and the xAI custom moderation controls. Others are the Gemini CLI beta, the Gemini Office file input, and the Gemini Computer Use launch.
- [All] Evidence stays under ignored `audits/2026-11-10/`. It holds the fetched sources, the comparison output, and the apply scripts.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/overview), [models overview](https://platform.claude.com/docs/en/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [effort](https://platform.claude.com/docs/en/build-with-claude/effort), [API overview](https://platform.claude.com/docs/en/api/overview), [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), and 18 model pages, which include the [Claude Fable 5.2 page](https://platform.claude.com/docs/en/models/fable-5-2/overview).
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [all models](https://developers.openai.com/api/docs/models/all), [comparison](https://developers.openai.com/api/docs/models/compare), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), [tools](https://developers.openai.com/api/docs/guides/tools), [fast mode](https://developers.openai.com/api/docs/guides/fast-mode), [Ultrafast mode](https://developers.openai.com/api/docs/guides/ultrafast-mode), [Daybreak](https://developers.openai.com/api/docs/guides/daybreak), the [image generation guide](https://developers.openai.com/api/docs/guides/image-generation), and 80 model pages, which include the [GPT-6-Cyber page](https://developers.openai.com/api/docs/models/gpt-6-cyber).
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [Interactions](https://ai.google.dev/gemini-api/docs/interactions), [tokens](https://ai.google.dev/gemini-api/docs/tokens), [Batch API](https://ai.google.dev/gemini-api/docs/batch-api), [image generation](https://ai.google.dev/gemini-api/docs/image-generation), [computer use](https://ai.google.dev/gemini-api/docs/computer-use), [embeddings](https://ai.google.dev/gemini-api/docs/embeddings), and 22 model pages, which include the [Gemini Embedding 001 page](https://ai.google.dev/gemini-api/docs/models/gemini-embedding-001). On November 10, every `ai.google.dev/gemini-api/docs` page redirects with HTTP 301 to the same path under `aistudio.google.com/docs`. The Interactions page redirects to `aistudio.google.com/docs/interactions-overview`.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), the [retirement guide](https://docs.x.ai/developers/migration/imagine-image-quality-nov-2), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), [rate limits](https://docs.x.ai/developers/rate-limits), [files](https://docs.x.ai/developers/files/managing-files), [Batch API](https://docs.x.ai/developers/advanced-api-usage/batch-api), [regions](https://docs.x.ai/developers/advanced-api-usage/regions), and the model pages.
- [Groq] Sources: the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), [changelog](https://console.groq.com/docs/changelog), [rate limits](https://console.groq.com/docs/rate-limits), the model pages, and the feature pages.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list), 316 detail endpoints, the [Batch guide](https://docs.deepinfra.com/batch/introduction), and 11 model pages of new and changed models, which include the [Kimi K3.1 Pro page](https://deepinfra.com/moonshotai/Kimi-K3.1-Pro).
- [Vertex] Sources: the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), the [pricing tables](https://docs.cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), the [partner model pricing](https://cloud.google.com/model-garden/partner-models/pricing), the [context cache overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/context-cache/context-cache-overview), the [text embeddings page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/embeddings/get-text-embeddings). Other sources: the [open model deprecations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/open-models), the [partner model deprecations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/partner-models), the [Gemini Robotics ER 2 page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/robotics-er-2), the [Muse Wonder 1.0 page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/meta/muse-wonder-1-0), the [Claude structured outputs page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/structured-outputs), and 71 model and guide pages.
- [VertexAnthropic] Sources: the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), the [Claude Fable 5.2 page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/fable-5-2), the [web search page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/web-search), the [fast mode page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/fast-mode), 15 Claude model pages, and the Claude pricing tables.

</details>

# 2026-10-27 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 523 records. The run read the provider change feeds from October 14 to October 27, 2026.

## New Models:

- [OpenAI] GPT-6.1 Terra (`gpt-6.1-terra`) is a fast and efficient model for visual reasoning, computer use, and writing. OpenAI released it on October 26, 2026. The context window holds 1,050,000 tokens. One request accepts up to 922,000 input tokens and returns up to 128,000 output tokens. The model accepts text and images, and it returns text. It supports reasoning (none, low, medium, high, xhigh, and max), tool calls, structured outputs, web search, file search, code execution, image generation, computer use, and prompt caching. The knowledge cutoff is June 1, 2026. A prompt of more than 272,000 input tokens uses the long-context prices. Prices are USD per million tokens.

| `gpt-6.1-terra` service | Input | Cached input | 30-minute cache write | Output |
| --- | --- | --- | --- | --- |
| Standard | $1 | $0.05 | $1.25 | $5 |
| Standard, long context | $2 | $0.10 | $2.50 | $7.50 |
| Batch and Flex | $0.50 | $0.025 | $0.625 | $2.50 |
| Batch and Flex, long context | $1 | $0.05 | $1.25 | $3.75 |
| Fast mode | $2 | $0.10 | $2.50 | $10 |
| Fast mode, long context | $4 | $0.20 | $5 | $15 |

- [Vertex] DeepSeek-V4.1-Flash (`vertex/deepseek-ai/deepseek-v4.1-flash-maas`) is a managed DeepSeek model in Preview on Google Cloud. Google released it on October 14, 2026. The model accepts text and images, and it returns text. It supports thinking, tool calls, and structured outputs. The context window and the maximum output both hold 1,048,576 tokens. Input costs $0.30, cached input $0.03, and output $1.20 per million tokens. The model runs on the global endpoint only. Batch inference is not supported.

- [DeepInfra] DeepInfra added seven models. Prices are USD per million tokens. Two models have a promotion with no published end date, so the catalog records the promotional price.

| Model | Input | Cached input | Output | Context window | Notes |
| --- | --- | --- | --- | --- | --- |
| `deepseek-ai/DeepSeek-V4.1-Flash-1017` | $0.098 | $0.00294 | $0.294 | 1,048,576 | A 51 percent promotion. The list price is $0.20, $0.006, and $0.60. Priority and Flex tiers. Maximum output 131,072. |
| `inclusionAI/Ling-3.1-flash` | $0.075 | $0.015 | $0.225 | 262,144 | A 75 percent promotion. The list price is $0.30, $0.06, and $0.90. |
| `nvidia/NVIDIA-Nemotron-3.5-Super-VL` | $0.15 | $0.02 | $0.50 | 262,144 | Text, image, and video input. |
| `stepfun-ai/Step-5-Preview` | $1.00 | $0.10 | $2.70 | 1,048,576 | Text, image, and video input. Maximum output 65,536. |
| `google/embeddinggemma-2` | $0.02 | — | — | 8,192 | Embedding model. Text, image, audio, and video input. |
| `nvidia/Nemotron-3.5-Embed-1B-BF16` | $0.015 | — | — | 32,768 | Embedding model. Image tokens cost $0.035. |
| `nvidia/Nemotron-3.5-Embed-8B-BF16` | $0.035 | — | — | 32,768 | Embedding model. Image tokens cost $0.07. |

## Price Changes:

- [DeepInfra] Four models changed price. Batch prices stay at 0.8 times the real-time prices. Prices are USD per million tokens, in the order input, cached input, and output.

| Model | Old price | New price | Reason |
| --- | --- | --- | --- |
| `zai-org/GLM-5.3-Flash` | $0.075, $0.015, $0.25 | $0.15, $0.03, $0.50 | The 50 percent promotion ended. |
| `XiaomiMiMo/MiMo-V2.6-Flash` | $0.14, $0.0028, $0.28 | $0.091, $0.00182, $0.182 | A new 35 percent promotion. |
| `XiaomiMiMo/MiMo-V2.6-Pro` | $0.43, $0.0036, $0.87 | $0.387, $0.00324, $0.783 | A new 10 percent promotion. |
| `tencent/Hy4-preview` | $0.834, $0.042, $2.501 | $0.7923, $0.0399, $2.37595 | A new 5 percent promotion. |

- [xAI] The pricing page now gives a 20 percent Batch discount for Grok 4.7, Grok 4.6, and Grok 4.5. The three records add Batch prices. Prices are USD per million tokens. The value in parentheses applies to prompts of 200,000 tokens or more.

| Model | Batch input | Batch cached input | Batch output |
| --- | --- | --- | --- |
| `grok-4.7`, `grok-4.6` | $1.60 ($3.20) | $0.40 ($0.80) | $4.80 ($9.60) |
| `grok-4.5` | $1.60 ($3.20) | $0.24 ($0.48) | $4.80 ($9.60) |

## Deprecated Models:

- [DeepInfra] DeepInfra scheduled four models for retirement. The three text models stay enabled until their dates. `Bria/fibo` was already disabled, because DeepInfra image generation stays off.

| Model | Retirement date | Replacement |
| --- | --- | --- |
| `Gryphe/MythoMax-L2-13b` | October 29, 2026 | `Sao10K/L3-8B-Lunaris-v1-Turbo` |
| `NousResearch/Hermes-3-Llama-3.1-405B` | November 2, 2026 | `deepseek-ai/DeepSeek-V4.1-Flash-1017` |
| `NousResearch/Hermes-3-Llama-3.1-70B` | November 2, 2026 | `deepseek-ai/DeepSeek-V4.1-Flash-1017` |
| `Bria/fibo` | October 27, 2026 | `Bria/fibo-2.0` |

## Retired Models:

- [OpenAI] OpenAI shut down 10 models on October 23, 2026. OpenAI announced this shutdown on April 22, 2026. The records are now disabled.

| Model | Replacement |
| --- | --- |
| `gpt-3.5-turbo` | `gpt-5.6-terra` |
| `gpt-4` | `gpt-5.6-sol` |
| `gpt-4-turbo` | `gpt-5.6-sol` |
| `gpt-4.1-nano` | `gpt-5.6-luna` |
| `gpt-4o-2024-05-13` | `gpt-5.6-sol` |
| `gpt-image-1` | `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` |
| `o1` | `gpt-5.6-sol` |
| `o1-pro` | `gpt-5.6-sol` with `reasoning.mode: pro` |
| `o3-mini` | `gpt-5.6-sol` |
| `o4-mini` | `gpt-5.6-terra` |

- [Vertex] Google retired Gemini 2.5 Pro, Gemini 2.5 Flash, and Gemini 2.5 Flash-Lite on Google Cloud on October 20, 2026. The records are now disabled. The Gemini API gives no shutdown date for these models, so the Gemini API records stay enabled.
- [Vertex] Google retired 16 open models from Model as a Service on October 21, 2026. Google offers self-deployment on Model Garden as the alternative. The records are now disabled.

| Publisher | Retired models |
| --- | --- |
| DeepSeek | DeepSeek-V3.1, DeepSeek-V3.2, DeepSeek-R1 (0528), DeepSeek-OCR |
| Qwen | Qwen3-235B-A22B-Instruct-2507, Qwen3-Coder-480B-A35B-Instruct, Qwen3-Next-80B Instruct, Qwen3-Next-80B Thinking |
| Z.ai | GLM-4.7, GLM-5 |
| Moonshot AI | Kimi K2 Thinking |
| MiniMax | MiniMax-M2 |
| OpenAI | gpt-oss-20b |
| Meta | Llama 3.3 70B Instruct |
| intfloat | Multilingual E5 Large Instruct, Multilingual E5 Small |

- [DeepInfra] DeepInfra retired four models. The records are now disabled.

| Model | Retirement date | Replacement |
| --- | --- | --- |
| `ibm-granite/granite-4.2-30b` | October 18, 2026 | `ibm-granite/granite-4.2-8b` |
| `ibm-granite/granite-4.2-3b` | October 18, 2026 | `ibm-granite/granite-4.2-8b` |
| `openai/gpt-oss-120b-Turbo` | October 20, 2026 | `openai/gpt-oss-120b` |
| `thinkingmachines/Inkling` | October 22, 2026 | `thinkingmachines/Inkling-Small` |

- [DeepInfra] DeepInfra removed Janus-Pro 7B and Janus-Pro 1B from its index. Both models retired on October 8, and both records were already disabled. This update removes `deepseek-ai/Janus-Pro-7B` and `deepseek-ai/Janus-Pro-1B`.
- [VertexAnthropic] Google removed Claude Opus 4.1 from the Google Cloud documentation. The model page returns HTTP 404. The Claude index and the navigation no longer name the model. The web search page names it only in a note about organization policy. The pricing page lost its Opus 4.1 prices on September 29. This update removes the `claude-opus-4-1` record.

## Other Updates:

- [Vertex] Gemini 4 Argon now runs in two more regions, `europe-west2` and `asia-southeast1`. Standard PayGo stays on the global endpoint, `us`, and `eu`.
- [Vertex] Gemini 3.5 Flash-Lite now runs in `asia-south1`.
- [xAI] The files documentation now gives a maximum file size of 512 MB. All eight text records change from 48 MB to 512 MB. The Batch API has a separate limit of 200 MB for one input file.
- [DeepInfra] GLM-5.3-Flash now returns up to 1,048,576 output tokens. DeepSeek-V3.2 now publishes a maximum output of 163,840 tokens.
- [DeepInfra] Hy4 Preview now runs at `fp4` quantization instead of `fp8`.

## Notes:

### Models that are added but not enabled

- [All] This update adds no disabled record.

### Corrections to earlier updates

- [Anthropic] The release dates of Claude Opus 4.5 and Claude Haiku 4.5 were wrong. The release notes give November 24, 2025, for Opus 4.5. They give October 15, 2025, for Haiku 4.5. The two aliases and two snapshots now use these dates.
- [OpenAI] GPT-5.3 Codex (`gpt-5.3-codex`) did not have its fast mode prices. The pricing page also listed them on October 14. Fast mode costs $3.50 input, $0.35 cached input, and $28 output per million tokens.
- [OpenAI] Three records did not have their reasoning efforts. The model pages give none, low, medium, high, and xhigh for GPT-5.4 mini and GPT-5.4 nano. They give medium, high, and xhigh for GPT-5.5 Pro.
- [OpenAI] The model pages of o4-mini Deep Research and o3 Deep Research list file uploads. Both records add file upload and stay disabled.
- [DeepInfra] Kimi K3 did not have its quantization. The detail endpoint also gave `mxfp4` on October 14.
- [xAI] Earlier updates gave a maximum file size of 48 MB. The run has no saved xAI files page from October 14. The run cannot show whether xAI raised the limit or the earlier value was wrong.

### Follow-up work

- [All] The browser extension did not connect in this run. The run read every source over `curl`. Browser coverage is zero for all providers. The Vertex pricing page returned its full tables over `curl`.
- [OpenAI] OpenAI added 12-hour prompt caching on October 20, 2026. A 12-hour cache write costs 2.5 times the input price. The pricing page gives 66 of these prices for 10 models. The catalog has no field for them.
- [OpenAI] The Ultrafast prices of GPT-6 Astra and GPT-6.1 Sol still have no field. The Ultrafast table now also gives 12-hour cache write prices.
- [OpenAI] GPT Image 1.5, GPT Image 1 mini, and ChatGPT Image Latest retire on December 1, 2026. The records stay enabled until that date.
- [OpenAI] The pricing page gives Batch, Flex, and fast mode prices for `gpt-daybreak-blue-latest`. The record does not have them. The record is disabled and deprecated, so this update does not change it.
- [OpenAI] `gpt-4o-2024-08-06` and `gpt-4o-2024-11-20` have no Batch or fast mode prices and only three capabilities. The pricing page and the model page give these values for the `gpt-4o` family only. This item stays open from earlier updates.
- [OpenAI] The enabled `gpt-4o`, `gpt-4o-2024-08-06`, and `gpt-4o-2024-11-20` records still list `gpt-4o-2024-05-13` as an alias. The model page marks this snapshot as shut down. The disabled `gpt-4o-2024-05-13` record lists the other three names.
- [OpenAI] The two search preview records list web search, but the tool lists on their model pages do not. Both records are disabled, and they keep the capability.
- [OpenAI] Two disabled audio preview records differ from their model pages. `gpt-4o-audio-preview` does not list the `2024-10-01` snapshot. `gpt-4o-mini-audio-preview` does not list three tools.
- [Gemini/Vertex] The earlier price notes stand. On December 1, 2026, Gemini 4 Argon prices double. On January 1, 2027, Gemini 3.8 Flash and Gemini 3.6 Flash prices double.
- [Gemini] The pricing page adds a Contributor tier for Gemini 4 Argon and some other models. The tier is an invite-only private preview at half the Standard price. Google uses its data to improve Google products. The catalog has no field for this tier.
- [Gemini] The pricing page gives Flex and Priority prices for Gemini 3 Pro Image and Gemini 2.5 Flash Image. Their model pages say that Flex and Priority are not supported. The records keep the prices. The two pages gave the same conflict on October 14.
- [Gemini] Gemini 3.7 Flash and Gemini 3.5 Flash have no pricing section. Google sends their requests to Gemini 3.8 Flash and Gemini 3.6 Flash. The records keep their last verified prices.
- [Vertex] From November 13, 2026, Google bills Gemini 4 completions of more than 32K tokens. This rule also applies to requests that fail from a timeout. The catalog has no field for this rule.
- [Vertex] The promotional credit for Provisioned Throughput now includes Gemini 4 Argon through November 30, 2026.
- [Vertex] Google gives DeepSeek-V4.1-Flash an availability "until at least November 28, 2026". This date is not firm, so the record holds no retirement date.
- [DeepInfra] Thirteen promotions stay active with no published end date. Five are new: MiMo-V2.6-Flash (35 percent), MiMo-V2.6-Pro (10 percent), Hy4 Preview (5 percent), DeepSeek-V4.1-Flash-1017 (51 percent), and Ling-3.1-flash (75 percent).
- [DeepInfra] The eight earlier promotions are Qwen3.8-27B, Step-3.7-Flash, MiMo-V2.5, MiMo-V2.5-Pro, GLM-5.2, GLM-5.3, DeepSeek-V4-Flash-Vision-Exp, and DeepSeek-V4.1-Flash.
- [DeepInfra] MythoMax retires on October 29, and both Hermes-3 models retire on November 2. The next run after these dates disables the three records.
- [DeepInfra] The Ling-3.1-flash description gives a context of 1M tokens. DeepInfra serves 262,144 tokens, so the record uses 262,144.
- [xAI] The source page for the Grok 4.6 knowledge cutoff now returns 404. The record keeps 2026-02-01. The models page gives a cutoff for Grok 4.7 only.
- [xAI] The Batch prices come from the published 20 percent discount. The Batch toggle on each model page needs JavaScript, and the browser did not connect. Batch for Grok 4.7 and Grok 4.6 runs in `us-east-1` and `us-west-2` only.
- [Anthropic] Two retirement dates stay tentative. Claude Haiku 4.5 retires "not sooner than October 15, 2026", and this date passed. Claude Opus 4.5 retires "not sooner than November 24, 2026".
- [VertexAnthropic] Google moved the tentative retirement date of Claude Haiku 4.5 from October 15 to December 7, 2026. The tentative date of Claude Sonnet 4.5 (September 29, 2026) passed, and Google still lists the model. The tentative date of Claude Sonnet 5 is December 24, 2026. The records hold no retirement date.
- [Vertex/VertexAnthropic] The other tentative retirement dates fall in 2027. The audit file `findings-vertex.md` lists them.
- [DeepInfra] The four rerank records fall outside the accepted modes. This update does not change them.
- [Anthropic] The retirement notes of `claude-opus-4-1` and `claude-opus-4-1-20250805` say that Google Cloud still offers the model. Google removed the model, so the next update corrects these notes.
- [Anthropic] Six disabled records keep their `fallback_policies`, but the targets are not in `vertexanthropic.json`. `claude-opus-4-1` and `claude-opus-4-1-20250805` point to `vertexanthropic/claude-opus-4-1`, which this update removes. `claude-opus-4-0`, `claude-opus-4-20250514`, `claude-sonnet-4-0`, and `claude-sonnet-4-20250514` point to records that earlier updates removed.
- [All] Earlier unresolved items stay open.

### Schema and catalog changes

- [All] The catalogs grew from 517 to 523 records. This update adds nine records and removes three.
- [OpenAI] `gpt-6.1-terra` copies the shape of `gpt-6.1-sol`. It sets `_high_context`, `batch_*`, `flex_*`, and `fast_mode_*` cells, `web_search_per_thousand_calls: 10`, and `regional_processing_uplift_multiplier: 1.1`. `limits` holds `high_context: 272000`, `max_input_tokens: 922000`, and `max_output_tokens: 128000`. `release_date` is 2026-10-26, and `knowledge_cutoff` is 2026-06-01.
- [OpenAI] The 10 retired records set `isEnabled: false` and a `deprecated_reason` that names the replacement. On `o4-mini`, this reason replaces "succeeded by GPT-5 mini". `gpt-image-1` changes its description to "Retired image generation model", the new page tagline.
- [OpenAI] `gpt-image-1.5`, `gpt-image-1-mini`, and `chatgpt-image-latest` add a `deprecated_reason`.
- [OpenAI] `gpt-5.3-codex` adds four `fast_mode_*` cells. Its `fast_mode_caching_tokens_price_per_million` is null. `gpt-5.4-mini`, `gpt-5.4-nano`, and `gpt-5.5-pro` add `reasoning_efforts`. `o4-mini-deep-research` and `o3-deep-research` add `file_upload`.
- [Anthropic] `claude-opus-4-5`, `claude-opus-4-5-20251101`, `claude-haiku-4-5`, and `claude-haiku-4-5-20251001` change `release_date`.
- [xAI] `grok-4.7`, `grok-4.6`, and `grok-4.5` each add six `batch_*` cells, which include the `_high_context` cells. All eight text records set `limits.max_file_size_mb: 512`.
- [Vertex] `vertex/deepseek-ai/deepseek-v4.1-flash-maas` sets `launch_stage: preview`, `preview: true`, `regions: [global]`, and `release_date: 2026-10-14`. It has no `additionalPricePerMillion` cells, because Google publishes no Batch, Priority, or Flex price for it.
- [Vertex] The 19 retired records set `isEnabled: false`. Their deprecation fields already held the retirement dates. `vertex/gemini-4-argon` and `vertex/gemini-3.5-flash-lite` add regions to `metadata.regions`.
- [VertexAnthropic] This update removes `claude-opus-4-1`.
- [DeepInfra] The two Nemotron-3.5-Embed records put the image-token price in `input_image_per_million_tokens`. `embeddinggemma-2` adds `speech_recognition`, because it accepts audio input.
- [DeepInfra] `gpt-oss-120b-Turbo` and `Inkling` set `isEnabled: false`, `deprecated: true`, `retirement_date`, and `deprecated_reason`. The two Granite 4.2 records set `isEnabled: false`. `MythoMax-L2-13b`, both `Hermes-3-Llama-3.1` records, and `Bria/fibo` set `deprecated: true`, `retirement_date`, and `deprecated_reason`.
- [DeepInfra] `GLM-5.3-Flash` sets `max_output_tokens: 1048576`, and `DeepSeek-V3.2` sets `max_output_tokens: 163840`. `Hy4-preview` sets `quantization: fp4`, and `Kimi-K3` sets `quantization: mxfp4`.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [Groq] Muse Spark Open (`meta-models/muse-spark-open`) is an Enterprise model with contact-sales pricing. Groq Enterprise models stay out of the catalog.
- [xAI] Grok Voice 3.0 (`grok-voice-3.0`) is a speech-to-speech model. Audio-output models stay out. Grok Voice 2.0 is deprecated. Neither model is in the catalog.
- [OpenAI] The Decisions API became generally available with `gpt-6-luna` on October 22. The catalog does not cover the `v1/decisions` endpoint. The new GPT-Live voices and Agents API features also fall outside the catalog.
- [Gemini] `deep-research-pro-preview-12-2025` shut down on October 23. It answered only on the Interactions API and was never in the catalog.
- [Anthropic/VertexAnthropic] Claude Models on Google Cloud (Anthropic managed) launched on October 22. It uses the `claude.googleapis.com` endpoint, not `aiplatform.googleapis.com`. It falls outside both catalogs.
- [DeepInfra] Eight new index entries stay out.

| Model | Reason |
| --- | --- |
| `Bria/fibo-2.0` | DeepInfra image generation stays off. The price uses image units, which have no field. |
| `Bria/remove_background_guided` | Image editing with image output. The price uses image units, which have no field. |
| `Cloudflare/clef`, `Cloudflare/clef-flash` | Decision models. The output is a decision, not text. |
| `nace-ai/drex-max`, `nace-ai/drex-v1.5`, `nace-ai/drex-v2.0` | Decision models. The output is a decision, not text. |
| `nvidia/Nemotron-3.5-Rerank-8B-BF16` | Rerank model. Rerank is not an accepted mode. |

### Prices that did not change

- [Anthropic] All 27 records match. The pricing page changes only the name of the Google Cloud platform. Fast mode for Claude Opus 5.5 left research preview on October 15, and its prices did not change.
- [OpenAI] 1,444 fields match. The pricing page adds GPT-6.1 Terra and the 30-minute and 12-hour cache write columns. It removes the rows of retired models. The fast mode guide adds EU data residency for GPT-6.1 Sol, GPT-6.1 Terra, and GPT-6 Luna. The catalog has no field for this.
- [Gemini] All 344 price cells match. The pricing page adds the Contributor tier. It removes the Veo 3.1, Omni Flash Preview, and Robotics ER 1.6 tables, which have no records.
- [xAI] 331 fields match. The pricing page adds the Batch rows only.
- [Groq] All 92 fields match. The model index adds Muse Spark Open only.
- [Vertex] 64 of 70 Vertex and VertexAnthropic records match every price cell. The three text embedding models use the price per 1,000 characters, multiplied by 1,000. The table did not change. The Claude Opus 4.5 one-hour cache write matches the regional tables. `multimodalembedding@001` is disabled and has no price. Claude Opus 4.1 is removed.
- [Vertex] The CodeMender table now gives $0.15 for Gemini 3.8 Flash Cyber cache tokens. This matches the record and closes the October 14 follow-up item.
- [Vertex] The minimum for implicit caching on Gemini 4 Argon fell from 6,144 to 4,096 tokens. The AlphaEvolve table gives Gemini 4 Argon at $4 input and $20 output. A tuned endpoint costs 1.5 times the base price outside the global endpoint only. The catalog has no field for these values.
- [VertexAnthropic] The Claude price tables fill in the regional prices of Claude Haiku 5.5. All values match.
- [DeepInfra] 4,700 fields match. 288 records do not change.

### Prices that differ from the direct-API catalogs

- [All] This update adds no new price difference.

### Capabilities that differ from the direct-API catalogs

- [All] This update adds no new capability difference.

### Sources and coverage

- [All] This run compared all 523 records with current sources, field by field. It compared every fetched source with the October 14 snapshot.
- [OpenAI] 1,444 fields match, and 37 fields differ. The update applies the fast mode prices of GPT-5.3 Codex. The other 34 differences belong to `gpt-daybreak-blue-latest` and the two GPT-4o snapshots (see Follow-up work). 33 fields are unpublished. 86 cells were not checked: 78 are null in the catalog, and 8 are Batch cells of four disabled records that the pricing page does not list. 16 descriptions differ from the page taglines. The update changes one, and the others differ in wording only.
- [xAI] 331 fields match. The update applies all 26 differences. 11 notes record the Batch support on each model page.
- [DeepInfra] 4,700 fields match. 41 image prices use image units and have no field. 11 notes cover promotions. 5 fields do not apply.
- [Vertex/VertexAnthropic] The run compared limits, capabilities, modalities, lifecycle, and regions for 70 records with the model pages.
- [All] The fetch logs record 550 HTTP fetches, and 546 returned HTTP 200. The four HTTP 404 results are the Gemini "What's new in Gemini 4" page, the Vertex Claude Opus 4.1 page, and the two Janus-Pro detail endpoints.
- [All] Five pages return HTTP 200 with a "not found" body. Three are xAI pages: the Grok 4.6 overview, the errors page, and the chat reference. Two are the Anthropic model pages for Opus 4.1 and Sonnet 4.
- [Gemini] The October 26 change to request storage changes no catalog field.
- [All] Evidence stays under ignored `audits/2026-10-27/`. It holds the fetched sources, the comparison output, and the apply scripts.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/api), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [effort](https://platform.claude.com/docs/en/build-with-claude/effort), [API overview](https://platform.claude.com/docs/en/api/overview), [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), and 18 model pages.
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [comparison](https://developers.openai.com/api/docs/models/compare), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), [tools](https://developers.openai.com/api/docs/guides/tools), [fast mode](https://developers.openai.com/api/docs/guides/fast-mode), [Ultrafast mode](https://developers.openai.com/api/docs/guides/ultrafast-mode), the [image generation guide](https://developers.openai.com/api/docs/guides/image-generation), and 105 model pages, which include the [GPT-6.1 Terra page](https://developers.openai.com/api/docs/models/gpt-6.1-terra).
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [Interactions](https://ai.google.dev/gemini-api/docs/interactions), and the model pages.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), [rate limits](https://docs.x.ai/developers/rate-limits), [files](https://docs.x.ai/developers/files/managing-files), [Batch API](https://docs.x.ai/developers/advanced-api-usage/batch-api), and the model pages.
- [Groq] Sources: the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), [changelog](https://console.groq.com/docs/changelog), [rate limits](https://console.groq.com/docs/rate-limits), the model pages, and the feature pages.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list), 304 detail endpoints, and 20 model pages of new and changed models.
- [Vertex] Sources: the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), [pricing tables](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), the [open model deprecations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/open-models), the [partner model deprecations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/partner-models), the [DeepSeek-V4.1-Flash page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/maas/deepseek/deepseek-v41-flash), and 52 model pages.
- [VertexAnthropic] Sources: the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), 15 Claude model pages, and the Claude pricing tables.

</details>

# 2026-10-14 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 517 records.

## New Models:

- [Gemini] Gemini 4 Argon (`gemini-4-argon`) is the new flagship reasoning model for complex coding, math, science, and multi-step agent work. Google released it on October 13, 2026, as a stable model. The context window holds 1,048,576 tokens, and this limit includes input and output. One request returns up to 65,536 output tokens. The model accepts text, images, video, audio, and PDF files, and it returns text. It supports thinking (low, medium, and high), tool calls, structured outputs, code execution, computer use (Preview), URL context, and grounding with Google Search and Google Maps. Caching is implicit only. The model is not available on the Free tier. The prices are promotional until November 30, 2026, and the same price applies to the full context window. Prices are USD per million tokens.

| `gemini-4-argon` service | Input | Cached input | Output |
| --- | --- | --- | --- |
| Standard | $2 | $0.10 | $10 |
| Batch | $1 | $0.05 | $5 |
| Flex | $1 | $0.05 | $5 |
| Priority | $3.60 | $0.18 | $18 |

- [Vertex] Gemini 4 Argon (`vertex/gemini-4-argon`) is generally available on Google Cloud. It has the same standard, Batch, and Priority prices as the Gemini API model. Outside the global endpoint, prices increase by a factor of 1.1. The context window holds 1,048,576 tokens, and one request returns up to 65,536 output tokens. It supports thinking, system instructions, tool calls, structured outputs, implicit caching, code execution, computer use (Preview), URL context, and grounding. It runs on the global endpoint and in the United States and Europe.

## Price Changes:

- [All] No price changed in this update.

## Deprecated Models:

- [OpenAI] OpenAI deprecated two GPT-4o snapshots on October 14, 2026. They shut down on January 14, 2027. The replacement is `gpt-6-luna`. Both models stay enabled until that date.

| Model | Shutdown date | Replacement |
| --- | --- | --- |
| `gpt-4o-2024-08-06` | January 14, 2027 | `gpt-6-luna` |
| `gpt-4o-2024-11-20` | January 14, 2027 | `gpt-6-luna` |

## Retired Models:

- [All] No model retired in this update.

## Other Updates:

- [DeepInfra] Qwen3.5 9B (`Qwen/Qwen3.5-9B`) now supports reasoning.

## Notes:

### Models that are added but not enabled

- [Vertex] `vertex/gemini-4-argon-cyber-permissive` is a version of Gemini 4 Argon for defensive cybersecurity work. Google serves it at general availability behind an allowlist (the Fairwind Program), so the record stays off. This follows the record for Gemini 3.8 Flash Cyber. The promotional price does not apply to this model. Standard input costs $4, cached input $0.20, and output $20 per million tokens. Priority costs $7.20, $0.36, and $36. Batch costs $2, $0.10, and $10. It does not support computer use, and it runs on the global endpoint and in the United States only.

### Corrections to earlier updates

- [All] This update corrects no earlier block.

### Follow-up work

- [All] The browser extension did not connect in this run. The run read every source over `curl`. Browser coverage is zero for all providers. The Vertex pricing page returned its full tables over `curl`.
- [Gemini/Vertex] On December 1, 2026, Gemini 4 Argon prices double. Standard becomes $4 input, $0.20 cached input, and $20 output per million tokens. Batch and Flex become $2, $0.10, and $10. Priority becomes $7.20, $0.36, and $36. On Google Cloud, the current price comes from a 50% credit on net spend.
- [Gemini/Vertex] Gemini 4 Argon can return up to 1,048,576 output tokens with long decodes. Long decodes work only on the `generateContent` API in `v1beta1`. The catalog endpoints are the OpenAI-compatible endpoint and `v1`, so both records use the synchronous limit of 65,536 tokens. The Google Cloud model page gives 1,048,576 as the maximum output.
- [Vertex] The Google Cloud pricing table for Gemini 4 Argon has the title "Batch / Flex". The model page lists only Standard PayGo and Priority PayGo, so the record has no Flex prices.
- [Vertex] The CodeMender price table now gives $1.50 for Gemini 3.8 Flash Cyber cache tokens. The model price tables still give $0.15. The record keeps $0.15, because the CodeMender table applies only to CodeMender.
- [OpenAI] The deprecation notice names the snapshots `gpt-4o-mini-2024-07-18`, `gpt-4.1-2025-04-14`, and `gpt-4.1-mini-2025-04-14`. The catalog has no separate records for these snapshots. The `gpt-4o-mini`, `gpt-4.1`, and `gpt-4.1-mini` records list them as aliases. The notice does not name the alias names `gpt-4o`, `gpt-4o-mini`, `gpt-4.1`, or `gpt-4.1-mini`, so these records do not change. The `gpt-4o-2024-05-13` record also does not change.
- [OpenAI] The deprecation page now says that the models API returns a `shutdown_date` field. A later run can use this field to compare shutdown dates.
- [Gemini] The model index no longer shows a card for Gemini 3.1 Pro Preview. The pricing and deprecation pages and the model page still list it, so the records do not change.
- [All] Earlier unresolved items stay open.

### Schema and catalog changes

- [All] The catalogs grew from 514 to 517 records. This update adds three records and removes none.
- [Gemini] `gemini-4-argon` copies the shape of `gemini-3.8-flash`. It sets `batch_*`, `flex_*`, and `priority_*` cells, `grounding_google_search_per_thousand: 14`, and `grounding_google_maps_per_thousand: 14`. `cachingTokensPricePerMillion` takes the published context caching price, as for the other Gemini API records. It has no `caching_storage_*` cells, because explicit caching is not supported. It has no `high_context` limit and no `knowledge_cutoff`. `release_date` is 2026-10-13.
- [Vertex] `vertex/gemini-4-argon` and `vertex/gemini-4-argon-cyber-permissive` copy the shape of `vertex/gemini-3.8-flash`. They set `batch_*` and `priority_*` cells, `non_global_endpoint_multiplier: 1.1`, `grounding_your_data_per_thousand: 2.5`, and `launch_stage: GA`. `cachingTokensPricePerMillion` takes the standard input price. The Cyber Permissive record sets `isEnabled: false` and removes `computer_use`.
- [OpenAI] `gpt-4o-2024-08-06` and `gpt-4o-2024-11-20` set `deprecated: true`, `deprecated_date: 2026-10-14`, `retirement_date: 2027-01-14`, and a `deprecated_reason`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.5-9B` adds `reasoning`. The index added the `reasoning` tag.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [All] Earlier exclusions stay. This update adds no exclusion.

### Prices that did not change

- [Anthropic] All 27 records match. The pricing page changes only a worked example, which now uses Claude Opus 5.5 at the current prices.
- [OpenAI] The pricing page and all model pages are identical to the October 13 snapshot. The deprecation page adds the GPT-4 notice and moves two older notices.
- [Gemini] The pricing page adds Gemini 4 Argon and changes the "Used to improve our products" rows of other models. The catalog does not carry these rows. The other model pages change only the banner text. Gemini 4 Argon has one price for the full context window of 1,048,576 tokens.
- [xAI] The models, pricing, and rate-limit pages change only the row order. All 11 records match.
- [Groq] All pages are identical to the October 13 snapshot. All 4 records match.
- [Vertex] The pricing page adds the Gemini 4 Argon tables and moves Claude Haiku 5.5 into the shared Claude tables. The values in the other tables are the same as on October 13. The TTS tables change the unit text from "1M tokens" to "1,000,000 count". The Gemini 3.8 Flash page lists agentic video understanding as generally available. Gemini 4 Argon has one price for the full context window.
- [VertexAnthropic] The Claude price tables have new columns, but every value is the same as on October 13. All 15 records match.
- [DeepInfra] The index changes only one tag. The Gemma 4 31B IT detail changes only its import time and version. The other 303 records match.

### Prices that differ from the direct-API catalogs

- [Vertex] Gemini 4 Argon has the same standard, Batch, and Priority prices as the Gemini API model. Google Cloud adds the 1.1 factor outside the global endpoint and has no Flex price.

### Capabilities that differ from the direct-API catalogs

- [Vertex] Gemini 4 Argon on Google Cloud lists system instructions. It does not list file upload. The Gemini API record carries file upload.

### Sources and coverage

- [All] This run compared every fetched source with the October 13 snapshot. The October 13 run compared all 514 records against current sources. Of 241 pages, 197 are identical after markup removal. Of 304 DeepInfra detail endpoints, 302 are identical. The run read each changed page line by line.
- [All] All 545 fetches returned HTTP 200. Browser coverage is zero.
- [All] Evidence stays under ignored `audits/2026-10-14/`. It holds the fetched sources, the comparison output, and the apply script.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/api), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [API overview](https://platform.claude.com/docs/en/api/overview), and [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview).
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), [tools](https://developers.openai.com/api/docs/guides/tools), [fast mode](https://developers.openai.com/api/docs/guides/fast-mode), the image generation guide, and the model pages.
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [Interactions](https://ai.google.dev/gemini-api/docs/interactions), 19 model pages, and the [Gemini 4 Argon page](https://ai.google.dev/gemini-api/docs/models/gemini-4-argon).
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), and [rate limits](https://docs.x.ai/developers/rate-limits).
- [Groq] Sources: the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), [changelog](https://console.groq.com/docs/changelog), [rate limits](https://console.groq.com/docs/rate-limits), the model pages, and the feature pages.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list) and 304 detail endpoints, including [Qwen3.5 9B](https://api.deepinfra.com/models/Qwen/Qwen3.5-9B). All 304 records match an index entry.
- [Vertex] Sources: the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), [pricing tables](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), both deprecation pages, the model and feature pages, the [Gemini 4 Argon page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/4-argon), and the [Gemini 4 Argon guide](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/guides/gemini-4-argon).
- [VertexAnthropic] Sources: the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), 15 Claude model pages, and the Claude pricing tables.

</details>

# 2026-10-13 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 514 records.

## New Models:

- [Anthropic] Claude Haiku 5.5 is the new Haiku model for high-volume, latency-sensitive work, such as classification, extraction, and routing. Anthropic released it on October 7, 2026. The context window holds 1,000,000 tokens, and output reaches 128,000 tokens. The model accepts text, images, and PDF files, and it returns text. It supports adaptive thinking, tool calls, structured outputs, prompt caching, web search, code execution, and computer use. Effort accepts low, medium, high, xhigh, and max, and the default is medium. Knowledge extends through June 2026. Prices depend on prompt length. Prices are USD per million tokens.

| `claude-haiku-5-5` prompt length | Input | Cache read | 5-minute cache write | 1-hour cache write | Output | Batch input | Batch output |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 100,000 tokens or fewer | $0.10 | $0.01 | $0.125 | $0.20 | $0.50 | $0.05 | $0.25 |
| More than 100,000 tokens | $0.50 | $0.05 | $0.625 | $1.00 | $2.50 | $0.25 | $1.25 |

- [VertexAnthropic] Claude Haiku 5.5 on Google Cloud is generally available. It has the same standard, cache, and Batch prices as the direct Anthropic model. On Google Cloud, the higher prices start at 100,000 input tokens, not above that count. The context window holds 1,000,000 tokens, and output reaches 128,000 tokens. It supports computer use, web search, prompt caching, and tool calls. It runs on the global endpoint and in the United States and Europe.
- [Gemini] Gemini Nano Banana 2.1 (`gemini-nano-banana-2.1`) is the new image generation and editing model. Google released it on October 6, 2026. It replaces Gemini 3.1 Flash Image. Input costs $1.50 and text output costs $7.50 per million tokens. Image output costs $30 per million tokens. One image costs about $0.0336 at 1K, $0.0504 at 2K, and $0.113 at 4K. Batch prices are half of these prices. The context window holds 131,072 tokens, and output reaches 32,768 tokens. The model accepts text, images, video, and PDF files. It returns images and text. It supports thinking and grounding with Google Search.

## Price Changes:

- [Anthropic] Cache reads on Claude Sonnet 5.5 cost less. The price decreased from $0.20 to $0.10 per million tokens on October 7, 2026. Batch cache reads decreased from $0.10 to $0.05. The other prices did not change.
- [VertexAnthropic] Cache reads on Claude Sonnet 5.5 on Google Cloud also decreased from $0.20 to $0.10 per million tokens. Batch cache reads decreased from $0.10 to $0.05.
- [Vertex] Gemini 3.1 Flash Image and Gemini 3.1 Flash-Lite Image now have Priority prices. Prices are USD per million tokens.

| Model | Priority input | Priority cached input | Priority text output | Priority image output |
| --- | --- | --- | --- | --- |
| `gemini-3.1-flash-image` | $0.90 | $0.09 | $5.40 | $108 |
| `gemini-3.1-flash-lite-image` | $0.45 | $0.045 | $2.70 | $54 |

- [DeepInfra] Mistral Nemo Instruct 2407 input costs more. Input increased from $0.019 to $0.029 per million tokens. Flex and Batch input increased from $0.0152 to $0.0232. Output prices did not change.

## Deprecated Models:

- [Gemini] Gemini 3.1 Flash Image (`gemini-3.1-flash-image`) is deprecated as of October 6, 2026. Google announced no shutdown date. The replacement is Gemini Nano Banana 2.1. The model stays enabled.
- [Gemini] Gemini 3.7 Flash (`gemini-3.7-flash`) and Gemini 3.5 Flash (`gemini-3.5-flash`) are deprecated as of October 8, 2026. Google sends requests for `gemini-3.7-flash` to `gemini-3.8-flash`, and requests for `gemini-3.5-flash` to `gemini-3.6-flash`. Google announced no shutdown date. Both models stay enabled. Update your model names to the replacements.
- [Vertex] Two Gemini Flash models now have retirement dates on Google Cloud. They stay enabled until these dates. The replacement for both is Gemini 3.8 Flash.

| Model | Retirement date |
| --- | --- |
| `vertex/gemini-3.6-flash` | November 19, 2026 |
| `vertex/gemini-3.7-flash` | January 28, 2027 |

- [OpenAI] OpenAI deprecated the Daybreak aliases `gpt-daybreak-blue-latest` and `gpt-daybreak-red-latest`. OpenAI gives no shutdown date. It tells users to move to the latest cyber model available to them. Both aliases were already disabled.
- [DeepInfra] IBM Granite 4.2 30B and Granite 4.2 3B retire on October 18, 2026. DeepInfra gives low usage as the reason. The replacement is `ibm-granite/granite-4.2-8b`. Requests continue to work until that date.

## Retired Models:

- [DeepInfra] Four models retired. The catalog now disables them.

| Model | Retirement date | Replacement |
| --- | --- | --- |
| `inclusionAI/Ling-3.0-flash-Fin` | October 9, 2026 | `inclusionAI/Ling-3.0-flash-VL` |
| `Qwen/Qwen3-Max` | October 10, 2026 | `Qwen/Qwen3.8-Max` |
| `Qwen/Qwen3-Max-Thinking` | October 10, 2026 | `Qwen/Qwen3.8-Max` |
| `Qwen/Qwen3.8-2.4T-A95B` | October 12, 2026 | `zai-org/GLM-5.3` |

- [DeepInfra] `nvidia/Nemotron-3-Nano-30B-A3B` and `tencent/Hy3` reached their retirement date on October 8, 2026. The October 5 update announced this date. The catalog now disables both models.

## Other Updates:

- [Gemini] Gemini 2.5 Flash Image (`gemini-2.5-flash-image`) is available again. Google moved its shutdown date from October 2, 2026 to March 15, 2027. The model page still lists the model as stable, and the prices did not change.
- [OpenAI] The knowledge cutoff of Chat Latest (`chat-latest`) changed from August 31, 2025 to April 20, 2026. OpenAI updated the model snapshot on October 7, 2026.
- [DeepInfra] Kimi K3 now supports reasoning.
- [DeepInfra] Seed 2.0 Code no longer lists structured outputs.
- [Vertex] Google now publishes a knowledge cutoff of January 2025 for Gemini 3 Pro Image, Gemini 3.1 Flash Image, and Gemini 3.1 Flash-Lite Image.

## Notes:

### Models that are added but not enabled

- [All] This update adds no disabled record.

### Corrections to earlier updates

- [Gemini] The October 5 block disabled Gemini 2.5 Flash Image after the October 2, 2026 date. Google moved the shutdown date to March 15, 2027, and the model page still lists the model as stable. This update enables the model again.

### Follow-up work

- [All] The browser extension connected only for the Gemini checks. The run read every other source over `curl`.
- [Gemini] The sources for `gemini-2.5-flash-image` disagree. The deprecation page gives March 15, 2027 as the shutdown date. The pricing page still says that the model "will be shut down on October 2, 2026". The model page opens in the browser and lists the model as stable. The record uses the March 15, 2027 date and is enabled again.
- [Gemini] The model pages for `gemini-3.7-flash` and `gemini-3.5-flash` still open in the browser, so the records stay enabled. This follows a new rule from the catalog owner: a deprecated Gemini model stays available while its page opens in the browser. Each page says that requests go to the replacement model. The deprecation page says that the endpoint does not shut down.
- [Gemini] The pricing page no longer lists `gemini-3.7-flash` or `gemini-3.5-flash`. The records keep their last verified prices. Requests go to the replacement model, so Google can bill them at the replacement price. For `gemini-3.7-flash`, the prices are the same as `gemini-3.8-flash`. For `gemini-3.5-flash`, the record gives $1.50 and $9, and `gemini-3.6-flash` costs $0.75 and $3.75.
- [Gemini] `gemini-2.5-computer-use-preview-10-2025` stays disabled. Its model page says that the model shut down on July 28, 2026.
- [VertexAnthropic] Two sources disagree about the long-context boundary of Claude Haiku 5.5. The column header says "> 100K input tokens". The footnote says "longer than or equal to 100k tokens". The record uses the footnote, as for Claude Sonnet 4.5. The direct Anthropic record uses "over 100,000 tokens".
- [VertexAnthropic] The Batch columns for Claude Haiku 5.5 above 100,000 tokens are empty. These cells stay null.
- [VertexAnthropic] Google's $10 web search price table still does not name Claude Haiku 5.5 or Claude Sonnet 5.5. Their search prices stay unknown.
- [VertexAnthropic] The multi-region Claude price tables contain extra rows. The Claude Fable 5.1 table has a second Batch Cache Hit row at $0.275. The Claude Opus 4.5 table has one at $0.055. The global table has no such rows, and the records use the global prices.
- [Anthropic] The web search page still names no supported models. The Claude Haiku 5.5 record has web search on the same evidence as Claude Sonnet 5.5. Google Cloud lists web search for the model. The new `capabilities.server_tools` field in the Models API can confirm this in a later run.
- [Anthropic] Claude Haiku 5.5 retires "not sooner than October 7, 2027". This date is not firm, so the record has no retirement date. The same applies to the Google Cloud record.
- [Anthropic] The Batch cache prices for Claude Haiku 5.5 come from the pricing page. The page says that cache multipliers stack with the Batch discount. The Google Cloud table gives the same values.
- [OpenAI] GPT-6.1 Sol now has Ultrafast mode prices. Short-context input costs $12, cached input $0.60, cache writes $15, and output $60 per million tokens. Long-context prices are $24, $1.20, $30, and $90. The catalog has no field for Ultrafast prices, the same as for GPT-6 Astra.
- [OpenAI] OpenAI released the Decisions API in beta on October 6, 2026, with `gpt-6-luna` only. No catalog mode covers this endpoint.
- [OpenAI] OpenAI replaced the five usage tiers with three tiers: Build, Launch, and Grow. The OpenAI records have no rate-limit fields, so no record changed.
- [DeepInfra] DeepInfra changed the retirement timestamp of `NVIDIA-Nemotron-Nano-9B-v2` from June 11, 2026 to October 8, 2026. The replacement changed to `nvidia/NVIDIA-Nemotron-3.5-Lightning`. The model stopped earlier, so the record keeps June 11.
- [DeepInfra] The rendered pages of the four retired models now return HTTP 404. The API index still lists them, so the records stay disabled.
- [Gemini/Vertex] On January 1, 2027, Gemini 3.8 and 3.6 Flash token prices double.
- [All] Earlier unresolved items stay open.

### Schema and catalog changes

- [All] The catalogs grew from 511 to 514 records. This update adds three records and removes none.
- [Anthropic] `claude-haiku-5-5` copies the shape of `claude-sonnet-5-5`. It adds `limits.high_context: 100000` with the default `gt` comparison and `_high_context` cells for every standard, cache, and Batch price. It sets `inference_geo_us_multiplier: 1.1`, `code_execution_per_hour: 0.05`, `web_search_per_thousand_calls: 10`, `tool_use_system_prompt_tokens: 286`, `min_cacheable_prompt_tokens: 512`, and `max_images_per_prompt: 600`. It has no `fast_mode_*` cells.
- [Anthropic] `claude-sonnet-5-5` changes `cachedTokensPricePerMillion` to 0.10 and `batch_cached_tokens_price_per_million` to 0.05.
- [VertexAnthropic] `claude-haiku-5-5` sets `high_context: 100000` with `high_context_comparison: gte`. It sets `web_search_per_thousand_calls` to null and keeps the `web_search` ability. It uses the global-endpoint quota: `rpm: 3000` and `tpm: 30000000`.
- [VertexAnthropic] `claude-sonnet-5-5` changes `cachedTokensPricePerMillion` to 0.10 and `batch_cached_tokens_price_per_million` to 0.05.
- [Gemini] `gemini-nano-banana-2.1` copies the shape of `gemini-3.1-flash-image`. It sets `image_generation` and `batch_image_generation` per-image prices at 1K, 2K, and 4K, and `reasoning_efforts` of minimal, medium, and high. It has no cache, Flex, or Priority cells, because the model page lists none of them.
- [Gemini] `gemini-3.1-flash-image` sets `deprecated: true`, `deprecated_date: 2026-10-06`, and a `deprecated_reason`.
- [Gemini] `gemini-3.7-flash` and `gemini-3.5-flash` set `deprecated: true`, `deprecated_date: 2026-10-08`, and a `deprecated_reason`. They have no `retirement_date`.
- [Gemini] `gemini-2.5-flash-image` sets `isEnabled: true`, changes `retirement_date` from 2026-10-02 to 2027-03-15, and changes its `deprecated_reason`.
- [Vertex] `vertex/gemini-3.6-flash` and `vertex/gemini-3.7-flash` set `deprecated: true`, `retirement_date`, and a `deprecated_reason`.
- [Vertex] `vertex/gemini-3.1-flash-image` and `vertex/gemini-3.1-flash-lite-image` replace null `priority_*` cells with prices, at the top level and in `image_tokens`.
- [Vertex] `vertex/gemini-3-pro-image`, `vertex/gemini-3.1-flash-image`, and `vertex/gemini-3.1-flash-lite-image` add `knowledge_cutoff: 2025-01-01`.
- [OpenAI] `gpt-daybreak-blue-latest` and `gpt-daybreak-red-latest` add `deprecated: true` and a `deprecated_reason`. `chat-latest` changes `knowledge_cutoff` to 2026-04-20.
- [DeepInfra] Four retired records set `isEnabled: false`, `deprecated: true`, `retirement_date`, and a `deprecated_reason`. The two Granite records set the same fields and stay enabled. `Nemotron-3-Nano-30B-A3B` and `Hy3` set `isEnabled: false`.
- [DeepInfra] `moonshotai/Kimi-K3` adds `reasoning`. `ByteDance/Seed-2.0-code` removes `structured_outputs`. `Mistral-Nemo-Instruct-2407` changes its standard, `flex_*`, and `batch_*` input prices.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [Vertex] Gemini Nano Banana 2.1 is generally available on Google Cloud. Standard input costs $1.50, text output $7.50, and image output $30 per million tokens. Image generation on Vertex is not allowed, so the catalog does not carry it.
- [OpenAI] `gpt-rosalind-discovery` costs $5 for input, $0.50 for cached input, and $25 for output per million tokens. It has no model page, and access needs approval through the trusted-access program. The same applies to `gpt-rosalind-research`.
- [Gemini] The `deep-research-pro-preview-12-2025` agent shuts down on October 23, 2026. Agents use only the Interactions API, so the catalog does not carry them.
- [DeepInfra] Kokoro 82M input increased from $0.62 to $0.99 per million characters. It returns audio, so the catalog does not carry it.
- [All] Earlier exclusions stay.

### Prices that did not change

- [Anthropic] The other 25 records match the pricing, models, deprecation, context-window, fast-mode, caching, tool-use, and effort pages. The only price change is the Claude Sonnet 5.5 cache read. The deprecation page now names Claude Sonnet 5.5 as the replacement for retired Sonnet models.
- [OpenAI] The pricing page adds the GPT-6.1 Sol Ultrafast row and the Rosalind table only. The model pages change only rate-limit tiers, EU data residency text, and the Chat Latest and Daybreak entries.
- [Gemini] The pricing page removes the Gemini 3.7 Flash and 3.5 Flash tables and adds Gemini Nano Banana 2.1. The Gemini 2.5 Flash Image prices did not change. The other tables change only the grounding text, from "Gemini 3.x" to "Gemini 3 and newer". The other model pages change only line breaks, and the TTS pages change one capability that the catalog does not carry.
- [xAI] The release notes, models, pricing, and rate-limit pages change only the company name, the row order, and the rate-limit formula text. All 11 records match.
- [Groq] The model index, changelog, deprecation page, and all model and feature pages are byte-identical to the October 5 snapshot. The rate-limit page changes one Free plan row for Safety GPT OSS 20B. The catalog records Developer-plan limits, which did not change.
- [Vertex] The other Vertex tables are identical row for row. The Gemini model pages move their API rows into a new table and add Parallel and Exa web search to the grounding list. The embeddings page adds Gemini Embedding 2, with the same limits as the record.
- [VertexAnthropic] The other 13 Claude records match the global price table. Only the description of Claude Haiku 4.5 changed in wording, so the record keeps its text.
- [DeepInfra] The other 293 records match the index and detail endpoints.

### Prices that differ from the direct-API catalogs

- [VertexAnthropic] Claude Haiku 5.5 on Google Cloud has the same prices as the direct record. The long-context boundary is different: Google Cloud starts at 100,000 tokens, and Anthropic starts above 100,000 tokens. Google publishes no Batch prices above 100,000 tokens.
- [Vertex] Gemini 3.7 Flash retires on Google Cloud on January 28, 2027, and Gemini 3.5 Flash has no date. On the Gemini API, both names have no shutdown date, and Google sends their requests to the replacement models.
- [Vertex] Gemini 3.6 Flash retires on Google Cloud on November 19, 2026. The Gemini API gives no shutdown date for it.

### Capabilities that differ from the direct-API catalogs

- [VertexAnthropic] Claude Haiku 5.5 on Google Cloud does not list code execution, file upload, structured outputs, or reasoning. The direct Anthropic record carries all four.

### Sources and coverage

- [All] This run compared all 511 starting records against a current provider source. The three new records have a full source record. A provider match and a passing validator do not establish complete field verification.
- [All] The run compared each fetched page with the October 5 snapshot. Unchanged pages are proven unchanged, not assumed.
- [Gemini] The browser read the rendered pricing page, model list, deprecation page, and the model pages for Gemini 3.7 Flash, 3.5 Flash, 2.5 Flash Image, and 2.5 Computer Use Preview. The rendered pages match the `curl` text. Browser coverage for the other providers is zero.
- [All] Evidence stays under ignored `audits/2026-10-13/`. It holds the fetched sources, the comparison scripts, and the apply script.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/api), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [effort](https://platform.claude.com/docs/en/build-with-claude/effort), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [API overview](https://platform.claude.com/docs/en/api/overview), [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), the [Claude Haiku 5.5 overview](https://platform.claude.com/docs/en/models/haiku-5-5/overview), [What's new in Claude Haiku 5.5](https://platform.claude.com/docs/en/models/haiku-5-5/whats-new-haiku-5-5), and the [code execution](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool), [computer use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool), [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), [vision](https://platform.claude.com/docs/en/build-with-claude/vision), [PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support), [Files API](https://platform.claude.com/docs/en/build-with-claude/files), [web search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool), and [tool reference](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference) pages.
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), [fast mode](https://developers.openai.com/api/docs/guides/fast-mode), [Ultrafast mode](https://developers.openai.com/api/docs/guides/ultrafast-mode), [Decisions](https://developers.openai.com/api/docs/guides/decisions), the image generation guide, and 105 model pages. The Rosalind model pages return HTTP 404.
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [Interactions](https://ai.google.dev/gemini-api/docs/interactions), 19 model pages, and the [Gemini Nano Banana 2.1 page](https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-2.1).
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), and [rate limits](https://docs.x.ai/developers/rate-limits).
- [Groq] Sources: the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), [changelog](https://console.groq.com/docs/changelog), [rate limits](https://console.groq.com/docs/rate-limits), five model pages, and ten feature pages. All fetches succeeded on the first try.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list), 304 detail endpoints, and nine rendered model pages, including [Mistral Nemo Instruct 2407](https://deepinfra.com/mistralai/Mistral-Nemo-Instruct-2407) and [Granite 4.2 30B](https://deepinfra.com/ibm-granite/granite-4.2-30b). All 304 records match an index entry.
- [Vertex] Sources: the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), [pricing tables](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), both deprecation pages, the model and feature pages, and the [Nano Banana 2.1 page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/nano-banana-2-1).
- [VertexAnthropic] Sources: the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), 15 Claude model pages including [Claude Haiku 5.5](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/haiku-5-5), the web search page, and the Claude pricing tables.

</details>

# 2026-10-05 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 511 records.

## New Models:

- [Vertex] Grok 4.7 from xAI is now available in Preview on Google Cloud. Google released it on September 30, 2026. Input costs $2, output costs $6, and cache hits cost $0.50 per million tokens. Above 200,000 input tokens, these prices double to $4, $12, and $1. The context window holds 524,288 tokens. The model accepts text and images, and it returns text. It supports tool calls, structured outputs, and reasoning. It runs on the global endpoint and in the United States.

## Price Changes:

- [DeepInfra] Gemma 4 31B IT costs more. Prices are USD per million tokens.

| `google/gemma-4-31B-it` service | Input before | Input now | Output before | Output now |
| --- | --- | --- | --- | --- |
| Standard | $0.13 | $0.20 | $0.38 | $0.40 |
| Priority | $0.195 | $0.30 | $0.57 | $0.60 |
| Flex and Batch | $0.104 | $0.16 | $0.304 | $0.32 |

- [DeepInfra] Qwen3.6 35B A3B now supports prompt caching. Cached input costs $0.10 per million tokens, the same as standard input. Priority cached input costs $0.15, and Flex cached input costs $0.08. The other prices did not change.

## Deprecated Models:

- [OpenAI] OpenAI deprecated three models on October 1, 2026. They shut down on April 1, 2027. They stay enabled until that date.

| Model | Replacement |
| --- | --- |
| `gpt-5.1` | `gpt-6-sol` |
| `gpt-5.3-codex` | `gpt-6-sol` |
| `gpt-5.4-nano` | `gpt-6-luna` |

- [DeepInfra] Six models retire on October 8, 2026. DeepInfra gives low usage as the reason. Requests continue to work until that date.

| Model | Replacement |
| --- | --- |
| `nvidia/Nemotron-3-Nano-30B-A3B` | `nvidia/NVIDIA-Nemotron-3.5-Lightning` |
| `tencent/Hy3` | `tencent/Hy4-preview` |
| `deepseek-ai/Janus-Pro-7B` | None given |
| `deepseek-ai/Janus-Pro-1B` | None given |
| `Qwen/Qwen-Image-Edit` | `Qwen/Qwen-Image-Edit-Max` |
| `black-forest-labs/FLUX.1-Kontext-dev` | `black-forest-labs/FLUX-2-dev` |

## Retired Models:

- [Gemini] Gemini 2.5 Computer Use Preview (`gemini-2.5-computer-use-preview-10-2025`) shut down on July 28, 2026. Google published this date only now. Earlier sources did not list a shutdown date. The replacement is Gemini 3.8 Flash. The catalog now disables this model.
- [Gemini] Gemini 2.5 Flash Image (`gemini-2.5-flash-image`) reached its shutdown date on October 2, 2026. The replacement is Gemini 3.1 Flash Image or Gemini 3.1 Flash-Lite Image. The catalog now disables this model.

## Other Updates:

- [DeepInfra] The context window of Llama 3.3 70B Instruct Turbo is 131,072 tokens again. The October 1 update recorded the decrease to 65,536 tokens. DeepInfra reversed it.
- [DeepInfra] The output limit of Qwen3.6 35B A3B increased from 16,384 to 65,536 tokens.
- [DeepInfra] DeepInfra now publishes an output limit of 1,048,576 tokens for Kimi K3. This value is the same as the context window.

## Notes:

### Models that are added but not enabled

- [All] This update adds no disabled record. `vertex/gemini-3.8-flash-cyber` stays off from the September 22 update.

### Corrections to earlier updates

- [All] This update corrects no earlier block. The Llama 3.3 70B Instruct Turbo change follows a second change at DeepInfra. The Gemini 2.5 Computer Use Preview change follows a new notice from Google.

### Follow-up work

- [Groq] The first Groq fetch returned HTTP 403 for every URL. A second fetch in the same run succeeded for all 19 sources. `groq.com/pricing` still redirects to the home page.
- [All] The browser extension connected only for the Groq checks. The run read every other source over `curl`.
- [Gemini] Two sources disagree about `gemini-2.5-flash-image`. The pricing page says that the model "will be shut down on October 2, 2026". The model index and the model page do not mark it as shut down. The deprecation page says that each listed date is the earliest possible date. The record uses the October 2 date, as in earlier updates, and the catalog validator disables a record after its retirement date.
- [Gemini] Google no longer publishes a price for `gemini-2.5-computer-use-preview-10-2025`. The pricing page removed its table. The record stays disabled with its last verified prices. Remove the record when the index stops listing the model.
- [OpenAI] The deprecation notice names `gpt-5.1` and `gpt-5.4-nano`. It does not name the dated snapshots `gpt-5.1-2025-11-13` and `gpt-5.4-nano-2026-03-17`. These snapshots are aliases in the same records, so they take the same dates.
- [DeepInfra] DeepInfra changed the retirement timestamps of five records that retired earlier. `Llama-4-Maverick-17B-128E-Instruct-Turbo`, `QVQ-72B-Preview`, and `Llama-3.2-90B-Vision-Instruct` now show October 1, 2026, instead of September 11, 2025. `Step-3.5-Flash` now shows October 1, 2026, instead of June 29, 2026, and names `XiaomiMiMo/MiMo-V2.6-Flash` as its replacement. These models stopped serving before the new dates. The records keep the original dates.
- [DeepInfra] The Janus-Pro and image-edit models are already disabled. the catalog lacks a compatible endpoint for Janus-Pro, and DeepInfra is not an allowed image-generation provider.
- [DeepInfra] Nine promotions stay active with no published end date.
- [Vertex] The AlphaEvolve agent table adds Gemini 3.7 Flash and Gemini 3.8 Flash. AlphaEvolve is an agent, not a model, so the catalog does not carry it.
- [Vertex] The open models on the October 21, 2026 deprecation list are unchanged. The release notes moved the entry only.
- [OpenAI] The Ultrafast rate for GPT-6 Astra still has no declared pricing field.
- [Gemini/Vertex] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash token prices double.
- [All] Earlier unresolved items stay open.

### Schema and catalog changes

- [All] The catalogs grew from 510 to 511 records. This update adds one record and removes none.
- [OpenAI] `gpt-5.1`, `gpt-5.3-codex`, and `gpt-5.4-nano` set `deprecated: true`, `deprecated_date: 2026-10-01`, `retirement_date: 2027-04-01`, and a `deprecated_reason`.
- [Gemini] `gemini-2.5-computer-use-preview-10-2025` sets `isEnabled: false`, `deprecated: true`, `retirement_date: 2026-07-28`, and a `deprecated_reason`.
- [Gemini] `gemini-2.5-flash-image` sets `isEnabled: false`. Its `deprecated_reason` now names the replacements from the pricing page. The old text named a retired preview model.
- [Vertex] `vertex/xai/grok-4.7` copies the shape of `vertex/xai/grok-4.6`, with `launch_stage: Preview`. The pricing table gives the `high_context` prices at 200,000 tokens. The model page lists function calling, structured output, and reasoning, all in Preview. The Cache Hit row supplies `prompt_caching`, as for Grok 4.6. Google lists no web search, code execution, or file upload for this model on Vertex.
- [DeepInfra] `google/gemma-4-31B-it` changes its standard, `priority_*`, `flex_*`, and `batch_*` prices. DeepInfra multiplies by 1.5 for Priority and 0.8 for Flex. The Batch page gives a 20 percent discount.
- [DeepInfra] `Qwen/Qwen3.6-35B-A3B` adds `prompt_caching` and sets `cachedTokensPricePerMillion` to 0.100. `rate_per_input_token_cached` changed from null to 1.0. The `priority_cached_*` and `flex_cached_*` cells change from null to 0.15 and 0.08. `limits.max_output_tokens` changes to 65536.
- [DeepInfra] `meta-llama/Llama-3.3-70B-Instruct-Turbo` changes `contextWindow` to 131072.
- [DeepInfra] `moonshotai/Kimi-K3` adds `limits.max_output_tokens: 1048576`.
- [DeepInfra] `tencent/Hy4-preview` adds the `description` that DeepInfra now publishes. The field was absent.
- [DeepInfra] Six records add `deprecated: true`, `retirement_date: 2026-10-08`, and a `deprecated_reason`.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [OpenAI] `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts-2025-03-20`, and `gpt-4o-mini-tts-2025-12-15` shut down on January 6, 2027. The replacement is `gpt-realtime-2.1-mini`. These models return audio, so the catalog does not carry them.
- [xAI] `grok-voice-transcribe-1.0` reached end of life on October 2, 2026. Requests go to `grok-voice-transcribe-2.0` at the same price. The catalog does not carry transcription models.
- [xAI] Grok Imagine Video 1.5 Lite costs $0.02 per second. It returns video, so the catalog does not carry it.
- [All] Earlier exclusions stay.

### Prices that did not change

- [Anthropic] The pricing, models, deprecation, context-window, fast-mode, caching, tool-use, and effort pages are identical to the October 1 snapshot. The release notes moved one entry and changed one link. The API overview changed only the text about workspace headers.
- [OpenAI] The pricing, model index, comparison, tools, and fast-mode pages and all 107 model and guide pages are identical to the October 1 snapshot. The image-generation guide added Java and C# examples only.
- [Gemini] The pricing page removed only the Gemini 2.5 Computer Use Preview table. The models page moved that model to the shut-down list. All 19 model pages are identical after tag removal.
- [xAI] The models, pricing, and rate-limit pages add only Grok Imagine Video 1.5 Lite and change the row order. All 11 records match.
- [Vertex] 55 of the 57 pricing tables are identical row for row. The Grok table added only Grok 4.7. The Grok 4.6 page and all other model pages are identical.
- [VertexAnthropic] The Claude index, all 14 Claude model pages, and the Claude pricing tables are identical.
- [Groq] The model index, changelog, deprecation page, and all 15 model and feature pages are byte-identical to the October 1 snapshot. The rendered model index gives the same price, context window, output limit, speed, and Developer-plan rate limits for all 4 records.
- [Groq] The rate-limit page changed one row in the Free plan table. Safety GPT OSS 20B now allows 5 requests and 2,000 tokens per minute on the Free plan, instead of 30 and 8,000. The catalog records Developer-plan limits, which did not change.
- [DeepInfra] The other 293 records match the index and detail endpoints. `Meta-Llama-3.1-70B-Instruct-Turbo` changed only its version and import time.

### Prices that differ from the direct-API catalogs

- [Vertex] Grok 4.7 on Vertex has the same token prices as `xai/grok-4.7`. The Vertex context window is 524,288 tokens. The direct xAI record gives 500,000 tokens. Vertex publishes no Priority prices or tool prices for this model.

### Capabilities that differ from the direct-API catalogs

- [Vertex] Grok 4.7 on Vertex omits web search, code execution, and file upload. The direct xAI record carries all three.

### Sources and coverage

- [All] This run compared every one of the 510 starting records against a current provider source. The new record has a full source record. A provider match and a passing validator do not establish complete field verification.
- [All] The run compared each fetched page with the October 1 snapshot. Unchanged pages are proven unchanged, not assumed.
- [Groq] The browser read the rendered model index and both plan tabs of the rate-limit table. Browser coverage for the other providers is zero.
- [All] Evidence stays under ignored `audits/2026-10-05/`. It holds the fetched sources, the comparison scripts, and the apply script.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/api), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [effort](https://platform.claude.com/docs/en/build-with-claude/effort), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [API overview](https://platform.claude.com/docs/en/api/overview), and [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview).
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), [fast mode](https://developers.openai.com/api/docs/guides/fast-mode), [Ultrafast mode](https://developers.openai.com/api/docs/guides/ultrafast-mode), [image generation guide](https://developers.openai.com/api/docs/guides/image-generation), and the model pages.
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [Interactions](https://ai.google.dev/gemini-api/docs/interactions), 19 model pages, and the [Gemini 2.5 Computer Use Preview page](https://ai.google.dev/gemini-api/docs/models/gemini-2.5-computer-use-preview-10-2025). Earlier runs did not fetch the Computer Use page.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), and [rate limits](https://docs.x.ai/developers/rate-limits).
- [Groq] Sources: the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), [changelog](https://console.groq.com/docs/changelog), [rate limits](https://console.groq.com/docs/rate-limits), five model pages, and ten feature pages. The browser checked the model index and the rate-limit page.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list), 304 detail endpoints, the [Batch page](https://docs.deepinfra.com/batch/introduction), and six rendered model pages, including [Gemma 4 31B IT](https://deepinfra.com/google/gemma-4-31B-it), [Qwen3.6 35B A3B](https://deepinfra.com/Qwen/Qwen3.6-35B-A3B), [Hy3](https://deepinfra.com/tencent/Hy3), and [Nemotron 3 Nano 30B A3B](https://deepinfra.com/nvidia/Nemotron-3-Nano-30B-A3B). All 304 records match an index entry.
- [Vertex] Sources: the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), [pricing tables](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), both deprecation pages, the model and feature pages, and the [Grok 4.7 page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/grok/grok-4-7).
- [VertexAnthropic] Sources: the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), 14 Claude model pages, and the Claude pricing tables. No record in `vertexanthropic.json` changed.

</details>

# 2026-10-01 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 510 records.

## New Models:

- [DeepInfra] Claude Sonnet 5.5 is now available on DeepInfra. Input costs $2 and output costs $10 per million tokens. Batch input costs $1.60 and Batch output costs $8. DeepInfra publishes no cached-input price for this model. The context window holds 1,000,000 tokens. The model accepts text and images, and it returns text. It supports reasoning, tool calls, and structured outputs.

## Price Changes:

- [OpenAI] GPT Image 2.5 Sunburst and GPT Image 2.5 Flare now support the Batch API. Batch prices are half of the Standard prices. Standard prices did not change.

| Model | Batch text input / cached | Batch image input / cached / output |
| --- | --- | --- |
| `gpt-image-2.5-sunburst` | $2.50 / $0.625 | $4.00 / $1.00 / $15.00 |
| `gpt-image-2.5-flare` | $2.50 / $0.625 | $4.00 / $1.00 / $15.00 |

Prices are USD per million tokens. Text output is not billed, because these models return images.

## Deprecated Models:

- [Anthropic] Claude Sonnet 4.5 (`claude-sonnet-4-5-20250929` and the `claude-sonnet-4-5` alias) is deprecated. Anthropic announced this on September 30, 2026. The model retires on the Claude API on November 30, 2026. The replacement is Claude Sonnet 5.5. The model stays enabled until that date.

## Retired Models:

- [DeepInfra] Five models retire today, October 1, 2026. The September 29 update announced this date. The catalog now disables all five models.

| Model | Replacement |
| --- | --- |
| `google/gemma-4-E4B-it` | `google/gemma-4-31B-it-turbo` |
| `meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8` | `google/gemma-4-31B-it-turbo` |
| `Qwen/Qwen3.5-122B-A10B` | `Qwen/Qwen3.5-397B-A17B` |
| `stepfun-ai/Step-3.7-Flash` | `XiaomiMiMo/MiMo-V2.6-Flash` |
| `zai-org/GLM-5.1` | `zai-org/GLM-5.3` |

- [DeepInfra] MiniMax-M2.7-Turbo retired on September 30, 2026, at 14:00 UTC. DeepInfra gave no earlier notice. The replacement is MiniMax-M3. The catalog now disables this model.

## Other Updates:

- [DeepInfra] The context window of Llama 3.3 70B Instruct Turbo decreased from 131,072 to 65,536 tokens. The output limit stays at 16,384 tokens. Prices did not change.

## Notes:

### Models that are added but not enabled

- [All] This update adds no disabled record. `vertex/gemini-3.8-flash-cyber` stays off from the September 22 update, because Google serves it behind an allowlist.

### Corrections to earlier updates

- [All] This update corrects no earlier block. Every changed value in this update follows a change at the provider.

### Follow-up work

- [All] The browser extension was unreachable for this run. The run read every source over `curl`. The Vertex pricing page still returns its tables to `curl`.
- [Groq] The Groq docs answer `curl` again. The model index, deprecation page, changelog, rate-limit page, and all 15 per-model and feature pages are byte-identical to the September 29 snapshot. This closes the September 30 gap for byte-level evidence. Browser evidence is still missing.
- [Vertex] Google moved the minimum availability date of `glm-5.2-maas` from October 8 to October 31, 2026. The text says "available until at least", so the date is not firm. The record holds no retirement date.
- [VertexAnthropic] Anthropic deprecated Claude Sonnet 4.5 on the Claude API only. The Google Cloud deprecation page did not change, and it still gives "not sooner than September 29, 2026". The `vertexanthropic/claude-sonnet-4-5` record holds no retirement date.
- [DeepInfra] The detail endpoint gives no output limit for Claude Sonnet 5.5. The model description says "up to 128K output tokens". The record keeps `limits` empty, the same as the other Claude records on DeepInfra.
- [DeepInfra] Nine promotions stay active with no published end date. This provider changes promotions often, so its prices need a comparison on every run.
- [OpenAI] The Ultrafast rate for GPT-6 Astra still has no declared pricing field. The rates stay out of the record until the pricing contract declares an `ultrafast_` service.
- [Gemini/Vertex] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash token prices double.
- [All] Earlier unresolved items stay open. They cover source conflicts, historical field gaps, and billing units that the schema cannot hold.

### Schema and catalog changes

- [All] The catalogs grew from 509 to 510 records. This update adds one record and removes none.
- [Anthropic] `claude-sonnet-4-5` and `claude-sonnet-4-5-20250929` set `deprecated: true`, `deprecated_date: 2026-09-30`, `retirement_date: 2026-11-30`, and `deprecated_reason: replaced by claude-sonnet-5-5`. The alias points to this snapshot, so both records take the same dates.
- [OpenAI] `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare` add `batch_input_tokens_price_per_million`, `batch_cached_tokens_price_per_million`, and a null `batch_output_tokens_price_per_million`. They also add the three `batch_*` keys in `image_tokens`. The shape matches `gpt-image-2`. The model pages now list `v1/batch` as supported.
- [DeepInfra] `deepinfra/anthropic/claude-sonnet-5-5` copies the shape of `deepinfra/anthropic/claude-sonnet-5`. The index has no `rate_per_input_token_cached`, so the record has no cached price and no `prompt_caching`. The `batch_*` cells use the 20 percent Batch discount from the DeepInfra Batch page.
- [DeepInfra] Six records set `isEnabled: false`. The five October 1 records change `deprecated_reason` from "Scheduled for retirement" to "Retired". `MiniMaxAI/MiniMax-M2.7-Turbo` adds `deprecated: true`, `retirement_date: 2026-09-30`, and a `deprecated_reason`. DeepInfra still lists this model, but its model page returns HTTP 404.
- [DeepInfra] `meta-llama/Llama-3.3-70B-Instruct-Turbo` changes `contextWindow` to 65536. The detail endpoint and the rendered model page give the same value.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [Vertex] The Vertex pricing page adds a table for Gemini 3.8 Flash TTS and Gemini 3.8 Flash-Lite TTS. Text input costs $0.50 per million tokens through December 31, 2026, and $1 after. These models return audio, so the catalog does not carry them.
- [All] Earlier exclusions stay. They cover the Gemini Live, TTS, and Interactions models, and the Groq Enterprise and speech models. They also cover the xAI Fast and transcription models, and the OpenAI realtime, transcription, and legacy completion models.

### Prices that did not change

- [OpenAI] The pricing page changed only in the Batch image table. The other 103 model pages are byte-identical to the September 30 snapshot. The changelog and deprecation page did not change.
- [Anthropic] The pricing, context-window, caching, and effort pages are identical to the September 30 snapshot. The other changed pages have SDK wording changes only.
- [Gemini] The pricing, models, changelog, deprecation, and Interactions pages, and 17 of the 19 model pages, are identical after tag removal. The two TTS model pages changed only the text about `response_format`.
- [xAI] Every page has the same rows. The models, pricing, and rate-limit pages list the Imagine models in a new order.
- [Groq] Every source is byte-identical to the September 29 snapshot.
- [Vertex] The 56 pricing tables from September 30 are identical row for row. 48 of the 49 model pages are identical.
- [VertexAnthropic] The Claude index, all 14 Claude model pages, and the Claude pricing tables are identical.
- [DeepInfra] The other 296 records match the provider index and detail endpoints on price, limits, tags, and lifecycle. `tencent/Hy4-preview` changed only its `featured` flag.

### Prices that differ from the direct-API catalogs

- [VertexAnthropic] No mirror price changed in this update. The differences from the September 29 update stay.

### Capabilities that differ from the direct-API catalogs

- [VertexAnthropic] No mirror capability changed in this update. The differences from the September 29 update stay.

### Sources and coverage

- [All] This run compared every one of the 509 starting records against a current provider source. The new record has a full source record. A provider match and a passing validator do not establish complete field verification.
- [All] The run compared each fetched page with the most recent snapshot: September 30 for most providers, and September 29 for Groq. Unchanged pages are proven unchanged, not assumed.
- [All] Browser coverage is zero for this run. The extension did not connect.
- [All] Evidence stays under ignored `audits/2026-10-01/`. It holds the fetched sources, the comparison scripts, and the apply script.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/api), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [effort](https://platform.claude.com/docs/en/build-with-claude/effort), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [API overview](https://platform.claude.com/docs/en/api/overview), and [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview).
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), [fast mode](https://developers.openai.com/api/docs/guides/fast-mode), [Ultrafast mode](https://developers.openai.com/api/docs/guides/ultrafast-mode), [image generation guide](https://developers.openai.com/api/docs/guides/image-generation), and 105 model pages, including [GPT Image 2.5 Sunburst](https://developers.openai.com/api/docs/models/gpt-image-2.5-sunburst) and [GPT Image 2.5 Flare](https://developers.openai.com/api/docs/models/gpt-image-2.5-flare).
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [Interactions](https://ai.google.dev/gemini-api/docs/interactions), and 19 model pages.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), and [rate limits](https://docs.x.ai/developers/rate-limits).
- [Groq] Sources: the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), [changelog](https://console.groq.com/docs/changelog), [rate limits](https://console.groq.com/docs/rate-limits), five model pages, and ten feature pages.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list), 304 detail endpoints, the [Batch page](https://docs.deepinfra.com/batch/introduction), and five rendered model pages, including [Claude Sonnet 5.5](https://deepinfra.com/anthropic/claude-sonnet-5-5). All 304 records match an index entry.
- [Vertex] Sources: the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), [pricing tables](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), both deprecation pages, and 49 model and feature pages. No record in `vertex.json` changed.
- [VertexAnthropic] Sources: the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), 14 Claude model pages, and the Claude pricing tables. No record in `vertexanthropic.json` changed.

</details>

# 2026-09-30 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 509 records.

## New Models:

- [OpenAI] GPT-6.1 Sol is a new model for complex coding, computer use, and professional work. OpenAI released it on September 29, 2026. OpenAI says that it gives near-Astra performance at a lower cost. The context window holds 1,050,000 tokens, input reaches 922,000 tokens, and output reaches 128,000 tokens. Knowledge extends through April 30, 2026. The model accepts text and images, and it returns text. It supports web search, file search, code interpreter, hosted shell, computer use, image generation as a tool, prompt caching, structured outputs, and tool calls. Reasoning effort accepts low, medium, high, xhigh, and max. The default is medium.

| `gpt-6.1-sol` service | Input | Cached input | Cache writes | Output |
| --- | --- | --- | --- | --- |
| Standard | $2.00 | $0.10 | $2.50 | $10.00 |
| Batch and Flex | $1.00 | $0.05 | $1.25 | $5.00 |
| Fast | $4.00 | $0.20 | $5.00 | $20.00 |

Prices are USD per million tokens, for prompts of 272,000 input tokens or fewer. Above this limit, input and cache prices double and output costs 1.5 times more. Web search costs $10 per 1,000 calls. Regional processing adds 10 percent. The model has the same prices as GPT-6 Sol, except for cached input, which costs half as much.

## Price Changes:

- [DeepInfra] The 15 percent promotion on MiMo-V2.6-Flash ended. The model is back at its list price.

| Model | Previous input / cached / output | Current input / cached / output | Current Batch input / output |
| --- | --- | --- | --- |
| `XiaomiMiMo/MiMo-V2.6-Flash` | $0.119 / $0.00238 / $0.238 | $0.14 / $0.0028 / $0.28 | $0.112 / $0.224 |

Prices are USD per million tokens.

## Deprecated Models:

- [All] No model in the catalog has a new deprecation notice. The five DeepInfra models from the September 29 update still retire on October 1, 2026.

## Retired Models:

- [All] No model in the catalog retired since the September 29 update.

## Other Updates:

- [OpenAI] GPT-6 Astra has a new Ultrafast service tier on the Responses API. It decreases the time between output tokens. Standard-length input costs $60 and output costs $300 per million tokens. The catalog does not show this tier yet.
- [OpenAI] GPT-6 Sol and GPT-6 Luna now support EU data residency with Standard, Flex, and Batch processing. Before, EU data residency worked only with Standard processing. Fast mode is not available with EU data residency for GPT-6 Astra, GPT-6.1 Sol, GPT-6 Sol, and GPT-6 Luna.
- [DeepInfra] Llama 3.3 70B Instruct Turbo now shows an output limit of 16,384 tokens. Before, DeepInfra published no output limit for this model.

## Notes:

### Models that are added but not enabled

- [All] This update adds no disabled record. `vertex/gemini-3.8-flash-cyber` stays off from the September 22 update, because Google serves it behind an allowlist.

### Corrections to earlier updates

- [All] This update corrects no earlier block. Every changed value in this update follows a change at the provider.

### Follow-up work

- [All] The browser extension was unreachable for this run. The run read every source over `curl`, except the Groq pages. The Vertex pricing page still returns all 56 tables to `curl`.
- [Groq] The Groq docs now return `403 Access denied` to `curl`. The run read the model index, the deprecation page, and the changelog through a summary fetch. These summaries match the September 29 values, but they are not byte-level evidence. The rate-limit page and the per-model pages were not read. A later run must read Groq in a browser.
- [OpenAI] The Ultrafast rate for GPT-6 Astra has no declared pricing field. The published rates are $60 input, $6 cached input, $75 cache writes, and $300 output per million tokens. Above 272,000 input tokens, the rates are $120, $12, $150, and $450. The rates stay out of the record until the pricing contract declares an `ultrafast_` service.
- [OpenAI] The pricing page removed its lines about the 10 percent FedRAMP uplift and the 10 percent regional-processing uplift. The model pages still give the 10 percent regional-processing premium, so the records keep `regional_processing_uplift_multiplier: 1.1`.
- [DeepInfra] DeepInfra changed the end timestamps of `deepseek-ai/DeepSeek-Prover-V2-671B` and `deepseek-ai/DeepSeek-V3-0324-Turbo` to September 29, 2026. Earlier, the timestamps were July 16, 2025, and September 2, 2025. Both records were already off. The records keep the 2025 dates, because the new timestamps match the retirement of DeepSeek-V3-0324. DeepInfra also changed their replacement to DeepSeek-V4.1-Flash.
- [DeepInfra] Nine promotions stay active with no published end date. This provider changes promotions often, so its prices need a comparison on every run.
- [Anthropic] The web search page still names no supported models. A later run must read the rendered Tool reference.
- [VertexAnthropic] Claude Sonnet 4.5 on Google Cloud still has a retirement date of "not sooner than September 29, 2026". This date passed, and the model is still listed. The record holds no retirement date.
- [Gemini/Vertex] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash token prices double.
- [All] Earlier unresolved items stay open. They cover source conflicts, historical field gaps, and billing units that the schema cannot hold.

### Schema and catalog changes

- [All] The catalogs grew from 508 to 509 records. This update adds one record and removes none.
- [OpenAI] `gpt-6.1-sol` uses `mode: responses`, `high_context: 272000`, `max_input_tokens: 922000`, and `regional_processing_uplift_multiplier: 1.1`. Its `reasoning_efforts` do not include `none`, because the model page says that `none` and `minimal` are not supported. The `tool_choice` ability applies to the Responses API. Chat Completions does not accept tool calls for this model.
- [OpenAI] `gpt-6.1-sol` takes `code_execution` from the hosted shell and code interpreter tools, and `file_upload` from file search. These are the same abilities as `gpt-6-sol`. The two model pages list the same features and tools.
- [DeepInfra] `XiaomiMiMo/MiMo-V2.6-Flash` changes its token cells and its two `batch_*` cells to the list price. `meta-llama/Llama-3.3-70B-Instruct-Turbo` adds `limits.max_output_tokens: 16384`.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [OpenAI] `gpt-5.4-cyber` shuts down on October 1, 2026. OpenAI now names "the most capable cyber model available to you" as its replacement, instead of `gpt-5.6-cyber`. The catalog never carried `gpt-5.4-cyber`.
- [Gemini] `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, and `veo-3.1-lite-generate-preview` shut down on October 22, 2026. The replacement is `gemini-omni-1.1-flash`. These are video models, so the catalog does not carry them.
- [All] Earlier exclusions stay. They cover the Gemini Live, TTS, and Interactions models, and the Groq Enterprise and speech models. They also cover the xAI Fast and transcription models, and the OpenAI realtime, transcription, and legacy completion models.

### Prices that did not change

- [OpenAI] The pricing page changed only for GPT-6.1 Sol and the Ultrafast table. The other rows in the Standard, Batch, Flex, and Fast tables are identical to the September 29 snapshot. The other 104 model pages are byte-identical, with four exceptions. GPT-5.6 Sol and GPT-6 Astra have new description text. GPT-6 Sol and GPT-6 Luna have new residency text.
- [Anthropic] Every source is identical to the September 29 snapshot, except one link in the release notes.
- [Gemini] The pricing, models, changelog, and Interactions pages, and all 19 model pages, are identical after tag removal. Only the Veo shutdown dates on the deprecation page changed.
- [xAI] Every token, image, service, and tool price is unchanged. The pricing page now calls the provider "SpaceXAI" in two places and lists the two Imagine image models in a new order.
- [Groq] The summary of the model index gives the same prices, context windows, output limits, and rate limits for all four records.
- [Vertex] All 56 pricing tables are identical row for row. The spec tables on all 46 model pages are identical.
- [VertexAnthropic] The Claude index adds a note about third-party terms. The Claude model pages and pricing tables are identical.
- [DeepInfra] The other 301 records match the provider index and detail endpoints on price, limits, tags, and lifecycle.

### Prices that differ from the direct-API catalogs

- [VertexAnthropic] No mirror price changed in this update. The differences from the September 29 update stay.

### Capabilities that differ from the direct-API catalogs

- [VertexAnthropic] No mirror capability changed in this update. The differences from the September 29 update stay.

### Sources and coverage

- [All] This run compared every one of the 508 starting records against a current provider source. The new record has a full source record. A provider match and a passing validator do not establish complete field verification.
- [All] The run compared each fetched page with the September 29 snapshot. Unchanged pages are proven unchanged, not assumed.
- [All] Browser coverage is zero for this run. The extension did not connect.
- [All] Evidence stays under ignored `audits/2026-09-30/`. It holds the fetched sources, the comparison scripts, and the apply script.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/api), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [effort](https://platform.claude.com/docs/en/build-with-claude/effort), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [API overview](https://platform.claude.com/docs/en/api/overview), and [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview).
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), [fast mode](https://developers.openai.com/api/docs/guides/fast-mode), [Ultrafast mode](https://developers.openai.com/api/docs/guides/ultrafast-mode), [image generation guide](https://developers.openai.com/api/docs/guides/image-generation), and 105 model pages, including [GPT-6.1 Sol](https://developers.openai.com/api/docs/models/gpt-6.1-sol).
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [Interactions](https://ai.google.dev/gemini-api/docs/interactions), and 19 model pages.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), and [rate limits](https://docs.x.ai/developers/rate-limits).
- [Groq] Sources: summary fetches of the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), and [changelog](https://console.groq.com/docs/changelog). Direct `curl` requests returned HTTP 403.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list), 303 detail endpoints, and three rendered model pages. All 303 records match an index entry.
- [Vertex] Sources: the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), [pricing tables](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), both deprecation pages, and 49 model and feature pages. No record in `vertex.json` changed.
- [VertexAnthropic] Sources: the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), 14 Claude model pages, the web search page, and the Claude pricing tables. No record in `vertexanthropic.json` changed.

</details>

# 2026-09-29 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 508 records.

## New Models:

- [Anthropic] Claude Sonnet 5.5 is the new Sonnet model for coding, agents, and professional work. Anthropic released it on September 28, 2026. It has the same prices as Claude Sonnet 5. The context window holds 1,000,000 tokens, and output reaches 128,000 tokens. Adaptive thinking is on by default. Effort accepts low, medium, high, xhigh, and max, and the default is high. Knowledge extends through June 2026. The model accepts text, images, and PDF files, and it returns text. It supports computer use, web search, code execution, prompt caching, structured outputs, and tool calls.

| `claude-sonnet-5-5` service | Input | Cached input | Output |
| --- | --- | --- | --- |
| Standard | $2.00 | $0.20 | $10.00 |
| Batch | $1.00 | $0.10 | $5.00 |

Prices are USD per million tokens. Five-minute cache writes cost $2.50 and one-hour cache writes cost $4. Forced tool use returns an error, so only automatic tool choice works. On the Claude API, computer use accepts only the `computer_toolset_20260801` toolset. Fast mode is not available for this model.

- [VertexAnthropic] Claude Sonnet 5.5 on Google Cloud is generally available. Standard input costs $2 and output costs $10 per million tokens. Cache reads cost $0.20. Five-minute cache writes cost $2.50, and one-hour cache writes cost $4. Batch input costs $1 and Batch output costs $5. The context window holds 1,000,000 tokens, and output reaches 128,000 tokens. It runs on the global endpoint and in the United States and Europe.

- [DeepInfra] Claude Opus 5.5 is now available on DeepInfra. Input costs $4 and output costs $20 per million tokens. Cached input costs $0.20. Batch input costs $3.20 and Batch output costs $16. The context window holds 1,000,000 tokens. The model accepts text and images, and it returns text. It supports reasoning, tool calls, structured outputs, and prompt caching.

- [DeepInfra] Hy4-preview is a new text model from Tencent. Input costs $0.834 and output costs $2.501 per million tokens. Cached input costs $0.042. Batch input costs $0.6672 and Batch output costs $2.0008. The context window holds 1,048,576 tokens, and output reaches 131,072 tokens. It supports reasoning, tool calls, structured outputs, and prompt caching.

## Price Changes:

- [xAI] The File Attachments tool (`attachment_search`) now costs $5 per 1,000 calls. The earlier price was $10. This change affects all eight xAI records that carry this tool price.

- [DeepInfra] Four models changed price. One new promotion started, and one model gained new service tiers.

| Model | Previous input / cached / output | Current input / cached / output | Current Batch input / output |
| --- | --- | --- | --- |
| `nvidia/NVIDIA-Nemotron-3.5-Lightning` | $0.08 / $0.04 / $0.20 | $0.06 / $0.03 / $0.16 | $0.048 / $0.128 |
| `XiaomiMiMo/MiMo-V2.6-Flash` | $0.14 / $0.0028 / $0.28 | $0.119 / $0.00238 / $0.238 | $0.0952 / $0.1904 |
| `XiaomiMiMo/MiMo-V2.6-Pro` | $0.435 / $0.0036 / $0.87 | $0.43 / $0.0036 / $0.87 | $0.344 / $0.696 |

Prices are USD per million tokens. MiMo-V2.6-Flash has a 15 percent promotion with no published end date. Nemotron 3.5 Lightning has a lower list price.

- [DeepInfra] Qwen3.8-27B now offers Priority and Flex service. Priority costs $0.225 input, $0.05625 cached input, and $2.8125 output per million tokens. Flex costs $0.12 input, $0.03 cached input, and $1.50 output. These prices include the current 25 percent promotion. Standard prices do not change.

## Deprecated Models:

- [DeepInfra] Five models retire on October 1, 2026. They stay available until that date, and their prices do not change.

| Model | Replacement |
| --- | --- |
| `Qwen/Qwen3.5-122B-A10B` | `Qwen/Qwen3.5-397B-A17B` |
| `google/gemma-4-E4B-it` | `google/gemma-4-31B-it-turbo` |
| `meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8` | `google/gemma-4-31B-it-turbo` |
| `stepfun-ai/Step-3.7-Flash` | `XiaomiMiMo/MiMo-V2.6-Flash` |
| `zai-org/GLM-5.1` | `zai-org/GLM-5.3` |

## Retired Models:

- [DeepInfra] MiMo-V2.5 and MiMo-V2.5-Pro retire today, September 29, 2026. The September 23 update announced this date. Use MiMo-V2.6-Flash and MiMo-V2.6-Pro instead. The catalog now disables both models.
- [DeepInfra] DeepSeek-V3-0324 and Kimi-K2.7-Code also retire today. DeepInfra gives low usage as the reason. The replacements are DeepSeek-V4.1-Flash and Kimi-K3. DeepInfra announced these two retirements after the September 23 update. The catalog now disables both models.

## Other Updates:

- [DeepInfra] NVIDIA Nemotron 3 Ultra no longer accepts image input. DeepInfra removed the multimodal label from the model. The model now accepts text only. Prices do not change.
- [DeepInfra] Inkling now supports structured outputs.
- [DeepInfra] Two models have lower output limits. MiniMax-M3 now returns at most 131,072 tokens, down from 512,000. Nemotron 3.5 Lightning now returns at most 32,768 tokens, down from 131,072.
- [Groq] Qwen 3.8 27B now shows a context window of 131,072 tokens. The earlier value was 131,042.
- [OpenAI] The deprecation page now names GPT Image 2.5 Sunburst and GPT Image 2.5 Flare as the replacements for `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, and `chatgpt-image-latest`. The earlier replacement was GPT Image 2. The shutdown dates do not change.
- [OpenAI] On September 25, OpenAI corrected an image-encoding fault in GPT-6 Sol and GPT-6 Luna. The fault decreased the quality of image understanding. OpenAI recommends a new evaluation for workloads that use image input.
- [Anthropic] Since September 24, Anthropic bills some refusals that occur before any output. This applies to the `bio`, `frontier_llm`, and `reasoning_extraction` categories. These refusals cost the same as other requests to the same model.

## Notes:

### Models that are added but not enabled

- [All] This update adds no disabled record. `vertex/gemini-3.8-flash-cyber` stays off from the September 22 update, because Google serves it behind an allowlist.

### Corrections to earlier updates

- [All] This update corrects no earlier block. Every changed value in this update follows a change at the provider.

### Follow-up work

- [All] The browser extension was unreachable for this run. Every source was read over `curl`. The Vertex pricing page still returns all 56 tables to `curl`.
- [Anthropic] The web search page still names no supported models. The Tool reference page, including its embedded page data, holds no per-model list. The Claude Sonnet 5.5 record carries web search on the same evidence as Claude Opus 5.5. Google Cloud's web search page lists both models. A later run must read the rendered Tool reference.
- [VertexAnthropic] Google's $10 web search price table still names only earlier Claude models. It does not name Claude Sonnet 5.5, so its search price stays unknown.
- [VertexAnthropic] Google gives Claude Sonnet 4.5 on Google Cloud a retirement date of "not sooner than September 29, 2026". This date is not firm, so the record holds no retirement date. Claude Haiku 4.5 has the same kind of date, October 15, 2026, on both Anthropic and Google Cloud.
- [Anthropic] Claude Sonnet 5.5 retires "not sooner than September 28, 2027". This date is not firm, so the record holds no retirement date. The same applies to the Google Cloud record.
- [DeepInfra] DeepSeek-V3-0324 and Kimi-K2.7-Code stop late on September 29 UTC, at 23:40 and 23:36. The model pages say that requests still work until then. The catalog disables records on the retirement date, so both records are off for the full day.
- [DeepInfra] The Claude Opus 5.5 index entry gives no cache-write rate and no output limit. Those cells stay empty.
- [DeepInfra] DeepInfra publishes no description for Hy4-preview. The record has no description.
- [DeepInfra] The MiMo-V2.6-Flash promotion joins nine earlier promotions that have no published end date. This provider changes promotions often, so its prices need a check on every run.
- [DeepInfra] The Batch documentation moved to [docs.deepinfra.com/batch/introduction](https://docs.deepinfra.com/batch/introduction). It still gives a 20 percent discount.
- [Anthropic] The catalog cannot record which refusal categories are billed.
- [Gemini/Vertex] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash token prices double.
- [All] Earlier unresolved items stay open. They cover source conflicts, historical field gaps, and billing units that the schema cannot hold.

### Schema and catalog changes

- [All] The catalogs grew from 504 to 508 records. This update adds four records and removes none.
- [Anthropic] `claude-sonnet-5-5` uses `inference_geo_us_multiplier: 1.1`, `tool_use_system_prompt_tokens: 286`, and `min_cacheable_prompt_tokens: 512`. It has no `fast_mode_*` cells. The `tool_choice` ability covers automatic tool choice only.
- [VertexAnthropic] `claude-sonnet-5-5` sets `web_search_per_thousand_calls` to null and keeps the `web_search` ability. It uses the global-endpoint quota: `rpm: 2500` and `tpm: 25000000`.
- [DeepInfra] Four records set `isEnabled: false`: the two MiMo V2.5 records, `deepseek-ai/DeepSeek-V3-0324`, and `moonshotai/Kimi-K2.7-Code`. The last two also set `deprecated: true`, `deprecated_reason`, and `retirement_date: "2026-09-29"`.
- [DeepInfra] Five records set `deprecated: true`, `deprecated_reason`, and `retirement_date: "2026-10-01"`. They keep `isEnabled: true`, because the date is in the future. DeepInfra publishes no announcement date, so `deprecated_date` stays empty.
- [DeepInfra] `Qwen/Qwen3.8-27B` adds `priority_*` and `flex_*` token cells. Their `caching_tokens` cells are null, because DeepInfra publishes no cache-write rate for this model.
- [DeepInfra] `nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B` removes `image` from `modalities.input` and removes `vision`. `thinkingmachines/Inkling` adds `structured_outputs`.
- [xAI] Eight records change `file_attachments_per_thousand_calls` from 10 to 5.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [Gemini] Gemini 3.8 Flash TTS and Gemini 3.8 Flash-Lite TTS return audio only.
- [Gemini] The Antigravity agent now uses the ID `antigravity-preview-09-2026`. It answers only on the Interactions API.
- [Vertex] Gemini 3.8 Live is generally available on the Live API. The Live API is a WebSocket interface, and the model returns audio.
- [Vertex] Muse Spark 1.3 from Meta is in Preview. Google publishes no price for it, and access needs a request to an account manager.
- [DeepInfra] Ming-Image-0.1-Design and Ming-Image-0.1-Design-Layer generate images. DeepInfra is not an allowed image-generation provider. DeepInfra also bills these models per image unit, which the catalog cannot map to one image.
- [DeepInfra] `nvidia/Nemotron-3-Diarization` is a speaker-diarization model. It bills per input second, and its mode is outside the accepted list. It replaces the preview model that the September 23 update named.
- [OpenAI] Sora 2 and Sora 2 Pro shut down on September 24, 2026. OpenAI removed them from the model index and the pricing page. The catalog never carried them.
- [All] Earlier exclusions stay. They cover the Gemini Live and Interactions models and the Groq Enterprise and speech models. They also cover the xAI Fast and transcription models, and the OpenAI realtime, transcription, and legacy completion models.

### Prices that did not change

- [Anthropic] A scripted comparison covered 214 price cells in the standard, Batch, and Fast-mode tables for all 26 records. Every cell matched. The Claude Sonnet 5 footnote confirms that $2 and $10 is now its standard price.
- [OpenAI] A scripted comparison covered 824 price cells in the Standard, Batch, Flex, and Fast tables. Every cell matched. All 102 model pages are byte-identical to earlier snapshots, except the Sora pages.
- [Gemini] A scripted comparison covered 195 price cells. The only differences are the 15 known parser gaps from September 22. The pricing page adds only the two TTS models.
- [xAI] Every token, image, service, and other tool price is unchanged. The model index lists the same models in a new order.
- [Groq] The deprecation page and the changelog are byte-identical to the September 23 snapshots. Prices, output limits, and rate limits of all four records are unchanged.
- [Vertex] The 56 pricing tables hold no new price for an existing record. The only new rows are Claude Sonnet 5.5 and Gemini 3.8 Live. The spec tables on all 46 earlier model pages are unchanged.
- [DeepInfra] The other 285 existing records match the provider index on price, limits, tags, and lifecycle.

### Prices that differ from the direct-API catalogs

- [VertexAnthropic] Claude Sonnet 5.5 has the same standard, cache, and Batch prices as the direct Anthropic record. This is different from Claude Opus 5.5, whose Google Cloud Batch price is higher.
- [VertexAnthropic] Google's $10 web search table does not name Claude Sonnet 5.5, so its search price stays unknown. The direct Anthropic record carries $10 per 1,000 searches.
- [VertexAnthropic] Regional endpoints cost $2.20 input and $11 output per million tokens. The catalog records the global prices, as it does for the other Claude records.
- [DeepInfra] DeepInfra's Claude Opus 5.5 has the same standard prices as the direct Anthropic record. Its Batch price is 20 percent off, not 50 percent off. DeepInfra publishes no cache-write price.

### Capabilities that differ from the direct-API catalogs

- [VertexAnthropic] Claude Sonnet 5.5 on Google Cloud lists computer use, web search, batch predictions, prompt caching, function calling, count tokens, and the memory tool. It does not list code execution, file upload, structured outputs, or reasoning, so the record omits them. The direct Anthropic record carries all four.
- [VertexAnthropic] Google's page lists PDF input, which the record keeps. Both catalogs record text, image, and document input with text output.

### Sources and coverage

- [All] This run compared every one of the 504 starting records against a current provider source. The four additions have full source records. A provider match and a passing validator do not establish complete field verification.
- [All] The run compared each fetched page with the snapshots from September 22 and September 23. Unchanged pages are proven unchanged, not assumed.
- [All] Browser coverage is zero for this run. The extension did not connect. Every source, including the Vertex pricing tables, came from `curl`.
- [All] A second pass fetched the 37 core sources again after the catalog edits. The text, the prices, and the DeepInfra index were identical to the first pass.
- [All] Evidence stays under ignored `audits/2026-09-29/`. It holds the fetched sources, the comparison scripts, and the apply scripts.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Sources: the [release notes](https://platform.claude.com/docs/en/release-notes/api), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [effort](https://platform.claude.com/docs/en/build-with-claude/effort), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), and the [Claude Sonnet 5.5 page](https://platform.claude.com/docs/en/models/sonnet-5-5/overview). The [code execution](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool), [computer use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool), and [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) pages list `claude-sonnet-5-5` as a supported model.
- [OpenAI] Sources: the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), [image generation guide](https://developers.openai.com/api/docs/guides/image-generation), and 104 model pages.
- [Gemini] Sources: the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [Interactions](https://ai.google.dev/gemini-api/docs/interactions), and 19 model pages.
- [xAI] Sources: the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing) in Markdown and HTML, and [rate limits](https://docs.x.ai/developers/rate-limits). Both pricing formats show $5 per 1,000 File Attachments calls.
- [Groq] Sources: the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), [changelog](https://console.groq.com/docs/changelog), [rate limits](https://console.groq.com/docs/rate-limits), five model pages, and ten capability and service pages. [Groq pricing](https://groq.com/pricing) still redirects to a homepage without prices.
- [DeepInfra] Sources: the [unfiltered index](https://api.deepinfra.com/models/list), 306 detail endpoints, 11 rendered model pages, and the [Batch documentation](https://docs.deepinfra.com/batch/introduction). All 301 starting records match an index entry.
- [Vertex] Sources: the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), [pricing tables](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), both deprecation pages, 46 model pages, the [Gemini 3.8 Live page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/3-8-live), and the [Muse Spark 1.3 page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/meta/muse-spark-1-3). No record in `vertex.json` changed.
- [VertexAnthropic] Sources: the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), 14 Claude model pages including [Claude Sonnet 5.5](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/sonnet-5-5), the [web search page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/web-search), and the three Claude pricing tables.

</details>

# 2026-09-23 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 504 records.

## New Models:

- [Anthropic] Claude Opus 5.5 is the new flagship model for long-running agentic coding and knowledge work. Input costs $4 and output costs $20 per million tokens. Cache reads cost $0.20, which is 5 percent of the input price. The context window holds 1,000,000 tokens, and output reaches 128,000 tokens. Adaptive thinking is always on and cannot be turned off. Effort accepts low, medium, high, xhigh, and max, and the default is medium. Knowledge extends through June 2026. The model accepts text, images, and PDF files, and it returns text. It supports computer use, web search, code execution, prompt caching, structured outputs, and tool calls. Forced tool use returns an error, so only automatic tool choice works.

| `claude-opus-5-5` service | Input | Output |
| --- | --- | --- |
| Standard | $4.00 | $20.00 |
| Batch | $2.00 | $10.00 |
| Fast mode | $8.00 | $40.00 |

Prices are USD per million tokens. Five-minute cache writes cost $5 and one-hour cache writes cost $8. Fast mode is a research preview on the Claude API only.

- [VertexAnthropic] Claude Opus 5.5 on Google Cloud reached general availability on September 22, 2026. Standard input costs $4 and output costs $20 per million tokens. Cache reads cost $0.20. Five-minute cache writes cost $5, and one-hour cache writes cost $8. Batch input costs $2.50 and Batch output costs $12.50. The context window holds 1,000,000 tokens, and output reaches 128,000 tokens. It runs on the global endpoint and in the United States and Europe.

- [OpenAI] GPT-6 Sol and GPT-6 Luna are two new reasoning models. Both accept text and images and return text. Both hold 1,050,000 tokens of context, accept at most 922,000 input tokens, and return at most 128,000 tokens. Effort accepts none, low, medium, high, xhigh, and max, and the default is medium. Sol's knowledge extends through April 20, 2026. Luna's knowledge extends through May 18, 2026.

| Model | Input / cached / cache write / output | Above 272,000 input tokens |
| --- | --- | --- |
| `gpt-6-sol` | $2.00 / $0.20 / $2.50 / $10.00 | $4.00 / $0.40 / $5.00 / $15.00 |
| `gpt-6-luna` | $0.10 / $0.01 / $0.125 / $0.50 | $0.20 / $0.02 / $0.25 / $0.75 |

Prices are USD per million tokens. A prompt above 272,000 input tokens costs the higher price for the whole request. Batch and Flex cost half the standard price. Fast mode costs twice the standard price. Both models support web search, file search, code execution, computer use, image generation, and tool calls through the Responses API.

- [DeepInfra] MiMo-V2.6-Flash and MiMo-V2.6-Pro are two new omnimodal models from Xiaomi. Both accept text, images, video, and audio, and both return text. Both hold 1,048,576 tokens of context. Both support reasoning, tool calls, structured outputs, and prompt caching.

| Model | Input / cached / output | Batch input / output |
| --- | --- | --- |
| `XiaomiMiMo/MiMo-V2.6-Flash` | $0.14 / $0.0028 / $0.28 | $0.112 / $0.224 |
| `XiaomiMiMo/MiMo-V2.6-Pro` | $0.435 / $0.0036 / $0.87 | $0.348 / $0.696 |

Prices are USD per million tokens.

## Price Changes:

- [DeepInfra] GLM-5.3 costs less. Its list price fell, and its promotion grew from 25 percent to 37.5 percent.

| `zai-org/GLM-5.3` rate | Previous | Current |
| --- | --- | --- |
| Standard input / output | $0.90 / $3.00 | $0.5625 / $2.50 |
| Standard cached input | $0.15 | $0.125 |
| Batch and Flex input / output | $0.72 / $2.40 | $0.45 / $2.00 |
| Flex cached input | $0.12 | $0.10 |

Prices are USD per million tokens. This model also changed price on September 22. No other model changed price. Scripted checks compared every published price cell against the catalog and found no other difference.

## Deprecated Models:

- [DeepInfra] MiMo-V2.5 and MiMo-V2.5-Pro retire on September 29, 2026. DeepInfra names MiMo-V2.6-Flash and MiMo-V2.6-Pro as their replacements. Both models stay available until that date, and their prices do not change.

## Retired Models:

- [All] No model retired in this update.

## Other Updates:

- [Gemini] Google now limits access to the Gemini 2.5 models. Only projects that used them in the past can call them. Google states that these models are not deprecated and stay available through the API until further notice. New projects must use Gemini 3.5 Flash-Lite or Gemini 3.8 Flash. The catalog keeps all five Gemini 2.5 records available.
- [xAI] The X Search price table now shows $5 per 1,000 posts and $10 per 1,000 profiles. The warning banner is gone. This matches the prices that the September 22 update recorded.
- [OpenAI] `gpt-audio-1.5`, `gpt-audio`, and `gpt-audio-mini` are now disabled. These models answer only when a request contains audio or asks for audio output. A text-only chat request returns an error. Prices and limits do not change.

## Notes:

### Models that are added but not enabled

- [All] This update adds no disabled record. `vertex/gemini-3.8-flash-cyber` stays off from the September 22 update, because Google serves it behind an allowlist.

### Corrections to earlier updates

- [OpenAI] The 2026-09-11 update added `gpt-audio-1.5`, `gpt-audio`, and `gpt-audio-mini` as enabled records. The catalog accepts text or image output only, and these models return audio. OpenAI rejects a text-only request to them with `400 This model requires that either input content or output modality contain audio`. This update disables the three records.

### Follow-up work

- [Anthropic] The web search page names no supported models. It points to the Tool reference, whose Markdown holds no per-model table. Every example on the page runs web search on `claude-opus-5-5`, and Google Cloud's mirror of the same feature lists the model. The record carries web search on that evidence. A later run must read the rendered Tool reference.
- [All] The browser extension was unreachable for this run. Every source was read over `curl`. The Vertex pricing page now returns its 56 tables to `curl`, and their contents match the browser read from September 22.
- [DeepInfra] The provider index publishes one end timestamp for a deprecated model and no announcement date. The two MiMo records carry a retirement date and no deprecation date.
- [Anthropic] Claude Opus 5.5 retires "not sooner than September 22, 2027". This date is not firm, so the record holds no retirement date. The same applies to the Google Cloud record.
- [Gemini] The Gemini 2.5 access limit has no published end date and no model list beyond "the 2.5 models". The catalog cannot record a per-account access rule.
- [Groq] The tool guides link to [Groq pricing](https://groq.com/pricing), which still redirects to a homepage without prices. Browser-search and code-execution charges stay unverified.
- [DeepInfra] Nine promotions stay active with no published end date. The September 22 update lists them. GLM-5.3 now runs at 37.5 percent instead of 25 percent. This provider changed one promotion twice in two days, so its prices need a check on every run.
- [Gemini/Vertex] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash token prices double.
- [OpenAI] OpenAI's docs do not state the text-only error. Public developer reports on the same audio family show it. This run had no API key and did not reproduce it.
- [All] Earlier unresolved items stay open. They cover source conflicts, historical field gaps, and billing units that the schema cannot hold.

### Schema and catalog changes

- [All] The catalogs grew from 498 to 504 records. This update adds six records and removes none.
- [Anthropic] `claude-opus-5-5` uses `inference_geo_us_multiplier: 1.1` and the full `fast_mode_*` set. Its fast cache cells are $10 for five minutes, $16 for one hour, and $0.40 for a read. These follow the published 1.25x, 2x, and 0.05x multipliers on the $8 fast input price.
- [Anthropic] The record uses `tool_use_system_prompt_tokens: 286` and `min_cacheable_prompt_tokens: 512`. The `tool_choice` ability covers automatic tool choice only, because forced tool use returns an error.
- [OpenAI] Both new records use `high_context: 272000`, `max_input_tokens: 922000`, and `regional_processing_uplift_multiplier: 1.1`. Their `reasoning_efforts` include `none`, which GPT-6 Astra does not accept.
- [VertexAnthropic] `claude-opus-5-5` sets `web_search_per_thousand_calls` to null and keeps the `web_search` ability. Seven other Claude records already use this shape.
- [DeepInfra] The two MiMo V2.5 records set `deprecated: true` and `retirement_date: "2026-09-29"`. They keep `isEnabled: true`, because the date is in the future.
- [OpenAI] `gpt-audio-1.5`, `gpt-audio`, and `gpt-audio-mini` set `isEnabled: false`. They keep their prices, limits, and lifecycle fields. The update-models skill now disables every record whose output includes audio.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [DeepInfra] `nvidia/Nemotron-3-Diarization-preview` is a speaker-diarization model. It bills per input second, and its mode is outside the accepted list.
- [All] Earlier exclusions stay. They cover the Gemini Live and Interactions models and the Groq Enterprise and speech models. They also cover the xAI Fast and transcription models, and the OpenAI realtime, transcription, and legacy completion models.

### Prices that did not change

- [OpenAI] A scripted check compared 824 price cells across the Standard, Batch, Flex, and Fast tables. Every cell matched, including the 64 new cells for Sol and Luna. The index and the deprecation page are unchanged.
- [Anthropic] A scripted check compared 210 price cells across the standard, Batch, and Fast-mode tables for all 25 records. Every cell matched.
- [Gemini] Model IDs and every published price are identical to the September 22 snapshot. Only the access note changed.
- [xAI] Every token, tool, image, and service price is unchanged. The model index lists the same eight text and image models.
- [Groq] The model index and the deprecation page are byte-identical to the September 22 snapshot. All four records keep their values.
- [Vertex] The 56 rendered pricing tables hold no new price for an existing record. Claude Opus 5.5 supplied the only new rows.
- [DeepInfra] The other 297 existing records match the provider index on price, limits, tags, and lifecycle.

### Prices that differ from the direct-API catalogs

- [VertexAnthropic] Claude Opus 5.5 keeps the same standard and cache prices as the direct Anthropic record. Batch differs: Google charges $2.50 input and $12.50 output per million tokens, while Anthropic charges $2 and $10.
- [VertexAnthropic] Google publishes no fast-mode price for Claude Opus 5.5. Anthropic sells fast mode on its own API only, at $8 input and $40 output per million tokens.
- [VertexAnthropic] Google's $10 web-search table does not name Claude Opus 5.5, so its search rate stays unknown. The direct Anthropic record carries $10 per 1,000 searches.
- [VertexAnthropic] Regional endpoints cost $4.40 input and $22 output per million tokens. The catalog records the global prices, as it does for the other Claude records.

### Capabilities that differ from the direct-API catalogs

- [VertexAnthropic] Claude Opus 5.5 on Google Cloud lists computer use, web search, batch predictions, prompt caching, function calling, count tokens, and the memory tool. It does not list code execution, file upload, structured outputs, or reasoning, so the record omits them. The direct Anthropic record carries all four.
- [VertexAnthropic] Google's page lists PDF input, which the record keeps. Both catalogs record text, image, and document input with text output.

### Sources and coverage

- [All] This run compared every one of the 498 starting records against a current provider source. Six additions have full source records. A provider match and a passing validator do not establish complete field verification.
- [All] The September 22 run saved page snapshots. This run fetched the same pages and compared them, so unchanged pages are proven unchanged, not assumed.
- [All] Browser coverage is zero for this run. The extension did not connect. Every source, including the Vertex pricing tables, came from `curl`.
- [All] Evidence stays under ignored `audits/2026-09-23/` and `audits/verify/`. It holds the fetched sources, the comparison scripts, and the apply scripts.
- [All] A second pass re-fetched every source and re-checked all 34 changed records field by field. It compared 990 DeepInfra cells, 824 OpenAI cells, 168 xAI cells, and every changed Anthropic, Vertex, and Groq value. The pass found one stale price, which this update corrects.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Checks covered the [release notes](https://platform.claude.com/docs/en/release-notes/overview), [models overview](https://platform.claude.com/docs/en/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode), [effort](https://platform.claude.com/docs/en/build-with-claude/effort), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), and the [Claude Opus 5.5 page](https://platform.claude.com/docs/en/models/opus-5-5/overview). The code-execution page lists `claude-opus-5-5` in its supported models.
- [OpenAI] Checks covered the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), and the [Sol](https://developers.openai.com/api/docs/models/gpt-6-sol) and [Luna](https://developers.openai.com/api/docs/models/gpt-6-luna) model pages. The web-search fee applies to all models at $10 per 1,000 calls. The [GPT-Audio-1.5](https://developers.openai.com/api/docs/models/gpt-audio-1.5), [GPT-Audio](https://developers.openai.com/api/docs/models/gpt-audio), and [GPT-Audio Mini](https://developers.openai.com/api/docs/models/gpt-audio-mini) pages and the [audio in Chat Completions guide](https://developers.openai.com/api/docs/guides/audio-chat-completions) describe these as audio models. Every example sends audio input or `modalities: ["text", "audio"]`.
- [Gemini] Checks covered the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), and [deprecations](https://ai.google.dev/gemini-api/docs/deprecations). No model ID and no price changed.
- [xAI] Checks covered the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), and [pricing](https://docs.x.ai/developers/pricing). The feed has no entry after Grok 4.7.
- [Groq] Checks covered the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), and the [changelog](https://console.groq.com/docs/changelog). All three pages are unchanged.
- [DeepInfra] All 299 starting records match the [unfiltered index](https://api.deepinfra.com/models/list). A field-level comparison against the September 22 index found two changed records and three new models. Two detail endpoints supplied output limits.
- [Vertex] Checks covered the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes) and the [pricing tables](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing). The only entry since September 22 is Claude Opus 5.5 in Model Garden. No record in `vertex.json` changed.
- [VertexAnthropic] Checks covered the [Claude Opus 5.5 page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/opus-5-5), the [Claude index](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), the [web search page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/web-search), and the three Claude pricing tables.

</details>

# 2026-09-22 TARS MODEL UPDATE

This update covers all eight catalogs. The catalogs now contain 498 records.

## New Models:

- [xAI] Grok 4.7 is SpaceXAI's new frontier model for coding, agentic tasks, and knowledge work. It accepts text and images. It returns text. The context window holds 500,000 tokens. Reasoning effort accepts low, medium, high, and xhigh. The default is high. Knowledge extends through May 2026.

| `grok-4.7` price | Below 200,000 prompt tokens | 200,000 prompt tokens and above |
| --- | --- | --- |
| Input | $2.00 | $4.00 |
| Cached input | $0.50 | $1.00 |
| Output | $6.00 | $12.00 |

Prices are USD per million tokens. A request that reaches 200,000 prompt tokens costs the higher price for every token in that request. The US regional endpoint costs 1.1 times these prices. The Batch API does not accept this model. The model supports web search, X Search, code execution, file upload, prompt caching, structured outputs, and tool calls.

- [DeepInfra] Qwen3.8-Flash is a fast, low-cost text model. Input costs $0.113 per million tokens. Cached input costs $0.0141, and output costs $0.382. The context window holds 1,000,000 tokens. Output reaches 131,072 tokens. One flat price applies across the whole window. The model supports tool calls, structured outputs, and prompt caching.

## Price Changes:

- [DeepInfra] Five models changed price. Promotions started on three models. One promotion decreased, and one promotion ended.

| Model | Previous input / output | Current input / output | Previous / current cached input |
| --- | --- | --- | --- |
| `Qwen/Qwen3.8-27B` | $0.40 / $3.00 | $0.15 / $1.875 | $0.04 / $0.0375 |
| `deepseek-ai/DeepSeek-V4.1-Flash` | $0.20 / $0.60 | $0.14 / $0.42 | $0.006 / $0.0042 |
| `tencent/Hy3` | $0.105 / $0.435 | $0.13 / $0.53 | $0.02625 / $0.033 |
| `zai-org/GLM-5.2` | $0.4875 / $1.56 | $0.5625 / $1.80 | $0.091 / $0.105 |
| `zai-org/GLM-5.3` | $1.20 / $4.00 | $0.90 / $3.00 | $0.12 / $0.15 |

Prices are USD per million tokens. Batch prices stay 20 percent below the standard prices. Flex and Priority prices moved with the standard prices. Hy3 lost its 25 percent promotion, but its list price also decreased.

- [xAI] X Search changed its billing unit on September 21, 2026 at noon Pacific time. Fetched posts now cost $5 per 1,000. Fetched user profiles now cost $10 per 1,000. The earlier price of $5 per 1,000 calls no longer applies. Every post that a search or a thread fetch returns counts. Parent posts and quoted posts also count. This change affects all seven xAI text models.

- [OpenAI] Five image models now carry their published Batch prices. These prices are not new. Earlier updates did not record them.

| Model | Batch text input / cached / output | Batch image input / cached / output |
| --- | --- | --- |
| `gpt-image-2` | $2.50 / $0.625 / none | $4.00 / $1.00 / $15.00 |
| `gpt-image-1.5` | $2.50 / $0.63 / $5.00 | $4.00 / $1.00 / $16.00 |
| `chatgpt-image-latest` | $2.50 / $0.63 / $5.00 | $4.00 / $1.00 / $16.00 |
| `gpt-image-1` | $2.50 / $0.63 / none | $5.00 / $1.25 / $20.00 |
| `gpt-image-1-mini` | $1.00 / $0.10 / none | $1.25 / $0.13 / $4.00 |

Prices are USD per million tokens. "None" means that OpenAI publishes no rate for that cell.

## Deprecated Models:

- [Vertex] Gemini 2.5 Flash Image now retires on March 15, 2027. The earlier date was October 2, 2026. Google names Gemini 3.1 Flash-Lite Image as the replacement. This model stays off under the image-generation policy.

## Retired Models:

- [Groq] Qwen 3.6 27B shut down on September 14, 2026. Groq announced the replacement as `qwen/qwen3.8-27b`. The successor keeps the same 131K context window, thinking and instruct modes, tunable reasoning effort, tool use, and JSON mode. Groq no longer lists Qwen 3.6 27B on its supported-models page, so this update removes the record. The shutdown applies to free and developer-tier usage. Enterprise customers with a committed-spend contract keep access.
- [Groq] `groq/compound` and `groq/compound-mini` shut down on September 21, 2026. Groq names no replacement. Both systems were already outside the catalog.

## Other Updates:

- [Vertex] Grok 4.6 reached general availability. It runs on the global endpoint and the US multi-region endpoint. Its prices, context window, and abilities did not change.
- [VertexAnthropic] The Claude Opus 4.1 web-search price is now unknown. Google's table of $10 per 1,000 searches no longer names this model. The web-search feature page still lists the model, so the ability stays.
- [DeepInfra] Qwen3.8-27B now accepts video input, with text and images. Hy3 now runs at fp4 precision instead of fp8. Both models also changed price, as the table above shows.
- [xAI] Three image models now carry their 1.5K output prices. Imagine Image 2.0 costs $0.05 at low quality and $0.07 at medium quality. `grok-imagine-image-quality` costs $0.06. All three models stay off under the image-generation policy.

## Notes:

### Models that are added but not enabled

- [Vertex] `gemini-3.8-flash-cyber` is a post-training version of Gemini 3.8 Flash for cybersecurity work. Google serves it at general availability behind an allowlist, so the record stays off. Standard input costs $1.50 and output costs $7.50 per million tokens. Cached input costs $0.15. Priority costs $2.70 input and $13.50 output. Flex costs $0.75 input and $3.75 output. Outside the global endpoint, prices rise by a factor of 1.1. The context window holds 1,048,576 tokens, and output reaches 65,536 tokens. It accepts text, image, audio, and video input, and returns text. It supports thinking, system instructions, structured outputs, and context caching. It does not support function calling, grounding, code execution, URL context, or computer use.

### Corrections to earlier updates

- [OpenAI] The September 14 update did not record the Batch prices for the five image models above. OpenAI published the same prices on that date. The catalog now carries them.
- [xAI] The September 14 image table listed only 1K and 2K sizes. The rendered pricing page also publishes a 1.5K size for two models. The catalog now carries those three prices. This update cannot establish whether the 1.5K rows existed on September 14.
- [Vertex] The September 14 replacement text for Gemini 2.5 Flash Image named a retired preview model. Google now names Gemini 3.1 Flash-Lite Image. The record carries the current name.

### Follow-up work

- [Groq] The tool guides link to [Groq pricing](https://groq.com/pricing), which still redirects to a homepage without prices. Browser-search and code-execution charges for the GPT OSS models stay unverified.
- [Groq] The tool overview marks built-in tools unsupported for Safeguard. The browser-search guide lists Safeguard as supported. The code-execution guide does not. The record keeps `web_search` and omits `code_execution`, as in earlier updates.
- [Groq] Safeguard appears in the reasoning supported-models table, but the reasoning guide gives effort levels only for GPT-OSS 20B and 120B. The record holds no reasoning settings for Safeguard.
- [VertexAnthropic] Claude Opus 4.1 no longer appears anywhere on the Vertex pricing page. It held a full price table on September 14. Its model page is still live and still shows general availability. Under the catalog rules, a missing table alone does not establish that a model has no price. The record and its prices stay. A later run must resolve this.
- [Vertex] Gemini 3.8 Flash Cyber has conflicting Batch evidence. The pricing table groups it under "Flex/Batch". Its model page states that batch inference is not supported. The record carries Flex prices only.
- [xAI] The tool table still prints $5 per 1,000 X Search calls. The dated notice above the table states that post and profile prices replaced that rate. The catalog follows the notice, because the stated time has passed.
- [Gemini] Gemini 2.5 Computer Use Preview publishes prices above 200,000 input tokens. Its input limit is 128,000 tokens, so a request cannot reach that threshold. The catalog records no long-context price.
- [Vertex] Gemini 3.1 Flash-Lite Image now shows "June 28, 2027 or later". This date is not firm, so the record holds no retirement date.
- [DeepInfra] Nine promotions are active, and none has a published end date. They cover `Qwen/Qwen3.8-27B` at 25 percent, `deepseek-ai/DeepSeek-V4.1-Flash` at 30 percent, `zai-org/GLM-5.2` at 25 percent, and `zai-org/GLM-5.3` at 25 percent. They also cover `zai-org/GLM-5.3-Flash` at 50 percent, `XiaomiMiMo/MiMo-V2.5-Pro` at 61 percent, `deepseek-ai/DeepSeek-V4-Flash-Vision-Exp` at 51 percent, `stepfun-ai/Step-3.7-Flash` at 20 percent, and `XiaomiMiMo/MiMo-V2.5` at 5 percent. The `tencent/Hy3` promotion ended.
- [Gemini/Vertex] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash token prices double. Standard input and output rise from $0.75 and $3.75 to $1.50 and $7.50.
- [OpenAI] The Sol promotion lasts at least through November 21, 2026. No later price is confirmed.
- [All] Earlier unresolved items stay open. They cover source conflicts, historical field gaps, and billing units that the schema cannot hold.

### Schema and catalog changes

- [All] The catalogs grew from 496 to 498 records. This update added three records and removed one. The new records are `xai/grok-4.7`, `deepinfra/Qwen/Qwen3.8-Flash`, and `vertex/gemini-3.8-flash-cyber`.
- [xAI] Seven text models now set `x_search_per_thousand_calls` to null. They carry `x_search_per_thousand_posts: 5` and `x_search_per_thousand_user_profiles: 10`. A null call rate does not mean free usage. It means that the call unit no longer has a published price.
- [xAI] `grok-4.7` and `grok-4.6` now carry `regional_processing_uplift_multiplier: 1.1` for the US regional endpoint. Earlier updates did not record this published factor.
- [OpenAI] The five image records gained `batch_*` text cells and `batch_*` keys inside `image_tokens`. A null Batch output cell means that OpenAI publishes no rate.
- [Groq] This update removes `groq/qwen/qwen3.6-27b`. Its shutdown date has passed, and Groq no longer serves the model. A removal for a passed shutdown date differs from a removal for missing prices.
- [VertexAnthropic] `claude-opus-4-1` now sets `web_search_per_thousand_calls` to null and keeps the `web_search` ability. Six other Claude records already use this shape.
- [Vertex] `vertex/xai/grok-4.6` now uses `launch_stage: "GA"` and drops `preview`. Its `regions` list gained `us`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.8-27B` gained `video` in its input modalities, from the `input-video` tag on the provider index.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, and all eight catalogs. Supporting audits stay under ignored `audits/`.

### Models that stay out of the catalog

- [Gemini] `gemini-3.8-live` and `gemini-3.8-live-extended-thinking` became generally available on September 15. Both are audio-to-audio models for the Live API. No accepted mode fits that endpoint.
- [Gemini] `antigravity-preview-09-2026` replaced `antigravity-preview-05-2026` on September 17. Google serves its agents only through the Interactions API.
- [DeepInfra] Three new image generators stay out under the image-generation policy: `Bria/fibo-1.5`, `Bria/fibo_edit-1.5`, and `ByteDance/Seedream-5.0-Pro`.
- [Groq] `minimaxai/minimax-m2.7` shows "Contact Sales" for price and rate limits. Enterprise models stay out.
- [Groq] `meta-llama/llama-prompt-guard-2-22m` and `meta-llama/llama-prompt-guard-2-86m` are content classifiers. Their mode is outside the accepted list.
- [Groq] Orpheus speech models and both Whisper models serve speech endpoints. Their modes are outside the accepted list.
- [xAI] Grok 4.7 Fast runs only through Cursor and Grok Build. The public xAI API does not serve it.
- [xAI] `grok-voice-transcribe-2.0` is a speech-to-text model. Its mode is outside the accepted list.
- [OpenAI] Earlier exclusions stay. They cover `gpt-rosalind-research`, `gpt-live-1`, the realtime and transcription models, `gpt-oss-120b`, `gpt-oss-20b`, and the legacy completion models.

### Prices that did not change

- [Anthropic] All 24 records match the current pricing, Batch, and Fast-mode tables. Context windows, output limits, and knowledge cutoffs also match. The pricing page text is identical to the September 14 snapshot.
- [OpenAI] A scripted check compared 760 price cells across the Standard, Batch, Flex, and Fast tables. Every cell matched. The pricing page and all 102 model pages are byte-identical to the September 14 snapshot.
- [Gemini] A scripted check compared 195 price cells across Standard, Batch, Flex, and Priority for all 20 records. Token limits on 17 model pages also match. No value changed.
- [Vertex] The 56 rendered pricing tables hold no new price for an existing record. Gemini 3.8 Flash Cyber supplied the only new rows.
- [VertexAnthropic] All seven Claude pricing tables hold the same rows as on September 14. All 12 model pages are unchanged.
- [xAI] The seven text models keep their prices, their 200,000-token threshold, and their rate limits. The threshold includes the boundary value.
- [Groq] The four remaining models keep every recorded value. The model index confirms the prices, context windows, output limits, and Developer-plan rate limits. The capability guides confirm reasoning, vision, structured outputs, tool use, caching, and built-in tools. Cached input stays at the literal published rates of $0.075 and $0.037 per million tokens. Batch stays at 50 percent for the two GPT OSS models, and Flex matches the standard price.
- [DeepInfra] The other 293 existing records match the provider index on price, limits, tags, and lifecycle.

### Prices that differ from the direct-API catalogs

- [Vertex] Gemini 3.8 Flash Cyber has no direct Gemini record. Google publishes no price for it on the Gemini API pricing page.
- [Vertex] Grok 4.6 keeps its hosted prices of $2.00 input and $6.00 output per million tokens. These match the direct xAI prices. Vertex publishes no Priority or Batch price for it.
- [VertexAnthropic] Claude Opus 4.1 keeps its recorded Vertex prices, but Google no longer publishes them. The direct Anthropic catalog still shows $15 input and $75 output per million tokens.

### Capabilities that differ from the direct-API catalogs

- [Vertex] Gemini 3.8 Flash no longer supports agentic video understanding. Video input stays. The catalog holds no field for that preview ability, so no record changed.
- [Vertex] Gemini 3.8 Flash Cyber does not support function calling, grounding, code execution, URL context, or computer use. Direct Gemini 3.8 Flash supports all of them.
- [Vertex] Grok 4.6 does not accept batch predictions. The direct xAI catalog also records no Batch price for it.

### Sources and coverage

- [All] This run compared every one of the 496 starting records against a current provider source. Three additions have full source records. A provider match and a passing validator do not establish complete field verification.
- [All] The 2026-09-14 run saved page snapshots. This run fetched the same pages and compared them, so unchanged pages are proven unchanged, not assumed.
- [Groq] Source coverage is now complete for this date. A later retry reached every page over `curl`, after the earlier attempts returned "Access denied". Checks covered the index, deprecations, changelog, rate limits, five model pages, and nine capability and service pages. Only the external pricing page stays unreachable.
- [All] Evidence stays under ignored `audits/2026-09-22/`. It holds the fetched sources, the comparison scripts, and a coverage table.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] Checks covered the [release notes](https://platform.claude.com/docs/en/release-notes/overview), [models overview](https://platform.claude.com/docs/en/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), and [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations). The feed holds no model entry after September 14. The named historical field gaps stay open.
- [OpenAI] Checks covered the [changelog](https://developers.openai.com/api/docs/changelog), [model index](https://developers.openai.com/api/docs/models), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), and 102 model pages. The last model entry in the feed is September 10, for `gpt-live-1`.
- [Gemini] Checks covered the [changelog](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), and 17 model pages. Two new model IDs appeared, both for the Live API.
- [xAI] Checks covered the [release notes](https://docs.x.ai/developers/release-notes), [models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), [rate limits](https://docs.x.ai/developers/rate-limits), the tool guides, and the [Grok 4.7 page](https://docs.x.ai/developers/models/grok-4.7). Browser supplied the rendered image and tool tables.
- [Groq] Checks covered the [model index](https://console.groq.com/docs/models), [deprecations](https://console.groq.com/docs/deprecations), [changelog](https://console.groq.com/docs/changelog), and [rate limits](https://console.groq.com/docs/rate-limits). They also covered [vision](https://console.groq.com/docs/vision), [reasoning](https://console.groq.com/docs/reasoning), [structured outputs](https://console.groq.com/docs/structured-outputs), [prompt caching](https://console.groq.com/docs/prompt-caching), [tool use](https://console.groq.com/docs/tool-use/overview), [browser search](https://console.groq.com/docs/tool-use/built-in-tools/browser-search), [code execution](https://console.groq.com/docs/tool-use/built-in-tools/code-execution), [Batch](https://console.groq.com/docs/batch), [Flex](https://console.groq.com/docs/flex-processing), and [service tiers](https://console.groq.com/docs/service-tiers). The changelog still ends on April 18, 2026, so the deprecation page carries the September events.
- [DeepInfra] All 298 starting records match the [unfiltered index](https://api.deepinfra.com/models/list). A field-level comparison against the September 14 index found five changed records and four new models. Three detail endpoints supplied output limits and tags.
- [Vertex] Checks covered the [release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), 46 model pages, [open-model deprecations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/open-models), and [partner deprecations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/partner-models). Browser read all 56 [pricing tables](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing). Six model pages changed.
- [VertexAnthropic] Checks covered 12 model pages, the seven Claude pricing tables, and the [web search page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/web-search). All model pages are unchanged.

</details>

# 2026-09-14 TARS MODEL UPDATE

This combined update covers all eight catalogs, the pricing schema, and the updater instructions. The catalogs contain 496 records.

## New Models:

- [OpenAI] Added two historical audio-preview records. Both retired on May 7, 2026 and remain disabled. These records do not restore API access.

| Model | Text input/output | Audio input/output | Context / maximum output |
| --- | --- | --- | --- |
| `gpt-4o-audio-preview` | $2.50 / $10 | $40 / $80 | 128,000 / 16,384 tokens |
| `gpt-4o-mini-audio-preview` | $0.15 / $0.60 | $10 / $20 | 128,000 / 16,384 tokens |

Prices are USD per million tokens. Both models accept and produce text and audio, with streaming and tool calls.

## Price Changes:

- [DeepInfra] Hy3's promotional discount decreased from 50% to 25%. The promotion has no published end date.

| `tencent/Hy3` rate | Previous | Current |
| --- | --- | --- |
| Standard input / output | $0.07 / $0.29 | $0.105 / $0.435 |
| Standard cached input | $0.0175 | $0.02625 |
| Flex input / output | $0.056 / $0.232 | $0.084 / $0.348 |
| Flex cached input | $0.014 | $0.021 |

Prices are USD per million tokens. Other new pricing cells record existing provider charges or correct catalog errors.

## Deprecated Models:

- [Vertex] `gemini-2.5-pro`, `gemini-2.5-flash`, and `gemini-2.5-flash-lite` retire on October 20, 2026. They remain enabled with 1,048,576-token contexts and 65,536-token output limits. Standard input/output prices remain $1.25/$10, $0.30/$2.50, and $0.10/$0.40 per million tokens. Pro retains its long-context prices.

## Retired Models:

- [OpenAI] The two historical audio records above retain their May 7 shutdown. The January 2027 notice concerns different IDs.

## Other Updates:

- [All] Image generation is enabled only for eligible direct OpenAI and Gemini models. All 41 DeepInfra generators, three xAI generators, and four Vertex image mirrors remain disabled.
- [Anthropic] Opus 5 and Opus 4.8 now include Fast-mode cache prices. Reads cost $1 per million tokens. Five-minute writes cost $12.50, and one-hour writes cost $20.
- [OpenAI] Added $10 per 1,000 web-search calls to 40 supported models. Search-content tokens incur separate charges. GPT-5.3-Codex and GPT-5.2-Codex now include hosted command execution. The three text embeddings now record their 8,192-token input limits.
- [Gemini/Vertex] Added published Batch, Flex, Priority, media, and storage prices. Embedding 2 Batch image/audio/video input costs $0.225/$3.25/$6 per million tokens on both providers. Detailed rates appear in Notes.
- [Gemini] Four audio cache-creation prices are now unknown because the previous values described cache reads. Published read prices remain unchanged.
- [DeepInfra] Added Batch prices for 134 available chat and embedding models at 20% less than real-time prices. Added Priority prices for 25 embeddings at 1.5 times Standard input.
- [DeepInfra] `deepseek-ai/Janus-Pro-1B` and `deepseek-ai/Janus-Pro-7B` now record $0.0005 and $0.002 per processed input image. Both accept an image and question, then return text. Both remain disabled because the catalog lacks a compatible endpoint.
- [DeepInfra] `nvidia/llama-nemotron-embed-vl-1b-v2` now includes hosted image input. Its $0.01 price per million input tokens and 10,240-token context remain unchanged.
- [Vertex] Cache creation now uses Standard input prices for 12 Gemini models and three Gemini 3 image models. Five embeddings now record explicitly free output. Mistral Small 3.1 now includes document input, retaining its 128,000-token context and $0.10/$0.30 input/output prices per million tokens.
- [VertexAnthropic] Sonnet 4.5 long-context prices apply from 200,000 input tokens, including equality. Five-minute cache writes cost $7.50 per million tokens at that threshold.
- [xAI] Added Priority prices at twice Standard rates for all seven text models, including cached tokens and long prompts. Corrected image prices by quality and size. Grok 4.5 and 4.3 now list extra-high reasoning. Grok 4.6 now lists the us-central-1 region.
- [Groq] Added Flex prices for all five models, matching Standard prices. Flex offers paid customers ten times the standard rate limits, with possible capacity failures. Four models now list reasoning settings, and three gain TruePoint quantization metadata.

## Notes:

### Corrections to earlier updates

- [OpenAI] The September 11 removal of GPT-5.3-Codex and GPT-5.2-Codex command execution was incorrect. Their model pages document hosted shell, which does not establish Code Interpreter billing.
- [Vertex] The September 11 Gemini 3 Flash Preview Standard output price of $3 is no longer supported by the current table. The cell is null. Published Priority output remains $5.40, and Flex/Batch output remains $1.50 per million tokens.
- [Vertex] Restored Mistral Small document input from its hosted table. Removed Gemini 3.1 Flash-Lite's unsupported hard retirement date. Corrected Gemini 3.1 Flash-Lite Image's release date from June 30 to June 23, 2026.
- [DeepInfra] Corrected the September 11 omissions of Janus input-image prices and seven historical service rows. Six rows use Priority, and one uses Flex. These models remain disabled: `nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16`, `Qwen/Qwen3.5-4B`, `Qwen/Qwen3.5-2B`, and `Qwen/Qwen3.5-0.8B`. The other three are `stepfun-ai/Step-3.5-Flash`, `nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning`, and `deepreinforce-ai/Ornith-1.0-35B`.
- [xAI] The September 11 claim that medium image pricing was unpublished was incorrect. Rendered tables include quality, size, and input-image charges that Markdown omits.
- [Groq] The August 17 block described Compound systems as unpriced. Current pages publish partial prices by underlying model. The exclusion now reflects incomplete, mixed-model pricing. This does not establish what Groq published in August.

### Schema and catalog changes

- [All] Added two OpenAI records and removed 16 records without current published inference prices. Removal for missing pricing does not announce a provider shutdown.
- [All] The image policy matches image-generation mode, image output, or the image-generation capability. Image input or `vision` alone does not trigger it. Eligible providers still require valid prices, endpoints, and lifecycle status.
- [DeepInfra] Disabled the 24 image generators that remained enabled. [Vertex] Disabled `gemini-3-pro-image`, `gemini-3.1-flash-image`, `gemini-3.1-flash-lite-image`, and `gemini-2.5-flash-image`. Their direct Gemini records remain enabled.
- [All] Added `input_image_price_per_image` in USD per processed input image. Numeric values, including zero, qualify as published inference prices. The field requires image input and `vision`, but does not enable a model. Null token prices do not mean free inference.
- [All] Added closed service fields for audio, embedding media, cache storage, processed images, image tokens, and generated images. Existing field names, units, zero values, null values, and omissions retain their meanings. The [pricing contract](docs/schema.md) defines the fields and their service prefixes.
- [All] Media `_high_context` overrides share the model's input threshold and require known base prices. Published media prices can decrease past the threshold. Text-price rules remain unchanged.
- [Gemini/Vertex] The media extension contains 156 new price cells, four cache-creation corrections, and two threshold fields across 18 Gemini and nine Vertex records. Gemini adds 37 service cache-storage rates, in USD per million stored tokens per hour.
- [Gemini] Audio cache-creation cells remain null for `gemini-3.1-flash-lite`, `gemini-3-flash-preview`, `gemini-2.5-flash`, and `gemini-2.5-flash-lite`.
- [Vertex] Gemini 2.5 Flash audio uses `high_context: 200000` and `high_context_comparison: gt`. Input costs $1 per million tokens through that threshold, then $0.30. Cache creation uses the same Standard input rates.
- [VertexAnthropic] Sonnet 4.5 uses `high_context_comparison: gte`. [xAI] The seven text models retain their existing 200,000-token `gte` boundary.
- [xAI] Added `x_search_per_thousand_posts` and `x_search_per_thousand_user_profiles`. The schema does not schedule future prices. Catalog rates still use the current call unit.
- [All] Consumers need explicit support for new price fields. Per-image and image-token prices can describe one charge. Each charge must count only once. Container sessions, memory tiers, conditional waivers, and ambiguous image/count units still need separate billing rules.
- [All] Catalog checks now enforce provider restrictions, modality/capability links, mapped tool fees, tool names, and retirement dates. Omitted `isEnabled` means enabled. Hard retirement dates use the current UTC date.
- [All] Updated both agent rule files and updater skills together. They require exact-ID lifecycle checks, complete field accounting, scoped evidence, and the user-selected browser. The full OpenAI index and rendered tables resolve gaps in smaller tables or Markdown.
- [All] Checks passed: 113 pricing cases, 67 catalog-policy cases, CLI checks, TypeScript compilation, and all eight catalogs. Supporting audits remain ignored.

### Recorded service and image prices

All token rates below use USD per million tokens. These additions do not announce new provider prices.

<details>
<summary>Token, audio, image, and storage rates</summary>

- [Gemini] Added Flex/Priority token prices across 14 records. Gemini 3.8, 3.7, and 3.6 Flash use Flex input/cache/output prices of $0.375/$0.0375/$1.875. Priority uses $1.35/$0.135/$6.75.
- [Vertex] Added Priority/Flex token prices across 16 Gemini records. Regions and launch stages match hosted availability. Publisher prefixes and the `https://aiplatform.googleapis.com/v1/` backend remain unchanged.
- [Gemini] Standard image-input token prices are $0.50 for 3.1 Flash Image, $0.25 for 3.1 Flash-Lite Image, and $2 for 3 Pro Image. Gemini 2.5 Flash Image uses $0.30 input and $30 output per million image tokens.

[Gemini audio and storage pricing](https://ai.google.dev/gemini-api/docs/pricing):

| Model | Batch/Flex audio input / cache read | Priority audio input / cache read | Batch/Flex storage | Priority storage |
| --- | --- | --- | --- | --- |
| Gemini 3.1 Flash-Lite | $0.25 / $0.025 | $0.90 / $0.09 | $0.50 | $1.80 |
| Gemini 3 Flash Preview / Gemini 2.5 Flash | $0.50 / $0.10 | $1.80 / $0.18 | $1.00 | $1.80 |
| Gemini 2.5 Flash-Lite | $0.15 / $0.03 | $0.54 / $0.054 | $1.00 | $1.80 |

Storage uses USD per million stored tokens per hour. Cache-read prices do not establish cache-creation prices.

[Vertex audio pricing](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing) covers both input bands: at most 200,000 tokens and more than 200,000 tokens.

| Model / endpoint | Batch/Flex audio input | Batch/Flex cache read | Priority audio input / cache read |
| --- | --- | --- | --- |
| Gemini 3 Flash Preview | $0.50 | null | $1.80 / $0.18 |
| Gemini 2.5 Flash | $0.50 | not listed | $1.80 / $0.18 |
| Gemini 3.1 Flash-Lite, global | $0.25 | $0.025 | $0.90 / $0.09 |
| Gemini 3.1 Flash-Lite, non-global | $0.275 | $0.0275 | $0.99 / $0.099 |
| Gemini 2.5 Flash-Lite | $0.05 | not listed | $0.54 / $0.054 |

Vertex publishes no service-specific storage rows. Absent cells remain omitted, and explicit unavailable cells remain null.

| Provider / image model | Recorded rates and published equivalents |
| --- | --- |
| Gemini 3.1 Flash Image | Batch output: $30 per million image tokens, or $0.022/$0.034/$0.050/$0.076 per 0.5K/1K/2K/4K image. |
| Gemini 3.1 Flash-Lite Image | Batch output: $15 per million image tokens, or $0.0168 per 1K image. |
| Gemini 3 Pro Image | Batch/Flex input: $0.0006 per image. Output: $0.067 per 1K/2K image and $0.12 per 4K image. Priority input/output: $3.60/$216 per million image tokens. |
| Gemini 2.5 Flash Image | Batch/Flex output: $0.0195 per image. Priority output: $0.0702 per image. |
| Vertex Gemini 3 Pro Image | Priority output: $216 per million image tokens in both context bands. Global Batch/Flex output: $60 through 200,000 input tokens. |
| Vertex Gemini 3.1 Flash Image | Batch/Flex output: $30 globally and $33 outside global per million image tokens, through 200,000 input tokens. |
| Vertex Gemini 3.1 Flash-Lite Image / Gemini 2.5 Flash Image | Batch/Flex output: $15 per million image tokens through 200,000 input tokens. |

Per-image, second, and frame equivalents describe conversions, not additional inference fees. Sources: [Gemini](https://ai.google.dev/gemini-api/docs/pricing), [Vertex](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing).

[xAI image prices](https://docs.x.ai/developers/pricing), in USD per image:

| Model / quality | 1K output | 2K output | Each input image |
| --- | --- | --- | --- |
| Imagine Image 2.0, low | $0.04 | $0.06 | $0.01 |
| Imagine Image 2.0, medium | $0.06 | $0.08 | $0.01 |
| `grok-imagine-image-quality` | $0.05 | $0.07 | $0.01 |

Imagine Image costs $0.02 per output image and $0.002 per input image. All three models remain disabled.
Grok 4.6 retains the explicitly published `knowledge_cutoff: 2026-02-01`.

[Groq Flex prices](https://console.groq.com/docs/flex-processing) match Standard rates. The three GPT OSS cache rates follow the [caching documentation](https://console.groq.com/docs/prompt-caching).

| Model | Input / output | Cached input | Reasoning settings |
| --- | --- | --- | --- |
| `openai/gpt-oss-120b` | $0.15 / $0.60 | $0.075 | `low`, `medium`, `high` |
| `openai/gpt-oss-20b` | $0.075 / $0.30 | $0.037 | `low`, `medium`, `high` |
| `openai/gpt-oss-safeguard-20b` | $0.075 / $0.30 | $0.037 | unresolved |
| `qwen/qwen3.6-27b` | $0.60 / $3.00 | null | `none`, `default` |
| `qwen/qwen3.8-27b` | $0.80 / $4.00 | null | `none`, `default`, `low`, `medium`, `high` |

- [Groq] The 13 new Flex cells preserve literal rounded cache rates. Four records gain `reasoning_efforts` from the [reasoning guide](https://console.groq.com/docs/reasoning). Qwen 3.6, Qwen 3.8, and Safeguard gain TruePoint `quantization`.
- [Groq] Each Qwen image counts as 2,048 input tokens under the unified input rate, without a separate image charge. [Vision guide](https://console.groq.com/docs/vision). Existing `rpm` and `tpm` values remain Developer-plan limits.

</details>

### Follow-up work

- [xAI] On September 21, 2026 at noon Pacific time, X Search changes from $5 per 1,000 calls to separate usage units. Fetched posts cost $5 per 1,000, and fetched profiles cost $10 per 1,000. Current call prices remain until that time. [Pricing](https://docs.x.ai/developers/pricing).
- [Gemini/Vertex] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash token prices double. Standard input/output rises from $0.75/$3.75 to $1.50/$7.50. Direct Gemini cache and storage prices also double. Current rates retain the documented promotion.
- [OpenAI] Sol's promotion lasts at least through November 21, 2026. No later price is confirmed.
- [DeepInfra] Seven promotions lack end dates: Hy3 25%, Step-3.7-Flash 20%, MiMo-V2.5 5%, MiMo-V2.5-Pro 61%, GLM-5.2 35%, GLM-5.3-Flash 50%, and DeepSeek-V4-Flash-Vision-Exp 51%.
- [All] The detailed notes below retain unresolved source conflicts, historical field gaps, and billing units that the schema cannot represent.

<details>
<summary>Source conflicts, historical gaps, and tentative dates</summary>

- [OpenAI] Standard web search costs $10 per 1,000 calls plus input-token charges for search content. Reasoning preview search uses the same rate. Non-reasoning preview search costs $25 per 1,000 calls, with free search-content tokens. The schema lacks separate variant fields.
- [OpenAI] Standard search on `gpt-4o-mini` and `gpt-4.1-mini` bills 8,000 input tokens per call. This usage rule remains unrepresented. Tool-fee scope remains unresolved for `gpt-4o-search-preview` and `gpt-4o-mini-search-preview`.
- [OpenAI] Containers cost $0.03/$0.12/$0.48/$1.92 for 1/4/16/64 GiB per 20-minute session. Eligible sessions bill per minute, with a five-minute minimum. Memory and session dimensions remain unmapped.
- [OpenAI] File search costs $2.50 per 1,000 calls. Storage costs $0.10 per GiB daily after the first free GiB. These units need separate fields. The [pricing page](https://developers.openai.com/api/docs/pricing) supplies the tool rates above.
- [OpenAI] Regional-processing eligibility remains unverified for `gpt-6-astra`, `gpt-5.6-sol`, `gpt-5.6-terra`, `gpt-5.6-luna`, and `gpt-5.4-pro`. It also remains unverified for `gpt-5.4`, `gpt-5.5`, `gpt-5.5-pro`, `gpt-5.4-mini`, and `gpt-5.4-nano`. The published 1.1 multiplier itself is verified.
- [OpenAI] Existing Batch prices remain unverified for `o4-mini-deep-research`, `o3-deep-research`, and `computer-use-preview`. Existing per-image matrices remain unverified for `chatgpt-image-latest`, `dall-e-3`, and `dall-e-2`. The current image guide omits these matrices.
- [OpenAI] Snapshot limits and full capabilities remain unverified for `gpt-4o-2024-05-13`, `gpt-4o-2024-08-06`, and `gpt-4o-2024-11-20`. Family pricing, modalities, and exact lifecycle rows were checked.
- [Anthropic] Historical limits, modalities, and full capabilities remain unverified for the following eight retained records. Their prices are published, and exact lifecycle entries were matched.
- [Anthropic] `claude-opus-4-1`, `claude-opus-4-1-20250805`, `claude-sonnet-4-0`, `claude-opus-4-0`.
- [Anthropic] `claude-opus-4-20250514`, `claude-sonnet-4-20250514`, `claude-3-5-haiku-latest`, `claude-3-5-haiku-20241022`.
- [Anthropic] Historical tool eligibility on the other old records remains unverified. Current code execution is free with the documented February 2026 search/fetch tools. The flat hourly field cannot express that condition. See [pricing](https://platform.claude.com/docs/en/about-claude/pricing).
- [Gemini] Robotics ER 2's cache-write compatibility price remains unverified because its keyed pricing section differs from the model ID.
- [Gemini] Gemini 2.5 Flash Image's prose compares text output with 2.5 Flash, but its output table lists only image prices. Text-output prices remain null until the model-specific sources agree.
- [OpenAI] GPT-4o Mini Audio's Markdown lists Responses-only hosted tools, but its endpoints reject Responses. Its rendered page establishes function calling. The catalog retains that supported ability.
- [DeepInfra] Batch documentation does not establish cache-read, cache-retention, or combined Batch and Priority/Flex rates. Those combinations remain unrepresented.
- [DeepInfra] Both CLIP embedding models describe image encoding, but their hosted image routes remain unverified. The affected names are `sentence-transformers/clip-ViT-B-32` and `sentence-transformers/clip-ViT-B-32-multilingual-v1`.
- [DeepInfra] Retired `deepseek-ai/DeepSeek-OCR` returns an unusable maximum-output value of -1. The catalog keeps that limit absent.
- [DeepInfra] Four rerank records remain unchanged because their mode is outside the accepted scope. They are `nvidia/llama-nemotron-rerank-vl-1b-v2`, `Qwen/Qwen3-Reranker-0.6B`, `Qwen/Qwen3-Reranker-4B`, and `Qwen/Qwen3-Reranker-8B`.
- [VertexAnthropic] Vertex's $10 Web Search table names eight older models. It does not establish that rate for Fable 5.1, Opus 5, Sonnet 5, Fable 5, Opus 4.8, or Opus 4.7. These six supported models now retain null search rates.
- [VertexAnthropic] Sonnet 4.5's five-minute Batch cache-write rows conflict at $1.88 and $1.00 per million tokens. Its existing null remains. Regional tables also contain rounded rates and inconsistent labels. Local evidence preserves those rows without a universal multiplier.
- [Vertex] Gemini 3 Flash Preview's Standard output rate remains unresolved. The storage table omits Gemini 3.8 and 3.7 Flash despite documented caching support.
- [Vertex] `multimodalembedding@001` remains disabled because text and video count units are unresolved. Text costs $0.0002 per 1,000 counts, and images cost $0.0001 per count. Video Plus, Standard, and Essential cost $0.002, $0.001, and $0.0005 per count, respectively.
- [Vertex] E5 model pages reject Batch inference, but the pricing table publishes Batch rates. The catalog records those rates without a Batch availability claim.
- [Vertex] Gemini 2.5 Pro Computer Use Preview has pricing but no established hosted model ID or limits. It remains outside the catalog.
- [Vertex] Tentative retirement dates remain separate from confirmed shutdowns. Gemini 3.5 Flash: May 19, 2027 or later. Gemini 3.5 Flash-Lite: July 21, 2027 or later. Gemini 3.1 Flash-Lite: May 7, 2027 or later. Gemini 3 Pro Image and 3.1 Flash Image: May 28, 2027 or later.
- [VertexAnthropic] Earliest possible retirement dates remain tentative. Fable 5.1: March 1, 2027. Opus 5: January 24, 2027. Sonnet 5: December 24, 2026.
- [VertexAnthropic] Earliest possible retirement dates remain tentative. Fable 5: June 8, 2027. Opus 4.8: May 28, 2027. Opus 4.7: April 16, 2027.
- [VertexAnthropic] Earliest possible retirement dates remain tentative. Sonnet 4.6: February 17, 2027. Opus 4.6: February 5, 2027. Opus 4.5: November 24, 2026.
- [VertexAnthropic] Earliest possible retirement dates remain tentative. Sonnet 4.5: September 29, 2026. Haiku 4.5: October 15, 2026. Opus 4.1: August 5, 2026.
- [xAI] File storage costs $0.025 per GiB daily. Collection storage costs $0.10 per GiB daily. Downloads cost $0.20 per GiB. A pre-generation policy refusal costs $0.05 per Responses request. These ancillary units have no declared fields.
- [xAI] The rendered Grok 4.20 Non-Reasoning page shows a generic reasoning card. Its Markdown page explicitly says reasoning is unsupported. The existing capability list remains unchanged until xAI resolves this conflict.
- [Groq] Qwen 3.6 has conflicting image limits. Its [model page](https://console.groq.com/docs/model/qwen/qwen3.6-27b) lists three images, but the [vision guide](https://console.groq.com/docs/vision) lists five. The record retains `max_input_images: 3`.
- [Groq] Safeguard has conflicting tool documentation. Its [model page](https://console.groq.com/docs/model/openai/gpt-oss-safeguard-20b) lists browser search and code execution. The [tool overview](https://console.groq.com/docs/tool-use/overview) marks built-in tools unsupported. The [browser-search guide](https://console.groq.com/docs/tool-use/built-in-tools/browser-search) explicitly includes Safeguard. The [code-execution guide](https://console.groq.com/docs/tool-use/built-in-tools/code-execution) excludes it from its supported list. The record retains `web_search` and omits `code_execution`.
- [Groq] Safeguard's model page describes low, medium, and high reasoning effort. The [reasoning guide](https://console.groq.com/docs/reasoning) limits those settings to other named models. Its `reasoning_efforts` field remains absent.
- [Groq] The tool guides link to [Groq pricing](https://groq.com/pricing), which redirects to a homepage without prices. GPT OSS browser-search and code-execution charges remain unverified. Compound tool charges do not establish those models' charges.
- [Groq] Compound pricing needs separate rates for each underlying model and tool. Both systems publish GPT OSS 120B rates of $0.15 input and $0.60 output per million tokens. Compound lists pending Llama 4 Scout rates. Compound Mini lists pending Llama 3.3 70B rates. The schema cannot represent these routing-dependent inference prices. [Compound](https://console.groq.com/docs/compound/systems/compound), [Compound Mini](https://console.groq.com/docs/compound/systems/compound-mini), and [usage breakdowns](https://console.groq.com/docs/compound).
- [Groq] Compound tools cost $5 for basic search, $8 for advanced search, and $1 for website visits per 1,000 requests. Code execution costs $0.18 per hour. These prices remain in the local audit with their system scope and unresolved search-level and website-visit mappings.

</details>

<details>
<summary>Unmapped prices for 41 disabled DeepInfra image generators</summary>

All 41 DeepInfra image generators remain disabled under the provider policy. Their raw prices also need billing mappings.
Provider image units lack documented quality/size mappings. Execution seconds lack an inference field. Image-token direction and quality remain unresolved where stated.

| [DeepInfra] Model and source | Published raw price and remaining detail |
| --- | --- |
| [black-forest-labs/FLUX-1-schnell](https://api.deepinfra.com/models/black-forest-labs/FLUX-1-schnell) | $0.0005 per provider image unit. |
| [black-forest-labs/FLUX-2-pro](https://api.deepinfra.com/models/black-forest-labs/FLUX-2-pro) | $0.015 per provider image unit. |
| [XpucT/Deliberate](https://api.deepinfra.com/models/XpucT/Deliberate) | $0.0005 per execution second. |
| [Bria/fibo_edit](https://api.deepinfra.com/models/Bria/fibo_edit) | $0.04 per provider image unit. |
| [ClarityAI/flux](https://api.deepinfra.com/models/ClarityAI/flux) | $0.2 per provider image unit. |
| [Bria/Bria-3.2-vector](https://api.deepinfra.com/models/Bria/Bria-3.2-vector) | $0.04 per provider image unit. |
| [stabilityai/sdxl-turbo](https://api.deepinfra.com/models/stabilityai/sdxl-turbo) | $0.0002 per provider image unit. |
| [google/gemini-3-pro-image](https://api.deepinfra.com/models/google/gemini-3-pro-image) | raw rate $0.00012 per provider image token. The source does not establish a directional image-token field. Input images use 560 tokens. Output costs $0.134 for 1K/2K and $0.24 for 4K. Quality labels remain unresolved. |
| [ByteDance/Seedream-4.5](https://api.deepinfra.com/models/ByteDance/Seedream-4.5) | $0.04 per provider image unit. |
| [CompVis/stable-diffusion-v1-4](https://api.deepinfra.com/models/CompVis/stable-diffusion-v1-4) | $0.0005 per execution second. |
| [black-forest-labs/FLUX-1-dev](https://api.deepinfra.com/models/black-forest-labs/FLUX-1-dev) | $0.009 per provider image unit. |
| [black-forest-labs/FLUX-2-max](https://api.deepinfra.com/models/black-forest-labs/FLUX-2-max) | $0.1 per provider image unit. The separately published default price is $0.07. |
| [run-diffusion/Juggernaut-Lightning-Flux](https://api.deepinfra.com/models/run-diffusion/Juggernaut-Lightning-Flux) | $0.009 per provider image unit. |
| [Qwen/Qwen-Image-Max](https://api.deepinfra.com/models/Qwen/Qwen-Image-Max) | $0.075 per provider image unit. |
| [Wan-AI/Wan2.6-Image-Edit](https://api.deepinfra.com/models/Wan-AI/Wan2.6-Image-Edit) | $0.03 per provider image unit. |
| [PrunaAI/p-image-Edit](https://api.deepinfra.com/models/PrunaAI/p-image-Edit) | $0.01 per provider image unit. |
| [runwayml/stable-diffusion-v1-5](https://api.deepinfra.com/models/runwayml/stable-diffusion-v1-5) | $0.0005 per execution second. |
| [Bria/gen_fill](https://api.deepinfra.com/models/Bria/gen_fill) | $0.04 per provider image unit. |
| [Qwen/Qwen-Image-Edit](https://api.deepinfra.com/models/Qwen/Qwen-Image-Edit) | $0.025 per provider image unit. |
| [google/nano-banana-2-lite](https://api.deepinfra.com/models/google/nano-banana-2-lite) | raw rate $0.00003 per provider image token. The source does not establish a directional image-token field. Output costs $0.034 at 1K for 1,120 tokens. Quality labels remain unresolved. |
| [Bria/replace_background](https://api.deepinfra.com/models/Bria/replace_background) | $0.04 per provider image unit. |
| [black-forest-labs/FLUX-2-klein-9b](https://api.deepinfra.com/models/black-forest-labs/FLUX-2-klein-9b) | $0.015 per provider image unit. |
| [Bria/expand](https://api.deepinfra.com/models/Bria/expand) | $0.04 per provider image unit. |
| [google/nano-banana-pro](https://api.deepinfra.com/models/google/nano-banana-pro) | raw rate $0.00012 per provider image token. The source does not establish a directional image-token field. Input images use 560 tokens. Output costs $0.134 for 1K/2K and $0.24 for 4K. Quality labels remain unresolved. |
| [Bria/fibo](https://api.deepinfra.com/models/Bria/fibo) | $0.04 per provider image unit. |
| [run-diffusion/Juggernaut-Flux](https://api.deepinfra.com/models/run-diffusion/Juggernaut-Flux) | $0.009 per provider image unit. |
| [Wan-AI/Wan2.7-Image-Edit](https://api.deepinfra.com/models/Wan-AI/Wan2.7-Image-Edit) | $0.03 per provider image unit. |
| [ClarityAI/creative](https://api.deepinfra.com/models/ClarityAI/creative) | $0.05 per provider image unit. |
| [Qwen/Qwen-Image-Edit-Max](https://api.deepinfra.com/models/Qwen/Qwen-Image-Edit-Max) | $0.075 per provider image unit. |
| [black-forest-labs/FLUX-2-klein-4b](https://api.deepinfra.com/models/black-forest-labs/FLUX-2-klein-4b) | $0.014 per provider image unit. |
| [stabilityai/sd3.5-medium](https://api.deepinfra.com/models/stabilityai/sd3.5-medium) | $0.03 per provider image unit. |
| [google/nano-banana-2](https://api.deepinfra.com/models/google/nano-banana-2) | raw rate $0.00006 per provider image token. The source does not establish a directional image-token field. Input images use 1,120 tokens. Output costs $0.045/$0.067/$0.101/$0.151 at 512/1K/2K/4K. Quality labels remain unresolved. |
| [stabilityai/stable-diffusion-2-1](https://api.deepinfra.com/models/stabilityai/stable-diffusion-2-1) | $0.0005 per execution second. |
| [Wan-AI/Wan2.6-T2I](https://api.deepinfra.com/models/Wan-AI/Wan2.6-T2I) | $0.03 per provider image unit. |
| [black-forest-labs/FLUX.1-Kontext-dev](https://api.deepinfra.com/models/black-forest-labs/FLUX.1-Kontext-dev) | $0.01 per provider image unit. |
| [black-forest-labs/FLUX-1.1-pro](https://api.deepinfra.com/models/black-forest-labs/FLUX-1.1-pro) | $0.04 per provider image unit. |
| [ByteDance/Seedream-4](https://api.deepinfra.com/models/ByteDance/Seedream-4) | $0.04 per provider image unit. |
| [black-forest-labs/FLUX-2-dev](https://api.deepinfra.com/models/black-forest-labs/FLUX-2-dev) | $0.01 per provider image unit. |
| [stabilityai/sd3.5](https://api.deepinfra.com/models/stabilityai/sd3.5) | $0.06 per provider image unit. |
| [PrunaAI/p-image](https://api.deepinfra.com/models/PrunaAI/p-image) | $0.005 per provider image unit. |
| [Bria/Bria-3.2](https://api.deepinfra.com/models/Bria/Bria-3.2) | $0.04 per provider image unit. |

</details>

### Models that stay out of the catalog

- [All] Sixteen records lack current published inference prices: nine Anthropic, five Gemini, and two VertexAnthropic records. Other exclusions concern modes, Enterprise access, endpoints, or unresolved pricing.

<details>
<summary>Removed records and excluded models</summary>

- [Anthropic] Removed these nine retired records after checking current [API pricing](https://platform.claude.com/docs/en/about-claude/pricing) and the linked [pricing page](https://claude.com/pricing). The applicable sources publish no inference price.
- [Anthropic] `claude-3-7-sonnet-latest`, `claude-3-haiku-20240307`, `claude-3-opus-20240229`, `claude-3-sonnet-20240229`.
- [Anthropic] `claude-3-5-sonnet-20240620`, `claude-3-7-sonnet-20250219`, `claude-3-5-sonnet-20241022`, `claude-2.1`.
- [Anthropic] `claude-instant-1.2`.
- [Gemini] Removed `gemini-embedding-001` after checking [pricing](https://ai.google.dev/gemini-api/docs/pricing), its [model page](https://ai.google.dev/gemini-api/docs/models/gemini-embedding-001), and the [embedding guide](https://ai.google.dev/gemini-api/docs/embeddings). None publishes its inference price. The provider still serves this model, with a May 14, 2028 shutdown date.
- [Gemini] Removed `gemini-robotics-er-1.6-preview` after checking [pricing](https://ai.google.dev/gemini-api/docs/pricing), its [model page](https://ai.google.dev/gemini-api/docs/models/gemini-robotics-er-1.6-preview), and the [robotics guide](https://ai.google.dev/gemini-api/docs/robotics-overview). None publishes its inference price.
- [Gemini] Removed `imagen-4.0-fast-generate-001`, `imagen-4.0-generate-001`, and `imagen-4.0-ultra-generate-001`. Current [pricing](https://ai.google.dev/gemini-api/docs/pricing), the [Imagen model page](https://ai.google.dev/gemini-api/docs/models/imagen), and the [Imagen guide](https://ai.google.dev/gemini-api/docs/imagen) publish no applicable inference price.
- [Anthropic] Voyage embedding references describe third-party endpoints. They remain outside the Anthropic catalog.
- [OpenAI] `gpt-5.5-cyber` has $12.50/$1.25/$75 input/cache/output prices per million tokens, but no current indexed page establishes its limits or endpoints.
- [OpenAI] `gpt-rosalind-research` lists $5/$0.50/$25 input/cache/output prices, with billing from October 5, 2026. Its specifications and endpoint remain unresolved, and access requires research approval. `gpt-5.4-cyber` lacks current inference pricing.
- [OpenAI] `gpt-oss-120b` and `gpt-oss-20b` have no direct hosted inference price. `babbage-002` and `davinci-002` expose only legacy Completions. The [model index](https://developers.openai.com/api/docs/models) and [pricing](https://developers.openai.com/api/docs/pricing) establish these exclusions.
- [OpenAI] The following endpoints use excluded Realtime, live, audio, video, or moderation modes.
- [OpenAI] `gpt-live-1`, `gpt-realtime-2.1`, `gpt-realtime-2.1-mini`, `gpt-realtime-2`.
- [OpenAI] `gpt-realtime-1.5`, `gpt-realtime-mini`, `gpt-realtime`, `gpt-4o-realtime-preview`.
- [OpenAI] `gpt-4o-mini-realtime-preview`, `gpt-live-transcribe`, `gpt-transcribe`, `gpt-realtime-translate`.
- [OpenAI] `gpt-realtime-whisper`, `gpt-4o-transcribe`, `gpt-4o-mini-transcribe`, `gpt-4o-transcribe-diarize`.
- [OpenAI] `whisper-1`, `gpt-4o-mini-tts`, `tts-1`, `tts-1-hd`.
- [OpenAI] `sora-2`, `sora-2-pro`, `omni-moderation-latest`, `text-moderation-latest`.
- [OpenAI] `text-moderation-stable`.
- [OpenAI] `gpt-4o-audio-preview-2024-10-01` remains excluded from the new historical alias group. It retired separately on October 10, 2025, according to [deprecations](https://developers.openai.com/api/docs/deprecations).
- [Gemini] These agents use only [Interactions](https://ai.google.dev/gemini-api/docs/interactions): `deep-research-preview-04-2026`, `deep-research-max-preview-04-2026`, `antigravity-preview-05-2026`, and earlier `deep-research-pro-preview-12-2025`.
- [Gemini] Gemini 2.0 Flash and Flash-Lite retired on June 1. Gemini 3 Pro Preview retired on March 9. Gemini 3.1 Flash-Lite Preview retired on May 25. Current pricing omits all four.
- [Gemini] The following audio, live, video, and music endpoints fall outside the accepted modes. See the [model index](https://ai.google.dev/gemini-api/docs/models) and [pricing](https://ai.google.dev/gemini-api/docs/pricing).
- [Gemini] `gemini-3.5-live-translate-preview`, `gemini-3.5-transcribe`, `gemini-3.5-transcribe-live`, `gemini-3.1-flash-live-preview`.
- [Gemini] `gemini-2.5-flash-native-audio-preview-12-2025`, `gemini-3.1-flash-tts-preview`, `gemini-2.5-flash-preview-tts`, `gemini-2.5-pro-preview-tts`.
- [Gemini] `gemini-omni-flash`, `gemini-omni-flash-preview`, `gemini-omni-1.1-flash`, `veo-3.1-generate-preview`.
- [Gemini] `veo-3.1-lite-generate-preview`, `veo-2.0-generate-001`, `lyria-realtime-exp`, `lyria-3-clip-preview`.
- [Gemini] `lyria-3-pro-preview`, `lyria-3.5`.
- [VertexAnthropic] Removed `claude-opus-4` and `claude-sonnet-4` because the sole current pricing source publishes no inference rate. Their model pages remain accessible. A search-tool charge does not establish inference pricing. This removal does not announce retirement.
- [Vertex] Gemini Robotics ER lacks a hosted inference price. Mistral OCR `mistral-ocr-2505` accepts documents without text input and costs $0.0005 per page. It falls outside the accepted scope.
- [Vertex] Gemini Live-only models, Live Translate, Transcribe, Omni video, Veo, Lyria, and agents remain outside the accepted modes. Gemini Embedding 2 Preview already exists as an alias under the GA model.
- [Vertex] Imagen models remain excluded by the image-generation restriction and historical endpoint retirements.
- [Vertex] These excluded names are Imagen 4 Ultra, Imagen 4, Imagen 4 Fast, Imagen 3, and Imagen 3 Fast. Imagen 2 and Imagen 1 also remain excluded.
- [xAI] `grok-imagine-video-1.5`, `grok-imagine-video`, and `grok-voice-think-fast-2.0` use excluded video or audio routes. Speech-to-text and text-to-speech routes also remain excluded.
- [xAI] Retired redirect names remain outside the active model index: `grok-4-1-fast-reasoning`, `grok-4-1-fast-non-reasoning`, `grok-4-fast-reasoning`, `grok-4-fast-non-reasoning`, `grok-4-0709`, and `grok-3`. Existing aliases retain `grok-code-fast-1` and `grok-imagine-image-pro` under their replacement models.
- [DeepInfra] The unfiltered index contains 373 records. All 220 text-generation and 31 embedding entries already have catalog records. These 75 endpoints remain excluded because their inputs, outputs, or modes do not qualify.
- [Groq] `llama-3.1-8b-instant`, `llama-3.3-70b-versatile`, and `minimaxai/minimax-m2.7` remain Enterprise models with contact-sales pricing. [Model index](https://console.groq.com/docs/models).
- [Groq] `minimaxai/minimax-m2.5` and `qwen/qwen3-vl-32b-instruct` remain Enterprise exclusions from the latest [changelog entry](https://console.groq.com/docs/changelog).
- [Groq] `whisper-large-v3` and `whisper-large-v3-turbo` require audio input. `canopylabs/orpheus-arabic-saudi` and `canopylabs/orpheus-v1-english` produce audio. Their modes are outside this catalog's accepted modes. [Model index](https://console.groq.com/docs/models).
- [Groq] `meta-llama/llama-prompt-guard-2-22m` and `meta-llama/llama-prompt-guard-2-86m` remain excluded as DeBERTa classifiers. Groq exposes them through Chat Completions, but the catalog excludes the classifier task type. [22M model page](https://console.groq.com/docs/model/meta-llama/llama-prompt-guard-2-22m), [86M model page](https://console.groq.com/docs/model/meta-llama/llama-prompt-guard-2-86m).
- [Groq] `groq/compound` and `groq/compound-mini` remain excluded for incomplete, mixed-model inference pricing. See Follow-up work.
- [Groq] The [Performance tier](https://console.groq.com/docs/performance-tier) requires an Enterprise agreement and provisioned capacity. It publishes no token rate for the catalog.

| [DeepInfra] Excluded mode | Models |
| --- | --- |
| text-to-music | `ACE-Step/acestep-v15-xl-sft` |
| text-to-video | `google/veo-3.1-fast`, `Wan-AI/Wan2.7-R2V`, `Bria/video_remove_background`, `Bria/video_foreground_mask`, `nvidia/Cosmos3-Super`, `Wan-AI/Wan2.6-I2V`, `ByteDance/Seedance-1.5-Pro`, `nvidia/Cosmos3-Nano`, `Wan-AI/Wan2.7-I2V`, `Wan-AI/Wan3.0-Video`, `Wan-AI/Wan2.1-T2V-1.3B`, `Pixverse/Pixverse-6-I2V`, `FastVideo/LTX2-Distilled-Diffusers`, `google/veo-3.1`, `Pixverse/Pixverse-T2V-HD`, `ByteDance/Seedance-2.0`, `Pixverse/Pixverse-6-T2V`, `PrunaAI/p-video`, `Wan-AI/Wan2.1-T2V-14B`, `Bria/video_mask_by_prompt`, `Wan-AI/Wan2.6-T2V`, `PrunaAI/p-video-avatar`, `Bria/video_eraser`, `Wan-AI/Wan2.2-T2V-A14B`, `Bria/video_increase_resolution`, `google/veo-3.0`, `Pixverse/Pixverse-T2V`, `Bria/video_mask_by_key_points`, `FastVideo/FastWan2.2-TI2V-5B-FullAttn-Diffusers`, `google/veo-3.0-fast`, `FastVideo/FastWan-QAD-FP8-1.3B` |
| automatic-speech-recognition | `openai/whisper-base.en`, `openai/whisper-large-v3-turbo`, `openai/whisper-base`, `Qwen/Qwen3-ASR-1.7B`, `nvidia/Nemotron-3.5-ASR-Streaming-Multilingual-0.6b`, `openai/whisper-timestamped-medium.en`, `openai/whisper-medium.en`, `mistralai/Voxtral-Small-24B-2507`, `openai/whisper-timestamped-medium`, `openai/whisper-small.en`, `openai/whisper-tiny.en`, `openai/whisper-large-v3`, `mistralai/Voxtral-Mini-3B-2507`, `Qwen/Qwen3-ASR-0.6B` |
| text-to-speech | `inworld-ai/inworld-tts-1.5-max`, `hexgrad/Kokoro-82M`, `Zyphra/Zonos-v0.1-transformer`, `ResembleAI/chatterbox-turbo`, `inworld-ai/realtime-tts-1.5-mini`, `XiaomiMiMo/MiMo-V2.5-tts-voicedesign`, `inworld-ai/realtime-tts-2`, `inworld-ai/realtime-tts-1.5-max`, `Qwen/Qwen3-TTS`, `inworld-ai/inworld-tts-1.5-mini`, `ResembleAI/chatterbox`, `Qwen/Qwen3-TTS-VoiceDesign`, `XiaomiMiMo/MiMo-V2.5-tts-voiceclone`, `canopylabs/orpheus-3b-0.1-ft`, `XiaomiMiMo/MiMo-V2.5-tts`, `ResembleAI/chatterbox-multilingual`, `sesame/csm-1b`, `Audio8/Audio8-TTS-Preview-0.6b`, `bosonai/HiggsAudioV2.5`, `Zyphra/Zonos-v0.1-hybrid` |
| text-to-image | `Bria/blur_background`, `Bria/remove_background`, `Bria/erase`, `ClarityAI/crystal`, `Bria/enhance`, `black-forest-labs/FLUX-1-Redux-dev`, `Bria/erase_foreground` |
| zero-shot-image-classification | `openai/clip-vit-base-patch32`, `openai/clip-vit-large-patch14-336` |

</details>

### Prices that did not change

- [Anthropic/OpenAI/Gemini] Retained Standard token rates remain unchanged. Newly recorded service and tool rates do not announce provider price changes.
- [DeepInfra] Standard prices remain unchanged except Hy3. Sixty-five enabled models with contexts greater than 200,000 tokens retain verified flat Standard rates.
- [Groq] All five models retain Standard prices, cached-input prices, and context/output limits. Qwen 3.8 retains its explicitly published 131,042-token context. No Groq context exceeds 200,000 tokens.
- [Groq] GPT OSS 120B retains Batch input/output rates of $0.075/$0.30. GPT OSS 20B retains $0.0375/$0.15. Batch does not stack with cache discounts. Other cataloged models lack documented Batch eligibility. [Batch guide](https://console.groq.com/docs/batch).
- [Groq] Cache-write rates remain null because Groq publishes no separate creation rate. Qwen cache-read rates remain null because caching support is undocumented.
- [xAI] All seven text models retain Standard prices and the 200,000-token long-context threshold. Four eligible models retain the 20% Batch discount.

<details>
<summary>Models with flat long-context prices</summary>

These models have contexts greater than 200,000 tokens and published flat Standard text rates.
Vertex Gemini 3 Flash Preview is the exception: its Standard output rate remains unpublished.

| Provider | Models |
| --- | --- |
| DeepInfra | `anthropic/claude-fable-5`, `anthropic/claude-opus-4-7`, `anthropic/claude-opus-4-8`, `anthropic/claude-opus-5`, `anthropic/claude-sonnet-4-6`, `anthropic/claude-sonnet-5`, `ByteDance/Seed-1.8`, `ByteDance/Seed-2.0-code`, `ByteDance/Seed-2.0-mini`, `ByteDance/Seed-2.0-pro`, `deepseek-ai/DeepSeek-V4-Flash`, `deepseek-ai/DeepSeek-V4-Flash-0731`, `deepseek-ai/DeepSeek-V4-Pro`, `deepseek-ai/DeepSeek-V4-Pro-0813`, `google/gemini-2.5-flash`, `google/gemini-2.5-pro`, `google/gemini-3.1-flash-lite`, `google/gemini-3.1-pro`, `google/gemini-3.5-flash`, `google/gemini-3.7-flash`, `google/gemma-4-26B-A4B-it`, `google/gemma-4-31B-it`, `google/gemma-4-31B-it-turbo`, `meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8`, `meta-llama/Llama-4-Scout-17B-16E-Instruct`, `MiniMaxAI/MiniMax-M3`, `moonshotai/Kimi-K2.6`, `moonshotai/Kimi-K2.7-Code`, `moonshotai/Kimi-K3`, `nvidia/Nemotron-3-Nano-30B-A3B`, `nvidia/NVIDIA-Nemotron-3-Super-120B-A12B`, `nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B`, `nvidia/NVIDIA-Nemotron-3.5-Lightning`, `Qwen/Qwen3-235B-A22B-Instruct-2507`, `Qwen/Qwen3-Coder-480B-A35B-Instruct-Turbo`, `Qwen/Qwen3-Max`, `Qwen/Qwen3-Max-Thinking`, `Qwen/Qwen3-Next-80B-A3B-Instruct`, `Qwen/Qwen3-VL-235B-A22B-Instruct`, `Qwen/Qwen3-VL-30B-A3B-Instruct`, `Qwen/Qwen3.5-122B-A10B`, `Qwen/Qwen3.5-27B`, `Qwen/Qwen3.5-35B-A3B`, `Qwen/Qwen3.5-397B-A17B`, `Qwen/Qwen3.5-9B`, `Qwen/Qwen3.6-27B`, `Qwen/Qwen3.6-35B-A3B`, `Qwen/Qwen3.7-Max`, `Qwen/Qwen3.8-2.4T-A95B`, `Qwen/Qwen3.8-27B`, `Qwen/Qwen3.8-Max`, `stepfun-ai/Step-3.7-Flash`, `thinkingmachines/Inkling`, `thinkingmachines/Inkling-Small`, `XiaomiMiMo/MiMo-V2.5`, `XiaomiMiMo/MiMo-V2.5-Pro`, `zai-org/GLM-4.6`, `zai-org/GLM-4.7`, `zai-org/GLM-5.1`, `zai-org/GLM-5.2`, `zai-org/GLM-5.3-Flash`, `zai-org/GLM-5.3`, `deepseek-ai/DeepSeek-V4-Flash-Vision-Exp`, `inclusionAI/Ling-3.0-flash-Fin`, `deepseek-ai/DeepSeek-V4.1-Flash` |
| Anthropic | `claude-opus-5`, `claude-fable-5-1`, `claude-mythos-5-1`, `claude-fable-5`, `claude-mythos-5`, `claude-opus-4-8`, `claude-sonnet-5`, `claude-opus-4-7`, `claude-sonnet-4-6`, `claude-opus-4-6` |
| OpenAI | `gpt-5.6-cyber`, `gpt-daybreak-red-latest`, `chat-latest`, `gpt-5-nano`, `gpt-5-mini`, `gpt-5`, `gpt-5.1-codex-mini`, `gpt-5.1-codex-max`, `gpt-5.3-codex`, `gpt-5.2-codex`, `gpt-5.1-codex`, `gpt-5-codex`, `gpt-5-pro`, `gpt-5.2-pro`, `gpt-5.2`, `gpt-5.1`, `gpt-4.1`, `gpt-4.1-mini`, `gpt-4.1-nano`, `gpt-5.4-mini`, `gpt-5.4-nano` |
| Gemini | `gemini-3.8-flash`, `gemini-3.7-flash`, `gemini-3.6-flash`, `gemini-3.5-flash`, `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`, `gemini-3-flash-preview`, `gemini-2.5-flash`, `gemini-2.5-flash-lite` |
| Vertex | `vertex/gemini-3.8-flash`, `vertex/gemini-3.7-flash`, `vertex/gemini-3.6-flash`, `vertex/gemini-3.5-flash`, `vertex/gemini-3.5-flash-lite`, `vertex/gemini-3.1-flash-lite`, `vertex/gemini-2.5-flash`, `vertex/gemini-2.5-flash-lite`, `vertex/moonshotai/kimi-k2-thinking-maas`, `vertex/qwen/qwen3-235b-a22b-instruct-2507-maas`, `vertex/qwen/qwen3-coder-480b-a35b-instruct-maas`, `vertex/qwen/qwen3-next-80b-a3b-instruct-maas`, `vertex/qwen/qwen3-next-80b-a3b-thinking-maas`, `vertex/zaiorg/glm-5.2-maas`, `vertex/google/gemma-4-26b-a4b-it-maas`, `vertex/meta/llama-4-maverick-17b-128e-instruct-maas`, `vertex/meta/llama-4-scout-17b-16e-instruct-maas`, `vertex/gemini-3-flash-preview` |
| VertexAnthropic | `claude-fable-5-1`, `claude-opus-5`, `claude-sonnet-5`, `claude-fable-5`, `claude-opus-4-8`, `claude-opus-4-7`, `claude-sonnet-4-6`, `claude-opus-4-6` |

</details>

### Prices that differ from the direct-API catalogs

- [Vertex] Gemini 2.5 Flash-Lite Batch/Flex audio input costs $0.05 per million tokens, compared with $0.15 through direct Gemini.
- [Vertex] Gemini 3 Flash Preview Batch/Flex audio cache reads remain null. Gemini 2.5 Batch/Flex tables omit cache columns. Direct Gemini publishes corresponding cache-read rates.
- [Vertex] Gemini 3 Flash Preview lacks a published Standard output rate, despite direct Gemini's $3 rate.
- [Vertex] Hosted grounding costs $14 per 1,000 Gemini 3 queries. Gemini 2.5 Search, Enterprise Web, and Maps cost $35, $45, and $25 per 1,000 operations. Cache storage and creation retain hosted prices.
- [VertexAnthropic] Sonnet 4.5's long-context threshold includes 200,000 tokens. Direct-provider service prices do not establish hosted service availability.

### Capabilities that differ from the direct-API catalogs

- [VertexAnthropic] Hosted tables omit direct code execution, file upload, and structured outputs. Some newer Claude tables also omit reasoning. The catalog retains hosted claims only.
- [Vertex] Grok mirrors omit direct web search. Gemini 2.5 Flash Image accepts 32,768 input tokens, compared with 65,536 through direct Gemini. All Vertex image generators remain disabled.

### Sources and coverage

- [All] The full refresh and focused corrections cover all eight catalogs. Every starting record has a comparison entry or an explicit gap. Provider matches and structural checks do not establish complete field verification.
- [Groq] Access recovered later on September 14. Browser and HTTP checks now cover all five models and applicable pricing, capability, and lifecycle sources. The named conflicts and redirected tool-pricing page remain unresolved.
- [Gemini/Vertex] The media extension uses the September 14 source snapshots. It maps each changed field to its source and does not establish broader verification.
- [All] Supporting evidence remains under ignored `audits/`. Historical field gaps, source contradictions, and unresolved billing dimensions remain incomplete.

<details>
<summary>Provider sources and verification limits</summary>

- [Anthropic] All 33 records matched current model or lifecycle entries. Checks covered the [feed](https://platform.claude.com/docs/en/release-notes/api), [models](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), and [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations). [Fast-mode eligibility](https://platform.claude.com/docs/en/build-with-claude/fast-mode) limits the new cache prices to Opus 5 and Opus 4.8. Nine unpriced records were removed. Historical field gaps remain incomplete for eight retained records.
- [OpenAI] All 74 starting records and both additions have comparison entries. Checks covered the [feed](https://developers.openai.com/api/docs/changelog), [comparison table](https://developers.openai.com/api/docs/models/compare), [pricing](https://developers.openai.com/api/docs/pricing), and [deprecations](https://developers.openai.com/api/docs/deprecations). Model pages establish [GPT-5.3-Codex tools](https://developers.openai.com/api/docs/models/gpt-5.3-codex) and [GPT-5.2-Codex tools](https://developers.openai.com/api/docs/models/gpt-5.2-codex). The [embeddings guide](https://developers.openai.com/api/docs/guides/embeddings) establishes input limits.
- [Gemini] All 25 records have comparison entries. Checks covered the [feed](https://ai.google.dev/gemini-api/docs/changelog), [models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), and [deprecations](https://ai.google.dev/gemini-api/docs/deprecations). Models without published inference prices were removed. The later media extension records the supported service rates.
- [Anthropic/OpenAI/Gemini] The feeds contain no entries after September 11. Scripted comparisons cover all 132 starting records and the two additions. Another 164 supplementary checks found no remaining drift within checked fields. These checks do not resolve the named gaps. Main pricing pages passed earlier Browser checks. Follow-up linked guides were fetched successfully, but Browser rendering was then unavailable.
- [DeepInfra] All 298 records match the [unfiltered index](https://api.deepinfra.com/models/list). All 373 provider detail documents were fetched. The [blog](https://deepinfra.com/blog) has no entry after September 11. Browser checks covered [pricing](https://deepinfra.com/pricing), [Hy3](https://deepinfra.com/tencent/Hy3), [Janus-Pro-7B's API](https://deepinfra.com/deepseek-ai/Janus-Pro-7B/api), and [Batch pricing](https://docs.deepinfra.com/batch/introduction). Of 294 in-mode comparisons, 198 have no unresolved fields and 96 retain named gaps. Four rerank records remain unchanged.
- [Vertex] All 65 starting records match official model pages. The [feed](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes) ends September 9. Checks cover [open-model retirements](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/open-models), [partner retirements](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/partner-models), and 57 [rendered pricing tables](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing). The [cache overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/context-cache/context-cache-overview) establishes cache-creation charges. All sources were accessible. Unpublished fields remain explicit gaps.
- [Vertex] Nine hosted pages publish no maximum output, so these fields remain absent. The models are `xai/grok-4.6`, `xai/grok-4.3`, `xai/grok-4.20-reasoning`, and `xai/grok-4.20-non-reasoning`. They also include `xai/grok-4.1-fast-reasoning`, `xai/grok-4.1-fast-non-reasoning`, `mistralai/mistral-medium-3`, `mistralai/mistral-small-2503`, and `mistralai/codestral-2`.
- [xAI] All 10 records matched the [model index](https://docs.x.ai/developers/models) and individual model pages. The comparison includes [rendered pricing](https://docs.x.ai/developers/pricing), [rate limits](https://docs.x.ai/developers/rate-limits), and [Priority processing](https://docs.x.ai/developers/advanced-api-usage/priority-processing). The [feed](https://docs.x.ai/developers/release-notes) has no entries after September 11. Retirement sources cover [May redirects](https://docs.x.ai/developers/migration/may-15-retirement) and [November image retirement](https://docs.x.ai/developers/migration/imagine-image-quality-nov-2). The reasoning contradiction remains unresolved.
- [Groq] This run read the change feed first, using 2026-09-07 as the previous broad source-coverage baseline. Later partial runs did not advance unchecked coverage. The [feed](https://console.groq.com/docs/changelog) still ends on 2026-04-18. The latest [deprecation notice](https://console.groq.com/docs/deprecations) remains 2026-08-16.
- [Groq] Browser checks covered the index, all five model pages, deprecations, and the Developer-plan rate table. They also covered vision, reasoning, structured outputs, caching, tool guides, Batch, Flex, Performance, service tiers, and both Compound pages.
- [Groq] HTTP fetches supplied source text for a scripted comparison of every existing field and every additional-price cell. Local evidence under ignored `audits/2026-09-14/groq-focused/` records source URLs, statuses, exclusions, and comparisons.
- [DeepInfra] Janus-Pro-1B browser checks covered its [model page](https://deepinfra.com/deepseek-ai/Janus-Pro-1B) and [API example](https://deepinfra.com/deepseek-ai/Janus-Pro-1B/api).

</details>

# 2026-09-11 TARS MODEL UPDATE

## Pricing contract and migration:

- `schemas/models.ts` now defines a closed additional-pricing contract shared with the runtime validator. Token rates use explicit service prefixes and optional `_high_context` suffixes.
- Direct xAI records use `limits.high_context_comparison: "gte"` at 200,000 input tokens. An omitted comparison retains the existing `gt` behavior, including Vertex mirrors.
- Migrated 158 models from provisional nested pricing, service multipliers, and regional `extra` fields.
- Preserved 44 raw billing entries in local evidence files as unresolved mappings. The catalog cannot calculate those image-unit, media, or native-service charges. Existing availability flags remain unchanged by this shape migration.
- Removed `batch_discount_multiplier` from all 137 affected records and from the schema. Existing absolute Batch rates remain intact; 105 records gain explicit input/output cells. Unknown prices remain null.
- Batch prices use provider-specific cache and long-context cells. Readers must use absolute Batch prices directly; removing the factor is a breaking change.
- Groq receives only an arithmetic conversion of its two existing Batch entries; current source verification remains blocked. Separate Batch media dimensions are not inferred.
- Both local update skills now share [one pricing contract](docs/schema.md), including source coverage, exact thresholds, and promotion rules. Production consumer compatibility remains unverified outside this repository.

## New Models:

- [OpenAI] `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare` launched on September 8 and generate or edit images from text and images. Text input costs $5 and cached text input costs $1.25 per 1M tokens. Image input costs $8, cached image input costs $2, and image output costs $30 per 1M tokens. Both support six quality settings. Images can contain up to 8,294,400 pixels, with a maximum edge of 3,840 pixels. OpenAI does not publish a fixed price per image for these models.
- [OpenAI] `gpt-audio-1.5`, `gpt-audio`, and `gpt-audio-mini` accept text and audio through Chat Completions. They return text or audio and support tool calls. Each has a 128,000-token context and a 16,384-token output limit. Text input/output costs $2.50/$10 for the first two models and $0.60/$2.40 for Mini, per 1M tokens. Audio input/output costs $32/$64 for the first two models and $10/$20 for Mini, per 1M tokens.
- [DeepInfra] `deepseek-ai/DeepSeek-V4.1-Flash` accepts text and images and returns text. It supports reasoning, tool calls, structured output, and prompt caching. Context is 1,048,576 tokens; maximum output is 131,072 tokens. Input costs $0.20, cached input costs $0.006, and output costs $0.60 per 1M tokens.
- [DeepInfra] `inclusionAI/Ling-3.0-flash-VL` accepts text, images, and video and returns text. It supports reasoning, tool calls, structured output, and prompt caching. Context is 131,072 tokens; maximum output is 32,768 tokens. Input costs $0.06, cached input costs $0.012, and output costs $0.18 per 1M tokens.
- [DeepInfra] Added 24 available image models from Black Forest Labs, Bria, ByteDance, Google, PrunaAI, Qwen, Stability AI, and Wan. These models accept text; some also accept images. The table below gives their billing rates. Provider billing units can depend on image size and generation steps.
- [Vertex] `gemini-3-flash-preview` accepts text, images, audio, video, and PDF documents. It supports reasoning, tool calls, structured output, search, code execution, and computer use. Context is 1,048,576 tokens; maximum output is 65,536 tokens. Text input costs $0.50, cached text input costs $0.05, and output costs $3 per 1M tokens. Audio input costs $1 per 1M tokens.

| Model | Published billing rate | Input | Billing basis or limit |
| --- | --- | --- | --- |
| [DeepInfra] `black-forest-labs/FLUX-1-schnell` | $0.0005 per image unit | text | 1024 × 1024 pixels; 1 steps |
| [DeepInfra] `black-forest-labs/FLUX-2-pro` | $0.015 per image unit | text + image | Usage comes from provider-reported cost |
| [DeepInfra] `Bria/fibo_edit` | $0.04 per image unit | text + image | No token-context limit published |
| [DeepInfra] `Bria/Bria-3.2-vector` | $0.04 per image unit | text | No token-context limit published |
| [DeepInfra] `stabilityai/sdxl-turbo` | $0.0002 per image unit | text | 1024 × 1024 pixels; 5 steps |
| [DeepInfra] `google/gemini-3-pro-image` | $120 per 1M billed image tokens | text + image | No token-context limit published |
| [DeepInfra] `black-forest-labs/FLUX-1-dev` | $0.009 per image unit | text | 1024 × 1024 pixels; 25 steps |
| [DeepInfra] `black-forest-labs/FLUX-2-max` | $0.1 per image unit | text + image | Usage comes from provider-reported cost |
| [DeepInfra] `Qwen/Qwen-Image-Max` | $0.075 per image unit | text | No token-context limit published |
| [DeepInfra] `Qwen/Qwen-Image-Edit` | $0.025 per image unit | text + image | 1024 × 1024 pixels; 25 steps |
| [DeepInfra] `google/nano-banana-2-lite` | $30 per 1M billed image tokens | text + image | No token-context limit published |
| [DeepInfra] `black-forest-labs/FLUX-2-klein-9b` | $0.015 per image unit | text + image | 1024 × 1024 pixels |
| [DeepInfra] `Bria/expand` | $0.04 per image unit | text + image | No token-context limit published |
| [DeepInfra] `google/nano-banana-pro` | $120 per 1M billed image tokens | text + image | No token-context limit published |
| [DeepInfra] `Bria/fibo` | $0.04 per image unit | text + image | No token-context limit published |
| [DeepInfra] `black-forest-labs/FLUX-2-klein-4b` | $0.014 per image unit | text + image | 1024 × 1024 pixels |
| [DeepInfra] `google/nano-banana-2` | $60 per 1M billed image tokens | text + image | No token-context limit published |
| [DeepInfra] `Wan-AI/Wan2.6-T2I` | $0.03 per image unit | text | No token-context limit published |
| [DeepInfra] `black-forest-labs/FLUX.1-Kontext-dev` | $0.01 per image unit | text + image | 1024 × 1024 pixels; 25 steps |
| [DeepInfra] `black-forest-labs/FLUX-1.1-pro` | $0.04 per image unit | text | No token-context limit published |
| [DeepInfra] `ByteDance/Seedream-4` | $0.04 per image unit | text + image | No token-context limit published |
| [DeepInfra] `black-forest-labs/FLUX-2-dev` | $0.01 per image unit | text + image | 1024 × 1024 pixels; 28 steps |
| [DeepInfra] `PrunaAI/p-image` | $0.005 per image unit | text | No token-context limit published |
| [DeepInfra] `Bria/Bria-3.2` | $0.04 per image unit | text | No token-context limit published |


## Price Changes:

- [DeepInfra] The following prices include the active promotional discount. Amounts are USD per 1M tokens. The provider gives no promotion end dates.

| Model | Input: previous → current | Cached input: previous → current | Output: previous → current |
| --- | --- | --- | --- |
| [DeepInfra] `stepfun-ai/Step-3.7-Flash` | $0.2 → $0.16 | $0.04 → $0.032 | $1.15 → $0.92 |
| [DeepInfra] `tencent/Hy3` | $0.14 → $0.07 | $0.035 → $0.0175 | $0.58 → $0.29 |
| [DeepInfra] `XiaomiMiMo/MiMo-V2.5` | $0.4 → $0.133 | $0.08 → $0.00266 | $2 → $0.266 |
| [DeepInfra] `XiaomiMiMo/MiMo-V2.5-Pro` | $1 → $0.39 | $0.2 → $0.078 | $3 → $1.17 |
| [DeepInfra] `zai-org/GLM-5.2` | $0.75 → $0.4875 | $0.14 → $0.091 | $2.4 → $1.56 |
| [DeepInfra] `zai-org/GLM-5.3-Flash` | $0.15 → $0.075 | $0.03 → $0.015 | $0.5 → $0.25 |
| [DeepInfra] `deepseek-ai/DeepSeek-V4-Flash-Vision-Exp` | $0.44 → $0.2156 | $0.14 → $0.00686 | $1.32 → $0.6468 |


- [Gemini] `gemini-robotics-er-2-preview` input/output prices fall from $2/$10 to $1/$5 per 1M tokens through December 31, 2026. Cached input falls from $0.20 to $0.10. Cache storage falls from $1 to $0.50 per 1M tokens per hour.
- [Gemini] `gemini-robotics-er-2-streaming-preview` also costs $1/$5 for input/output per 1M tokens through December 31. Its Live API requirement still prevents catalog access.
- [DeepInfra] `zai-org/GLM-5.2` cache writes cost $0.609375 for five-minute retention and $0.975 for one-hour retention, per 1M tokens.

## Deprecated Models:

- [OpenAI] `gpt-audio` and `gpt-audio-mini` retire on January 20, 2027. OpenAI announced this on July 20. Both remain available. The replacement is `gpt-audio-1.5`.
- [xAI] `grok-imagine-image-quality` remains available until November 2, 2026. We restored catalog access during the notice period. After retirement, xAI redirects requests to `grok-imagine-image-2.0` at low quality.

## Retired Models:

- [DeepInfra] `MiniMaxAI/MiniMax-M2.7`, `zai-org/GLM-5`, and `zai-org/GLM-4.7-Flash` shut down on September 10. Their replacements are `MiniMaxAI/MiniMax-M3`, `zai-org/GLM-5.2`, and `zai-org/GLM-5.3-Flash`, respectively.
- [DeepInfra] Added 89 disabled historical records that the provider still lists. These are catalog coverage additions, not new shutdown announcements. Local evidence files record each model and its source.

## Other Updates:

- [DeepInfra] Added published maximum output limits to 44 existing records. Added prompt caching and service tier rates where the provider lists them.
- [OpenAI] Corrected the Daybreak names to `gpt-daybreak-blue-latest` and `gpt-daybreak-red-latest`. Both still require separate provider approval. Added published streaming, file search, and prompt caching support where missing.
- [OpenAI] Added 68 published Batch, Flex, and Fast price rows across 32 records. These additions include exact cached rates and published long-context rates.
- [OpenAI] Removed unsupported code execution claims from `gpt-5.3-codex` and `gpt-5.2-codex`. Removed file search claims from the two deep-research models. Their current model pages do not list these abilities.
- [OpenAI] Removed incorrect deprecation flags from `gpt-4o`, `gpt-4o-2024-08-06`, and `gpt-4o-2024-11-20`. OpenAI gives no shutdown date for these names. The May 2024 snapshot still retires on October 23.
- [Gemini] Added documented file search support. Added video input to the two Gemini 3.1 image models and PDF input to Flash-Lite Image. Removed unsupported tool calls from Flash-Lite Image. Removed unsupported caching and structured output from Gemini 2.5 Flash Image.
- [Vertex] Gemini 2.5 Flash Image accepts at most 32,768 input tokens, rather than the catalog's previous 65,536. Added documented PDF, video, and system instruction support to affected Gemini records.
- [VertexAnthropic] Restored access to `claude-opus-4-1`. Google gives an earliest possible retirement date, not a confirmed shutdown. Removed tentative shutdown dates and abilities absent from Google's capability tables.

## Notes:

### Models that are added but not enabled

- [DeepInfra] These 11 active models lack a published OpenAI-compatible endpoint flag. Their native endpoints remain documented. They have no catalog backend URL until compatible routing is established.

- [DeepInfra] `ClarityAI/flux`.
- [DeepInfra] `ByteDance/Seedream-4.5`.
- [DeepInfra] `deepseek-ai/Janus-Pro-7B`.
- [DeepInfra] `Wan-AI/Wan2.6-Image-Edit`.
- [DeepInfra] `PrunaAI/p-image-Edit`.
- [DeepInfra] `Bria/gen_fill`.
- [DeepInfra] `Bria/replace_background`.
- [DeepInfra] `Wan-AI/Wan2.7-Image-Edit`.
- [DeepInfra] `ClarityAI/creative`.
- [DeepInfra] `Qwen/Qwen-Image-Edit-Max`.
- [DeepInfra] `deepseek-ai/Janus-Pro-1B`.

- [DeepInfra] The 89 historical additions remain disabled because their published shutdown dates have passed.
- [Vertex] `multimodalembedding@001` accepts text, images, and video and returns embeddings. Text context is 32 tokens. The pricing table uses an undefined “count” unit for text and video. The record preserves those prices but remains disabled until billing units are clear.

### Corrections to earlier updates

- [DeepInfra] The September 7 and September 8 blocks retained list prices despite active promotions. This update records the prices billed today. The September 7 cached price for `DeepSeek-V4-Flash-Vision-Exp` was also wrong. Its undiscounted cached rate is $0.014, not $0.14, per 1M tokens.
- [DeepInfra] The September 7 block said retired model pages were unavailable. The provider's detail API still returns historical records. We used those records to complete catalog coverage.
- [DeepInfra] The September 7 block reported July shutdown dates for MiniMax-M2.1 and MiniMax-M2.5. The current provider timestamps give September 10. Both remain disabled.
- [VertexAnthropic] Earlier records treated “not sooner than” dates as confirmed retirements. This update removes those hard dates. Opus 4 and Sonnet 4 remain disabled because Google publishes no current prices for them.
- [Vertex] The September 7 block said Gemini 3 Flash had no output price. The current pricing table publishes $3 per 1M output tokens.
- [OpenAI] The September 7 block said Fast prices could not fit the schema. Provider-specific pricing fields can hold them. This update adds the published rates.
- [OpenAI] The September 8 block used Daybreak names without the required `gpt-` prefix. This update corrects both names and source links.
- [xAI] The September 7 notice gave a November shutdown date, but the record was already disabled. This update restores access before that date.

### Follow-up work

- [Groq] All five model checks remain blocked. The documentation host returned HTTP 403, Browser reported a blocked request, and the public pricing URL redirected to the homepage. Model facts and Standard prices remain unchanged; the Batch shape migration converts two existing factors to absolute rates. The affected names are `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `qwen/qwen3.6-27b`, `qwen/qwen3.8-27b`, and `openai/gpt-oss-safeguard-20b`.
- [Gemini] On January 1, 2027, Robotics ER 2 input/output returns to $2/$10 per 1M tokens. Cached input returns to $0.20 and storage to $1 per 1M tokens per hour. The streaming variant also returns to $2/$10.
- [Gemini] On January 1, 2027, Gemini 3.8, 3.7, and 3.6 Flash input/output rises to $1.50/$7.50 per 1M tokens. Cached input rises to $0.15 and cache storage to $1 per 1M tokens per hour.
- [DeepInfra] Promotion end dates remain unpublished. The next run must check all seven discounts again. Their undiscounted input/cached/output rates are listed below.

| Model | Discount | List input | List cached input | List output |
| --- | --- | --- | --- | --- |
| [DeepInfra] `stepfun-ai/Step-3.7-Flash` | 20% | $0.2 | $0.04 | $1.15 |
| [DeepInfra] `tencent/Hy3` | 50% | $0.14 | $0.035 | $0.58 |
| [DeepInfra] `XiaomiMiMo/MiMo-V2.5` | 5% | $0.14 | $0.0028 | $0.28 |
| [DeepInfra] `XiaomiMiMo/MiMo-V2.5-Pro` | 61% | $1 | $0.2 | $3 |
| [DeepInfra] `zai-org/GLM-5.2` | 35% | $0.75 | $0.14 | $2.4 |
| [DeepInfra] `zai-org/GLM-5.3-Flash` | 50% | $0.15 | $0.03 | $0.5 |
| [DeepInfra] `deepseek-ai/DeepSeek-V4-Flash-Vision-Exp` | 51% | $0.44 | $0.014 | $1.32 |


- [OpenAI] GPT-5.6 Sol promotional pricing lasts at least through November 21, 2026. OpenAI gives no definite increase date or replacement rate.
- [OpenAI] Some Batch, Flex, and Fast long-context cells contain a dash. The added service tables do not infer rates for those cells. GPT Image 2.5 has no published fixed per-image table. GPT Image 2's calculator does not estimate its token use.
- [OpenAI] GPT-6 Astra Fast mode is unavailable with EU data residency.
- [xAI] Grok Imagine Image 2.0 has one published $0.04 rate. The separate medium-quality price remains unpublished. Automatic quality selection can choose medium for editing; a medium price must not be inferred from the low price.
- [Vertex] The pricing page lists Gemini 2.5 Pro Computer Use Preview. Current model navigation did not establish its hosted model ID and limits. It remains outside the catalog pending that match.
- [VertexAnthropic] These earliest possible retirement dates are not confirmed shutdown dates.

| Model | Earliest possible date |
| --- | --- |
| [VertexAnthropic] `claude-fable-5-1` | 2027-03-01 |
| [VertexAnthropic] `claude-opus-5` | 2027-01-24 |
| [VertexAnthropic] `claude-sonnet-5` | 2026-12-24 |
| [VertexAnthropic] `claude-fable-5` | 2027-06-08 |
| [VertexAnthropic] `claude-opus-4-8` | 2027-05-28 |
| [VertexAnthropic] `claude-opus-4-7` | 2027-04-16 |
| [VertexAnthropic] `claude-opus-4-6` | 2027-02-05 |
| [VertexAnthropic] `claude-opus-4-5` | 2026-11-24 |
| [VertexAnthropic] `claude-sonnet-4-5` | 2026-09-29 |
| [VertexAnthropic] `claude-haiku-4-5` | 2026-10-15 |
| [VertexAnthropic] `claude-opus-4-1` | 2026-08-05 |
| [VertexAnthropic] `claude-opus-4` | 2026-05-14 |
| [VertexAnthropic] `claude-sonnet-4` | 2026-05-14 |

- [DeepInfra] Existing rerank records remain unchanged because AGENTS.md does not accept that mode. Local evidence files name those records.

### Schema and catalog changes

- [All] The catalogs contain 510 records after this update. Local comparison reports distinguish verified fields from fields not extracted.
- [Anthropic] Removed six names absent from the current index, ID guide, and retirement history: `claude-4-opus-20250514`, `claude-4-sonnet-20250514`, `claude-3-5-sonnet-latest`, `claude-3-opus-latest`, `claude-instant-1`, and `claude-2`.
- [DeepInfra] Local evidence files preserve raw image billing units and defaults. These do not map safely to flat per-image or text-token prices. New image records keep top-level token prices null. Native-only records keep `backendUrls` empty and `isEnabled` false.
- [DeepInfra] Flat Priority and Flex fields contain absolute rates, calculated once from current promotional token prices. GLM-5.2 explicit cache retention uses blocks of 1,024 tokens.
- [OpenAI] Flat `batch_*`, `flex_*`, and `fast_mode_*` fields store absolute service rates, including long-context overrides. Null cached cells remain null. Missing cached rates cannot be inferred from Standard prices.
- [VertexAnthropic] Removed `structured_outputs` from all 14 records because Google's model capability tables omit it. Removed `reasoning` from Fable 5.1, Opus 5, Sonnet 5, Fable 5, and Opus 4.5 for the same reason.
- [All] Pricing validation covers every catalog, including unknown keys, numeric units, media tables, and service-specific long-context rates. Regression checks cover invalid pricing and CLI failures.
- [All] `schemas/` contains the TypeScript reference in `models.ts` and `providers.ts`. Pricing guidance moves to `docs/pricing.md`. Runtime validation moves to `scripts/validate-catalogs.ts`, and ongoing regression checks move to `tests/`. Completed migration helpers and their tests remain in ignored local artifacts. `README.md` documents the layout, validation commands, and both updater skills.

### Models that stay out of the catalog

- [Anthropic] Voyage embedding models belong to another provider. Anthropic does not host an embedding model in this catalog.
- [OpenAI] `gpt-oss-120b` and `gpt-oss-20b` are open-weight models without hosted OpenAI prices. `gpt-5.4-cyber` has no published price. `gpt-5.5-cyber` lacks a standalone model page establishing its limits and abilities. Realtime-only, transcription, speech-only, video, moderation, and legacy completion endpoints do not match the accepted modes.
- [Gemini] Gemma 4 has no paid API price. Deep Research, Deep Research Max, and Antigravity use the Interactions API. Omni video models, Live-only models, speech models, Veo, and Lyria do not provide an accepted catalog route.
- [Groq] Enterprise-only models stay out. The accessible release notes identify MiniMax-M2.5 and Qwen3-VL-32B as Enterprise models. The current full list remains blocked.
- [DeepInfra] These image utilities have no text prompt input: `ClarityAI/crystal`, `Bria/blur_background`, `black-forest-labs/FLUX-1-Redux-dev`, `Bria/remove_background`, `Bria/erase`, `Bria/enhance`, and `Bria/erase_foreground`.
- [Vertex] Gemini Robotics ER has no listed hosted price. Imagen's discontinued endpoints remain outside this catalog despite historical pricing rows. Google's Imagen migration table lists the following discontinued names.

- [Vertex] `imagegeneration@002`.
- [Vertex] `imagegeneration@003`.
- [Vertex] `imagegeneration@004`.
- [Vertex] `imagegeneration@005`.
- [Vertex] `imagegeneration@006`.
- [Vertex] `imagetext@001`.
- [Vertex] `imagen-3.0-capability-001`.
- [Vertex] `imagen-3.0-capability-002`.
- [Vertex] `imagen-3.0-fast-generate-001`.
- [Vertex] `imagen-3.0-generate-001`.
- [Vertex] `imagen-3.0-generate-002`.
- [Vertex] `imagen-4.0-fast-generate-001`.
- [Vertex] `imagen-4.0-generate-001`.
- [Vertex] `imagen-4.0-ultra-generate-001`.

### Prices that did not change

- [Anthropic] Current standard token rates match the model pages. Historical retired records retain prices where current pages no longer publish them.
- [OpenAI] Existing standard token rates remain unchanged. The new service tables add coverage rather than change the provider's rates.
- [xAI] All seven text-model standard and long-context rates match the current pricing table. Image base rates remain unchanged.
- [Gemini] Existing prices outside Robotics ER 2 remain unchanged. The Pro models retain their documented long-context tiers.
- [Vertex] Existing published standard prices remain unchanged. The two Claude models without current prices remain disabled.
- [All] The following models have contexts above 200,000 tokens and no separate high-context surcharge. Each source lists one rate across the allowed input range. Groq is excluded from this statement because its checks remain blocked.

- [Anthropic] `claude-opus-5`.
- [Anthropic] `claude-fable-5-1`.
- [Anthropic] `claude-fable-5`.
- [Anthropic] `claude-opus-4-8`.
- [Anthropic] `claude-sonnet-5`.
- [Anthropic] `claude-opus-4-7`.
- [Anthropic] `claude-sonnet-4-6`.
- [Anthropic] `claude-opus-4-6`.
- [OpenAI] `chat-latest`.
- [OpenAI] `gpt-5-nano`.
- [OpenAI] `gpt-5-mini`.
- [OpenAI] `gpt-5`.
- [OpenAI] `gpt-5.3-codex`.
- [OpenAI] `gpt-5-pro`.
- [OpenAI] `gpt-5.2-pro`.
- [OpenAI] `gpt-5.2`.
- [OpenAI] `gpt-5.1`.
- [OpenAI] `gpt-4.1`.
- [OpenAI] `gpt-4.1-mini`.
- [OpenAI] `gpt-4.1-nano`.
- [OpenAI] `gpt-5.4-mini`.
- [OpenAI] `gpt-5.4-nano`.
- [Gemini] `gemini-3.8-flash`.
- [Gemini] `gemini-3.7-flash`.
- [Gemini] `gemini-3.6-flash`.
- [Gemini] `gemini-3.5-flash`.
- [Gemini] `gemini-3.5-flash-lite`.
- [Gemini] `gemini-3.1-flash-lite`.
- [Gemini] `gemini-3-flash-preview`.
- [Gemini] `gemini-2.5-flash`.
- [Gemini] `gemini-2.5-flash-lite`.
- [DeepInfra] `deepinfra/anthropic/claude-fable-5`.
- [DeepInfra] `deepinfra/anthropic/claude-opus-4-7`.
- [DeepInfra] `deepinfra/anthropic/claude-opus-4-8`.
- [DeepInfra] `deepinfra/anthropic/claude-opus-5`.
- [DeepInfra] `deepinfra/anthropic/claude-sonnet-4-6`.
- [DeepInfra] `deepinfra/anthropic/claude-sonnet-5`.
- [DeepInfra] `deepinfra/ByteDance/Seed-1.8`.
- [DeepInfra] `deepinfra/ByteDance/Seed-2.0-code`.
- [DeepInfra] `deepinfra/ByteDance/Seed-2.0-mini`.
- [DeepInfra] `deepinfra/ByteDance/Seed-2.0-pro`.
- [DeepInfra] `deepinfra/deepseek-ai/DeepSeek-V4-Flash`.
- [DeepInfra] `deepinfra/deepseek-ai/DeepSeek-V4-Flash-0731`.
- [DeepInfra] `deepinfra/deepseek-ai/DeepSeek-V4-Pro`.
- [DeepInfra] `deepinfra/deepseek-ai/DeepSeek-V4-Pro-0813`.
- [DeepInfra] `deepinfra/google/gemini-2.5-flash`.
- [DeepInfra] `deepinfra/google/gemini-2.5-pro`.
- [DeepInfra] `deepinfra/google/gemini-3.1-flash-lite`.
- [DeepInfra] `deepinfra/google/gemini-3.1-pro`.
- [DeepInfra] `deepinfra/google/gemini-3.5-flash`.
- [DeepInfra] `deepinfra/google/gemini-3.7-flash`.
- [DeepInfra] `deepinfra/google/gemma-4-26B-A4B-it`.
- [DeepInfra] `deepinfra/google/gemma-4-31B-it`.
- [DeepInfra] `deepinfra/google/gemma-4-31B-it-turbo`.
- [DeepInfra] `deepinfra/meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8`.
- [DeepInfra] `deepinfra/meta-llama/Llama-4-Scout-17B-16E-Instruct`.
- [DeepInfra] `deepinfra/MiniMaxAI/MiniMax-M3`.
- [DeepInfra] `deepinfra/moonshotai/Kimi-K2.6`.
- [DeepInfra] `deepinfra/moonshotai/Kimi-K2.7-Code`.
- [DeepInfra] `deepinfra/moonshotai/Kimi-K3`.
- [DeepInfra] `deepinfra/nvidia/Nemotron-3-Nano-30B-A3B`.
- [DeepInfra] `deepinfra/nvidia/NVIDIA-Nemotron-3-Super-120B-A12B`.
- [DeepInfra] `deepinfra/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B`.
- [DeepInfra] `deepinfra/nvidia/NVIDIA-Nemotron-3.5-Lightning`.
- [DeepInfra] `deepinfra/Qwen/Qwen3-235B-A22B-Instruct-2507`.
- [DeepInfra] `deepinfra/Qwen/Qwen3-Coder-480B-A35B-Instruct-Turbo`.
- [DeepInfra] `deepinfra/Qwen/Qwen3-Max`.
- [DeepInfra] `deepinfra/Qwen/Qwen3-Max-Thinking`.
- [DeepInfra] `deepinfra/Qwen/Qwen3-Next-80B-A3B-Instruct`.
- [DeepInfra] `deepinfra/Qwen/Qwen3-VL-235B-A22B-Instruct`.
- [DeepInfra] `deepinfra/Qwen/Qwen3-VL-30B-A3B-Instruct`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.5-122B-A10B`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.5-27B`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.5-35B-A3B`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.5-397B-A17B`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.5-9B`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.6-27B`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.6-35B-A3B`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.7-Max`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.8-2.4T-A95B`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.8-27B`.
- [DeepInfra] `deepinfra/Qwen/Qwen3.8-Max`.
- [DeepInfra] `deepinfra/stepfun-ai/Step-3.7-Flash`.
- [DeepInfra] `deepinfra/tencent/Hy3`.
- [DeepInfra] `deepinfra/thinkingmachines/Inkling`.
- [DeepInfra] `deepinfra/thinkingmachines/Inkling-Small`.
- [DeepInfra] `deepinfra/XiaomiMiMo/MiMo-V2.5`.
- [DeepInfra] `deepinfra/XiaomiMiMo/MiMo-V2.5-Pro`.
- [DeepInfra] `deepinfra/zai-org/GLM-4.6`.
- [DeepInfra] `deepinfra/zai-org/GLM-4.7`.
- [DeepInfra] `deepinfra/zai-org/GLM-5.1`.
- [DeepInfra] `deepinfra/zai-org/GLM-5.2`.
- [DeepInfra] `deepinfra/zai-org/GLM-5.3-Flash`.
- [DeepInfra] `deepinfra/zai-org/GLM-5.3`.
- [DeepInfra] `deepinfra/deepseek-ai/DeepSeek-V4-Flash-Vision-Exp`.
- [DeepInfra] `deepinfra/inclusionAI/Ling-3.0-flash-Fin`.
- [DeepInfra] `deepinfra/deepseek-ai/DeepSeek-V4.1-Flash`.
- [Vertex] `vertex/gemini-3.8-flash`.
- [Vertex] `vertex/gemini-3.7-flash`.
- [Vertex] `vertex/gemini-3.6-flash`.
- [Vertex] `vertex/gemini-3.5-flash`.
- [Vertex] `vertex/gemini-3.5-flash-lite`.
- [Vertex] `vertex/gemini-3.1-flash-lite`.
- [Vertex] `vertex/gemini-2.5-flash`.
- [Vertex] `vertex/gemini-2.5-flash-lite`.
- [Vertex] `vertex/moonshotai/kimi-k2-thinking-maas`.
- [Vertex] `vertex/qwen/qwen3-235b-a22b-instruct-2507-maas`.
- [Vertex] `vertex/qwen/qwen3-coder-480b-a35b-instruct-maas`.
- [Vertex] `vertex/qwen/qwen3-next-80b-a3b-instruct-maas`.
- [Vertex] `vertex/qwen/qwen3-next-80b-a3b-thinking-maas`.
- [Vertex] `vertex/zaiorg/glm-5.2-maas`.
- [Vertex] `vertex/google/gemma-4-26b-a4b-it-maas`.
- [Vertex] `vertex/meta/llama-4-maverick-17b-128e-instruct-maas`.
- [Vertex] `vertex/meta/llama-4-scout-17b-16e-instruct-maas`.
- [Vertex] `vertex/gemini-3-flash-preview`.
- [VertexAnthropic] `claude-fable-5-1`.
- [VertexAnthropic] `claude-opus-5`.
- [VertexAnthropic] `claude-sonnet-5`.
- [VertexAnthropic] `claude-fable-5`.
- [VertexAnthropic] `claude-opus-4-8`.
- [VertexAnthropic] `claude-opus-4-7`.
- [VertexAnthropic] `claude-sonnet-4-6`.
- [VertexAnthropic] `claude-opus-4-6`.

### Prices that differ from the direct-API catalogs

- [Vertex] Google Cloud and Gemini API cache storage and grounding prices remain provider-specific. Gemini 3 Flash uses Google's published $0.50/$3 input/output rates and $14 per 1,000 search requests.
- [VertexAnthropic] Opus 4.1 is available at Google's published $15/$75 input/output rate per 1M tokens. The direct Anthropic endpoint is retired.

### Capabilities that differ from the direct-API catalogs

- [VertexAnthropic] Google's capability tables control these records. Direct Claude abilities omitted by Google stay out, including code execution, file uploads, and the removed abilities listed above.
- [Vertex] Gemini 2.5 Flash Image has a 32,768-token input limit; the direct API page gives 65,536. Google documents PDF support on Vertex. Gemini 3.1 Flash-Lite Image also has different caching support across the two providers.
- [Vertex] Mistral Small's input table lists text, so the record no longer claims document input. Google's Grok pages do not establish native web search.

### Sources and coverage

- [All] Sources were read on September 11, 2026, using Browser and batched `curl` requests. Scripts compare every starting catalog record. Groq is explicitly incomplete. A provider match does not imply that every optional field was published or extracted.
- [All] Provider evidence and migration reports stay in the ignored local `audits/` directory. They are excluded from commits.
- [Anthropic] [Model index](https://platform.claude.com/docs/en/about-claude/models/overview), [pricing](https://platform.claude.com/docs/en/about-claude/pricing), [deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), and [release notes](https://platform.claude.com/docs/en/release-notes/api). Individual model pages and the context, caching, fast-mode, and tool guides supplement the index.
- [OpenAI] [Model index](https://developers.openai.com/api/docs/models), [pricing](https://developers.openai.com/api/docs/pricing), [deprecations](https://developers.openai.com/api/docs/deprecations), and [changelog](https://developers.openai.com/api/docs/changelog). Model pages, the image guide, and the fast-mode guide supply limits and abilities. Snapshot pages that return 404 use the family page; snapshot-specific fields remain unchanged without explicit evidence.
- [Gemini] [Models](https://ai.google.dev/gemini-api/docs/models), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [deprecations](https://ai.google.dev/gemini-api/docs/deprecations), and [changelog](https://ai.google.dev/gemini-api/docs/changelog). Shared model pages supply the Custom Tools and Robotics variants.
- [xAI] [Models](https://docs.x.ai/developers/models), [pricing](https://docs.x.ai/developers/pricing), [release notes](https://docs.x.ai/developers/release-notes), and [the image retirement notice](https://docs.x.ai/developers/migration/imagine-image-quality-nov-2). Per-model pages supply the remaining model facts.
- [DeepInfra] [Model list](https://api.deepinfra.com/models/list) and individual detail records at `https://api.deepinfra.com/models/<owner>/<name>`. Browser confirmed effective discounts and hosted tier prices. The site lists recent models; no separate usable change feed was found.
- [Vertex] [Pricing](https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing), [Claude models](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude), [partner deprecations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/partner-models), and [open-model deprecations](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/open-models). Browser displayed all 57 pricing tables. Model pages supply limits, abilities, regions, and dates. Google's release notes were also checked.
- [Groq] [Release notes](https://console.groq.com/docs/changelog) were accessible. [Models](https://console.groq.com/docs/models), deprecations, and capability pages were blocked. The five existing records remain unverified for this date; two receive the Batch shape migration only.

# 2026-09-08 TARS MODEL UPDATE

## Other Updates:
- [OpenAI] `gpt-6-astra`, `gpt-5.6-sol`, `gpt-5.6-terra`, `gpt-5.6-luna`, `gpt-5.5`, `gpt-5.5-pro`, `gpt-5.4`, `gpt-5.4-pro`, and `daybreak-blue-latest` — the records now give the long-context prices as dollar amounts. The prices did not change. A prompt of more than 272,000 input tokens costs twice the standard input and cached input price and one and a half times the output price, for the whole request.
- [OpenAI] `gpt-5.5-pro` — the record now carries the long-context price that OpenAI publishes: $60.00 input and $270.00 output per 1M tokens above 272,000 input tokens.
- [OpenAI] `gpt-5.6-cyber` and `daybreak-red-latest` — both models accept at most 272,000 input tokens, so a prompt cannot go above the long-context threshold. We removed the long-context price.
- [xAI] `grok-4.6`, `grok-4.5`, `grok-4.3`, `grok-4.20-0309-reasoning`, `grok-4.20-0309-non-reasoning`, `grok-4.20-multi-agent-0309`, and `grok-build-0.1` — the records now give the long-context prices as dollar amounts. The prices did not change. Prompts of 200k tokens or more cost twice the standard input, cached input, and output price, as before.
- [Gemini] `gemini-2.5-computer-use-preview-10-2025` — the model accepts 128k input tokens, so a prompt cannot reach the 200k long-context tier. We removed the long-context price.
- [Vertex] `gemini-3-pro-image` — the model has a 65k context window, so a prompt cannot reach the 200k long-context tier. We removed the long-context price.
- [Vertex] `grok-4.3` — the Agent Platform model page gives a 200k context length, so a prompt cannot go above the 200k threshold. We removed the long-context price. The direct xAI record keeps its 1M context window and its long-context price.

## Notes:

### Corrections to earlier updates
- [OpenAI] Ten records stated the long-context tier as a pair of multipliers inside `additionalPricePerMillion.extra`, so a reader had to multiply to learn the price. Two of the ten are for models that cannot reach the threshold. This update writes the prices out and removes the two.
- [Vertex] The 2026-09-07 update added the three `_high_context` price fields and `limits.high_context: 200000` to `gemini-3-pro-image`. The model has a 65,536 token context window, so the tier is unreachable. This update removes the fields.
- [Gemini] The 2026-08-31 update added `high_context: 200000` to `gemini-2.5-computer-use-preview-10-2025`. The model has a 128,000 token input limit, so the tier is unreachable. This update removes the threshold and the two tier prices.
- [Anthropic] `claude-sonnet-4-0` and `claude-sonnet-4-20250514` carried four `_high_context` price fields with no `limits.high_context` and a 200k context window. Both records are retired. This update removes the four fields.

### Schema and catalog changes
- One shape for long-context pricing in every catalog, across three thresholds: 200,000 tokens at Anthropic, Google, and xAI, and 272,000 at OpenAI. `limits.high_context` holds the input-token threshold, and `additionalPricePerMillion` holds the absolute prices above it in `input_tokens_price_per_million_high_context`, `output_tokens_price_per_million_high_context`, `cached_tokens_price_per_million_high_context`, `caching_tokens_price_per_million_high_context`, and `caching_1h_per_million_high_context`. The tier applies to a request whose input token count is greater than the threshold.
- `schemas/models.ts` removes `high_context_multiplier` from `AdditionalPricing`, adds `caching_1h_per_million_high_context`, and states the rule in the comments. A prompt must be able to go above `limits.high_context`, so the threshold sits below the input ceiling.
- New `schemas/validate.ts`. Run `bun schemas/validate.ts` to check every catalog. It rejects a tier written as a ratio, a tier price without a threshold, a threshold without input and output tier prices, a threshold a prompt cannot go above, a tier price below the base price, and an unknown `high_context` key. The script exits with code 1 and one `file:model: reason` line per violation.
- [xAI] The seven chat records replace `high_context_multiplier: 2` with `input_tokens_price_per_million_high_context`, `output_tokens_price_per_million_high_context`, and `cached_tokens_price_per_million_high_context`. The values are the ones on the xAI pricing page.
- [OpenAI] Nine records take `limits.high_context: 272000` and the absolute `*_high_context` prices. The ten records that carried `extra.input_tokens_above_272k_multiplier` and `extra.output_tokens_above_272k_multiplier` no longer do. OpenAI is the third threshold in the catalog after the 200k used by Anthropic, Google, and xAI.
- `schemas/validate.ts` now rejects a tier written as a ratio under any key in `additionalPricePerMillion`, `limits`, or either `extra` bag, not only `high_context_multiplier`. It also measures reachability against `limits.max_input_tokens` when the provider publishes one, and against `contextWindow` otherwise. The OpenAI multipliers sat in `extra`, where the first version of the script did not look.
- New `schemas/validate.test.ts` with nine cases, including both multiplier shapes and a threshold equal to the input cap. Run `bun schemas/validate.test.ts`.
- The `update-models` skill now runs the validator in the Validate step and carries a **Long-context tier** judgment call. A model with a context window above 200k and flat pricing is named under **Prices that did not change** on each run, so a missing tier means verified flat.
- The skill named `gemini-prod.json`. The file is `gemini.json`. The skill now uses the right name.

### Prices that did not change
- [Anthropic] All 22 priced records match the pricing page. The 17 records on the deprecation table match its status column.
- [OpenAI] All 64 records with a model page match on input, cached input, and output price, context window, and maximum output tokens. Only the shape of the long-context tier changed.
- [DeepInfra] All 172 records match the model list endpoint on price, context window, capabilities, modalities, and shutdown date.
- [Gemini] All 25 records match the pricing page and the model pages.
- [Vertex] All 49 records and all 14 VertexAnthropic records match the Agent Platform pricing tables. The 16 deprecated open models match the open-models deprecation page.
- [Groq] All 5 records match the model index on price, context window, maximum completion tokens, and rate limits.
- [OpenAI] `gpt-5.4-mini`, `gpt-5.4-nano`, `gpt-5.2`, `gpt-5.1`, `gpt-5`, and the GPT-4.1 family have flat pricing. `gpt-5.4-mini` and `gpt-5.4-nano` have a 400k context window but accept at most 272,000 input tokens.
- [xAI] All seven long-context tiers match the pricing page: 2x the standard input, cached input, and output price at 200k prompt tokens and above.
- [Gemini] `gemini-3.1-pro-preview`, `gemini-3.1-pro-preview-customtools`, and `gemini-2.5-pro` keep their long-context tiers. The Flash models have flat pricing across the 1M context window, as on 2026-09-07.
- [Anthropic] The current 1M context models have flat pricing across the window, as recorded on 2026-07-24 for `claude-opus-5`.

### Sources and coverage
- [xAI] `docs.x.ai/developers/pricing.md`, read on 2026-09-08. The table gives a `< 200k` and a `≥ 200k` row for each of the seven models.
- [Gemini] `ai.google.dev/gemini-api/docs/models/gemini-2.5-computer-use-preview-10-2025` gives a 128,000 token input limit. `ai.google.dev/gemini-api/docs/pricing` still prints a `> 200k` price for the model.
- [Vertex] `docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/3-pro-image` gives a 65,536 token context window. `.../models/partner-models/grok/grok-4-3` gives a 200,000 token context length. The Agent Platform pricing page prints a long-context column for both.
- [Anthropic] `platform.claude.com` release notes, models overview, pricing, model deprecations, context windows, and prompt caching, read on 2026-09-08. The caching page gives the per-model minimum cacheable prompt length.
- [OpenAI] `developers.openai.com` pricing, deprecations, changelog, and a model page for each of the 64 catalog models with one, read on 2026-09-08. The `models/compare.md` endpoint returns only the first four rows, so the per-model pages carry the comparison. The 272,000-token rule is stated on each model page and in the Long context columns of the pricing tables.
- [Gemini] `ai.google.dev/gemini-api/docs` changelog, models, pricing, and deprecations, read on 2026-09-08.
- [DeepInfra] `api.deepinfra.com/models/list` and the per-model endpoints, read on 2026-09-08.
- [Vertex] The Agent Platform pricing page returned all 57 tables to `curl` on 2026-09-08, so this run did not need a browser for it. The model pages, both deprecation pages, and the Grok pages were read the same way.
- [Groq] `console.groq.com/docs/models` was read in the browser on 2026-09-08; the host answers `curl` with an access-denied body. The index carries price, context window, maximum completion tokens, and rate limits, which covers every field in the 5 records.

### Follow-up work
- [Groq] The deprecations page, the changelog, and the capability pages started refusing requests part way through this run, in the browser as well as through `curl`. The 5 records were verified against the model index only. Read those pages on the next run and confirm the capability lists.
- [Gemini] Google publishes a scheduled price increase for `gemini-3.8-flash`, `gemini-3.7-flash`, and `gemini-3.6-flash` on 2027-01-01: input rises from $0.75 to $1.50, output from $3.75 to $7.50, and cached input from $0.075 to $0.15 per 1M tokens. The records keep the price in effect today.
- [Vertex] The pricing page lists Gemini 2.5 Pro Computer Use-Preview with a published price. The catalog has no record for it. Decide on the next run whether it belongs in `vertex.json`.
- [OpenAI] `daybreak-blue-latest` and `daybreak-red-latest` are aliases that point to `gpt-5.6-sol` and `gpt-5.6-cyber` today. Their long-context state follows whichever model the alias points to, so check it whenever OpenAI moves the alias.

# 2026-09-07 TARS MODEL UPDATE

## New Models:
- [OpenAI] `gpt-6-astra` — OpenAI's most capable model, made for the hardest end-to-end work: reasoning, coding, computer use, research, and document creation. OpenAI released the model on 2026-09-03. Text and image input, text output. 1.05M context, 922k max input, and 128k max output. $10.00 input, $1.00 cached input, $12.50 cache write, and $50.00 output per 1M tokens. Prompts of more than 272k tokens cost 2x input and 1.5x output. Batch and Flex cost 50% of the standard rate. Fast mode costs 2x. Reasoning effort accepts `low`, `medium`, `high`, `xhigh`, and `max`. The model does not accept the `none` effort, custom `temperature`, `top_p`, or `logprobs`. Tool calling needs the Responses API. The model supports web search, file search, image generation, code interpreter, computer use, structured outputs, and prompt caching.
- [DeepInfra] `zai-org/GLM-5.3` — a reasoning model from Z.ai for software engineering and long-horizon agent tasks. Text input and output. 1M context and 131k max output. $1.20 input, $0.12 cached input, and $4.00 output per 1M tokens. The model supports tool use, structured outputs, and prompt caching.
- [DeepInfra] `deepseek-ai/DeepSeek-V4-Flash-Vision-Exp` — DeepSeek's experimental multimodal model in the V4-Flash family. Text and image input, text output. 1M context and 262k max output. $0.44 input, $0.14 cached input, and $1.32 output per 1M tokens. The model supports tool use, structured outputs, prompt caching, and reasoning that you can turn off.
- [DeepInfra] `inclusionAI/Ling-3.0-flash-Fin` — a finance-tuned version of Ling-3.0-flash from Ant Group. Text input and output. 262k context. $0.06 input, $0.012 cached input, and $0.18 output per 1M tokens. The model supports tool use, structured outputs, and reasoning.
- [DeepInfra] `BAAI/bge-m3-multi-8k` — the BGE-M3 text embedding model with its full 8,192-token context. $0.01 per 1M input tokens.

## Price Changes:
- [DeepInfra] `anthropic/claude-sonnet-5` — $2.00/$10.00 → $3.00/$15.00 per 1M tokens.
- [DeepInfra] `deepseek-ai/DeepSeek-V4-Flash-0731` — input $0.08 → $0.06 per 1M tokens. The output price stays at $0.18.
- [Vertex] `gemini-3-pro-image` — Google now publishes the input price. Input costs $2.00 per 1M tokens for prompts up to 200k tokens and $4.00 above that. Cached input costs $0.20 and $0.40. Text output costs $12.00 and $18.00. The image output price stays at $120 per 1M tokens.

## Deprecated Models:
- [xAI] `grok-imagine-image-quality` — xAI announced the retirement on 2026-09-02. The shutdown date is 2026-11-02. After that date, requests to this name go to `grok-imagine-image-2.0` with `quality` set to `low`, at $0.04 per image. The aliases `grok-imagine-image-quality-latest` and `grok-imagine-image-pro` follow the same path. `grok-imagine-image` is not affected.
- [DeepInfra] `MiniMaxAI/MiniMax-M2.7`, `zai-org/GLM-5`, and `zai-org/GLM-4.7-Flash` — DeepInfra gives a shutdown date of 2026-09-10. Replacements: `MiniMaxAI/MiniMax-M3`, `zai-org/GLM-5.2`, and `zai-org/GLM-5.3-Flash`.

## Retired Models:
- [DeepInfra] `moonshotai/Kimi-K2.5` — shut down 2026-09-07. Replacement: `moonshotai/Kimi-K2.6`.
- [DeepInfra] 32 models that we marked as deprecated on 2026-08-31 are shut down. DeepInfra no longer serves a model page for them. The shutdown dates run from 2026-04-15 to 2026-08-24. The models are: `allenai/Olmo-3.1-32B-Instruct`, `allenai/olmOCR-2-7B-1025`, `anthropic/claude-3-7-sonnet-latest`, `anthropic/claude-4-opus`, `anthropic/claude-4-sonnet`, `deepseek-ai/DeepSeek-OCR`, `deepseek-ai/DeepSeek-R1-0528-Turbo`, `deepseek-ai/DeepSeek-R1-Distill-Llama-70B`, `deepseek-ai/DeepSeek-V3.1-Terminus`, `meta-llama/Llama-3.2-11B-Vision-Instruct`, `meta-llama/Meta-Llama-3-8B-Instruct`, `meta-llama/Meta-Llama-3.1-70B-Instruct`, `meta-llama/Meta-Llama-3.1-8B-Instruct`, `MiniMaxAI/MiniMax-M2.1`, `MiniMaxAI/MiniMax-M2.5`, `mistralai/Mixtral-8x7B-Instruct-v0.1`, `moonshotai/Kimi-K2-Instruct-0905`, `moonshotai/Kimi-K2-Thinking`, `moonshotai/Kimi-K2.5-Turbo`, `nvidia/Llama-3.1-Nemotron-70B-Instruct`, `nvidia/Llama-3.3-Nemotron-Super-49B-v1.5`, `nvidia/NVIDIA-Nemotron-Nano-12B-v2-VL`, `nvidia/NVIDIA-Nemotron-Nano-9B-v2`, `PaddlePaddle/PaddleOCR-VL-0.9B`, `Qwen/Qwen2.5-VL-32B-Instruct`, `Qwen/Qwen3-235B-A22B-Thinking-2507`, `Qwen/Qwen3-Coder-480B-A35B-Instruct`, `Qwen/Qwen3-Embedding-0.6B-batch`, `Qwen/Qwen3-Embedding-4B-batch`, `Qwen/Qwen3-Embedding-8B-batch`, `Sao10K/L3.3-70B-Euryale-v2.3`, and `zai-org/GLM-4.6V`. The 2026-08-31 update names the replacement for each model.

## Other Updates:
- [xAI] `grok-imagine-image-2.0` — the `quality` parameter now accepts `auto`, and `auto` is the default. Auto serves `low` for image generation and `medium` for image editing. xAI bills the quality that it serves. Image editing accepts up to 5 source images. The aspect ratios `21:9` and `5:2` are new.
- [DeepInfra] `google/gemma-4-31B-it-turbo` — the model accepts image input. We added vision to the record.
- [DeepInfra] `inclusionAI/Ling-3.0-flash` — the model supports structured outputs. We added the ability to the record.
- [DeepInfra] `BAAI/bge-m3-multi` — DeepInfra now truncates input to 512 tokens on this endpoint. The context window goes from 8,192 to 512. Use `BAAI/bge-m3-multi-8k` for the full context.
- [Groq] `qwen/qwen3.8-27b` — the record now carries the developer-plan rate limits of 250k tokens per minute and 1,000 requests per minute.

## Notes:

### Corrections to earlier updates
- [DeepInfra] The 2026-08-31 update said that DeepInfra publishes no shutdown date for deprecated models. This is not correct. The `deprecated` field in the model list is a unix timestamp of the shutdown date. A model with a date in the past has no model page, so we now treat it as retired. The 32 models in the Retired Models section carry that state from this update on. The 2026-08-31 records stored the timestamp as `deprecated_date`. We now store it as `retirement_date`.

### Follow-up work
- [DeepInfra] `deepseek-ai/DeepSeek-V4-Flash-Vision-Exp` carries a 51% discount with no end date in the provider list. The record keeps the list price, as for the `XiaomiMiMo` discounts in the 2026-08-17 block. Check the price again on the next run.
- [DeepInfra] `moonshotai/Kimi-K2.5` shut down at 04:19 UTC on 2026-09-07. The model page was still online at the time of this update. The record is disabled because the date has passed.
- [OpenAI] OpenAI publishes a Fast mode price for `gpt-6-astra` of $20.00 input and $100.00 output per 1M tokens. The catalog has no field for Fast mode prices, so the record does not carry them. Fast mode is not available for this model with EU data residency.
- [OpenAI] OpenAI publishes Batch prices for 17 older models that carry no batch multiplier in the catalog, for example `gpt-5.2`, `gpt-4.1`, and `o3`. The batch price is 50% of the standard price for all of them. Decide on the next run whether the records take `batch_discount_multiplier: 0.5`.
- [xAI] The `grok-imagine-image-2.0` record still gives one price of $0.04 per image for both `low` and `medium`. The pricing page gives one price. The migration guide says that `low` is $0.01 cheaper than `grok-imagine-image-quality`, which is $0.05. This agrees with $0.04 for `low`. xAI does not publish a separate `medium` price.
- [Vertex] Google publishes an input price of $0.50 for text and $1.00 for audio for `gemini-3-flash-preview`, but no output price. The model stays out of the catalog.
- [Vertex] The `gemini-3-pro-image` record carries no cache write price. The Agent Platform pricing table gives a cache hit price only.
- [Groq] The model page for `openai/gpt-oss-safeguard-20b` links to code execution, but the code execution page does not list the model. The record keeps no code execution, as the capability page is the source.
- The file `CHANGELOG_TEMP.MD` in the repository root is a copy of the 2026-08-31 block. It is not part of this update. Delete it if it is not needed.

### Schema and catalog changes
- [OpenAI] The new record raises the catalog count from 68 to 69. It takes `mode: responses`, `max_input_tokens: 922000`, and the same `extra` multipliers as `gpt-5.6-sol`.
- [DeepInfra] The four new records raise the catalog count from 168 to 172. 33 records take `isEnabled: false` and a `retirement_date`. Three records take `deprecated: true` and `retirement_date: 2026-09-10` and stay enabled. Every deprecated record gains a `retirement_date` from the provider timestamp.
- [xAI] `grok-imagine-image-quality` takes `deprecated: true`, `deprecated_date: 2026-09-02`, and `retirement_date: 2026-11-02`. The record stays enabled. `grok-imagine-image-2.0` gains `auto` in `options.quality` and `21:9` and `5:2` in `options.aspect_ratio`.
- [Vertex] `gemini-3-pro-image` takes `inputTokensPricePerMillion: 2.00`, the three `_high_context` price fields, and `limits.high_context: 200000`, as on `gemini-3.1-pro-preview`.

### Models that stay out of the catalog
- [Gemini] `lyria-3.5` — a music generation model in public preview since 2026-09-03. The model makes audio, so no catalog mode fits it.
- [DeepInfra] 81 models in the provider list carry a shutdown date in the past and have no model page. They were never in the catalog and stay out. Examples: `deepseek-ai/DeepSeek-R1`, `meta-llama/Meta-Llama-3.1-405B-Instruct`, and `mistralai/Mixtral-8x22B-Instruct-v0.1`.
- [DeepInfra] The four `rerank` records stay as they are. The mode is not in the accepted list.
- [Vertex] `gemini-3-flash-preview` — see Follow-up work.
- [Vertex] The Interactions API agents, the Live API models, the speech models, Imagen, Veo, Lyria, and `mistral-ocr-2505` stay out, as in the 2026-09-04 update.

### Prices that did not change
- [Anthropic] All 17 models on the pricing page match the catalog. The token prices, the cache prices, and the batch prices are the same as on 2026-09-04.
- [OpenAI] All 37 models on the standard pricing table match the catalog, apart from the new `gpt-6-astra`.
- [Gemini] All 22 models on the pricing page match the catalog. The three retired Imagen models are no longer on the pricing page.
- [xAI] All 7 chat models and 3 image models match the pricing page. The high-context prices match the 2x multiplier in the records.
- [DeepInfra] 166 of the 168 existing records match the provider list price.
- [Vertex] 48 of the 49 records match the Agent Platform pricing page. This covers the Gemini 2.5 and Gemini 3 models and the embedding models. It also covers the Grok, DeepSeek, Qwen, GLM, Kimi, MiniMax, gpt-oss, Gemma, Llama, Mistral, and E5 models.
- [VertexAnthropic] All 12 priced Claude records match the Agent Platform pricing page. The non-global prices stay at 1.1x.
- [Groq] All 5 records match the models index and the model pages. This covers the token prices, the cached input prices, the context windows, and the max output tokens.

### Sources and coverage
- Anthropic: release notes, models overview, pricing, and deprecations. No model change since 2026-09-04. The release notes of 2026-09-03 cover the `ant` CLI only.
- OpenAI: changelog, model comparison, pricing, deprecations, fast mode, and the GPT-6 Astra model page. The deprecations page has no new entry since 2026-08-26.
- Gemini: changelog, pricing, models, and deprecations. Only Lyria 3.5 is new.
- xAI: release notes, pricing, models, the two Imagine model pages, the image generation guide, and the retirement guide for 2026-11-02.
- DeepInfra: the model list endpoint and the detail endpoint for the new, changed, and retired models.
- Vertex and VertexAnthropic: the Agent Platform pricing page in Chrome, the open-model and partner-model deprecation pages, and the left-navigation model list. The deprecation pages and the model list have no change since 2026-09-04.
- Groq: changelog, models index, deprecations, rate limits, the five model pages, and the capability pages for vision, reasoning, structured outputs, prompt caching, tool use, browser search, web search, and code execution. The first fetch on this run returned an access error from the Groq edge. A later fetch succeeded. The deprecations page has no entry after 2026-08-16.
- We compared every record in all eight catalogs to the provider pages with a script. Price, cached price, context window, and deprecation state were part of the comparison.

# 2026-09-04 TARS MODEL UPDATE

## New Catalogs:

- [Vertex] `vertex.json` adds 49 models on Gemini Enterprise Agent Platform (Vertex AI). Google supplies 11 chat, four image-generation, and four embedding models. Partners supply 28 chat and two embedding models.
- [VertexAnthropic] `vertexanthropic.json` adds 14 Claude models. The existing `vertexanthropic/claude-*` targets in `anthropic.json` `fallback_policies` now resolve to records.

## New Models:

- [Anthropic] `claude-fable-5-1`, released 2026-09-01, supports demanding reasoning and long-running agent tasks. It accepts text, images, and PDFs and returns text, with 1M context and 128k maximum output. Prices per million tokens are $10 input, $50 output, $0.25 cached input, $12.50 for five-minute writes, and $20 for one-hour writes. Input/output prices match Claude Fable 5, while cached input costs one quarter of the rate on other Claude models. It always reasons, with `low`, `medium`, `high`, `xhigh`, and `max` effort settings and `high` as the default. Capabilities include tools, structured outputs, computer use, browser use, code execution, web search, and file upload.
- [Anthropic] `claude-mythos-5-1` provides the same model, modalities, limits, and prices to Project Glasswing participants. It remains disabled because access requires an invitation.
- [Gemini] `gemini-3.8-flash`, released 2026-09-02, supports software engineering, autonomous agents, and enterprise tasks. It accepts text, images, video, audio, and PDFs and returns text, with 1M context and 65k maximum output.

  Introductory prices per million tokens are $0.75 input, $0.075 cached input, and $3.75 output through 2026-12-31. Cache storage costs $0.50 per million tokens per hour. Reasoning settings are `low`, `medium`, and `high`. Capabilities include tools, structured outputs, code execution, URL context, and preview computer use. Google Search and Google Maps grounding each cost $14 per 1,000 requests.
- [Vertex] Google chat models: `gemini-3.8-flash`, `gemini-3.7-flash`, `gemini-3.6-flash`, `gemini-3.5-flash`, `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`, `gemini-3.1-pro-preview`, `gemini-3.1-pro-preview-customtools`, `gemini-2.5-pro`, `gemini-2.5-flash`, and `gemini-2.5-flash-lite`.
- [Vertex] Image models: `gemini-3-pro-image`, `gemini-3.1-flash-image`, `gemini-3.1-flash-lite-image`, and `gemini-2.5-flash-image`.
- [Vertex] `gemini-embedding-2` costs $0.20 for text, $0.45 for images, $12 for video, and $6.50 for audio per million tokens. `gemini-embedding-001` costs $0.15 per million tokens. `text-embedding-005` and `text-multilingual-embedding-002` each cost $0.025 per million tokens.
- [VertexAnthropic] Claude models: `claude-fable-5-1`, `claude-opus-5`, `claude-sonnet-5`, `claude-fable-5`, `claude-opus-4-8`, `claude-opus-4-7`, `claude-sonnet-4-6`, `claude-opus-4-6`, `claude-opus-4-5`, `claude-sonnet-4-5`, `claude-haiku-4-5`, `claude-opus-4-1`, `claude-opus-4`, and `claude-sonnet-4`.

### Vertex partner and open models

Prices are USD per million tokens, input/output unless stated otherwise.

| Models | Input/output price | Limits and abilities |
| --- | --- | --- |
| `grok-4.6` | $2.00/$6.00 | Long-context pricing described below |
| `grok-4.3` | $1.25/$2.50 | Long-context pricing described below |
| `grok-4.20-reasoning`, `grok-4.20-non-reasoning` | $1.25/$2.50 | 2M context, the largest in this catalog |
| `grok-4.1-fast-reasoning`, `grok-4.1-fast-non-reasoning` | $0.20/$0.50 | Retired and disabled |
| `mistral-medium-3` | $0.40/$2.00 | 128k context |
| `codestral-2` | $0.30/$0.90 | 128k context |
| `mistral-small-2503` | $0.10/$0.30 | 128k context |
| `llama-4-scout-17b-16e-instruct-maas` | $0.25/$0.70 | 1.31M context, 8,192 maximum output |
| `llama-4-maverick-17b-128e-instruct-maas` | $0.35/$1.15 | 524k context, 8,192 maximum output |
| `llama-3.3-70b-instruct-maas` | $0.72/$0.72 | 128k context, 8,192 maximum output |
| `deepseek-v3.1-maas` | $0.60/$1.70 | |
| `deepseek-v3.2-maas` | $0.56/$1.68 | |
| `deepseek-r1-0528-maas` | $1.35/$5.40 | |
| `deepseek-ocr-maas` | $0.30/$1.20 | Image input and text output |
| `qwen3-coder-480b-a35b-instruct-maas` | $0.22/$1.80 | |
| `qwen3-235b-a22b-instruct-2507-maas` | $0.22/$0.88 | |
| `qwen3-next-80b-a3b-instruct-maas`, `qwen3-next-80b-a3b-thinking-maas` | $0.15/$1.20 | |
| `glm-5.2-maas` | $1.40/$4.40 | 1M context |
| `glm-5-maas` | $1.00/$3.20 | |
| `glm-4.7-maas` | $0.60/$2.20 | |
| `gpt-oss-120b-maas` | $0.09/$0.36 | OpenAI open weights |
| `gpt-oss-20b-maas` | $0.07/$0.25 | OpenAI open weights |
| `kimi-k2-thinking-maas` | $0.60/$2.50 | |
| `minimax-m2-maas` | $0.30/$1.20 | |
| `gemma-4-26b-a4b-it-maas` | $0.15/$0.60 | |
| `multilingual-e5-large-instruct-maas` | $0.025 input | Embedding, 512-token maximum sequence |
| `multilingual-e5-small-maas` | $0.015 input | Embedding, 512-token maximum sequence |

- [Vertex] Grok 4.6, 4.3, and 4.20 prices double for prompts with more than 200,000 tokens. The three Mistral models run in `us-central1` and `europe-west4`.

## Deprecated Models:

- [Vertex] Google deprecated 16 MaaS models on 2026-07-21, with retirement on 2026-10-21. Affected models: `deepseek-v3.1-maas`, `deepseek-v3.2-maas`, `deepseek-r1-0528-maas`, `deepseek-ocr-maas`, `glm-4.7-maas`, `glm-5-maas`, `gpt-oss-20b-maas`, `kimi-k2-thinking-maas`, `llama-3.3-70b-instruct-maas`, `minimax-m2-maas`, `multilingual-e5-large-instruct-maas`, `multilingual-e5-small-maas`, `qwen3-235b-a22b-instruct-2507-maas`, `qwen3-coder-480b-a35b-instruct-maas`, `qwen3-next-80b-a3b-instruct-maas`, and `qwen3-next-80b-a3b-thinking-maas`. They remain enabled until retirement. Google provides a Model Garden self-deployment option for each model.

## Retired Models:

- [Gemini] `gemini-robotics-er-1.6-preview` retired on 2026-08-31. Replacement: `gemini-robotics-er-2-preview`.
- [Gemini] `imagen-4.0-generate-001`, `imagen-4.0-ultra-generate-001`, and `imagen-4.0-fast-generate-001` retired on 2026-08-17. Replacement: `gemini-3.1-flash-image`.
- [Vertex] `grok-4.1-fast-reasoning` and `grok-4.1-fast-non-reasoning` retired on 2026-08-20 and are disabled. Replacements: Grok 4.3 and Grok 4.6.

## Other Updates:

- [Anthropic] `claude-fable-5` and `claude-mythos-5` gain computer use and browser use, which Anthropic added on 2026-08-19.
- [Gemini] `gemini-3.7-flash` now has a previous-generation description. Its prices and limits remain unchanged.

## Notes:

### Models that are added but not enabled

- [Anthropic] `claude-mythos-5-1` retains published prices and limits despite invitation-only access.
- [VertexAnthropic] `claude-opus-4` and `claude-sonnet-4` retain model pages but have no published Agent Platform price. Both remain disabled with null prices because `anthropic.json` names them as fallback targets.

### Prices that differ from the direct-API catalogs

- [Vertex] Non-global endpoints cost 1.1 times global prices for GA Gemini 3 and later families from 2026-07-01. This covers Gemini 3.8, 3.7, 3.6, 3.5, and 3.5 Flash-Lite, plus 3.1 Flash-Lite and 3.1 Flash Image. Those records use `non_global_endpoint_multiplier: 1.1`. Other models are global only.
- [Vertex] Flash and Flash-Lite cache storage costs $1 per million tokens per hour. Pro storage costs $4.50. Direct Gemini 3.8 Flash storage costs $0.50. The exceptions for unpublished Vertex storage rates appear under Follow-up work.
- [Vertex] Gemini 3 grounding costs $14 per 1,000 queries. Gemini 2.5 grounding costs $35 for Google Search, $45 for Web Grounding for Enterprise, and $25 for Google Maps per 1,000 prompts. Grounding with your data costs $2.50 per 1,000 prompts for all models.
- [Vertex] `gemini-3.1-flash-image` publishes $0.05 cached input and `gemini-2.5-flash-image` publishes $2.50 text output per million tokens. Both fields lack values in the direct Gemini catalog.
- [VertexAnthropic] All 12 priced models match the direct Anthropic token prices.

### Capabilities that differ from the direct-API catalogs

- [VertexAnthropic] Claude lacks Agent Platform code execution and Files API support. Hosted records omit `code_execution` and `file_upload`, which the direct records include.
- [VertexAnthropic] Computer use covers Fable 5.1, Opus 5, Sonnet 5, Fable 5, Opus 4.8/4.7, Sonnet 4.6, and Opus 4.6/4.5. The other five records omit `computer_use`.
- [Vertex] `gemini-2.5-flash-image` omits context caching and structured outputs. `gemini-3.1-flash-lite-image` omits function calling.
- [Vertex] Compared with `xai.json`, hosted Grok omits web search, code execution, and file upload. Grok 4.20 has separate reasoning and non-reasoning IDs. Hosted Grok 4.6 has 524,288 context tokens versus 500,000 directly. Hosted Grok 4.3 has 200,000 versus 1,000,000 directly.

### Follow-up work

- [Vertex] Mistral pages publish no capability lists or function-calling and structured-output support. `mistral-medium-3` and `codestral-2` have empty capabilities. `mistral-small-2503` has only `pdf_support`.
- [Vertex] Grok pages publish output-token quotas per minute without maximum response lengths. Four records omit `max_output_tokens`.
- [Vertex] `multilingual-e5-*` pages deny Batch support, but pricing lists Batch rates. Records retain `batch_discount_multiplier: 0.5`.
- [Vertex] Partner and open-model pages list no context caching. Where prices establish cache hits, records retain `prompt_caching` and `cachedTokensPricePerMillion`. `cachingTokensPricePerMillion` remains null because Google publishes no cache-write price.
- [Vertex] The storage table omits `gemini-3.8-flash` and `gemini-3.7-flash`, so both omit `caching_storage_per_million_per_hour`. Other Flash records use $1 per million tokens per hour.
- [Vertex] `gemini-3-pro-image` has dashes for input and image-output pricing. It retains `inputTokensPricePerMillion: null`. Published cached input costs $0.20 and text output costs $12 per million tokens. The recorded image-output rate is $120 per million tokens, derived from the published $0.134 per 1,120-token 1K image.
- [Gemini/Vertex] Gemini 3.8, 3.7, and 3.6 Flash introductory input/output prices of $0.75/$3.75 per million tokens end on 2026-12-31. From 2027-01-01, input/output costs $1.50/$7.50. Direct Gemini cached input rises to $0.15 and storage to $1 per million tokens per hour.
- [VertexAnthropic] Agent Platform lists extended thinking for the 4.x models. Fable 5.1, Opus 5, Sonnet 5, Fable 5, and Opus 4.5 always think instead. All 14 records retain `reasoning`.
- [VertexAnthropic] Sonnet 4.5 has preview 1M context and GA 200k context. Its record uses 1,000,000 with `high_context: 200000`. Prices for more than 200,000 tokens are $6 input, $22.50 output, and $0.60 cache hits per million tokens.
- [VertexAnthropic] This update uses model-page "not sooner than" dates as retirement dates, matching the direct `claude-opus-4-1` record.
- [Anthropic] Fable 5.1 retirement is "not sooner than September 1, 2027". Its record has no firm retirement date. Anthropic publishes no tool-use system prompt token counts for Fable or Mythos. The field stays empty.
- [Gemini] Robotics ER 2 Preview lists Google Maps support without a model-specific Maps price. Its record retains the $14 per 1,000 rate published for other Gemini 3 models.
- [Gemini] This update records the earliest possible shutdown dates from the deprecations page as retirement dates, as earlier updates did.

### Schema and catalog changes

- [Anthropic] Two additions increase the catalog from 37 to 39 records. Both use `min_cacheable_prompt_tokens: 512`, `max_images_per_prompt: 600`, and `inference_geo_us_multiplier: 1.1`. Fable 5 and Mythos 5 gain `computer_use`.
- [Gemini] One addition increases the catalog from 24 to 25 records. Four retired records take `isEnabled: false`. Seven gain `retirement_date`: those four, `gemini-2.5-flash-image`, `gemini-3.1-flash-lite`, and `gemini-embedding-001`. The last three already had `deprecated: true` without retirement dates.
- [Vertex/VertexAnthropic] `schemas/models.ts` adds `vertex` and `vertexanthropic` to `PROVIDERS`, and `README.md` adds both catalogs. Partner records gain `metadata.launch_stage` for `ga`, `preview`, `experimental`, or `deprecated`. `providers.json` stays unchanged because both providers already exist.

### Models that stay out of the catalog

- [Vertex] `gemini-3-flash-preview` has $0.50 input pricing but no output price. This update excludes it until Google publishes an output price.
- [Vertex] Robotics ER, Live API, `gemini-3.5-transcribe`, `gemini-3.5-live-translate`, Gemini Omni video, Imagen, and Veo lack an accepted mode or a published hosted model page.
- [Vertex] `mistral-ocr-2505` accepts documents only, without the required text input.
- [Vertex] Jamba 1.5 Large and Mini retired on 2026-02-27.
- [VertexAnthropic] Six models have passed shutdown dates: `claude-3-opus`, `claude-3-haiku`, `claude-3-5-sonnet`, `claude-3-5-sonnet-v2`, `claude-3-5-haiku`, and `claude-3-7-sonnet`.
- [Gemini] `lyria-3.5-clip-preview` and `lyria-3.5-pro-preview`, released 2026-09-03, produce audio. `gemini-omni-1.1-flash`, GA from 2026-08-27, generates and edits video. Their modes remain excluded.
- [Gemini] Speech, live, and video exclusions remain: `gemini-3.5-transcribe`, `gemini-3.5-transcribe-live`, `gemini-3.5-live-translate-preview`, `gemini-3.1-flash-live-preview`, `gemini-3.1-flash-tts-preview`, `gemini-2.5-flash-native-audio-preview-12-2025`, `gemini-2.5-flash-preview-tts`, `gemini-2.5-pro-preview-tts`, and Veo.
- [Gemini] Deep Research, Deep Research Max, and Antigravity remain excluded as Interactions API agents.

### Prices that did not change

- [Anthropic] All 17 models on the pricing page match the catalog. Only the two new models are additions. Sonnet 5 retains $2/$10 input/output per million tokens. Anthropic canceled its planned 2026-09-01 increase to $3/$15.
- [Gemini] The comparison reports matching prices for all 24 existing records. It covers tokens, cached tokens, storage, long context, and grounding, subject to the Maps caveat above.

### Sources and coverage

- [Vertex/VertexAnthropic] [Agent Platform pricing](https://docs.cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing) covers Gemini 3, Gemini 2.5, grounding, cache storage, embeddings, and Claude partner tables. Sources include every record's [model page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/), Claude and partner overviews, partner/open-model deprecations, and text embeddings.
- [Anthropic] Sources cover release notes, models, pricing, deprecations, context windows, Fast mode, caching, request sizes, and Fable 5.1/Mythos 5.1 pages. Capability sources cover computer use, browser use, code execution, structured outputs, and effort. Scripted comparisons cover all 37 existing records' prices, cache prices, context windows, maximum outputs, and image limits. All compared values match. Retired records remain because Anthropic still lists them.
- [Gemini] Sources cover release notes, models, pricing, deprecations, and Gemini 3.8 Flash, 3.7 Flash, and Robotics ER 2 pages. Scripted comparisons cover all 24 existing records against pricing and deprecations. Only retirement state changes on those records.

# 2026-08-27 TARS MODEL UPDATE

## New Models:
- [Groq] `qwen/qwen3.8-27b` — a preview multimodal model. Text and image input, text output. 131k context and 16k max output. $0.80 input and $4.00 output per 1M tokens. 450 tokens per second. The maximum file size is 20 MB. The model accepts a maximum of 3 input images.
- [DeepInfra] We added 5 models. All prices are per 1M tokens, input then output.
    - `zai-org/GLM-5.3-Flash` $0.15/$0.50 — a multimodal model with a 1M context window. Text, image, and video input. Reasoning and tool use.
    - `Qwen/Qwen3.8-27B` $0.40/$3.00 — a vision model with a 262k context window. Reasoning and tool use.
    - `ibm-granite/granite-4.2-30b` $0.16/$0.65, `ibm-granite/granite-4.2-8b` $0.06/$0.25, and `ibm-granite/granite-4.2-3b` $0.03/$0.12 — IBM reasoning models with a 131k context window and tool use.

## Price Changes:
- [OpenAI] `gpt-5.6-sol` — $5.00/$30.00 → $4.00/$20.00 per 1M tokens. Cached input $0.50 → $0.40. Cache writes $6.25 → $5.00. Prompts of more than 272k tokens now cost $8.00 input and $30.00 output. OpenAI gives this promotional price at least through 2026-11-21.
- [OpenAI] `daybreak-blue-latest` — the same price change as `gpt-5.6-sol`, because the alias points to that model.

## Deprecated Models:
- [DeepInfra] `Qwen/Qwen3-235B-A22B-Thinking-2507` — DeepInfra marked the model as deprecated on 2026-08-25. Replacement: `Qwen/Qwen3.6-35B-A3B`. DeepInfra publishes no shutdown date, so the model continues to work.
- [Gemini] `gemini-robotics-er-1.6-preview` — Google now gives a firm shutdown date of 2026-08-31. Replacement: `gemini-robotics-er-2-preview`.

## Retired Models:
- [Gemini] `imagen-4.0-generate-001`, `imagen-4.0-ultra-generate-001`, and `imagen-4.0-fast-generate-001` — shut down 2026-08-17. Replacement: `gemini-3.1-flash-image`.

## Other Updates:
- [Groq] We removed `llama-3.1-8b-instant`, `llama-3.3-70b-versatile`, and `minimaxai/minimax-m2.7` from the catalog. Groq marks the three models as Enterprise only and publishes no price. Enterprise models stay out of the catalog from this update on.

## Notes:

### Corrections to earlier updates
- [Gemini] We removed `deep-research-preview-04-2026`, `deep-research-max-preview-04-2026`, and `antigravity-preview-05-2026` from the catalog. Google serves these agents through the Interactions API only, and no catalog mode fits that API. The 2026-08-17 block and earlier blocks kept the three records with null prices.

### Follow-up work
- [OpenAI] The `gpt-5.6-sol` promotional price runs at least through 2026-11-21. Check the price after that date.
- [Gemini] The `gemini-3.7-flash` and `gemini-3.6-flash` promotional prices run through 2026-12-31. The prices rise to $1.50 input and $7.50 output on 2027-01-01.
- [xAI] The rate-limits page no longer publishes per-model limits. The limits are now per tier in the xAI console. The catalog keeps the last published values.
- [DeepInfra] The `rerank` records stay in the catalog until `CLAUDE.md` decides on that mode.

### Schema and catalog changes
- [Gemini] The three removed agent records drop the catalog count from 27 to 24. The three Imagen records take `isEnabled: false`, `deprecated_date: 2026-06-15`, and `retirement_date: 2026-08-17`. `gemini-robotics-er-1.6-preview` takes `retirement_date: 2026-08-31`.
- [Groq] The new Qwen record and the three removed Enterprise records change the count from 7 to 5. Groq publishes the context window of `qwen/qwen3.8-27b` as 131,042 tokens on both the index and the model page. The catalog records that value as written.
- [DeepInfra] The five new records raise the count from 163 to 168. `Qwen/Qwen3-235B-A22B-Thinking-2507` takes `deprecated: true` and `deprecated_date: 2026-08-25`.

### Deprecated partner models
- [Vertex] Google deprecated 16 MaaS models on 2026-07-21 and retires them on 2026-10-21: `deepseek-v3.1-maas`, `deepseek-v3.2-maas`, `deepseek-r1-0528-maas`, `deepseek-ocr-maas`, `glm-4.7-maas`, `glm-5-maas`, `gpt-oss-20b-maas`, `kimi-k2-thinking-maas`, `llama-3.3-70b-instruct-maas`, `minimax-m2-maas`, `multilingual-e5-large-instruct-maas`, `multilingual-e5-small-maas`, `qwen3-235b-a22b-instruct-2507-maas`, `qwen3-coder-480b-a35b-instruct-maas`, `qwen3-next-80b-a3b-instruct-maas`, and `qwen3-next-80b-a3b-thinking-maas`. The records carry the dates and stay enabled, because the endpoints still answer until the retirement date. Google gives a Model Garden self-deploy option for each one.
- [Vertex] `grok-4.1-fast-reasoning` and `grok-4.1-fast-non-reasoning` — shut down 2026-08-20. Both records take `isEnabled: false`. Google names Grok 4.3 and Grok 4.6 as the replacements.

### Models that stay out of the catalog
- [Gemini] `gemini-3.5-transcribe` and `gemini-3.5-transcribe-live` — speech-to-text models, GA on 2026-08-26. The models accept audio input only and no text input, so they fall outside the catalog rules. The live model also answers on the Live API only.
- [Gemini] The Interactions API agents (Deep Research, Deep Research Max, Antigravity) stay out. See Corrections.
- [DeepInfra] 81 deprecated text or embedding models on the provider list stay out, as in earlier updates.
- [Groq] All Enterprise models stay out: `llama-3.1-8b-instant`, `llama-3.3-70b-versatile`, `minimaxai/minimax-m2.7`, `minimaxai/minimax-m2.5`, and `qwen/qwen3-vl-32b-instruct`. Groq publishes no price for them.

### Prices that did not change
- [Anthropic] All 24 models on the pricing page match the catalog. No changes since 2026-08-17.
- [xAI] All 10 models match the catalog, including the image models and the long-context tiers.
- [OpenAI] All models except `gpt-5.6-sol` and `daybreak-blue-latest` match the catalog.
- [Gemini] All 24 remaining records match the pricing page.
- [DeepInfra] All 163 existing records match the provider list. The `XiaomiMiMo` discounts (39% and 32.5%, no end date) stay recorded at the base price, as in the 2026-08-17 block.

### Sources and coverage
- Anthropic: release notes, models overview, pricing, deprecations, context windows, fast mode. The release notes since 2026-08-17 name platform features only.
- OpenAI: changelog, compare table, pricing, deprecations, fast mode. The compare table now lists only the four flagship models.
- Gemini: changelog, models, pricing, deprecations, and the Transcribe model page.
- xAI: release notes, models, pricing, rate limits. Nothing new since Grok 4.6.
- Groq: changelog (nothing since April), models index, deprecations, capability pages, and the Qwen 3.8 model page.
- DeepInfra: the models/list API and per-model detail endpoints for the five new records.

# 2026-08-17 TARS MODEL UPDATE

## New Models:
- [DeepInfra] We added 55 models. All prices are per 1M tokens, input then output.
    - Anthropic (7): `claude-opus-5` $5.00/$25.00, `claude-fable-5` $10.00/$50.00, `claude-sonnet-5` $2.00/$10.00, `claude-opus-4-8` and `claude-opus-4-7` $5.00/$25.00, `claude-sonnet-4-6` $3.00/$15.00, `claude-haiku-4-5` $1.00/$5.00
    - Google (9): `gemini-3.7-flash` $0.75/$3.75, `gemini-3.5-flash` $1.50/$9.00, `gemini-3.1-pro` $2.00/$12.00, `gemini-3.1-flash-lite` $0.25/$1.50, and the Gemma 4 family `gemma-4-31B-it` $0.13/$0.38, `gemma-4-31B-it-turbo` $0.09/$0.34, `gemma-4-31B-it-Ultra` $0.27/$0.76, `gemma-4-26B-A4B-it` $0.07/$0.34, `gemma-4-E4B-it` $0.02/$0.10
    - Qwen (10): `Qwen3.8-Max` $1.65/$4.951, `Qwen3.8-2.4T-A95B` $2.00/$6.00, `Qwen3.7-Max` $2.50/$7.50, `Qwen3.6-27B` $0.32/$3.20, `Qwen3.6-35B-A3B` $0.10/$0.95, `Qwen3.5-397B-A17B` $0.45/$3.00, `Qwen3.5-122B-A10B` $0.29/$2.40, `Qwen3.5-35B-A3B` $0.14/$1.00, `Qwen3.5-27B` $0.26/$2.60, `Qwen3.5-9B` $0.10/$0.15
    - DeepSeek (4): `DeepSeek-V4-Pro` and `DeepSeek-V4-Pro-0813` $1.30/$2.60, `DeepSeek-V4-Flash` $0.09/$0.18, `DeepSeek-V4-Flash-0731` $0.08/$0.18
    - NVIDIA (6): `NVIDIA-Nemotron-3-Ultra-550B-A55B` $0.50/$2.20, `NVIDIA-Nemotron-3.5-Lightning` $0.08/$0.20, `Nemotron-Content-Safety-3.5` $0.20/$0.20, and three embedding models `Nemotron-3-Embed-8B` $0.035, `Nemotron-3-Embed-1B-BF16` $0.015, `Nemotron-3-Embed-1B-NVFP4` $0.010
    - Moonshot (3): `Kimi-K3` $2.85/$14.25, `Kimi-K2.7-Code` $0.68/$3.40, `Kimi-K2.6` $0.75/$3.50
    - MiniMax (3): `MiniMax-M3` $0.28/$1.10, `MiniMax-M2.7` $0.25/$1.00, `MiniMax-M2.7-Turbo` $0.38/$1.70
    - Z.ai (2): `GLM-5.2` $0.75/$2.40, `GLM-5.1` $1.05/$3.50
    - ByteDance (2): `Seed-2.0-pro` and `Seed-2.0-code` $0.50/$3.00
    - OpenAI (1): `gpt-oss-120b-Ultra` $0.20/$0.95
    - New suppliers (8): `XiaomiMiMo/MiMo-V2.5-Pro` $1.00/$3.00, `XiaomiMiMo/MiMo-V2.5` $0.40/$2.00, `thinkingmachines/Inkling` $0.95/$4.05, `thinkingmachines/Inkling-Small` $0.45/$1.20, `stepfun-ai/Step-3.7-Flash` $0.20/$1.15, `tencent/Hy3` $0.14/$0.58, `inclusionAI/Ling-3.0-flash` $0.06/$0.18, `meta-models/Muse-Glimmer-30B` $0.30/$1.20
- [Gemini] `gemini-3.7-flash` — the newest Flash model for coding, agents, and multi-step work. Text, image, video, audio, and PDF input. Text output. 1M context and 65k max output. $0.75 input, $0.075 cached input, and $3.75 output per 1M tokens. Thinking effort accepts `low`, `medium`, and `high`.
- [Gemini] `gemini-robotics-er-2-preview` — a robotics model for spatial reasoning and multi-robot work. Text, image, video, and audio input. Text output. 131k context and 65k max output. $2.00 input, $0.20 cached input, and $10.00 output per 1M tokens.
- [Gemini] `gemini-embedding-001` — a text embedding model at $0.15 per 1M input tokens. 2,048 input token limit. Output dimensions are flexible from 128 to 3072. Google gives a shutdown date of 2028-05-14.
- [Groq] `qwen/qwen3.6-27b` — a preview multimodal model. Text and image input, text output. 131k context and 16k max output. $0.60 input and $3.00 output per 1M tokens. 500 tokens per second. The maximum file size is 20 MB. The model accepts a maximum of 3 input images.
- [Groq] `minimaxai/minimax-m2.7` — a preview model for agentic work and software engineering. Text input and output. 196k context and 131k max output. 260 tokens per second. Groq offers this model to Enterprise customers only and publishes no price.
- [OpenAI] `gpt-5.6-cyber` — a cybersecurity model for authorized vulnerability research and security testing. Text and image input, text output. 400k context, 128k max output, and 272k max input. $12.50 input, $1.25 cached input, and $75.00 output per 1M tokens. Prompts of more than 272k tokens cost 2x input and 1.5x output. The Responses API is the only endpoint, and Batch is not supported.
- [OpenAI] `daybreak-blue-latest` — an alias for frontier general-purpose models with safeguards for defensive cybersecurity work. It points to `gpt-5.6-sol` and uses the same prices and limits.
- [OpenAI] `daybreak-red-latest` — an alias for advanced cybersecurity models. It points to `gpt-5.6-cyber` and uses the same prices and limits.
- [OpenAI] `gpt-image-2` — an image generation model. Text and image input, image output. Flexible image sizes and low, medium, and high quality tiers.
- [xAI] `grok-4.6` — the newest frontier model for code, agents, and knowledge work. Text and image input, text output. 500k context. $2.00 input, $0.50 cached input, and $6.00 output per 1M tokens. Prompts of 200k tokens or more cost 2x. Reasoning effort accepts `low`, `medium`, `high` (default), and `xhigh`.
- [xAI] `grok-imagine-image-2.0` — an image model at $0.04 per image. xAI recommends this model for images. It is the only image model that accepts the `quality` parameter (`low` or `medium`). Resolutions are `1k` and `2k`.
- [xAI] `grok-imagine-image-quality` — premium image generation at $0.05 per image. Aliases are `grok-imagine-image-quality-latest` and `grok-imagine-image-pro`.
- [Gemini] `gemini-robotics-er-2-streaming-preview` — a robotics model for real-time text streaming. Text, image, video, and audio input. Text output. 131k context and 65k max output. $2.00 input and $10.00 output per 1M tokens. Google serves this model through the Live API only, so the model stays disabled.

## Price Changes:
- [OpenAI] `gpt-5.6-terra` — $2.50/$15.00 → $2.00/$12.00 per 1M tokens. Cached input $0.25 → $0.20. Cache writes $3.125 → $2.50.
- [OpenAI] `gpt-5.6-luna` — $1.00/$6.00 → $0.20/$1.20 per 1M tokens. Cached input $0.10 → $0.02. Cache writes $1.25 → $0.25.
- [Gemini] `gemini-3.6-flash` — $1.50/$7.50 → $0.75/$3.75 per 1M tokens. Cached input $0.15 → $0.075. Cache storage $1.00 → $0.50 per 1M tokens per hour. This promotional price runs through 2026-12-31.
- [xAI] `grok-4.5` — cached input $0.50 → $0.30 per 1M tokens.
- [xAI] `grok-imagine-image` — the price is now flat at $0.02 per image for both `1k` and `2k`.
- [xAI] `grok-imagine-image-quality` — the price is now flat at $0.05 per image. The 2k price drops from $0.07 to $0.05.
- [Anthropic] `claude-sonnet-5` — the $2.00/$10.00 price is now the standard price. The increase to $3.00/$15.00 on 2026-09-01 will not occur.
- [Anthropic] `claude-opus-4-8` — fast mode is now available at $10.00 input and $50.00 output per 1M tokens. Fast mode covers Claude Opus 5 and Claude Opus 4.8 only.
- [Anthropic] US-only inference costs 1.1x on all token types for Claude 4.6 and later models. Earlier models do not accept the parameter.
- [Gemini] `gemini-2.5-computer-use-preview-10-2025` — prompts of more than 200k tokens now cost $2.50 input and $15.00 output per 1M tokens.
- [DeepInfra] 22 models had a price change.
    - The price went up for 17 models:
        - `Qwen/Qwen2.5-72B-Instruct` $0.12/$0.39 → $0.36/$0.40
        - `meta-llama/Llama-3.2-11B-Vision-Instruct` $0.049/$0.049 → $0.345/$0.345
        - `NousResearch/Hermes-3-Llama-3.1-70B` $0.30/$0.30 → $0.70/$0.70
        - `nvidia/Llama-3.3-Nemotron-Super-49B-v1.5` $0.10/$0.40 → $0.40/$0.40
        - `Qwen/Qwen3-235B-A22B-Instruct-2507` $0.071/$0.10 → $0.09/$0.55
        - `Qwen/Qwen3-30B-A3B` $0.08/$0.28 → $0.12/$0.50
        - `Qwen/Qwen3-Coder-480B-A35B-Instruct-Turbo` input $0.22 → $0.30
        - `zai-org/GLM-4.6` $0.43/$1.74 → $0.50/$2.00
        - `deepseek-ai/DeepSeek-V3.1` $0.21/$0.79 → $0.25/$0.95
        - `deepseek-ai/DeepSeek-V3.1-Terminus` $0.21/$0.79 → $0.27/$0.95
        - `deepseek-ai/DeepSeek-V3-0324` $0.20/$0.77 → $0.24/$0.90
        - `meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8` $0.15/$0.60 → $0.20/$0.80
        - `meta-llama/Llama-4-Scout-17B-16E-Instruct` input $0.08 → $0.10
        - `meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo` output $0.03 → $0.04
        - `google/gemma-3-12b-it` $0.04/$0.13 → $0.05/$0.15
        - `google/gemma-3-4b-it` $0.04/$0.08 → $0.05/$0.10
        - `MiniMaxAI/MiniMax-M2.5` output $0.95 → $1.15
    - The price went down for 6 models:
        - `zai-org/GLM-5` $0.80/$2.56 → $0.60/$2.08
        - `Qwen/Qwen3-Embedding-8B` $0.05 → $0.01
        - `nvidia/NVIDIA-Nemotron-3-Super-120B-A12B` $0.10/$0.50 → $0.085/$0.40
        - `openai/gpt-oss-120b` $0.039/$0.19 → $0.037/$0.17
        - `mistralai/Mistral-Nemo-Instruct-2407` $0.02/$0.04 → $0.019/$0.03
        - `MiniMaxAI/MiniMax-M2.5` input $0.27 → $0.15

## Deprecated Models:
- [OpenAI] `gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5-pro`, `o3`, and `o3-pro` — OpenAI announced the deprecation on 2026-06-11. The shutdown date is 2026-12-11. Replacements: `gpt-5.6-sol` for `gpt-5` and `o3`, `gpt-5.6-terra` for `gpt-5-mini`, and `gpt-5.6-luna` for `gpt-5-nano`. Replace the two pro models with `gpt-5.6-sol` and `reasoning.mode: pro`. The six models work until the shutdown date.
- [DeepInfra] DeepInfra now marks 31 models as deprecated. DeepInfra publishes no shutdown date, so the models continue to work.
    - Anthropic: `claude-3-7-sonnet-latest` → `claude-sonnet-4-6`, `claude-4-sonnet` → `claude-sonnet-4-6`, `claude-4-opus` → `claude-opus-4-7`
    - Meta: `Meta-Llama-3-8B-Instruct` → `Llama-4-Scout-17B-16E-Instruct`, `Meta-Llama-3.1-8B-Instruct` and `Meta-Llama-3.1-70B-Instruct` → their Turbo builds, `Llama-3.2-11B-Vision-Instruct` → `google/gemma-4-31B-it`
    - Qwen: `Qwen2.5-VL-32B-Instruct` → `Qwen3-VL-30B-A3B-Instruct`, `Qwen3-Coder-480B-A35B-Instruct` → the Turbo build, and the three `Qwen3-Embedding-*-batch` models → their standard builds
    - DeepSeek: `DeepSeek-V3.1-Terminus` → `DeepSeek-V4-Flash-0731`, `DeepSeek-R1-0528-Turbo` and `DeepSeek-R1-Distill-Llama-70B` → `DeepSeek-R1-0528`, `DeepSeek-OCR` → `google/gemma-4-31B-it`
    - Moonshot: `Kimi-K2-Instruct-0905`, `Kimi-K2-Thinking`, and `Kimi-K2.5-Turbo` → `Kimi-K2.5`
    - MiniMax: `MiniMax-M2.1` and `MiniMax-M2.5` → `MiniMax-M2.7`
    - NVIDIA: `Llama-3.1-Nemotron-70B-Instruct`, `Llama-3.3-Nemotron-Super-49B-v1.5`, and `NVIDIA-Nemotron-Nano-12B-v2-VL` → `NVIDIA-Nemotron-3-Ultra-550B-A55B`. `NVIDIA-Nemotron-Nano-9B-v2` → `Nemotron-3-Nano-30B-A3B`
    - Others: `zai-org/GLM-4.6V` → `google/gemma-4-26B-A4B-it`, `mistralai/Mixtral-8x7B-Instruct-v0.1` → `Mistral-Small-24B-Instruct-2501`, `Sao10K/L3.3-70B-Euryale-v2.3` → `L3.1-70B-Euryale-v2.2`, `allenai/Olmo-3.1-32B-Instruct`, `allenai/olmOCR-2-7B-1025`, and `PaddlePaddle/PaddleOCR-VL-0.9B` → `google/gemma-4-31B-it`
- [Gemini] `gemini-2.5-pro`, `gemini-2.5-flash`, and `gemini-2.5-flash-lite` are no longer deprecated. Google now gives no shutdown date for the three models. The 2026-10-16 date in the 2026-07-21 update is no longer correct.
- [Gemini] `gemini-robotics-er-1.6-preview` — Google announced the deprecation on 2026-07-30. Replacement: `gemini-robotics-er-2-preview`. Google gives 2026-08-31 as the earliest shutdown date, so the model still works.

## Retired Models:
- [Groq] `llama-3.1-8b-instant` and `llama-3.3-70b-versatile` — shut down 2026-08-16. The shutdown applies to the free and developer tiers. Enterprise customers with a committed-spend contract keep access. Replacements: `openai/gpt-oss-20b` for Llama 3.1 8B, and `openai/gpt-oss-120b` or `qwen/qwen3.6-27b` for Llama 3.3 70B.
- [Groq] `qwen/qwen3-32b` — shut down 2026-07-17. Replacement: `openai/gpt-oss-120b`.
- [Groq] `meta-llama/llama-4-scout-17b-16e-instruct` — shut down 2026-07-17. Replacement: `openai/gpt-oss-120b` or `qwen/qwen3.6-27b`.
- [Anthropic] `claude-opus-4-1` and `claude-opus-4-1-20250805` — shut down on the Claude API on 2026-08-05. The models stay available on Amazon Bedrock and Google Cloud. Replacement: `claude-opus-4-8`.
- [OpenAI] `computer-use-preview`, `gpt-4o-mini-search-preview`, `gpt-4o-search-preview`, `gpt-5-chat-latest`, `gpt-5-codex`, `gpt-5.1-chat-latest`, `gpt-5.1-codex`, `gpt-5.1-codex-max`, `gpt-5.1-codex-mini`, `gpt-5.2-codex`, `o3-deep-research`, and `o4-mini-deep-research` — shut down 2026-07-23.
- [OpenAI] `gpt-5.2-chat-latest` and `gpt-5.3-chat-latest` — shut down 2026-08-10.
- [xAI] `grok-imagine-image-pro` — the name is now an alias of `grok-imagine-image-quality`.

## Other Updates:
- [Anthropic] `claude-sonnet-4-5` — the model has a 200k context window and no 1M tier. We removed the long-context price.
- [Gemini] `gemini-3.5-flash` — Google now lists this model as the legacy Flash model.
- [DeepInfra] `Qwen/Qwen3-Next-80B-A3B-Instruct` — context window 131,072 → 262,144.
- [xAI] `grok-4.3` — xAI removed the alias `grok-latest`. xAI now lists only `grok-4.3-latest`.
- [xAI] `grok-4.20-0309-reasoning`, `grok-4.20-0309-non-reasoning`, `grok-4.20-multi-agent-0309`, and `grok-build-0.1` — xAI removed the region `eu-west-1`. xAI now lists `us-east-1` and `us-west-2` only.
- [xAI] `grok-imagine-image` — xAI removed the region `eu-west-1` and added the region `us-saltlake-2`.
- [xAI] `grok-4.20-multi-agent-0309` — the display name is now "Grok 4.20 Multi-Agent Beta". The reasoning effort selects the agent count. `low` or `medium` runs 4 agents. `high` or `xhigh` runs 16 agents.
- [xAI] `grok-build-0.1` — xAI removed the 20% batch discount. xAI lists the discount for `grok-4.3` and the three `grok-4.20` models only.
- [xAI] Rate limits changed for all models. `grok-4.5` 7,200 → 9,000 rpm. `grok-4.3`, the two `grok-4.20` chat models, and `grok-build-0.1` 1,800 → 2,220 rpm. `grok-4.20-multi-agent-0309` 450 → 540 rpm. The two image models 300 → 360 rpm.
- [OpenAI] We corrected the abilities of 42 models. OpenAI gives a list of supported features and supported tools on each model page. We read that list again for every model. Older models gained abilities they always had: web search, code execution, image generation, file upload, and prompt caching. Examples: `gpt-4o` and `gpt-4o-mini` gained web search, code execution, image generation, and file upload. `gpt-5.1` and `gpt-5.2` gained the same four. `o3` gained all four. `gpt-5.3-codex`, `gpt-5.2-codex`, and the three `gpt-5.1-codex` models gained web search.
- [OpenAI] `gpt-4.1-nano` — the model does not support web search. OpenAI does not list web search for this model.
- [Groq] `qwen/qwen3.6-27b` and `minimaxai/minimax-m2.7` — these two models do not support structured outputs. Groq lists them for JSON object mode only. Use JSON object mode instead.
- [Groq] `openai/gpt-oss-safeguard-20b` — the model does not support code execution. Groq lists code execution for `openai/gpt-oss-120b` and `openai/gpt-oss-20b` only.
- [Groq] `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, and `openai/gpt-oss-safeguard-20b` — these three models support prompt caching. Cached input tokens cost 50% less.
- [Groq] `openai/gpt-oss-120b` and `openai/gpt-oss-20b` — the Batch API gives a 50% discount on these two models. The batch discount does not add to the prompt-caching discount.
- [Groq] The request limit is 1,000 requests per minute on the Developer plan for `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `openai/gpt-oss-safeguard-20b`, and `qwen/qwen3.6-27b`.
- [Gemini] `gemini-3.5-flash-lite` — the model now supports computer use. Google lists this ability as a preview.
- [Gemini] `gemini-3-pro-image` — the model does not support structured outputs. Google lists structured outputs as not supported.
- [xAI] The maximum file size is 48 MB for all text models. The earlier value of 20 MB was the maximum size of one input image, not the file size limit.
- [Anthropic] One request accepts a maximum of 600 images or PDF pages on models with a 1M token context window. The maximum is 100 on models with a 200k token context window.
- [DeepInfra] `deepseek-ai/DeepSeek-V4-Flash`, `deepseek-ai/DeepSeek-V4-Pro`, `deepseek-ai/DeepSeek-V4-Pro-0813`, `moonshotai/Kimi-K2.7-Code`, `moonshotai/Kimi-K3`, `nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B`, and `zai-org/GLM-5.2` — these seven models accept explicit cache breakpoints. A 5-minute cache write costs 1.25x the input price. A 1-hour cache write costs 2x.
- [DeepInfra] 11 models do not support structured outputs. DeepInfra lists them for JSON mode only: `deepseek-ai/DeepSeek-R1-0528-Turbo`, `deepseek-ai/DeepSeek-R1-Distill-Llama-70B`, `google/gemma-4-31B-it-Ultra`, `inclusionAI/Ling-3.0-flash`, `meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo`, `MiniMaxAI/MiniMax-M2.1`, `MiniMaxAI/MiniMax-M2.5`, `MiniMaxAI/MiniMax-M2.7`, `MiniMaxAI/MiniMax-M2.7-Turbo`, `openai/gpt-oss-120b-Ultra`, and `thinkingmachines/Inkling`.

## Notes:

### Models that are added but not enabled
- [OpenAI] `gpt-5.6-cyber`, `daybreak-blue-latest`, and `daybreak-red-latest` — these models need separate approval through the Daybreak program.
- [Groq] `minimaxai/minimax-m2.7` — Groq offers this model to Enterprise customers only and publishes no price. The record holds `null` for all prices.
- [xAI] `grok-imagine-image-2.0` and `grok-imagine-image-quality` — these models stay disabled until integration is complete.
- [Gemini] `gemini-robotics-er-2-streaming-preview` — Google serves this model through the Live API, a WebSocket interface. The catalog points Gemini records at the OpenAI-compatible endpoint, which does not serve this model. The record stays disabled until integration is complete.
- Retired models keep their record with `isEnabled: false` while the provider still lists the model. We delete the record once the provider drops the model from its documentation, or folds the name into another model. For this reason we deleted `qwen/qwen3-32b`, `meta-llama/llama-4-scout-17b-16e-instruct`, and `grok-imagine-image-pro`.

### Corrections to earlier updates
- [Gemini] The 2026-07-21 update removed `gemini-embedding-001`. That update read the release date of 2026-07-14 as a shutdown date. Google gives a shutdown date of 2028-05-14, so the model is back in the catalog.
- [Gemini] The 2026-07-21 update gave a shutdown date of 2026-10-16 for `gemini-2.5-pro`, `gemini-2.5-flash`, and `gemini-2.5-flash-lite`. Google now gives no shutdown date for these three models.
- [OpenAI] Earlier updates gave incomplete abilities for 42 models. Each OpenAI model page gives a list of supported features and supported tools. Earlier updates read that list for the newest models only. We now read it for every model. See Other Updates for the models that changed.
- [Groq] Earlier updates read the ability list from each Groq model card. The model card for `openai/gpt-oss-safeguard-20b` names code execution, but the code execution page does not list the model. The model cards for `qwen/qwen3.6-27b` and `minimaxai/minimax-m2.7` name JSON object mode, which is not structured outputs. We now read the ability pages, because each one gives a list of supported models.
- [xAI] Earlier updates gave `max_file_size_mb: 20` for all models. That value is the maximum size of one input image. The file size limit is 48 MB.
- [DeepInfra] Earlier updates marked 31 models as deprecated but recorded no date. The list endpoint gives the date as a Unix timestamp.

### Follow-up work
- [Gemini] `gemini-3.7-flash` and `gemini-3.6-flash` prices increase on 2027-01-01 to $1.50 input, $0.15 cached input, $7.50 output, and $1.00 cache storage per 1M tokens per hour. The catalog holds the current price.
- [Gemini] The Imagen 4 models stay enabled. Their shutdown date of 2026-08-17 is today, but Google states that the listed dates are the earliest possible dates. The models page still shows Imagen 4 as "Deprecated" and not "Shut down".
- [DeepInfra] The catalog keeps 4 rerank models. The CLAUDE.md rule lists `chat`, `embedding`, `image_generation`, and `responses` as the accepted modes, so `rerank` is outside that list. These four records were in the catalog before this update. They stay for now.
- [Gemini] Google gives a shutdown date for 6 models, but states that every listed date is the earliest possible date. We record no shutdown date for these models. The dates are: `gemini-3.1-flash-lite` 2027-05-07, `gemini-2.5-flash-image` 2026-10-02, `gemini-embedding-001` 2028-05-14, and the three Imagen 4 models 2026-08-17.
- [DeepInfra] DeepInfra gives a price for two more service tiers. Priority costs 1.5x the standard price on 45 models. Flex costs 0.8x on 70 models. The catalog records neither, because the schema has one field for a price multiplier. A decision on how to hold service-tier prices is open.
- [OpenAI] `gpt-4o-search-preview` and `gpt-4o-mini-search-preview` keep the abilities from the earlier update. The two model pages name an `image_input` feature, but the same pages give text as the only input. The pages also omit web search, which the pricing page bills for both models. Both models shut down on 2026-07-23, so we made no change.
- [Gemini] `gemini-3.1-pro-preview-customtools` stays in the catalog. Google gives no model page for this name. The record was in the catalog before this update.
- [Anthropic] `claude-4-opus-20250514` and `claude-4-sonnet-20250514` stay in the catalog. Anthropic gives no page for either name. It lists `claude-opus-4-20250514` and `claude-sonnet-4-20250514` instead. Both records lack the cache-write prices and the vision ability that their matching records hold. The records were in the catalog before this update.

### Schema and catalog changes
- [DeepInfra] We rebuilt the capabilities from the tags that DeepInfra publishes. This change removes `function_calling` from all 60 models that had it. The CLAUDE.md rule allows `tool_choice` only. The change also replaces `capabilities: null` with an empty array on 31 embedding and rerank models.
- [DeepInfra] We recomputed the cached input price for all models. DeepInfra gives a multiplier of the input price, not an absolute price.
- [DeepInfra] We added `quantization` metadata where DeepInfra publishes it, for example `fp4`, `fp8`, and `bfloat16`.
- [Anthropic] We added `inference_geo_us_multiplier: 1.1` to `claude-opus-5`, `claude-fable-5`, `claude-mythos-5`, `claude-sonnet-5`, `claude-opus-4-8`, `claude-opus-4-7`, `claude-opus-4-6`, and `claude-sonnet-4-6`.
- [Anthropic] We removed the long-context price fields from `claude-sonnet-4-5` and `claude-sonnet-4-5-20250929`.
- [Anthropic] We added `tool_use_system_prompt_tokens` from the pricing page for the `auto` and `none` tool choices. These tokens count against the input price.
    - `claude-opus-5` 286, `claude-opus-4-8` 290, `claude-opus-4-7` 675, `claude-opus-4-6` 497
    - `claude-opus-4-5` and `claude-opus-4-5-20251101` 496, `claude-opus-4-1` and `claude-opus-4-1-20250805` 313
    - `claude-sonnet-5` 354, `claude-sonnet-4-6` 497, `claude-sonnet-4-5` and `claude-sonnet-4-5-20250929` 496
    - `claude-haiku-4-5` and `claude-haiku-4-5-20251001` 496, `claude-3-5-haiku-latest` and `claude-3-5-haiku-20241022` 264
- [Gemini] `gemini-2.5-computer-use-preview-10-2025` — we added `high_context: 200000`.
- [Gemini] Google added two new consumption options: Flex inference at 0.5x the standard price and Priority inference at 1.8x. The catalog records the batch discount only, because the schema has one multiplier field for discounts.
- [xAI] The image size keys `1024x1024` and `2048x2048` are now `1k` and `2k`. We removed the `input_image_per_image` surcharge from both image models. xAI no longer publishes a price for input images.
- [xAI] Rate limits come from the rate limits page at Tier 0. xAI gives requests per second and states that the per-second limit is the per-minute budget divided by 60. The catalog holds the per-second value multiplied by 60.
- [OpenAI] We rebuilt `capabilities` for all 68 models from the supported features and supported tools lists on each model page. The mapping is: `function_calling` to `tool_choice`, `code_interpreter` and `hosted_shell` to `code_execution`, `file_uploads` to `file_upload`, and `web_search`, `image_generation`, `computer_use`, `structured_outputs`, and `prompt_caching` to the same name. `vision` comes from an image input modality. `reasoning` comes from reasoning token support. We map `file_search` to no capability, because it names the retrieval tool and not file upload. This change removed `file_upload` from `gpt-5.6-cyber`, `daybreak-blue-latest`, and `daybreak-red-latest`, which do not list `file_uploads`. We also map `streaming`, `apply_patch`, `skills`, `mcp`, `tool_search`, `evals`, `stored_completions`, `predicted_outputs`, and `fine_tuning` to no capability.
- [OpenAI] We added `max_input_tokens` to the 19 models whose pages give a maximum input size. The value is 922,000 for `gpt-5.6-sol`, `gpt-5.6-terra`, `gpt-5.6-luna`, and `daybreak-blue-latest`, and 272,000 for the other 15. The other models give no maximum input size, so the field stays absent.
- [xAI] We added `max_image_size_mb: 20` to all 10 models and set `max_file_size_mb: 48` on the 7 text models. The 3 Imagine models hold `max_image_size_mb` only, because they accept image input and not file attachments.
- [Anthropic] We added `max_images_per_prompt` to the 14 current models: 600 on the 1M token models and 100 on the 200k token models.
- [Anthropic] We added `deprecated`, `deprecated_date`, `retirement_date`, and `deprecated_reason` to `claude-2.1` (2025-07-21), `claude-3-sonnet-20240229` (2025-07-21), and `claude-instant-1.2` (2024-11-06). These dates come from the deprecation history table. All three records were already disabled.
- [Gemini] We removed `retirement_date` from 6 models. See Follow-up work for the dates.
- [Gemini] We added `gemini-embedding-2-preview` as an alias of `gemini-embedding-2`. The models page uses the `-preview` name, and the deprecations page and the model page use the plain name.
- [Groq] We added `limits.rpm` to 4 models. Earlier updates recorded `tpm` from the Developer plan column of the models page but not `rpm` from the same column.
- [DeepInfra] We added `caching_5m_per_million`, `caching_1h_per_million`, and `limits.explicit_cache_granularity_tokens` to the 7 models with explicit cache breakpoints. DeepInfra gives the cache-write rates as multipliers of the input price.
- [DeepInfra] We added `deprecated_date` to all 31 deprecated models, from the `deprecated` Unix timestamp on the list endpoint.

### Deprecated partner models
- [Vertex] Google deprecated 16 MaaS models on 2026-07-21 and retires them on 2026-10-21: `deepseek-v3.1-maas`, `deepseek-v3.2-maas`, `deepseek-r1-0528-maas`, `deepseek-ocr-maas`, `glm-4.7-maas`, `glm-5-maas`, `gpt-oss-20b-maas`, `kimi-k2-thinking-maas`, `llama-3.3-70b-instruct-maas`, `minimax-m2-maas`, `multilingual-e5-large-instruct-maas`, `multilingual-e5-small-maas`, `qwen3-235b-a22b-instruct-2507-maas`, `qwen3-coder-480b-a35b-instruct-maas`, `qwen3-next-80b-a3b-instruct-maas`, and `qwen3-next-80b-a3b-thinking-maas`. The records carry the dates and stay enabled, because the endpoints still answer until the retirement date. Google gives a Model Garden self-deploy option for each one.
- [Vertex] `grok-4.1-fast-reasoning` and `grok-4.1-fast-non-reasoning` — shut down 2026-08-20. Both records take `isEnabled: false`. Google names Grok 4.3 and Grok 4.6 as the replacements.

### Models that stay out of the catalog
- [DeepInfra] DeepInfra lists 361 models. The catalog holds 163 of them: 129 chat, 30 embedding, and 4 rerank. We exclude these types because the rules do not accept their modes:
    - 50 text-to-image
    - 30 text-to-video
    - 20 text-to-speech
    - 14 speech recognition
    - 2 image classification
    - 1 text-to-music

    Text-to-image is an accepted mode. DeepInfra prices these models per image unit, and the catalog holds no DeepInfra image model today.
- [Gemini] `gemini-3.5-live-translate-preview`, `gemini-3.1-flash-live-preview`, `gemini-3.1-flash-tts-preview`, `gemini-omni-flash`, `gemini-2.5-flash-native-audio-preview-12-2025`, `gemini-2.5-flash-preview-tts`, `gemini-2.5-pro-preview-tts`, the Veo 3.1 models, and the Lyria 3 models.
- [Groq] `whisper-large-v3` and `whisper-large-v3-turbo` (audio transcription), `canopylabs/orpheus-arabic-saudi` and `canopylabs/orpheus-v1-english` (text to speech), and `meta-llama/llama-prompt-guard-2-22m` and `meta-llama/llama-prompt-guard-2-86m` (classifiers). The systems `groq/compound` and `groq/compound-mini` are also excluded, because Groq lists no price for them.
- [OpenAI] `gpt-oss-120b` and `gpt-oss-20b` are open-weight models and OpenAI publishes no price for them. `gpt-5.5-cyber` and `gpt-5.4-cyber` appear in the cyber pricing table but have no model page.
- [Anthropic] `claude-mythos-preview` is deprecated and Anthropic publishes no price or specification for it. Replacement: `claude-mythos-5`.
- [xAI] `grok-imagine-video`, `grok-imagine-video-1.5`, and the `grok-voice-*` models.
- [Gemini] `gemma-4` appears on the pricing page with a free tier only. Google gives no paid price, so the model stays out.
- [Gemini] `deep-research-preview-04-2026`, `deep-research-max-preview-04-2026`, and `antigravity-preview-05-2026` stay in the catalog with `null` prices. Google lists all three on the models page but gives no price for any of them.
- [Groq] `minimaxai/minimax-m2.5` and `qwen/qwen3-vl-32b-instruct` — the changelog announced both for Enterprise customers on 2026-04-18. Neither model is on the models page today.

### Prices that did not change
- [Anthropic] Web search $10 per 1,000 searches. Code execution $0.05 per hour per container after 1,550 free hours per month. Code execution is free with `web_search_20260209` or `web_fetch_20260209` and later.
- [OpenAI] Web search $10 per 1,000 calls. Web search preview on non-reasoning models $25 per 1,000 calls. File search $2.50 per 1,000 calls.
- [Gemini] Grounding is $14 per 1,000 requests for Gemini 3.x models. It is $35 for search and $25 for Maps per 1,000 grounded prompts for Gemini 2.5 models. Gemini 3.x models share 5,000 free search requests per month.
- [xAI] Web search $5, X search $5, code execution $5, file attachments $10, and collections search $2.50 per 1,000 calls.
- [Groq] Cached input tokens cost 50% less. The Batch API gives a 50% discount.
- [DeepInfra] All 163 records hold the price that the list endpoint gives today. No price changed after the earlier price update in this block.

### Sources and coverage
We compared every record in every file against a provider record with a script. Every model in every catalog is accounted for. The paragraphs below give the sources and the result for each provider.

- [DeepInfra] Data comes from `https://api.deepinfra.com/models/list`. This address gives the JSON that the `deepinfra.com/models` page renders. The page itself is a JavaScript application and gives no server-side HTML. No model in the catalog is absent from that list. Every model that the list gives with an accepted mode, and that DeepInfra does not mark as deprecated, is in the catalog. For all 163 records we compared these fields: the input price, the output price, the cached input price, and the cache-write price. We also compared the context window, the deprecation state, the quantization, and the tags.
- [Anthropic] All other records match the documentation. We compared prices, cache-write prices, context windows, max output tokens, and knowledge cutoffs against the models overview, the pricing page, and the context windows page. Anthropic gives tentative retirement dates for active models in the form "not sooner than". These dates are not recorded, because they are not hard cutoffs. Fast mode covers Claude Opus 5 and Claude Opus 4.8 only. This matches the catalog.
- [OpenAI] All other records match the documentation. We read each of the 68 model pages and the pricing page. We compared context windows, max output tokens, modalities, token prices, cache prices, abilities, and knowledge cutoffs. No price and no limit changed. Only the abilities changed. Fast mode is the new name for priority processing since 2026-07-30. Both `service_tier: "priority"` and `service_tier: "fast"` work. The models comparison page now gives four models only, so we read each model page instead.
- [Gemini] All other records match the documentation. We read each model page, the pricing page, the changelog, and the deprecations page. We compared prices, context windows, max output tokens, modalities, abilities, and grounding prices. Each Gemini model page gives an abilities table that marks every ability as supported or not supported. We read that table for every model.
- [Groq] All other records match the documentation. We compared prices, context windows, max completion tokens, token speeds, and rate limits against the models page and each model card. Abilities come from the ability pages, because each one gives a list of supported models. The model cards and the ability pages disagree for two models. We followed the ability pages.
- [xAI] All other records match the documentation. We read each of the 10 model pages, the pricing page, and the release notes. We compared prices, cached prices, long-context prices, context windows, aliases, regions, rate limits, and batch discounts. Only the file size limit changed. xAI now publishes a knowledge cutoff for Grok 4.6 (2026-02-01). The other 9 models have no published cutoff, so the field stays empty.

# 2026-07-25 TARS MODEL UPDATE

## New Models:
- [Anthropic] `claude-opus-5` — new flagship Opus model released 2026-07-24 at $5/$25 per MTok (cached input $0.50; 5m cache write $6.25, 1h cache write $10), 1M context window at standard pricing, 128k max output, thinking on by default, full `low`/`medium`/`high`/`xhigh`/`max` effort ladder, `computer-use-2025-11-24` support, code execution, web search, vision, PDF/files, and structured outputs. Also records the 512-token prompt-cache minimum (down from 1,024 on Opus 4.8) and fast-mode pricing ($10/$50 per MTok, Claude API only).

## Updated Models:
- [Anthropic] `claude-fable-5` — re-enabled (`isEnabled: false` → `true`); Anthropic states access to Claude Fable 5 and Claude Mythos 5 has been restored. Added `knowledge_cutoff: 2026-01-01`.
- [Anthropic] `claude-mythos-5` — added `knowledge_cutoff: 2026-01-01`; kept `isEnabled: false` (limited availability, invitation-only through Project Glasswing).
- [Anthropic] `claude-sonnet-4-6` — max output tokens 64,000 → 128,000 per the models overview legacy table.
- [Anthropic] `claude-3-5-haiku-latest` / `claude-3-5-haiku-20241022` — marked deprecated with `deprecated_date: 2025-12-19` and `retirement_date: 2026-02-19` (retired on the Claude API; still available on Amazon Bedrock and Google Cloud). Replacement: `claude-haiku-4-5-20251001`.
- [Anthropic] Added `reasoning_efforts` metadata from the effort docs:
    - `claude-opus-4-8`, `claude-opus-4-7` — `low`, `medium`, `high`, `xhigh`, `max`
    - `claude-opus-4-6`, `claude-sonnet-4-6` — `low`, `medium`, `high`, `max` (no `xhigh`)
    - `claude-opus-4-5`, `claude-opus-4-5-20251101` — `low`, `medium`, `high` (`max` is Claude 4.6 and later)

## Notes:
- [Anthropic] `claude-sonnet-5` pricing left at the introductory $2/$10 per MTok, which Anthropic documents as in effect through 2026-08-31; standard pricing of $3/$15 (cached input $0.30; 5m cache write $3.75, 1h cache write $6) takes effect 2026-09-01 and will need a follow-up update.
- [Anthropic] `claude-opus-4-1` / `claude-opus-4-1-20250805` remain deprecated with retirement 2026-08-05; recommended replacement is now `claude-opus-4-8`.
- [Anthropic] Computer use is confirmed unsupported on `claude-fable-5` and `claude-mythos-5`; `computer-use-2025-11-24` covers Opus 5, Sonnet 5, Opus 4.8, Opus 4.7, Opus 4.6, Sonnet 4.6, and Opus 4.5 only.

# 2026-07-21 TARS MODEL UPDATE

## New Models:
- [Gemini] `gemini-3.6-flash` — stable multimodal chat model at $1.50/$7.50 per 1M tokens (cached input $0.15), 1M context, 65k max output, reasoning, tools, structured outputs, computer use, search/Maps grounding, and 50% batch discount.
- [Gemini] `gemini-3.5-flash` — stable multimodal chat model at $1.50/$9.00 per 1M tokens (cached input $0.15), 1M context, 65k max output, reasoning, tools, structured outputs, computer use, search/Maps grounding, and 50% batch discount.
- [Gemini] `gemini-3.5-flash-lite` — stable high-throughput model at $0.30/$2.50 per 1M tokens (cached input $0.03), 1M context, 65k max output, reasoning, tools, structured outputs, and search/Maps grounding.
- [Gemini] `gemini-3.1-flash-lite` — stable replacement for the retired preview at $0.25/$1.50 per 1M text/image/video tokens ($0.50 audio; cached input $0.025/$0.05), 1M context and 65k max output.
- [Gemini] `gemini-3.1-flash-image` — Nano Banana 2 image generation/editing model with text/image/PDF input, text/image output, 131k context, search grounding, and image output priced from $0.045 (0.5K) to $0.151 (4K).
- [Gemini] `gemini-3.1-flash-lite-image` — Nano Banana 2 Lite image generation/editing model with text/image input, text/image output, 65k context, tool choice, and $0.0336 per 1K image.
- [Gemini] `gemini-3-pro-image` — Nano Banana Pro image generation/editing model at $2.00/$12.00 per 1M text tokens and $120.00 per 1M image-output tokens; 1K/2K images cost $0.134 and 4K images $0.24.
- [Gemini] `gemini-2.5-flash-image` — Nano Banana image generation/editing model at $0.30 per 1M input tokens and $0.039 per image, with a 50% batch discount.
- [Gemini] `gemini-embedding-2` — stable multimodal embedding model with 8,192-token input, flexible 128–3,072 dimensions, and per-modality pricing for text, image, audio, and video.
- [Gemini] `gemini-robotics-er-1.6-preview` — multimodal robotics model at $1.00/$5.00 per 1M tokens ($2.00 audio input), 131k context, 65k max output, reasoning, tools, computer use, and search grounding.
- [Gemini] `gemini-2.5-computer-use-preview-10-2025` — computer-use model with image/text input, text output, 128k context, and $1.25/$10.00 per 1M token pricing.
- [Gemini] `deep-research-preview-04-2026` / `deep-research-max-preview-04-2026` — Interactions API research agents with multimodal input, cited text/image reports, 1M context, and 65k max output.
- [Gemini] `antigravity-preview-05-2026` — Interactions API managed agent for multi-step reasoning, code execution, file workflows, and web search with 1M context and 65k max output.
- [Gemini] `imagen-4.0-fast-generate-001` / `imagen-4.0-generate-001` / `imagen-4.0-ultra-generate-001` — Imagen 4 image models at $0.02/$0.04/$0.06 per image with up to four outputs.

## Deprecated Models:
- [Gemini] `gemini-3.1-flash-lite` — scheduled for shutdown 2027-05-07; replacement: `gemini-3.5-flash-lite`.
- [Gemini] `gemini-2.5-pro`, `gemini-2.5-flash`, and `gemini-2.5-flash-lite` — scheduled for shutdown 2026-10-16; replacements: `gemini-3.1-pro-preview`, `gemini-3.6-flash`, and `gemini-3.1-flash-lite` respectively.
- [Gemini] `gemini-2.5-flash-image` — scheduled for shutdown 2026-10-02; Google currently lists the retired `gemini-3.1-flash-image-preview` as its replacement.
- [Gemini] Imagen 4 model family — scheduled for shutdown 2026-08-17; replacement: `gemini-3.1-flash-image`.

## Removed Models:
- [Gemini] `gemini-2.0-flash`, `gemini-2.0-flash-001`, `gemini-2.0-flash-lite`, and `gemini-2.0-flash-lite-001` — shut down 2026-06-01.
- [Gemini] `gemini-2.5-flash-preview-09-2025` and `gemini-2.5-flash-lite-preview-09-2025` — retired preview models replaced by stable Gemini 3.x models.
- [Gemini] `gemini-3.1-flash-lite-preview` — shut down 2026-05-25; replaced by `gemini-3.1-flash-lite`.
- [Gemini] `gemini-embedding-001` and `gemini-embedding-2-preview` — replaced by stable `gemini-embedding-2`; Gemini Embedding 001 shut down 2026-07-14.
- [Gemini] `gemini-robotics-er-1.5-preview` — shut down 2026-04-30; replaced by `gemini-robotics-er-1.6-preview`.

## Updated Models:
- [Gemini] `gemini-3.1-pro-preview` / `gemini-3.1-pro-preview-customtools` — retained current $2.00/$12.00 pricing, high-context tier above 200k tokens, 1M context, 65k max output, and verified tool/grounding capabilities.
- [Gemini] `gemini-3-flash-preview` — retained current $0.50/$3.00 pricing, corrected audio/cache pricing, 1M context, 65k max output, and verified computer-use/tool/grounding capabilities.
- [Gemini] Catalog capabilities normalized to `tool_choice`; removed legacy `function_calling`, added modality-required vision/speech/image-generation capabilities, and aligned limits and pricing with official model, pricing, and deprecation documentation.

# 2026-07-10 TARS MODEL UPDATE

## New Models:
- [OpenAI] `gpt-5.6-sol` — frontier GPT-5.6 model at $5.00/$30.00 per 1M tokens (cached input $0.50; cache writes $6.25), 1.05M context, 128k max output, configurable reasoning (`none`/`low`/`medium`/`high`/`xhigh`/`max`), text/image input, text output, tools, structured outputs, vision, image generation, web search, code execution, and computer use; alias `gpt-5.6`.
- [OpenAI] `gpt-5.6-terra` — balanced GPT-5.6 tier at $2.50/$15.00 per 1M tokens (cached input $0.25; cache writes $3.125), with the same 1.05M context, 128k max output, reasoning efforts, modalities, and tool capabilities as GPT-5.6 Sol.
- [OpenAI] `gpt-5.6-luna` — cost-sensitive GPT-5.6 tier at $1.00/$6.00 per 1M tokens (cached input $0.10; cache writes $1.25), with the same 1.05M context, 128k max output, reasoning efforts, modalities, and tool capabilities as GPT-5.6 Sol.
- [OpenAI] `chat-latest` — latest ChatGPT Instant alias at $5.00/$30.00 per 1M tokens (cached input $0.50), 400k context, 128k max output, text/image input, text output, tools, structured outputs, vision, image generation, web search, and code interpreter support.

## Deprecated Models:
- [OpenAI] `gpt-5.2-chat-latest` / `gpt-5.3-chat-latest` — deprecated 2026-05-08; scheduled for removal 2026-08-10.
- [OpenAI] `gpt-image-1-mini`, `gpt-image-1.5`, and `chatgpt-image-latest` — deprecated 2026-06-02; scheduled for removal 2026-12-01 in favor of `gpt-image-2`.

## Retired Models:
- [OpenAI] `dall-e-2` / `dall-e-3` — disabled after their 2026-05-12 API shutdown.

# 2026-07-09 TARS MODEL UPDATE

## New Models:
- [xAI] `grok-4.5` — flagship coding/agentic model at $2.00/$6.00 per 1M tokens (cached $0.50), 500k context, configurable reasoning (`low`/`medium`/`high`, default high), tools, structured outputs, vision; regions `us-east-1`, `us-west-2`; no batch discount.
- [xAI] `grok-4.3` — flagship general model at $1.25/$2.50 per 1M tokens (cached $0.20), 1M context, configurable reasoning (`none`/`low`/`medium`/`high`), 20% batch discount, tools, structured outputs, vision; aliases `grok-4.3-latest`, `grok-latest`.
- [xAI] `grok-build-0.1` — coding model at $1.00/$2.00 per 1M tokens (cached $0.20), 256k context, reasoning, tools, structured outputs, vision; aliases include retired `grok-code-fast-1` / `grok-code-fast` / `grok-code-fast-1-0825`.

## Removed Models:
- [xAI] `grok-4-1-fast-reasoning` — retired 2026-05-15 (redirects to `grok-4.3` with low reasoning effort).
- [xAI] `grok-4-1-fast-non-reasoning` — retired 2026-05-15 (redirects to `grok-4.3` with none reasoning effort).

## Updated Models:
- [xAI] `grok-4.20-0309-reasoning` / `grok-4.20-0309-non-reasoning` / `grok-4.20-multi-agent-0309`
    - Token pricing: $2.00/$6.00 → $1.25/$2.50 (cached $0.20)
    - Context window: 2,000,000 → 1,000,000
    - Batch discount: 50% off (`batch_discount_multiplier: 0.5`) → 20% off (`0.8`); multi-agent now includes batch discount
    - Multi-agent rate limits: 1,800 rpm / 10M tpm → 450 rpm / 2.5M tpm
    - Regions: added `us-west-2`
    - Removed undocumented `web_search_per_thousand_sources`; kept documented tool surcharges (web/X search, code execution, file attachments, collections)
    - High-context tier remains 2× above 200k tokens

# 2026-06-30 TARS MODEL UPDATE

- [Anthropic] `claude-sonnet-5` — added active chat model with 1M context, 128k max output, introductory $2/$10 per MTok pricing through 2026-08-31, adaptive reasoning/effort, tool choice, structured outputs, vision/PDF/files, web search, code execution, and computer use.
- [Anthropic] `claude-mythos-5` — added disabled limited-availability model; access is suspended as of 2026-06-12.
- [Anthropic] `claude-fable-5` — kept disabled and recorded the 2026-06-12 access suspension.
- [Anthropic] Disabled retired Claude Sonnet 4 and Claude Opus 4 Claude API rows as of 2026-06-15.

# 2026-06-10 TARS MODEL UPDATE

## New Models:
- [Anthropic] `claude-fable-5` — added Claude Fable 5.

## Deprecated Models:
- [Anthropic] `claude-opus-4-1`
- [Anthropic] `claude-opus-4-1-20250805`

# 2026-05-28 TARS MODEL UPDATE

## New Models:
- [Anthropic] `claude-opus-4-8` — added Claude Opus 4.8.

# 2026-04-28 TARS MODEL UPDATE

## New Models:
- [OpenAI] `gpt-5.5` — added newest frontier responses model with text/image input, text output, reasoning support, structured outputs/tool choice, vision, image generation, web search, code execution, computer use.
- [OpenAI] `gpt-5.5-pro` — added higher-compute GPT-5.5 responses model with text/image input, text output, reasoning support, structured outputs/tool choice, vision, image generation, web search, code execution.
- [OpenAI] `gpt-5.4-mini` — added smaller GPT-5.4 responses model with text/image input, text output, reasoning support, structured outputs/tool choice, vision, image generation, web search, code execution, computer use.
- [OpenAI] `gpt-5.4-nano` — added GPT-5.4 nano responses model with text/image input, text output, reasoning support, structured outputs/tool choice, vision, image generation, web search, code execution.
- [OpenAI] `o3-pro` — (reenabled) higher-compute o3 reasoning model for Responses API with text/image input, text output, reasoning support, structured outputs/tool choice, vision.

## Deprecated Models:
- [OpenAI] `gpt-4o-mini-search-preview` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `gpt-5-chat-latest` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `gpt-5.1-codex-mini` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `gpt-5.1-codex-max` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `o4-mini-deep-research` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `gpt-5.2-codex` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `o3-deep-research` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `gpt-5.1-codex` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `gpt-5-codex` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `computer-use-preview` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `gpt-5.1-chat-latest` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `o4-mini` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-10-23`.
- [OpenAI] `gpt-4.1-nano` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-10-23`.
- [OpenAI] `gpt-image-1` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-10-23`.
- [OpenAI] `o1-pro` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-10-23`.
- [OpenAI] `gpt-4o-search-preview` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-07-23`.
- [OpenAI] `o3-mini` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-10-23`.
- [OpenAI] `o1` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-10-23`.
- [OpenAI] `gpt-4o-2024-11-20` — OpenAI does not publish an exact deprecation or retirement date for this ID.
- [OpenAI] `gpt-4o-2024-05-13` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-10-23`.
- [OpenAI] `gpt-4o` — OpenAI does not publish an exact deprecation or retirement date for this ID.
- [OpenAI] `gpt-4o-2024-08-06` — OpenAI does not publish an exact deprecation or retirement date for this ID.
- [OpenAI] `gpt-4-turbo` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-10-23`.
- [OpenAI] `gpt-3.5-turbo` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-10-23`.
- [OpenAI] `gpt-4` — set `deprecated_date: 2026-04-22`, `retirement_date: 2026-10-23`.
- [OpenAI] `dall-e-3` — set `deprecated_date: 2025-11-14`, `retirement_date: 2026-05-12`.
- [OpenAI] `dall-e-2` — set `deprecated_date: 2025-11-14`, `retirement_date: 2026-05-12`.

## Retired Models:
- [OpenAI] `codex-mini-latest` — retired as of `2026-02-12`.
- [OpenAI] `chatgpt-4o-latest` — retired as of `2026-02-17`.
- [OpenAI] `gpt-4.5-preview` — retired as of `2025-07-14`.
- [OpenAI] `gpt-4-turbo-preview` — retired as of `2026-03-26`.
- [OpenAI] `o1-mini` — retired as of `2025-10-27`.
- [OpenAI] `o1-preview` — retired as of `2025-07-28`.

## Updated Models:
- [OpenAI] Normalized capabilities across shared OpenAI models:
    - Removed `function_calling` in favor of `tool_choice` only.
    - Removed unsupported `file_upload` capability entries.
    - Added `vision` to image-input image models and `image_generation` where model/tool support is represented in the catalog.
- [OpenAI] Updated deprecated model records so only retired models are disabled; active deprecated models retain `deprecated: true`, and retired models are listed separately above.
- [OpenAI] Removed the deprecated marker from `gpt-5` and `o3`.
- [OpenAI] `gpt-4.1-nano` — corrected context window from 1,048,576 to 1,047,576.
- [OpenAI] `gpt-5`, `gpt-5.1`, and `gpt-5.2` — added explicit reasoning effort metadata.
- [OpenAI] `gpt-5.1` — corrected output modality from image+text to text only and trimmed capabilities to reasoning, structured outputs/tool choice, and vision.
- [OpenAI] `gpt-5.4` and `gpt-5.4-pro` — added aliases and normalized capabilities.
- [OpenAI] `gpt-5.5-pro` — removed unsupported above-272k input/output pricing multipliers; OpenAI documents no cached-input discount and regional processing uplift for this model.
- [OpenAI] `chatgpt-image-latest`, `gpt-image-1`, `gpt-image-1-mini`, and `gpt-image-1.5` — added vision capability and aliases/source URLs, and refreshed image generation options metadata.
- [OpenAI] `text-embedding-3-large` — corrected output modality from `embedding` + `video` to `embedding`.
- [OpenAI] `text-embedding-ada-002` — removed incorrect `video_generation` capability.


# 2026-04-21 TARS MODEL UPDATE

## Retired Models:
- [Anthropic] `claude-3-haiku-20240307` — Anthropic now lists Claude Haiku 3 as retired on the Claude API effective 2026-04-20, and states that requests to retired models fail. Recommended replacement: `claude-haiku-4-5-20251001`.


# 2026-04-18 TARS MODEL UPDATE

## Notes:
- Going forward, we aim to be faster and more detailed with model updates — shorter lag between provider announcements and our catalog changes, and richer per-model details (capabilities, pricing tiers, rate limits, aliases, deprecation metadata).

## New Models:
- [Anthropic] `claude-opus-4-7` — new flagship GA model released 2026-04-16 at $5/$25 per MTok (same as Opus 4.6), 1M context window at standard pricing, 128k max output, adaptive thinking, high-resolution vision (up to 2576px), and `computer-use-2025-11-24` support.
- [xAI] `grok-4-1-fast-reasoning`
- [xAI] `grok-4-1-fast-non-reasoning`
- [xAI] `grok-4.20-0309-reasoning`
- [xAI] `grok-4.20-0309-non-reasoning`
- [xAI] `grok-4.20-multi-agent-0309`
- [Groq] `openai/gpt-oss-safeguard-20b`

## Removed Models:
- [xAI] `grok-4-0709` — no longer listed on `docs.x.ai/developers/models`
- [xAI] `grok-4-fast-reasoning` — no longer listed on `docs.x.ai/developers/models`
- [xAI] `grok-4-fast-non-reasoning` — no longer listed on `docs.x.ai/developers/models`
- [xAI] `grok-code-fast-1` — no longer listed on `docs.x.ai/developers/models`
- [xAI] `grok-3` — no longer listed on `docs.x.ai/developers/models`
- [xAI] `grok-3-mini` — no longer listed on `docs.x.ai/developers/models`
- [Groq] `meta-llama/llama-4-maverick-17b-128e-instruct`
- [Groq] `moonshotai/kimi-k2-instruct-0905` — retired at 2026-04-15 (replacement: `openai/gpt-oss-120b`). Deprecation announced 2026-03-23.

## Deprecated Models:
- [Anthropic] `claude-3-haiku-20240307` — marked deprecated with `deprecated_date: 2026-02-19` and `retirement_date: 2026-04-20` per the model deprecations page (replacement: `claude-haiku-4-5-20251001`).
- [Anthropic] `claude-sonnet-4-20250514` scheduled to be retired at 2026-06-15 (replacement: `claude-sonnet-4-6`). Announced 2026-04-14.
- [Anthropic] `claude-opus-4-20250514` scheduled to be retired at 2026-06-15 (replacement: `claude-opus-4-6`). Announced 2026-04-14.

## Renamed Models:
- [xAI] `grok-4.20-beta-0309-reasoning` → `grok-4.20-0309-reasoning` — xAI promoted Grok 4.20 from beta to GA; canonical model ID on docs dropped `beta` (display name "Grok 4.20 Beta" → "Grok 4.20"). Old beta ID kept as alias for backwards compatibility.
- [xAI] `grok-4.20-beta-0309-non-reasoning` → `grok-4.20-0309-non-reasoning` — same GA promotion as above.
- [xAI] `grok-4.20-multi-agent-beta-0309` → `grok-4.20-multi-agent-0309` — same GA promotion as above.

## Disabled Models (added with `isEnabled: false`):
- [xAI] `grok-imagine-image` — image generation model; per-image pricing doesn't map cleanly to the token-based schema, disabled pending integration.
- [xAI] `grok-imagine-image-pro` — image generation model; same reason as above.

## Updated Models:
- [Anthropic] `claude-sonnet-4-6`
    - Context window: 200,000 → 1,000,000 (docs confirm full 1M at standard pricing — `Opus 4.7, Opus 4.6, and Sonnet 4.6 include the full 1M token context window at standard pricing`)
    - Removed high-context tier pricing (`input_tokens_price_per_million_high_context`, `cached_tokens_price_per_million_high_context`, `output_tokens_price_per_million_high_context`, `caching_tokens_price_per_million_high_context`) — no premium applies above 200k
- [Anthropic] `claude-3-haiku-20240307`
    - Removed `computer_use` capability — Haiku 3 is not listed among models supported by either `computer-use-2025-11-24` or `computer-use-2025-01-24` per the computer use tool docs
- [xAI] `grok-4.20-multi-agent-0309`
    - Removed `batch_discount_multiplier` (multi-agent doesn't support the Batch API per docs)
    - Rate limits: 607 rpm / 4M tpm → 1,800 rpm / 10M tpm
    - Aliases expanded (`grok-4.20-multi-agent`, `grok-4.20-multi-agent-latest`, `grok-4.20-multi-agent-beta-0309`)
- [xAI] `grok-4.20-0309-reasoning` / `grok-4.20-0309-non-reasoning`
    - Rate limits: 607 rpm / 4M tpm → 1,800 rpm / 10M tpm
    - Aliases expanded with canonical non-beta forms (`grok-4.20`, `grok-4.20-reasoning`, `grok-4.20-non-reasoning`, `-latest` and `-gv2` variants)
    - Description: removed "Beta" wording; typo fix ("adherance" → "adherence")
- [xAI] `grok-4-1-fast-reasoning` / `grok-4-1-fast-non-reasoning`
    - Rate limits: 607 rpm / 4M tpm → 1,800 rpm / 10M tpm
    - Removed `us-east-4` region (not listed on current docs pages)
- [xAI] Source URLs migrated from `docs.x.ai/docs/models/...` to `docs.x.ai/developers/models/...` for all xAI models

## Schema Changes:
- Removed `function_calling` and `parallel_function_calling` from `MODEL_CAPABILITIES` in `schema.ts`. Consolidated under `tool_choice` — a model that supports function calling / tool use / tool calling / parallel function calling now sets only `tool_choice`.
- All xAI models migrated: `function_calling` → `tool_choice`.
- All Anthropic models migrated: removed `function_calling` from every model's capabilities (all retain `tool_choice`).
- Applied new CLAUDE.md rules to xAI models:
    - Functionality with an entry in `additionalPricePerMillion` implies its capability (e.g. `web_search_per_thousand_calls` → `web_search` capability). Added `code_execution` to all xAI chat models.
    - `modalities.input.image` → `vision` capability. Added `vision` to all xAI multimodal chat models.
    - `modalities.output.image` → `image_generation` capability. Applied to the two new `grok-imagine-*` models.

# 2026-02-20 TARS MODEL UPDATE

## New Models:
- [Google Gemini] `gemini-3-1-pro-preview`
    - Built to refine the performance and reliability of the Gemini 3 Pro series, Gemini 3.1 Pro Preview provides better thinking, improved token efficiency, and a more grounded, factually consistent experience. 
    - It's optimized for software engineering behavior and usability, as well as agentic workflows requiring precise tool usage and reliable multi-step execution across real-world domains.
- [Google Gemini] `gemini-3-1-pro-preview-customtools`
    - Gemini 3.1 Pro Preview endpoint optimized for agentic workflows that use custom tools and bash
- [Google Gemini] `gemini-3-flash-preview`
    - Gemini 3 Flash combines Gemini 3 Pro's reasoning capabilities with the Flash line's levels on latency, efficiency, and cost. It not only enables everyday tasks with improved reasoning, but is designed to tackle the most complex agentic workflows.

## Deprecated Models:
- [Anthropic] `claude-3-haiku-20240307` scheduled to be retired at 2026-04-20
- [Anthropic] `claude-3-haiku` scheduled to be retired at 2026-04-20

## Retired Models:
- [Anthropic] `claude-3-7-sonnet-20250219`
- [Anthropic] `claude-3-7-sonnet-latest`
- [Anthropic] `claude-3-5-haiku-20241022`
- [Anthropic] `claude-3-5-haiku-latest`
- [VertexAnthropic] `vertexanthropic/claude-3-5-haiku`
- [VertexAnthropic] `vertexanthropic/claude-3-5-haiku@20241022`
