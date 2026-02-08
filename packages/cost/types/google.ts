/**
 * Google/Vertex usage types.
 * Inlined from @helicone-package/llm-mapper for standalone use.
 */

export interface GoogleTokenDetail {
  modality:
    | "MODALITY_UNSPECIFIED"
    | "TEXT"
    | "IMAGE"
    | "VIDEO"
    | "AUDIO"
    | "DOCUMENT";
  tokenCount: number;
}

export interface GoogleUsageMetadata {
  promptTokenCount: number;
  candidatesTokenCount?: number;
  totalTokenCount: number;
  toolUsePromptTokenCount?: number;
  thoughtsTokenCount?: number;
  cachedContentTokenCount?: number;
  promptTokenDetails?: GoogleTokenDetail[];
  promptTokensDetails?: GoogleTokenDetail[];
  cacheTokenDetails?: GoogleTokenDetail[];
  candidatesTokensDetails?: GoogleTokenDetail[];
  toolUsePromptTokensDetails?: GoogleTokenDetail[];
  trafficType?:
    | "TRAFFIC_TYPE_UNSPECIFIED"
    | "ON_DEMAND"
    | "PROVISIONED_THROUGHPUT";
}

export interface GoogleResponseBody {
  candidates: any[];
  modelVersion: string;
  usageMetadata: GoogleUsageMetadata;
  responseId: string;
  name: string;
}
