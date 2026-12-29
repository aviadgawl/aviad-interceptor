import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { globalActions } from "store/slices/global/slice";
import Logger from "lib/logger";

let hasAuthHandlerBeenSet = false;

/**
 * Local-only: no Firebase Auth. Marks auth init complete so the preloader clears
 * and the app runs without sign-in.
 */
const AuthHandler: React.FC<{}> = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (hasAuthHandlerBeenSet) return;
    hasAuthHandlerBeenSet = true;

    Logger.log("[AuthHandler] local-only mode — skipping Firebase Auth");

    window.uid = null;
    window.isSyncEnabled = null;
    window.keySetDoneisSyncEnabled = true;
    localStorage.removeItem("__rq_uid");

    dispatch(
      globalActions.updateUserInfo({
        loggedIn: false,
        details: {
          isPremium: true,
          isSyncEnabled: false,
          isBackupEnabled: false,
          planDetails: {
            planId: "local",
            status: "active",
            type: "local",
            planName: "local",
          },
        },
      })
    );
    dispatch(
      globalActions.updateInitializations({
        initType: "auth",
        initValue: true,
      })
    );
  }, [dispatch]);

  return null;
};

export default AuthHandler;
