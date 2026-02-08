/**
 * Converts GoogleUsageMetadata to normalized ModelUsage.
 * Inlined from @helicone-package/llm-mapper for standalone use.
 */

import { GoogleUsageMetadata, GoogleTokenDetail } from "./google";
import { ModelUsage, ModalityUsage } from "../usage/types";

type Modality = GoogleTokenDetail["modality"];

function aggregateByModality(
  details: GoogleTokenDetail[] | undefined
): Map<Modality, number> {
  const map = new Map<Modality, number>();
  for (const detail of details ?? []) {
    const current = map.get(detail.modality) ?? 0;
    map.set(detail.modality, current + (detail.tokenCount ?? 0));
  }
  return map;
}

function getTextTokens(map: Map<Modality, number>): number {
  return (map.get("TEXT") ?? 0) + (map.get("MODALITY_UNSPECIFIED") ?? 0);
}

function buildModalityUsage(
  promptByModality: Map<Modality, number>,
  cacheByModality: Map<Modality, number>,
  outputByModality: Map<Modality, number>,
  modality: Modality
): ModalityUsage | undefined {
  const prompt = promptByModality.get(modality) ?? 0;
  const cached = cacheByModality.get(modality) ?? 0;
  const output = outputByModality.get(modality) ?? 0;

  if (prompt === 0 && cached === 0 && output === 0) {
    return undefined;
  }

  return {
    input: Math.max(0, prompt - cached),
    cachedInput: cached,
    output,
  };
}

/**
 * Converts GoogleUsageMetadata to normalized ModelUsage.
 *
 * The calculation is straightforward per modality:
 * - Input = promptTokensDetails[modality] - cacheTokensDetails[modality]
 * - Cached Input = cacheTokensDetails[modality]
 * - Output = candidatesTokensDetails[modality]
 * - Thinking = thoughtsTokenCount
 *
 * Falls back to top-level counts if no modality details are available.
 */
export function mapGoogleUsageToModelUsage(
  usage: GoogleUsageMetadata
): ModelUsage {
  const promptDetails =
    usage.promptTokenDetails ?? usage.promptTokensDetails ?? [];
  const toolUsePromptDetails = usage.toolUsePromptTokensDetails ?? [];
  const cacheDetails = usage.cacheTokenDetails ?? [];
  const outputDetails = usage.candidatesTokensDetails ?? [];

  const promptByModality = aggregateByModality([
    ...promptDetails,
    ...toolUsePromptDetails,
  ]);
  const cacheByModality = aggregateByModality(cacheDetails);
  const outputByModality = aggregateByModality(outputDetails);

  const hasPromptDetails =
    promptDetails.length > 0 || toolUsePromptDetails.length > 0;
  const hasOutputDetails = outputDetails.length > 0;

  const textPrompt = getTextTokens(promptByModality);
  const textCached = getTextTokens(cacheByModality);
  const textOutput = getTextTokens(outputByModality);

  const toolUsePromptTokens = usage.toolUsePromptTokenCount ?? 0;
  const promptTokens = hasPromptDetails
    ? textPrompt
    : (usage.promptTokenCount ?? 0) + toolUsePromptTokens;
  const outputTokens = hasOutputDetails
    ? textOutput
    : (usage.candidatesTokenCount ?? 0);
  const cachedTokens =
    textCached > 0 ? textCached : (usage.cachedContentTokenCount ?? 0);

  const modelUsage: ModelUsage = {
    input: Math.max(0, promptTokens - cachedTokens),
    output: outputTokens,
  };

  if (cachedTokens > 0) {
    modelUsage.cacheDetails = { cachedInput: cachedTokens };
  }

  if (usage.thoughtsTokenCount && usage.thoughtsTokenCount > 0) {
    modelUsage.thinking = usage.thoughtsTokenCount;
  }

  const audio = buildModalityUsage(
    promptByModality,
    cacheByModality,
    outputByModality,
    "AUDIO"
  );
  const image = buildModalityUsage(
    promptByModality,
    cacheByModality,
    outputByModality,
    "IMAGE"
  );
  const video = buildModalityUsage(
    promptByModality,
    cacheByModality,
    outputByModality,
    "VIDEO"
  );
  const file = buildModalityUsage(
    promptByModality,
    cacheByModality,
    outputByModality,
    "DOCUMENT"
  );

  if (audio) modelUsage.audio = audio;
  if (image) modelUsage.image = image;
  if (video) modelUsage.video = video;
  if (file) modelUsage.file = file;

  return modelUsage;
}
