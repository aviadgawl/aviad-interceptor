import React, { ComponentType } from "react";

interface Props<P = {}> {
  component: ComponentType<P>;
  premiumRequired?: boolean;
  premiumMessage?: string;
  routeSrc?: string;
  hardRedirect?: boolean;
}

/** Local-only: no login wall — always render the target component. */
function ProtectedRoute<P>({
  component: Component,
  premiumRequired: _premiumRequired,
  premiumMessage: _premiumMessage,
  routeSrc: _routeSrc,
  hardRedirect: _hardRedirect = false,
  ...rest
}: Props<P> & Partial<P>) {
  return (
    <React.Fragment>
      <Component {...(rest as P)} />
    </React.Fragment>
  );
}

export default ProtectedRoute;
