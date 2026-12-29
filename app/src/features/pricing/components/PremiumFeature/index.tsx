import React from "react";
import { FeatureLimitType } from "hooks/featureLimiter/types";
import { PopconfirmProps } from "antd";

interface PremiumFeatureProps {
  onContinue?: () => void;
  features: FeatureLimitType[];
  children?: React.ReactNode;
  className?: string;
  popoverPlacement: PopconfirmProps["placement"];
  disabled?: boolean;
  source: string;
  featureName?: string;
  onClickCallback?: (e: any) => void;
  onUpgradeYourselfClickCallback?: () => void;
  onUpgradeForFreeClickCallback?: () => void;
}

/** Local-only: all features are unlocked — no upgrade/auth popovers. */
export const PremiumFeature: React.FC<PremiumFeatureProps> = ({
  onContinue,
  children,
  className = "",
  onClickCallback,
}) => {
  return (
    <div className={className}>
      {React.Children.map(children, (child) => {
        return React.cloneElement(child as React.ReactElement, {
          onClick: (e: any) => {
            onClickCallback?.(e);
            onContinue?.();
          },
        });
      })}
    </div>
  );
};
