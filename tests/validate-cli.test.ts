// Run: bun tests/validate-cli.test.ts
import { strictEqual, match } from "node:assert"
import { mkdtempSync, writeFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { spawnSync } from "node:child_process"

const PROVIDERS = ["anthropic", "groq", "openai", "vertex"]

const baseModel = (overrides: Record<string, unknown> = {}) => ({
  model: "test-model",
  provider: "openai",
  mode: "chat",
  isEnabled: true,
  inputTokensPricePerMillion: "1.000",
  outputTokensPricePerMillion: "2.000",
  cachedTokensPricePerMillion: null,
  cachingTokensPricePerMillion: null,
  contextWindow: 128000,
  capabilities: [],
  modalities: { input: ["text"], output: ["text"] },
  backendUrls: ["https://api.openai.com/v1/"],
  metadata: {
    display_name: "Test Model",
    description: "Test",
    source_url: "https://example.com/model",
  },
  ...overrides,
})

const directory = mkdtempSync(join(tmpdir(), "catalog-validation-"))
const run = () => spawnSync(process.execPath, [join(import.meta.dir, "../scripts/validate-catalogs.ts")], { cwd: directory, encoding: "utf8" })
const providersJson = JSON.stringify({ version: "1.0", providers: PROVIDERS.map(name => ({ name, apiBaseUrl: "https://example.com", isEnabled: true })) })
try {
  writeFileSync(join(directory, "providers.json"), providersJson)
  for (const provider of PROVIDERS) writeFileSync(join(directory, `${provider}.json`), '{"version":"1.0","models":[]}')
  strictEqual(run().status, 0)

  writeFileSync(join(directory, "openai.json"), JSON.stringify({ version: "1.0", models: [baseModel()] }).replace('"isEnabled":true', '"isEnabled":true,"isEnabled":false'))
  let result = run()
  strictEqual(result.status, 1, "a duplicate key in a catalog must fail")
  match(result.stderr, /openai.json: line 1: duplicate key "isEnabled" in models\[0\]/)
  writeFileSync(join(directory, "openai.json"), '{"version":"1.0","models":[]}')

  writeFileSync(join(directory, "providers.json"), providersJson.replace('"version":"1.0"', '"version":"1.0","version":"1.0"'))
  result = run()
  strictEqual(result.status, 1, "a duplicate key in providers.json must fail")
  match(result.stderr, /providers.json: line 1: duplicate key "version" at the top level/)

  writeFileSync(join(directory, "providers.json"), providersJson.replace(',"apiBaseUrl":"https://example.com"', ""))
  result = run()
  strictEqual(result.status, 1, "a provider without apiBaseUrl must fail")
  match(result.stderr, /providers.json: providers\[0\].apiBaseUrl is required/)
  writeFileSync(join(directory, "providers.json"), providersJson)

  rmSync(join(directory, "vertex.json"))
  result = run()
  strictEqual(result.status, 1, "a provider without its catalog file must fail")
  match(result.stderr, /vertex.json: providers.json lists provider vertex, but its catalog file does not exist/)
  writeFileSync(join(directory, "vertex.json"), '{"version":"1.0","models":[]}')

  const rerank = baseModel({ model: "test-rerank", mode: "rerank" })
  writeFileSync(join(directory, "openai.json"), JSON.stringify({ version: "1.0", models: [rerank] }))
  result = run()
  strictEqual(result.status, 1, "the CLI must keep rerank records disabled")
  match(result.stderr, /openai.json:test-rerank: mode rerank is not accepted/)
  writeFileSync(join(directory, "openai.json"), JSON.stringify({ version: "1.0", models: [{ ...rerank, isEnabled: false }] }))
  strictEqual(run().status, 0, "a disabled rerank record must pass")

  const audioOut = baseModel({ model: "test-audio-out", modalities: { input: ["text"], output: ["text", "audio"] } })
  writeFileSync(join(directory, "openai.json"), JSON.stringify({ version: "1.0", models: [audioOut] }))
  result = run()
  strictEqual(result.status, 1, "the CLI must keep audio-output records disabled")
  match(result.stderr, /openai.json:test-audio-out: modalities\.output audio is not accepted/)
  writeFileSync(join(directory, "openai.json"), JSON.stringify({ version: "1.0", models: [{ ...audioOut, isEnabled: false }] }))
  strictEqual(run().status, 0, "a disabled audio-output record must pass")

  const imageMirror = baseModel({
    model: "vertex/test-image",
    provider: "vertex",
    mode: "image_generation",
    isEnabled: true,
    modalities: { input: ["text"], output: ["image"] },
    capabilities: ["image_generation"],
  })
  writeFileSync(join(directory, "vertex.json"), JSON.stringify({ version: "1.0", models: [imageMirror] }))
  result = run()
  strictEqual(result.status, 1, "the CLI must enforce the image-provider policy")
  match(result.stderr, /vertex.json:vertex\/test-image: image generation requires isEnabled: false/)

  imageMirror.isEnabled = false
  writeFileSync(join(directory, "vertex.json"), JSON.stringify({ version: "1.0", models: [imageMirror] }))
  strictEqual(run().status, 0, "a disabled mirror must pass")

  const audio = baseModel({
    model: "test-audio",
    modalities: { input: ["text", "audio"], output: ["text"] },
    capabilities: ["speech_recognition"],
    additionalPricePerMillion: { services: { batch: { rates: { audio_input: 0.5 } } } },
  })
  writeFileSync(join(directory, "openai.json"), JSON.stringify({ version: "1.0", models: [audio] }))
  result = run()
  strictEqual(result.status, 1, "the CLI must validate structured service media prices")
  match(result.stderr, /services\.batch\.rates\.audio_input must be a decimal string or null/)

  writeFileSync(join(directory, "openai.json"), '{"version":"2.0","models":[]}')
  result = run()
  strictEqual(result.status, 1, "envelope version mismatch must fail")
  match(result.stderr, /version must be "1.0"/)

  writeFileSync(join(directory, "openai.json"), '{"version":"1.0","models":[')
  result = run()
  strictEqual(result.status, 1, "malformed JSON must fail instead of being skipped")
  match(result.stderr, /openai.json/)

  writeFileSync(join(directory, "openai.json"), '{"version":"1.0","models":{}}')
  result = run()
  strictEqual(result.status, 1, "a malformed catalog must fail")
  match(result.stderr, /models must be an array/)

  writeFileSync(join(directory, "mistral.json"), '{"version":"1.0","models":[]}')
  result = run()
  strictEqual(result.status, 1, "a catalog file not registered in providers.json must fail")
  match(result.stderr, /mistral.json: catalog file is not registered in providers.json/)
  rmSync(join(directory, "mistral.json"))

  rmSync(join(directory, "groq.json"))
  result = run()
  strictEqual(result.status, 1, "missing providers must fail")
  match(result.stderr, /groq.json/)

  rmSync(join(directory, "providers.json"))
  result = run()
  strictEqual(result.status, 1, "missing providers.json must fail")
  match(result.stderr, /providers.json/)
} finally {
  rmSync(directory, { recursive: true, force: true })
}
console.log("CLI failure checks passed")
