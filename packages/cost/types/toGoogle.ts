/**
 * Stub for toGoogle function.
 * In the Helicone monorepo, this is provided by @helicone-package/llm-mapper.
 * For standalone use, this provides a passthrough that can be overridden.
 */

// eslint-disable-next-line @typescript-eslint/no-var-requires
declare const require: any;

let _toGoogle: ((body: any) => any) | null = null;

try {
  // Try to import from the monorepo package at runtime
  // This will work inside the Helicone monorepo but not standalone
  const mod = require("@helicone-package/llm-mapper/transform/providers/openai/request/toGoogle");
  _toGoogle = mod.toGoogle;
} catch {
  // Not available - standalone mode
}

/**
 * Convert OpenAI-format body to Google/Gemini format.
 * Falls back to passthrough if llm-mapper is not available.
 */
export function toGoogle(body: any): any {
  if (_toGoogle) {
    return _toGoogle(body);
  }
  // Passthrough if llm-mapper is not installed
  return body;
}

/**
 * Register a custom toGoogle implementation for standalone use.
 */
export function setToGoogleTransformer(fn: (body: any) => any): void {
  _toGoogle = fn;
}
