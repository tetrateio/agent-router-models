*New models*

Gemini Helium is Google's new fast Gemini model, and two DeepInfra models landed with it:

• Gemini *Helium* — *$1.50 / $7.50* per 1M tokens, 1,048,576-token context, 65,536 max output. Batch and Flex are half price, and Priority is $2.70 / $13.50. It takes text, images, video, audio, and documents, and thinking goes from minimal to xhigh. Google calls it the successor to Gemini Hydrogen.
• DeepInfra *DeepSeek-V4.1-Flash-1214* — *$0.098 / $0.294* with a 51% promotion (list price $0.20 / $0.60), 1M context, 393K max output. It takes text and images, and it is faster on agentic coding than DeepSeek-V4.1-Flash-1017.
• DeepInfra *Muse Glimmer 1.5 30B* — *$0.30 / $1.20*, 1M context. A Meta model for agentic coding and tool use that takes text, images, and video.

*Also worth knowing* :information_source:

:lock: *Added, but turned off*
• *Gemini Helium on Google Cloud* — same prices as the Gemini API, but only verified enterprise customers in some regions can use it, as with Gemini Carbon and Gemini Neon.

:no_entry: *Retired since Dec 14*
• *Dec 15* — Gemini 4 Argon leaves the Gemini API catalog. Google sends its requests to Gemini Carbon at the same price. Gemini Argon stays available on Google Cloud.
• *Turned off early* — DeepInfra Inkling Small retires on Dec 24, so it is already off. Use Inkling 2 Small.

:calendar: *Retiring soon*
• *Dec 31* — DeepInfra Phi-4. Use Gemma 4 26B A4B.
• *Jan 10, 2027* — DeepInfra LingSante 3.1 Air VL. DeepInfra names no replacement.
• *Jan 14, 2027* — OpenAI GPT-4o, GPT-4o mini, GPT-4.1, and GPT-4.1 mini. Use GPT-6 Luna.
• *Apr 1, 2027* — OpenAI GPT-5.1 and GPT-5.3-Codex. Use GPT-6.2 Sol.

:moneybag: *Price changes*
• *DaisyRose 27B* — its 25% promotion ended: $0.15 / $1.875 → *$0.20 / $2.50*
• *Inkling 2 Small* — its 5% promotion ended: $0.285 / $0.95 → *$0.30 / $1.00*
• *Coming up* — On Jan 1, 2027, Gemini 3.8 Flash and 3.6 Flash go to $1.50 / $7.50, and Gemini Robotics ER 2 goes to $2 / $10. On Jan 12, 2027, cache writes on Gemini Carbon, Neon, Helium, and Hydrogen cost 1.25 times the input price.

:warning: *On promotional rates*
DeepInfra has 9 promotions with no published end date on enabled models, including the new DeepSeek-V4.1-Flash-1214. The DaisyRose 27B and Inkling 2 Small promotions also had no published end date, and both ended this week. Budget for the list price.

:globe_with_meridians: *Availability and limits*
• *xAI* now serves its API at `https://api.grok.com/v1`, and the catalog uses the new host for all xAI models. The old host still answers.
• *xAI* added ramp limits: a sudden spike in usage can return a `429` with the code `slow_down`, even below your rate limits. Batch is not affected.
• *Gemini* renamed its Gemini 4 models to Gemini Carbon, Gemini Neon, and Gemini Hydrogen. Google Cloud also uses Gemini Argon. Model IDs and prices did not change.
• Prompt caching on Gemini Carbon, Neon, Argon, Hydrogen, and Helium on Google Cloud needs at least 4,096 input tokens.

:wrench: *Catalog fixes*
• Gemini 3.7 Flash and 3.6 Flash on Google Cloud now name Gemini Hydrogen as their replacement, and Gemini 2.5 Flash Image names Gemini 3.1 Flash-Lite Image.
