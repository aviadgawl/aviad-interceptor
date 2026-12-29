import React, { useCallback, useEffect, useLayoutEffect } from "react";
import { Modal } from "antd";
import { AuthScreen } from "../../AuthScreen";
import { AuthScreenContextProvider } from "../../context";
import APP_CONSTANTS from "config/constants";
import { CONSTANTS as GLOBAL_CONSTANTS } from "@requestly/requestly-core";
import { useDispatch, useSelector } from "react-redux";
import { getAppMode } from "store/selectors";
import { DesktopAppAuthScreen } from "../../desktopAppAuth/DesktopAppAuthScreen";
import { AuthScreenMode } from "../../types";
import { globalActions } from "store/slices/global/slice";
import { getUserAuthDetails } from "store/slices/global/user/selectors";
import { trackAuthModalShownEvent } from "modules/analytics/events/common/auth/authModal";
import "./authModal.scss";

interface AuthModalProps {
  isOpen: boolean;
  closable?: boolean;
  authMode?: string;
  eventSource: string;
  redirectURL?: string;
  callback?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  closable = true,
  eventSource = "",
  authMode = APP_CONSTANTS.AUTH.ACTION_LABELS.LOG_IN,
  redirectURL = window.location.href,
  callback = () => {},
}) => {
  const appMode = useSelector(getAppMode);
  const dispatch = useDispatch();
  const user = useSelector(getUserAuthDetails);

  const toggleModal = useCallback(
    (value?: boolean) => {
      dispatch(globalActions.toggleActiveModal({ modalName: "authModal", newValue: value }));
    },
    [dispatch]
  );

  const isWebApp = appMode !== GLOBAL_CONSTANTS.APP_MODES.DESKTOP;
  const isWebAppSignup = isWebApp && authMode === APP_CONSTANTS.AUTH.ACTION_LABELS.SIGN_UP;

  useEffect(() => {
    if (user.loggedIn) {
      toggleModal(false);
      callback?.();
    }
  }, [user.loggedIn, toggleModal, callback]);

  useEffect(() => {
    if (!isWebAppSignup && isOpen) {
      trackAuthModalShownEvent(eventSource, "login");
    }
  }, [isOpen, isWebAppSignup, eventSource]);

  useLayoutEffect(() => {
    // Local-only: never bounce signup to BrowserStack OAuth — close modal instead
    if (isWebAppSignup && isOpen) {
      toggleModal(false);
    }
  }, [isWebAppSignup, isOpen, toggleModal]);

  if (isWebAppSignup) {
    return null;
  }

  return (
    <Modal
      open={isOpen}
      width={670}
      closable={false}
      footer={null}
      className="rq-auth-modal"
      wrapClassName="rq-auth-modal-wrapper"
      maskStyle={{ background: "#1a1a1a" }}
    >
      <>
        <AuthScreenContextProvider
          isClosable={closable}
          initialEventSource={eventSource}
          initialAuthMode={authMode}
          screenMode={AuthScreenMode.MODAL}
          toggleModal={toggleModal}
          redirectURL={redirectURL}
        >
          {appMode === GLOBAL_CONSTANTS.APP_MODES.DESKTOP ? <DesktopAppAuthScreen /> : <AuthScreen />}
        </AuthScreenContextProvider>
      </>
    </Modal>
  );
};
