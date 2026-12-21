*TARS Model Catalog Update — December 22, 2026*

- *Added:* Claude Opus 5.6 ($4 / $20, 1M context, 128K max output) and Claude Sonnet 5.6 ($2 / $10, 1M context, 128K max output), on the Claude API and Google Cloud. OpenAI GPT-6.2 Cyber is added but turned off (Daybreak Red and model approval only).
- *Retired:* No new retirements. DeepInfra Inkling Small retires Dec 24 and is already turned off. Use Inkling 2 Small.
- *Deprecated:* Claude Opus 4.5 still retires Jan 22, 2027. Anthropic now names Claude Opus 5.6 as the replacement, or Claude Opus 5.5 if your organization cannot use 30-day data retention. DeepInfra Phi-4 retires Dec 31 (use Gemma 4 26B A4B), and LingSante 3.1 Air VL retires Jan 10, 2027. GPT-4o, GPT-4o mini, GPT-4.1, and GPT-4.1 mini retire Jan 14, 2027. Use GPT-6 Luna.
- *Price changes:* No current prices changed. On Jan 1, 2027, Gemini 3.8 Flash and 3.6 Flash go to $1.50 / $7.50. On Jan 12, 2027, cache writes on Gemini Carbon, Neon, Helium, and Hydrogen cost 1.25 times the input price.
- *Other updates:* Claude Opus 5.6 needs 30-day data retention. Its fast mode ($8 / $40) is offered only on Google Cloud. Both 5.6 models reject forced tool use, sampling settings, and prefilled replies, so check Anthropic's migration guides before you switch. Claude Opus 5.5 and Sonnet 5.5 are now legacy models, with no retirement date. GPT-6 Cyber no longer needs its own model approval; Daybreak Red is enough.

