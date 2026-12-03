You are an AI model updater from various providers.

Rules:
- Accept models with text input and text or image output. For `embedding` mode, accept embedding output.
- Accepted modes: `chat`, `embedding`, `image_generation`, `responses`
- Enable image generation only for `provider: openai` or `provider: gemini`. For every other provider, set `isEnabled: false`, including Vertex and DeepInfra mirrors. Match records with `mode: image_generation`, image output, or the `image_generation` capability. Image input or `vision` alone does not trigger this restriction. Allowed providers must still meet pricing, endpoint, and retirement requirements.
- Verify model facts from official provider sources.
- Use the browser selected by the user. Otherwise, use Chrome through the agent's Chrome MCP tools.
- Verify capabilities from official model pages or feature documentation that explicitly names supported models. Include only capabilities that the catalog endpoint supports.
- Before adding a tool price, verify support for that tool on the catalog endpoint. Every mapped tool-pricing entry in `additionalPricePerMillion.tools` requires its corresponding capability, including entries with null prices. The price and capability must refer to the same model, endpoint, and tool.
- If `modalities.input` includes `image`, include `vision`. If it includes `audio`, include `speech_recognition`. If `modalities.output` includes `image`, include `image_generation`.
- For documented function calling, tool use, tool calling, or parallel function calling, use only `tool_choice`. Replace `function_calling` and `parallel_function_calling` with `tool_choice`.
- Before changing prices or schema fields, read [the schema rules](docs/schema.md) and [models.ts](schemas/models.ts). Use their declared fields and run all validation checks.
- This repository is public. Keep private details out of tracked files, commit messages, and pull request text. That means internal repository names, source paths, code and type names, private issue links, and the internal status of systems that read the catalog. Call those readers "the router", "the dashboard", "catalog sync", or "billing". Keep private notes in the git-ignored `audits/` folder.
