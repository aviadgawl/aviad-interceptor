export enum BlockType {
  GRR = "grr",
  COMPLIANCE_ISSUE = "compliance-issue",
  ACCESS_DENIED = "access-denied",
}

export type BlockConfig = {
  [key in BlockType]?: {
    isBlocked: boolean;
    reason?: string;
    metadata?: Record<string, any>;
  };
};

/** Local-only: never read remote block lists from Firebase. */
export const useIsUserBlocked = () => {
  return {
    isBlocked: false,
    blockConfig: {} as BlockConfig,
  };
};
