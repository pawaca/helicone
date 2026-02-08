/**
 * Combined Provider type for backwards compatibility.
 * Previously imported from @helicone-package/llm-mapper, but the type
 * was actually derived from cost package's own ProviderName + ModelProviderName.
 */

import { ProviderName } from "../providers/mappings";
import { ModelProviderName } from "../models/providers";

export type Provider = ProviderName | "CUSTOM" | ModelProviderName;
