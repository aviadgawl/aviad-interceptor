/** Local-only: AI cloud endpoints disabled. */
const getAIServiceBaseUrl = (): string => {
  return "";
};

export const AI_ENDPOINTS = {
  TEST_GENERATION: "/test-cases/generate",
} as const;

export const getAIEndpointUrl = (_endpoint: string): string => {
  return "";
};
