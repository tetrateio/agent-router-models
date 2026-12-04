/**
 * The shape of `providers.json`: the providers that serve the catalog models.
 * Each `name` matches the `provider` field of catalog records.
 */

/**
 * Provider metadata keys that the router reads with fixed types. One value of
 * the wrong JSON type breaks the whole provider list, so the validator checks
 * these types.
 */
export const PROVIDER_METADATA_TYPES = {
  /** True when the provider serves its own models, for example OpenAI. */
  first_party: "boolean",
  /** The wire schema of the backend: "openai", "anthropic", "gcpvertexai", or "gcpanthropic". */
  backend_schema: "string",
  /** The API schema version, for example "openai/v1" or "vertex-2023-10-16". */
  schema_version: "string",
  /** The cloud region of the endpoint, for example "global". */
  region: "string",
  /** The Google Cloud project that hosts Vertex AI endpoints. */
  gcp_project_name: "string",
  is_external: "boolean",
  is_hidden: "boolean",
  passthrough_only: "boolean",
  passthrough_formats: "string[]",
} as const;

type MetadataValue = { boolean: boolean; string: string; "string[]": string[] };

export type Providers = {
  /** The export format version, "1.0". */
  version: string;
  /** Optional export time accepted by catalog sync: an `isDateTime` string (see models.ts). */
  exportedAt?: string;
  providers: {
    /** The unique provider slug, for example "anthropic" or "xai". */
    name: string;
    /** The human-readable provider name, for example "Google Gemini". */
    displayName?: string | null;
    /** The base URL of the provider API. Required: an `HTTPS_URL_PATTERN` URL (see models.ts). */
    apiBaseUrl: string;
    /** How requests authenticate, for example "api_key", "vertex", or "vertex_anthropic". */
    authType?: string | null;
    /** Provider routing configuration. */
    metadata?:
      | ({
          [K in keyof typeof PROVIDER_METADATA_TYPES]?: MetadataValue[(typeof PROVIDER_METADATA_TYPES)[K]];
        } & {
          /** The request format family, "openai" or "anthropic". */
          type?: string;
          /** How the request carries the API key, for example "bearer", "anthropic", or "gemini". */
          api_key_flavor?: string;
          /** Per-operation provider overrides, keyed by operation such as "chat_completion". */
          operation_variants?: Record<
            string,
            { provider_id?: string; type?: string; backend_schema?: string; auth_type?: string }
          >;
          [key: string]: unknown;
        })
      | null;
    /** Whether the gateway can route requests to this provider. */
    isEnabled: boolean;
    createdAt?: string | null;
    updatedAt?: string | null;
  }[];
};
