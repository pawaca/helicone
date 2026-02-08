/**
 * OpenAI usage types.
 * Inlined from @helicone-package/llm-mapper for standalone use.
 */

export interface ModalityTokenDetails {
  input_tokens?: number;
  cached_tokens?: number;
  output_tokens?: number;
}

export interface OpenAIUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  prompt_tokens_details?: {
    cached_tokens?: number;
    audio_tokens?: number;
    cache_write_tokens?: number;
    cache_write_details?: {
      write_5m_tokens?: number;
      write_1h_tokens?: number;
    };
  };
  completion_tokens_details?: {
    reasoning_tokens?: number;
    audio_tokens?: number;
    accepted_prediction_tokens?: number;
    rejected_prediction_tokens?: number;
  };
  modality_tokens?: {
    image?: ModalityTokenDetails;
    audio?: ModalityTokenDetails;
    video?: ModalityTokenDetails;
    file?: ModalityTokenDetails;
  };
  cost?: number;
}
