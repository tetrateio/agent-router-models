// Cross-field catalog rules from AGENTS.md. Structure, including date formats, stays in validate-catalogs.ts.
import { MODEL_MODES, SERVED_MODES, isCalendarDate, parseToolKey } from "../schemas/models.ts"

/** A JSON object: not null, not an array. */
export const object = (value: unknown): value is Record<string, any> =>
  value !== null && typeof value === "object" && !Array.isArray(value)

const includes = (list: readonly string[], value: unknown) => typeof value === "string" && list.includes(value)

/** Policy checks cannot establish provider support or verify source documents. */
export function catalogErrors(record: unknown, asOf: string = new Date().toISOString().slice(0, 10)): string[] {
  if (!object(record)) return ["model must be an object"]
  const errors: string[] = []
  const validAsOf = isCalendarDate(asOf)
  if (!validAsOf) errors.push("asOf must be a valid YYYY-MM-DD calendar date")

  const capabilities: unknown[] = Array.isArray(record.capabilities) ? record.capabilities : []
  const modalities = object(record.modalities) ? record.modalities : {}
  const input: unknown[] | undefined = Array.isArray(modalities.input) ? modalities.input : undefined
  const output: unknown[] | undefined = Array.isArray(modalities.output) ? modalities.output : undefined
  const requireCapability = (condition: boolean, capability: string, source: string) => {
    if (condition && !capabilities.includes(capability))
      errors.push(`${source} requires the ${capability} capability`)
  }

  requireCapability(!!input?.includes("image"), "vision", "modalities.input image")
  requireCapability(!!input?.includes("audio"), "speech_recognition", "modalities.input audio")
  requireCapability(!!output?.includes("image"), "image_generation", "modalities.output image")

  for (const legacy of ["function_calling", "parallel_function_calling"]) {
    if (capabilities.includes(legacy)) errors.push(`${legacy} is not allowed; use tool_choice`)
  }

  const tools = object(record.additionalPricePerMillion) && object(record.additionalPricePerMillion.tools)
    ? record.additionalPricePerMillion.tools
    : undefined
  if (tools) {
    for (const key of Object.keys(tools)) {
      // Presence implies support even when the published rate is null or zero.
      const capability = parseToolKey(key)?.capability
      if (capability) requireCapability(true, capability, `tools.${key}`)
    }
  }

  // An enabled record meets AGENTS.md: an accepted mode, text in, and text or
  // image out (embedding out in embedding mode). Unknown modes and
  // malformed modalities are structural errors, reported by validate-catalogs.ts.
  const enabled = record.isEnabled !== false
  if (enabled) {
    if (includes(MODEL_MODES, record.mode) && !includes(SERVED_MODES, record.mode))
      errors.push(`mode ${record.mode} is not accepted (${SERVED_MODES.join(", ")}); set isEnabled: false`)
    if (input && !input.includes("text")) errors.push("an enabled record needs text in modalities.input; set isEnabled: false")
    const embedding = record.mode === "embedding"
    const served = embedding ? ["text", "image", "embedding"] : ["text", "image"]
    if (output && !output.some(m => includes(served, m)))
      errors.push(
        `an enabled ${embedding ? "embedding " : ""}record needs ${embedding ? "text, image, or embedding" : "text or image"} in modalities.output; set isEnabled: false`,
      )
    else {
      if (output?.includes("audio"))
        errors.push("modalities.output audio is not accepted; set isEnabled: false")
      if (!embedding && output?.includes("embedding"))
        errors.push("modalities.output embedding requires mode embedding; set isEnabled: false")
    }
  }

  const generatesImages = record.mode === "image_generation" || !!output?.includes("image") || capabilities.includes("image_generation")
  if (enabled && generatesImages && record.provider !== "openai" && record.provider !== "gemini")
    errors.push("image generation requires isEnabled: false unless provider is openai or gemini")

  // An invalid retirement_date is a structural error (validate-catalogs.ts); it sets no cutoff here.
  const retirement = object(record.metadata) ? record.metadata.retirement_date : undefined
  if (enabled && validAsOf && isCalendarDate(retirement) && retirement <= asOf)
    errors.push(`metadata.retirement_date ${retirement} has passed as of ${asOf}; set isEnabled: false`)

  return errors
}