Please move off retired models, and check deprecated models before their dates. See the [TARS model catalog](https://router.tetrate.ai/models/) for details.

---

*TARS Model Catalog Update — December 21, 2026*

- *Added:* Gemini Helium, the successor to Gemini Hydrogen ($1.50 / $7.50, 1M context). DeepInfra adds DeepSeek-V4.1-Flash-1214 ($0.098 / $0.294 with a 51% promotion, 1M context) and Muse Glimmer 1.5 30B ($0.30 / $1.20, 1M context). Gemini Helium on Google Cloud is added but turned off (verified enterprise customers only).
- *Retired:* Gemini 4 Argon leaves the Gemini API catalog. Google sends its requests to Gemini Carbon at the same price. DeepInfra Inkling Small retires Dec 24 and is already turned off. Use Inkling 2 Small.
- *Deprecated:* DeepInfra Phi-4 retires Dec 31 (use Gemma 4 26B A4B), and LingSante 3.1 Air VL retires Jan 10, 2027. GPT-4o, GPT-4o mini, GPT-4.1, and GPT-4.1 mini retire Jan 14, 2027. Use GPT-6 Luna.
- *Price changes:* The DeepInfra DaisyRose 27B promotion ended: $0.20 / $2.50. The Inkling 2 Small promotion ended: $0.30 / $1.00. On Jan 1, 2027, Gemini 3.8 Flash and 3.6 Flash go to $1.50 / $7.50.
- *Other updates:* xAI models now use the new API host, `api.grok.com`. xAI added ramp limits (`429 slow_down` on sudden usage spikes). Google renamed Gemini 4 Carbon, Neon, and Hydrogen to Gemini Carbon, Neon, and Hydrogen; model IDs did not change.

Please move off retired models, and check deprecated models before their dates. See the [TARS model catalog](https://router.tetrate.ai/models/) for details.

---

*TARS Model Catalog Update — December 14, 2026*

- *Added:* OpenAI GPT-6.3 Astra, the new OpenAI flagship ($8 / $40, 1M context; $16 / $60 above 272K input tokens). Gemini Nano Banana 3 for image generation and editing ($1.50 input, $30 per 1M image output tokens). Meta Muse Ember 1.1 on Google Cloud, in Preview ($0.07 / $0.35, 1M context). DeepInfra adds Ling 3.2 Flash ($0.30 / $0.90) and Qwen4-35B-A3B ($0.06 / $0.36).
- *Retired:* GPT-5, GPT-5 mini, GPT-5 nano, GPT-5 pro, o3, and o3-pro retired on Dec 11. Use GPT-6.2 Sol, GPT-6.1 Terra, or GPT-6 Luna. Gemini 4 Argon retired on Dec 15. Google now sends its requests to Gemini 4 Carbon, at the same price. DeepInfra Ling 3.0 Flash and Ling 3.0 Flash VL retired on Dec 15. Use Ling 3.2 Flash. Claude Sonnet 4.5 on Google Cloud ran until Dec 8, not Nov 30. DeepInfra Granite 4.2 8B retired on Dec 3. Use Qwen3.5 9B. Gemini 3.7 Flash, 3.5 Flash, 2.5 Pro, and 2.5 Flash are removed from the Gemini API catalog. Google sends their requests to newer Flash models.
- *Deprecated:* DeepInfra Phi-4 retires Dec 31 (use Gemma 4 26B A4B), and LingSante 3.1 Air VL retires Jan 10, 2027. GPT-4o, GPT-4o mini, GPT-4.1, and GPT-4.1 mini retire Jan 14, 2027. Use GPT-6 Luna.
- *Price changes:* Groq GPT-OSS 120B rises to $0.33 / $0.71, and GPT-OSS 20B and GPT-OSS Safeguard 20B rise to $0.17 / $0.36. The DeepInfra GLM-5.3-Flash promotion ended: $0.15 / $0.50. DeepInfra LingSante 3.1 Air VL doubles to $0.12 / $0.36. OpenAI file search is now listed at $2.50 per 1,000 calls on 44 Responses models. On Jan 1, 2027, Gemini 3.8 Flash and 3.6 Flash go to $1.50 / $7.50.
- *Other updates:* Gemini 3.8 Flash Cyber on Google Cloud adds Batch. Prompt caching on Gemini 4 models, Gemini 3.8 Flash, 3.6 Flash, and 3.1 Pro Preview needs at least 4,096 input tokens. Google Cloud lists Web Grounding for Enterprise at $14 per 1,000 queries on 17 Gemini models. Retired Claude models and deprecated Gemini and GPT Audio models now name their replacements. OpenAI self-serve fine-tuning shut down on Dec 15.

Please move off retired models, and check deprecated models before their dates. See the [TARS model catalog](https://router.tetrate.ai/models/) for details.

---

*TARS Model Catalog Update — December 1, 2026*

- *Added:* No new models.
- *Retired:* Claude Sonnet 4.5 ended on Nov 30 on the Claude API and Google Cloud. Use Claude Sonnet 5.5. Fast mode for Claude Opus 4.8 also ended; the model stays available. GPT Image 1.5, GPT Image 1 mini, and chatgpt-image-latest retire Dec 1. Use GPT Image 2.6 Sunburst or Flare. Gemini 2.5 Pro and 2.5 Flash retire Dec 1 on the Gemini API; Google now sends their requests to Gemini 3.8 Flash and 3.5 Flash-Lite. DeepInfra retired Nemotron Content Safety 3.5 on Nov 30. L3 8B Lunaris v1 Turbo, L3.1 70B Euryale v2.2, and SDXL Turbo retire Dec 1.
- *Deprecated:* No new deprecations. DeepInfra Granite 4.2 8B still retires Dec 3.
- *Price changes:* Gemini 4 Carbon and Gemini 4 Argon now cost $4 / $20, on the Gemini API and Google Cloud. The GPT-5.6 Sol promotion ended, so it goes back to $5 / $30. The DeepInfra Hy4 promotion ended: $0.834 / $2.501. DeepInfra Qwen3.7-Max now shows its long-context prices: $2.50 / $7.50 up to 32K input tokens, $5 / $15 up to 128K, and $6.25 / $18.50 above. DeepInfra Seed 2.0 Pro and Code cost $0.50 / $3 up to 128K and $1 / $6 above.
- *Other updates:* GPT Image 2.6 Sunburst and Flare now list custom sizes up to 3840 pixels per edge. DeepInfra DeepSeek-V4.1-Flash-1017 no longer offers Priority. The catalog can now record a second long-context price tier.

Please move off retired models, and check deprecated models before their dates. See the [TARS model catalog](https://router.tetrate.ai/models/) for details.

---

*TARS Model Catalog Update — November 28, 2026*

- *Added:* OpenAI GPT-6.2 Astra ($8 / $40, 1M context) and GPT-6.2 Sol ($2 / $10). Gemini 4 Neon ($3 / $15, 1M context) on the Gemini API. DeepInfra adds Qwen4 Max, Hy4, Hy4 Flash, Inkling 2 Mini, DaisyRose 27B, and LingSante 3.1 Air VL.
- *Retired:* xAI Grok Build 0.1 ended on Nov 19. DeepInfra retired Hy4 Preview (use Hy4), EmbeddingGemma 300M (use EmbeddingGemma 2), Seed 1.8, and Seed 2.0 Mini.
- *Deprecated:* Claude Opus 4.5 retires Jan 22, 2027. Use Claude Opus 5.5. DeepInfra Nemotron Content Safety 3.5 retires Nov 30, and Granite 4.2 8B retires Dec 3. Claude Sonnet 4.5 and Claude Opus 4.8 fast mode still end Nov 30.
- *Price changes:* DeepInfra GLM-5.3-Flash has a 40 percent promotion, now $0.09 / $0.30. DeepInfra gpt-oss-120b and gpt-oss-20b now have cached input at half price. Gemini 4 Carbon and Gemini 4 Argon still rise to $4 / $20 on Dec 1.
- *Other updates:* xAI image understanding now accepts images up to 25 MiB. GPT-6.2 and later models do not support Flex.

Please move off retired models, and check deprecated models before their dates. See the [TARS model catalog](https://router.tetrate.ai/models/) for details.

---

*TARS Model Catalog Update — November 16, 2026*

- *Added:* Gemini 4 Carbon ($2 / $10 through Nov 30, 1M context) and Gemini 4 Hydrogen ($1.50 / $7.50) on the Gemini API. Gemini 4 Hydrogen on Google Cloud. Inkling 2 Small on DeepInfra.
- *Retired:* DeepInfra Ling-3.1-flash retired on Nov 11, four days early. Use DeepSeek-V4.1-Flash-1017 instead.
- *Deprecated:* GPT Image 2 retires Feb 10, 2027. Use GPT Image 2.6 Sunburst or Flare. Gemini 3.6 Flash on Google Cloud retires Nov 19. Claude Sonnet 4.5 and Claude Opus 4.8 fast mode end Nov 30.
- *Price changes:* No current prices changed. Gemini 4 Carbon and Gemini 4 Argon prices double on Dec 1, to $4 / $20.
- *Other updates:* GPT-5, GPT-5 mini, GPT-5 nano, GPT-5 pro, o3, and o3-pro now name GPT-6.1 Sol, GPT-6.1 Terra, or GPT-6 Luna as replacements. Gemini 3.8 Flash on Google Cloud adds Canada and Japan. The Muse Wonder and Muse Spark 1.3 models on Google Cloud no longer accept PDF input.

Please move off retired models, and check deprecated models before their dates. See the [TARS model catalog](https://router.tetrate.ai/models/) for details.
