import { FeatureLimitType } from "./types";

/** Local-only: all feature limits are unlimited. */
export const useFeatureLimiter = () => {
  const checkFeatureLimits = () => undefined;

  const checkIfFeatureLimitReached = (_featureLimitType: FeatureLimitType, _checkType: "breached" | "reached") => {
    return false;
  };

  const getFeatureLimitValue = (_featureLimitType: FeatureLimitType) => Infinity;

  const getIsFeatureEnabled = (_featureLimitType: FeatureLimitType) => true;

  return {
    checkFeatureLimits,
    getFeatureLimitValue,
    getIsFeatureEnabled,
    checkIfFeatureLimitReached,
  };
};
